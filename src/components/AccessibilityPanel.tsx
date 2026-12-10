import React, { useEffect, useState } from 'react';
import { Locale } from '../i18n';

type Preferences = {
  largeText: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
};

const STORAGE_KEY = 'kiosk_accessibility_preferences';
const defaults: Preferences = { largeText: false, highContrast: false, reducedMotion: false };

export default function AccessibilityPanel({ locale = 'ko' }: { locale?: Locale }) {
  const [open, setOpen] = useState(false);
  const words = { ko:{title:'접근성 설정',close:'닫기',intro:'화면이 보기 어렵거나 움직임이 불편하면 필요한 기능을 켜 줘.',large:'큰 글씨',contrast:'고대비 화면',motion:'움직임 줄이기',on:'켜짐',off:'꺼짐',read:'설정 음성 안내',reset:'초기화',button:'♿ 접근성 설정'}, en:{title:'Accessibility',close:'Close',intro:'Turn on features that make the screen easier to use.',large:'Large text',contrast:'High contrast',motion:'Reduce motion',on:'On',off:'Off',read:'Read settings aloud',reset:'Reset',button:'♿ Accessibility'}, ja:{title:'アクセシビリティ設定',close:'閉じる',intro:'画面や動きに合わせて必要な機能を設定できます。',large:'大きな文字',contrast:'高コントラスト',motion:'動きを減らす',on:'オン',off:'オフ',read:'設定を音声で案内',reset:'リセット',button:'♿ アクセシビリティ'}, zh:{title:'无障碍设置',close:'关闭',intro:'开启功能，让屏幕更容易阅读和操作。',large:'大字体',contrast:'高对比度',motion:'减少动态效果',on:'开启',off:'关闭',read:'语音播报设置',reset:'重置',button:'♿ 无障碍设置'} }[locale];
  const [preferences, setPreferences] = useState<Preferences>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
    } catch {
      return defaults;
    }
  });
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('a11y-large-text', preferences.largeText);
    root.classList.toggle('a11y-high-contrast', preferences.highContrast);
    root.classList.toggle('a11y-reduced-motion', preferences.reducedMotion);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences)); } catch {}
  }, [preferences]);

  const update = (key: keyof Preferences) => {
    const next = { ...preferences, [key]: !preferences[key] };
    const labels = { largeText: '큰 글씨', highContrast: '고대비', reducedMotion: '움직임 줄이기' };
    setPreferences(next);
    setAnnouncement(labels[key] + (next[key] ? ' 기능을 켰어요.' : ' 기능을 껐어요.'));
  };

  const readHelp = () => {
    const message = '접근성 설정입니다. 큰 글씨, 고대비 화면, 움직임 줄이기를 켜거나 끌 수 있습니다. 설정은 이 기기에 저장됩니다. 음성 주문 버튼을 누르면 말로 주문할 수 있습니다. 현재 음성 인식과 주문 안내는 한국어를 기준으로 동작합니다.';
    setAnnouncement(message);
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      setAnnouncement('이 브라우저에서는 음성 읽기를 지원하지 않습니다.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = 'ko-KR';
    window.speechSynthesis.speak(utterance);
  };

  const reset = () => {
    setPreferences(defaults);
    setAnnouncement('접근성 설정을 기본값으로 되돌렸어요.');
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  };

  return (
    <div className="fixed left-3 bottom-3 z-40">
      {open && (
        <section id="accessibility-settings" aria-label={words.title} className="mb-3 w-[min(88vw,340px)] rounded-2xl border-2 border-wood bg-white p-4 text-wood shadow-2xl">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-lg font-black">{words.title}</h2>
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg border border-uiborder px-3 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-4">{words.close}</button>
          </div>
          <p className="mb-3 text-sm leading-relaxed">{words.intro}</p>
          <div className="space-y-2">
            <button type="button" aria-pressed={preferences.largeText} onClick={() => update('largeText')} className="flex min-h-12 w-full items-center justify-between rounded-xl border-2 border-uiborder px-3 py-2 text-left font-bold focus-visible:outline focus-visible:outline-4">
              <span>{words.large}</span><span>{preferences.largeText ? words.on : words.off}</span>
            </button>
            <button type="button" aria-pressed={preferences.highContrast} onClick={() => update('highContrast')} className="flex min-h-12 w-full items-center justify-between rounded-xl border-2 border-uiborder px-3 py-2 text-left font-bold focus-visible:outline focus-visible:outline-4">
              <span>{words.contrast}</span><span>{preferences.highContrast ? words.on : words.off}</span>
            </button>
            <button type="button" aria-pressed={preferences.reducedMotion} onClick={() => update('reducedMotion')} className="flex min-h-12 w-full items-center justify-between rounded-xl border-2 border-uiborder px-3 py-2 text-left font-bold focus-visible:outline focus-visible:outline-4">
              <span>{words.motion}</span><span>{preferences.reducedMotion ? words.on : words.off}</span>
            </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" onClick={readHelp} className="min-h-11 rounded-xl bg-sage px-3 py-2 text-sm font-bold text-white focus-visible:outline focus-visible:outline-4">{words.read}</button>
            <button type="button" onClick={reset} className="min-h-11 rounded-xl border-2 border-uiborder px-3 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-4">{words.reset}</button>
          </div>
          <p role="status" aria-live="polite" className="mt-3 min-h-5 text-xs leading-relaxed">{announcement}</p>
          <p className="mt-2 border-t border-uiborder pt-2 text-xs leading-relaxed">음성 주문과 현재 주문 안내는 한국어를 기준으로 동작해. 다국어 주문은 아직 지원하지 않아.</p>
        </section>
      )}
      <button type="button" aria-expanded={open} aria-controls="accessibility-settings" onClick={() => setOpen(value => !value)} className="min-h-12 rounded-full border-2 border-white bg-wood px-4 py-3 text-sm font-black text-white shadow-xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2">
        ♿ 접근성 설정
      </button>
    </div>
  );
}
