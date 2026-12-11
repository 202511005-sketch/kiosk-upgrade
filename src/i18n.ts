export type Locale = 'ko' | 'en' | 'ja' | 'zh';
export const LOCALES: { code: Locale; label: string }[] = [{code:'ko',label:'한국어'},{code:'en',label:'English'},{code:'ja',label:'日本語'},{code:'zh',label:'简体中文'}];
const messages = {
ko:{title:'키오스크 뿌수기',subtitle:'다양한 옵션 지옥을 뚫고 키오스크를 마스터해라!',best:'최고 기록',bestScore:'내 베스트 점수',tutorial:'💡 [초보자용] 튜토리얼 하러가기',game:'🎮 [실전 도전] 본게임 하기',practice:'✨ [내 맘대로] 자유 연습하기',tutorialMode:'튜토리얼',practiceMode:'자유 연습',gameMode:'실전 미션',easy:'이지',hard:'하드',progress:'단계 완료',showMission:'미션 보기',hideMission:'미션 접기',practiceGuide:'원하는 메뉴를 마음껏 담고 결제 과정을 연습해보세요!',mission:'오늘의 미션',orderProgress:'주문 진행도',steps:['매장선택','장바구니','멤버십적립','결제수단','결제완료']},
en:{title:'Kiosk Master',subtitle:'Master the kiosk and its many options!',best:'BEST RECORD',bestScore:'My best score',tutorial:'💡 Beginner tutorial',game:'🎮 Start challenge',practice:'✨ Free practice',tutorialMode:'Tutorial',practiceMode:'Free practice',gameMode:'Challenge',easy:'Easy',hard:'Hard',progress:'steps complete',showMission:'Show mission',hideMission:'Hide mission',practiceGuide:'Choose any menu items and practice checkout!',mission:"Today's mission",orderProgress:'Order progress',steps:['Dining','Cart','Membership','Payment','Complete']},
ja:{title:'キオスクマスター',subtitle:'さまざまなオプションを選んでキオスクをマスターしよう！',best:'最高記録',bestScore:'ベストスコア',tutorial:'💡 初心者向けチュートリアル',game:'🎮 チャレンジ開始',practice:'✨ 自由に練習',tutorialMode:'チュートリアル',practiceMode:'自由練習',gameMode:'チャレンジ',easy:'イージー',hard:'ハード',progress:'ステップ完了',showMission:'ミッション表示',hideMission:'閉じる',practiceGuide:'好きなメニューを選んで決済の流れを練習しましょう！',mission:'今日のミッション',orderProgress:'注文の進行状況',steps:['店内・持ち帰り','カート','会員ポイント','決済方法','決済完了']},
zh:{title:'自助点餐机大师',subtitle:'掌握各种选项，成为点餐机高手！',best:'最高纪录',bestScore:'我的最佳分数',tutorial:'💡 新手教程',game:'🎮 开始挑战',practice:'✨ 自由练习',tutorialMode:'教程',practiceMode:'自由练习',gameMode:'实战挑战',easy:'简单',hard:'困难',progress:'步已完成',showMission:'查看任务',hideMission:'收起任务',practiceGuide:'自由选择菜单，练习完整的点餐和结账流程！',mission:'今日任务',orderProgress:'点餐进度',steps:['用餐方式','购物车','会员积分','支付方式','完成支付']}
} as const;
export function t(locale:Locale,key:keyof typeof messages.ko):any{return messages[locale][key];}

