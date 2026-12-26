import {
  EXTRA_GRAMMAR_CLOZE,
  EXTRA_HANZI_MEMORY,
  EXTRA_SENTENCE_SCRAMBLES,
  EXTRA_TRUE_FALSE,
} from './quizBankExtra';

// Comprehensive HSK 1+ Exercise Bank:
// 1. Confusable Hanzi Memory (28 sets)
// 2. Grammar Cloze (34 questions)
// 3. True/False Grammar Traps (32 questions)
// 4. Sentence Construction Scramble (36 practical scrambles)

export interface HanziLookalikeQ {
  id: string;
  prompt: string;
  clue: string;
  options: { char: string; detail: string }[];
  answerChar: string;
  explanation: string;
}

export interface GrammarClozeQ {
  id: string;
  before: string;
  after: string;
  vi: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface TFTrapQ {
  sentence: string;
  pinyin: string;
  meaning: string;
  isCorrect: boolean;
  fix: string;
}

export interface SentenceScrambleQ {
  id: string;
  vi: string;
  tokens: string[];
  answer: string;
  pinyin: string;
  tip: string;
}

export const HANZI_MEMORY_BANK: HanziLookalikeQ[] = [
  ...EXTRA_HANZI_MEMORY,
  {
    id: 'hz-1',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "UỐNG" (hē):',
    clue: 'Gợi ý bộ thủ: Uống bằng MIỆNG (bộ Khẩu 口), còn khát vì thiếu NƯỚC (3 chấm Thủy 氵)!',
    options: [
      { char: '喝', detail: 'hē (uống)' },
      { char: '渴', detail: 'kě (khát)' },
      { char: '吃', detail: 'chī (ăn)' },
      { char: '叫', detail: 'jiào (gọi)' },
    ],
    answerChar: '喝',
    explanation: '喝 có bộ Khẩu (口) bên trái = uống; 渴 có 3 chấm Thủy (氵) = khát nước!',
  },
  {
    id: 'hz-2',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "BÁN" (mài):',
    clue: 'Gợi ý: Người BÁN có thêm chữ 十 (thập) trên đầu như quầy hàng bày ra!',
    options: [
      { char: '买', detail: 'mǎi (mua)' },
      { char: '卖', detail: 'mài (bán)' },
      { char: '读', detail: 'dú (đọc)' },
      { char: '实', detail: 'shí (thật)' },
    ],
    answerChar: '卖',
    explanation: '买 (mǎi - mua) không có 十; 卖 (mài - bán) có thêm chữ 十 trên đầu!',
  },
  {
    id: 'hz-3',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "NÀO?" (từ để hỏi — nǎ):',
    clue: 'Gợi ý: Muốn HỎI phải mở cái MIỆNG (bộ Khẩu 口) ở bên trái!',
    options: [
      { char: '那', detail: 'nà (kia, đó)' },
      { char: '哪', detail: 'nǎ (nào?)' },
      { char: '都', detail: 'dōu (đều)' },
      { char: '部', detail: 'bù (bộ phận)' },
    ],
    answerChar: '哪',
    explanation: '哪 (nǎ - nào) có bộ Khẩu 口; 那 (nà - kia) không có bộ Khẩu!',
  },
  {
    id: 'hz-4',
    prompt: 'Chọn đúng chữ Hán chỉ "CÔ ẤY" (tā — nữ):',
    clue: 'Gợi ý: Cả hai đọc giống hệt là tā, chỉ khác bộ Nhân (亻) và bộ Nữ (女)!',
    options: [
      { char: '他', detail: 'tā (anh ấy)' },
      { char: '她', detail: 'tā (cô ấy)' },
      { char: '它', detail: 'tā (nó - vật)' },
      { char: '也', detail: 'yě (cũng)' },
    ],
    answerChar: '她',
    explanation: '她 mang bộ Nữ (女) → cô ấy; 他 mang bộ Nhân (亻) → anh ấy; 它 → nó (con vật/đồ vật)!',
  },
  {
    id: 'hz-5',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "LẠNH" (lěng):',
    clue: 'Gợi ý: Lạnh thì có 2 chấm Băng (冫) ở bên trái (ít hơn 3 chấm nước 氵)!',
    options: [
      { char: '冷', detail: 'lěng (lạnh)' },
      { char: '今', detail: 'jīn (nay)' },
      { char: '热', detail: 'rè (nóng)' },
      { char: '没', detail: 'méi (không có)' },
    ],
    answerChar: '冷',
    explanation: '冷 có 2 chấm Băng (冫) bên trái → luôn chỉ cảm giác lạnh (冷, 冰, 凉)!',
  },
  {
    id: 'hz-6',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "NGỒI" (zuò):',
    clue: 'Gợi ý chiết tự: Hai người (人人) ngồi trên mặt đất (土)!',
    options: [
      { char: '做', detail: 'zuò (làm)' },
      { char: '坐', detail: 'zuò (ngồi)' },
      { char: '作', detail: 'zuò (tác)' },
      { char: '住', detail: 'zhù (sống ở)' },
    ],
    answerChar: '坐',
    explanation: 'Chiết tự kinh điển: 人 + 人 ngồi trên 土 = 坐 (ngồi)!',
  },
  {
    id: 'hz-7',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "MẶT TRỜI / NGÀY" (rì):',
    clue: 'Gợi ý: Mặt trời có 1 nét ngang ở giữa (khác với con mắt 目 có 2 nét ngang)!',
    options: [
      { char: '日', detail: 'rì (mặt trời / ngày)' },
      { char: '目', detail: 'mù (con mắt)' },
      { char: '月', detail: 'yuè (mặt trăng / tháng)' },
      { char: '白', detail: 'bái (màu trắng)' },
    ],
    answerChar: '日',
    explanation: '日 (1 gạch giữa) = Mặt trời; 目 (2 gạch giữa) = Con mắt; 月 = Mặt trăng!',
  },
  {
    id: 'hz-8',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "BÊN PHẢI" (yòu):',
    clue: 'Gợi ý: Tay PHẢI cầm đũa đưa vào MIỆNG (bộ Khẩu 口 bên dưới)!',
    options: [
      { char: '左', detail: 'zuǒ (bên trái - chữ 工)' },
      { char: '右', detail: 'yòu (bên phải - chữ 口)' },
      { char: '在', detail: 'zài (ở tại)' },
      { char: '有', detail: 'yǒu (có)' },
    ],
    answerChar: '右',
    explanation: '右 có bộ Khẩu (口) = bên phải; 左 có chữ 工 = bên trái!',
  },
  {
    id: 'hz-9',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "NHÌN / XEM" (kàn):',
    clue: 'Gợi ý chiết tự: Lấy bàn tay (手) che lên trên con mắt (目) nhìn ra xa!',
    options: [
      { char: '看', detail: 'kàn (nhìn, xem)' },
      { char: '听', detail: 'tīng (nghe)' },
      { char: '睡', detail: 'shuì (ngủ)' },
      { char: '着', detail: 'zhe (đang)' },
    ],
    answerChar: '看',
    explanation: 'Trên là 手 (tay), dưới là 目 (mắt) = 看 (nhìn, xem)!',
  },
  {
    id: 'hz-10',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "QUYỂN / CUỐN" (běn — lượng từ sách):',
    clue: 'Gợi ý: Cây (木) thêm 1 nét gạch ngang ở gốc rễ bên dưới!',
    options: [
      { char: '木', detail: 'mù (cây, gỗ)' },
      { char: '本', detail: 'běn (gốc / quyển)' },
      { char: '体', detail: 'tǐ (cơ thể)' },
      { char: '杯', detail: 'bēi (cái cốc)' },
    ],
    answerChar: '本',
    explanation: '木 (cây) + 1 nét gạch ở gốc = 本 (gốc rễ, quyển sách)!',
  },
  {
    id: 'hz-11',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "TRỜI / NGÀY" (tiān):',
    clue: 'Gợi ý: Trên đầu chữ 大 (lớn) có thêm 1 nét ngang là bầu trời!',
    options: [
      { char: '大', detail: 'dà (to, lớn)' },
      { char: '太', detail: 'tài (quá)' },
      { char: '天', detail: 'tiān (trời, ngày)' },
      { char: '夫', detail: 'fū (chồng)' },
    ],
    answerChar: '天',
    explanation: '大 (lớn) → thêm chấm dưới là 太 (quá) → thêm nét ngang trên đầu là 天 (trời)!',
  },
  {
    id: 'hz-12',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "NGÀI / BẠN" (nín — kính trọng):',
    clue: 'Gợi ý chiết tự: Đặt chữ 你 (bạn) lên trên trái tim 心 (tâm)!',
    options: [
      { char: '你', detail: 'nǐ (bạn)' },
      { char: '您', detail: 'nín (ngài - kính trọng)' },
      { char: '想', detail: 'xiǎng (nhớ, muốn)' },
      { char: '怎', detail: 'zěn (thế nào)' },
    ],
    answerChar: '您',
    explanation: '你 đặt trên 心 = 您 (đặt bạn trong trái tim → vô cùng kính trọng)!',
  },
  {
    id: 'hz-13',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "TIỀN" (qián):',
    clue: 'Gợi ý: Bên trái mang bộ Kim (钅 - kim loại) vì tiền xưa đúc bằng vàng/đồng!',
    options: [
      { char: '钱', detail: 'qián (tiền)' },
      { char: '块', detail: 'kuài (tệ, miếng)' },
      { char: '钟', detail: 'zhōng (đồng hồ)' },
      { char: '铁', detail: 'tiě (sắt)' },
    ],
    answerChar: '钱',
    explanation: '钱 có bộ Kim (钅) bên trái → tiền bạc!',
  },
  {
    id: 'hz-14',
    prompt: 'Chọn đúng chữ Hán có nghĩa là "TỐT / KHỎE" (hǎo):',
    clue: 'Gợi ý chiết tự: Người mẹ (女) ôm đứa con nhỏ (子)!',
    options: [
      { char: '妈', detail: 'mā (mẹ)' },
      { char: '好', detail: 'hǎo (tốt, khỏe)' },
      { char: '姐', detail: 'jiě (chị gái)' },
      { char: '她', detail: 'tā (cô ấy)' },
    ],
    answerChar: '好',
    explanation: '女 (phụ nữ) + 子 (con) = 好 (tốt đẹp, viên mãn)!',
  },
];

export const GRAMMAR_CLOZE_BANK: GrammarClozeQ[] = [
  ...EXTRA_GRAMMAR_CLOZE,
  {
    id: 'gc-1',
    before: '今天天气',
    after: '热，我想喝冰茶。',
    vi: 'Thời tiết hôm nay rất nóng, tôi muốn uống trà đá.',
    options: ['很', '是', '有', '在'],
    answer: '很',
    explanation: 'Trước tính từ (热) dùng phó từ 很, tuyệt đối không dùng 是!',
  },
  {
    id: 'gc-2',
    before: '我',
    after: '有中国朋友，但是我想认识他们。',
    vi: 'Tôi không có bạn Trung Quốc, nhưng tôi muốn làm quen với họ.',
    options: ['不', '没', '很', '太'],
    answer: '没',
    explanation: 'Phủ định của động từ 有 LUÔN LÀ 没 (没有), cấm dùng 不有!',
  },
  {
    id: 'gc-3',
    before: '昨天我',
    after: '去学校，因为我感冒了。',
    vi: 'Hôm qua tôi không đi học vì tôi bị cảm rồi.',
    options: ['没', '不', '没了', '不是'],
    answer: '没',
    explanation: 'Phủ định hành động trong quá khứ (昨天) dùng 没 và BỎ 了!',
  },
  {
    id: 'gc-4',
    before: '爸爸',
    after: '医院工作，他是医生。',
    vi: 'Bố làm việc ở bệnh viện, bố là bác sĩ.',
    options: ['在', '是', '有', '的'],
    answer: '在',
    explanation: 'Công thức vị trí hành động: Chủ ngữ + 在 + Địa điểm + Động từ!',
  },
  {
    id: 'gc-5',
    before: '我买了',
    after: '个苹果和三本书。',
    vi: 'Tôi đã mua hai quả táo và ba quyển sách.',
    options: ['二', '两', '几', '多少'],
    answer: '两',
    explanation: 'Trước lượng từ (个, 本, 杯, 点) số 2 bắt buộc dùng 两 (không dùng 二)!',
  },
  {
    id: 'gc-6',
    before: '你喝茶',
    after: '喝咖啡？',
    vi: 'Bạn uống trà hay là uống cà phê?',
    options: ['还是', '或者', '和', '都'],
    answer: '还是',
    explanation: 'Câu hỏi lựa chọn (có dấu ?) bắt buộc dùng 还是!',
  },
  {
    id: 'gc-7',
    before: '我和他',
    after: '是越南大学生。',
    vi: 'Tôi và anh ấy đều là sinh viên đại học Việt Nam.',
    options: ['都', '和', '很', '太'],
    answer: '都',
    explanation: 'Chủ ngữ số nhiều (我和他) + 都 (đều) + Động từ (是)!',
  },
  {
    id: 'gc-8',
    before: '这是妈妈做',
    after: '中国菜，非常好吃！',
    vi: 'Đây là món Trung Quốc mà mẹ nấu, vô cùng ngon!',
    options: ['的', '了', '吗', '呢'],
    answer: '的',
    explanation: 'Định ngữ (妈妈做) + 的 + Danh từ chính (中国菜)!',
  },
  {
    id: 'gc-9',
    before: '我',
    after: '说汉语，也会写汉字。',
    vi: 'Tôi biết nói tiếng Trung, cũng biết viết chữ Hán.',
    options: ['会', '认识', '在', '有'],
    answer: '会',
    explanation: 'Kỹ năng học được (nói ngoại ngữ, viết chữ, lái xe) dùng trợ động từ 会!',
  },
  {
    id: 'gc-10',
    before: '我是坐飞机来北京',
    after: '。',
    vi: 'Tôi đến Bắc Kinh BẰNG MÁY BAY đấy.',
    options: ['的', '了', '吗', '呢'],
    answer: '的',
    explanation: 'Khung nhấn mạnh phương tiện/thời gian chuyện đã xảy ra: 是 + ... + V + 的!',
  },
  {
    id: 'gc-11',
    before: '我很好，你',
    after: '？',
    vi: 'Tôi rất khỏe, còn bạn thì sao?',
    options: ['呢', '吗', '了', '的'],
    answer: '呢',
    explanation: 'Hỏi ngược lại ngữ cảnh vừa nói phía trước luôn dùng 呢!',
  },
  {
    id: 'gc-12',
    before: '我',
    after: '妈妈打电话，告诉她我回家了。',
    vi: 'Tôi gọi điện cho mẹ, báo mẹ tôi về nhà rồi.',
    options: ['给', '在', '的', '了'],
    answer: '给',
    explanation: 'Cấu trúc chuẩn HSK 1: 给 + Người + 打电话 (gọi điện cho ai)!',
  },
  {
    id: 'gc-13',
    before: '小猫在桌子',
    after: '睡觉呢。',
    vi: 'Chú mèo con đang ngủ ở dưới gầm bàn kìa.',
    options: ['下面', '前面', '里面', '多少'],
    answer: '下面',
    explanation: 'Phương vị từ (下面 - bên dưới) đứng SAU danh từ (桌子)!',
  },
  {
    id: 'gc-14',
    before: '今天',
    after: '冷，我不想出去。',
    vi: 'Hôm nay hơi lạnh, tôi không muốn ra ngoài.',
    options: ['有点儿', '一点儿', '多少', '怎么'],
    answer: '有点儿',
    explanation: '有点儿 đứng TRƯỚC tính từ (hơi lạnh); 一点儿 đứng SAU động từ (uống một chút)!',
  },
  {
    id: 'gc-15',
    before: '这件衣服太漂亮',
    after: '！多少钱？',
    vi: 'Chiếc áo này đẹp quá đi mất! Bao nhiêu tiền thế?',
    options: ['了', '吗', '呢', '的'],
    answer: '了',
    explanation: 'Khung cảm thán khẳng định luôn có đủ cặp: 太 + Tính từ + 了!',
  },
  {
    id: 'gc-16',
    before: '我',
    after: '王老师，但我不知道他的手机号码。',
    vi: 'Tôi quen thầy Vương, nhưng tôi không biết số điện thoại của thầy.',
    options: ['认识', '知道', '会', '看见'],
    answer: '认识',
    explanation: 'Quen mặt NGƯỜI / mặt CHỮ dùng 认识; biết THÔNG TIN dùng 知道!',
  },
];

export const TRUE_FALSE_BANK: TFTrapQ[] = [
  ...EXTRA_TRUE_FALSE,
  {
    sentence: '我是很高兴。',
    pinyin: 'Wǒ shì hěn gāoxìng.',
    meaning: 'Tôi rất vui.',
    isCorrect: false,
    fix: 'SAI! Trước tính từ KHÔNG dùng 是. Câu đúng: 我很高兴。',
  },
  {
    sentence: '我在饭馆吃饭。',
    pinyin: 'Wǒ zài fànguǎn chīfàn.',
    meaning: 'Tôi ăn cơm ở quán ăn.',
    isCorrect: true,
    fix: 'ĐÚNG! Trật tự chuẩn: Chủ ngữ + 在 + Địa điểm + Động từ.',
  },
  {
    sentence: '我不有中国朋友。',
    pinyin: 'Wǒ bù yǒu Zhōngguó péngyou.',
    meaning: 'Tôi không có bạn Trung Quốc.',
    isCorrect: false,
    fix: 'SAI! Phủ định của 有 LUÔN là 没有 → 我没有中国朋友。',
  },
  {
    sentence: '今天是星期一。',
    pinyin: 'Jīntiān shì xīngqīyī.',
    meaning: 'Hôm nay là Thứ Hai.',
    isCorrect: true,
    fix: 'ĐÚNG! Thứ Hai trong tiếng Trung là 星期一 (số 1).',
  },
  {
    sentence: '昨天我没去了学校。',
    pinyin: 'Zuótiān wǒ méi qù le xuéxiào.',
    meaning: 'Hôm qua tôi không đi học.',
    isCorrect: false,
    fix: 'SAI! Khi phủ định quá khứ bằng 没 thì PHẢI BỎ 了 → 昨天我没去学校。',
  },
  {
    sentence: '我有两个好朋友。',
    pinyin: 'Wǒ yǒu liǎng ge hǎo péngyou.',
    meaning: 'Tôi có hai người bạn tốt.',
    isCorrect: true,
    fix: 'ĐÚNG! Đứng trước lượng từ 个 phải dùng 两 (không dùng 二).',
  },
  {
    sentence: '你叫什么名字吗？',
    pinyin: 'Nǐ jiào shénme míngzi ma?',
    meaning: 'Bạn tên là gì?',
    isCorrect: false,
    fix: 'SAI! Câu đã có từ nghi vấn 什么 thì KHÔNG gắn 吗 ở cuối → 你叫什么名字？',
  },
  {
    sentence: '这是妈妈买的苹果。',
    pinyin: 'Zhè shì māma mǎi de píngguǒ.',
    meaning: 'Đây là táo mẹ mua.',
    isCorrect: true,
    fix: 'ĐÚNG! Định ngữ (妈妈买) + 的 + Danh từ chính (苹果).',
  },
  {
    sentence: '书在上桌子。',
    pinyin: 'Shū zài shàng zhuōzi.',
    meaning: 'Sách ở trên bàn.',
    isCorrect: false,
    fix: 'SAI! Phương vị từ 上 phải đứng SAU danh từ → 书在桌子上。',
  },
  {
    sentence: '我明天坐飞机去北京。',
    pinyin: 'Wǒ míngtiān zuò fēijī qù Běijīng.',
    meaning: 'Ngày mai tôi đi máy bay sang Bắc Kinh.',
    isCorrect: true,
    fix: 'ĐÚNG! Phương tiện (坐飞机) đứng TRƯỚC động từ đi (去北京).',
  },
  {
    sentence: '今天不太冷了。',
    pinyin: 'Jīntiān bú tài lěng le.',
    meaning: 'Hôm nay không lạnh lắm.',
    isCorrect: false,
    fix: 'SAI! Phủ định 不太 không đi với 了 → 今天不太冷。',
  },
  {
    sentence: '现在下午两点半。',
    pinyin: 'Xiànzài xiàwǔ liǎng diǎn bàn.',
    meaning: 'Bây giờ là 2 giờ rưỡi chiều.',
    isCorrect: true,
    fix: 'ĐÚNG! Buổi (下午) trước giờ (两点半), và 2 giờ dùng 两点!',
  },
  {
    sentence: '我打电话给妈妈。',
    pinyin: 'Wǒ dǎ diànhuà gěi māma.',
    meaning: 'Tôi gọi điện cho mẹ.',
    isCorrect: false,
    fix: 'SAI! Đưa 给妈妈 lên TRƯỚC 打电话 → 我给妈妈打电话。',
  },
  {
    sentence: '请等我十分钟。',
    pinyin: 'Qǐng děng wǒ shí fēnzhōng.',
    meaning: 'Xin hãy đợi tôi 10 phút.',
    isCorrect: true,
    fix: 'ĐÚNG! Khoảng thời gian phút dùng 分钟 (十分钟).',
  },
  {
    sentence: '你喝茶或者喝咖啡？',
    pinyin: 'Nǐ hē chá huòzhě hē kāfēi?',
    meaning: 'Bạn uống trà hay cà phê?',
    isCorrect: false,
    fix: 'SAI! Câu hỏi lựa chọn (?) phải dùng 还是 → 你喝茶还是喝咖啡？',
  },
  {
    sentence: '因为下雨了，所以我在家看书。',
    pinyin: 'Yīnwèi xiàyǔ le, suǒyǐ wǒ zài jiā kànshū.',
    meaning: 'Vì trời mưa rồi nên tôi đọc sách ở nhà.',
    isCorrect: true,
    fix: 'ĐÚNG! Cặp liên từ 因为...所以... và 在家 đứng trước 看书 hoàn hảo!',
  },
];

export const SENTENCE_SCRAMBLE_BANK: SentenceScrambleQ[] = [
  ...EXTRA_SENTENCE_SCRAMBLES,
  {
    id: 'ss-1',
    vi: 'Hôm nay tôi uống trà ở nhà.',
    tokens: ['喝茶', '在家', '今天', '我'],
    answer: '我今天在家喝茶',
    pinyin: 'Wǒ jīntiān zài jiā hē chá',
    tip: 'Ai (我) → Khi nào (今天) → Ở đâu (在家) → Làm gì (喝茶).',
  },
  {
    id: 'ss-2',
    vi: 'Đây là giáo viên tiếng Trung của tôi.',
    tokens: ['老师', '我的', '这是', '汉语'],
    answer: '这是我的汉语老师',
    pinyin: 'Zhè shì wǒ de Hànyǔ lǎoshī',
    tip: 'Định ngữ (我的汉语) đứng trước Danh từ chính (老师).',
  },
  {
    id: 'ss-3',
    vi: 'Quả táo này bao nhiêu tiền?',
    tokens: ['多少钱', '苹果', '这个', '？'],
    answer: '这个苹果多少钱？',
    pinyin: 'Zhège píngguǒ duōshao qián?',
    tip: 'Tên món đồ (这个苹果) + 多少钱？',
  },
  {
    id: 'ss-4',
    vi: 'Hôm qua tôi đã mua hai quyển sách.',
    tokens: ['两本书', '买了', '昨天', '我'],
    answer: '昨天我买了两本书',
    pinyin: 'Zuótiān wǒ mǎi le liǎng běn shū',
    tip: 'Thời gian (昨天) + Chủ ngữ (我) + Động từ + 了 (买了) + Số lượng (两本书).',
  },
  {
    id: 'ss-5',
    vi: 'Ngày mai tôi đi máy bay sang Bắc Kinh.',
    tokens: ['去北京', '坐飞机', '明天', '我'],
    answer: '明天我坐飞机去北京',
    pinyin: 'Míngtiān wǒ zuò fēijī qù Běijīng',
    tip: 'Phương tiện (坐飞机) luôn đứng TRƯỚC động từ đi (去北京).',
  },
  {
    id: 'ss-6',
    vi: 'Chữ Hán này viết như thế nào?',
    tokens: ['怎么写', '汉字', '这个', '？'],
    answer: '这个汉字怎么写？',
    pinyin: 'Zhège Hànzì zěnme xiě?',
    tip: '怎么 đứng ngay TRƯỚC động từ 写.',
  },
  {
    id: 'ss-7',
    vi: 'Chú mèo nhỏ ở dưới cái ghế.',
    tokens: ['下面', '椅子', '在', '小猫'],
    answer: '小猫在椅子下面',
    pinyin: 'Xiǎo māo zài yǐzi xiàmiàn',
    tip: 'Phương vị từ (下面) đứng SAU danh từ (椅子).',
  },
  {
    id: 'ss-8',
    vi: 'Chúng tôi đều thích ăn món Trung Quốc.',
    tokens: ['中国菜', '喜欢吃', '都', '我们'],
    answer: '我们都喜欢吃中国菜',
    pinyin: 'Wǒmen dōu xǐhuan chī Zhōngguó cài',
    tip: 'Chủ ngữ số nhiều (我们) + 都 + Động từ (喜欢吃中国菜).',
  },
  {
    id: 'ss-9',
    vi: 'Tôi gọi điện thoại cho bố.',
    tokens: ['打电话', '给爸爸', '我'],
    answer: '我给爸爸打电话',
    pinyin: 'Wǒ gěi bàba dǎ diànhuà',
    tip: '给 + Người (给爸爸) đặt TRƯỚC 打电话.',
  },
  {
    id: 'ss-10',
    vi: 'Tôi đến đây bằng xe taxi đấy.',
    tokens: ['的', '来', '坐出租车', '是', '我'],
    answer: '我是坐出租车来的',
    pinyin: 'Wǒ shì zuò chūzūchē lái de',
    tip: 'Khung nhấn mạnh chuyện đã xảy ra: 我 + 是 + 坐出租车 + 来 + 的.',
  },
  {
    id: 'ss-11',
    vi: 'Bạn muốn uống trà hay uống cà phê?',
    tokens: ['喝咖啡', '还是', '喝茶', '你想', '？'],
    answer: '你想喝茶还是喝咖啡？',
    pinyin: 'Nǐ xiǎng hē chá háishi hē kāfēi?',
    tip: 'Câu hỏi lựa chọn (?) dùng 还是 kẹp giữa 2 lựa chọn.',
  },
  {
    id: 'ss-12',
    vi: 'Bởi vì trời mưa rồi nên tôi không đi cửa hàng.',
    tokens: ['所以我不去商店', '，', '因为下雨了'],
    answer: '因为下雨了，所以我不去商店',
    pinyin: 'Yīnwèi xiàyǔ le, suǒyǐ wǒ bú qù shāngdiàn',
    tip: 'Cặp liên từ vàng: 因为 ... ，所以 ...',
  },
];
