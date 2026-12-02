// ═══════════════════════════════════════════════════════════
//  網站內容設定檔：要改文字、數字，改這一個檔就好
// ═══════════════════════════════════════════════════════════

window.SITE = {
  // 預覽模式：true＝數字旁顯示「待核」小標籤、空白的主委的話顯示提示框；正式上線前改成 false
  draft: false,

  // 匯款回報表單的 Apps Script 網址；留空＝試用模式（按送出不會真的寄出資料）
  api: 'https://script.google.com/macros/s/AKfycbxexAXSvVDCm-AnmX5pbhscCjcwVto0p7_i5HjddTymTyL3CTb94CJ_bnsr_gtzyfdt/exec',

  ceremony: '2027-01-13T09:00:00+08:00',   // 捐贈儀式（倒數用）
  goal: 875800,                            // 募款目標
  raised: null,                            // 已募金額：財務組每週回報後填數字；null＝不顯示進度條
  raisedAsOf: '',                          // 已募金額統計到哪天，例如 '2026/12/20'

  bank: {
    bank: '第一銀行 北桃分行',
    code: '007',
    account: '272-10-170839',
    holder: '桃園市中壢家長會長協會'
  },

  contact: {
    org: '桃園市中壢家長會長協會',
    address: '桃園市中壢區領航北路二段151號2樓',
    person: '活動主委 彭政銘、執行長 沈美華',
    email: 'Athenalee.tw@gmail.com'
  },

  playlist: 'PLVmHvUEPT_Iag7yfScmRAF97NnFj-wS1g',   // YouTube 播放清單「中壢家長會長協會年菜活動回顧」

  // 歷年芳名錄的個人姓名：true＝遮第二字（王○明）；false＝全名
  maskPastIndividuals: true
};

// ── 主委的話（各約 150 字；text 留空＝只放照片與姓名）──────────
// 順序＝畫面上由左到右；photo 留空＝顯示姓氏圓圈
window.MESSAGES = [
  { role: '主任委員', name: '彭政銘', text: '', photo: 'assets/photos/leaders/彭政銘.jpg' },
  { role: '執行長', name: '沈美華', text: '', photo: '' },
  { role: '榮譽主任委員', name: '曹正泰', text: '', photo: 'assets/photos/leaders/曹正泰.jpg' }
];
// 備用：理事長的話（要放回去就把下面這行搬進上面的 [ ] 裡）
// { role: '理事長', name: '黃崇真', text: '自2019年啟動「暖心壢量」以來，我們始終秉持「熱忱、溝通、關懷」的初衷，從年菜與學用品捐贈，到SEL營隊、程式素養巡迴課程與跨區助學禮券，一步步陪伴弱勢學子成長。每一分善款都專款專用，實質落在孩子身上。誠摯邀請各界企業、社團與市民朋友與我們同行，讓愛心持續擴大，成為孩子求學路上最穩定的後盾！', photo: 'assets/photos/leaders/黃崇真.jpg' },

// ── 本屆活動（取自 2027 募款計畫）────────────────────────────
window.CAMPAIGN = {
  edition: 8,
  title: '2027 暖心壢量·寒冬送暖',
  lead: '春節前夕，為中壢區、龍潭區 1,476 位低收入戶學生，每人送上一份 500 元家樂福禮券，讓孩子與家人安心過個好年。',
  schools: 54,
  students: 1476,
  perStudent: 500,
  place: '新街國小活動中心',
  dateText: '2027 年 1 月 13 日（三）上午 9 時',
  districts: [
    { name: '中壢區', schools: 38, students: 1114 },
    { name: '龍潭區', schools: 16, students: 362 }
  ],
  points: [
    { icon: 'school', title: '聚焦本會服務學區', text: '本屆由本會獨立主辦，捐贈範圍為中壢區、龍潭區公立高中職、國中及國小共 54 所，讓每一份善款都照顧到在地的孩子。' },
    { icon: 'shield', title: '依教育局資料核實發放', text: '受贈對象以各校報教育局之低收入戶學生為依據，各校校長、家長會長簽具領據後轉交學生，確保每一份禮券都送到孩子手上。' },
    { icon: 'ticket', title: '家樂福禮券，實用便利', text: '禮券可於家樂福各門市使用，家庭可依實際需要選購米糧、生鮮及年節用品。' }
  ],
  budget: [
    { name: '禮券（直接給學生）', amount: 738000 },
    { name: '文宣印刷及文具', amount: 53600 },
    { name: '場地與布置', amount: 32000 },
    { name: '會議與誤餐', amount: 18000 },
    { name: '郵資、專業服務費及雜支', amount: 34200 }
  ],
  pledges: [5000, 10000, 20000, 50000],
  tiers: [
    { name: '鑽石級', min: '50,000 元以上', perks: '活動主視覺與現場紅布條具名、捐贈儀式頒贈感謝狀並邀請致詞、與市長及來賓大合照、列名芳名錄、新聞稿具名、得指定認捐學校' },
    { name: '白金級', min: '20,000 元以上', perks: '活動主視覺具名、捐贈儀式頒贈感謝狀、大合照、列名芳名錄' },
    { name: '黃金級', min: '10,000 元以上', perks: '精裝感謝狀（證書夾）、列名芳名錄' },
    { name: '愛心級', min: '不限金額', perks: '感謝狀、列名芳名錄' }
  ],
  tiersCheck: true   // 贊助門檻尚待第二次籌備會核定
};