export function menuName(id:string,locale:Locale,fallback:string):string {
 const names:Record<string,Partial<Record<Locale,string>>> = {
 americano:{en:'Americano',ja:'アメリカーノ',zh:'美式咖啡'},caffelatte:{en:'Cafe Latte',ja:'カフェラテ',zh:'拿铁'},vanillalatte:{en:'Vanilla Latte',ja:'バニララテ',zh:'香草拿铁'},
 lemonade:{en:'Lemonade',ja:'レモネード',zh:'柠檬汽水'},icedtea:{en:'Peach Iced Tea',ja:'ピーチアイスティー',zh:'蜜桃冰茶'},cappuccino:{en:'Cappuccino',ja:'カプチーノ',zh:'卡布奇诺'},
 caramel_macchiato:{en:'Caramel Macchiato',ja:'キャラメルマキアート',zh:'焦糖玛奇朵'},cold_brew:{en:'Cold Brew',ja:'コールドブリュー',zh:'冷萃咖啡'},grapefruit_ade:{en:'Grapefruit Ade',ja:'グレープフルーツエード',zh:'西柚气泡饮'},
 green_grape_ade:{en:'Green Grape Ade',ja:'マスカットエード',zh:'青提气泡饮'},earl_grey:{en:'Earl Grey Tea',ja:'アールグレイティー',zh:'伯爵茶'},chocolate_cake:{en:'Chocolate Cake',ja:'チョコレートケーキ',zh:'巧克力蛋糕'},
 croffle:{en:'Plain Croffle',ja:'プレーンクロッフル',zh:'原味可颂华夫'},cheesecake:{en:'New York Cheesecake',ja:'ニューヨークチーズケーキ',zh:'纽约芝士蛋糕'},matcha_roll:{en:'Matcha Roll Cake',ja:'抹茶ロールケーキ',zh:'抹茶蛋糕卷'}
 };
 return names[id]?.[locale] || fallback;
}
export function categoryName(category:'coffee'|'ade_tea'|'dessert',locale:Locale):string {
 const labels={ko:{coffee:'커피',ade_tea:'에이드&티',dessert:'디저트'},en:{coffee:'Coffee',ade_tea:'Ade & Tea',dessert:'Desserts'},ja:{coffee:'コーヒー',ade_tea:'エード・お茶',dessert:'デザート'},zh:{coffee:'咖啡',ade_tea:'果味饮料和茶',dessert:'甜点'}};
 return labels[locale][category];
}
export function diningLabel(type:'EAT_IN'|'TAKE_OUT',locale:Locale):string {
 const labels={ko:{EAT_IN:'먹고 가기',TAKE_OUT:'포장하기'},en:{EAT_IN:'Dine in',TAKE_OUT:'Take out'},ja:{EAT_IN:'店内で飲食',TAKE_OUT:'お持ち帰り'},zh:{EAT_IN:'店内用餐',TAKE_OUT:'外带'}};
 return labels[locale][type];
}

export function missionDescription(mission:any,locale:Locale):string {
 const dining={ko:{EAT_IN:'매장',TAKE_OUT:'포장'},en:{EAT_IN:'Dine in',TAKE_OUT:'Take out'},ja:{EAT_IN:'店内',TAKE_OUT:'持ち帰り'},zh:{EAT_IN:'店内用餐',TAKE_OUT:'外带'}}[locale];
 const membership={ko:mission.membershipAccumulate?'멤버십 적립하기':'멤버십 적립 안 함',en:mission.membershipAccumulate?'Collect membership points':'Do not collect points',ja:mission.membershipAccumulate?'会員ポイントを貯める':'ポイントを貯めない',zh:mission.membershipAccumulate?'累积会员积分':'不累积积分'}[locale];
 const payment={ko:{CASH:'현금 결제',CARD:'카드 결제',POINT:'포인트 결제'},en:{CASH:'Cash payment',CARD:'Card payment',POINT:'Points payment'},ja:{CASH:'現金払い',CARD:'カード払い',POINT:'ポイント払い'},zh:{CASH:'现金支付',CARD:'刷卡支付',POINT:'积分支付'}}[locale][mission.paymentMethod];
 const items=(mission.items||[]).map((item:any)=>{
  const temp=item.temperature?(locale==='en'?(item.temperature==='ICE'?'Iced ':'Hot '):locale==='ja'?(item.temperature==='ICE'?'アイス':'ホット'):locale==='zh'?(item.temperature==='ICE'?'冰':'热'):(item.temperature==='ICE'?'아이스 ':'핫 ')):'';
  const additions:string[]=[];
  if(item.options.shot)additions.push(locale==='en'?'extra shot':locale==='ja'?'ショット追加':locale==='zh'?'加浓缩':'샷 추가');
  if(item.options.syrup)additions.push(locale==='en'?'syrup':locale==='ja'?'シロップ追加':locale==='zh'?'加糖浆':'시럽 추가');
  const extra=additions.length? ' ('+additions.join(', ')+')':'';
  const qty=locale==='en'?item.quantity+' item(s)':locale==='ja'?item.quantity+'個':locale==='zh'?item.quantity+'份':item.quantity+'개';
  return temp+menuName(item.menuItem.id,locale,item.menuItem.name)+extra+' × '+qty;
 });
 const lead={ko:'🎯 ['+dining[mission.diningType]+']로 ',en:'🎯 Order ',ja:'🎯 ['+dining[mission.diningType]+']で',zh:'🎯 请以['+dining[mission.diningType]+']方式点餐：'}[locale];
 if(locale==='ko') return lead+items.join(' + ')+'를 담고, ['+membership+'] 단계를 거쳐, ['+payment+']로 최종 결제하세요!';
 return lead+items.join(' + ')+'; '+membership+'; '+payment+'.';
}


