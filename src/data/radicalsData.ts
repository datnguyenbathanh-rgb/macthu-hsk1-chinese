import { RadicalItem } from '../types';

export const ESSENTIAL_RADICALS: RadicalItem[] = [
  {
    id: 'rad-01',
    radical: '人',
    variant: '亻',
    pinyin: 'rén',
    hanViet: 'NHÂN',
    meaning: 'Người',
    strokes: 2,
    mnemonic: 'Hình người đang đứng nghiêng (亻). Hễ thấy 亻 bên trái, 90% chữ liên quan đến con người hoặc hành động của người!',
    examples: [
      { char: '你', pinyin: 'nǐ', meaning: 'bạn' },
      { char: '他', pinyin: 'tā', meaning: 'anh ấy' },
      { char: '住', pinyin: 'zhù', meaning: 'sống, ở' },
      { char: '做', pinyin: 'zuò', meaning: 'làm' },
      { char: '们', pinyin: 'men', meaning: 'số nhiều' }
    ]
  },
  {
    id: 'rad-02',
    radical: '口',
    pinyin: 'kǒu',
    hanViet: 'KHẨU',
    meaning: 'Cái miệng',
    strokes: 3,
    mnemonic: 'Hình ô vuông như cái miệng đang mở. Liên quan đến ăn, uống, gọi, hỏi, âm thanh.',
    examples: [
      { char: '吃', pinyin: 'chī', meaning: 'ăn' },
      { char: '喝', pinyin: 'hē', meaning: 'uống' },
      { char: '叫', pinyin: 'jiào', meaning: 'gọi, tên là' },
      { char: '听', pinyin: 'tīng', meaning: 'nghe' },
      { char: '吗', pinyin: 'ma', meaning: 'trợ từ hỏi' }
    ]
  },
  {
    id: 'rad-03',
    radical: '女',
    pinyin: 'nǚ',
    hanViet: 'NỮ',
    meaning: 'Phụ nữ, con gái',
    strokes: 3,
    mnemonic: 'Hình người phụ nữ ngồi duyên dáng chắp tay. Xuất hiện trong các từ gia đình bên nữ & vẻ đẹp.',
    examples: [
      { char: '她', pinyin: 'tā', meaning: 'cô ấy' },
      { char: '妈', pinyin: 'mā', meaning: 'mẹ' },
      { char: '好', pinyin: 'hǎo', meaning: 'tốt (nữ + tử)' },
      { char: '姐', pinyin: 'jiě', meaning: 'chị gái' }
    ]
  },
  {
    id: 'rad-04',
    radical: '言',
    variant: '讠',
    pinyin: 'yán',
    hanViet: 'NGÔN',
    meaning: 'Lời nói, ngôn ngữ',
    strokes: 2,
    mnemonic: 'Dạng giản thể 讠 đứng bên trái, biểu thị lời nói, cảm ơn, hỏi han, ngôn ngữ.',
    examples: [
      { char: '说', pinyin: 'shuō', meaning: 'nói' },
      { char: '话', pinyin: 'huà', meaning: 'lời nói' },
      { char: '请', pinyin: 'qǐng', meaning: 'xin mời' },
      { char: '谢', pinyin: 'xiè', meaning: 'cảm ơn' },
      { char: '语', pinyin: 'yǔ', meaning: 'ngôn ngữ' }
    ]
  },
  {
    id: 'rad-05',
    radical: '水',
    variant: '氵',
    pinyin: 'shuǐ',
    hanViet: 'THỦY',
    meaning: 'Nước (3 chấm thủy)',
    strokes: 3,
    mnemonic: 'Ba giọt nước (氵) ở bên trái. Mọi thứ liên quan đến chất lỏng, sông hồ, rửa ráy đều mang bộ này.',
    examples: [
      { char: '汉', pinyin: 'Hàn', meaning: 'sông Hán / tiếng Hán' },
      { char: '没', pinyin: 'méi', meaning: 'không có' },
      { char: '漂', pinyin: 'piào', meaning: 'trong 漂亮 (đẹp)' },
      { char: '洗', pinyin: 'xǐ', meaning: 'rửa' }
    ]
  },
  {
    id: 'rad-06',
    radical: '木',
    pinyin: 'mù',
    hanViet: 'MỘC',
    meaning: 'Cây, gỗ',
    strokes: 4,
    mnemonic: 'Thân cây thẳng đứng, cành ngang, hai rễ tỏa xuống. Đồ nội thất gỗ và thực vật hay dùng bộ này.',
    examples: [
      { char: '本', pinyin: 'běn', meaning: 'gốc / quyển' },
      { char: '杯', pinyin: 'bēi', meaning: 'cái cốc' },
      { char: '桌', pinyin: 'zhuō', meaning: 'cái bàn' },
      { char: '椅', pinyin: 'yǐ', meaning: 'cái ghế' },
      { char: '果', pinyin: 'guǒ', meaning: 'trái cây' }
    ]
  },
  {
    id: 'rad-07',
    radical: '日',
    pinyin: 'rì',
    hanViet: 'NHẬT',
    meaning: 'Mặt trời, ngày',
    strokes: 4,
    mnemonic: 'Hình mặt trời có tia sáng ở giữa. Liên quan đến thời gian, ngày tháng, ánh sáng.',
    examples: [
      { char: '明', pinyin: 'míng', meaning: 'sáng / ngày mai' },
      { char: '昨', pinyin: 'zuó', meaning: 'hôm qua' },
      { char: '时', pinyin: 'shí', meaning: 'thời gian' },
      { char: '星', pinyin: 'xīng', meaning: 'ngôi sao / tuần' },
      { char: '是', pinyin: 'shì', meaning: 'là' }
    ]
  },
  {
    id: 'rad-08',
    radical: '心',
    variant: '忄',
    pinyin: 'xīn',
    hanViet: 'TÂM',
    meaning: 'Trái tim, cảm xúc, suy nghĩ',
    strokes: 4,
    mnemonic: 'Đứng dưới là 心, đứng trái là 忄 (tâm đứng). Hễ thấy nó là nghĩ ngay đến cảm xúc, tư duy!',
    examples: [
      { char: '想', pinyin: 'xiǎng', meaning: 'nhớ, muốn, nghĩ' },
      { char: '怎', pinyin: 'zěn', meaning: 'thế nào' },
      { char: '您', pinyin: 'nín', meaning: 'ngài (你 + 心)' },
      { char: '忙', pinyin: 'máng', meaning: 'bận rộn' }
    ]
  },
  {
    id: 'rad-09',
    radical: '宀',
    pinyin: 'mián',
    hanViet: 'MIÊN',
    meaning: 'Mái nhà',
    strokes: 3,
    mnemonic: 'Hình mái nhà có ống khói trên đỉnh. Biểu thị nhà cửa, gia đình, học tập trong nhà.',
    examples: [
      { char: '家', pinyin: 'jiā', meaning: 'nhà, gia đình' },
      { char: '字', pinyin: 'zì', meaning: 'chữ viết' },
      { char: '客', pinyin: 'kè', meaning: 'khách' },
      { char: '安', pinyin: 'ān', meaning: 'bình an' }
    ]
  },
  {
    id: 'rad-10',
    radical: '食',
    variant: '饣',
    pinyin: 'shí',
    hanViet: 'THỰC',
    meaning: 'Thức ăn, ăn uống',
    strokes: 3,
    mnemonic: 'Dạng giản thể 饣 đứng bên trái — báo hiệu ngay đó là đồ ăn, quán ăn hoặc cảm giác đói no!',
    examples: [
      { char: '饭', pinyin: 'fàn', meaning: 'cơm' },
      { char: '馆', pinyin: 'guǎn', meaning: 'quán ăn' },
      { char: '饺', pinyin: 'jiǎo', meaning: 'sủi cảo' },
      { char: '饿', pinyin: 'è', meaning: 'đói bụng' }
    ]
  },
  {
    id: 'rad-11',
    radical: '艹',
    pinyin: 'cǎo',
    hanViet: 'THẢO',
    meaning: 'Cỏ cây, rau củ, hoa quả',
    strokes: 3,
    mnemonic: 'Hai mầm cỏ mọc trên mặt đất (thảo đầu). Hễ thấy 艹 trên đầu là thực vật, rau, trà, táo!',
    examples: [
      { char: '茶', pinyin: 'chá', meaning: 'trà' },
      { char: '菜', pinyin: 'cài', meaning: 'rau, món ăn' },
      { char: '苹', pinyin: 'píng', meaning: 'táo (苹果)' },
      { char: '花', pinyin: 'huā', meaning: 'hoa' }
    ]
  },
  {
    id: 'rad-12',
    radical: '手',
    variant: '扌',
    pinyin: 'shǒu',
    hanViet: 'THỦ',
    meaning: 'Bàn tay',
    strokes: 3,
    mnemonic: 'Dạng 扌 (tài gẩy) đứng bên trái biểu thị hành động dùng tay: đánh, gọi, gõ, cầm, chụp.',
    examples: [
      { char: '打', pinyin: 'dǎ', meaning: 'đánh, gọi (điện)' },
      { char: '拍', pinyin: 'pāi', meaning: 'chụp (ảnh), vỗ' },
      { char: '扫', pinyin: 'sǎo', meaning: 'quét (mã QR)' },
      { char: '找', pinyin: 'zhǎo', meaning: 'tìm kiếm' }
    ]
  },
  {
    id: 'rad-13',
    radical: '火',
    variant: '灬',
    pinyin: 'huǒ',
    hanViet: 'HỎA',
    meaning: 'Lửa, nhiệt độ',
    strokes: 4,
    mnemonic: 'Hình ngọn lửa bùng cháy (火) hoặc 4 đốm than hồng bên dưới (灬).',
    examples: [
      { char: '火', pinyin: 'huǒ', meaning: 'lửa (火车)' },
      { char: '热', pinyin: 'rè', meaning: 'nóng' },
      { char: '点', pinyin: 'diǎn', meaning: 'giờ, điểm' },
      { char: '照', pinyin: 'zhào', meaning: 'chiếu, ảnh' }
    ]
  },
  {
    id: 'rad-14',
    radical: '犬',
    variant: '犭',
    pinyin: 'quǎn',
    hanViet: 'KHUYỂN',
    meaning: 'Loài thú 4 chân (chó, mèo)',
    strokes: 3,
    mnemonic: 'Đứng bên trái biến thành 犭 — nhìn thấy là biết ngay con vật!',
    examples: [
      { char: '猫', pinyin: 'māo', meaning: 'con mèo' },
      { char: '狗', pinyin: 'gǒu', meaning: 'con chó' },
      { char: '猪', pinyin: 'zhū', meaning: 'con lợn' }
    ]
  },
  {
    id: 'rad-15',
    radical: '目',
    pinyin: 'mù',
    hanViet: 'MỤC',
    meaning: 'Con mắt',
    strokes: 5,
    mnemonic: 'Hình con mắt xoay dọc với 2 đường mí mắt ở giữa. Liên quan đến nhìn, ngủ.',
    examples: [
      { char: '看', pinyin: 'kàn', meaning: 'nhìn, xem' },
      { char: '睡', pinyin: 'shuì', meaning: 'ngủ' },
      { char: '眼', pinyin: 'yǎn', meaning: 'mắt' }
    ]
  },
  {
    id: 'rad-16',
    radical: '金',
    variant: '钅',
    pinyin: 'jīn',
    hanViet: 'KIM',
    meaning: 'Kim loại, tiền bạc',
    strokes: 5,
    mnemonic: 'Dạng giản thể 钅 bên trái biểu thị kim loại, tiền xu, đồng hồ.',
    examples: [
      { char: '钱', pinyin: 'qián', meaning: 'tiền' },
      { char: '钟', pinyin: 'zhōng', meaning: 'đồng hồ, phút' },
      { char: '铁', pinyin: 'tiě', meaning: 'sắt (tàu điện 地铁)' }
    ]
  },
  {
    id: 'rad-17',
    radical: '辶',
    pinyin: 'chuò',
    hanViet: 'SƯỚC',
    meaning: 'Bước đi, con đường',
    strokes: 3,
    mnemonic: 'Hình chiếc thuyền/bàn chân lướt đi bên dưới chữ. Liên quan đến di chuyển, khoảng cách.',
    examples: [
      { char: '这', pinyin: 'zhè', meaning: 'này, đây' },
      { char: '进', pinyin: 'jìn', meaning: 'vào' },
      { char: '远', pinyin: 'yuǎn', meaning: 'xa' },
      { char: '道', pinyin: 'dào', meaning: 'con đường (知道)' }
    ]
  },
  {
    id: 'rad-18',
    radical: '冫',
    pinyin: 'bīng',
    hanViet: 'BĂNG',
    meaning: 'Băng giá (2 chấm băng)',
    strokes: 2,
    mnemonic: 'Ít hơn 3 chấm thủy (氵) đúng 1 giọt — nước đông lại thành băng giá, lạnh lẽo!',
    examples: [
      { char: '冷', pinyin: 'lěng', meaning: 'lạnh' },
      { char: '冰', pinyin: 'bīng', meaning: 'nước đá' },
      { char: '凉', pinyin: 'liáng', meaning: 'mát lạnh' }
    ]
  }
];

