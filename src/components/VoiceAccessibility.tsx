import React, { useEffect, useRef, useState } from 'react';
import { CartItem, Category, GameMode, KioskStep, MenuItem, Mission } from '../types';
import { MENU_ITEMS } from '../data';
import { Locale, menuName, tx } from '../i18n';

type PaymentMethod = 'CASH' | 'CARD' | 'POINT';

interface VoiceSnapshot {
  gameMode: GameMode;
  currentMission: Mission | null;
  kioskStep: KioskStep;
  selectedCategory: Category;
  selectedOptionItem: MenuItem | null;
  cart: CartItem[];
  totalCartPrice: number;
  showDifficultyPopup: boolean;
  showCartWarning: boolean;
  showMembershipPopup: boolean;
  showKeypad: boolean;
  membershipPhone: string;
  paymentCompleted: boolean;
  waitingNumber: number;
  isPaymentLoading: boolean;
  selectedPaymentMethod: PaymentMethod | null;
}

interface VoiceApi {
  speak: (message: string) => void;
  stop: () => void;
}

interface Props {
  locale?: Locale;
  snapshot: VoiceSnapshot;
  apiRef: { current: VoiceApi | null };
  onStartTutorial: () => void;
  onStartPractice: () => void;
  onStartRealGame: (difficulty: 'EASY' | 'HARD') => void;
  onSetDifficultyPopup: (value: boolean) => void;
  onSelectDining: (type: 'EAT_IN' | 'TAKE_OUT', event: any) => void;
  onSelectMenuItem: (item: MenuItem, event: any) => void;
  onSetSelectedCategory: (category: Category) => void;
  onPaymentInitiate: () => void;
  onForcePay: () => void;
  onSetCartWarning: (value: boolean) => void;
  onMembershipChoice: (accumulate: boolean) => void;
  onSetKeypad: (value: boolean) => void;
  onSetMembershipPhone: (value: string) => void;
  onPaymentMethod: (method: PaymentMethod) => void;
  onInsertCash: () => void;
  onScanBarcode: () => void;
  onInsertCard: () => void;
  onExitToHome: () => void;
  onOptionCommand: (text: string) => void;
  onSetVoiceQuantity: (quantity: number) => void;
}

