export type ClipGenre =
  | 'Phim Tình cảm & Điện ảnh'
  | 'Kiếm hiệp & Hành động'
  | 'Ẩm thực & Chợ Đêm'
  | 'Hài kịch Tình huống'
  | 'Phỏng vấn Đường phố'
  | 'Kịch & Vlog Đời thường'
  | 'Thời sự & Lãnh đạo'
  | 'Doanh nhân';

export interface RealCutClip {
  id: string;
  videoSrc: string;
  durationLabel: string;
  category: ClipGenre;
  sourceName: string;
  title: string;
  context: string;
  accentNote: string;
  transcript: {
    speaker: string;
    hanzi: string;
    pinyin: string;
    vi: string;
  }[];
  keyWords: { hanzi: string; pinyin: string; meaning: string }[];
  // Step 1: Comprehension
  quiz: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  // Step 2: Vocabulary
  vocabQuiz: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  // Step 3: Grammar in the wild
  grammarQuiz: {
    point: string;
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  // Step 4: Full-sentence dictation / fill-in-the-blank
  fillSentence: {
    before: string;
    after: string;
    pinyinHint: string;
    viMeaning: string;
    options: string[];
    answer: string;
  };
  // Step 5: Scramble + Mic Speaking
  scrambleChallenge: {
    prompt: string;
    tokens: string[];
    answer: string;
    pinyin: string;
  };
}

// Clips 1 - 8 (Street Interviews + Vlogs + Daily Drama)
export const REAL_CLIPS_PART1: RealCutClip[] = [
  {
    id: 'clip-1',
    videoSrc: '/clips/clip1_street_intro.mp4',
    durationLabel: '09 giây',
    category: 'Phỏng vấn Đường phố',
    sourceName: 'Streettalk China',
    title: 'Hỏi họ tên & tuổi chàng trai ngoài phố',
    context: 'Phóng viên gặp trực tiếp một chàng trai ngoài phố ở Trung Quốc — tốc độ nói tự nhiên 100% ngoài đời!',
    accentNote: 'Giọng Nam Đại Lục thật, nói số tuổi 二十三岁 rất nhanh và gọn.',
    transcript: [
      { speaker: 'Phóng viên', hanzi: '你好！你贵姓？', pinyin: 'Nǐ hǎo! Nǐ guìxìng?', vi: 'Chào bạn! Bạn họ gì vậy?' },
      { speaker: 'Anh Dương', hanzi: '你好你好！我姓杨，我叫杨博宇。', pinyin: 'Nǐ hǎo nǐ hǎo! Wǒ xìng Yáng, wǒ jiào Yáng Bóyǔ.', vi: 'Chào bạn! Tôi họ Dương, tên Dương Bác Vũ.' },
      { speaker: 'Phóng viên', hanzi: '杨先生你好，你今年多大？', pinyin: 'Yáng xiānsheng nǐ hǎo, nǐ jīnnián duō dà?', vi: 'Chào anh Dương, năm nay anh bao nhiêu tuổi?' },
      { speaker: 'Anh Dương', hanzi: '二十三岁。', pinyin: 'Èrshísān suì.', vi: '23 tuổi.' },
    ],
    keyWords: [
      { hanzi: '贵姓', pinyin: 'guìxìng', meaning: 'quý danh / hỏi họ lịch sự' },
      { hanzi: '杨先生', pinyin: 'Yáng xiānsheng', meaning: 'anh/ông Dương' },
      { hanzi: '多大', pinyin: 'duō dà', meaning: 'bao nhiêu tuổi (người lớn)' },
    ],
    quiz: {
      prompt: 'Chàng trai ngoài phố họ gì và năm nay bao nhiêu tuổi?',
      options: [
        '我姓王，二十五岁 — Họ Vương, 25 tuổi',
        '我姓杨，二十三岁 — Họ Dương, 23 tuổi',
        '我姓李，三十二岁 — Họ Lý, 32 tuổi',
        '我姓张，二十岁 — Họ Trương, 20 tuổi',
      ],
      correctIndex: 1,
      explanation: 'Anh ấy nói rõ: "我姓杨，我叫杨博宇" (Họ Dương) và "二十三岁" (23 tuổi)!',
    },
    vocabQuiz: {
      prompt: 'Cụm từ "贵姓 (guìxìng)" dùng để hỏi điều gì?',
      options: ['Hỏi nghề nghiệp', 'Hỏi họ một cách lịch sự', 'Hỏi quê quán', 'Hỏi ăn cơm chưa'],
      correctIndex: 1,
      explanation: '贵姓 (Quý tính) là cách hỏi họ lịch sự nhất khi gặp người lạ.',
    },
    grammarQuiz: {
      point: 'Họ đặt TRƯỚC chức danh & Cách nói tuổi',
      prompt: 'Vì sao phóng viên gọi là "杨先生" chứ không gọi "先生杨"?',
      options: [
        'Vì tiếng Trung luôn đặt Họ TRƯỚC chức danh (杨先生, 王老师)',
        'Vì chức danh luôn đứng trước họ',
        'Vì anh ấy còn trẻ dưới 25 tuổi',
      ],
      correctIndex: 0,
      explanation: 'Quy tắc chuẩn HSK 1: Họ + Chức danh → 杨先生 (ông Dương), 王老师 (thầy Vương)!',
    },
    fillSentence: {
      before: '杨先生你好，你今年',
      after: '？',
      pinyinHint: 'Yáng xiānsheng nǐ hǎo, nǐ jīnnián ____?',
      viMeaning: 'Chào anh Dương, năm nay anh bao nhiêu tuổi?',
      options: ['多大', '多少', '什么', '哪儿'],
      answer: '多大',
    },
    scrambleChallenge: {
      prompt: 'Ghép hoặc bấm Micro đọc lại câu hỏi tuổi:',
      tokens: ['多大', '今年', '你', '？'],
      answer: '你今年多大？',
      pinyin: 'Nǐ jīnnián duō dà?',
    },
  },
  {
    id: 'clip-2',
    videoSrc: '/clips/clip2_street_work.mp4',
    durationLabel: '13 giây',
    category: 'Phỏng vấn Đường phố',
    sourceName: 'Streettalk China',
    title: 'Hỏi giờ thức dậy, đi làm & tan làm thực tế',
    context: 'Phỏng vấn lịch sinh hoạt hằng ngày của thanh niên đi làm ở Trung Quốc.',
    accentNote: 'Chú ý cách người bản xứ ước lượng thời gian: 大概 (khoảng), 九点多 (hơn 9 giờ)!',
    transcript: [
      { speaker: 'Phóng viên', hanzi: '那你每天什么时候要起床上班？', pinyin: 'Nà nǐ měitiān shénme shíhou yào qǐchuáng shàngbān?', vi: 'Vậy mỗi ngày khi nào anh phải thức dậy đi làm?' },
      { speaker: 'Anh Dương', hanzi: '大概十点就要出门，九点多会起床。', pinyin: 'Dàgài shí diǎn jiù yào chūmén, jiǔ diǎn duō huì qǐchuáng.', vi: 'Khoảng 10 giờ ra khỏi nhà, hơn 9 giờ sẽ thức dậy.' },
      { speaker: 'Phóng viên', hanzi: '那下班是什么时候？', pinyin: 'Nà xiàbān shì shénme shíhou?', vi: 'Vậy tan làm là lúc nào?' },
      { speaker: 'Anh Dương', hanzi: '下班是六点。', pinyin: 'Xiàbān shì liù diǎn.', vi: 'Tan làm lúc 6 giờ.' },
    ],
    keyWords: [
      { hanzi: '起床', pinyin: 'qǐchuáng', meaning: 'thức dậy' },
      { hanzi: '上班 / 下班', pinyin: 'shàngbān / xiàbān', meaning: 'đi làm / tan làm' },
      { hanzi: '大概', pinyin: 'dàgài', meaning: 'khoảng chừng' },
    ],
    quiz: {
      prompt: 'Anh ấy nói tan làm (下班) lúc mấy giờ?',
      options: [
        '下班是五点 — Tan làm lúc 5 giờ chiều',
        '下班是六点 — Tan làm lúc 6 giờ chiều',
        '下班是九点 — Tan làm lúc 9 giờ tối',
        '下班是十点 — Tan làm lúc 10 giờ sáng',
      ],
      correctIndex: 1,
      explanation: 'Anh ấy trả lời gọn: "下班是六点。" (Tan làm lúc 6 giờ).',
    },
    vocabQuiz: {
      prompt: 'Từ "起床 (qǐchuáng)" có nghĩa là gì?',
      options: ['Đi ngủ', 'Thức dậy (rời giường)', 'Ra khỏi nhà', 'Ăn sáng'],
      correctIndex: 1,
      explanation: '起 (dậy) + 床 (giường) = 起床 (thức dậy)!',
    },
    grammarQuiz: {
      point: 'Vị trí cụm hỏi thời gian 什么时候',
      prompt: 'Trong câu "你每天什么时候上班？", cụm "什么时候" đứng ở đâu?',
      options: ['Đứng cuối câu sau động từ', 'Đứng TRƯỚC động từ (上班)', 'Đứng trước chủ ngữ 你'],
      correctIndex: 1,
      explanation: 'Thời gian / 什么时候 luôn đứng TRƯỚC động từ trong tiếng Trung!',
    },
    fillSentence: {
      before: '那你每天',
      after: '要起床上班？',
      pinyinHint: 'Nà nǐ měitiān ____ yào qǐchuáng shàngbān?',
      viMeaning: 'Vậy mỗi ngày khi nào anh phải thức dậy đi làm?',
      options: ['什么时候', '多少钱', '哪儿', '怎么样'],
      answer: '什么时候',
    },
    scrambleChallenge: {
      prompt: 'Ghép hoặc đọc lại câu hỏi giờ đi làm:',
      tokens: ['上班', '你', '什么时候', '每天'],
      answer: '你每天什么时候上班',
      pinyin: 'Nǐ měitiān shénme shíhou shàngbān',
    },
  },
  {
    id: 'clip-3',
    videoSrc: '/clips/clip3_street_dog.mp4',
    durationLabel: '10 giây',
    category: 'Phỏng vấn Đường phố',
    sourceName: 'Streettalk China',
    title: 'Bạn có thích động vật nhỏ không? (狗狗)',
    context: 'Nghe cách người trẻ Trung Quốc nói chuyện thân mật về thú cưng ngoài phố.',
    accentNote: 'Ngoài đời hay nói lặp 狗狗 (cún con), 猫猫 (mèo con) nghe thân mật đáng yêu hơn!',
    transcript: [
      { speaker: 'Phóng viên', hanzi: '好，那你喜欢小动物吗？', pinyin: 'Hǎo, nà nǐ xǐhuan xiǎo dòngwù ma?', vi: 'Được, vậy anh có thích động vật nhỏ không?' },
      { speaker: 'Anh Dương', hanzi: '嗯，我特别喜欢狗狗。', pinyin: 'Ng, wǒ tèbié xǐhuan gǒugou.', vi: 'Ừm, tôi đặc biệt thích cún con.' },
      { speaker: 'Phóng viên', hanzi: '那你有养狗狗吗？', pinyin: 'Nà nǐ yǒu yǎng gǒugou ma?', vi: 'Vậy anh có nuôi cún không?' },
      { speaker: 'Anh Dương', hanzi: '之前有养过。', pinyin: 'Zhīqián yǒu yǎng guo.', vi: 'Trước đây từng có nuôi.' },
    ],
    keyWords: [
      { hanzi: '小动物', pinyin: 'xiǎo dòngwù', meaning: 'động vật nhỏ' },
      { hanzi: '特别喜欢', pinyin: 'tèbié xǐhuan', meaning: 'đặc biệt thích' },
      { hanzi: '狗狗', pinyin: 'gǒugou', meaning: 'cún con' },
    ],
    quiz: {
      prompt: 'Chàng trai đặc biệt thích con vật nào?',
      options: [
        '我喜欢小猫 — Thích con mèo',
        '我特别喜欢狗狗 — Đặc biệt thích cún con',
        '我喜欢小鱼 — Thích con cá',
        '我不喜欢动物 — Không thích động vật',
      ],
      correctIndex: 1,
      explanation: 'Anh ấy nói rõ: "我特别喜欢狗狗。"',
    },
    vocabQuiz: {
      prompt: 'Cụm "特别喜欢 (tèbié xǐhuan)" diễn tả mức độ nào?',
      options: ['Không thích lắm', 'Thích bình thường', 'Đặc biệt thích / Cực kỳ thích', 'Ghét'],
      correctIndex: 2,
      explanation: '特别 (đặc biệt) + 喜欢 (thích) = cực kỳ thích!',
    },
    grammarQuiz: {
      point: 'Câu hỏi Có/Không với 吗',
      prompt: 'Câu "那你喜欢小动物吗？" chuyển từ câu khẳng định nào?',
      options: ['你喜欢小动物 + 吗', '你什么喜欢小动物 + 吗', '你是喜欢小动物 + 吗'],
      correctIndex: 0,
      explanation: 'Chỉ cần giữ nguyên câu khẳng định 你喜欢小动物 rồi thêm 吗 vào cuối!',
    },
    fillSentence: {
      before: '嗯，我特别',
      after: '狗狗。',
      pinyinHint: 'Ng, wǒ tèbié ____ gǒugou.',
      viMeaning: 'Ừm, tôi đặc biệt thích cún con.',
      options: ['喜欢', '认识', '看见', '工作'],
      answer: '喜欢',
    },
    scrambleChallenge: {
      prompt: 'Ghép hoặc đọc lại câu "Tôi đặc biệt thích cún con":',
      tokens: ['狗狗', '喜欢', '我', '特别'],
      answer: '我特别喜欢狗狗',
      pinyin: 'Wǒ tèbié xǐhuan gǒugou',
    },
  },
  {
    id: 'clip-10',
    videoSrc: '/clips/clip10_suzhou_girl.mp4',
    durationLabel: '18 giây',
    category: 'Phỏng vấn Đường phố',
    sourceName: 'Streettalk Ep. 4 · Tô Châu',
    title: 'Nữ sinh Tô Châu 21 tuổi: Đã đi làm hay còn đi học?',
    context: 'Phỏng vấn một nữ sinh bản địa Tô Châu — luyện nghe giọng nữ miền Giang Nam dịu dàng!',
    accentNote: 'Chú ý dùng 哪里人 (miền Nam ít dùng 哪儿人) và câu hỏi lựa chọn 还是 (hay là)!',
    transcript: [
      { speaker: 'Phóng viên', hanzi: '你好，请问你贵姓？', pinyin: 'Nǐ hǎo, qǐngwèn nǐ guìxìng?', vi: 'Chào bạn, xin hỏi bạn họ gì?' },
      { speaker: 'Cô Lý', hanzi: '我姓李。我是苏州人，我今年二十一。', pinyin: 'Wǒ xìng Lǐ. Wǒ shì Sūzhōu rén, wǒ jīnnián èrshíyī.', vi: 'Tôi họ Lý. Tôi là người Tô Châu, năm nay 21 tuổi.' },
      { speaker: 'Phóng viên', hanzi: '那你是已经工作了，还是还在上学？', pinyin: 'Nà nǐ shì yǐjīng gōngzuò le, háishi hái zài shàngxué?', vi: 'Vậy bạn đã đi làm rồi hay vẫn đang đi học?' },
      { speaker: 'Cô Lý', hanzi: '还在上学，研究生。', pinyin: 'Hái zài shàngxué, yánjiūshēng.', vi: 'Vẫn đang đi học, học cao học (nghiên cứu sinh).' },
    ],
    keyWords: [
      { hanzi: '苏州人', pinyin: 'Sūzhōu rén', meaning: 'người Tô Châu' },
      { hanzi: '还是', pinyin: 'háishi', meaning: 'hay là (câu hỏi lựa chọn)' },
      { hanzi: '研究生', pinyin: 'yánjiūshēng', meaning: 'nghiên cứu sinh / cao học' },
    ],
    quiz: {
      prompt: 'Cô gái họ Lý trong clip quê ở đâu và hiện tại làm gì?',
      options: [
        '我是北京人，在工作 — Người Bắc Kinh, đã đi làm',
        '我是苏州人，二十一岁，还在上学 — Người Tô Châu, 21 tuổi, đang học cao học',
        '我是上海人，是老师 — Người Thượng Hải, làm giáo viên',
        '我是广东人，十八岁 — Người Quảng Đông, 18 tuổi',
      ],
      correctIndex: 1,
      explanation: 'Cô ấy nói rõ: "我是苏州人，我今年二十一" và "还在上学，研究生".',
    },
    vocabQuiz: {
      prompt: 'Từ "上学 (shàngxué)" trong câu "还在上学" nghĩa là gì?',
      options: ['Đi làm', 'Đi học / đang còn ngồi ghế nhà trường', 'Về nhà', 'Đi du lịch'],
      correctIndex: 1,
      explanation: '上 (lên) + 学 (học) = đi học; đối lập với 工作 (đi làm)!',
    },
    grammarQuiz: {
      point: 'Câu hỏi lựa chọn A 还是 B',
      prompt: 'Vì sao phóng viên hỏi "已经工作了，还是还在上学？" dùng 还是 chứ không dùng 或者?',
      options: [
        'Vì đây là câu HỎI lựa chọn (?) → bắt buộc dùng 还是!',
        'Vì 还是 chỉ dùng cho nghề nghiệp',
        'Vì 或者 là từ phủ định',
      ],
      correctIndex: 0,
      explanation: 'Nhớ mẹo: Câu hỏi (?) → 还是; Câu trần thuật (.) → 或者!',
    },
    fillSentence: {
      before: '那你是已经工作了，',
      after: '还在上学？',
      pinyinHint: 'Nà nǐ shì yǐjīng gōngzuò le, ____ hái zài shàngxué?',
      viMeaning: 'Vậy bạn đã đi làm rồi hay vẫn đang đi học?',
      options: ['还是', '或者', '因为', '所以'],
      answer: '还是',
    },
    scrambleChallenge: {
      prompt: 'Ghép hoặc đọc câu "Tôi là người Tô Châu":',
      tokens: ['苏州人', '我', '是'],
      answer: '我是苏州人',
      pinyin: 'Wǒ shì Sūzhōu rén',
    },
  },
  {
    id: 'clip-11',
    videoSrc: '/clips/clip11_harbin_food.mp4',
    durationLabel: '09 giây',
    category: 'Phỏng vấn Đường phố',
    sourceName: 'Streettalk Ep. 8 · Đông Bắc',
    title: 'Cô gái Đông Bắc thẳng thắn: "Không thích vì không ngon!"',
    context: 'Màn trả lời siêu thẳng thắn & hài hước của cô gái 18 tuổi đến từ Hắc Long Giang (Đông Bắc)!',
    accentNote: 'Tốc độ cực gọn — luyện bắt cặp câu hỏi 为什么 (tại sao) → 因为 (bởi vì)!',
    transcript: [
      { speaker: 'Phóng viên', hanzi: '哦，那你喜欢这里吗？', pinyin: 'Ó, nà nǐ xǐhuan zhèlǐ ma?', vi: 'Ồ, vậy bạn có thích ở đây không?' },
      { speaker: 'Cô gái Đông Bắc', hanzi: '不喜欢。', pinyin: 'Bù xǐhuan.', vi: 'Không thích.' },
      { speaker: 'Phóng viên', hanzi: '为什么不喜欢？', pinyin: 'Wèishénme bù xǐhuan?', vi: 'Tại sao không thích?' },
      { speaker: 'Cô gái Đông Bắc', hanzi: '因为……不好吃！', pinyin: 'Yīnwèi... bù hǎochī!', vi: 'Bởi vì... đồ ăn không ngon!' },
    ],
    keyWords: [
      { hanzi: '这里', pinyin: 'zhèlǐ', meaning: 'ở đây' },
      { hanzi: '为什么', pinyin: 'wèishénme', meaning: 'tại sao?' },
      { hanzi: '不好吃', pinyin: 'bù hǎochī', meaning: 'không ngon' },
    ],
    quiz: {
      prompt: 'Tại sao cô gái Đông Bắc nói KHÔNG THÍCH nơi này?',
      options: [
        '因为天气太冷 — Vì trời quá lạnh',
        '因为不好吃 — Vì đồ ăn không ngon',
        '因为没有朋友 — Vì không có bạn bè',
        '因为太贵了 — Vì quá đắt',
      ],
      correctIndex: 1,
      explanation: 'Cô gái đáp thẳng tưng cực hài: "因为……不好吃！" (Bởi vì... không ngon!).',
    },
    vocabQuiz: {
      prompt: 'Trái nghĩa với "不好吃 (bù hǎochī - không ngon)" là gì?',
      options: ['好喝 (ngon - đồ uống)', '好吃 (hǎochī - ngon - đồ ăn)', '好看 (đẹp mắt)', '好玩 (vui)'],
      correctIndex: 1,
      explanation: '好 + 吃 = 好吃 (ngon cho đồ ăn); phủ định thêm 不 thành 不好吃!',
    },
    grammarQuiz: {
      point: 'Cặp hỏi đáp 为什么 (Tại sao) → 因为 (Bởi vì)',
      prompt: 'Khi nghe người khác hỏi "为什么……？", ta bắt đầu câu trả lời bằng chữ nào?',
      options: ['因为 (Yīnwèi - Bởi vì)', '但是 (Dànshì - Nhưng mà)', '虽然 (Suīrán - Tuy rằng)'],
      correctIndex: 0,
      explanation: '为什么 (Tại sao?) luôn mở đầu câu trả lời bằng 因为 (Bởi vì...)!',
    },
    fillSentence: {
      before: '为什么不喜欢？ — ',
      after: '不好吃！',
      pinyinHint: 'Wèishénme bù xǐhuan? — ____ bù hǎochī!',
      viMeaning: 'Tại sao không thích? — Bởi vì không ngon!',
      options: ['因为', '所以', '但是', '如果'],
      answer: '因为',
    },
    scrambleChallenge: {
      prompt: 'Ghép hoặc đọc lại câu "Bởi vì không ngon":',
      tokens: ['不好吃', '因为'],
      answer: '因为不好吃',
      pinyin: 'Yīnwèi bù hǎochī',
    },
  },
  {
    id: 'clip-4',
    videoSrc: '/clips/clip4_vlog_intro.mp4',
    durationLabel: '17 giây',
    category: 'Kịch & Vlog Đời thường',
    sourceName: 'Slow Chinese Vlog HSK 1',
    title: 'Vlog thực tế: Cô giáo Trung Quốc tự giới thiệu 100% HSK 1',
    context: 'Vlog quay trực diện rõ khẩu hình miệng, sử dụng đúng từ vựng HSK 1 để tự giới thiệu!',
    accentNote: 'Giọng Nữ Phổ Thông chuẩn rõ từng thanh điệu — cực hợp để luyện đọc nhại Shadowing!',
    transcript: [
      { speaker: 'Giai Giai', hanzi: '我叫佳佳，我是中国人。', pinyin: 'Wǒ jiào Jiājiā, wǒ shì Zhōngguó rén.', vi: 'Mình tên Giai Giai, mình là người Trung Quốc.' },
      { speaker: 'Giai Giai', hanzi: '我住在德国柏林。', pinyin: 'Wǒ zhù zài Déguó Bólín.', vi: 'Mình sống ở Berlin, nước Đức.' },
      { speaker: 'Giai Giai', hanzi: '我是一个中文老师。', pinyin: 'Wǒ shì yíge Zhōngwén lǎoshī.', vi: 'Mình là một giáo viên tiếng Trung.' },
    ],
    keyWords: [
      { hanzi: '住在', pinyin: 'zhù zài', meaning: 'sống ở...' },
      { hanzi: '中文老师', pinyin: 'Zhōngwén lǎoshī', meaning: 'giáo viên tiếng Trung' },
      { hanzi: '德国', pinyin: 'Déguó', meaning: 'nước Đức' },
    ],
    quiz: {
      prompt: 'Cô gái trong Vlog làm nghề gì và đang sống ở đâu?',
      options: [
        '我是医生，住在北京 — Bác sĩ, sống ở Bắc Kinh',
        '我是中文老师，住在德国 — Giáo viên tiếng Trung, sống ở Đức',
        '我是学生，住在越南 — Sinh viên, sống ở Việt Nam',
        '我在商店工作，住在上海 — Nhân viên cửa hàng, sống ở Thượng Hải',
      ],
      correctIndex: 1,
      explanation: 'Cô ấy nói: "我住在德国柏林，我是一个中文老师。"',
    },
    vocabQuiz: {
      prompt: 'Cụm "住在 (zhù zài)" dùng để nói về điều gì?',
      options: ['Đi du lịch tới đâu', 'Sống / Cư trú ở đâu', 'Làm việc cho ai', 'Mua đồ ở đâu'],
      correctIndex: 1,
      explanation: '住 (trú - sống) + 在 (ở) = sống tại đâu (vd: 我住在越南).',
    },
    grammarQuiz: {
      point: 'Biến điệu của 一 trước thanh 4 (一个)',
      prompt: 'Trong câu "我是一个中文老师", cụm "一个" đọc biến điệu chuẩn là gì?',
      options: ['yī gè (thanh 1)', 'yí ge (thanh 2 + thanh nhẹ)', 'yì gè (thanh 4)'],
      correctIndex: 1,
      explanation: '一 đứng trước thanh 4 (gè) đổi thành thanh 2 → yí ge!',
    },
    fillSentence: {
      before: '我叫佳佳，我',
      after: '德国柏林。',
      pinyinHint: 'Wǒ jiào Jiājiā, wǒ ____ Déguó Bólín.',
      viMeaning: 'Mình tên Giai Giai, mình sống ở Berlin, Đức.',
      options: ['住在', '看见', '认识', '学习'],
      answer: '住在',
    },
    scrambleChallenge: {
      prompt: 'Ghép hoặc đọc lại câu giới thiệu nghề nghiệp:',
      tokens: ['中文老师', '一个', '是', '我'],
      answer: '我是一个中文老师',
      pinyin: 'Wǒ shì yíge Zhōngwén lǎoshī',
    },
  },
  {
    id: 'clip-5',
    videoSrc: '/clips/clip5_vlog_hobby.mp4',
    durationLabel: '17 giây',
    category: 'Kịch & Vlog Đời thường',
    sourceName: 'Slow Chinese Vlog HSK 1',
    title: 'Vlog Sở thích: Thích xem phim, nấu ăn nhưng không xem TV',
    context: 'Đoạn Vlog ngắn dùng trọn bộ động từ giải trí HSK 1: 看电影, 做饭, 看电视, 看书!',
    accentNote: 'Nghe rõ sự khác biệt giữa 电影 (phim) và 电视 (ti vi)!',
    transcript: [
      { speaker: 'Giai Giai', hanzi: '我的爱好是看电影和做饭。', pinyin: 'Wǒ de àihào shì kàn diànyǐng hé zuòfàn.', vi: 'Sở thích của mình là xem phim và nấu ăn.' },
      { speaker: 'Giai Giai', hanzi: '我不喜欢看电视。', pinyin: 'Wǒ bù xǐhuan kàn diànshì.', vi: 'Mình không thích xem tivi.' },
      { speaker: 'Giai Giai', hanzi: '我有时候看书。', pinyin: 'Wǒ yǒushíhou kànshū.', vi: 'Mình thỉnh thoảng đọc sách.' },
    ],
    keyWords: [
      { hanzi: '爱好', pinyin: 'àihào', meaning: 'sở thích' },
      { hanzi: '做饭', pinyin: 'zuòfàn', meaning: 'nấu ăn' },
      { hanzi: '有时候', pinyin: 'yǒushíhou', meaning: 'thỉnh thoảng' },
    ],
    quiz: {
      prompt: 'Hoạt động nào cô gái nói KHÔNG THÍCH làm?',
      options: [
        '我不喜欢看电影 — Không thích xem phim',
        '我不喜欢做饭 — Không thích nấu ăn',
        '我不喜欢看电视 — Không thích xem tivi',
        '我不喜欢看书 — Không thích đọc sách',
      ],
      correctIndex: 2,
      explanation: 'Cô ấy nói rõ: "我不喜欢看电视。"',
    },
    vocabQuiz: {
      prompt: 'Cụm "做饭 (zuòfàn)" nghĩa là gì?',
      options: ['Đi nhà hàng', 'Nấu cơm / Nấu ăn', 'Rửa bát', 'Mua hoa quả'],
      correctIndex: 1,
      explanation: '做 (làm) + 饭 (cơm) = 做饭 (nấu ăn)!',
    },
    grammarQuiz: {
      point: 'Phủ định sở thích bằng 不 (không dùng 没)',
      prompt: 'Nói "Tôi không thích xem tivi" dùng 不 hay 没?',
      options: ['Dùng 不: 我不喜欢看电视', 'Dùng 没: 我没喜欢看电视'],
      correctIndex: 0,
      explanation: 'Sở thích, thói quen, cảm xúc ở hiện tại LUÔN phủ định bằng 不!',
    },
    fillSentence: {
      before: '我不喜欢看电视，我有时候',
      after: '。',
      pinyinHint: 'Wǒ bù xǐhuan kàn diànshì, wǒ yǒushíhou ____.',
      viMeaning: 'Mình không thích xem tivi, mình thỉnh thoảng đọc sách.',
      options: ['看书', '下雨', '睡觉', '工作'],
      answer: '看书',
    },
    scrambleChallenge: {
      prompt: 'Ghép hoặc đọc lại câu phủ định:',
      tokens: ['看电视', '不喜欢', '我'],
      answer: '我不喜欢看电视',
      pinyin: 'Wǒ bù xǐhuan kàn diànshì',
    },
  },
  {
    id: 'clip-6',
    videoSrc: '/clips/clip6_breakfast.mp4',
    durationLabel: '22 giây',
    category: 'Kịch & Vlog Đời thường',
    sourceName: 'Kịch tình huống Đài Loan',
    title: 'Quán ăn sáng Đài Loan: Giao nhầm ly sữa đậu nành ngọt!',
    context: 'Tình huống thực tế cực hay gặp khi đi ăn: gọi đồ không đường nhưng quán đưa nhầm ly ngọt.',
    accentNote: 'Tình huống quán ăn sáng phố Vĩnh Khang (Đài Loan) — giọng chậm rõ, lịch sự!',
    transcript: [
      { speaker: 'Khách', hanzi: '嗯？这杯豆浆……', pinyin: 'Ng? Zhè bēi dòujiāng...', vi: 'Ơ? Ly sữa đậu nành này...' },
      { speaker: 'Cô chủ quán', hanzi: '怎么了？', pinyin: 'Zěnme le?', vi: 'Có chuyện gì thế?' },
      { speaker: 'Khách', hanzi: '那个，这杯很甜。我要的是不甜的。', pinyin: 'Nàge, zhè bēi hěn tián. Wǒ yào de shì bù tián de.', vi: 'À, ly này ngọt quá. Ly cháu gọi là loại không ngọt ạ.' },
      { speaker: 'Cô chủ quán', hanzi: '哎呀！是吗？对不起！我看看。', pinyin: 'Āiyā! Shì ma? Duìbuqǐ! Wǒ kànkan.', vi: 'Ái chà! Thế à? Xin lỗi nhé! Để cô xem thử.' },
    ],
    keyWords: [
      { hanzi: '豆浆', pinyin: 'dòujiāng', meaning: 'sữa đậu nành' },
      { hanzi: '怎么了', pinyin: 'zěnme le', meaning: 'có chuyện gì thế?' },
      { hanzi: '很甜', pinyin: 'hěn tián', meaning: 'rất ngọt' },
    ],
    quiz: {
      prompt: 'Tại sao vị khách lại thắc mắc về ly sữa đậu nành?',
      options: [
        '这杯豆浆太冷了 — Ly sữa đậu nành này quá lạnh',
        '这杯很甜，我要不甜的 — Ly này rất ngọt, khách gọi loại không ngọt',
        '你算错钱了 — Quán tính sai tiền',
        '我要的不是豆浆，是奶茶 — Khách gọi trà sữa',
      ],
      correctIndex: 1,
      explanation: 'Khách nói: "这杯很甜。我要的是不甜的。"',
    },
    vocabQuiz: {
      prompt: 'Cô chủ quán hỏi "怎么了？(Zěnme le?)" có nghĩa là gì?',
      options: ['Bao nhiêu tiền?', 'Có chuyện gì thế / Sao vậy?', 'Bạn đi đâu đấy?', 'Ngon không?'],
      correctIndex: 1,
      explanation: '怎么了？ là câu phản xạ siêu hay dùng khi thấy ai gặp vấn đề!',
    },
    grammarQuiz: {
      point: 'Cấu trúc Danh từ hóa với 的 (不甜的 = loại không ngọt)',
      prompt: 'Cụm "不甜的" lược bỏ danh từ 豆浆 phía sau nghĩa là gì?',
      options: ['"Loại không ngọt" (cái không ngọt)', '"Không uống nữa"', '"Rất ngọt"'],
      correctIndex: 0,
      explanation: 'Tính từ + 的 có thể đứng độc lập thay cho danh từ đã biết: 冰的 (ly đá), 热的 (ly nóng), 不甜的 (ly không ngọt)!',
    },
    fillSentence: {
      before: '那个，这杯很甜。我要的是',
      after: '。',
      pinyinHint: 'Nàge, zhè bēi hěn tián. Wǒ yào de shì ____.',
      viMeaning: 'À, ly này rất ngọt. Cái tôi gọi là loại không ngọt.',
      options: ['不甜的', '很热的', '很大的', '很贵的'],
      answer: '不甜的',
    },
    scrambleChallenge: {
      prompt: 'Ghép hoặc đọc câu "Ly sữa đậu nành này rất ngọt":',
      tokens: ['很甜', '这杯', '豆浆'],
      answer: '这杯豆浆很甜',
      pinyin: 'Zhè bēi dòujiāng hěn tián',
    },
  },
];
