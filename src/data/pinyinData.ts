export interface PinyinTile {
  symbol: string;
  sampleChar: string;
  purePinyin: string;
  tip: string;
  group: string;
}

// 23 Thanh mẫu chuẩn sách giáo khoa Trung Quốc — mỗi ô chỉ đọc ĐÚNG 1 âm gốc duy nhất, không thêm từ nối!
export const PINYIN_INITIALS: PinyinTile[] = [
  // Âm môi
  { symbol: 'b', sampleChar: '玻', purePinyin: 'bō', tip: 'Như "p" không bật hơi (gần giống "b" mềm, khép môi rồi mở nhẹ)', group: 'Âm môi' },
  { symbol: 'p', sampleChar: '坡', purePinyin: 'pō', tip: 'Như "p" BẬT HƠI MẠNH (đặt tờ giấy trước miệng phải bay!)', group: 'Âm môi' },
  { symbol: 'm', sampleChar: '摸', purePinyin: 'mō', tip: 'Đọc giống hệt chữ "m" tiếng Việt', group: 'Âm môi' },
  { symbol: 'f', sampleChar: '佛', purePinyin: 'fó', tip: 'Đọc giống chữ "ph" (f) tiếng Việt', group: 'Âm môi' },
  // Âm đầu lưỡi giữa
  { symbol: 'd', sampleChar: '德', purePinyin: 'dé', tip: 'Giống "t" tiếng Việt, KHÔNG bật hơi', group: 'Đầu lưỡi giữa' },
  { symbol: 't', sampleChar: '特', purePinyin: 'tè', tip: 'Giống "th" tiếng Việt, BẬT HƠI mạnh', group: 'Đầu lưỡi giữa' },
  { symbol: 'n', sampleChar: '讷', purePinyin: 'nè', tip: 'Đọc giống chữ "n" tiếng Việt', group: 'Đầu lưỡi giữa' },
  { symbol: 'l', sampleChar: '勒', purePinyin: 'lè', tip: 'Đọc giống chữ "l" tiếng Việt', group: 'Đầu lưỡi giữa' },
  // Âm cuống lưỡi
  { symbol: 'g', sampleChar: '哥', purePinyin: 'gē', tip: 'Giống "c/k" tiếng Việt, KHÔNG bật hơi', group: 'Cuống lưỡi' },
  { symbol: 'k', sampleChar: '科', purePinyin: 'kē', tip: 'Giống "kh" tiếng Việt, BẬT HƠI mạnh từ cuống họng', group: 'Cuống lưỡi' },
  { symbol: 'h', sampleChar: '喝', purePinyin: 'hē', tip: 'Giữa "h" và "kh" nhẹ của tiếng Việt, có ma sát nhẹ ở họng', group: 'Cuống lưỡi' },
  // Âm mặt lưỡi (Cực quan trọng)
  { symbol: 'j', sampleChar: '基', purePinyin: 'jī', tip: 'Đầu lưỡi chạm răng dưới, gần như "ch" nhẹ không bật hơi (môi dẹt)', group: 'Mặt lưỡi' },
  { symbol: 'q', sampleChar: '欺', purePinyin: 'qī', tip: 'Vị trí lưỡi giống j nhưng BẬT HƠI MẠNH (như "ch" bật gió)', group: 'Mặt lưỡi' },
  { symbol: 'x', sampleChar: '希', purePinyin: 'xī', tip: 'Giống "x/s" tiếng Việt nhưng môi dẹt, mặt lưỡi nâng lên', group: 'Mặt lưỡi' },
  // Âm uốn lưỡi (cong lưỡi lên ngạc cứng)
  { symbol: 'zh', sampleChar: '知', purePinyin: 'zhī', tip: 'UỐN LƯỠI lên vòm miệng, giống "tr" nặng tiếng Việt, không bật hơi', group: 'Uốn lưỡi' },
  { symbol: 'ch', sampleChar: '吃', purePinyin: 'chī', tip: 'UỐN LƯỠI như zh nhưng BẬT HƠI MẠNH', group: 'Uốn lưỡi' },
  { symbol: 'sh', sampleChar: '诗', purePinyin: 'shī', tip: 'UỐN LƯỠI, giống "s" nặng miền Trung/Nam tiếng Việt', group: 'Uốn lưỡi' },
  { symbol: 'r', sampleChar: '日', purePinyin: 'rì', tip: 'UỐN LƯỠI như sh nhưng rung dây thanh (giữa "gi" và "r" không rung đầu lưỡi)', group: 'Uốn lưỡi' },
  // Âm đầu lưỡi trước (thẳng lưỡi)
  { symbol: 'z', sampleChar: '资', purePinyin: 'zī', tip: 'Đầu lưỡi chạm mặt sau răng trên, phát âm "ch" rất nhẹ (t+s)', group: 'Đầu lưỡi trước' },
  { symbol: 'c', sampleChar: '雌', purePinyin: 'cí', tip: 'Như z nhưng BẬT HƠI MẠNH (gần như "ts" bật gió)', group: 'Đầu lưỡi trước' },
  { symbol: 's', sampleChar: '思', purePinyin: 'sī', tip: 'Giống "x" tiếng Việt, thẳng lưỡi, luồng hơi xì nhẹ qua kẽ răng', group: 'Đầu lưỡi trước' },
  // Bán nguyên âm
  { symbol: 'y', sampleChar: '衣', purePinyin: 'yī', tip: 'Âm dẫn của vần i (đọc như "i" mềm)', group: 'Bán nguyên âm' },
  { symbol: 'w', sampleChar: '乌', purePinyin: 'wū', tip: 'Âm dẫn của vần u (đọc như "u" tròn môi)', group: 'Bán nguyên âm' }
];

