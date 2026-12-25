// 盲聽擬音劇場 v2｜40 道超高辨識度原創盲聽劇本（搭配 36 種正版 foleykit CC0 擬音＋無限隨機出題機）

export const CATEGORIES = [
  { id: 'all', label: '🎭 全部劇本 (40)' },
  { id: 'home', label: '🏠 居家爆笑' },
  { id: 'campus', label: '🏫 校園＆休閒' },
  { id: 'nature', label: '🐾 動物＆自然' },
  { id: 'street', label: '🚗 街頭＆偵探' }
];

export const SCENARIOS = [
  // =======================================================
  // 🏠 居家爆笑（10 題）
  // =======================================================
  {
    id: 'h01_oversleep',
    cat: 'home',
    title: '週一早上的極限遲到',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'alarm_clock', gapBefore: 0.05 },
      { id: 'step_stairs', gapBefore: 0.1 },
      { id: 'door_slam', gapBefore: 0.1 },
      { id: 'car_horn', gapBefore: 0.15 }
    ],
    options: [
      '雙鈴鬧鐘狂響才驚醒，衝下樓梯大力甩門出門，結果差點被路邊汽車按喇叭！',
      '半夜火災警報響起，消防車開到樓下按喇叭',
      '郵差按門鈴送信，結果主人把門反鎖在外面',
      '在飯店退房忘記拿行李，櫃檯追出來叫住你'
    ],
    ans: 0,
    wrongHint: '再聽一次開頭那個超吵的「老式雙鈴鬧鐘」＋衝下樓梯＋甩門，最後還被叭叭催促！',
    revealText: '老式雙鈴鬧鐘狂響→急促衝下樓梯→砰大力甩門→汽車喇叭叭叭，完全就是週一睡過頭實況！'
  },
  {
    id: 'h02_slack_toilet',
    cat: 'home',
    title: '躲進廁所偷懶被抓包',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'keyboard', gapBefore: 0.05 },
      { id: 'phone_vibrate', gapBefore: 0.15 },
      { id: 'toilet_lid', gapBefore: 0.15 },
      { id: 'door_knock', gapBefore: 0.1 }
    ],
    options: [
      '電腦打字打到一半手機狂震，乾脆躲去廁所滑手機，結果外面突然響起敲門聲！',
      '工程師在浴室裡修筆電，不小心把滑鼠掉進馬桶',
      '快遞員來送新買的機械鍵盤，順便借用廁所',
      '爸爸在書房打電動，媽媽敲門叫他去倒垃圾'
    ],
    ans: 0,
    wrongHint: '哈哈猜偏囉！注意第 1 個是鍵盤打字，第 2 個是手機震動，第 3 個「啪」一聲是在浴室喔！',
    revealText: '鍵盤打字→手機震動誘惑→躲去廁所蓋馬桶蓋偷滑→外面「叩叩叩」有人在等啦！'
  },
  {
    id: 'h03_cat_party',
    cat: 'home',
    title: '慶功宴的頭號破壞王',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'cork_pop', gapBefore: 0.1 },
      { id: 'glasses_toast', gapBefore: 0.15 },
      { id: 'ice_shatter', gapBefore: 0.15 },
      { id: 'cat_meow', gapBefore: 0.1 }
    ],
    options: [
      '慶功宴剛「啵」開香檳乾杯，家裡貓咪順手把酒杯掃下桌摔碎，還無辜喵一聲！',
      '廚師開紅酒做菜，結果把冷凍冰塊灑滿地板',
      '小貓咪學會自己開汽水喝，喝完開心叫了一聲',
      '兩隻貓咪在廚房打架，撞倒了架上的醬油瓶'
    ],
    ans: 0,
    wrongHint: '聽開頭超清脆的「啵！」跟「叮～」乾杯聲，最後碎掉以後竟然傳來一聲超無辜的動物叫！',
    revealText: '香檳開瓶啵→高腳杯乾杯→玻璃摔碎→主子「喵嗚～」裝無辜，養貓家庭必懂！'
  },
  {
    id: 'h04_midnight_microwave',
    cat: 'home',
    title: '半夜偷吃宵夜大失敗',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'microwave', gapBefore: 0.05 },
      { id: 'pot_lid', gapBefore: 0.15 },
      { id: 'dog_bark', gapBefore: 0.1 },
      { id: 'door_slam', gapBefore: 0.1 }
    ],
    options: [
      '半夜微波宵夜「逼逼逼」好了，一拿卻把鍋蓋撞掉鏗鏘響，狗狗衝出來汪汪叫趕快甩門逃！',
      '用微波爐烤爆米花爆炸，把家裡小狗嚇跑出門',
      '小偷半夜潛入廚房偷鍋子，被看門狗咬了一口',
      '早上鬧鐘響了，狗狗幫忙把房間門撞開叫你起床'
    ],
    ans: 0,
    wrongHint: '先聽第 1 軌超明顯的「微波爐逼逼逼」加熱完成，接下來廚房掉了超響的金屬鍋蓋，吵醒了誰？',
    revealText: '微波爐逼逼逼→鍋蓋掉地鏗鏘搖晃→狗狗汪汪抓包→砰！趕快把門關起來滅證！'
  },
  {
    id: 'h05_kettle_panic',
    cat: 'home',
    title: '燒開水忘記關火啦！',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'keyboard', gapBefore: 0.05 },
      { id: 'kettle', gapBefore: 0.1 },
      { id: 'step_tile', gapBefore: 0.1 },
      { id: 'pot_lid', gapBefore: 0.1 }
    ],
    options: [
      '專心打電腦完全忘記廚房在燒水，水壺嗚嗚狂叫才急踩磁磚衝進去，手忙腳亂撞掉鍋蓋！',
      '火車開過平交道鳴笛，乘客急忙跑進車站',
      '在書房吹笛子練習音樂課，不小心把鐵盒踢倒',
      '爸爸在廚房煮泡麵，邊煮邊打字回老闆訊息'
    ],
    ans: 0,
    wrongHint: '聽第 2 個越飆越高的尖銳哨聲——那不是火車，是廚房水滾開的傳統鳴笛水壺喔！',
    revealText: '專心敲鍵盤→水壺滾水狂鳴→急踩磁磚奔進廚房→慌張撞掉金屬鍋蓋，媽媽會氣死😆'
  },
  {
    id: 'h06_forgot_keys',
    cat: 'home',
    title: '出門鎖門才發現鑰匙…',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'keys', gapBefore: 0.1 },
      { id: 'door_latch', gapBefore: 0.15 },
      { id: 'door_slam', gapBefore: 0.1 },
      { id: 'door_knock', gapBefore: 0.25 }
    ],
    options: [
      '拿鑰匙反鎖門砰一聲帥氣出門，走了三步發現拿錯串鑰匙，只好回頭狂敲門求救！',
      '鎖匠來家裡修門鎖，修完用力測試門會不會壞',
      '搬家工人把大門拆下來換成新的電子鎖',
      '鄰居來還借走的備份鑰匙，聊兩句就走了'
    ],
    ans: 0,
    wrongHint: '聽聽順序：鑰匙叮噹→門鎖咔嚓→砰一聲關上→過半秒竟然自己乖乖「叩叩叩」敲門！',
    revealText: '出門最糗瞬間：帥氣甩門上鎖後，立刻發現沒帶對鑰匙，只能叩叩叩拜託家人開門！'
  },
  {
    id: 'h07_grandma_morning',
    cat: 'home',
    title: '阿嬤家的超準時早晨',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'rooster', gapBefore: 0.05 },
      { id: 'alarm_clock', gapBefore: 0.15 },
      { id: 'kettle', gapBefore: 0.15 },
      { id: 'car_start', gapBefore: 0.15 }
    ],
    options: [
      '鄉下清晨公雞喔喔啼＋雙鈴鬧鐘連環轟炸，阿公燒完開水立刻發動汽車出門買菜！',
      '動物園開門前管理員開車去餵公雞吃早餐',
      '露營睡到一半公雞飛上車頂叫，大家嚇得開車逃跑',
      '鬧鐘壞掉一直響，只好拿去修車廠修理'
    ],
    ans: 0,
    wrongHint: '第一聲就破梗啦！超級響亮的「喔喔喔～」清晨公雞報曉，接著鬧鐘、燒水壺、汽車發動！',
    revealText: '回鄉下阿嬤家根本不可能賴床：公雞叫完鬧鐘叫，接著燒開水跟發動引擎出門買燒餅油條！'
  },
  {
    id: 'h08_coin_bet',
    cat: 'home',
    title: '丟銅板決定誰洗碗！',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'coin_spin', gapBefore: 0.1 },
      { id: 'pot_lid', gapBefore: 0.15 },
      { id: 'door_slam', gapBefore: 0.15 },
      { id: 'cat_meow', gapBefore: 0.1 }
    ],
    options: [
      '丟硬幣猜正反面決定誰洗碗，輸的人氣到摔鍋蓋甩門回房，只剩貓咪在旁邊看戲！',
      '打破存錢筒數零錢，結果硬幣全滾進炒菜鍋裡',
      '去販賣機投幣買飲料，機器卡錢氣到拍打機身',
      '魔術師表演硬幣變不見，結果把貓咪變出來'
    ],
    ans: 0,
    wrongHint: '仔細聽第 1 軌那個在桌上「越轉越快最後啪倒下」的金屬聲，那就是硬幣旋轉喔！',
    revealText: '硬幣旋轉定勝負→輸家氣呼呼丟鍋蓋→砰一聲甩門→旁邊貓咪冷眼「喵～」了一聲！'
  },
  {
    id: 'h09_rain_window_cozy',
    cat: 'home',
    title: '颱風夜的溫暖室內避風港',
    difficulty: '⭐ 入門',
    bg: 'rain',
    events: [
      { id: 'fire', gapBefore: 0.2 },
      { id: 'kettle', gapBefore: 0.15 },
      { id: 'glasses_toast', gapBefore: 0.15 },
      { id: 'cat_meow', gapBefore: 0.1 }
    ],
    options: [
      '外面傾盆大雨，屋裡生著暖呼呼壁爐燒熱茶乾杯，連貓咪都舒服地喵了一聲！',
      '下雨天在屋頂烤肉，結果雨太大把火淋熄了',
      '家裡停電點蠟燭吃泡麵，不小心打翻熱水壺',
      '帶貓咪去海邊露營，結果遇上午後雷陣雨'
    ],
    ans: 0,
    wrongHint: '感受一下這個超級療癒的畫面：大雨鋪底＋木柴劈啪燒＋熱茶水滾＋舉杯乾杯＋貓咪撒嬌！',
    revealText: '最享受的雨天宅家儀式感：外頭下雨、屋內壁爐劈啪、熱茶乾杯，貓主子也給讚！'
  },
  {
    id: 'h10_phone_bathroom',
    cat: 'home',
    title: '手機差點掉進馬桶的驚魂',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'phone_vibrate', gapBefore: 0.05 },
      { id: 'step_tile', gapBefore: 0.1 },
      { id: 'puddle', gapBefore: 0.1 },
      { id: 'toilet_lid', gapBefore: 0.1 }
    ],
    options: [
      '邊踩浴室磁磚邊接震動電話，結果手滑手機「噗通」落水，嚇得趕快蓋上馬桶蓋裝沒事！',
      '在浴室幫狗狗洗澡，結果手機突然響起來',
      '雨天穿拖鞋走進浴室，把地板踩得濕答答',
      '洗完澡出來發現馬桶水箱漏水淹滿地'
    ],
    ans: 0,
    wrongHint: '順序超戲劇化：手機嗡嗡震動→磁磚腳步→「噗滋」水花四濺→最後「啪！」馬桶蓋蓋上！',
    revealText: '所有人的共同噩夢：在浴室接電話手滑濺起水花，只好火速蓋上馬桶蓋冷靜三秒😂'
  },

  // =======================================================
  // 🏫 校園＆休閒（10 題）
  // =======================================================
  {
    id: 'c01_rec_hall',
    cat: 'campus',
    title: '綜合休閒館冠軍誕生！',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'pingpong', gapBefore: 0.1 },
      { id: 'billiard', gapBefore: 0.15 },
      { id: 'desk_bell', gapBefore: 0.15 },
      { id: 'camera', gapBefore: 0.1 }
    ],
    options: [
      '休閒館打完桌球又打撞球，贏球超興奮按櫃檯服務鈴叫老闆來幫忙拍照打卡！',
      '在教室裡玩彈珠不小心撞到玻璃，老師拍照存證',
      '去保齡球館打全倒，機器鈴響自動幫你拍照',
      '上自然課做牛頓擺實驗，同學用相機錄影'
    ],
    ans: 0,
    wrongHint: '前兩個是超經典運動聲：先是「乒乓球越彈越快」再來「撞球清脆互撞」，最後「叮！」＋「喀嚓」！',
    revealText: '乒乓球彈跳→撞球互撞→櫃檯按鈴「叮！」→相機快門喀嚓留念，週末休閒全餐！'
  },
  {
    id: 'c02_hotel_checkin',
    cat: 'campus',
    title: '畢業旅行飯店 Check-in！',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'desk_bell', gapBefore: 0.1 },
      { id: 'keys', gapBefore: 0.15 },
      { id: 'step_concrete', gapBefore: 0.15 },
      { id: 'door_latch', gapBefore: 0.1 }
    ],
    options: [
      '到飯店按「叮！」櫃檯服務鈴拿房門鑰匙，走過長長走廊「咔嚓」打開房間大門！',
      '進銀行按警鈴領保險箱鑰匙，走進地下金庫',
      '老師按鈴集合全班去器材室拿籃球',
      '下課搶答按鈴贏得獎品，開心跑回座位'
    ],
    ans: 0,
    wrongHint: '聽開頭那個高級的「叮——」櫃檯服務鈴，接著拿鑰匙、走走廊、咔嚓開鎖進門！',
    revealText: '畢旅最期待的瞬間：櫃檯叮一聲領鑰匙→踩著腳步找房間→咔嚓開門準備跳床！'
  },
  {
    id: 'c03_table_tennis_bet',
    cat: 'campus',
    title: '體育館桌球王的最後一球',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'step_tile', gapBefore: 0.05 },
      { id: 'pingpong', gapBefore: 0.1 },
      { id: 'desk_bell', gapBefore: 0.15 },
      { id: 'glasses_toast', gapBefore: 0.1 }
    ],
    options: [
      '走進球館打了一場精彩桌球殺球，裁判按鈴宣布獲勝，兩人舉杯飲料乾杯慶祝！',
      '在餐廳不小心把玻璃彈珠掉在地上滾到廚房',
      '音樂課老師敲三角鐵，同學輪流拍球打節拍',
      '下課打躲避球被砸到水壺，全班舉水壺乾杯'
    ],
    ans: 0,
    wrongHint: '第 2 軌那個輕巧又越彈越快的「嗒、嗒、嗒嗒嗒」正是標準的乒乓球落地聲喔！',
    revealText: '進場腳步→乒乓球落地定勝負→按鈴宣布獲勝→舉杯乾杯（小學生喝麥香紅茶乾杯啦）！'
  },
  {
    id: 'c04_report_deadline',
    cat: 'campus',
    title: '作業死線前的終極衝刺',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'keyboard', gapBefore: 0.05 },
      { id: 'alarm_clock', gapBefore: 0.15 },
      { id: 'step_stairs', gapBefore: 0.1 },
      { id: 'door_knock', gapBefore: 0.1 }
    ],
    options: [
      '在電腦前瘋狂打報告直到鬧鐘提醒時間到，急衝下樓梯敲老師辦公室的門交作業！',
      '在網咖打遊戲打到鬧鐘響，衝去買泡麵',
      '半夜寫程式寫到睡著，頭壓在鍵盤上吵醒室友',
      '圖書館打烊鈴響，同學急忙把書放回書架'
    ],
    ans: 0,
    wrongHint: '感受一下緊張節奏：鍵盤瘋狂啪啪打字→鬧鐘叮鈴鈴時間到→衝下樓梯→叩叩叩交件！',
    revealText: '拖延症末期真實寫照：死線前狂敲鍵盤→鬧鐘響起→衝下樓→敲門大喊「老師我寫完了！」'
  },
  {
    id: 'c05_photo_dog',
    cat: 'campus',
    title: '校外教學拍萌犬大失敗',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'camera', gapBefore: 0.1 },
      { id: 'dog_bark', gapBefore: 0.15 },
      { id: 'step_stairs', gapBefore: 0.1 },
      { id: 'door_slam', gapBefore: 0.1 }
    ],
    options: [
      '想偷拍路邊看門大狗，結果相機快門一響狗狗立刻汪汪暴衝，嚇得衝下階梯砰一聲關門！',
      '幫自家狗狗拍沙龍照，結果狗狗興奮衝去開門',
      '攝影師在公園拍松鼠，意外拍到一隻大狗',
      '警察用測速照相機拍到超速汽車'
    ],
    ans: 0,
    wrongHint: '聽第 1 軌清脆的「喀嚓」相機快門，立刻引爆第 2 軌的狗狗汪汪大叫＋急跑摔門！',
    revealText: '偷拍柴犬「喀嚓！」→狗狗不爽「汪汪！」→拔腿狂奔下階梯→砰一聲逃進屋裡！'
  },
  {
    id: 'c06_pool_hall_coin',
    cat: 'campus',
    title: '撞球間投幣開局！',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'coin_spin', gapBefore: 0.1 },
      { id: 'billiard', gapBefore: 0.15 },
      { id: 'cork_pop', gapBefore: 0.15 },
      { id: 'glasses_toast', gapBefore: 0.1 }
    ],
    options: [
      '丟硬幣決定誰先開球，一桿進洞撞球清脆互撞，大家立刻開汽水慶祝乾杯！',
      '在夜市打彈珠台贏了一大堆代幣去換飲料',
      '老闆在櫃檯數硬幣，不小心把玻璃瓶撞破',
      '兩個人在客廳玩大富翁，丟骰子丟到杯子裡'
    ],
    ans: 0,
    wrongHint: '聽聽那四個超級清脆的聲音：硬幣轉啊轉→「喀！」撞球互撞→「啵！」開瓶→乾杯！',
    revealText: '硬幣決定開球權→清脆撞球衝球聲→「啵！」開瓶→玻璃杯乾杯，滿滿勝利氣氛！'
  },
  {
    id: 'c07_campus_bike_rain',
    cat: 'campus',
    title: '放學騎車遇上午後雷陣雨',
    difficulty: '⭐ 入門',
    bg: 'rain',
    events: [
      { id: 'bicycle_bell', gapBefore: 0.2 },
      { id: 'puddle', gapBefore: 0.15 },
      { id: 'thunder', gapBefore: 0.15 },
      { id: 'door_knock', gapBefore: 0.1 }
    ],
    options: [
      '放學下大雨騎腳踏車狂按叮鈴鈴借過，濺起大水花又遇轟雷，衝到家門口急敲門！',
      '外送員騎機車淋雨送餐，在巷口滑倒',
      '假日去河濱公園騎腳踏車，順便在溪邊玩水',
      '學校下課鐘響，大家撐傘慢慢走回家'
    ],
    ans: 0,
    wrongHint: '背景是大雨，接著響起超清脆的「叮鈴鈴」腳踏車鈴＋踩水花＋炸雷＋急敲木門！',
    revealText: '台灣學生放學經典回憶：騎單車叮鈴鈴衝雨幕→壓過大水坑→大雷嚇一跳→回家狂叩門！'
  },
  {
    id: 'c08_library_phone',
    cat: 'campus',
    title: '圖書館裡的社死現場',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'step_concrete', gapBefore: 0.05 },
      { id: 'phone_vibrate', gapBefore: 0.15 },
      { id: 'coin_spin', gapBefore: 0.15 },
      { id: 'door_latch', gapBefore: 0.1 }
    ],
    options: [
      '安靜圖書館裡手機突然在木桌上狂震，慌張想關靜音還把銅板撞掉狂轉，只好默默開門逃走！',
      '去電信行修手機，結果測試震動時掉出零錢',
      '老師上課手機響，叫班長去鎖教室門',
      '在銀行櫃檯等叫號，邊滑手機邊玩硬幣'
    ],
    ans: 0,
    wrongHint: '想像一個超安靜的空間：突然手機在木桌上「嗡—嗡—嗡」，手忙腳亂又把硬幣弄掉轉個不停…',
    revealText: '越安靜的地方越容易出糗：手機木桌狂震＋銅板掉桌旋轉 3 秒，全場都在看你，只能悄悄開門閃人！'
  },
  {
    id: 'c09_teacher_office',
    cat: 'campus',
    title: '被叫去導師室的緊張路途',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'step_concrete', gapBefore: 0.05 },
      { id: 'door_knock', gapBefore: 0.15 },
      { id: 'door_latch', gapBefore: 0.15 },
      { id: 'keyboard', gapBefore: 0.1 }
    ],
    options: [
      '走過安靜長走廊，緊張敲三下辦公室木門咔嚓進去，老師正一邊啪啪打字一邊等你！',
      '跑去電腦教室上課，結果門鎖住了進不去',
      '同學來借掃具，順便幫老師修電腦',
      '放學最後一個留校鎖門的股長'
    ],
    ans: 0,
    wrongHint: '聽那個一步一步走近的走廊回音腳步→禮貌敲三下門→門鎖咔嚓打開→裡面傳來鍵盤打字聲！',
    revealText: '「老師找你去辦公室一下！」走廊腳步→敲門→開鎖→老師邊打成績邊轉頭看你！'
  },
  {
    id: 'c10_summer_beach_party',
    cat: 'campus',
    title: '暑假海邊沙灘慶祝派對',
    difficulty: '⭐ 入門',
    bg: 'ocean',
    events: [
      { id: 'camera', gapBefore: 0.25 },
      { id: 'cork_pop', gapBefore: 0.15 },
      { id: 'glasses_toast', gapBefore: 0.15 },
      { id: 'fire', gapBefore: 0.1 }
    ],
    options: [
      '暑假海邊聽著海浪聲拍照打卡、啵一聲開氣泡飲乾杯，晚上還在沙灘生起暖暖營火！',
      '漁夫出海捕魚遇上大風浪，趕緊回港生火取暖',
      '去水族館參觀拍照，順便在餐廳吃大餐',
      '颱風天去海邊觀浪被海巡人員勸離'
    ],
    ans: 0,
    wrongHint: '聽背景一波波超療癒的海浪聲，搭配相機快門＋開瓶啵＋乾杯＋營火劈啪聲！',
    revealText: '夢幻暑假沙灘行程：海浪拍岸→拍大合照→開香檳乾杯→沙灘營火晚會！'
  },

  // =======================================================
  // 🐾 動物＆自然（10 題）
  // =======================================================
  {
    id: 'n01_rain_dog_bike',
    cat: 'nature',
    title: '雨天濺到汪星人的慘劇',
    difficulty: '⭐ 入門',
    bg: 'rain',
    events: [
      { id: 'bicycle_bell', gapBefore: 0.2 },
      { id: 'puddle', gapBefore: 0.15 },
      { id: 'dog_bark', gapBefore: 0.1 },
      { id: 'step_stairs', gapBefore: 0.1 }
    ],
    options: [
      '下雨天騎腳踏車壓過積水噴到路邊狗狗，狗狗氣到汪汪追上來，只好棄車狂奔上階梯！',
      '騎腳踏車載狗狗去公園淋雨散步',
      '外送員按門鈴送狗飼料，結果忘記帶雨傘',
      '小狗自己跳進水坑玩水，玩完回家吹毛'
    ],
    ans: 0,
    wrongHint: '聽聽這連環悲劇：下雨＋腳踏車鈴叮鈴鈴＋水花四濺＋狗狗暴怒汪汪叫！',
    revealText: '惹誰都別惹路邊剛洗完澡的狗狗：壓水坑濺濕牠，立刻收穫追逐戰一場！'
  },
  {
    id: 'n02_night_cabin',
    cat: 'nature',
    title: '深夜山林小木屋的敲門聲',
    difficulty: '⭐ 入門',
    bg: 'wind',
    events: [
      { id: 'owl', gapBefore: 0.25 },
      { id: 'thunder', gapBefore: 0.2 },
      { id: 'door_knock', gapBefore: 0.2 },
      { id: 'door_latch', gapBefore: 0.15 }
    ],
    options: [
      '強風呼嘯的深夜，貓頭鷹咕咕叫完突然一道炸雷，小木屋門外竟響起三聲敲門與開鎖聲…',
      '早起去森林賞鳥，順便參觀國家公園木屋',
      '颱風天貓頭鷹飛進陽台避雨，主人開門餵牠',
      '獵人在森林裡蓋木屋敲釘子'
    ],
    ans: 0,
    wrongHint: '氛圍超毛！先聽強風跟深夜「咕—咕—」貓頭鷹叫，緊接著一道炸雷＋木門叩叩叩！',
    revealText: '山林試膽大會標準配備：呼嘯強風→貓頭鷹叫→炸雷→三聲敲門→門鎖咔嚓轉動！'
  },
  {
    id: 'n03_farm_chaos',
    cat: 'nature',
    title: '農場動物清晨大合唱',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'rooster', gapBefore: 0.05 },
      { id: 'dog_bark', gapBefore: 0.15 },
      { id: 'cat_meow', gapBefore: 0.15 },
      { id: 'door_slam', gapBefore: 0.15 }
    ],
    options: [
      '清晨公雞喔喔啼把狗狗跟貓咪全吵醒一起大合唱，農夫崩潰砰一聲把窗門關起來繼續睡！',
      '寵物店早上開門做生意，所有動物排隊吃早餐',
      '森林裡動物開運動會，裁判關門開始比賽',
      '一隻貓咪學公雞叫，把家裡小狗嚇跑了'
    ],
    ans: 0,
    wrongHint: '一聽就笑出來！公雞→狗狗→貓咪輪流叫完一輪，最後「砰！」一聲甩門圖個清靜！',
    revealText: '清晨農場交響曲：公雞啼完換狗吠、狗吠完換貓叫，主人直接甩門拒聽😂'
  },
  {
    id: 'n04_camping_storm',
    cat: 'nature',
    title: '營火露營遇到突襲雷雨',
    difficulty: '⭐ 入門',
    bg: 'fire',
    events: [
      { id: 'owl', gapBefore: 0.2 },
      { id: 'thunder', gapBefore: 0.15 },
      { id: 'puddle', gapBefore: 0.15 },
      { id: 'car_start', gapBefore: 0.15 }
    ],
    options: [
      '原本在森林生營火聽貓頭鷹叫超浪漫，結果一道炸雷下大雨踩滿泥水，大家秒發動汽車撤退！',
      '消防車半夜開進森林撲滅營火',
      '開車去山上看夜景，意外發現一隻貓頭鷹',
      '在溪邊烤肉時不小心把車鑰匙掉進火堆'
    ],
    ans: 0,
    wrongHint: '前半段超Chill（營火劈啪＋貓頭鷹），後半段畫風突變（轟隆炸雷＋踩水花＋發動車子快逃）！',
    revealText: '露營老手最懂的撤帳速度：雷聲一炸，火滅水淹，全員上車發動引擎回家睡冷氣房！'
  },
  {
    id: 'n05_cat_keyboard',
    cat: 'nature',
    title: '主子幫我寫完了期末報告',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'keyboard', gapBefore: 0.05 },
      { id: 'cat_meow', gapBefore: 0.15 },
      { id: 'ice_shatter', gapBefore: 0.15 },
      { id: 'phone_vibrate', gapBefore: 0.1 }
    ],
    options: [
      '打報告打到一半貓咪撒嬌跳上桌喵一聲，順腳把冰水杯踢碎，還剛好震動收到老闆奪命連環叩！',
      '電腦鍵盤壞掉發出怪聲，嚇到旁邊睡覺的貓咪',
      '在貓咪咖啡廳邊喝冰沙邊用手機點餐',
      '貓咪打翻電腦鍵盤，手機自動幫你報警'
    ],
    ans: 0,
    wrongHint: '細聽四段崩潰瞬間：鍵盤打字→貓咪跳上來喵→杯子碎裂→偏偏這時手機震動響起！',
    revealText: 'WFH 居家辦公最崩潰四連擊：打字→貓踩鍵盤→冰杯摔破→老闆還剛好打來震不停！'
  },
  {
    id: 'n06_beach_dog',
    cat: 'nature',
    title: '海邊遛狗拍照失控記',
    difficulty: '⭐ 入門',
    bg: 'ocean',
    events: [
      { id: 'dog_bark', gapBefore: 0.2 },
      { id: 'puddle', gapBefore: 0.15 },
      { id: 'camera', gapBefore: 0.15 },
      { id: 'car_horn', gapBefore: 0.15 }
    ],
    options: [
      '帶狗狗去海邊衝進浪花裡玩水汪汪大叫，主人喀嚓連拍，結果路邊接駁車按喇叭催上車啦！',
      '狗狗在浴室洗澡不肯出來，主人拍照留念',
      '衝浪選手掉進海裡，救生艇按喇叭去救人',
      '在漁港買海鮮拍照，被貨車喇叭嚇一跳'
    ],
    ans: 0,
    wrongHint: '背景是澎湃海浪，接著狗狗開心汪汪＋濺水花＋相機快門＋汽車喇叭催集合！',
    revealText: '海浪＋狗叫＋濺水＋快門＋叭叭催上車，超有畫面的週末海邊一日遊！'
  },
  {
    id: 'n07_owl_bicycle',
    cat: 'nature',
    title: '夜騎河濱公園的奇遇',
    difficulty: '⭐⭐ 進階',
    bg: 'wind',
    events: [
      { id: 'bicycle_bell', gapBefore: 0.2 },
      { id: 'owl', gapBefore: 0.2 },
      { id: 'puddle', gapBefore: 0.15 },
      { id: 'keys', gapBefore: 0.15 }
    ],
    options: [
      '夜晚迎著強風騎腳踏車經過樹林聽到貓頭鷹叫，一分神壓過水坑，回家趕緊掏鑰匙開門！',
      '騎單車去動物園夜宿，不小心弄丟鑰匙',
      '外送員半夜騎車迷路，遇到會學貓頭鷹叫的鳥',
      '早上騎車去河邊釣魚，把鑰匙掉進水裡'
    ],
    ans: 0,
    wrongHint: '聽夜風呼嘯中的腳踏車鈴叮鈴鈴→貓頭鷹咕咕→水花噗滋→最後掏出一串叮噹鑰匙！',
    revealText: '夜騎探險記：風聲→單車鈴→貓頭鷹→壓水坑→平安到家掏鑰匙！'
  },
  {
    id: 'n08_rooster_kitchen',
    cat: 'nature',
    title: '早餐店清晨開張實錄',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'rooster', gapBefore: 0.05 },
      { id: 'pot_lid', gapBefore: 0.15 },
      { id: 'microwave', gapBefore: 0.15 },
      { id: 'desk_bell', gapBefore: 0.15 }
    ],
    options: [
      '天剛亮公雞一啼，早餐店廚房忙著掀鍋蓋、微波蘿蔔糕「逼逼逼」，按服務鈴喊「帥哥你的蛋餅好囉！」',
      '家裡養了一隻會偷開微波爐的大公雞',
      '飯店廚師睡過頭，被公雞和飯店櫃檯鈴同時叫醒',
      '夜市攤販半夜收攤整理鍋碗瓢盆'
    ],
    ans: 0,
    wrongHint: '台灣味滿點！公雞報曉→廚房鍋蓋響→微波爐逼逼逼→櫃檯「叮！」出餐！',
    revealText: '標準台灣傳統早餐店開門音效：天亮雞啼→鍋蓋鏗鏘→加熱完成→「叮！」出餐叫號！'
  },
  {
    id: 'n09_storm_glass',
    cat: 'nature',
    title: '強颱夜沒關好陽台門！',
    difficulty: '⭐⭐ 進階',
    bg: 'thunder',
    events: [
      { id: 'wind', gapBefore: 0.15 },
      { id: 'door_slam', gapBefore: 0.15 },
      { id: 'ice_shatter', gapBefore: 0.1 },
      { id: 'step_tile', gapBefore: 0.1 }
    ],
    options: [
      '大雷雨強風把陽台門「砰！」吹到反關，震碎旁邊玻璃花瓶，家人急踩磁磚衝出來收拾！',
      '小偷趁颱風天打破陽台玻璃偷東西',
      '在浴室洗澡聽到外面打雷，不小心打破鏡子',
      '颱風天在客廳玩溜冰摔破冰塊桶'
    ],
    ans: 0,
    wrongHint: '聽那股破壞力：雷雨＋狂風→門被吹到「砰！」重重甩關→玻璃碎裂→磁磚急促腳步！',
    revealText: '颱風天沒卡好門檔的下場：狂風一吹「砰！」甩門震破玻璃，全家立刻穿拖鞋衝去掃碎片！'
  },
  {
    id: 'n10_cat_pingpong',
    cat: 'nature',
    title: '半夜三點客廳誰在打桌球？',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'owl', gapBefore: 0.1 },
      { id: 'pingpong', gapBefore: 0.15 },
      { id: 'step_concrete', gapBefore: 0.15 },
      { id: 'cat_meow', gapBefore: 0.1 }
    ],
    options: [
      '深夜貓頭鷹都叫了，客廳竟傳來乒乓球彈跳聲！壯膽走過去一看，原來是貓咪在自己玩球！',
      '桌球選手半夜夢遊起來練發球',
      '貓頭鷹飛進客廳叼走一顆乒乓球',
      '鄰居半夜在樓上打撞球吵到貓咪'
    ],
    ans: 0,
    wrongHint: '先嚇人再爆笑！深夜貓頭鷹叫→突然「嗒嗒嗒」乒乓球彈跳→腳步小心靠近→結果「喵～」破案！',
    revealText: '差點以為鬧鬼，走過去開燈一看，原來是貓主子半夜三點開個人桌球巡迴賽！'
  },

  // =======================================================
  // 🚗 街頭＆偵探（10 題）
  // =======================================================
  {
    id: 's01_police_chase',
    cat: 'street',
    title: '街頭違停抓捕大作戰！',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'car_start', gapBefore: 0.05 },
      { id: 'car_horn', gapBefore: 0.15 },
      { id: 'siren', gapBefore: 0.1 },
      { id: 'door_slam', gapBefore: 0.15 }
    ],
    options: [
      '違規車主剛發動汽車亂按喇叭想硬切，後方警車立刻鳴笛追上，車主乖乖熄火甩門下車！',
      '賽車比賽起跑時發生連環擦撞',
      '救護車在醫院門口發動準備出勤',
      '剛考到駕照的新手在停車場找不到出口'
    ],
    ans: 0,
    wrongHint: '超有現場感！汽車發動→亂按叭叭喇叭→馬上響起急促警笛聲「嗚哇嗚哇」！',
    revealText: '路怒現世報：剛發動亂叭想硬切→警察杯杯就在後面立刻鳴笛攔查！'
  },
  {
    id: 's02_paparazzi',
    cat: 'street',
    title: '大明星出門被狗仔圍堵！',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'door_latch', gapBefore: 0.05 },
      { id: 'step_tile', gapBefore: 0.1 },
      { id: 'camera', gapBefore: 0.1 },
      { id: 'car_start', gapBefore: 0.15 }
    ],
    options: [
      '大明星剛開門踩著高跟鞋走出大廳，立刻被狗仔相機快門狂拍，趕緊跳上保母車發動開走！',
      '新娘子結婚當天出門上禮車拍照',
      '觀光客在博物館門口拍完照搭計程車離開',
      '保全開門檢查停車場監視器'
    ],
    ans: 0,
    wrongHint: '聽那個氣場：開門鎖→清脆高跟鞋磁磚腳步→相機喀嚓快門→直接跳上車發動引擎閃人！',
    revealText: '星光大道現場：開門→高跟鞋噠噠→快門喀嚓→保母車轟隆發動絕塵而去！'
  },
  {
    id: 's03_jewelry_heist',
    cat: 'street',
    title: '怪盜深夜洗劫珠寶店',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'door_latch', gapBefore: 0.05 },
      { id: 'ice_shatter', gapBefore: 0.15 },
      { id: 'step_stairs', gapBefore: 0.1 },
      { id: 'siren', gapBefore: 0.1 }
    ],
    options: [
      '怪盜撬開門鎖打破珠寶玻璃展示櫃，急衝下樓梯逃跑，遠方警車已拉響警笛火速包圍！',
      '店員下班忘記鎖門，風吹破店裡玻璃門',
      '電影劇組在商場拍攝爆破特效畫面',
      '小貓打破花瓶把社區保全嚇得報警'
    ],
    ans: 0,
    wrongHint: '標準偵探動作片四部曲：開鎖→玻璃摔碎→急衝下樓梯→警車鳴笛逼近！',
    revealText: '撬鎖潛入→破窗竊寶→衝下逃生梯→警笛大響，電影院級的 8 秒微廣播劇！'
  },
  {
    id: 's04_rainy_escape',
    cat: 'street',
    title: '雨夜特務的緊急撤離',
    difficulty: '⭐⭐ 進階',
    bg: 'rain',
    events: [
      { id: 'step_concrete', gapBefore: 0.2 },
      { id: 'keys', gapBefore: 0.15 },
      { id: 'car_start', gapBefore: 0.15 },
      { id: 'siren', gapBefore: 0.15 }
    ],
    options: [
      '大雨暗巷裡特務快步走到接應車旁，掏出鑰匙發動引擎，身後警笛聲剛好呼嘯追來！',
      '下雨天逛完大賣場推車去停車場開車回家',
      '司機在雨中找不到車鑰匙，請警察幫忙開鎖',
      '計程車司機下雨天載客趕去火車站'
    ],
    ans: 0,
    wrongHint: '滿滿特務電影張力：傾盆大雨→走廊腳步→掏鑰匙叮噹→發動引擎→警笛大作！',
    revealText: '黑衣特務雨夜撤離現場，只靠四個正版 foleykit 擬音就在腦中演完一整場好萊塢飛車戲！'
  },
  {
    id: 's05_rush_hour_bike',
    cat: 'street',
    title: '上班尖峰路口的驚險交會',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'bicycle_bell', gapBefore: 0.05 },
      { id: 'car_horn', gapBefore: 0.15 },
      { id: 'puddle', gapBefore: 0.15 },
      { id: 'phone_vibrate', gapBefore: 0.1 }
    ],
    options: [
      '騎腳踏車按鈴閃過按喇叭的汽車，不小心壓進路邊大水坑，這時口袋手機還嗡嗡震動催打卡！',
      '在河濱自行車道邊騎車邊聽音樂',
      '外送員騎車送飲料不小心把冰塊灑出來',
      '計程車司機跟單車騎士在路口聊天'
    ],
    ans: 0,
    wrongHint: '台灣早高峰真實交通音：腳踏車叮鈴鈴＋汽車叭叭＋壓過水花＋老闆手機震動催命！',
    revealText: '每天早上的街頭生存戰：單車鈴→汽車喇叭→水花濺濕褲管→手機震動提醒快遲到啦！'
  },
  {
    id: 's06_detective_evidence',
    cat: 'street',
    title: '密室偵探的破案關鍵',
    difficulty: '⭐⭐⭐ 燒腦',
    bg: 'none',
    events: [
      { id: 'door_knock', gapBefore: 0.1 },
      { id: 'step_concrete', gapBefore: 0.15 },
      { id: 'coin_spin', gapBefore: 0.15 },
      { id: 'camera', gapBefore: 0.15 }
    ],
    options: [
      '偵探敲門進入密室勘查，踩過地板撿起地上旋轉的關鍵紀念硬幣，立刻喀嚓拍照採證！',
      '魔術師到朋友家表演硬幣魔術並拍照打卡',
      '房東來收房租，用手機拍下零錢收據',
      '古董鑑定師在拍賣會買下金幣拍照炫耀'
    ],
    ans: 0,
    wrongHint: '像名偵探柯南一樣串連：敲門進場→走廊硬地板腳步→發現滾落的關鍵硬幣→快門拍照採證！',
    revealText: '真相只有一個！敲門入室→勘查腳步→地上旋轉的關鍵證物硬幣→喀嚓拍照定罪！'
  },
  {
    id: 's07_fire_alarm_office',
    cat: 'street',
    title: '辦公室的烏龍防災演習',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'keyboard', gapBefore: 0.05 },
      { id: 'alarm_clock', gapBefore: 0.1 },
      { id: 'step_stairs', gapBefore: 0.1 },
      { id: 'siren', gapBefore: 0.15 }
    ],
    options: [
      '大家正認真打電腦，突然鈴聲大作以為火警全體急衝下樓梯，連街上警消鳴笛都來了！',
      '在網咖玩消防員模擬遊戲開太大聲',
      '鬧鐘響起大家準時下班去搭公車',
      '工程師寫完程式放煙火慶祝'
    ],
    ans: 0,
    wrongHint: '聽這超混亂的連鎖反應：大家本來乖乖敲鍵盤→突然大鈴狂響→全體衝下樓梯→外頭鳴笛聲！',
    revealText: '辦公大樓最刺激的突發狀況：打字到一半鈴響衝樓梯撤離，外面警笛同步響起！'
  },
  {
    id: 's08_wrong_package',
    cat: 'street',
    title: '超狂外送員抵達通知',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'car_horn', gapBefore: 0.05 },
      { id: 'door_knock', gapBefore: 0.15 },
      { id: 'dog_bark', gapBefore: 0.1 },
      { id: 'desk_bell', gapBefore: 0.15 }
    ],
    options: [
      '貨車在樓下按喇叭又上樓狂敲門，吵到看門狗汪汪大叫，最後交給大樓管理室按鈴簽收！',
      '寵物美容車開到家門口接狗狗去洗澡',
      '鄰居開車回來順便帶狗狗去飯店吃飯',
      '垃圾車來了大家趕快下樓丟垃圾'
    ],
    ans: 0,
    wrongHint: '順序超生活化：樓下汽車叭叭→上來敲三下門→看門狗狂吠→最後櫃檯「叮！」簽收完成！',
    revealText: '網購包裹到貨交響樂：貨車叭叭→敲門→看門狗警戒→管理員櫃檯「叮！」幫你代收！'
  },
  {
    id: 's09_bar_brawl_escape',
    cat: 'street',
    title: '撞球酒吧的戲劇性結局',
    difficulty: '⭐⭐⭐ 燒腦',
    bg: 'none',
    events: [
      { id: 'billiard', gapBefore: 0.05 },
      { id: 'glasses_toast', gapBefore: 0.15 },
      { id: 'ice_shatter', gapBefore: 0.1 },
      { id: 'siren', gapBefore: 0.15 }
    ],
    options: [
      '西部片酒吧裡原本打撞球、乾杯超歡樂，下一秒酒杯摔碎場面失控，警車立刻鳴笛到場！',
      '在餐廳點冰沙乾杯，結果冰塊掉出來了',
      '撞球比賽冠軍把玻璃獎盃不小心摔破',
      '電影院音響測試各種玻璃與警笛音效'
    ],
    ans: 0,
    wrongHint: '這段超像港片或西部片！撞球互撞→乾杯→突然玻璃碎裂→警車火速鳴笛趕到！',
    revealText: '一秒拍出動作電影感：撞球→乾杯→摔杯開打→警車鳴笛收場！'
  },
  {
    id: 's10_secret_hotel_spy',
    cat: 'street',
    title: '高階特務的飯店密談',
    difficulty: '⭐⭐⭐ 燒腦',
    bg: 'thunder',
    events: [
      { id: 'desk_bell', gapBefore: 0.2 },
      { id: 'door_latch', gapBefore: 0.15 },
      { id: 'cork_pop', gapBefore: 0.15 },
      { id: 'camera', gapBefore: 0.15 }
    ],
    options: [
      '雷雨夜特務在高級飯店按櫃檯鈴、反鎖房門開香檳慶祝任務成功，順手把機密文件喀嚓拍下來！',
      '新人在雷雨天辦婚宴，開香檳找婚攝拍照',
      '飯店服務生送餐進房時不小心撞到相機',
      '記者下雨天在飯店採訪大廚開紅酒'
    ],
    ans: 0,
    wrongHint: '聽這超高級的諜報細節：外面大雷雨→飯店服務鈴「叮！」→上鎖咔嚓→開香檳啵→相機喀嚓拍密件！',
    revealText: '007 既視感爆棚：雷雨夜飯店→按鈴→鎖門→開香檳→喀嚓拍機密檔案，完美收官！'
  }
];

