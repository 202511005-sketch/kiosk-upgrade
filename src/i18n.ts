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