// 24 Vận mẫu chuẩn sách giáo khoa (6 đơn + 9 kép + 5 mũi trước + 4 mũi sau) — đọc THUẦN đúng âm đó, không gắn phụ âm đầu!
export const PINYIN_FINALS: PinyinTile[] = [
  // 6 Vận mẫu đơn
  { symbol: 'a', sampleChar: '阿', purePinyin: 'ā', tip: 'Mở rộng miệng, đọc thuần "a"', group: 'Vần đơn' },
  { symbol: 'o', sampleChar: '喔', purePinyin: 'ō', tip: 'Tròn môi, đọc thuần "ô/ua" nhẹ', group: 'Vần đơn' },
  { symbol: 'e', sampleChar: '婀', purePinyin: 'ē', tip: 'Đọc thuần "ơ" (hơi kéo sâu về họng)', group: 'Vần đơn' },
  { symbol: 'i', sampleChar: '衣', purePinyin: 'yī', tip: 'Đọc thuần "i" (riêng sau z/c/s/zh/ch/sh/r đọc gần như "ư" nhẹ)', group: 'Vần đơn' },
  { symbol: 'u', sampleChar: '乌', purePinyin: 'wū', tip: 'Tròn môi chu ra trước, đọc thuần "u"', group: 'Vần đơn' },
  { symbol: 'ü', sampleChar: '迂', purePinyin: 'yū', tip: 'CHU MÔI tròn như "u" nhưng phát âm "i"! (Khi đi với j/q/x/y bỏ 2 chấm vẫn đọc ü)', group: 'Vần đơn' },
  // 9 Vận mẫu kép
  { symbol: 'ai', sampleChar: '唉', purePinyin: 'āi', tip: 'Đọc thuần "ai"', group: 'Vần kép' },
  { symbol: 'ei', sampleChar: '诶', purePinyin: 'ēi', tip: 'Đọc thuần "ây"', group: 'Vần kép' },
  { symbol: 'ui', sampleChar: '威', purePinyin: 'wēi', tip: 'Viết tắt của uei, đọc thuần "uây"', group: 'Vần kép' },
  { symbol: 'ao', sampleChar: '凹', purePinyin: 'āo', tip: 'Đọc thuần "ao"', group: 'Vần kép' },
  { symbol: 'ou', sampleChar: '欧', purePinyin: 'ōu', tip: 'Đọc thuần "âu"', group: 'Vần kép' },
  { symbol: 'iu', sampleChar: '优', purePinyin: 'yōu', tip: 'Viết tắt của iou, đọc thuần "iêu"', group: 'Vần kép' },
  { symbol: 'ie', sampleChar: '耶', purePinyin: 'yē', tip: 'Lướt nhanh i + ê, đọc thuần "iê"', group: 'Vần kép' },
  { symbol: 'üe', sampleChar: '约', purePinyin: 'yuē', tip: 'Lướt nhanh ü + ê, đọc thuần "uyê" tròn môi', group: 'Vần kép' },
  { symbol: 'er', sampleChar: '儿', purePinyin: 'ér', tip: 'Đọc "ơ" rồi lập tức uốn cong đầu lưỡi lên (ơ-r)', group: 'Vần kép' },
  // 5 Vận mẫu mũi trước
  { symbol: 'an', sampleChar: '安', purePinyin: 'ān', tip: 'Đọc thuần "an" (sau i/ü nghe gần như "en")', group: 'Mũi trước' },
  { symbol: 'en', sampleChar: '恩', purePinyin: 'ēn', tip: 'Đọc thuần "ân"', group: 'Mũi trước' },
  { symbol: 'in', sampleChar: '因', purePinyin: 'yīn', tip: 'Đọc thuần "in"', group: 'Mũi trước' },
  { symbol: 'un', sampleChar: '温', purePinyin: 'wēn', tip: 'Viết tắt của uen, đọc thuần "uân"', group: 'Mũi trước' },
  { symbol: 'ün', sampleChar: '晕', purePinyin: 'yūn', tip: 'Đọc thuần "uyn" tròn môi', group: 'Mũi trước' },
  // 4 Vận mẫu mũi sau
  { symbol: 'ang', sampleChar: '肮', purePinyin: 'āng', tip: 'Đọc thuần "ang", mở rộng họng đẩy hơi ra mũi', group: 'Mũi sau' },
  { symbol: 'eng', sampleChar: '鞥', purePinyin: 'ēng', tip: 'Đọc thuần "âng" mũi sau', group: 'Mũi sau' },
  { symbol: 'ing', sampleChar: '英', purePinyin: 'yīng', tip: 'Đọc thuần "inh" mũi sau', group: 'Mũi sau' },
  { symbol: 'ong', sampleChar: '翁', purePinyin: 'wēng', tip: 'Đọc thuần "ung/uông" tròn môi mũi sau', group: 'Mũi sau' }
];

