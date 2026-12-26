import { GrammarPoint } from '../types';

// 20 Crystal-Clear, Strict HSK 1 Grammar Blueprints (plus essential HSK 1-supporting glue)
export const GRAMMAR_POINTS: GrammarPoint[] = [
  // === TRACK 1: CẤU TRÚC CƠ BẢN ===
  {
    id: 'gr-01',
    title: 'Câu chữ 是 (shì) — "A là B" (Chỉ dùng cho Danh từ)',
    track: 'Cấu trúc cơ bản',
    formula: 'Chủ ngữ + 是 / 不是 + Danh từ',
    summary: 'Dùng để giới thiệu tên, quốc tịch, nghề nghiệp, đồ vật ("A là B").',
    explanation: 'Cực dễ cho người Việt vì giống hệt chữ "LÀ" trong tiếng Việt! Nhưng chỉ có 1 luật thép: 是 CHỈ nối Danh từ với Danh từ. Phủ định thêm 不 thành 不是 (đọc biến điệu búshì).',
    easySteps: [
      'Bước 1: Chọn Chủ ngữ (我, 你, 他, 这...).',
      'Bước 2: Đặt 是 (là) hoặc 不是 (không phải).',
      'Bước 3: Ghép Danh từ vào cuối (学生, 越南人, 老师, 我的书).'
    ],
    rightWrong: {
      wrong: '我是很高兴。(Tôi là rất vui)',
      right: '我是学生。(Tôi là học sinh) | 我很高兴。(Tôi rất vui)',
      note: 'Trước tính từ (vui, đẹp, nóng, lạnh) TUYỆT ĐỐI bỏ 是!'
    },
    examples: [
      { hanzi: '我是越南学生。', pinyin: 'Wǒ shì Yuènán xuésheng.', vi: 'Tôi là sinh viên Việt Nam.' },
      { hanzi: '他不是老师，他是医生。', pinyin: 'Tā búshì lǎoshī, tā shì yīshēng.', vi: 'Anh ấy không phải giáo viên, anh ấy là bác sĩ.' },
      { hanzi: '这是我的汉语书。', pinyin: 'Zhè shì wǒ de Hànyǔ shū.', vi: 'Đây là sách tiếng Trung của tôi.' }
    ],
    commonMistake: 'Người Việt hay dịch sát "Tôi là rất vui" → 我是很高兴 (SAI!). Tính từ không dùng 是.',
    exercise: {
      type: 'scramble',
      prompt: 'Sắp xếp thành câu đúng: "Cô ấy là giáo viên tiếng Trung của tôi."',
      tokens: ['是', '她', '老师', '的', '我', '汉语'],
      answer: '她是我的汉语老师',
      explanation: 'Chủ ngữ (她) + 是 + Định ngữ (我的汉语) + Danh từ chính (老师).'
    }
  },
  {
    id: 'gr-02',
    title: 'Câu miêu tả bằng Tính từ với 很 (hěn)',
    track: 'Cấu trúc cơ bản',
    formula: 'Chủ ngữ + 很 / 不 + Tính từ',
    summary: 'Miêu tả người/vật/thời tiết: luôn đệm 很 trước tính từ cho tự nhiên.',
    explanation: 'Trong tiếng Trung, nếu nói cộc lốc "今天热" (Hôm nay nóng) nghe như đang so sánh dở dang. Vì vậy câu khẳng định gần như LUÔN đệm 很 ở giữa (dịch thoáng là "hôm nay nóng" hoặc "rất nóng"). Khi phủ định thì thay 很 bằng 不 (不热).',
    easySteps: [
      'Khẳng định: Chủ ngữ + 很 + Tính từ (她很漂亮 - Cô ấy đẹp).',
      'Phủ định: Chủ ngữ + 不 + Tính từ (今天不冷 - Hôm nay không lạnh).',
      'Câu hỏi: Chủ ngữ + Tính từ + 吗？ (你忙吗？ - Bạn bận không?).'
    ],
    rightWrong: {
      wrong: '今天很不是热 / 这个苹果好吃很',
      right: '今天不热 / 这个苹果很好吃',
      note: '很 hoặc 不 luôn đứng NGAY TRƯỚC tính từ.'
    },
    examples: [
      { hanzi: '今天天气很热。', pinyin: 'Jīntiān tiānqì hěn rè.', vi: 'Thời tiết hôm nay rất nóng.' },
      { hanzi: '这件衣服很漂亮。', pinyin: 'Zhè jiàn yīfu hěn piàoliang.', vi: 'Chiếc áo này rất đẹp.' },
      { hanzi: '今天不冷。', pinyin: 'Jīntiān bù lěng.', vi: 'Hôm nay không lạnh.' }
    ],
    commonMistake: 'Khi phủ định chỉ dùng 不 + Tính từ (不冷), không ghép 是 vào câu tính từ.',
    exercise: {
      type: 'choice',
      prompt: 'Chọn câu diễn đạt đúng nghĩa "Quả táo này rất ngon":',
      options: ['这个苹果是很好吃。', '这个苹果很好吃。', '这个苹果好吃很。'],
      answer: '这个苹果很好吃。',
      explanation: 'Phó từ 很 đứng ngay trước tính từ 好吃 và không dùng 是.'
    }
  },
  {
    id: 'gr-03',
    title: 'Câu chữ 有 (yǒu) — "Có / Không có" (Sở hữu & Tồn tại)',
    track: 'Cấu trúc cơ bản',
    formula: 'Người / Nơi chốn + 有 / 没有 + Đồ vật / Người',
    summary: 'Diễn tả "ai đó có gì" hoặc "ở đâu có gì". Phủ định LUÔN là 没有!',
    explanation: '有 vừa dùng cho người (我有钱 - tôi có tiền), vừa dùng cho địa điểm (桌子上有一本书 - trên bàn có một quyển sách). Chỉ cần nhớ 1 quy tắc vàng: phủ định của 有 LUÔN LÀ 没有 (không bao giờ dùng 不有!).',
    easySteps: [
      'Khẳng định: A + 有 + B (我家有猫 - Nhà tôi có mèo).',
      'Phủ định: A + 没有 + B (我没有猫 - Tôi không có mèo).',
      'Hỏi nhanh: A + 有没有 + B？ (你有没有钱？ - Bạn có tiền không?).'
    ],
    rightWrong: {
      wrong: '我不有中国朋友。(Dùng 不 phủ định 有)',
      right: '我没有中国朋友。(Dùng 没有!)',
      note: 'Chữ 有 là chữ duy nhất ở HSK 1 chỉ đi với 没, tuyệt đối cấm 不有!'
    },
    examples: [
      { hanzi: '我有一个儿子。', pinyin: 'Wǒ yǒu yíge érzi.', vi: 'Tôi có một người con trai.' },
      { hanzi: '我没有中国朋友。', pinyin: 'Wǒ méiyǒu Zhōngguó péngyou.', vi: 'Tôi không có bạn Trung Quốc.' },
      { hanzi: '杯子里有茶。', pinyin: 'Bēizi lǐ yǒu chá.', vi: 'Trong cốc có trà.' }
    ],
    commonMistake: 'TUYỆT ĐỐI không bao giờ nói 不有! Phủ định của 有 luôn là 没有.',
    exercise: {
      type: 'choice',
      prompt: 'Nói "Tôi không có tiền" thế nào cho đúng?',
      options: ['我不有钱。', '我没有钱。', '我没钱有。'],
      answer: '我没有钱。',
      explanation: 'Phủ định của 有 bắt buộc dùng 没有.'
    }
  },
  {
    id: 'gr-04',
    title: 'Thần chú Trật tự Câu: Ai → Khi nào → Ở đâu → Làm gì',
    track: 'Cấu trúc cơ bản',
    formula: 'Chủ ngữ + [Thời gian] + [在 + Địa điểm] + Động từ + Tân ngữ',
    summary: 'Điểm khác lớn nhất với tiếng Việt: Thời gian & Địa điểm đứng TRƯỚC động từ!',
    explanation: 'Tiếng Việt nói: "Tôi ăn cơm ở quán ăn lúc 12 giờ". Tiếng Trung sắp xếp gọn theo khung cảnh từ rộng đến hẹp: Ai (我) → Khi nào (中午十二点) → Ở đâu (在饭馆) → Làm gì (吃饭)!',
    easySteps: [
      'Bước 1: Ai làm? → 我 (tôi)',
      'Bước 2: Khi nào? → 今天 (hôm nay)',
      'Bước 3: Ở đâu? → 在学校 (ở trường)',
      'Bước 4: Làm gì? → 学习汉语 (học tiếng Trung) ⇒ 我今天在学校学习汉语!'
    ],
    rightWrong: {
      wrong: '我吃饭在饭馆。 / 我看书在家。',
      right: '我在饭馆吃饭。 / 我在家看书。',
      note: 'Luôn bê cụm "在 + Địa điểm" lên đặt TRƯỚC hành động!'
    },
    examples: [
      { hanzi: '我明天在学校学习汉语。', pinyin: 'Wǒ míngtiān zài xuéxiào xuéxí Hànyǔ.', vi: 'Ngày mai tôi học tiếng Trung ở trường.' },
      { hanzi: '爸爸在家看电视。', pinyin: 'Bàba zài jiā kàn diànshì.', vi: 'Bố xem tivi ở nhà.' },
      { hanzi: '他在医院工作。', pinyin: 'Tā zài yīyuàn gōngzuò.', vi: 'Anh ấy làm việc ở bệnh viện.' }
    ],
    commonMistake: 'Tránh bê y nguyên trật tự tiếng Việt "我吃饭在饭馆" (SAI!).',
    exercise: {
      type: 'scramble',
      prompt: 'Sắp xếp đúng chuẩn: "Hôm nay tôi uống trà ở nhà."',
      tokens: ['喝茶', '我', '在家', '今天'],
      answer: '我今天在家喝茶',
      explanation: 'Chủ ngữ (我) + Thời gian (今天) + Địa điểm (在家) + Động từ (喝茶).'
    }
  },
  {
    id: 'gr-18',
    title: 'Vị trí với 在 (zài) + Phương vị từ (上, 下, 里, 前面, 后面)',
    track: 'Cấu trúc cơ bản',
    formula: 'Đồ vật / Người + 在 + [Địa điểm + Phương vị từ]',
    summary: 'Cách nói "Cái gì ở trên / dưới / trong / trước / sau cái gì".',
    explanation: 'Trong tiếng Việt ta nói "trên bàn", nhưng tiếng Trung nói ngược lại: "bàn trên" (桌子上). Phương vị từ LUÔN đứng SAU danh từ!',
    easySteps: [
      'Ghi nhớ 5 phương vị HSK 1: 上 (trên), 下 (dưới), 里 (trong), 前面 (trước), 后面 (sau).',
      'Ghép: Danh từ + Phương vị → 桌子上 (trên bàn), 杯子里 (trong cốc), 学校前面 (trước trường).',
      'Đặt vào câu: 书 + 在 + 桌子上 (Sách ở trên bàn).'
    ],
    rightWrong: {
      wrong: '书在上桌子。 / 茶在里杯子。',
      right: '书在桌子上。 / 茶在杯子里。',
      note: 'Phương vị từ (上/下/里) luôn bám ở ĐUÔI danh từ!'
    },
    examples: [
      { hanzi: '电脑在桌子上。', pinyin: 'Diànnǎo zài zhuōzi shàng.', vi: 'Máy tính ở trên bàn.' },
      { hanzi: '小猫在椅子下面。', pinyin: 'Xiǎo māo zài yǐzi xiàmiàn.', vi: 'Chú mèo ở dưới cái ghế.' },
      { hanzi: '商店在医院前面。', pinyin: 'Shāngdiàn zài yīyuàn qiánmiàn.', vi: 'Cửa hàng ở phía trước bệnh viện.' }
    ],
    commonMistake: 'Quên bỏ phương vị ra sau danh từ (nói nhầm 上桌子 thay vì 桌子上).',
    exercise: {
      type: 'scramble',
      prompt: 'Sắp xếp: "Sách ở bên trong cặp / trên bàn" → "Sách ở trên bàn."',
      tokens: ['上', '书', '桌子', '在'],
      answer: '书在桌子上',
      explanation: 'Chủ ngữ (书) + 在 + Danh từ (桌子) + Phương vị (上).'
    }
  },
  {
    id: 'gr-19',
    title: 'Câu mời lịch sự với 请 (qǐng) — "Xin mời / Vui lòng..."',
    track: 'Cấu trúc cơ bản',
    formula: '请 + Động từ (+ Tân ngữ)',
    summary: 'Công thức lịch sự nhất HSK 1 để mời ai làm gì hoặc nhờ vả nhẹ nhàng.',
    explanation: 'Chỉ cần đặt 请 (qǐng - thanh 3) lên ngay đầu câu trước động từ là câu mệnh lệnh lập tức biến thành lời mời cực lịch sự! Ngoài ra "我请你 + V" có nghĩa là "Tôi mời bạn (tôi trả tiền)".',
    easySteps: [
      'Mời vào / ngồi / uống trà: 请进！请坐！请喝茶！',
      'Xin hỏi lịch sự: 请问，……？ (Xin hỏi, ...?)',
      'Mời ai ăn cơm (khao): 我请你吃饭！'
    ],
    rightWrong: {
      wrong: '坐请！ / 问请，你叫什么名字？',
      right: '请坐！ / 请问，你叫什么名字？',
      note: '请 luôn đứng ĐẦU cụm động từ.'
    },
    examples: [
      { hanzi: '请坐，请喝茶！', pinyin: 'Qǐng zuò, qǐng hē chá!', vi: 'Mời ngồi, mời uống trà!' },
      { hanzi: '请问，火车站在哪儿？', pinyin: 'Qǐngwèn, huǒchēzhàn zài nǎr?', vi: 'Xin hỏi ga tàu hỏa ở đâu ạ?' },
      { hanzi: '今天我请你吃中国菜。', pinyin: 'Jīntiān wǒ qǐng nǐ chī Zhōngguó cài.', vi: 'Hôm nay tôi mời bạn ăn món Trung Quốc.' }
    ],
    commonMistake: 'Không có lỗi khó — chỉ cần tập thói quen thêm 请问 trước khi hỏi người lạ để ghi điểm lịch sự.',
    exercise: {
      type: 'choice',
      prompt: 'Muốn nói "Xin hỏi, thầy Lý có ở đây không?", chọn câu chuẩn nhất:',
      options: ['请问，李老师在吗？', '问请，李老师在吗？', '李老师在请问吗？'],
      answer: '请问，李老师在吗？',
      explanation: '请问 luôn đặt ở đầu câu hỏi.'
    }
  },

  // === TRACK 2: CÂU HỎI & PHỦ ĐỊNH ===
  {
    id: 'gr-05',
    title: 'Câu hỏi Có/Không siêu dễ với 吗 (ma)',
    track: 'Câu hỏi & Phủ định',
    formula: 'Bất kỳ câu khẳng định nào + 吗？',
    summary: 'Không cần đảo ngữ! Giữ nguyên câu bình thường rồi gắn chữ 吗 vào cuối.',
    explanation: 'Đây là điểm dễ thở nhất của tiếng Trung so với tiếng Anh! Ví dụ: "你是老师" (Bạn là giáo viên) → thêm 吗 → "你是老师吗？" (Bạn là giáo viên phải không?).',
    easySteps: [
      'Bước 1: Nói một câu bình thường (你喜欢喝茶 - Bạn thích uống trà).',
      'Bước 2: Gắn 吗 vào cuối câu (你喜欢喝茶吗？ - Bạn có thích uống trà không?).',
      'Bước 3: Trả lời bằng chính động từ/tính từ đó: 喜欢 (Thích) / 不喜欢 (Không thích).'
    ],
    rightWrong: {
      wrong: '你叫什么名字吗？ / 你是哪国人吗？',
      right: '你叫什么名字？ / 你是中国人吗？',
      note: 'Cấm kỵ số 1: Đã có từ để hỏi (什么, 谁, 哪, 几) thì KHÔNG dùng 吗!'
    },
    examples: [
      { hanzi: '你是学生吗？', pinyin: 'Nǐ shì xuésheng ma?', vi: 'Bạn là học sinh phải không?' },
      { hanzi: '你喜欢喝茶吗？', pinyin: 'Nǐ xǐhuan hē chá ma?', vi: 'Bạn có thích uống trà không?' },
      { hanzi: '明天会下雨吗？', pinyin: 'Míngtiān huì xiàyǔ ma?', vi: 'Ngày mai trời có mưa không?' }
    ],
    commonMistake: 'KHÔNG dùng 吗 khi câu đã có từ để hỏi (什么, 谁, 哪儿, 几...) hoặc câu chính phản (是不是).',
    exercise: {
      type: 'choice',
      prompt: 'Câu nào sau đây ĐÚNG ngữ pháp?',
      options: ['你是哪国人吗？', '你是中国人吗？', '你去不去学校吗？'],
      answer: '你是中国人吗？',
      explanation: 'Không bao giờ kết hợp 吗 với từ để hỏi (哪) hay câu chính phản (去不去).'
    }
  },
  {
    id: 'gr-06',
    title: 'Câu hỏi ngắn gọn với 呢 (ne) — "Còn... thì sao?" / "...đâu rồi?"',
    track: 'Câu hỏi & Phủ định',
    formula: 'Danh từ / Đại từ + 呢？',
    summary: '2 công dụng cực tiện: hỏi ngược lại người đối diện, hoặc hỏi đồ vật đâu rồi.',
    explanation: '1) Khi có câu nói phía trước → 呢 nghĩa là "Thế còn...?" (我很好，你呢？). 2) Khi hỏi đột ngột không có ngữ cảnh trước → 呢 nghĩa là "...đâu rồi?" (我的书呢？ = Sách của tôi đâu rồi?).',
    easySteps: [
      'Hỏi lại: Nói về mình trước + 你呢？ / 他呢？',
      'Tìm đồ / tìm người: [Đồ vật/Người] + 呢？ (妈妈呢？ - Mẹ đâu rồi?)'
    ],
    rightWrong: {
      wrong: 'A: 我是越南人。 — B: 你吗？(Muốn hỏi "Còn bạn?")',
      right: 'A: 我是越南人。 — B: 你呢？',
      note: 'Hỏi nối tiếp ngữ cảnh phải dùng 呢, không dùng 吗.'
    },
    examples: [
      { hanzi: '我很好，你呢？', pinyin: 'Wǒ hěn hǎo, nǐ ne?', vi: 'Tôi rất khỏe, còn bạn thì sao?' },
      { hanzi: '我是越南人，他呢？', pinyin: 'Wǒ shì Yuènán rén, tā ne?', vi: 'Tôi là người Việt Nam, còn anh ấy?' },
      { hanzi: '我的杯子呢？', pinyin: 'Wǒ de bēizi ne?', vi: 'Cái cốc của tôi đâu rồi?' }
    ],
    commonMistake: 'Tránh nhầm giữa 吗 (hỏi Có/Không) và 呢 (hỏi Còn... thì sao / Đâu rồi).',
    exercise: {
      type: 'choice',
      prompt: 'A: 我想喝茶。(Tôi muốn uống trà.) — Muốn hỏi "Còn bạn thì sao?", chọn:',
      options: ['你吗？', '你呢？', '你什么？'],
      answer: '你呢？',
      explanation: 'Dùng 呢 để hỏi nối tiếp ngữ cảnh trước đó.'
    }
  },
  {
    id: 'gr-07',
    title: 'Bộ từ để hỏi HSK 1 (什么, 谁, 哪儿, 怎么, 多少, 几)',
    track: 'Câu hỏi & Phủ định',
    formula: 'Giữ nguyên câu trả lời, thay đúng chỗ cần hỏi bằng từ nghi vấn',
    summary: 'Siêu giống tiếng Việt — chỉ cần thay từ để hỏi vào đúng vị trí câu trả lời!',
    explanation: 'Ví dụ câu trả lời là "我去北京" (Tôi đi Bắc Kinh). Muốn hỏi đi đâu? Thay "北京" bằng "哪儿" → "你去哪儿？". Quá dễ nhớ!',
    easySteps: [
      '什么 (gì): 你吃什么？ (Bạn ăn gì?)',
      '谁 (ai): 他是谁？ (Anh ấy là ai?)',
      '哪儿 (ở đâu): 你去哪儿？ (Bạn đi đâu?)',
      '怎么 + V (làm thế nào): 这个字怎么写？ (Chữ này viết thế nào?)',
      '怎么样 (ra sao - cuối câu): 天气怎么样？ (Thời tiết thế nào?)'
    ],
    rightWrong: {
      wrong: '什么你喜欢吃？ (Đảo giống tiếng Anh)',
      right: '你喜欢吃什么？ (Giữ nguyên vị trí giống tiếng Việt!)',
      note: 'Từ để hỏi nằm ở đâu thì câu trả lời nằm đúng ở chỗ đó.'
    },
    examples: [
      { hanzi: '你去哪儿？ → 我去商店。', pinyin: 'Nǐ qù nǎr? → Wǒ qù shāngdiàn.', vi: 'Bạn đi đâu? → Tôi đi cửa hàng.' },
      { hanzi: '这个字怎么读？', pinyin: 'Zhège zì zěnme dú?', vi: 'Chữ này đọc thế nào?' },
      { hanzi: '今天天气怎么样？', pinyin: 'Jīntiān tiānqì zěnmeyàng?', vi: 'Thời tiết hôm nay thế nào?' }
    ],
    commonMistake: 'Nhớ phân biệt: 怎么 đứng TRƯỚC động từ (怎么去 đi bằng cách nào), 怎么样 đứng CUỐI câu (怎么样 thế nào).',
    exercise: {
      type: 'scramble',
      prompt: 'Đặt câu hỏi: "Chữ Hán này viết như thế nào?"',
      tokens: ['怎么', '汉字', '写', '这个'],
      answer: '这个汉字怎么写',
      explanation: 'Chủ ngữ (这个汉字) + 怎么 + Động từ (写).'
    }
  },
  {
    id: 'gr-08',
    title: 'Phân biệt phủ định 不 (bù) và 没 (méi) — 1 lần nhớ mãi',
    track: 'Câu hỏi & Phủ định',
    formula: '不 + V (hiện tại/tương lai/thói quen)  |  没 + V (quá khứ/chưa làm)',
    summary: 'Chỉ cần nhớ 2 nhóm là 100% không bao giờ chọn nhầm 不 và 没.',
    explanation: '• Dùng 不 khi: phủ định 是 (不是), phủ định tính từ (不冷, 不热), phủ định thói quen hoặc ý muốn ở hiện tại/tương lai (我不喝茶, 明天我不去).\n• Dùng 没 khi: phủ định 有 (没有), hoặc phủ định việc ĐÃ XẢY RA TRONG QUÁ KHỨ (昨天我没去).',
    easySteps: [
      'Thấy 是 hoặc Tính từ (大, 小, 冷, 热, 好) → chọn ngay 不!',
      'Thấy 有 → chọn ngay 没 (没有)!',
      'Thấy 昨天 (hôm qua) / việc đã qua → chọn 没 và BỎ 了!'
    ],
    rightWrong: {
      wrong: '昨天我不去学校。 / 昨天我没去了学校。',
      right: '昨天我没去学校。(Quá khứ dùng 没 và BỎ 了!)',
      note: 'Quá khứ phủ định: 没 + Động từ (không được có 了).'
    },
    examples: [
      { hanzi: '我不喝茶。(thói quen/không muốn)', pinyin: 'Wǒ bù hē chá.', vi: 'Tôi không uống trà.' },
      { hanzi: '今天上午我没喝茶。(quá khứ)', pinyin: 'Jīntiān shàngwǔ wǒ méi hē chá.', vi: 'Sáng nay tôi chưa/không uống trà.' },
      { hanzi: '昨天没下雨。', pinyin: 'Zuótiān méi xiàyǔ.', vi: 'Hôm qua trời không mưa.' }
    ],
    commonMistake: 'Khi đã dùng 没 để phủ định quá khứ, PHẢI BỎ 了! Sai: 昨天我没去了.',
    exercise: {
      type: 'choice',
      prompt: 'Điền từ đúng: "昨天我___看电影。" (Hôm qua tôi không xem phim)',
      options: ['不', '没', '没了'],
      answer: '没',
      explanation: 'Hành động trong quá khứ (昨天) phủ định bằng 没 và không kèm 了.'
    }
  },

  // === TRACK 3: THỜI GIAN & TRỢ TỪ ===
  {
    id: 'gr-09',
    title: 'Cách nói Năm, Tháng, Ngày, Thứ & Giờ (Từ LỚN → NHỎ)',
    track: 'Thời gian & Trợ từ',
    formula: 'Năm (年) → Tháng (月) → Ngày (号) → Thứ (星期) → Buổi → Giờ (点) → Phút (分)',
    summary: 'Quy tắc vàng: Đơn vị to nhất nói trước, nhỏ nhất nói sau — ngược tiếng Việt!',
    explanation: 'Tiếng Việt: "8 giờ sáng thứ Tư ngày 5 tháng 10". Tiếng Trung đảo ngược từ to xuống nhỏ: "10月5号，星期三，上午8点".',
    easySteps: [
      'Tháng 1–12: Số + 月 (一月...十二月).',
      'Ngày 1–31: Số + 号 (khẩu ngữ) hoặc 日 (văn viết).',
      'Thứ trong tuần: Lấy Thứ tiếng Việt TRỪ 1 → Thứ Hai = 星期一, Thứ Bảy = 星期六, Chủ Nhật = 星期天.',
      'Giờ: Số + 点 (2 giờ phải nói 两点!).'
    ],
    rightWrong: {
      wrong: '星期二 = Thứ Hai / 现在二点十分',
      right: '星期一 = Thứ Hai / 现在两点十分',
      note: 'Hai bẫy phổ biến nhất: Thứ Hai là 星期一 và 2 giờ là 两点!'
    },
    examples: [
      { hanzi: '今天是十二月二十六号，星期六。', pinyin: 'Jīntiān shì shí’èr yuè èrshíliù hào, xīngqīliù.', vi: 'Hôm nay là thứ Bảy, ngày 26 tháng 12.' },
      { hanzi: '现在两点十分。', pinyin: 'Xiànzài liǎng diǎn shí fēn.', vi: 'Bây giờ là 2 giờ 10 phút.' },
      { hanzi: '上午九点我有汉语课。', pinyin: 'Shàngwǔ jiǔ diǎn wǒ yǒu Hànyǔ kè.', vi: '9 giờ sáng tôi có tiết tiếng Trung.' }
    ],
    commonMistake: 'Đừng nhầm khoảng thời gian với mốc giờ: "10 phút" là 十分钟, còn "8 giờ 10" là 八点十分.',
    exercise: {
      type: 'choice',
      prompt: 'Chuyển sang tiếng Trung: "Thứ Tư, 2 giờ chiều"',
      options: ['星期四，下午二点', '星期三，下午两点', '下午两点，星期三'],
      answer: '星期三，下午两点',
      explanation: 'Thứ Tư = 星期三; 2 giờ = 两点; đơn vị lớn (Thứ) đứng trước nhỏ (Giờ).'
    }
  },
  {
    id: 'gr-10',
    title: 'Trợ từ 了 (le) — "Đã xong" & "Thay đổi trạng thái mới"',
    track: 'Thời gian & Trợ từ',
    formula: 'V + 了 + [Số lượng + O] (đã làm)  |  Câu + 了 (rồi!)',
    summary: 'Hiểu đúng 2 vị trí của 了 là nắm gọn 90% cách dùng ở HSK 1.',
    explanation: '• Vị trí 1 (ngay sau Động từ): báo hành động đã hoàn thành, thường có số lượng đi kèm (我买了三个苹果 - Tôi đã mua 3 quả táo).\n• Vị trí 2 (ở cuối câu): báo một tình huống MỚI vừa xảy ra ("...rồi!") như 下雨了 (Trời mưa rồi!), 太晚了 (Muộn quá rồi!).',
    easySteps: [
      'Muốn nói "Trời mưa rồi / Nóng lên rồi / 20 tuổi rồi": thêm 了 ở CUỐI câu.',
      'Muốn nói "Tôi đã mua 2 quyển sách": đặt 了 ngay SAU động từ 买 (我买了两本书).',
      'Khi phủ định quá khứ (没): PHẢI BỎ 了!'
    ],
    rightWrong: {
      wrong: '我每天去了学校。(Thói quen lặp lại không dùng 了)',
      right: '我每天去学校。 | 昨天我去学校了。',
      note: 'Không dùng 了 cho thói quen hàng ngày (每天) hoặc câu phủ định 没!'
    },
    examples: [
      { hanzi: '我喝了一杯茶。', pinyin: 'Wǒ hē le yì bēi chá.', vi: 'Tôi đã uống một ly trà.' },
      { hanzi: '下雨了，我们回家吧。', pinyin: 'Xiàyǔ le, wǒmen huí jiā ba.', vi: 'Trời mưa rồi, mình về nhà thôi.' },
      { hanzi: '她今年二十岁了。', pinyin: 'Tā jīnnián èrshí suì le.', vi: 'Cô ấy năm nay 20 tuổi rồi.' }
    ],
    commonMistake: 'Hay gắn nhầm 了 vào câu thói quen (每天) hoặc giữ lại 了 khi phủ định với 没.',
    exercise: {
      type: 'scramble',
      prompt: 'Sắp xếp: "Hôm qua tôi đã mua hai quyển sách."',
      tokens: ['两本书', '昨天', '了', '买', '我'],
      answer: '昨天我买了两本书',
      explanation: 'Thời gian (昨天) + Chủ ngữ (我) + Động từ (买) + 了 + Tân ngữ (两本书).'
    }
  },
  {
    id: 'gr-11',
    title: 'Diễn tả "Đang làm gì" với 在 (zài) ... 呢 (ne)',
    track: 'Thời gian & Trợ từ',
    formula: 'Chủ ngữ + 在 + Động từ + Tân ngữ (+ 呢)',
    summary: 'Chỉ cần đặt 在 ngay trước động từ để nói hành động đang diễn ra lúc này.',
    explanation: 'Rất giống chữ "ĐANG" của tiếng Việt! Có thể thêm 呢 ở cuối câu cho giọng điệu tự nhiên, mềm mại hơn.',
    easySteps: [
      'Khẳng định: 我在看书呢 (Tôi đang đọc sách đây).',
      'Câu hỏi: 你在做什么呢？ (Bạn đang làm gì thế?).',
      'Phủ định: 我没在看电视 (Tôi không đang xem tivi).'
    ],
    rightWrong: {
      wrong: '我睡觉在。 / 他不正在看书。',
      right: '我在睡觉。 / 他没在看书。',
      note: '在 đứng TRƯỚC động từ; phủ định "không đang làm" dùng 没在!'
    },
    examples: [
      { hanzi: '我在看书呢。', pinyin: 'Wǒ zài kànshū ne.', vi: 'Tôi đang đọc sách đây.' },
      { hanzi: '妈妈在做饭。', pinyin: 'Māma zài zuòfàn.', vi: 'Mẹ đang nấu cơm.' },
      { hanzi: '他在打电话呢。', pinyin: 'Tā zài dǎ diànhuà ne.', vi: 'Anh ấy đang gọi điện thoại.' }
    ],
    commonMistake: 'Phủ định hành động đang diễn ra dùng 没在 (chứ không dùng 不在).',
    exercise: {
      type: 'choice',
      prompt: 'Dịch câu "Anh ấy đang gọi điện thoại":',
      options: ['他打电话在。', '他在打电话。', '他正打电话在。'],
      answer: '他在打电话。',
      explanation: '在 đứng ngay trước động từ 打电话.'
    }
  },
  {
    id: 'gr-12',
    title: 'Khung nhấn mạnh 是……的 (shì... de) cho việc ĐÃ xảy ra',
    track: 'Thời gian & Trợ từ',
    formula: 'S + 是 + [Thời gian / Nơi chốn / Phương tiện] + V + 的',
    summary: 'Nhấn mạnh "Đi BẰNG GÌ? Đến KHI NÀO? Quen Ở ĐÂU?" của một chuyện đã rồi.',
    explanation: 'Khi ai đó đã có mặt ở Bắc Kinh rồi, bạn không hỏi họ có đi không nữa, mà muốn nhấn mạnh cách họ đến: kẹp chi tiết cần nhấn mạnh (坐飞机, 昨天, 在学校) vào giữa 是 và 的.',
    easySteps: [
      'Bước 1: Xác định chuyện ĐÃ XẢY RA (tôi đã đến Bắc Kinh).',
      'Bước 2: Chọn chi tiết muốn nhấn mạnh (bằng máy bay: 坐飞机).',
      'Bước 3: Cho vào khung: 我 + 是 + 坐飞机 + 来 + 的!'
    ],
    rightWrong: {
      wrong: '我明天是坐飞机去的。(Chưa xảy ra mà dùng 是...的)',
      right: '我是昨天坐飞机来的。(Đã xảy ra rồi mới dùng 是...的)',
      note: 'Khung 是...的 chỉ dùng cho sự việc ĐÃ XẢY RA!'
    },
    examples: [
      { hanzi: '我是坐飞机来的。', pinyin: 'Wǒ shì zuò fēijī lái de.', vi: 'Tôi đến đây BẰNG MÁY BAY đấy.' },
      { hanzi: '你是怎么来北京的？', pinyin: 'Nǐ shì zěnme lái Běijīng de?', vi: 'Bạn đến Bắc Kinh bằng cách nào thế?' },
      { hanzi: '我们是在学校认识的。', pinyin: 'Wǒmen shì zài xuéxiào rènshi de.', vi: 'Chúng tôi quen nhau Ở TRƯỜNG HỌC.' }
    ],
    commonMistake: 'Chỉ dùng 是……的 cho chuyện đã xảy ra rồi; chuyện tương lai dùng 会 hoặc 要.',
    exercise: {
      type: 'scramble',
      prompt: 'Sắp xếp: "Tôi đến đây bằng taxi."',
      tokens: ['的', '坐出租车', '是', '来', '我'],
      answer: '我是坐出租车来的',
      explanation: 'Kẹp phương tiện "坐出租车" + động từ "来" vào khung 是……的.'
    }
  },

  // === TRACK 4: TRỢ ĐỘNG TỪ & ĐỊNH NGỮ ===
  {
    id: 'gr-13',
    title: 'Chữ 的 (de) — Sở hữu & Mô tả (Nhớ quy tắc ĐẢO NGƯỢC)',
    track: 'Trợ động từ & Định ngữ',
    formula: '[Người sở hữu / Phần mô tả] + 的 + Danh từ chính',
    summary: 'Tiếng Việt nói "Sách của tôi", tiếng Trung đảo ngược: "Tôi 的 sách" (我的书)!',
    explanation: 'Mọi thành phần miêu tả (của ai, màu gì, ai mua, ai nấu) đều đẩy lên đứng TRƯỚC 的, còn nhân vật chính (Danh từ) luôn chốt ở CUỐI CÙNG!',
    easySteps: [
      'Sở hữu: 我的书 (sách của tôi), 老师的电脑 (máy tính của thầy).',
      'Mô tả dài: 妈妈做的菜 (món ăn mà mẹ nấu → mẹ nấu 的 món ăn).',
      'Mẹo tự nhiên: Với người thân ruột thịt hay bỏ 的 → 我爸爸, 我妈妈, 我家, 我朋友.'
    ],
    rightWrong: {
      wrong: '书的我 / 苹果妈妈买的',
      right: '我的书 / 妈妈买的苹果',
      note: 'Thấy chữ 的 là lập tức đẩy DANH TỪ CHÍNH ra sau cùng!'
    },
    examples: [
      { hanzi: '这是老师的电脑。', pinyin: 'Zhè shì lǎoshī de diànnǎo.', vi: 'Đây là máy tính của thầy giáo.' },
      { hanzi: '我喜欢妈妈做的菜。', pinyin: 'Wǒ xǐhuan māma zuò de cài.', vi: 'Tôi thích món ăn mà mẹ nấu.' },
      { hanzi: '我爸爸是医生。', pinyin: 'Wǒ bàba shì yīshēng.', vi: 'Bố tôi là bác sĩ (lược 的 với người thân).' }
    ],
    commonMistake: 'Dịch xuôi theo tiếng Việt làm đảo lộn danh từ chính lên trước 的.',
    exercise: {
      type: 'scramble',
      prompt: 'Sắp xếp: "Quần áo mà mẹ mua"',
      tokens: ['衣服', '买', '妈妈', '的'],
      answer: '妈妈买的衣服',
      explanation: 'Định ngữ "妈妈买" đứng trước 的, danh từ chính "衣服" đứng cuối cùng.'
    }
  },
  {
    id: 'gr-14',
    title: 'Bộ 3 Trợ động từ HSK 1: 想 (muốn), 会 (biết/sẽ), 能 (có thể)',
    track: 'Trợ động từ & Định ngữ',
    formula: 'S + 想 / 会 / 能 + Động từ + Tân ngữ',
    summary: 'Chỉ cần đặt ngay trước động từ chính — phân biệt cực dễ trong 3 dòng!',
    explanation: '• 想 (xiǎng): muốn làm gì trong đầu (我想喝茶 - Tôi muốn uống trà).\n• 会 (huì): biết kỹ năng đã học (我会说汉语 - Tôi biết nói tiếng Trung), hoặc dự đoán "sẽ" (明天会下雨).\n• 能 (néng): có thể làm được (điều kiện cho phép / xin phép: 我能坐这儿吗？).',
    easySteps: [
      'Mong muốn → 想 (phủ định: 不想).',
      'Kỹ năng học được (ngoại ngữ, lái xe, nấu ăn) → 会 (phủ định: 不会).',
      'Xin phép / Khả năng thực tế → 能 (phủ định: 不能).'
    ],
    rightWrong: {
      wrong: '我认识说汉语。(Dùng 认识 cho kỹ năng)',
      right: '我会说汉语。(Kỹ năng học được dùng 会!)',
      note: '认识 chỉ là quen mặt người/mặt chữ; biết làm kỹ năng luôn dùng 会.'
    },
    examples: [
      { hanzi: '我想买一本书。', pinyin: 'Wǒ xiǎng mǎi yì běn shū.', vi: 'Tôi muốn mua một quyển sách.' },
      { hanzi: '我会写汉字。', pinyin: 'Wǒ huì xiě Hànzì.', vi: 'Tôi biết viết chữ Hán.' },
      { hanzi: '我能坐这里吗？', pinyin: 'Wǒ néng zuò zhèlǐ ma?', vi: 'Tôi có thể ngồi ở đây không?' }
    ],
    commonMistake: 'Nhầm 会 với 能: "Biết lái xe" là 会开车; "Uống rượu rồi không lái được" là 不能开车.',
    exercise: {
      type: 'choice',
      prompt: 'Chọn từ đúng cho câu "Bạn có biết nói tiếng Trung không?":',
      options: ['你会说汉语吗？', '你想说汉语吗？', '你认识说汉语吗？'],
      answer: '你会说汉语吗？',
      explanation: 'Nói ngoại ngữ là kỹ năng học được nên dùng 会.'
    }
  },
  {
    id: 'gr-15',
    title: 'Cấu trúc cảm thán 太……了 (tài... le) — "Quá... đi mất!"',
    track: 'Trợ động từ & Định ngữ',
    formula: 'Khẳng định: 太 + Tính từ + 了！  |  Phủ định: 不太 + Tính từ (BỎ 了)',
    summary: 'Mẫu câu khen/chê cảm xúc cực dễ dùng trong giao tiếp mỗi ngày.',
    explanation: 'Khi muốn trầm trồ "Tuyệt quá!" (太好了!), "Nóng quá!" (太热了!), "Đẹp quá!" (太漂亮了!), chỉ cần kẹp tính từ vào khung 太...了. Nhưng lưu ý khi nói "không... lắm" (不太贵, 不太冷) thì PHẢI BỎ 了!',
    easySteps: [
      'Khen / Cảm thán mạnh: 太 + 好 / 漂亮 / 冷 / 热 + 了！',
      'Chê nhẹ ("không ... lắm"): 不太 + 好 / 贵 / 冷 (tuyệt đối không có 了).'
    ],
    rightWrong: {
      wrong: '今天不太冷了。(Phủ định 不太 mà vẫn giữ 了)',
      right: '今天太冷了！ | 今天不太冷。',
      note: 'Khẳng định có 了; Phủ định 不太 thì BỎ 了!'
    },
    examples: [
      { hanzi: '太好了！', pinyin: 'Tài hǎo le!', vi: 'Tuyệt vời quá!' },
      { hanzi: '今天太热了！', pinyin: 'Jīntiān tài rè le!', vi: 'Hôm nay nóng quá đi mất!' },
      { hanzi: '这件衣服不太贵。', pinyin: 'Zhè jiàn yīfu bú tài guì.', vi: 'Chiếc áo này không đắt lắm.' }
    ],
    commonMistake: 'Giữ chữ 了 trong câu phủ định 不太 (SAI!).',
    exercise: {
      type: 'choice',
      prompt: 'Nói "Tiếng Trung không khó lắm" thế nào cho chuẩn?',
      options: ['汉语不太难了。', '汉语不太难。', '汉语太不难了。'],
      answer: '汉语不太难。',
      explanation: 'Phủ định là 不太 + Tính từ, không có 了.'
    }
  },

  // === TRACK 5: SỐ LƯỢNG & DỄ NHẦM ===
  {
    id: 'gr-16',
    title: 'Luật Số từ + Lượng từ + Danh từ (Không bao giờ thiếu Lượng từ!)',
    track: 'Số lượng & Dễ nhầm',
    formula: '[Số từ / 这 / 那 / 几] + Lượng từ + Danh từ',
    summary: 'Muốn đếm đồ vật trong tiếng Trung, luôn kẹp 1 Lượng từ ở giữa số và danh từ.',
    explanation: 'Không được nói "三书" (3 sách) hay "这人" (người này), mà bắt buộc có lượng từ ở giữa: 三本书 (3 quyển sách), 这个人 (người này). Nếu bí quá chưa nhớ lượng từ riêng, cứ dùng "lượng từ vạn năng" 个 (gè)!',
    easySteps: [
      '4 lượng từ HSK 1 cốt lõi: 个 (cái/người), 本 (quyển sách), 块 (tệ), 岁 (tuổi - không cần lượng từ phụ).',
      'Lượng từ mở rộng siêu cần: 杯 (ly nước), 碗 (bát cơm), 件 (chiếc áo), 只 (con mèo/chó).',
      'Ngoại lệ KHÔNG cần lượng từ: 天 (ngày), 年 (năm) → 三天 (3 ngày), 两年 (2 năm).'
    ],
    rightWrong: {
      wrong: '二个苹果 / 三书 / 这猫',
      right: '两个苹果 / 三本书 / 这只猫',
      note: '2 trước lượng từ dùng 两; giữa Số/这/那 và Danh từ phải có Lượng từ!'
    },
    examples: [
      { hanzi: '三个苹果 / 两本书 / 一杯茶', pinyin: 'Sān ge píngguǒ / Liǎng běn shū / Yì bēi chá', vi: '3 quả táo / 2 quyển sách / 1 ly trà' },
      { hanzi: '这位老师 / 那只小猫', pinyin: 'Zhè wèi lǎoshī / Nà zhī xiǎo māo', vi: 'Vị giáo viên này / Chú mèo kia' },
      { hanzi: '你有几个中国朋友？', pinyin: 'Nǐ yǒu jǐ ge Zhōngguó péngyou?', vi: 'Bạn có mấy người bạn Trung Quốc?' }
    ],
    commonMistake: 'Nói "二个" thay vì "两个", hoặc bỏ quên lượng từ sau 这 / 那 / 几.',
    exercise: {
      type: 'choice',
      prompt: 'Chọn cụm từ đúng chuẩn:',
      options: ['二个朋友', '两个朋友', '两朋友'],
      answer: '两个朋友',
      explanation: 'Trước lượng từ 个 phải dùng 两 (không dùng 二), và bắt buộc có lượng từ.'
    }
  },
  {
    id: 'gr-20',
    title: 'Cách hỏi giá tiền & mua bán (多少钱 / 几块钱)',
    track: 'Số lượng & Dễ nhầm',
    formula: '[Đồ vật] + 多少钱？  |  [Số tiền] + 块 (+ 钱)',
    summary: 'Mẫu câu hỏi giá cực gọn dùng ngay khi đi chợ, siêu thị, quán ăn.',
    explanation: 'Trong HSK 1, hỏi giá chỉ cần lắp "多少钱？" (bao nhiêu tiền?) vào ngay sau tên món đồ! Khi trả lời dùng đơn vị khẩu ngữ 块 (kuài - tệ), chữ 钱 ở cuối có thể bỏ gọn.',
    easySteps: [
      'Hỏi giá 1 món: 这个苹果多少钱？ (Quả táo này bao nhiêu tiền?)',
      'Hỏi tổng hóa đơn: 一共多少钱？ (Tổng cộng bao nhiêu tiền?)',
      'Trả lời: 五块钱 (5 tệ) hoặc 五十块 (50 tệ).'
    ],
    rightWrong: {
      wrong: '多少钱这个杯子？ (Đảo giống "How much is...")',
      right: '这个杯子多少钱？ (Đồ vật đứng TRƯỚC 多少钱!)',
      note: 'Giống hệt tiếng Việt: "Cái cốc này + bao nhiêu tiền?"!'
    },
    examples: [
      { hanzi: '这个杯子多少钱？', pinyin: 'Zhège bēizi duōshao qián?', vi: 'Cái cốc này bao nhiêu tiền?' },
      { hanzi: '那件衣服八十块钱。', pinyin: 'Nà jiàn yīfu bāshí kuài qián.', vi: 'Chiếc áo kia 80 tệ.' },
      { hanzi: '一共十五块。', pinyin: 'Yígòng shíwǔ kuài.', vi: 'Tổng cộng 15 tệ.' }
    ],
    commonMistake: 'Sau 多少 KHÔNG bắt buộc lượng từ, nhưng sau 几 thì cần (几块钱).',
    exercise: {
      type: 'scramble',
      prompt: 'Sắp xếp câu hỏi giá: "Quyển sách này bao nhiêu tiền?"',
      tokens: ['多少钱', '书', '这本'],
      answer: '这本书多少钱',
      explanation: 'Đồ vật (这本书) + 多少钱.'
    }
  },
  {
    id: 'gr-17',
    title: 'Cặp bài trùng 和 (và) + 都 (đều) — Cẩn thận vị trí!',
    track: 'Số lượng & Dễ nhầm',
    formula: 'A 和 B + 都 + Động từ / Tính từ',
    summary: '和 nối 2 danh từ với nhau; 都 ("đều") luôn đứng TRƯỚC động từ để gom cả nhóm.',
    explanation: '• 和 chỉ nối Danh từ/Đại từ (我和他, 茶和咖啡), KHÔNG dùng để nối 2 câu dài.\n• 都 luôn đứng SAU chủ ngữ số nhiều và TRƯỚC động từ/tính từ (我们都是学生).',
    easySteps: [
      'Nối chủ ngữ: 我和他 (Tôi và anh ấy).',
      'Đặt 都 trước hành động: 我和他 + 都 + 喜欢喝茶.',
      'Mẹo nâng cao cực hay: 都不 (tất cả đều KHÔNG) ≠ 不都 (KHÔNG PHẢI tất cả đều).'
    ],
    rightWrong: {
      wrong: '都我们是学生。(Đặt 都 lên đầu câu) / 我去学校和我吃饭。(Dùng 和 nối 2 câu)',
      right: '我们都是学生。(都 đứng sau chủ ngữ!)',
      note: '都 không bao giờ đứng đầu câu!'
    },
    examples: [
      { hanzi: '我和妈妈都喜欢吃水果。', pinyin: 'Wǒ hé māma dōu xǐhuan chī shuǐguǒ.', vi: 'Tôi và mẹ đều thích ăn trái cây.' },
      { hanzi: '他们都不是医生。', pinyin: 'Tāmen dōu búshì yīshēng.', vi: 'Họ đều không phải bác sĩ.' },
      { hanzi: '我们都去北京。', pinyin: 'Wǒmen dōu qù Běijīng.', vi: 'Chúng tôi đều đi Bắc Kinh.' }
    ],
    commonMistake: 'Đặt 都 lên trước chủ ngữ (SAI: 都我们喜欢).',
    exercise: {
      type: 'scramble',
      prompt: 'Sắp xếp: "Chúng tôi đều thích uống trà."',
      tokens: ['喝茶', '都', '我们', '喜欢'],
      answer: '我们都喜欢喝茶',
      explanation: 'Chủ ngữ số nhiều (我们) + 都 + Động từ (喜欢喝茶).'
    }
  }
];