// ── 歷年足跡（check 列出還沒核實的欄位，預覽模式會標「待核」）──
//   pano：第 1 張是橫幅大合照，整排顯示；captions：照片說明，例如 { 2: '說明文字' } 標在第 2 張
//   leader：該屆活動主委或推動的理事長；photo 填照片路徑（例如 'assets/photos/leaders/2026.jpg'），留空＝顯示姓氏圓圈
window.YEARS = [
  { year: 2020, edition: 1, title: '寒冬送暖·溫馨年菜', date: '2020 年 1 月 14 日', place: '新街國小活動中心',
    scope: '中壢區等', schools: null, students: 1625, gift: '佛跳牆年菜兌換券', video: 'G5qsFBWcvAM', photos: 5,
    check: ['scope', 'schools', 'students'],
    leader: { title: '理事長', name: '高國誌', verb: '推動', photo: '' },
    story: '本會第一次舉辦寒冬送暖，結合扶輪社、在地企業與熱心會長，在年節前夕為弱勢家庭學生送上一份年菜。鄭文燦市長親臨會場，表示支持。' },
  { year: 2021, edition: 2, title: '寒冬送暖·溫馨年菜', date: '2021 年 1 月 15 日', place: '新街國小活動中心',
    scope: '中壢、平鎮、龍潭、觀音', schools: 94, students: 2817, gift: '佛跳牆＋300 元超商禮物卡', video: '8O4ISt4jC90', photos: 5,
    check: ['schools', 'students'],
    leader: { title: '理事長', name: '高國誌', verb: '推動', photo: '' },
    story: '第二年擴大到中壢、平鎮、龍潭、觀音四區，邀請各區友會一同協辦。' },
  { year: 2022, edition: 3, title: '寒冬送暖', subtitle: '疫情下，送暖行動未停', date: '2022 年 1 月', place: '理事長親自送到各校',
    scope: '中壢、平鎮、龍潭、觀音', schools: 76, students: null, gift: '年菜（佛跳牆禮盒）', video: 'ulhWIz1fBAk', poster: 'assets/photos/2022-1.jpg', photos: 3,   // YouTube 預設縮圖有學生入鏡，改用協會照片當封面
    check: ['date', 'schools', 'students'],
    leader: { title: '理事長', name: '徐桂彬', verb: '推動', photo: '' },
    story: '這一年因為疫情，取消了各項活動，但送暖行動沒有停下來。理事長徐桂彬親自開車，將年菜（佛跳牆禮盒）送到各校，讓孩子們過個好年。' },
  { year: 2023, edition: 4, title: '寒冬送暖·溫馨年菜', date: '2023 年 1 月 4 日', place: '元生國小視聽教室',
    scope: '中壢、平鎮、龍潭、觀音', schools: 76, students: 2697, gift: '佛跳牆＋200 元超商禮券', video: 'p3h8rcFekqk', photos: 4, pano: true,
    check: [],
    leader: { title: '活動主委', name: '曹正泰', photo: 'assets/photos/leaders/曹正泰.jpg' },
    story: '疫情與通膨衝擊下，需要幫助的家庭比往年更多。這一年共有 76 所學校、2,697 名學子受惠。' },
  { year: 2024, edition: 5, title: '暖心壢量·讓愛陪伴', subtitle: '清寒學子學用品補助計畫', turn: true, date: '2024 年 4 月 19 日', place: '綠光花園餐廳',
    scope: '中壢區，及觀音、平鎮、楊梅部分學校與桃園特教', schools: 45, students: 1551, gift: '500 元家樂福禮券（學用品補助）', video: 'ngyHyGKDlmU', photos: 5, pano: true,
    check: [],
    leader: { title: '活動主委', name: '黃崇真', photo: 'assets/photos/leaders/黃崇真.jpg' },
    story: '「不要讓一枝筆、一本書的缺憾，阻礙孩子向夢想前進的腳步。」這一年，協會把關懷從年節延伸到孩子的學習，以學用品補助陪伴清寒學子求學。也是從這一年起，協會的捐贈活動都以「暖心壢量」為名。' },
  { year: 2025, edition: 6, title: '暖心壢量·匯聚愛心寒冬送暖', date: '2025 年 1 月 14 日', place: '元生國小',
    scope: '中壢、龍潭、桃園特教', schools: 61, students: 1900, about: true, gift: '600 元禮券', video: '', photos: 7, pano: true,
    captions: { 2: '蘇俊賓副市長蒞臨指導與勉勵' },
    check: ['students'],
    leader: { title: '活動主委', name: '楊義雄', photo: 'assets/photos/leaders/楊義雄.jpg' },
    story: '透過公益列車專戶匯聚企業、社團與個人的愛心，關懷中壢、龍潭及桃園特殊教育學校共 61 所學校的孩子。蘇俊賓副市長親臨指導與勉勵。' },
  { year: 2026, edition: 7, title: '暖心壢量·寒冬送暖', subtitle: '四區聯合捐贈', date: '2026 年 1 月', place: '新街國小活動中心',
    scope: '中壢、龍潭、平鎮、觀音', schools: 89, students: 2300, about: true, gift: '500 元禮券', video: 'VnGh5nDKoi8', photos: 5, pano: true,   // 第 1 張是橫幅大合照，整排顯示
    check: ['date', 'schools', 'students', 'gift'],
    leader: { title: '活動主委', name: '張岱文', photo: 'assets/photos/leaders/張岱文.jpg' },
    story: '與桃園市觀音區、平鎮家長會長協會聯合辦理，讓愛心跨區擴散。' }
];