export const TONE_INFO = [
  {
    tone: 1,
    mark: 'ā',
    name: 'Thanh 1 (Âm bình)',
    contour: '55',
    desc: 'Cao và đều, kéo dài ngang bằng (như nốt cao ngân đều).',
    example: '妈 mā (mẹ)',
    char: '妈',
    svgPath: 'M 10 20 L 90 20',
    color: '#B91C1C'
  },
  {
    tone: 2,
    mark: 'á',
    name: 'Thanh 2 (Dương bình)',
    contour: '35',
    desc: 'Đi lên dứt khoát từ trung bình lên cao (gần giống dấu sắc hỏi ngược).',
    example: '麻 má (cây gai)',
    char: '麻',
    svgPath: 'M 10 50 L 90 20',
    color: '#0F766E'
  },
  {
    tone: 3,
    mark: 'ǎ',
    name: 'Thanh 3 (Thượng thanh)',
    contour: '214',
    desc: 'Xuống thấp chạm đáy rồi uốn nhẹ lên (gần giống dấu hỏi trầm). Khi nói nhanh thường chỉ đọc nửa trầm (21).',
    example: '马 mǎ (con ngựa)',
    char: '马',
    svgPath: 'M 10 62 Q 45 86 90 36',
    color: '#B45309'
  },
  {
    tone: 4,
    mark: 'à',
    name: 'Thanh 4 (Khứ thanh)',
    contour: '51',
    desc: 'Rơi dứt khoát từ cao xuống đáy thật mạnh và ngắn (như giọng quát nhẹ).',
    example: '骂 mà (mắng)',
    char: '骂',
    svgPath: 'M 10 18 L 90 82',
    color: '#4338CA'
  },
  {
    tone: 0,
    mark: 'a',
    name: 'Thanh nhẹ (Khinh thanh)',
    contour: '•',
    desc: 'Không có dấu, đọc thật ngắn, nhẹ và lướt (ví dụ: 吗, 呢, 爸爸).',
    example: '吗 ma (không?)',
    char: '吗',
    svgPath: 'M 45 50 A 4 4 0 1 0 53 50 A 4 4 0 1 0 45 50',
    color: '#57534E'
  }
];

