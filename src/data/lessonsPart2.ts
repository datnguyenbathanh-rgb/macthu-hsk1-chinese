import { LessonUnit } from '../types';

// Progressive HSK 1 Curriculum — Lessons 9 to 15
export const LESSONS_PART2: LessonUnit[] = [
  {
    id: 'lesson-09',
    number: 9,
    title: 'Địa điểm, Phương hướng & Hỏi đường',
    subtitle: 'Xác định vị trí trên/dưới/trước/sau/trái/phải và hỏi đường chuẩn bản xứ',
    themeTag: 'Không gian & Vị trí',
    coreVocabIds: ['hsk1-062', 'hsk1-006', 'hsk1-007', 'hsk1-009', 'hsk1-108', 'hsk1-109', 'hsk1-110', 'hsk1-111', 'hsk1-112', 'hsk1-103', 'hsk1-104', 'hsk1-107'],
    bonusVocabIds: ['bonus-075', 'bonus-076', 'bonus-077', 'bonus-037', 'bonus-081'],
    grammarIds: ['gr-04'],
    memoryFocus: 'Phương vị từ (上, 下, 里, 前面, 后面, 左边, 右边) LUÔN đứng SAU danh từ! VD: 桌子上 (trên bàn), 杯子里 (trong cốc). Mẹo nhớ 右 (phải): có bộ Khẩu 口 (tay phải cầm đũa đưa vào miệng)!',
    rightWrongTip: {
      wrong: '书在上桌子。 / 我学习汉语在学校。',
      right: '书在桌子上。 / 我在学校学习汉语。',
      explain: '1) Danh từ + Phương vị từ (桌子上). 2) 在 + Địa điểm đứng TRƯỚC động từ!'
    },
    dialogue: [
      { speaker: 'A (Nam)', hanzi: '不好意思，请问火车站在哪儿？', pinyin: 'Bù hǎoyìsi, qǐngwèn huǒchēzhàn zài nǎr?', vi: 'Ngại quá, xin hỏi ga tàu hỏa ở đâu ạ?' },
      { speaker: 'B (Nữ)', hanzi: '火车站离这儿不远。你一直走，然后右转。', pinyin: 'Huǒchēzhàn lí zhèr bù yuǎn. Nǐ yìzhí zǒu, ránhòu yòu zhuǎn.', vi: 'Ga tàu cách đây không xa. Bạn đi thẳng rồi rẽ phải.' },
      { speaker: 'A (Nam)', hanzi: '就在医院对面吗？', pinyin: 'Jiù zài yīyuàn duìmiàn ma?', vi: 'Ngay đối diện bệnh viện phải không ạ?' },
      { speaker: 'B (Nữ)', hanzi: '对！在医院的对面，银行的旁边。', pinyin: 'Duì! Zài yīyuàn de duìmiàn, yínháng de pángbiān.', vi: 'Đúng rồi! Đối diện bệnh viện, bên cạnh ngân hàng.' }
    ],
    exercises: [
      {
        id: 'l9-e1',
        type: 'listen',
        prompt: 'Nghe chỉ đường và chọn đúng thao tác:',
        audioText: '一直走，然后左转',
        options: ['Đi thẳng rồi rẽ phải', 'Đi thẳng rồi rẽ trái', 'Quay lại phía sau', 'Ở bên trong bệnh viện'],
        answer: 'Đi thẳng rồi rẽ trái',
        explanation: '一直走 (đi thẳng) + 然后左转 (sau đó rẽ trái).'
      },
      {
        id: 'l9-e2',
        type: 'scramble',
        prompt: 'Ghép thành câu: "Con mèo ở dưới cái ghế."',
        tokens: ['下面', '在', '椅子', '小猫'],
        answer: '小猫在椅子下面',
        explanation: 'Chủ ngữ (小猫) + 在 + Danh từ (椅子) + Phương vị từ (下面).'
      },
      {
        id: 'l9-e3',
        type: 'choice',
        prompt: 'Chữ nào có nghĩa là "BÊN PHẢI"?',
        options: ['左边 (có chữ 工)', '右边 (có chữ 口)', '前面', '后面'],
        answer: '右边 (có chữ 口)',
        explanation: '右 (phải) có bộ Khẩu 口 — tay phải cầm đũa ăn!'
      },
      {
        id: 'l9-e4',
        type: 'truefalse',
        prompt: 'Câu "杯子里有水" (Trong cốc có nước) ĐÚNG hay SAI?',
        options: ['ĐÚNG ✓', 'SAI ✗'],
        answer: 'ĐÚNG ✓',
        explanation: 'Cấu trúc tồn tại: Nơi chốn (杯子里) + 有 + Sự vật (水).'
      }
    ]
  },
  {
    id: 'lesson-10',
    number: 10,
    title: 'Di chuyển, Phương tiện & Du lịch',
    subtitle: 'Phân biệt 去/来/回, đi bằng phương tiện gì và cấu trúc nhấn mạnh 是……的',
    themeTag: 'Đi lại & Du lịch',
    coreVocabIds: ['hsk1-063', 'hsk1-064', 'hsk1-065', 'hsk1-080', 'hsk1-084', 'hsk1-138', 'hsk1-139', 'hsk1-081', 'hsk1-102'],
    bonusVocabIds: ['bonus-078', 'bonus-079', 'bonus-080', 'bonus-017'],
    grammarIds: ['gr-12'],
    memoryFocus: 'Mẹo chọn động từ đi xe: Ngồi trong khoang xe (ô tô, tàu, máy bay) → 坐 (ngồi); Cầm vô lăng tự lái → 开; Cưỡi dạng chân (xe máy, xe đạp) → 骑 (qí); Đi bộ → 走路!',
    rightWrongTip: {
      wrong: '我去北京坐飞机。(Đặt phương tiện sau nơi đến)',
      right: '我坐飞机去北京。(Phương tiện đứng TRƯỚC 去/来 + Nơi đến!)',
      explain: 'Cũng giống địa điểm, phương tiện/cách thức hành động luôn đứng TRƯỚC động từ chính.'
    },
    dialogue: [
      { speaker: 'A (Nữ)', hanzi: '你是怎么来北京的？', pinyin: 'Nǐ shì zěnme lái Běijīng de?', vi: 'Bạn đến Bắc Kinh bằng cách nào thế?' },
      { speaker: 'B (Nam)', hanzi: '我是坐飞机来的。你住在哪儿？', pinyin: 'Wǒ shì zuò fēijī lái de. Nǐ zhù zài nǎr?', vi: 'Tôi đi máy bay tới. Bạn sống ở đâu?' },
      { speaker: 'A (Nữ)', hanzi: '我住在酒店。明天我们坐地铁去旅游吧！', pinyin: 'Wǒ zhù zài jiǔdiàn. Míngtiān wǒmen zuò dìtiě qù lǚyóu ba!', vi: 'Tôi ở khách sạn. Ngày mai chúng ta đi tàu điện ngầm đi du lịch nhé!' }
    ],
    exercises: [
      {
        id: 'l10-e1',
        type: 'listen',
        prompt: 'Nghe phương tiện di chuyển và chọn đáp án đúng:',
        audioText: '我每天坐地铁上班',
        options: ['Tôi đi taxi đi làm', 'Tôi đi tàu điện ngầm đi làm', 'Tôi tự lái xe đi làm', 'Tôi đi máy bay công tác'],
        answer: 'Tôi đi tàu điện ngầm đi làm',
        explanation: '地铁 (dìtiě) = tàu điện ngầm.'
      },
      {
        id: 'l10-e2',
        type: 'scramble',
        prompt: 'Sắp xếp: "Tôi đi taxi đến sân bay."',
        tokens: ['去机场', '坐出租车', '我'],
        answer: '我坐出租车去机场',
        explanation: 'Chủ ngữ (我) + Phương tiện (坐出租车) + Động từ đến (去机场).'
      },
      {
        id: 'l10-e3',
        type: 'choice',
        prompt: 'Khi nói "Tôi đến bằng máy bay" (nhấn mạnh phương tiện đã đi), chọn câu chuẩn:',
        options: ['我是坐飞机来的。', '我坐飞机是来。', '我是来坐飞机的。'],
        answer: '我是坐飞机来的。',
        explanation: 'Kẹp phương tiện + động từ vào khung nhấn mạnh 是……的.'
      },
      {
        id: 'l10-e4',
        type: 'choice',
        prompt: 'Đi xe đạp / xe máy dùng động từ nào chuẩn nhất?',
        options: ['坐 (zuò)', '骑 (qí)', '开 (kāi)', '走 (zǒu)'],
        answer: '骑 (qí)',
        explanation: 'Ngồi dạng chân lên yên xe (xe đạp, xe máy, ngựa) dùng 骑.'
      }
    ]
  },
  {
    id: 'lesson-11',
    number: 11,
    title: 'Kỹ năng, Học tập & Sở thích',
    subtitle: 'Nói về những điều bạn thích, kỹ năng biết làm và hoạt động giải trí',
    themeTag: 'Học tập & Giải trí',
    coreVocabIds: ['hsk1-089', 'hsk1-090', 'hsk1-087', 'hsk1-086', 'hsk1-085', 'hsk1-066', 'hsk1-068', 'hsk1-069', 'hsk1-071', 'hsk1-072', 'hsk1-130', 'hsk1-131', 'hsk1-132', 'hsk1-135', 'hsk1-136', 'hsk1-137'],
    bonusVocabIds: ['bonus-088', 'bonus-035', 'bonus-060', 'bonus-086', 'bonus-040'],
    grammarIds: ['gr-14'],
    memoryFocus: 'Bộ tứ "Nghe - Nói - Đọc - Viết": 听 (nghe) - 说 (nói) - 读 (đọc) - 写 (viết). Và bộ tứ chữ 电 (điện): 电脑 (máy tính) - 电视 (tivi) - 电影 (phim) - 电话 (điện thoại)!',
    rightWrongTip: {
      wrong: '我能说汉语。(Nói về kỹ năng học được mà dùng 能 thay vì 会)',
      right: '我会说汉语，也会写汉字。(Kỹ năng phải học mới biết → dùng 会!)',
      explain: '会 nhấn mạnh kỹ năng học được (nói ngoại ngữ, bơi, lái xe); 能 nhấn mạnh khả năng/điều kiện cho phép.'
    },
    dialogue: [
      { speaker: 'A (Nam)', hanzi: '你会说汉语吗？', pinyin: 'Nǐ huì shuō Hànyǔ ma?', vi: 'Bạn có biết nói tiếng Trung không?' },
      { speaker: 'B (Nữ)', hanzi: '我会说一点儿，汉字虽然有点儿难，但是很有意思！', pinyin: 'Wǒ huì shuō yìdiǎnr, Hànzì suīrán yǒudiǎnr nán, dànshì hěn yǒuyìsi!', vi: 'Tôi biết nói một chút, chữ Hán tuy hơi khó nhưng rất thú vị!' },
      { speaker: 'A (Nam)', hanzi: '你周末喜欢做什么？', pinyin: 'Nǐ zhōumò xǐhuan zuò shénme?', vi: 'Cuối tuần bạn thích làm gì?' },
      { speaker: 'B (Nữ)', hanzi: '我喜欢看电影、听音乐，还喜欢去游泳。', pinyin: 'Wǒ xǐhuan kàn diànyǐng, tīng yīnyuè, hái xǐhuan qù yóuyǒng.', vi: 'Tôi thích xem phim, nghe nhạc, còn thích đi bơi nữa.' }
    ],
    exercises: [
      {
        id: 'l11-e1',
        type: 'listen',
        prompt: 'Nghe sở thích và chọn đáp án đúng:',
        audioText: '我喜欢看电影和听音乐',
        options: ['Tôi thích đọc sách và viết chữ', 'Tôi thích xem phim và nghe nhạc', 'Tôi thích xem tivi ở nhà', 'Tôi thích ca hát và chụp ảnh'],
        answer: 'Tôi thích xem phim và nghe nhạc',
        explanation: '看电影 (xem phim) + 听音乐 (nghe nhạc).'
      },
      {
        id: 'l11-e2',
        type: 'choice',
        prompt: 'Điền trợ động từ chuẩn nhất: "我___游泳，但是今天感冒了不___游。"',
        options: ['会 ... 能', '能 ... 会', '想 ... 会', '爱 ... 能'],
        answer: '会 ... 能',
        explanation: 'Biết bơi là kỹ năng (会), hôm nay bị ốm nên điều kiện sức khỏe không cho phép bơi (不能).'
      },
      {
        id: 'l11-e3',
        type: 'scramble',
        prompt: 'Ghép thành câu: "Tôi dùng máy tính học tiếng Trung."',
        tokens: ['学习汉语', '用电脑', '我'],
        answer: '我用电脑学习汉语',
        explanation: 'Công cụ (用电脑) đặt trước động từ (学习汉语).'
      },
      {
        id: 'l11-e4',
        type: 'truefalse',
        prompt: 'Chữ 电脑 có nghĩa Hán-Việt là "ĐIỆN NÃO" (máy vi tính) — ĐÚNG hay SAI?',
        options: ['ĐÚNG ✓', 'SAI ✗'],
        answer: 'ĐÚNG ✓',
        explanation: '电 (điện) + 脑 (não) = máy tính!'
      }
    ]
  },
  {
    id: 'lesson-12',
    number: 12,
    title: 'Thời tiết, Thú cưng & Cảm xúc',
    subtitle: 'Trò chuyện về nắng mưa, nóng lạnh, khen ngợi và hỏi thăm sức khỏe',
    themeTag: 'Thiên nhiên & Trạng thái',
    coreVocabIds: ['hsk1-142', 'hsk1-097', 'hsk1-098', 'hsk1-091', 'hsk1-099', 'hsk1-100', 'hsk1-140', 'hsk1-141', 'hsk1-145', 'hsk1-146'],
    bonusVocabIds: ['bonus-089', 'bonus-082', 'bonus-083', 'bonus-084', 'bonus-085', 'bonus-016'],
    grammarIds: ['gr-02', 'gr-15'],
    memoryFocus: 'Nhìn bộ thủ đoán nghĩa cực nhanh: 冷 (2 chấm băng 冫 → lạnh), 热 (4 chấm lửa 灬 → nóng), 猫 & 狗 (bộ Khuyển 犭 → thú 4 chân), 病 & 疼 (bộ Nạch 疒 → bệnh)!',
    rightWrongTip: {
      wrong: '今天天气是很冷。 / 你的猫是很可爱。',
      right: '今天天气很冷。 / 你的猫很可爱。',
      explain: 'Tính từ làm vị ngữ tuyệt đối KHÔNG có 是! Dùng 很 để làm mượt câu.'
    },
    dialogue: [
      { speaker: 'A (Nữ)', hanzi: '今天天气怎么样？会下雨吗？', pinyin: 'Jīntiān tiānqì zěnmeyàng? Huì xiàyǔ ma?', vi: 'Thời tiết hôm nay thế nào? Trời có mưa không?' },
      { speaker: 'B (Nam)', hanzi: '今天是晴天，不冷也不热，很舒服！', pinyin: 'Jīntiān shì qíngtiān, bù lěng yě bú rè, hěn shūfu!', vi: 'Hôm nay trời nắng đẹp, không lạnh cũng không nóng, rất dễ chịu!' },
      { speaker: 'A (Nữ)', hanzi: '太好了！那我们带小狗出去玩吧。', pinyin: 'Tài hǎo le! Nà wǒmen dài xiǎogǒu chūqù wán ba.', vi: 'Tuyệt quá! Vậy mình dắt cún con ra ngoài chơi nhé.' }
    ],
    exercises: [
      {
        id: 'l12-e1',
        type: 'listen',
        prompt: 'Nghe tình trạng sức khỏe và chọn nghĩa đúng:',
        audioText: '我感冒了，有点儿累',
        options: ['Tôi đói và khát quá', 'Tôi bị cảm rồi, hơi mệt', 'Hôm nay trời đổ tuyết rồi', 'Con mèo của tôi rất đáng yêu'],
        answer: 'Tôi bị cảm rồi, hơi mệt',
        explanation: '感冒了 (bị cảm rồi) + 有点儿累 (hơi mệt).'
      },
      {
        id: 'l12-e2',
        type: 'choice',
        prompt: 'Muốn khen một chàng trai đẹp trai, dùng từ nào tự nhiên nhất?',
        options: ['漂亮 (piàoliang)', '帅 (shuài)', '好吃 (hǎochī)', '便宜 (piányi)'],
        answer: '帅 (shuài)',
        explanation: '漂亮 dùng cho nữ/đồ vật/cảnh đẹp; nam giới khen 帅 (soái ca)!'
      },
      {
        id: 'l12-e3',
        type: 'truefalse',
        prompt: 'Chữ 冷 (lạnh) có 2 chấm băng (冫) bên trái, còn 3 chấm (氵) là bộ Thủy (nước). ĐÚNG hay SAI?',
        options: ['ĐÚNG ✓', 'SAI ✗'],
        answer: 'ĐÚNG ✓',
        explanation: 'Chính xác! 2 chấm (冫) là băng lạnh (冷, 冰), 3 chấm (氵) là nước (汉, 没, 洗).'
      },
      {
        id: 'l12-e4',
        type: 'scramble',
        prompt: 'Ghép thành câu: "Hôm nay trời nóng quá đi mất!"',
        tokens: ['了', '太热', '今天'],
        answer: '今天太热了',
        explanation: 'Thời gian (今天) + 太 + Tính từ (热) + 了.'
      }
    ]
  },
  {
    id: 'lesson-13',
    number: 13,
    title: 'Gọi điện, Hành động & Kết nối số',
    subtitle: 'Nghe điện thoại 喂, hỏi Wi-Fi, kết bạn WeChat và diễn tả hành động ĐANG làm',
    themeTag: 'Cuộc sống hiện đại',
    coreVocabIds: ['hsk1-123', 'hsk1-083', 'hsk1-076', 'hsk1-070', 'hsk1-067', 'hsk1-088', 'hsk1-133', 'hsk1-134', 'hsk1-026', 'hsk1-027'],
    bonusVocabIds: ['bonus-032', 'bonus-033', 'bonus-034', 'bonus-059', 'bonus-060', 'bonus-047', 'bonus-006', 'bonus-090'],
    grammarIds: ['gr-11'],
    memoryFocus: 'Cấu trúc "đang làm gì": Chủ ngữ + 在 + Động từ (+ 呢)! Ví dụ: 他在打电话呢 (Anh ấy đang gọi điện). Và nhớ: 给 + Ai + 打电话 (gọi điện CHO ai)!',
    rightWrongTip: {
      wrong: '我打电话给妈妈。(Đặt 给妈妈 ra sau giống tiếng Việt)',
      right: '我给妈妈打电话。(Đưa 给 + Người lên TRƯỚC 打电话!)',
      explain: 'Trong tiếng Trung, đối tượng nhận hành động (给妈妈) đặt TRƯỚC động từ (打电话).'
    },
    dialogue: [
      { speaker: 'A (Nam)', hanzi: '喂，请问是王小姐吗？你在做什么呢？', pinyin: 'Wéi, qǐngwèn shì Wáng xiǎojiě ma? Nǐ zài zuò shénme ne?', vi: 'A lô, xin hỏi có phải cô Vương không ạ? Bạn đang làm gì thế?' },
      { speaker: 'B (Nữ)', hanzi: '我在咖啡馆看书呢。我的手机快没电了！', pinyin: 'Wǒ zài kāfēiguǎn kànshū ne. Wǒ de shǒujī kuài méi diàn le!', vi: 'Tôi đang đọc sách ở quán cà phê. Điện thoại tôi sắp hết pin rồi!' },
      { speaker: 'A (Nam)', hanzi: '那我给你发微信消息，你充电后再回我吧。', pinyin: 'Nà wǒ gěi nǐ fā Wēixìn xiāoxi, nǐ chōngdiàn hòu zài huí wǒ ba.', vi: 'Vậy tôi nhắn WeChat cho bạn, sạc pin xong nhắn lại tôi nhé.' }
    ],
    exercises: [
      {
        id: 'l13-e1',
        type: 'listen',
        prompt: 'Nghe câu hỏi thiết yếu ở quán cà phê và chọn nghĩa:',
        audioText: '请问Wi-Fi密码是多少',
        options: ['Ở đây có sạc pin không?', 'Xin hỏi mật khẩu Wi-Fi là gì ạ?', 'Tôi quên điện thoại trên bàn', 'Chúng mình kết bạn WeChat nhé'],
        answer: 'Xin hỏi mật khẩu Wi-Fi là gì ạ?',
        explanation: '密码 (mìmǎ) = mật khẩu.'
      },
      {
        id: 'l13-e2',
        type: 'scramble',
        prompt: 'Sắp xếp chuẩn: "Tôi gọi điện thoại cho bố."',
        tokens: ['打电话', '给爸爸', '我'],
        answer: '我给爸爸打电话',
        explanation: 'Chủ ngữ (我) + 给 + Người (爸爸) + 打电话.'
      },
      {
        id: 'l13-e3',
        type: 'choice',
        prompt: 'Phân biệt 看 (nhìn) và 看见 (nhìn thấy): "Bạn có nhìn thấy điện thoại của tôi không?"',
        options: ['你看我的手机了吗？', '你看见我的手机了吗？', '你读我的手机了吗？'],
        answer: '你看见我的手机了吗？',
        explanation: '看见 nhấn mạnh KẾT QUẢ nhìn thấy vật bị tìm.'
      },
      {
        id: 'l13-e4',
        type: 'truefalse',
        prompt: 'Câu "我忘记密码了" nghĩa là "Tôi quên mật khẩu rồi" — ĐÚNG hay SAI?',
        options: ['ĐÚNG ✓', 'SAI ✗'],
        answer: 'ĐÚNG ✓',
        explanation: '忘记 (wàngjì - vong ký) = quên mất.'
      }
    ]
  },
  {
    id: 'lesson-14',
    number: 14,
    title: 'Hệ thống Trợ từ, Lượng từ & Phủ định',
    subtitle: 'Làm chủ linh hồn ngữ pháp HSK 1: 的, 了, 吗, 呢, 不 vs 没, 都 & bộ lượng từ vàng',
    themeTag: 'Xương sống ngữ pháp',
    coreVocabIds: ['hsk1-061', 'hsk1-143', 'hsk1-144', 'hsk1-149', 'hsk1-150', 'hsk1-147', 'hsk1-148', 'hsk1-042', 'hsk1-045', 'hsk1-010', 'hsk1-014', 'hsk1-015'],
    bonusVocabIds: ['bonus-011', 'bonus-012', 'bonus-013', 'bonus-014', 'bonus-015', 'bonus-018', 'bonus-050', 'bonus-039', 'bonus-042', 'bonus-043'],
    grammarIds: ['gr-08', 'gr-10', 'gr-17'],
    memoryFocus: 'Bộ đôi bất bại: 还是 (hay là → câu hỏi ?) vs 或者 (hoặc là → câu khẳng định .). Và 不 (hiện tại/thói quen) vs 没 (quá khứ/phủ định 有, bỏ 了)!',
    rightWrongTip: {
      wrong: '昨天我没买了两本书。 / 你喝茶或者咖啡？',
      right: '昨天我没买书。(Bỏ 了!) / 你喝茶还是咖啡？(Câu hỏi dùng 还是!)',
      explain: 'Hai lỗi kinh điển hay bị trừ điểm nhất trong đề thi HSK 1 thật!'
    },
    dialogue: [
      { speaker: 'A (Nữ)', hanzi: '昨天你去商店买东西了吗？', pinyin: 'Zuótiān nǐ qù shāngdiàn mǎi dōngxi le ma?', vi: 'Hôm qua bạn có đi cửa hàng mua đồ không?' },
      { speaker: 'B (Nam)', hanzi: '没去！因为昨天下雨了，所以我在家看了两本书。', pinyin: 'Méi qù! Yīnwèi zuótiān xiàyǔ le, suǒyǐ wǒ zài jiā kàn le liǎng běn shū.', vi: 'Không đi! Vì hôm qua trời mưa, nên tôi ở nhà đọc 2 quyển sách.' },
      { speaker: 'A (Nữ)', hanzi: '你想喝茶还是喝咖啡？', pinyin: 'Nǐ xiǎng hē chá háishi hē kāfēi?', vi: 'Bạn muốn uống trà hay uống cà phê?' },
      { speaker: 'B (Nam)', hanzi: '茶或者咖啡都可以，我不挑！', pinyin: 'Chá huòzhě kāfēi dōu kěyǐ, wǒ bù tiāo!', vi: 'Trà hoặc cà phê đều được, tôi không kén đâu!' }
    ],
    exercises: [
      {
        id: 'l14-e1',
        type: 'choice',
        prompt: 'Điền lượng từ đúng: "两___纸 (2 tờ giấy), 一___裤子 (1 chiếc quần), 一___电脑 (1 máy tính)"',
        options: ['张 / 条 / 台', '本 / 件 / 辆', '杯 / 碗 / 只', '个 / 口 / 双'],
        answer: '张 / 条 / 台',
        explanation: 'Vật phẳng (giấy) → 张; Dài mảnh (quần) → 条; Đồ điện máy → 台.'
      },
      {
        id: 'l14-e2',
        type: 'choice',
        prompt: 'Điền từ nối đúng: "今天晚上我们看电影___去吃饭？"',
        options: ['还是 (háishi)', '或者 (huòzhě)', '和 (hé)', '都 (dōu)'],
        answer: '还是 (háishi)',
        explanation: 'Đây là câu hỏi lựa chọn (có dấu ?) nên bắt buộc dùng 还是!'
      },
      {
        id: 'l14-e3',
        type: 'truefalse',
        prompt: 'Câu "我一点儿冷" (Tôi hơi lạnh) ĐÚNG hay SAI?',
        options: ['ĐÚNG ✓', 'SAI ✗'],
        answer: 'SAI ✗',
        explanation: 'Đứng TRƯỚC tính từ phải dùng 有点儿 → 我有点儿冷! (一点儿 đứng SAU động từ: 喝一点儿水).'
      },
      {
        id: 'l14-e4',
        type: 'scramble',
        prompt: 'Ghép thành câu: "Tôi và anh ấy đều là sinh viên."',
        tokens: ['都是', '我', '学生', '和他'],
        answer: '我和他都是学生',
        explanation: 'Chủ ngữ số nhiều (我和他) + 都 + Động từ (是学生).'
      }
    ]
  },
  {
    id: 'lesson-15',
    number: 15,
    title: 'Tổng Ôn Thực Chiến & Cửa Miệng Bản Xứ',
    subtitle: 'Ghép câu dài bằng 因为...所以..., 虽然...但是... và xử lý 100% bẫy HSK 1!',
    themeTag: 'Về đích HSK 1+',
    coreVocabIds: ['hsk1-005', 'hsk1-069', 'hsk1-078', 'hsk1-088', 'hsk1-099', 'hsk1-130'],
    bonusVocabIds: ['bonus-002', 'bonus-003', 'bonus-005', 'bonus-007', 'bonus-010', 'bonus-041', 'bonus-091', 'bonus-092', 'bonus-093'],
    grammarIds: ['gr-01', 'gr-08', 'gr-12', 'gr-17'],
    memoryFocus: 'Nâng cấp câu nói từ "cụt lủn" thành "như người bản xứ" bằng 2 cặp liên từ vàng: 因为...所以... (vì... nên...) và 虽然...但是... (tuy... nhưng...)!',
    rightWrongTip: {
      wrong: '我认识他的电话号码。(Dùng 认识 cho thông tin/số điện thoại)',
      right: '我认识他，但我不知道他的电话。(Người/chữ → 认识; Thông tin → 知道!)',
      explain: 'Bẫy siêu kinh điển: 认识 chỉ dùng khi quen mặt NGƯỜI hoặc mặt CHỮ HÁN.'
    },
    dialogue: [
      { speaker: 'A (Nữ)', hanzi: '阿达，你的汉语说得真好！', pinyin: 'Ādá, nǐ de Hànyǔ shuō de zhēn hǎo!', vi: 'Đạt ơi, bạn nói tiếng Trung giỏi thật đấy!' },
      { speaker: 'B (Nam)', hanzi: '哪里哪里！因为我每天都练习，所以进步很快。', pinyin: 'Nǎli nǎli! Yīnwèi wǒ měitiān dōu liànxí, suǒyǐ jìnbù hěn kuài.', vi: 'Đâu có đâu có! Vì mỗi ngày tôi đều luyện tập nên tiến bộ nhanh thôi.' },
      { speaker: 'A (Nữ)', hanzi: '汉字虽然有点儿难，但是你写得很漂亮！加油！', pinyin: 'Hànzì suīrán yǒudiǎnr nán, dànshì nǐ xiě de hěn piàoliang! Jiāyóu!', vi: 'Chữ Hán tuy hơi khó nhưng bạn viết rất đẹp! Cố lên nhé!' },
      { speaker: 'B (Nam)', hanzi: '谢谢你！今天辛苦了，有空我们再一起喝咖啡，没问题吧？', pinyin: 'Xièxie nǐ! Jīntiān xīnkǔ le, yǒukòng wǒmen zài yìqǐ hē kāfēi, méi wèntí ba?', vi: 'Cảm ơn bạn! Hôm nay vất vả rồi, lúc nào rảnh lại đi uống cà phê nhé, không vấn đề gì chứ?' }
    ],
    exercises: [
      {
        id: 'l15-e1',
        type: 'listen',
        prompt: 'Nghe phản xạ giao tiếp bản xứ và chọn tình huống dùng đúng:',
        audioText: '哪里哪里，谢谢你的夸奖',
        options: ['Khi bị giẫm vào chân', 'Khi khiêm tốn đáp lại lời khen', 'Khi muốn mặc cả ở chợ', 'Khi hỏi đường ra sân bay'],
        answer: 'Khi khiêm tốn đáp lại lời khen',
        explanation: '哪里哪里 (đâu có đâu có) là câu đáp lại lời khen chuẩn văn hóa Trung Quốc.'
      },
      {
        id: 'l15-e2',
        type: 'choice',
        prompt: 'Chọn câu phân biệt ĐÚNG giữa 认识 và 知道:',
        options: ['我知道王老师，但不认识他的名字。', '我认识王老师，但我不知道他住在哪儿。', '我认识今天星期几。'],
        answer: '我认识王老师，但我不知道他住在哪儿。',
        explanation: 'Quen thầy Vương → 认识; Biết thông tin thầy sống ở đâu → 知道.'
      },
      {
        id: 'l15-e3',
        type: 'choice',
        prompt: 'Muốn nói lịch sự "Không cần đâu" (chứ không phải "Đừng làm!"), chọn phủ định đúng của 要:',
        options: ['不要 (búyào - Đừng!)', '不用 (búyòng - Không cần đâu)', '没有 (méiyǒu - Không có)'],
        answer: '不用 (búyòng - Không cần đâu)',
        explanation: '不要 nghe như mệnh lệnh "Đừng!"; từ chối lịch sự "không cần đâu" dùng 不用!'
      },
      {
        id: 'l15-e4',
        type: 'scramble',
        prompt: 'Ghép câu phức chuẩn HSK 1+: "Vì hôm nay trời mưa nên tôi ở nhà."',
        tokens: ['所以我在家', '，', '因为今天下雨'],
        answer: '因为今天下雨，所以我在家',
        explanation: 'Cặp liên từ vàng: 因为 (bởi vì) ... ，所以 (cho nên) ...'
      }
    ]
  }
];