const uiTranslations = {
  "메인으로": [
    "Home",
    "ホーム",
    "主页"
  ],
  "소리 켜기": [
    "Turn sound on",
    "音をオン",
    "开启声音"
  ],
  "소리 끄기": [
    "Turn sound off",
    "音をオフ",
    "关闭声音"
  ],
  "주문 방식을 선택해 주세요 (Choose Dining Option)": [
    "Choose dining option",
    "飲食方法を選択してください",
    "请选择用餐方式"
  ],
  "매장 컵 또는 머그잔 이용": [
    "Reusable cup for dine-in",
    "店内用カップを使用",
    "使用店内杯具"
  ],
  "일회용 컵 및 친환경 비닐 캐리어팩": [
    "Disposable cup and carrier bag",
    "使い捨てカップと持ち帰り袋",
    "一次性杯子和环保提袋"
  ],
  "화면 아무 곳이나 원하는 버튼을 가볍게 터치해 주세요.": [
    "Tap the button you want on the screen.",
    "画面上の希望するボタンをタップしてください。",
    "轻触屏幕上想要的按钮。"
  ],
  "처음으로": [
    "Back to start",
    "最初に戻る",
    "返回首页"
  ],
  "상태:": [
    "Status:",
    "状態：",
    "状态："
  ],
  "🍽️ 매장": [
    "🍽️ Dine in",
    "🍽️ 店内",
    "🍽️ 店内用餐"
  ],
  "🛍️ 포장": [
    "🛍️ Takeout",
    "🛍️ 持ち帰り",
    "🛍️ 外带"
  ],
  "아이스고정": [
    "Iced only",
    "アイスのみ",
    "仅限冰饮"
  ],
  "🛒 선택한 장바구니": [
    "🛒 Your cart",
    "🛒 カート",
    "🛒 已选购物车"
  ],
  "담긴 상품이 없습니다. 위 메뉴판에서 음료를 담아보세요!": [
    "Your cart is empty. Choose an item above!",
    "カートは空です。上のメニューから商品を選んでください！",
    "购物车为空。请从上方菜单选择商品！"
  ],
  "아이스": [
    "Iced",
    "アイス",
    "冰"
  ],
  "핫": [
    "Hot",
    "ホット",
    "热"
  ],
  "샷추가": [
    "Extra shot",
    "ショット追加",
    "加浓缩"
  ],
  "시럽추가": [
    "Add syrup",
    "シロップ追加",
    "加糖浆"
  ],
  "제거": [
    "Remove",
    "削除",
    "移除"
  ],
  "총 결제금액": [
    "Total",
    "合計金額",
    "总金额"
  ],
  "💳 결제하기 (Pay)": [
    "💳 Checkout",
    "💳 お会計",
    "💳 去结账"
  ],
  "💳 결제 수단 선택 (Payment Method)": [
    "💳 Choose payment method",
    "💳 支払い方法を選択",
    "💳 选择支付方式"
  ],
  "원하시는 결제 수단을 터치해 주세요 (Choose how to pay)": [
    "Choose how you want to pay.",
    "希望する支払い方法を選択してください。",
    "请选择支付方式。"
  ],
  "현금 결제 (Cash)": [
    "Cash",
    "現金払い",
    "现金支付"
  ],
  "지폐 투입": [
    "Insert cash",
    "紙幣を投入",
    "投入纸币"
  ],
  "카드 결제 (Credit Card)": [
    "Credit card",
    "クレジットカード",
    "银行卡"
  ],
  "IC 카드": [
    "Insert card",
    "ICカード",
    "插入银行卡"
  ],
  "포인트 결제 (Points)": [
    "Points",
    "ポイント払い",
    "积分支付"
  ],
  "바코드 스캔": [
    "Scan barcode",
    "バーコードをスキャン",
    "扫描条码"
  ],
  "🎉 결제 완료": [
    "🎉 Payment complete",
    "🎉 支払い完了",
    "🎉 支付完成"
  ],
  "💳 카드 결제": [
    "💳 Card payment",
    "💳 カード払い",
    "💳 银行卡支付"
  ],
  "💵 현금 결제": [
    "💵 Cash payment",
    "💵 現金払い",
    "💵 现金支付"
  ],
  "📱 포인트 결제": [
    "📱 Points payment",
    "📱 ポイント払い",
    "📱 积分支付"
  ],
  "주문이 주방으로 전송되었습니다!": [
    "Your order has been sent to the kitchen!",
    "注文がキッチンに送信されました！",
    "订单已发送至厨房！"
  ],
  "리더기에 카드를 삽입해 주세요": [
    "Please insert your card into the reader.",
    "カードリーダーにカードを挿入してください。",
    "请将银行卡插入读卡器。"
  ],
  "지폐 투입구에 현금을 넣어주세요": [
    "Please insert cash into the slot.",
    "紙幣投入口に現金を入れてください。",
    "请将现金放入纸币入口。"
  ],
  "바코드 리더기에 바코드를 대주세요": [
    "Hold the barcode up to the scanner.",
    "バーコードをスキャナーにかざしてください。",
    "请将条码对准扫描器。"
  ],
  "도전 결과 리포트": [
    "Challenge results",
    "チャレンジ結果",
    "挑战结果"
  ],
  "미션 성공 조건과 내 주문 상태 비교 분석": [
    "Compare your order with the mission requirements",
    "ミッション条件と注文内容を比較",
    "比较任务要求与订单状态"
  ],
  "최종 도전 점수": [
    "Final score",
    "最終スコア",
    "最终挑战分数"
  ],
  "최고 기록 경신!": [
    "New high score!",
    "最高記録更新！",
    "打破最高纪录！"
  ],
  "단계별 미션 달성율": [
    "Mission progress by step",
    "ステップ別ミッション達成率",
    "各阶段任务完成率"
  ],
  "1단계: 식사 방식 선택": [
    "Step 1: Dining option",
    "ステップ1：飲食方法",
    "第1步：用餐方式"
  ],
  "2단계: 메뉴/옵션/수량 정확히 담기": [
    "Step 2: Correct items and options",
    "ステップ2：商品・オプション・数量",
    "第2步：正确选择商品和选项"
  ],
  "3단계: 멤버십 적립 미션 수행": [
    "Step 3: Membership points",
    "ステップ3：会員ポイント",
    "第3步：会员积分"
  ],
  "4단계: 지정된 결제수단 클릭": [
    "Step 4: Select payment method",
    "ステップ4：支払い方法",
    "第4步：选择支付方式"
  ],
  "5단계: 결제 완료": [
    "Step 5: Complete payment",
    "ステップ5：支払い完了",
    "第5步：完成支付"
  ],
  "장바구니 미정합 경고": [
    "Cart does not match",
    "カート内容が一致しません",
    "购物车内容不匹配"
  ],
  "오늘의 미션과 다릅니다.": [
    "It does not match today's mission.",
    "今日のミッションと一致しません。",
    "与今日任务不符。"
  ],
  "🙋‍♀️ 뒤로가서 고치기": [
    "🙋‍♀️ Go back and edit",
    "🙋‍♀️ 戻って修正",
    "🙋‍♀️ 返回修改"
  ],
  "💸 그냥 결제할래요": [
    "💸 Continue to payment",
    "💸 このまま支払う",
    "💸 仍然结账"
  ],
  "튜토리얼 완료!": [
    "Tutorial complete!",
    "チュートリアル完了！",
    "教程完成！"
  ],
  "본게임 난이도 선택": [
    "Choose challenge difficulty",
    "難易度を選択",
    "选择挑战难度"
  ],
  "원하는 난이도를 선택하여 도전을 시작하세요!": [
    "Choose a difficulty to start.",
    "難易度を選んで開始してください。",
    "选择难度并开始挑战。"
  ],
  "이지 모드 (Easy)": [
    "Easy mode",
    "イージーモード",
    "简单模式"
  ],
  "랜덤 메뉴 1개 주문 (수량 1개 고정)": [
    "Order one random item (quantity fixed at 1)",
    "ランダム商品を1つ注文（数量1固定）",
    "点一份随机商品（数量固定为1）"
  ],
  "하드 모드 (Hard)": [
    "Hard mode",
    "ハードモード",
    "困难模式"
  ],
  "여러 메뉴 + 복잡한 옵션 조합 주문": [
    "Order multiple items with complex options",
    "複数商品と複雑なオプションを注文",
    "点多种商品并组合复杂选项"
  ],
  "취소 (Go back)": [
    "Cancel",
    "キャンセル",
    "取消"
  ],
  "멤버십 포인트 적립": [
    "Membership points",
    "会員ポイント",
    "会员积分"
  ],
  "주문 결제 전에 멤버십 포인트를 적립하시겠습니까?": [
    "Would you like to collect membership points before paying?",
    "支払い前に会員ポイントを貯めますか？",
    "付款前要累积会员积分吗？"
  ],
  "📞 휴대폰 번호 입력하여 적립": [
    "📞 Enter phone number to collect points",
    "📞 電話番号を入力してポイントを貯める",
    "📞 输入手机号累积积分"
  ],
  "🙅‍♂️ 적립 안함 (취소)": [
    "🙅‍♂️ Do not collect points",
    "🙅‍♂️ ポイントを貯めない",
    "🙅‍♂️ 不累积积分"
  ],
  "멤버십 적립 번호 입력": [
    "Enter membership number",
    "会員番号を入力",
    "输入会员号码"
  ],
  "실제 전화번호 대신 임의의 연습용 번호를 입력해 주세요.": [
    "Enter a made-up practice number, not your real phone number.",
    "実際の電話番号ではなく練習用の番号を入力してください。",
    "请输入虚构的练习号码，不要使用真实手机号。"
  ],
  "지우기": [
    "Clear",
    "消去",
    "清除"
  ],
  "✨ 적립 완료 (Confirm)": [
    "✨ Confirm points",
    "✨ ポイントを確定",
    "✨ 确认积分"
  ],
  "미션 불일치! (Mission Failed)": [
    "Mission mismatch!",
    "ミッション不一致！",
    "任务不匹配！"
  ]
  ,"컵 온도 선택 (필수)": ["Choose temperature (Required)","カップの温度を選択（必須）","选择饮品温度（必选）"]
  ,"추가 옵션 선택 (선택)": ["Add-ons (Optional)","追加オプション（任意）","附加选项（可选）"]
  ,"아이스 (+0원)": ["Iced (+₩0)","アイス（+₩0）","冰（+₩0）"]
  ,"핫 (+0원)": ["Hot (+₩0)","ホット（+₩0）","热（+₩0）"]
  ,"취소": ["Cancel","キャンセル","取消"]
  ,"기본 금액: ": ["Base price: ","基本料金：","基础价格："]
  ,"옵션 추가: +": ["Add-ons: +","オプション追加：+","附加选项：+"]
  ,"음료를 차갑게(아이스) 마실지, 따뜻하게(핫) 마실지 필수 선택하는 영역이에요.": ["Choose whether you want your drink iced or hot.","飲み物をアイスかホットから選択します。","请选择冰饮或热饮。"]
  ,"샷 추가(커피 진하게)나 시럽 추가(달콤하게) 등 내 입맛에 맞게 조절하는 추가 옵션이에요.": ["Customize your drink with an extra shot or syrup.","エスプレッソショットやシロップを追加できます。","可以添加浓缩咖啡或糖浆来定制饮品。"]
  ,"선택한 옵션과 수량을 확인하고 장바구니에 담는 버튼이에요!": ["Review your options and add the item to your cart.","オプションと数量を確認してカートに追加します。","确认选项和数量后加入购物车。"]
  ,"오늘의 미션을 확인해 주세요.": ["Please check today's mission.","今日のミッションを確認してください。","请查看今日任务。"]
  ,"미션 및 주문 진행도": ["Mission and order progress","ミッションと注文の進行状況","任务与订单进度"]
  ,"미션 내용 펼쳐 보기": ["Show mission details","ミッション詳細を表示","展开任务详情"]
};
const typedUiTranslations = uiTranslations as unknown as Record<string, [string,string,string]>;
export function tx(locale: Locale, korean: string): string {
  if (locale === 'ko') return korean;
  const translated = typedUiTranslations[korean];
  return translated ? translated[locale === 'en' ? 0 : locale === 'ja' ? 1 : 2] : korean;
}