export const TONE_SANDHI_RULES = [
  {
    title: 'Biến điệu 2 thanh 3 liền nhau (3 + 3 → 2 + 3)',
    example: '你好 (nǐ + hǎo → ní hǎo) | 可以 (kě + yǐ → ké yǐ)',
    sampleText: '你好',
    detail: 'Khi hai chữ thanh 3 đứng cạnh nhau, chữ ĐẦU TIÊN đọc thành thanh 2 (dấu sắc) cho dễ phát âm, nhưng khi viết Pinyin vẫn giữ nguyên dấu thanh 3.'
  },
  {
    title: 'Biến điệu của 不 (bù)',
    example: '不是 (bú shì) | 不客气 (bú kèqi) | 不吃 (bù chī)',
    sampleText: '不是',
    detail: 'Đứng trước chữ thanh 4 → đổi thành bú (thanh 2). Đứng trước thanh 1, 2, 3 → giữ nguyên bù.'
  },
  {
    title: 'Biến điệu của 一 (yī)',
    example: '一个 (yí gè) | 一天 (yì tiān) | 一年 (yì nián)',
    sampleText: '一个',
    detail: 'Đếm số/đứng cuối đọc yī; trước thanh 4 đọc yí; trước thanh 1, 2, 3 đọc yì!'
  }
];

export const TONE_DRILL_SETS = [
  {
    base: 'ma',
    items: [
      { char: '妈', pinyin: 'mā', tone: 1, meaning: 'mẹ' },
      { char: '麻', pinyin: 'má', tone: 2, meaning: 'tê / cây gai' },
      { char: '马', pinyin: 'mǎ', tone: 3, meaning: 'con ngựa' },
      { char: '骂', pinyin: 'mà', tone: 4, meaning: 'mắng' }
    ]
  },
  {
    base: 'shi',
    items: [
      { char: '师', pinyin: 'shī', tone: 1, meaning: 'thầy (老师)' },
      { char: '十', pinyin: 'shí', tone: 2, meaning: 'số 10' },
      { char: '史', pinyin: 'shǐ', tone: 3, meaning: 'lịch sử' },
      { char: '是', pinyin: 'shì', tone: 4, meaning: 'là' }
    ]
  },
  {
    base: 'mai',
    items: [
      { char: '买', pinyin: 'mǎi', tone: 3, meaning: 'mua' },
      { char: '卖', pinyin: 'mài', tone: 4, meaning: 'bán' }
    ]
  },
  {
    base: 'wen',
    items: [
      { char: '温', pinyin: 'wēn', tone: 1, meaning: 'ấm áp' },
      { char: '文', pinyin: 'wén', tone: 2, meaning: 'văn (中文)' },
      { char: '吻', pinyin: 'wěn', tone: 3, meaning: 'hôn' },
      { char: '问', pinyin: 'wèn', tone: 4, meaning: 'hỏi (请问)' }
    ]
  }
];
