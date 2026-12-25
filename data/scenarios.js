// 盲聽擬音劇場｜18 道台灣原創「盲聽猜劇情」題庫（含爆笑猜錯吐槽＆逐軌線索）

export const CATEGORIES = [
  { id: 'all', label: '🎭 全部劇本' },
  { id: 'campus', label: '🏫 校園＆體育' },
  { id: 'comedy', label: '🤣 生活爆笑' },
  { id: 'mystery', label: '🕵️ 偵探＆試膽' }
];

export const SCENARIOS = [
  // =======================================================
  // 🏫 校園＆體育（6 題）
  // =======================================================
  {
    id: 'sc_pe_wind_ball',
    cat: 'campus',
    title: '操場上的強風對決',
    difficulty: '⭐ 入門',
    bg: 'wind',
    events: [
      { id: 'bounce_ball', gapBefore: 0.3 },
      { id: 'whistle', gapBefore: 0.1 },
      { id: 'step_run', gapBefore: 0.15 }
    ],
    options: [
      '起大風的操場上正在打班際籃球賽，裁判吹哨開跑！',
      '教室電風扇吹太強，把同學的鉛筆盒吹到地上滾',
      '颱風天在公園溜滑梯，警察吹哨叫大家回家',
      '有人在圖書館裡偷偷拍躲避球被圖書館員抓包'
    ],
    ans: 0,
    wrongHint: '哈哈猜偏囉！仔細聽背景呼呼的聲音，再加上那個「越彈越快」跟「滾珠哨音」是誰的最愛？',
    revealText: '呼呼強風＋籃球物理彈跳＋體育老師滾珠哨＋球鞋急促狂奔＝標準台灣國小起大風的班際籃球賽現場！'
  },
  {
    id: 'sc_late_bell',
    cat: 'campus',
    title: '走廊狂奔的最後三秒',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'school_bell', gapBefore: 0.1 },
      { id: 'step_run', gapBefore: 0.05 },
      { id: 'knock_wood', gapBefore: 0.1 },
      { id: 'door_creak', gapBefore: 0.15 }
    ],
    options: [
      '上課鐘響才急急忙忙在走廊狂奔，敲門喊「報告！」進教室',
      '下課鐘響老師衝去福利社搶最後一個波蘿麵包',
      '大家在教室裡玩鬼抓人，不小心把門鎖壞了',
      '半夜保全巡邏校園，檢查每間教室有沒有關燈'
    ],
    ans: 0,
    wrongHint: '差一點點！聽聽第一個「四音鐘聲」之後，那個人跑得超急，最後還客氣地叩叩叩喔！',
    revealText: '上課鐘聲一響就瘋狂衝刺，到門口還記得禮貌敲門開門——全班一定有人超有既視感！'
  },
  {
    id: 'sc_lunch_box',
    cat: 'campus',
    title: '營養午餐的慘劇',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'step_hard', gapBefore: 0.1 },
      { id: 'drop_heavy', gapBefore: 0.15 },
      { id: 'metal_clang', gapBefore: 0.05 },
      { id: 'heartbeat', gapBefore: 0.15 }
    ],
    options: [
      '抬營養午餐菜桶走路沒看路，不鏽鋼湯匙便當盒摔滿地，全班瞬間靜默心跳加速！',
      '自然課做磁鐵實驗，把全班的迴紋針吸在黑板上',
      '音樂課同學打擊樂器鐵琴，結果節拍完全打錯',
      '體育課搬鉛球回器材室，不小心砸到自己的水壺'
    ],
    ans: 0,
    wrongHint: '哈哈腦洞開很大！聽聽重摔之後那個「鏗鏘清脆的金屬聲」，全班看到的時候心臟都漏跳一拍！',
    revealText: '走廊穩穩走著→突然「碰！」重摔→金屬餐具鏗鏘滾地→全場鴉雀無聲只剩心跳聲！'
  },
  {
    id: 'sc_rain_pe',
    cat: 'campus',
    title: '期待已久的戶外課泡湯了',
    difficulty: '⭐ 入門',
    bg: 'rain',
    events: [
      { id: 'step_gravel', gapBefore: 0.25 },
      { id: 'thunder', gapBefore: 0.15 },
      { id: 'whistle', gapBefore: 0.15 },
      { id: 'step_run', gapBefore: 0.05 }
    ],
    options: [
      '剛走到操場草地準備比賽，突然打大雷下暴雨，老師吹哨全班拔腿衝回教室！',
      '校外教學去溪邊抓蝦，結果大家興奮到一直吹哨子',
      '在操場露營烤肉，有人把木炭踢進水桶裡',
      '體育老師在雨中獨自練習百米衝刺'
    ],
    ans: 0,
    wrongHint: '再聽一次第 2 個超震撼的聲音！本來大家還在碎石草地上走，為什麼突然全速狂奔？',
    revealText: '最真實的體育課日常：剛集合完就轟一聲打大雷，老師立刻吹長哨撤退回雨天教室！'
  },
  {
    id: 'sc_ball_glass',
    cat: 'campus',
    title: '糟糕！這球踢歪了',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'bounce_ball', gapBefore: 0.15 },
      { id: 'glass_shatter', gapBefore: 0.05 },
      { id: 'heartbeat', gapBefore: 0.15 },
      { id: 'step_run', gapBefore: 0.1 }
    ],
    options: [
      '在教室走廊偷踢球，結果一腳把窗戶玻璃打破，嚇得心臟狂跳火速落跑！',
      '科展實驗玻璃試管破掉，同學跑去拿掃把來掃',
      '老師示範把彈力球丟進裝滿冰塊的飲料杯',
      '在操場投三分球空心入網，全場歡呼衝上場'
    ],
    ans: 0,
    wrongHint: '噗！你聽第 2 個聲音「嘩啦啦碎滿地」，後面還緊接著心跳加速＋拔腿狂奔，絕對是闖禍了！',
    revealText: '球越彈越嗨→「啪啦！」玻璃碎裂→心臟撲通狂跳→腳底抹油開溜！（老師溫馨提醒：打破東西要誠實自首喔😆）'
  },
  {
    id: 'sc_test_paper',
    cat: 'campus',
    title: '發考卷前的修羅場',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'step_hard', gapBefore: 0.1 },
      { id: 'knock_wood', gapBefore: 0.1 },
      { id: 'heartbeat', gapBefore: 0.1 },
      { id: 'school_bell', gapBefore: 0.1 }
    ],
    options: [
      '老師踩著沉穩皮鞋走進教室敲敲講桌準備發考卷，緊張到心跳狂飆，還好下課鐘救了一命！',
      '校長來教室頒獎，全班緊張到站不起來',
      '隔壁班同學來借板擦，結果聊到打鐘',
      '有人在走廊練習踢踏舞直到打鐘'
    ],
    ans: 0,
    wrongHint: '感覺一下那個節奏：沉穩硬地板腳步→敲三下講桌→心跳越來越快→最後救星響起！',
    revealText: '那種「老師皮鞋聲靠近＋敲講桌＋心跳飆到 180」的壓力，最後被一聲下課鐘神救援！'
  },

  // =======================================================
  // 🤣 生活爆笑（6 題）
  // =======================================================
  {
    id: 'co_forgot_umbrella',
    cat: 'comedy',
    title: '忘記帶傘的落湯雞',
    difficulty: '⭐ 入門',
    bg: 'rain',
    events: [
      { id: 'water_splash', gapBefore: 0.2 },
      { id: 'step_run', gapBefore: 0.1 },
      { id: 'knock_wood', gapBefore: 0.1 },
      { id: 'door_creak', gapBefore: 0.15 }
    ],
    options: [
      '沒帶傘踩到大水坑一路狂奔衝回家，狂敲大門喊「媽！快開門！」',
      '在家裡浴室邊洗澡邊唱歌，結果外面有人敲門',
      '帶著狗狗去海邊玩水，忘記帶車鑰匙',
      '洗車洗到一半發現忘記關車窗'
    ],
    ans: 0,
    wrongHint: '哈哈猜得好有畫面！不過注意背景一直在下雨，還先踩了一腳「噗滋」大水坑才狂奔回家喔！',
    revealText: '大雨滂沱＋踩水坑鞋子全濕＋衝刺到家門口急叩叩叩＋終於開門進屋，台灣午後雷陣雨必備劇本！'
  },
  {
    id: 'co_midnight_snack',
    cat: 'comedy',
    title: '半夜三點的宵夜大作戰',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'door_creak', gapBefore: 0.1 },
      { id: 'step_hard', gapBefore: 0.15 },
      { id: 'metal_clang', gapBefore: 0.1 },
      { id: 'heartbeat', gapBefore: 0.1 }
    ],
    options: [
      '半夜躡手躡腳開門偷去廚房找宵夜，結果把湯匙鍋蓋撞掉鏗鏘響，嚇到原地石化！',
      '早上鬧鐘沒響，媽媽直接進房間敲鍋子叫你起床',
      '家裡的貓咪學會自己開門去陽台吹風',
      '爸爸半夜修水電，把扳手掉進洗手台'
    ],
    ans: 0,
    wrongHint: '哈哈哈差點答對！聽那個慢慢打開的「吱呀」門聲，加上一聲超響亮的金屬落地聲，是不是超怕吵醒爸媽？',
    revealText: '原本以為自己像忍者一樣無聲，結果在廚房一聲金屬巨響，心臟直接停半拍！'
  },
  {
    id: 'co_cat_cup',
    cat: 'comedy',
    title: '主子的物理重力實驗',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'step_hard', gapBefore: 0.15 },
      { id: 'glass_shatter', gapBefore: 0.1 },
      { id: 'bounce_ball', gapBefore: 0.1 },
      { id: 'step_run', gapBefore: 0.1 }
    ],
    options: [
      '家裡貓咪在桌上走一走，順手把馬克杯推下桌摔碎，接著還開心地追彈力球滿屋跑！',
      '地震來了，全家人趕快抱著籃球衝出門',
      '在夜市玩丟球打玻璃瓶，老闆追著你跑',
      '廚師切菜切到一半，把洋蔥當球踢'
    ],
    ans: 0,
    wrongHint: '你聽第 2 個「碎掉」之後，居然沒有緊張心跳，反而還開心地「彈跳＋狂奔」，這行徑超像某種毛小孩！',
    revealText: '沒錯！只有家裡那隻不受控的貓咪，會把杯子推碎後完全不愧疚、還順便玩球狂奔！'
  },
  {
    id: 'co_delivery_fail',
    cat: 'comedy',
    title: '外送到了！但是…',
    difficulty: '⭐⭐ 進階',
    bg: 'none',
    events: [
      { id: 'knock_wood', gapBefore: 0.1 },
      { id: 'step_run', gapBefore: 0.1 },
      { id: 'drop_heavy', gapBefore: 0.1 },
      { id: 'water_splash', gapBefore: 0.05 }
    ],
    options: [
      '外送員敲門，你衝去開門接飲料，結果手滑整袋重摔地上，珍奶濺滿玄關！',
      '快遞送來一個超大水族箱，搬進門時魚跳出來了',
      '朋友來家裡敲門潑水過潑水節',
      '洗澡洗到一半衝出來拿包裹，滑倒進浴缸'
    ],
    ans: 0,
    wrongHint: '笑死！最後那個「重摔＋液體四濺」超級悲劇，想想看什麼東西敲門衝去拿最容易手滑？',
    revealText: '期待滿滿衝去開門→「碰！」一聲→「嘩啦！」冰奶茶大淹水，光聽聲音就覺得地板黏黏的😂'
  },
  {
    id: 'co_picnic_storm',
    cat: 'comedy',
    title: '完美的草地野餐？',
    difficulty: '⭐⭐ 進階',
    bg: 'wind',
    events: [
      { id: 'step_gravel', gapBefore: 0.2 },
      { id: 'metal_clang', gapBefore: 0.15 },
      { id: 'thunder', gapBefore: 0.1 },
      { id: 'step_run', gapBefore: 0.1 }
    ],
    options: [
      '剛在草地擺好餐具準備快樂野餐，結果狂風吹翻金屬碗盤又打大雷，全家人抱頭狂逃！',
      '在山裡迷路，敲鐵鍋吸引搜救隊注意',
      '鐵匠在草原上現場打鐵遇到颱風',
      '小朋友在公園玩金屬探測器挖到寶藏'
    ],
    ans: 0,
    wrongHint: '再聽一次：草地沙沙聲→金屬餐具翻倒鏗鏘→轟隆大雷→拔腿狂逃！是不是超掃興的週末行程？',
    revealText: '剛把野餐墊鋪好、餐具擺好拍照，老天爺立刻送上狂風＋雷雨大禮包！'
  },
  {
    id: 'co_drop_phone',
    cat: 'comedy',
    title: '手機跳樓慢動作',
    difficulty: '⭐ 入門',
    bg: 'none',
    events: [
      { id: 'step_hard', gapBefore: 0.1 },
      { id: 'drop_heavy', gapBefore: 0.15 },
      { id: 'bounce_ball', gapBefore: 0.05 },
      { id: 'glass_shatter', gapBefore: 0.1 }
    ],
    options: [
      '邊走路邊滑手機結果手滑重摔，手機還彈了幾下滾下樓梯，最後保護貼直接碎裂！',
      '打保齡球洗溝，把後面的玻璃牆撞破',
      '搬家時把整箱彈珠跟鏡子一起摔破',
      '在廚房用鐵鎚敲開超大顆椰子'
    ],
    ans: 0,
    wrongHint: '光聽就心痛！走路→重摔→一路彈彈彈→最後啪啦玻璃碎裂，現代人最害怕的聲音組合！',
    revealText: '奉勸各位走路不要當低頭族，不然你的手機螢幕就會現場演出這段交響樂！'
  },

  // =======================================================
  // 🕵️ 偵探＆試膽（6 題）
  // =======================================================
  {
    id: 'my_old_mansion',
    cat: 'mystery',
    title: '暴風雨夜的古宅來客',
    difficulty: '⭐⭐ 進階',
    bg: 'thunder',
    events: [
      { id: 'knock_wood', gapBefore: 0.4 },
      { id: 'door_creak', gapBefore: 0.25 },
      { id: 'step_hard', gapBefore: 0.15 },
      { id: 'heartbeat', gapBefore: 0.1 }
    ],
    options: [
      '雷雨交加的深夜，古宅大門突然響起三聲敲門，門自己吱呀打開，硬地板傳來腳步聲…',
      '颱風天鄰居來借雨傘，順便進來喝熱茶',
      '裝潢師傅在暴雨中趕工修補木門',
      '郵差半夜來送限時掛號信'
    ],
    ans: 0,
    wrongHint: '哇～你膽子很大喔竟然想得這麼溫馨！聽那個雷聲＋緩慢吱呀開門＋心跳加速，這根本是偵探懸疑大片！',
    revealText: '經典恐怖片＆偵探小說開場白：雷雨夜→詭異敲門→門軸吱呀→腳步逼近→心跳破表！'
  },
  {
    id: 'my_forest_chase',
    cat: 'mystery',
    title: '迷霧森林的追逐戰',
    difficulty: '⭐⭐ 進階',
    bg: 'wind',
    events: [
      { id: 'step_gravel', gapBefore: 0.2 },
      { id: 'heartbeat', gapBefore: 0.1 },
      { id: 'water_splash', gapBefore: 0.1 },
      { id: 'step_run', gapBefore: 0.1 }
    ],
    options: [
      '偵探在起風的樹林裡跟蹤嫌犯，不小心踩進小溪水花暴露行蹤，雙方瞬間展開狂奔追逐！',
      '小狗在公園草皮追飛盤，跳進噴水池消暑',
      '登山客迷路後發現溫泉，興奮地跑過去泡腳',
      '農夫在田裡趕麻雀，不小心踩進水溝'
    ],
    ans: 0,
    wrongHint: '聽聽中間那個緊張的「心跳聲」跟「濺水暴露行蹤」，接下來就全速狂奔起來了！',
    revealText: '屏息踩在落葉碎石上跟蹤→心跳緊張→「嘩！」踩進積水暴露→全速追捕啟動！'
  },
  {
    id: 'my_museum_heist',
    cat: 'mystery',
    title: '怪盜潛入博物館',
    difficulty: '⭐⭐⭐ 燒腦',
    bg: 'none',
    events: [
      { id: 'door_creak', gapBefore: 0.1 },
      { id: 'step_hard', gapBefore: 0.15 },
      { id: 'glass_shatter', gapBefore: 0.1 },
      { id: 'whistle', gapBefore: 0.1 },
      { id: 'step_run', gapBefore: 0.05 }
    ],
    options: [
      '怪盜偷偷開門潛入博物館，打破展示櫃玻璃偷寶石，結果警衛立刻吹哨展開圍捕！',
      '體育老師半夜回學校拿哨子，不小心撞破獎盃櫃',
      '貓頭鷹飛進教室撞破窗戶，班長吹哨叫大家起床',
      '百貨公司週年慶一開門，大家衝進去搶特價玻璃杯'
    ],
    ans: 0,
    wrongHint: '哈哈這題有 5 個聲音線索！偷偷開門→走進大廳→打破玻璃→「嗶——！」吹哨抓人→拔腿狂逃！',
    revealText: '完整的五段式動作片！偷開門→逼近→破窗→警衛吹哨→怪盜逃竄，音效全用程式碼現場算出來！'
  },
  {
    id: 'my_empty_gym',
    cat: 'mystery',
    title: '放學後無人的體育館',
    difficulty: '⭐⭐ 進階',
    bg: 'wind',
    events: [
      { id: 'school_bell', gapBefore: 0.15 },
      { id: 'door_creak', gapBefore: 0.15 },
      { id: 'bounce_ball', gapBefore: 0.15 },
      { id: 'heartbeat', gapBefore: 0.1 }
    ],
    options: [
      '放學鐘響很久後走進空無一人的體育館，門吱呀關上，角落竟然自己傳來籃球彈跳聲…',
      '籃球隊隊長留下來自主加練罰球到天黑',
      '工友伯伯打掃體育館時順便拍兩下球',
      '風吹進體育館把排球吹滾到角落'
    ],
    ans: 0,
    wrongHint: '感受一下毛骨悚然的氛圍：放學鐘→空曠大門吱呀→無人球場突然傳出「咚…咚…咚咚」→心跳加速！',
    revealText: '台灣每間國小都流傳過的「放學後體育館自己拍球」都市傳說！（其實只是球架上的球沒放好掉下來啦😆）'
  },
  {
    id: 'my_key_clue',
    cat: 'mystery',
    title: '密室逃脫的關鍵證物',
    difficulty: '⭐⭐⭐ 燒腦',
    bg: 'none',
    events: [
      { id: 'knock_wood', gapBefore: 0.1 },
      { id: 'drop_heavy', gapBefore: 0.15 },
      { id: 'metal_clang', gapBefore: 0.1 },
      { id: 'door_creak', gapBefore: 0.15 }
    ],
    options: [
      '密室逃脫敲敲木牆發現暗格，重物掉下來彈出一把金屬鑰匙，終於打開密室大門！',
      '木工師傅敲釘子時鐵鎚掉在地上，氣到關門下班',
      '有人把存錢筒敲破拿零錢去買飲料',
      '在森林砍樹時斧頭掉進河裡'
    ],
    ans: 0,
    wrongHint: '像柯南一樣推敲每個聲音：先敲擊木頭探查→暗格重物落下→清脆金屬鑰匙聲→吱呀開門脫逃！',
    revealText: '敲木牆找空心處→機關觸發重物落下→金屬鑰匙落地→開門成功逃出密室，邏輯超滿分！'
  },
  {
    id: 'my_rainy_alley',
    cat: 'mystery',
    title: '雨夜暗巷的神祕交易',
    difficulty: '⭐⭐⭐ 燒腦',
    bg: 'rain',
    events: [
      { id: 'step_hard', gapBefore: 0.25 },
      { id: 'drop_heavy', gapBefore: 0.15 },
      { id: 'water_splash', gapBefore: 0.1 },
      { id: 'step_run', gapBefore: 0.1 }
    ],
    options: [
      '雨夜裡神祕人走進暗巷，把沉重手提箱放在地上後轉身踩過水坑迅速消失在雨中！',
      '清潔隊員下雨天收垃圾，把垃圾袋丟進水窪',
      '外送員在巷子裡摔車，爬起來繼續跑',
      '兩個小朋友下雨天在巷子裡比賽跳遠'
    ],
    ans: 0,
    wrongHint: '聽起來超像電影特務情節：雨夜硬地板腳步靠近→放下沉重手提箱「碰！」→踩過水坑快跑消失！',
    revealText: '滿滿黑色電影氛圍：只靠雨聲、腳步、重物落地、水花與急跑，就能在腦中拍完一整段特務電影！'
  }
];