/**
 * 🎲 無限隨機爆笑腦洞題庫產生器（從 36 種正版 foleykit 擬音自動配出不重複的 3–4 軌神祕劇本！）
 */
export function generateRandomScenario(catalog, count = 4) {
  const bgPool = ['none', 'none', 'rain', 'wind', 'thunder', 'fire', 'ocean'];
  const bg = bgPool[Math.floor(Math.random() * bgPool.length)];
  const eventPool = catalog.filter((item) => item.id !== bg && !item.isBgCapable);
  const picked = [];
  const used = new Set();
  const n = Math.max(3, Math.min(5, count));

  while (picked.length < n && used.size < eventPool.length) {
    const item = eventPool[Math.floor(Math.random() * eventPool.length)];
    if (!used.has(item.id)) {
      used.add(item.id);
      picked.push({ id: item.id, gapBefore: picked.length === 0 ? 0.15 : 0.18 });
    }
  }

  const names = picked.map((p) => {
    const m = catalog.find((c) => c.id === p.id);
    return m ? `${m.emoji}${m.name}` : p.id;
  }).join(' → ');

  return {
    id: `rand_${Date.now()}`,
    cat: 'random',
    title: '🎲 無限隨機爆笑劇本（自由腦洞大賽！）',
    difficulty: '🎲 無限隨機',
    bg,
    events: picked,
    options: null,
    ans: 0,
    wrongHint: '這是隨機組合的神祕聲軌！沒有標準答案，誰編的故事最爆笑合理就加分！',
    revealText: `本題隨機抽出的聲軌組合是：${names}。現在請全場投票：剛剛誰編的故事最爆笑合理就給他加 1 分！`
  };
}