export default function VoiceAccessibility(props: Props) {
  const { snapshot, apiRef } = props;
  const [voiceLanguage, setVoiceLanguage] = useState<Locale>('ko');
  const speechLocale = voiceLanguage === 'en' ? 'en-US' : voiceLanguage === 'ja' ? 'ja-JP' : voiceLanguage === 'zh' ? 'zh-CN' : 'ko-KR';
  const [enabled, setEnabled] = useState(false);
  const [listening, setListening] = useState(false);
  const [statusText, setStatusText] = useState('');
  const sessionRef = useRef(false);
  const recognitionRef = useRef<any>(null);
  const startedRef = useRef(false);
  const retryCountRef = useRef(0);
  const lastCommandRef = useRef({ text: '', at: 0 });
  const restartTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startingRef = useRef(false);
  const watchdogRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const commandRef = useRef<(text: string) => void>(() => {});

  // Speak short confirmations only; do not read long instructions aloud.
  const speak = (message: string) => {
    const synth = window.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return;
    const shortMessage = message.replace(/\s+/g, ' ').trim().slice(0, 42);
    if (!shortMessage) return;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(shortMessage);
    utterance.lang = speechLocale;
    utterance.rate = 1.08;
    utterance.volume = 0.85;
    synth.speak(utterance);
  };

  const stop = () => {
    sessionRef.current = false;
    startingRef.current = false;
    startedRef.current = false;
    if (restartTimerRef.current) {
      clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
    if (watchdogRef.current) {
      clearTimeout(watchdogRef.current);
      watchdogRef.current = null;
    }
    const recognition = recognitionRef.current;
    recognitionRef.current = null;
    try { recognition?.abort(); } catch {}
    setEnabled(false);
    setListening(false);
    setStatusText('음성 주문을 종료했습니다.');
  };

  const scheduleRestart = (delay: number) => {
    if (!sessionRef.current || restartTimerRef.current) return;
    restartTimerRef.current = window.setTimeout(() => {
      restartTimerRef.current = null;
      startRecognition();
    }, delay);
  };

  const startRecognition = () => {
    if (!sessionRef.current || startingRef.current || startedRef.current) return;

    const browserWindow = window as any;
    const Recognition = browserWindow.SpeechRecognition || browserWindow.webkitSpeechRecognition;
    if (!Recognition) {
      sessionRef.current = false;
      setEnabled(false);
      setListening(false);
      setStatusText('이 브라우저는 음성 인식을 지원하지 않습니다. Safari 또는 Chrome에서 페이지를 열어 주세요.');
      return;
    }

    try {
      let recognition = recognitionRef.current;
      if (!recognition) {
        recognition = new Recognition();
        recognitionRef.current = recognition;
        recognition.continuous = true;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
          startingRef.current = false;
          startedRef.current = true;
          if (watchdogRef.current) {
            clearTimeout(watchdogRef.current);
            watchdogRef.current = null;
          }
          setListening(true);
          setStatusText('듣고 있어요. 명령을 말해 주세요.');
        };

        recognition.onresult = (event: any) => {
          for (let i = event.resultIndex; i < event.results.length; i += 1) {
            const result = event.results[i];
            if (!result?.isFinal) continue;
            const transcript = String(result?.[0]?.transcript || '').trim();
            if (!transcript) continue;

            const now = Date.now();
            const normalized = transcript.toLocaleLowerCase().replace(/[\\s.,!?，。！？]/g, '');
            if (normalized && normalized === lastCommandRef.current.text && now - lastCommandRef.current.at < 1200) continue;
            retryCountRef.current = 0;
            lastCommandRef.current = { text: normalized, at: now };
            commandRef.current(transcript);
          }
        };

        recognition.onerror = (event: any) => {
          startingRef.current = false;
          const error = String(event?.error || '');
          if (error === 'not-allowed' || error === 'service-not-allowed' || error === 'audio-capture') {
            sessionRef.current = false;
            startedRef.current = false;
            setEnabled(false);
            setListening(false);
            setStatusText('마이크 권한을 사용할 수 없습니다. 브라우저의 마이크 권한을 확인해 주세요.');
            if (restartTimerRef.current) {
              clearTimeout(restartTimerRef.current);
              restartTimerRef.current = null;
            }
            return;
          }
          if (error === 'network') {
            retryCountRef.current = Math.min(retryCountRef.current + 1, 4);
            setStatusText('음성 인식 연결을 복구하고 있어요.');
          }
          // no-speech and aborted are normal browser events. onend handles one restart.
        };

        recognition.onend = () => {
          startingRef.current = false;
          startedRef.current = false;
          if (!sessionRef.current) {
            setListening(false);
            return;
          }

          // Reopen quickly after a spoken command, but back off when the browser
          // repeatedly ends an idle/no-speech session.
          const commandWasRecent = Date.now() - lastCommandRef.current.at < 3000;
          let delay: number;
          if (commandWasRecent && retryCountRef.current === 0) {
            delay = 250;
          } else {
            retryCountRef.current = Math.min(retryCountRef.current + 1, 4);
            delay = Math.min(700 * (2 ** (retryCountRef.current - 1)), 5600);
          }
          scheduleRestart(delay);
        };
      }

      recognition.lang = speechLocale;
      startingRef.current = true;
      recognition.start();

      if (watchdogRef.current) clearTimeout(watchdogRef.current);
      watchdogRef.current = window.setTimeout(() => {
        if (sessionRef.current && startingRef.current && !startedRef.current) {
          startingRef.current = false;
          sessionRef.current = false;
          setEnabled(false);
          setListening(false);
          setStatusText('음성 인식이 시작되지 않았어요. Safari에서 마이크 권한을 확인해 주세요.');
          try { recognitionRef.current?.abort(); } catch {}
          recognitionRef.current = null;
        }
        watchdogRef.current = null;
      }, 10000);
    } catch (error) {
      startingRef.current = false;
      const errorName = (error as Error)?.name || '';
      if (errorName === 'InvalidStateError' && sessionRef.current) {
        retryCountRef.current = Math.min(retryCountRef.current + 1, 4);
        scheduleRestart(Math.min(900 * (2 ** retryCountRef.current), 6000));
        return;
      }
      sessionRef.current = false;
      setEnabled(false);
      setListening(false);
      setStatusText('음성 인식을 시작하지 못했습니다. Safari에서 다시 시도해 주세요.');
    }
  };

  const processCommand = (raw: string) => {
    const text = raw.toLocaleLowerCase().replace(/[\\s.,!?，。！？]/g, '');
    const aliases: Record<string, string[]> = {
      '음성종료': ['stop voice','stop listening','voice off','音声終了','聞き取り終了','关闭语音','停止聆听'],
      '다시안내': ['repeat','say again','もう一度','再说一次'],
      '도움말': ['help','ヘルプ','帮助'],
      '다시설명': ['explain again','もう一度説明','重新解释'],
      '튜토리얼': ['tutorial','チュートリアル','教程'],
      '초보자': ['beginner','初心者','新手'],
      '자유연습': ['free practice','practice mode','自由練習','自由练习'],
      '연습모드': ['practice mode','練習モード','练习模式'],
      '실전': ['challenge','game','チャレンジ','挑战','实战'],
      '본게임': ['main game','本番','正式游戏'],
      '도전': ['challenge','チャレンジ','挑战'],
      '이지': ['easy','簡単','イージー','简单'],
      '쉬움': ['easy','簡単','简单'],
      '하드': ['hard','難しい','ハード','困难'],
      '어려움': ['hard','難しい','困难'],
      '그냥결제': ['continue payment','pay anyway','このまま支払う','继续付款'],
      '계속결제': ['continue checkout','支払いを続ける','继续结账'],
      '뒤로': ['back','go back','戻る','返回'],
      '수정': ['edit','change','修正','修改'],
      '취소': ['cancel','キャンセル','取消'],
      '적립안함': ['no points','skip points','ポイント不要','不累积积分','不积分'],
      '안할래': ['no thanks','結構です','不用了'],
      '적립': ['collect points','ポイントを貯める','累积积分'],
      '휴대폰': ['phone','mobile','電話','手机'],
      '전화번호': ['phone number','電話番号','电话号码'],
      '포인트': ['points','ポイント','积分'],
      '확인': ['confirm','done','確認','确定'],
      '완료': ['complete','done','完了','完成'],
      '처음': ['home','start over','最初','首页'],
      '메인': ['home','main menu','メイン','主页'],
      '새주문': ['new order','新しい注文','新订单'],
      '매장': ['dine in','eat here','店内','堂食'],
      '먹고가': ['eat here','店内で食べる','在店内吃'],
      '포장': ['takeout','take away','持ち帰り','外带'],
      '장바구니확인': ['show cart','cart','カート','购物车'],
      '주문내역': ['order summary','注文内容','订单详情'],
      '결제': ['pay','checkout','支払い','结账','付款'],
      '다음단계': ['next','next step','次へ','下一步'],
      '커피': ['coffee','コーヒー','咖啡'],
      '에이드': ['ade','lemonade','ソーダ','果汁饮料'],
      '티메뉴': ['tea','お茶','茶'],
      '음료': ['drink','beverage','飲み物','饮料'],
      '디저트': ['dessert','デザート','甜点'],
      '현금': ['cash','現金','现金'],
      '카드': ['card','credit card','カード','银行卡'],
      '신용': ['credit','クレジット','信用卡'],
      '바코드': ['barcode','バーコード','条码'],
      '큐알': ['qr','qr code','二维码'],
      '넣었': ['inserted','入れた','已插入'],
      '삽입': ['insert','挿入','插入'],
      '투입': ['insert cash','投入','投币'],
      '스캔': ['scan','スキャン','扫描'],
      '읽었': ['scanned','読み取った','已扫描']
    };
    const has = (...words: string[]) => words.some(word =>
      [word, ...(aliases[word] || [])].some(candidate =>
        text.includes(candidate.toLocaleLowerCase().replace(/[\\s.,!?，。！？]/g, ''))
      )
    );
    const fakeEvent = { clientX: window.innerWidth / 2, clientY: window.innerHeight / 2 };

    if (has('음성종료', '음성끄기', '그만들을게', '그만해')) { stop(); return; }
    if (has('다시안내', '도움말', '다시설명')) { speak(props.locale === 'en' ? 'Say a command for the current screen.' : props.locale === 'ja' ? '現在の画面で使える指示を話してください。' : props.locale === 'zh' ? '请说出当前页面可用的指令。' : '현재 화면에서 사용할 명령을 말해 주세요.'); return; }

    if (snapshot.gameMode === 'HOME') {
      if (has('튜토리얼', '초보자', '쉬운안내', '시작', '튜토리얼시작')) { props.onStartTutorial(); return; }
      if (has('자유연습', '연습모드', '내맘대로', '자유', '연습')) { props.onStartPractice(); return; }
      if (has('실전', '본게임', '도전', '게임', '시작하기')) {
        props.onSetDifficultyPopup(true);
        speak('실전 난이도를 골라 주세요. 이지 또는 하드라고 말씀해 주세요.');
        return;
      }
      setStatusText('튜토리얼 / 실전 / 자유 연습');
      return;
    }

    if (snapshot.showDifficultyPopup) {
      if (has('이지', '쉬움', '쉬운', '쉬운거', '쉬운모드')) { props.onSetDifficultyPopup(false); props.onStartRealGame('EASY'); }
      else if (has('하드', '어려움', '어려운', '어려운거', '어려운모드')) { props.onSetDifficultyPopup(false); props.onStartRealGame('HARD'); }
      else speak('이지 또는 하드 중 하나를 말씀해 주세요.');
      return;
    }

    if (snapshot.selectedOptionItem) {
      props.onOptionCommand(raw);
      return;
    }

    if (snapshot.showCartWarning) {
      if (has('그냥결제', '계속결제', '그대로결제')) props.onForcePay();
      else if (has('뒤로', '수정', '취소')) props.onSetCartWarning(false);
      else speak('장바구니를 수정하려면 뒤로, 그대로 진행하려면 그냥 결제라고 말씀해 주세요.');
      return;
    }

    if (snapshot.showMembershipPopup) {
      if (!snapshot.showKeypad) {
        if (has('적립안함', '적립안해', '안할래', '아니요', '아니')) { props.onMembershipChoice(false); return; }
        if (has('적립', '휴대폰', '전화번호', '번호입력', '포인트')) {
          props.onSetKeypad(true);
          speak('멤버십 번호를 숫자로 이어서 말씀해 주세요.');
          return;
        }
        speak('멤버십 포인트를 적립할까요? 적립 또는 적립 안 함이라고 말씀해 주세요.');
        return;
      }

      if (has('확인', '완료', '적립완료')) {
        if (snapshot.membershipPhone.replace(/\D/g, '').length >= 10) props.onMembershipChoice(true);
        else speak('휴대폰 번호 열 자리를 먼저 말씀해 주세요.');
        return;
      }
      if (has('취소', '뒤로', '번호다시')) {
        props.onSetKeypad(false);
        speak('멤버십 적립 여부를 다시 선택해 주세요.');
        return;
      }

      const digitWords: Record<string, string> = { '공':'0','영':'0','빵':'0','일':'1','이':'2','삼':'3','사':'4','오':'5','육':'6','륙':'6','칠':'7','팔':'8','구':'9' };
      const numericDigits = text.match(/[0-9]/g)?.join('') || Array.from(text).map(char => digitWords[char] || '').join('');
      if (numericDigits.length) {
        const current = snapshot.membershipPhone.replace(/\D/g, '');
        const next = (current === '010' && numericDigits.startsWith('010') ? numericDigits : current + numericDigits).slice(0, 11);
        props.onSetMembershipPhone(next);
        speak(next.replace(/(\d{3})(\d{3,4})(\d{4})/, '$1-$2-$3') + '로 입력했어요. 맞으면 확인이라고 말씀해 주세요.');
        return;
      }
      speak('휴대폰 번호를 숫자로 말씀하거나 확인 또는 취소라고 말씀해 주세요.');
      return;
    }

    if (snapshot.paymentCompleted) {
      if (has('처음', '메인', '끝', '새주문')) props.onExitToHome();
      else speak('결제가 완료됐어요. 메인으로 돌아가려면 처음으로라고 말씀해 주세요.');
      return;
    }

    if (snapshot.kioskStep === 1) {
      if (has('매장', '먹고가', '매장에서', '먹고갈게', '매장이요')) props.onSelectDining('EAT_IN', fakeEvent);
      else if (has('포장', '가져갈', '테이크아웃', '포장이요', '가져갈게')) props.onSelectDining('TAKE_OUT', fakeEvent);
      else speak('매장에서 드시려면 매장, 가져가시려면 포장이라고 말씀해 주세요.');
      return;
    }

    if (snapshot.kioskStep === 2) {
      if (has('장바구니확인', '주문내역', '담은메뉴')) {
        if (!snapshot.cart.length) speak('아직 담긴 메뉴가 없어요. 메뉴 이름을 말씀해 주세요.');
        else speak('장바구니에는 ' + snapshot.cart.map(item => item.menuItem.name + ' ' + item.quantity + '개').join(', ') + '가 담겨 있어요. 총 금액은 ' + snapshot.totalCartPrice.toLocaleString() + '원입니다.');
        return;
      }
      if (has('결제', '주문완료', '다음단계', '주문끝', '계산', '다음')) {
        if (!snapshot.cart.length) speak('먼저 메뉴를 하나 이상 담아 주세요.');
        else props.onPaymentInitiate();
        return;
      }

      const quantityMatch = text.match(/([1-9])(?:잔|개)/);
      let quantity = quantityMatch ? Math.min(9, Number(quantityMatch[1])) : has('두잔','두개','두개줘') ? 2 : has('세잔','세개','세개줘') ? 3 : has('네잔','네개') ? 4 : 1;
      const aliases: Record<string, string[]> = {
        americano: ['아메리카노'],
        caffelatte: ['카페라떼','카페라테'],
        vanillalatte: ['바닐라라떼','바닐라라테','바닐라'],
        cappuccino: ['카푸치노'],
        caramel_macchiato: ['카라멜마끼아또','카라멜마키아또','마끼아또'],
        cold_brew: ['콜드브루','콜드브루커피'],
        lemonade: ['레몬에이드','레몬'],
        icedtea: ['복숭아아이스티','아이스티','복숭아'],
        grapefruit_ade: ['자몽에이드','자몽'],
        green_grape_ade: ['청포도에이드','청포도'],
        earl_grey: ['얼그레이티','얼그레이'],
        chocolate_cake: ['초코조각케이크','초코케이크','초코케익'],
        croffle: ['플레인크로플','크로플'],
        cheesecake: ['뉴욕치즈케이크','치즈케이크'],
        matcha_roll: ['말차롤케이크','말차롤']
      };
      const matches = MENU_ITEMS.filter(item => {
        const name = menuName(item.id, props.locale || 'ko', item.name).replace(/\s/g, '').toLocaleLowerCase();
        return text.includes(name) || text.includes(item.name.replace(/\s/g, '').toLocaleLowerCase()) || (aliases[item.id] || []).some(alias => text.includes(alias.replace(/\s/g, '')));
      });
      if (matches.length === 1) {
        props.onSetVoiceQuantity?.(quantity);
        props.onSelectMenuItem(matches[0], fakeEvent);
        return;
      }
      if (matches.length > 1) { speak('비슷한 메뉴가 있어요. 정확한 메뉴 이름을 다시 말씀해 주세요.'); return; }
      if (has('커피')) {
        props.onSetSelectedCategory('coffee');
        speak('커피 메뉴는 ' + MENU_ITEMS.filter(item => item.category === 'coffee').map(item => item.name).join(', ') + '입니다.');
        return;
      }
      if (has('에이드','티메뉴','음료')) {
        props.onSetSelectedCategory('ade_tea');
        speak('에이드와 티 메뉴는 ' + MENU_ITEMS.filter(item => item.category === 'ade_tea').map(item => item.name).join(', ') + '입니다.');
        return;
      }
      if (has('디저트')) {
        props.onSetSelectedCategory('dessert');
        speak('디저트 메뉴는 ' + MENU_ITEMS.filter(item => item.category === 'dessert').map(item => item.name).join(', ') + '입니다.');
        return;
      }
      setStatusText('메뉴 이름 또는 커피 / 에이드 / 디저트');
      return;
    }

    if (snapshot.kioskStep === 4) {
      if (has('현금', '현금으로')) props.onPaymentMethod('CASH');
      else if (has('카드','신용','카드로')) props.onPaymentMethod('CARD');
      else if (has('포인트','바코드','큐알','qr','포인트로')) props.onPaymentMethod('POINT');
      else speak('현금, 카드, 포인트 결제 중 하나를 말씀해 주세요.');
      return;
    }

    if (snapshot.kioskStep === 5) {
      if (snapshot.isPaymentLoading) { speak('결제를 처리하고 있어요. 잠시만 기다려 주세요.'); return; }
      if (snapshot.selectedPaymentMethod === 'CARD' && has('완료','넣었','삽입')) props.onInsertCard();
      else if (snapshot.selectedPaymentMethod === 'CASH' && has('완료','넣었','투입')) props.onInsertCash();
      else if (snapshot.selectedPaymentMethod === 'POINT' && has('완료','스캔','읽었','바코드','큐알')) props.onScanBarcode();
      else speak(snapshot.selectedPaymentMethod === 'CARD' ? '카드를 리더기에 넣은 다음 카드 완료라고 말씀해 주세요.' : snapshot.selectedPaymentMethod === 'CASH' ? '현금을 넣은 다음 현금 완료라고 말씀해 주세요.' : '포인트 바코드를 스캔한 다음 스캔 완료라고 말씀해 주세요.');
      return;
    }

    speak('말씀을 이해하지 못했어요. 다시 한 번 말씀해 주세요.');
  };

  commandRef.current = processCommand;

  useEffect(() => {
    apiRef.current = { speak, stop };
    return () => { apiRef.current = null; };
  }, [apiRef]);

  useEffect(() => {
    return () => {
      sessionRef.current = false;
      if (watchdogRef.current) clearTimeout(watchdogRef.current);
      if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
      const recognition = recognitionRef.current;
      recognitionRef.current = null;
      try { recognition?.abort(); } catch {}
    };
  }, []);

  const toggle = () => {
    if (sessionRef.current) { stop(); return; }
    const browserWindow = window as any;
    if (!(browserWindow.SpeechRecognition || browserWindow.webkitSpeechRecognition)) {
      setStatusText('현재 브라우저는 음성 인식을 지원하지 않습니다. Safari 또는 Chrome에서 열어 주세요.');
      return;
    }
    sessionRef.current = true;
    startedRef.current = false;
    setEnabled(true);
    // Start recognition directly from the user's screen-reader activation so
    // the browser can request microphone permission while user activation is valid.
    startRecognition();
    setStatusText(props.locale === 'en' ? 'Voice control is on. Say a command.' : props.locale === 'ja' ? '音声操作が有効です。話しかけてください。' : props.locale === 'zh' ? '语音控制已开启，请说出指令。' : '음성 조작이 켜졌어요. 명령을 말해 주세요.');
  };

  return (
    <>
      <select
        value={voiceLanguage}
        onChange={(event) => setVoiceLanguage(event.target.value as Locale)}
        disabled={enabled}
        aria-label="음성 인식 언어"
        className="fixed bottom-[4.35rem] right-3 z-40 rounded-full border border-sage/30 bg-white px-3 py-1.5 text-xs font-bold text-wood shadow"
      >
        <option value="ko">🎙 한국어</option>
        <option value="en">English</option>
        <option value="ja">日本語</option>
        <option value="zh">中文</option>
      </select>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={enabled}
        aria-label={enabled ? '음성 주문 끄기' : '음성 주문 켜기'}
        className="fixed bottom-3 right-3 z-40 inline-flex items-center gap-1.5 rounded-full border border-sage/30 bg-sage px-3.5 py-2.5 text-xs font-bold text-white shadow-lg"
        style={{ paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom))' }}
      >
        <span aria-hidden="true">{enabled ? (listening ? '🎙️' : '…') : '🎙️'}</span>
        <span>{enabled ? (listening ? '듣는 중 · 끄기' : '연결 중 · 끄기') : '음성 주문'}</span>
      </button>
      <div className="sr-only" aria-live="off">{statusText}</div>
    </>
  );
}