export const STROKE_ORDER_RULES = [
  { num: '01', name: 'Ngang trước, Sổ sau', zh: '先横后竖', example: '十、干', desc: 'Viết nét ngang trước rồi mới kéo nét sổ thẳng cắt qua.' },
  { num: '02', name: 'Phẩy trước, Mác sau', zh: '先撇后捺', example: '人、八、大', desc: 'Kéo nét phẩy sang trái trước, sau đó mới kéo nét mác sang phải.' },
  { num: '03', name: 'Từ trên xuống dưới', zh: '从上到下', example: '三、二、家', desc: 'Hoàn thành phần phía trên rồi mới viết dần xuống phần bên dưới.' },
  { num: '04', name: 'Từ trái sang phải', zh: '从左到右', example: '你、好、明', desc: 'Viết trọn vẹn bộ thủ bên trái rồi mới viết phần bên phải.' },
  { num: '05', name: 'Ngoài trước, Trong sau', zh: '先外后内', example: '月、问、同', desc: 'Dựng khung bao bên ngoài trước, sau đó mới viết nét bên trong.' },
  { num: '06', name: 'Vào nhà rồi mới đóng cửa', zh: '先里头后封口', example: '回、国、日', desc: 'Với chữ có khung khép kín, viết hết ruột bên trong rồi mới đóng nét ngang cuối cùng.' },
  { num: '07', name: 'Giữa trước, Hai bên sau', zh: '先中间后两边', example: '小、水、少', desc: 'Với chữ đối xứng, viết trục chính giữa trước rồi mới chấm hai bên trái – phải.' }
];