// ── 活動宗旨與理念（取自歷年計畫書、協會沿革與新聞稿）──────────
window.ABOUT = {
  intro: '桃園市中壢家長會長協會由各校家長會長組成，自創會以來秉持「熱忱、溝通、關懷」的宗旨，以促進兒童及青少年福利、照顧弱勢學生為工作目標。2019 年起，我們結合在地社團、企業與熱心朋友，每年為經濟弱勢家庭的孩子送上一份祝福，讓善的循環在教育中發芽茁壯。',
  values: ['熱忱', '溝通', '關懷'],
  why: [
    { icon: 'gift', title: '年節前，多一份支持', text: '年節的開銷，對經濟弱勢家庭是額外的負擔。一份禮券或許無法改變現實的困境，但能讓孩子感受到社會的關心與鼓勵，和家人安心過個好年。' },
    { icon: 'school', title: '與學校站在一起', text: '協會站在基層的角度，與學校一同關心孩子的生活。受贈名單以各校報教育局的低收入戶學生為依據，由學校把禮券轉交到孩子手上。' },
    { icon: 'train', title: '結合在地、回饋在地', text: '透過「公益列車」專戶匯聚在地企業、社團與個人的愛心，專款專用、公開徵信，拋磚引玉，帶動更多人一起關懷教育。' }
  ],
  journey: [
    { years: '2020–2023', name: '寒冬送暖·溫馨年菜', text: '年節前夕，為孩子的家庭送上佛跳牆年菜與禮券。' },
    { years: '2024', name: '暖心壢量·讓愛陪伴', text: '把關懷延伸到學習，補助清寒學子學用品；從這一年起，捐贈活動都以「暖心壢量」為名。', turn: true },
    { years: '2025 起', name: '暖心壢量·寒冬送暖', text: '延續暖心壢量，每年寒冬持續陪伴孩子。' }
  ],
  brand: '「暖心壢量」的「壢」，代表中壢——由中壢出發，匯聚在地的愛心與力量，再傳遞到每一個需要幫助的角落。'
};
