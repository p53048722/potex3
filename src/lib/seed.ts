/**
 * Seed data for the clinic website.
 * Purpose: Provide initial local data when localStorage is empty.
 */
import type { ClinicData } from '../types'

export const defaultData: ClinicData = {
  clinic: {
    name: '惠德中醫診所',
    slogan: '為健康築夢，為未來築基',
    phone: '26488389',
    email: 'willyfwl@fongec.com',
    address: '沙田乙明邨明信樓地下67號',
    facebook: 'https://www.facebook.com/PotexCMED',
    whatsapp: 'https://wa.me/85253048722?text=%E6%82%A8%E5%A5%BD%EF%BC%8C%E6%88%91%E6%83%B3%E6%9F%A5%E8%A9%A2%E9%96%80%E8%A8%BA%E8%88%87%E6%94%B6%E8%B2%BB%E8%B3%87%E8%A8%8A%E3%80%82',
    openingTokens: {
      am: '09:00–12:30',
      pm: '15:00–17:30',
    },
  },
  services: [
    { id: 's1', name: '診金連二天濃縮中藥', priceText: '$260', category: '診療' },
    { id: 's2', name: '診金連二天傳統中藥', priceText: '$280', category: '診療' },
    { id: 's3', name: '額外配藥', priceText: '$90/天', category: '藥材' },
    { id: 's4', name: '針灸治療', priceText: '$380/項', category: '治療' },
    { id: 's5', name: '拔罐治療', priceText: '$280/項', category: '治療' },
    { id: 's6', name: '刮痧治療', priceText: '$280/項', category: '治療' },
    { id: 's7', name: '手法復位治療（脊椎復位療法/手法復位）', priceText: '$580/項', category: '治療' },
    { id: 's8', name: '場效應治療', priceText: '$320/項', category: '治療' },
    { id: 's9', name: '血糖測試', priceText: '$55/次', category: '檢測' },
    { id: 's10', name: '代煎服務（由阜康煎藥中心提供）', priceText: '—', category: '代煎' },
  ],
  decoction: {
    feePerDay: '$18/1天',
    baseShipping: '$65/5天藥或以下',
    addShipping: '$8/天藥（5天以上）',
    rush: '藥物運費+$30',
  },
  notes: [
    '名貴藥材或藥量可能調整收費',
    '收費資訊以診所最終公布為準，診所保留最終收費決定權',
    '派籌滿即止，或會視情況提前截籌',
  ],
  doctors: [
    {
      id: 'd1',
      name: '房偉略 中醫師',
      degrees: [
        '香港中文大學中醫理學碩士',
        '香港浸會大學中醫學學士',
        '香港浸會大學生物醫學（榮譽）學士',
      ],
      qualification: '香港中醫藥管理委員會註冊中醫師',
      dutyDays: ['Mon', 'Wed', 'Fri', 'Sat', 'Sun'],
      photoUrl: 'https://pub-cdn.sider.ai/u/U0O9H1KVYKK/web-coder/68eb4a566b803a5b0fffece8/resource/cce93092-01fc-4bfd-9b86-8124bede9f73.jpg',
    },
    {
      id: 'd2',
      name: '黃育晞 中醫師',
      degrees: [
        '香港中文大學運動醫學及健康科學理學碩士',
        '香港浸會大學中醫學學士',
        '香港浸會大學生物醫學（榮譽）學士',
      ],
      qualification: '香港中醫藥管理委員會註冊中醫師',
      dutyDays: ['Tue', 'Thu', 'Sat'],
      photoUrl: 'https://pub-cdn.sider.ai/u/U0O9H1KVYKK/web-coder/68eb4a566b803a5b0fffece8/resource/89ae0da6-2574-4ccf-b19e-b46636928f04.jpg',
    },
  ],
  announcements: [
    {
      id: 'a1',
      title: '門診時間與派籌提示',
      content: '本診所採取取籌叫號制度，上午 09:00–12:30；下午 15:00–17:30，籌滿即止，或會視情況提前截籌。',
      pinned: true,
      expiresAt: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'a2',
      title: '接受醫療券與九折優惠',
      content: '本診所自 2017 年起接受醫療券；65 歲或以上長者及特定團體享九折優惠。',
      pinned: false,
      expiresAt: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  faq: [
    {
      id: 'f1',
      question: '是否需要預約？',
      answer: '無需預約，取籌叫號，籌滿即止；診所或會因應情況提前截籌。',
      category: '就診',
    },
    {
      id: 'f2',
      question: '首次就診需帶什麼？',
      answer: '建議攜帶相關醫療文件、過敏史；使用醫療券者請備身份證明。',
      category: '就診',
    },
  ],
  symptoms: [
    {
      id: 'sym1',
      name: '肩頸不適',
      brief: '長時間使用電腦引起的肩頸痠緊',
      tags: ['肌骨', '姿勢'],
      body: '可考慮針灸、手法復位或其他治療方案，實際療程由醫師評估決定。',
    },
    {
      id: 'sym2',
      name: '睡眠困擾',
      brief: '入睡困難、淺眠或多夢',
      tags: ['內科', '情志'],
      body: '可視個人情況調整方藥與治療，建議先由醫師診斷。',
    },
  ],
  seo: {
    title: '惠德中醫診所｜沙田中醫｜針灸・復位・拔罐',
    description:
      '位於沙田乙明邨的惠德中醫診所，提供內外婦兒中醫診療、針灸、手法復位、拔罐、刮痧、場效應治療。優質藥材與G.M.P.濃縮中藥，接受醫療券與長者優惠。查詢：2648 8389。',
    og: {
      title: '惠德中醫診所',
      description:
        '提供中醫診療、針灸、手法復位、拔罐、刮痧、場效應治療。接受醫療券與長者優惠。',
      image: 'https://pub-cdn.sider.ai/u/U0O9H1KVYKK/web-coder/68eb4a566b803a5b0fffece8/resource/ac9cfc89-6e45-447d-b75f-1adf141082e2.jpg',
      url: 'https://fongec.com',
      type: 'website',
    },
  },
  schedule: {
    Mon: ['d1'],
    Tue: ['d2'],
    Wed: ['d1'],
    Thu: ['d2'],
    Fri: ['d1'],
    Sat: ['d1', 'd2'],
    Sun: ['d1'],
  },
}