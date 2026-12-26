import { VoiceProfileId } from '../utils/speech';

export interface PauseGuessEpisode {
  id: string;
  title: string;
  scene: string;
  accentLabel: string;
  difficulty: 'Dễ (HSK 1)' | 'Vừa (HSK 1+)' | 'Thử thách Vùng miền';
  setupLines: {
    speaker: string;
    profile: VoiceProfileId;
    hanzi: string;
    pinyin: string;
    vi: string;
  }[];
  mysteryLine: {
    speaker: string;
    profile: VoiceProfileId;
    hanzi: string;
    pinyin: string;
    vi: string;
    clue: string;
  };
  questionPrompt: string;
  options: {
    hanzi: string;
    vi: string;
    isCorrect: boolean;
  }[];
  regionalNote: string;
}

export interface RegionalComparison {
  id: string;
  meaning: string;
  beijing: { hanzi: string; pinyin: string; note: string };
  taiwan: { hanzi: string; pinyin: string; note: string };
}

export const PAUSE_GUESS_EPISODES: PauseGuessEpisode[] = [
  {
    id: 'pg-01',
    title: 'Order trà sữa ở Đài Bắc vs Bắc Kinh',
    scene: 'Quán trà sữa đông khách — 2 giọng Nam/Nữ đối đáp',
    accentLabel: 'Nữ Đài Loan (zh-TW) + Nam Đại Lục (zh-CN)',
    difficulty: 'Dễ (HSK 1)',
    setupLines: [
      {
        speaker: 'Nhân viên (Nữ Đài Loan)',
        profile: 'tw-female',
        hanzi: '你好！请问今天想喝什么？',
        pinyin: 'Nǐ hǎo! Qǐngwèn jīntiān xiǎng hē shénme?',
        vi: 'Chào bạn! Xin hỏi hôm nay muốn uống gì ạ?',
      },
      {
        speaker: 'Khách (Nam Bắc Kinh)',
        profile: 'cn-male',
        hanzi: '我要一杯冰奶茶，谢谢！',
        pinyin: 'Wǒ yào yì bēi bīng nǎichá, xièxie!',
        vi: 'Cho tôi một ly trà sữa đá, cảm ơn!',
      },
    ],
    mysteryLine: {
      speaker: 'Nhân viên (Nữ Đài Loan)',
      profile: 'tw-female',
      hanzi: '好的，请问甜度冰块要少冰半糖吗？',
      pinyin: 'Hǎo de, qǐngwèn tiándù bīngkuài yào shǎo bīng bàn táng ma?',
      vi: 'Vâng, xin hỏi độ ngọt và đá có lấy ít đá nửa đường không ạ?',
      clue: 'Nghe kỹ 4 chữ cuối: shǎo bīng bàn táng...',
    },
    questionPrompt: '⏸ ĐÃ DỪNG ĐOẠN THOẠI! Bạn vừa nghe nhân viên hỏi điều gì?',
    options: [
      { hanzi: '要少冰半糖吗？', vi: 'Có lấy ít đá, nửa đường không?', isCorrect: true },
      { hanzi: '要热咖啡吗？', vi: 'Có lấy cà phê nóng không?', isCorrect: false },
      { hanzi: '要打包带走吗？', vi: 'Có muốn gói mang về không?', isCorrect: false },
      { hanzi: '一共五十块钱。', vi: 'Tổng cộng 50 tệ.', isCorrect: false },
    ],
    regionalNote: 'Giọng Nữ Đài Loan phát âm mềm, nhẹ âm uốn lưỡi (shǎo nghe hơi gần sǎo), rất dễ gặp trong phim thần tượng & quán trà sữa!',
  },
  {
    id: 'pg-02',
    title: 'Bắt xe Taxi ở Bắc Kinh (Giọng uốn lưỡi 儿)',
    scene: 'Khách du lịch hỏi đường ra ga tàu hỏa',
    accentLabel: 'Nam Bắc Kinh (zh-CN) + Nữ Bắc Kinh (zh-CN)',
    difficulty: 'Dễ (HSK 1)',
    setupLines: [
      {
        speaker: 'Tài xế (Nam Bắc Kinh)',
        profile: 'cn-male',
        hanzi: '你好！请问你去哪儿？',
        pinyin: 'Nǐ hǎo! Qǐngwèn nǐ qù nǎr?',
        vi: 'Chào bạn! Xin hỏi bạn đi đâu thế?',
      },
    ],
    mysteryLine: {
      speaker: 'Hành khách (Nữ Bắc Kinh)',
      profile: 'cn-female',
      hanzi: '师傅，我去北京火车站，请开快一点儿！',
      pinyin: 'Shīfu, wǒ qù Běijīng huǒchēzhàn, qǐng kāi kuài yìdiǎnr!',
      vi: 'Bác tài ơi, tôi đi ga tàu hỏa Bắc Kinh, xin chạy nhanh một chút nhé!',
      clue: 'Chú ý nơi đến (huǒchēzhàn) và yêu cầu tốc độ (kuài yìdiǎnr)!',
    },
    questionPrompt: '⏸ ĐÃ DỪNG! Hành khách nữ muốn đi đâu và dặn tài xế điều gì?',
    options: [
      { hanzi: '去医院，开慢一点儿', vi: 'Đi bệnh viện, chạy chậm một chút', isCorrect: false },
      { hanzi: '去火车站，开快一点儿', vi: 'Đi ga tàu hỏa, chạy nhanh một chút', isCorrect: true },
      { hanzi: '去飞机场，等一下', vi: 'Ra sân bay, đợi một chút', isCorrect: false },
      { hanzi: '回学校，左转', vi: 'Về trường học, rẽ trái', isCorrect: false },
    ],
    regionalNote: 'Ở Bắc Kinh, hành khách gọi bác tài taxi là 师傅 (shīfu - sư phụ) rất lịch sự, và luôn thêm âm uốn lưỡi 儿: 哪儿 (nǎr), 一点儿 (yìdiǎnr)!',
  },
  {
    id: 'pg-03',
    title: 'Mặc cả mua áo ở chợ đêm',
    scene: 'Chủ sạp nam & khách hàng nữ trả giá sôi nổi',
    accentLabel: 'Nữ Đại Lục (zh-CN) + Nam Miền Nam (zh-TW)',
    difficulty: 'Vừa (HSK 1+)',
    setupLines: [
      {
        speaker: 'Khách (Nữ)',
        profile: 'cn-female',
        hanzi: '老板，这件红色的衣服多少钱？',
        pinyin: 'Lǎobǎn, zhè jiàn hóngsè de yīfu duōshao qián?',
        vi: 'Ông chủ ơi, chiếc áo màu đỏ này bao nhiêu tiền?',
      },
      {
        speaker: 'Chủ sạp (Nam)',
        profile: 'tw-male',
        hanzi: '一百块钱！今天打八折。',
        pinyin: 'Yìbǎi kuài qián! Jīntiān dǎ bā zhé.',
        vi: '100 tệ! Hôm nay giảm 20% (còn 80 tệ).',
      },
    ],
    mysteryLine: {
      speaker: 'Khách (Nữ)',
      profile: 'cn-female',
      hanzi: '八十块太贵了！便宜一点儿，七十块我就买！',
      pinyin: 'Bāshí kuài tài guì le! Piányi yìdiǎnr, qīshí kuài wǒ jiù mǎi!',
      vi: '80 tệ đắt quá! Bớt chút đi, 70 tệ là tôi mua luôn!',
      clue: 'Nghe kỹ con số mà khách chốt giá: qīshí kuài...',
    },
    questionPrompt: '⏸ ĐÃ DỪNG! Khách nữ trả giá chiếc áo bao nhiêu tệ?',
    options: [
      { hanzi: '六十块 (60 tệ)', vi: 'Trả 60 tệ', isCorrect: false },
      { hanzi: '七十块 (70 tệ)', vi: 'Trả 70 tệ là mua luôn', isCorrect: true },
      { hanzi: '五十块 (50 tệ)', vi: 'Trả 50 tệ', isCorrect: false },
      { hanzi: '不买了 (Không mua nữa)', vi: 'Chê xấu không mua', isCorrect: false },
    ],
    regionalNote: 'Lưu ý hai âm dễ nghe nhầm nhất khi mặc cả nhanh: 七十 (qīshí - 70) vs 四十 (sìshí - 40) vs 十 (shí - 10)!',
  },
  {
    id: 'pg-04',
    title: 'Cuộc gọi nhỡ & Hỏi lịch hẹn cuối tuần',
    scene: 'Gọi điện thoại hẹn nhau đi xem phim',
    accentLabel: 'Nam Đại Lục (zh-CN) + Nữ Đài Loan (zh-TW)',
    difficulty: 'Vừa (HSK 1+)',
    setupLines: [
      {
        speaker: 'A (Nam)',
        profile: 'cn-male',
        hanzi: '喂，你星期六下午有时间吗？',
        pinyin: 'Wéi, nǐ xīngqīliù xiàwǔ yǒu shíjiān ma?',
        vi: 'A lô, chiều thứ Bảy bạn có thời gian không?',
      },
    ],
    mysteryLine: {
      speaker: 'B (Nữ Đài Loan)',
      profile: 'tw-female',
      hanzi: '不好意思，星期六我要上班，星期天下午三点可以吗？',
      pinyin: 'Bù hǎoyìsi, xīngqīliù wǒ yào shàngbān, xīngqītiān xiàwǔ sān diǎn kěyǐ ma?',
      vi: 'Ngại quá, thứ Bảy tôi phải đi làm, 3 giờ chiều Chủ Nhật được không?',
      clue: 'Nghe xem bạn nữ bận hôm nào và hẹn lại giờ nào!',
    },
    questionPrompt: '⏸ ĐÃ DỪNG! Bạn nữ đề nghị dời cuộc hẹn sang lúc nào?',
    options: [
      { hanzi: '星期六上午三点', vi: '3 giờ sáng thứ Bảy', isCorrect: false },
      { hanzi: '星期天下午三点', vi: '3 giờ chiều Chủ Nhật', isCorrect: true },
      { hanzi: '星期五晚上八点', vi: '8 giờ tối thứ Sáu', isCorrect: false },
      { hanzi: '今天中午十二点', vi: '12 giờ trưa hôm nay', isCorrect: false },
    ],
    regionalNote: 'Chú ý: Ở Đài Loan hay gọi thứ trong tuần bằng 礼拜 (lǐbài) thay cho 星期 (xīngqī), vd 礼拜六 = 星期六!',
  },
  {
    id: 'pg-05',
    title: 'Hỏi mật khẩu Wi-Fi & Sạc pin ở quán cà phê',
    scene: 'Tình huống thực tế 100% khi đi du lịch / làm việc',
    accentLabel: 'Nữ Bắc Kinh (zh-CN) + Nam Hồng Kông/Nam (hk-voice)',
    difficulty: 'Thử thách Vùng miền',
    setupLines: [
      {
        speaker: 'Khách (Nữ)',
        profile: 'cn-female',
        hanzi: '你好，我的手机快没电了，这里可以充电吗？',
        pinyin: 'Nǐ hǎo, wǒ de shǒujī kuài méi diàn le, zhèlǐ kěyǐ chōngdiàn ma?',
        vi: 'Chào bạn, điện thoại tôi sắp hết pin rồi, ở đây sạc pin được không?',
      },
    ],
    mysteryLine: {
      speaker: 'Nhân viên (Nam trầm)',
      profile: 'cn-male-deep',
      hanzi: '没问题！桌子下面可以充电，Wi-Fi密码是八八八八六个八。',
      pinyin: 'Méi wèntí! Zhuōzi xiàmiàn kěyǐ chōngdiàn, Wi-Fi mìmǎ shì bā bā bā bā liù ge bā.',
      vi: 'Không vấn đề gì! Dưới gầm bàn sạc pin được, mật khẩu Wi-Fi là 6 số 8 (888888).',
      clue: 'Chú ý vị trí ổ cắm (zhuōzi xiàmiàn) và mật khẩu số mấy!',
    },
    questionPrompt: '⏸ ĐÃ DỪNG! Nhân viên chỉ ổ sạc ở đâu và mật khẩu Wi-Fi là số mấy?',
    options: [
      { hanzi: '椅子上面，密码 666666', vi: 'Trên ghế, mật khẩu 666666', isCorrect: false },
      { hanzi: '桌子下面，密码 888888', vi: 'Dưới gầm bàn, mật khẩu 6 số 8 (888888)', isCorrect: true },
      { hanzi: '洗手间旁边，没有Wi-Fi', vi: 'Cạnh nhà vệ sinh, không có Wi-Fi', isCorrect: false },
      { hanzi: '不能充电，密码 123456', vi: 'Không sạc được, mật khẩu 123456', isCorrect: false },
    ],
    regionalNote: 'Trong khẩu ngữ đời thực, khi đọc mật khẩu toàn số giống nhau người Trung nói rất nhanh kiểu "六个八" (6 số 8) hoặc "四个零" (4 số 0)!',
  },
  {
    id: 'pg-06',
    title: 'Quên mang ô khi trời đổ mưa',
    scene: 'Hai người bạn nói chuyện thời tiết & đi lại',
    accentLabel: 'Nam Đài Loan (tw-male) + Nữ Bắc Kinh (cn-female)',
    difficulty: 'Thử thách Vùng miền',
    setupLines: [
      {
        speaker: 'A (Nam Đài Loan)',
        profile: 'tw-male',
        hanzi: '外面下雨了！而且今天很冷。',
        pinyin: 'Wàimiàn xiàyǔ le! Érqiě jīntiān hěn lěng.',
        vi: 'Bên ngoài trời mưa rồi! Hơn nữa hôm nay rất lạnh.',
      },
    ],
    mysteryLine: {
      speaker: 'B (Nữ Bắc Kinh)',
      profile: 'cn-female',
      hanzi: '因为下雨了，所以我们别走路了，打车回家吧！',
      pinyin: 'Yīnwèi xiàyǔ le, suǒyǐ wǒmen bié zǒulù le, dǎchē huí jiā ba!',
      vi: 'Vì trời mưa rồi nên chúng ta đừng đi bộ nữa, bắt xe taxi về nhà đi!',
      clue: 'Nghe cặp liên từ 因为...所以... và phương tiện họ chọn (dǎchē)!',
    },
    questionPrompt: '⏸ ĐÃ DỪNG! Người nữ đề nghị hai người về nhà bằng cách nào?',
    options: [
      { hanzi: '走路回家', vi: 'Đi bộ về nhà', isCorrect: false },
      { hanzi: '骑车回家', vi: 'Đi xe đạp về nhà', isCorrect: false },
      { hanzi: '打车回家', vi: 'Bắt taxi/xe công nghệ về nhà', isCorrect: true },
      { hanzi: '坐飞机回家', vi: 'Đi máy bay về nhà', isCorrect: false },
    ],
    regionalNote: 'Ở Đại Lục gọi bắt taxi là 打车 (dǎchē) hoặc 打的 (dǎdī); còn ở Đài Loan nói 搭计程车 (dā jìchéngchē)!',
  },
  {
    id: 'pg-07',
    title: 'Tranh cãi dễ thương: Bạn Đông Bắc gặp bạn Đài Loan!',
    scene: '2 vùng miền nói chuyện mua khoai tây & đi xe buýt — đầy bất ngờ!',
    accentLabel: 'Nữ Đông Bắc (Xiaobei) + Nam Đài Loan (YunJhe)',
    difficulty: 'Thử thách Vùng miền',
    setupLines: [
      {
        speaker: 'Tiểu Bắc (Nữ Đông Bắc)',
        profile: 'cn-dongbei',
        hanzi: '哎呀，明天周末我们坐公交车去买点儿水果吧！',
        pinyin: 'Āiyā, míngtiān zhōumò wǒmen zuò gōngjiāochē qù mǎi diǎnr shuǐguǒ ba!',
        vi: 'Ái chà, mai cuối tuần mình đi xe buýt mua chút hoa quả đi!',
      },
      {
        speaker: 'A Triết (Nam Đài Loan)',
        profile: 'tw-male',
        hanzi: '好啊！搭公车去超市很方便，走路只要五分钟就到车站了。',
        pinyin: 'Hǎo a! Dā gōngchē qù chāoshì hěn fāngbiàn, zǒulù zhǐ yào wǔ fēnzhōng jiù dào chēzhàn le.',
        vi: 'Được đó! Đi xe buýt ra siêu thị rất tiện, đi bộ chỉ 5 phút là tới bến xe rồi.',
      },
      {
        speaker: 'Tiểu Bắc (Nữ Đông Bắc)',
        profile: 'cn-dongbei',
        hanzi: '那我们几点见面？上午九点行不行？',
        pinyin: 'Nà wǒmen jǐ diǎn jiànmiàn? Shàngwǔ jiǔ diǎn xíng bù xíng?',
        vi: 'Vậy mấy giờ mình gặp nhau? 9 giờ sáng được không?',
      },
    ],
    mysteryLine: {
      speaker: 'A Triết (Nam Đài Loan)',
      profile: 'tw-male',
      hanzi: '九点太早了！我周末要睡到十点，我们十点半见吧！',
      pinyin: 'Jiǔ diǎn tài zǎo le! Wǒ zhōumò yào shuì dào shí diǎn, wǒmen shí diǎn bàn jiàn ba!',
      vi: '9 giờ sớm quá! Cuối tuần tôi phải ngủ tới 10 giờ, mình hẹn 10 giờ rưỡi nhé!',
      clue: 'Chú ý lý do anh ấy chê 9 giờ sớm (睡到十点) và giờ hẹn chốt lại (十点半)!',
    },
    questionPrompt: '⏸ ĐÃ DỪNG! Tại sao A Triết từ chối 9 giờ và chốt gặp lúc mấy giờ?',
    options: [
      { hanzi: '9 giờ đi làm, hẹn 12 giờ trưa', vi: 'Bận đi làm, hẹn 12h trưa', isCorrect: false },
      { hanzi: '9 giờ sớm quá, ngủ tới 10 giờ, hẹn 10 giờ rưỡi', vi: 'Chê 9h sớm, ngủ tới 10h, chốt 10h30', isCorrect: true },
      { hanzi: 'Trời mưa không đi nữa', vi: 'Trời mưa hủy kèo', isCorrect: false },
      { hanzi: 'Hẹn 8 giờ sáng', vi: 'Muốn đi sớm hơn lúc 8h', isCorrect: false },
    ],
    regionalNote: 'Nghe cực rõ chất giọng hào sảng Đông Bắc (哎呀, 行不行) đối lập hoàn toàn với giọng Nam Đài Loan mềm mại (搭公车)!',
  },
  {
    id: 'pg-08',
    title: 'Kịch tính: Quên ví tiền ngay lúc tính tiền nhà hàng!',
    scene: 'Hai người bạn ăn xong phát hiện sự cố bất ngờ tại bàn ăn',
    accentLabel: 'Nam Trầm (Yunjian) + Nữ Bắc Kinh (Xiaoxiao)',
    difficulty: 'Vừa (HSK 1+)',
    setupLines: [
      {
        speaker: 'Nam (Yunjian)',
        profile: 'cn-male-deep',
        hanzi: '今天这个中国菜太好吃了！服务员，买单！',
        pinyin: 'Jīntiān zhège Zhōngguó cài tài hǎochī le! Fúwùyuán, mǎidān!',
        vi: 'Hôm nay món Trung này ngon quá! Phục vụ ơi, tính tiền!',
      },
      {
        speaker: 'Nữ (Xiaoxiao)',
        profile: 'cn-female',
        hanzi: '一共多少钱？我刚才看菜单，大概两百块左右吧。',
        pinyin: 'Yígòng duōshao qián? Wǒ gāngcái kàn càidān, dàgài liǎngbǎi kuài zuǒyòu ba.',
        vi: 'Tổng cộng bao nhiêu tiền? Nãy mình nhìn menu khoảng tầm 200 tệ.',
      },
      {
        speaker: 'Nam (Yunjian)',
        profile: 'cn-male-deep',
        hanzi: '哎呀，糟糕！我的手机没电了，现金也没带！',
        pinyin: 'Āiyā, zāogāo! Wǒ de shǒujī méi diàn le, xiànjīn yě méi dài!',
        vi: 'Ái chà, hỏng rồi! Điện thoại tôi hết pin, tiền mặt cũng quên không mang!',
      },
    ],
    mysteryLine: {
      speaker: 'Nữ (Xiaoxiao)',
      profile: 'cn-female',
      hanzi: '哈哈没关系，今天我请你！下次你请我喝奶茶就行了！',
      pinyin: 'Hāhā méi guānxi, jīntiān wǒ qǐng nǐ! Xià cì nǐ qǐng wǒ hē nǎichá jiù xíng le!',
      vi: 'Haha không sao đâu, hôm nay mình mời bạn! Lần sau bạn mời mình uống trà sữa là được rồi!',
      clue: 'Nghe xem bạn nữ giải cứu tình huống ra sao và hẹn lần sau mời món gì!',
    },
    questionPrompt: '⏸ ĐÃ DỪNG! Bạn nữ xử lý tình huống anh bạn quên tiền như thế nào?',
    options: [
      { hanzi: 'Bắt anh ấy đi rửa bát', vi: 'Bắt anh ấy ở lại quán', isCorrect: false },
      { hanzi: 'Hôm nay bạn nữ mời, lần sau mời trà sữa', vi: 'Bạn nữ trả hôm nay, lần sau mời trà sữa là được', isCorrect: true },
      { hanzi: 'Gọi điện cho bố mang tiền tới', vi: 'Gọi bố mang tiền ra quán', isCorrect: false },
      { hanzi: 'Cả hai đều không có tiền', vi: 'Bạn nữ cũng quên ví luôn', isCorrect: false },
    ],
    regionalNote: 'Cụm cực hay dùng khi gặp sự cố nhỏ: 糟糕 (zāogāo - hỏng bét rồi / toang rồi) và 下次 (xià cì - lần sau)!',
  },
  {
    id: 'pg-09',
    title: 'Gặp gỡ bất ngờ: Tưởng nhầm người quen ở sân bay!',
    scene: 'Màn nhận nhầm người dở khóc dở cười ở sân bay Bắc Kinh',
    accentLabel: 'Nữ Thiểm Tây (Xiaoni) + Nam Đại Lục (Yunxi)',
    difficulty: 'Vừa (HSK 1+)',
    setupLines: [
      {
        speaker: 'Nữ (Thiểm Tây)',
        profile: 'cn-shaanxi',
        hanzi: '喂！大卫！你怎么也在这儿？好久不见！',
        pinyin: 'Wèi! Dàwèi! Nǐ zěnme yě zài zhèr? Hǎojiǔ bújiàn!',
        vi: 'Này! David! Sao cậu cũng ở đây thế? Lâu rồi không gặp!',
      },
      {
        speaker: 'Nam (Yunxi)',
        profile: 'cn-male',
        hanzi: '不好意思小姐，你是不是认错人了？我不是大卫。',
        pinyin: 'Bù hǎoyìsi xiǎojiě, nǐ shì bú shì rèncuò rén le? Wǒ búshì Dàwèi.',
        vi: 'Ngại quá cô ơi, có phải cô nhận nhầm người rồi không? Tôi không phải David.',
      },
      {
        speaker: 'Nữ (Thiểm Tây)',
        profile: 'cn-shaanxi',
        hanzi: '啊？真的吗？对不起对不起！你长得太像我的大学同学了！',
        pinyin: 'Ā? Zhēn de ma? Duìbuqǐ duìbuqǐ! Nǐ zhǎng de tài xiàng wǒ de dàxué tóngxué le!',
        vi: 'Hả? Thật à? Xin lỗi xin lỗi! Anh nhìn giống hệt bạn học đại học của tôi!',
      },
    ],
    mysteryLine: {
      speaker: 'Nam (Yunxi)',
      profile: 'cn-male',
      hanzi: '没关系！请问你是坐十点的飞机去上海吗？我们同一班飞机！',
      pinyin: 'Méi guānxi! Qǐngwèn nǐ shì zuò shí diǎn de fēijī qù Shànghǎi ma? Wǒmen tóng yì bān fēijī!',
      vi: 'Không sao đâu! Xin hỏi cô đi chuyến bay lúc 10 giờ tới Thượng Hải phải không? Chúng ta đi cùng chuyến bay đấy!',
      clue: 'Nghe giờ bay (shí diǎn) và thành phố điểm đến (Shànghǎi)!',
    },
    questionPrompt: '⏸ ĐÃ DỪNG! Hai người bất ngờ phát hiện điểm chung gì?',
    options: [
      { hanzi: 'Cùng đi chuyến bay 10 giờ tới Thượng Hải', vi: 'Cùng đi máy bay 10h tới Thượng Hải', isCorrect: true },
      { hanzi: 'Cùng làm việc ở bệnh viện', vi: 'Cùng là bác sĩ một bệnh viện', isCorrect: false },
      { hanzi: 'Cùng sống ở Hà Nội', vi: 'Cùng ở Hà Nội', isCorrect: false },
      { hanzi: 'Cả hai đều bị trễ chuyến bay', vi: 'Cả hai cùng lỡ máy bay', isCorrect: false },
    ],
    regionalNote: 'Câu cửa miệng vàng khi gặp lại bạn cũ: 好久不见 (hǎojiǔ bújiàn - lâu rồi không gặp) và 认错人了 (nhận nhầm người rồi)!',
  },
  {
    id: 'pg-10',
    title: 'Phỏng vấn xin việc: Tự giới thiệu & Mức lương',
    scene: 'Cuộc phỏng vấn ngắn giữa sếp nam trầm ấm & ứng viên nữ trẻ',
    accentLabel: 'Nam Trầm (Yunjian) + Nữ Bắc Kinh (Xiaoxiao)',
    difficulty: 'Vừa (HSK 1+)',
    setupLines: [
      {
        speaker: 'Giám đốc (Nam trầm)',
        profile: 'cn-male-deep',
        hanzi: '请坐！请问你学习汉语多长时间了？',
        pinyin: 'Qǐng zuò! Qǐngwèn nǐ xuéxí Hànyǔ duō cháng shíjiān le?',
        vi: 'Mời ngồi! Xin hỏi bạn học tiếng Trung được bao lâu rồi?',
      },
      {
        speaker: 'Ứng viên (Nữ)',
        profile: 'cn-female',
        hanzi: '经理您好！我学习汉语一年了，我会说汉语，也会用电脑写汉字。',
        pinyin: 'Jīnglǐ nín hǎo! Wǒ xuéxí Hànyǔ yì nián le, wǒ huì shuō Hànyǔ, yě huì yòng diànnǎo xiě Hànzì.',
        vi: 'Em chào giám đốc ạ! Em học tiếng Trung được 1 năm rồi, em biết nói tiếng Trung và gõ chữ Hán trên máy tính.',
      },
      {
        speaker: 'Giám đốc (Nam trầm)',
        profile: 'cn-male-deep',
        hanzi: '很好！我们公司有很多中国客户，需要经常打电话和发微信。',
        pinyin: 'Hěn hǎo! Wǒmen gōngsī yǒu hěn duō Zhōngguó kèhù, xūyào jīngcháng dǎ diànhuà hé fā Wēixìn.',
        vi: 'Rất tốt! Công ty chúng tôi có rất nhiều khách hàng Trung Quốc, cần thường xuyên gọi điện và nhắn WeChat.',
      },
    ],
    mysteryLine: {
      speaker: 'Giám đốc (Nam trầm)',
      profile: 'cn-male-deep',
      hanzi: '你表现得不错，下星期一上午九点你可以来公司上班吗？',
      pinyin: 'Nǐ biǎoxiàn de búcuò, xià xīngqīyī shàngwǔ jiǔ diǎn nǐ kěyǐ lái gōngsī shàngbān ma?',
      vi: 'Bạn thể hiện rất ổn, 9 giờ sáng thứ Hai tuần sau bạn có thể tới công ty đi làm được không?',
      clue: 'Chú ý mốc thời gian đi làm: 下星期一 (thứ Hai tuần sau) + 上午九点!',
    },
    questionPrompt: '⏸ ĐÃ DỪNG! Giám đốc hẹn ứng viên khi nào tới công ty bắt đầu đi làm?',
    options: [
      { hanzi: '9 giờ sáng thứ Hai tuần sau', vi: 'Thứ Hai tuần sau, 9h sáng', isCorrect: true },
      { hanzi: '2 giờ chiều ngày mai', vi: 'Chiều mai lúc 2h', isCorrect: false },
      { hanzi: 'Tháng sau mới báo kết quả', vi: 'Chưa nhận, đợi tháng sau', isCorrect: false },
      { hanzi: 'Thứ Bảy tuần này', vi: 'Thứ Bảy tuần này', isCorrect: false },
    ],
    regionalNote: 'Trong môi trường công sở Trung Quốc gọi sếp là 经理 (jīnglǐ - giám đốc/quản lý) hoặc 老板 (lǎobǎn - ông chủ)!',
  },
  {
    id: 'pg-11',
    title: 'Đặt nhầm đơn giao hàng: Shipper đứng nhầm tòa nhà!',
    scene: 'Cuộc gọi dở khóc dở cười với anh shipper giao đồ ăn',
    accentLabel: 'Nam Đại Lục (Yunxi) + Nữ Đài Loan (HsiaoChen)',
    difficulty: 'Dễ (HSK 1)',
    setupLines: [
      {
        speaker: 'Shipper (Nam)',
        profile: 'cn-male',
        hanzi: '喂，你好！你的外卖到了，我就在商店前面等你！',
        pinyin: 'Wéi, nǐ hǎo! Nǐ de wàimài dào le, wǒ jiù zài shāngdiàn qiánmiàn děng nǐ!',
        vi: 'A lô chào bạn! Đồ ăn ship của bạn tới rồi, tôi đang đợi bạn ngay trước cửa hàng!',
      },
      {
        speaker: 'Khách (Nữ Đài Loan)',
        profile: 'tw-female',
        hanzi: '咦？我也在商店前面啊，为什么没看见你？',
        pinyin: 'Yí? Wǒ yě zài shāngdiàn qiánmiàn a, wèishénme méi kànjiàn nǐ?',
        vi: 'Ủa? Tôi cũng đang đứng trước cửa hàng mà, sao không nhìn thấy anh?',
      },
      {
        speaker: 'Shipper (Nam)',
        profile: 'cn-male',
        hanzi: '你在医院旁边那个商店，还是学校对面那个？',
        pinyin: 'Nǐ zài yīyuàn pángbiān nàge shāngdiàn, háishi xuéxiào duìmiàn nàge?',
        vi: 'Bạn ở cửa hàng cạnh bệnh viện, hay cửa hàng đối diện trường học?',
      },
    ],
    mysteryLine: {
      speaker: 'Khách (Nữ Đài Loan)',
      profile: 'tw-female',
      hanzi: '不好意思！我在学校对面，我穿一件白色的衣服，我马上过去！',
      pinyin: 'Bù hǎoyìsi! Wǒ zài xuéxiào duìmiàn, wǒ chuān yí jiàn báisè de yīfu, wǒ mǎshàng guòqù!',
      vi: 'Ngại quá! Tôi ở đối diện trường học, tôi mặc một chiếc áo màu trắng, tôi qua ngay đây!',
      clue: 'Nghe kỹ địa điểm (学校对面) và màu áo bạn nữ đang mặc (白色的衣服)!',
    },
    questionPrompt: '⏸ ĐÃ DỪNG! Bạn nữ đang ở đâu và mặc áo màu gì để shipper nhận ra?',
    options: [
      { hanzi: 'Cạnh bệnh viện, áo màu đỏ', vi: 'Ở cạnh bệnh viện, áo đỏ', isCorrect: false },
      { hanzi: 'Đối diện trường học, áo màu trắng', vi: 'Đối diện trường học, mặc áo màu trắng', isCorrect: true },
      { hanzi: 'Trong quán cà phê, áo màu đen', vi: 'Trong quán cà phê, áo đen', isCorrect: false },
      { hanzi: 'Nhờ shipper gửi lại siêu thị', vi: 'Không ra lấy, gửi lại siêu thị', isCorrect: false },
    ],
    regionalNote: 'Kết hợp 3 điểm ngữ pháp HSK 1 siêu thực tế: 还是 (hay là), 对面 (đối diện), 一件白色的衣服 (1 chiếc áo trắng)!',
  },
  {
    id: 'pg-12',
    title: 'Rủ đi du lịch: Người thích nóng vs Người thích lạnh!',
    scene: 'Hai người bạn tranh luận vui vẻ nên đi Bắc Kinh hay về Việt Nam chơi',
    accentLabel: 'Nữ Hồng Kông (HiuMaan) + Nam Bắc Kinh (Yunxi)',
    difficulty: 'Thử thách Vùng miền',
    setupLines: [
      {
        speaker: 'Bạn Nam (Bắc Kinh)',
        profile: 'cn-male',
        hanzi: '十二月我们放假了，你最想去哪儿旅游？',
        pinyin: 'Shí’èr yuè wǒmen fàngjià le, nǐ zuì xiǎng qù nǎr lǚyóu?',
        vi: 'Tháng 12 chúng ta được nghỉ rồi, bạn muốn đi du lịch ở đâu nhất?',
      },
      {
        speaker: 'Bạn Nữ (Nữ Bắc Kinh)',
        profile: 'cn-female',
        hanzi: '我不想去北京，因为北京十二月太冷了，还会下雪！',
        pinyin: 'Wǒ bù xiǎng qù Běijīng, yīnwèi Běijīng shí’èr yuè tài lěng le, hái huì xiàxuě!',
        vi: 'Mình không muốn đi Bắc Kinh, vì Bắc Kinh tháng 12 lạnh quá, lại còn có tuyết rơi!',
      },
      {
        speaker: 'Bạn Nam (Bắc Kinh)',
        profile: 'cn-male',
        hanzi: '那去越南胡志明市怎么样？那边天气很舒服，而且河粉和咖啡都很有名！',
        pinyin: 'Nà qù Yuènán Húzhìmíngshì zěnmeyàng? Nàbiān tiānqì hěn shūfu, érqiě héfěn hé kāfēi dōu hěn yǒumíng!',
        vi: 'Vậy đi TP. Hồ Chí Minh ở Việt Nam thì sao? Thời tiết bên đó dễ chịu, phở và cà phê lại rất nổi tiếng!',
      },
    ],
    mysteryLine: {
      speaker: 'Bạn Nữ (Nữ Bắc Kinh)',
      profile: 'cn-female',
      hanzi: '太好了！那我们明天就买机票，坐飞机去越南玩五天吧！',
      pinyin: 'Tài hǎo le! Nà wǒmen míngtiān jiù mǎi jīpiào, zuò fēijī qù Yuènán wán wǔ tiān ba!',
      vi: 'Tuyệt quá! Vậy ngày mai mình mua vé máy bay luôn, bay sang Việt Nam chơi 5 ngày nhé!',
      clue: 'Nghe xem họ định đi Việt Nam chơi mấy ngày (wǔ tiān) và đi bằng gì!',
    },
    questionPrompt: '⏸ ĐÃ DỪNG! Hai người chốt đi Việt Nam chơi bao nhiêu ngày?',
    options: [
      { hanzi: '3 ngày (三天)', vi: 'Chơi 3 ngày', isCorrect: false },
      { hanzi: '5 ngày (五天)', vi: 'Mua vé máy bay đi chơi 5 ngày', isCorrect: true },
      { hanzi: '10 ngày (十天)', vi: 'Chơi 10 ngày', isCorrect: false },
      { hanzi: 'Không đi Việt Nam mà đi Bắc Kinh', vi: 'Đổi ý đi Bắc Kinh xem tuyết', isCorrect: false },
    ],
    regionalNote: 'Nhớ ngoại lệ lượng từ HSK 1: 天 (ngày) không cần 个 ở trước → 五天 (5 ngày), KHÔNG nói 五个天!',
  },
];

export const REGIONAL_COMPARISONS: RegionalComparison[] = [
  {
    id: 'reg-1',
    meaning: 'Ở đâu?',
    beijing: { hanzi: '哪儿？', pinyin: 'nǎr', note: 'Bắc Kinh uốn lưỡi 儿 cực đặc trưng' },
    taiwan: { hanzi: '哪里？', pinyin: 'nǎlǐ', note: 'Đài Loan & Miền Nam không uốn lưỡi, dễ nghe với người Việt' },
  },
  {
    id: 'reg-2',
    meaning: 'Xe taxi',
    beijing: { hanzi: '出租车', pinyin: 'chūzūchē', note: 'Chuẩn giáo trình HSK 1 Đại Lục' },
    taiwan: { hanzi: '计程车', pinyin: 'jìchéngchē', note: 'Đài Loan gọi là "xe tính chặng" (cũng hay gọi 小黄 xe vàng)' },
  },
  {
    id: 'reg-3',
    meaning: 'Thứ trong tuần (vd: Thứ Bảy)',
    beijing: { hanzi: '星期六', pinyin: 'xīngqīliù', note: 'Chuẩn HSK & Đại Lục' },
    taiwan: { hanzi: '礼拜六', pinyin: 'lǐbàiliù', note: 'Đài Loan & khẩu ngữ miền Nam cực chuộng 礼拜' },
  },
  {
    id: 'reg-4',
    meaning: 'Một chút',
    beijing: { hanzi: '一点儿', pinyin: 'yìdiǎnr', note: 'Uốn lưỡi ở âm 儿 cuối' },
    taiwan: { hanzi: '一点', pinyin: 'yìdiǎn', note: 'Tách rõ 2 âm tiết không uốn lưỡi' },
  },
  {
    id: 'reg-5',
    meaning: 'Chào buổi sáng',
    beijing: { hanzi: '早上好！', pinyin: 'zǎoshang hǎo', note: 'Phổ biến nhất miền Bắc Trung Quốc' },
    taiwan: { hanzi: '早安！', pinyin: 'zǎo’ān', note: 'Đài Loan cực kỳ chuộng nói 早安 (tảo an)' },
  },
  {
    id: 'reg-6',
    meaning: 'Xe buýt',
    beijing: { hanzi: '公交车', pinyin: 'gōngjiāochē', note: 'Viết tắt của 公共交通车' },
    taiwan: { hanzi: '公车', pinyin: 'gōngchē', note: 'Đài Loan rút gọn thành 2 chữ 公车' },
  },
];

export interface RealVideoClipScene {
  id: string;
  embedId: string;
  videoTitle: string;
  sourceLabel: string;
  startSec: number;
  endSec: number;
  timeRangeLabel: string;
  situation: string;
  // Breaking real street/daily dialogue into Lego chunks (ghép từng ý!)
  chunks: {
    ideaLabel: string;
    hanzi: string;
    pinyin: string;
    vi: string;
    speakerProfile: VoiceProfileId;
  }[];
  fullSentence: {
    hanzi: string;
    pinyin: string;
    vi: string;
    speakerProfile: VoiceProfileId;
  };
  tip: string;
}

export const REAL_VIDEO_SCENES: RealVideoClipScene[] = [
  {
    id: 'scene-street-intro',
    embedId: 'UfsY7R3G5UI',
    videoTitle: 'Phỏng vấn Đường phố Thực tế: Người Trung Tự Giới Thiệu',
    sourceLabel: 'Street Interview (Ngoài đường phố thật)',
    startSec: 0,
    endSec: 107,
    timeRangeLabel: '00:00 → 01:47',
    situation: 'Người dẫn chương trình hỏi người đi đường ngoài phố: "Bạn là ai? Tên gì? Đến từ đâu?"',
    chunks: [
      { ideaLabel: 'Ý 1 · Chào hỏi tự nhiên', hanzi: '你好，不好意思打扰一下', pinyin: 'Nǐ hǎo, bù hǎoyìsi dǎrǎo yíxià', vi: 'Chào bạn, ngại quá làm phiền chút nhé', speakerProfile: 'cn-male' },
      { ideaLabel: 'Ý 2 · Hỏi tên & quê quán', hanzi: '请问你叫什么名字？你是哪儿的人？', pinyin: 'Qǐngwèn nǐ jiào shénme míngzi? Nǐ shì nǎr de rén?', vi: 'Xin hỏi bạn tên gì? Bạn là người ở đâu?', speakerProfile: 'cn-male' },
      { ideaLabel: 'Ý 3 · Người phố đáp lại', hanzi: '大家好，我叫小明，我是北京人', pinyin: 'Dàjiā hǎo, wǒ jiào Xiǎomíng, wǒ shì Běijīng rén', vi: 'Chào mọi người, mình tên Tiểu Minh, người Bắc Kinh', speakerProfile: 'cn-female' },
    ],
    fullSentence: {
      hanzi: '大家好，我叫阿达，我是越南人，很高兴认识大家！',
      pinyin: 'Dàjiā hǎo, wǒ jiào Ādá, wǒ shì Yuènán rén, hěn gāoxìng rènshi dàjiā!',
      vi: 'Chào mọi người, tôi tên Đạt, tôi là người Việt Nam, rất vui được làm quen với mọi người!',
      speakerProfile: 'cn-male',
    },
    tip: 'Ngoài đời thật người Trung ít nói cứng nhắc "我叫...", họ hay mở đầu bằng 大家好 (Chào mọi người) hoặc 嗨 (Hi) kèm nụ cười rất tự nhiên!',
  },
  {
    id: 'scene-street-work',
    embedId: 'UfsY7R3G5UI',
    videoTitle: 'Phỏng vấn Đường phố Thực tế: Bạn làm nghề gì?',
    sourceLabel: 'Street Interview (Ngoài đường phố thật)',
    startSec: 107,
    endSec: 261,
    timeRangeLabel: '01:47 → 04:21',
    situation: 'Cắt đúng đoạn phỏng vấn nghề nghiệp ngoài đường phố — nghe tốc độ nói thật của giới trẻ Trung Quốc!',
    chunks: [
      { ideaLabel: 'Ý 1 · Hỏi công việc', hanzi: '你平时做什么工作？', pinyin: 'Nǐ píngshí zuò shénme gōngzuò?', vi: 'Bình thường bạn làm công việc gì?', speakerProfile: 'cn-male' },
      { ideaLabel: 'Ý 2 · Trả lời nghề nghiệp', hanzi: '我现在在一家公司工作', pinyin: 'Wǒ xiànzài zài yì jiā gōngsī gōngzuò', vi: 'Hiện tại mình đang làm việc ở một công ty', speakerProfile: 'cn-female' },
      { ideaLabel: 'Ý 3 · Cảm nhận công việc', hanzi: '虽然有点儿忙，但是我很喜欢', pinyin: 'Suīrán yǒudiǎnr máng, dànshì wǒ hěn xǐhuan', vi: 'Tuy hơi bận một chút nhưng mình rất thích', speakerProfile: 'cn-female' },
    ],
    fullSentence: {
      hanzi: '我现在在公司工作，虽然每天有点儿忙，但是我很喜欢我的工作。',
      pinyin: 'Wǒ xiànzài zài gōngsī gōngzuò, suīrán měitiān yǒudiǎnr máng, dànshì wǒ hěn xǐhuan wǒ de gōngzuò.',
      vi: 'Hiện tại tôi làm việc ở công ty, tuy mỗi ngày hơi bận một chút nhưng tôi rất thích công việc của mình.',
      speakerProfile: 'cn-female',
    },
    tip: 'Ghép cực mượt: Thời gian (现在) + Địa điểm (在公司) + Hành động (工作) + Cảm xúc (虽然...但是...)!',
  },
  {
    id: 'scene-daily-lunch',
    embedId: 'MYQrQvbR8Vk',
    videoTitle: 'Hội thoại Thực tế HSK 1–2: Trưa nay ăn ngoài hay gọi ship 外卖?',
    sourceLabel: 'Real Conversations (Đoạn cắt 03:44–05:06)',
    startSec: 224,
    endSec: 306,
    timeRangeLabel: '03:44 → 05:06',
    situation: 'Hai người bạn bàn nhau trưa nay ăn gì: đặt đồ ăn giao tận nơi (点外卖) hay ra quán ăn!',
    chunks: [
      { ideaLabel: 'Ý 1 · Hỏi bữa trưa', hanzi: '中午你一般在哪儿吃饭？', pinyin: 'Zhōngwǔ nǐ yìbān zài nǎr chīfàn?', vi: 'Buổi trưa bạn thường ăn cơm ở đâu?', speakerProfile: 'cn-female' },
      { ideaLabel: 'Ý 2 · Đặt đồ ship vs Quán ăn', hanzi: '有时候点外卖，有时候去饭馆吃', pinyin: 'Yǒushíhou diǎn wàimài, yǒushíhou qù fànguǎn chī', vi: 'Có lúc đặt đồ ship, có lúc ra quán ăn', speakerProfile: 'cn-male-deep' },
      { ideaLabel: 'Ý 3 · Món khoái khẩu', hanzi: '我特别喜欢吃面条和中国菜', pinyin: 'Wǒ tèbié xǐhuan chī miàntiáo hé Zhōngguó cài', vi: 'Mình đặc biệt thích ăn mì sợi và món Trung Quốc', speakerProfile: 'cn-male-deep' },
    ],
    fullSentence: {
      hanzi: '中午我有时候点外卖，有时候和同事去饭馆吃中国菜。',
      pinyin: 'Zhōngwǔ wǒ yǒushíhou diǎn wàimài, yǒushíhou hé tóngshì qù fànguǎn chī Zhōngguó cài.',
      vi: 'Buổi trưa có lúc tôi đặt đồ giao tận nơi, có lúc đi quán ăn cùng đồng nghiệp ăn món Trung.',
      speakerProfile: 'cn-male-deep',
    },
    tip: 'Từ ngoài lề siêu hot ở Trung Quốc: 点外卖 (diǎn wàimài) = đặt đồ ăn giao tận nơi (như GrabFood/ShopeeFood)!',
  },
  {
    id: 'scene-slow-vs-fast',
    embedId: 'rbLlUXT72C4',
    videoTitle: 'Thử Thách Chậm → Nhanh HSK 1: Kể Về Ngôi Nhà Của Tôi (我的家)',
    sourceLabel: 'Mandarin Click (Cắt đúng đoạn Nhanh không Pinyin 02:08)',
    startSec: 128,
    endSec: 197,
    timeRangeLabel: '02:08 → 03:17 (Tốc độ thật!)',
    situation: 'Video này đọc 2 lần: từ 0:08 đọc CHẬM có Pinyin, từ 2:08 đọc NHANH tốc độ bản xứ KHÔNG Pinyin — bấm xem thử ngay!',
    chunks: [
      { ideaLabel: 'Ý 1 · Giới thiệu nhà', hanzi: '我家不大，但是很漂亮', pinyin: 'Wǒ jiā bú dà, dànshì hěn piàoliang', vi: 'Nhà tôi không lớn, nhưng rất đẹp', speakerProfile: 'tw-female' },
      { ideaLabel: 'Ý 2 · Thành viên trong nhà', hanzi: '爸爸、妈妈和我住在一起', pinyin: 'Bàba, māma hé wǒ zhù zài yìqǐ', vi: 'Bố, mẹ và tôi sống cùng nhau', speakerProfile: 'tw-female' },
      { ideaLabel: 'Ý 3 · Có thêm thú cưng', hanzi: '我们还有一只很可爱的小猫', pinyin: 'Wǒmen hái yǒu yì zhī hěn kě’ài de xiǎo māo', vi: 'Chúng tôi còn có một chú mèo nhỏ rất đáng yêu', speakerProfile: 'tw-male' },
    ],
    fullSentence: {
      hanzi: '我家不大但是很漂亮，爸爸妈妈和我住在一起，还有一只可爱的小猫。',
      pinyin: 'Wǒ jiā bú dà dànshì hěn piàoliang, bàba māma hé wǒ zhù zài yìqǐ, hái yǒu yì zhī kě’ài de xiǎo māo.',
      vi: 'Nhà tôi không lớn nhưng rất đẹp, bố mẹ và tôi sống cùng nhau, còn có một chú mèo nhỏ đáng yêu.',
      speakerProfile: 'tw-female',
    },
    tip: 'Cách học siêu hiệu quả: Nghe từng Ý nhỏ bên phải bằng giọng Neural Chậm 0.6x → ghép câu hoàn chỉnh → rồi mở đoạn video tốc độ thật 02:08 bên trái để kiểm tra xem tai đã bắt kịp chưa!',
  },
];

export interface CuratedVideo {
  id: string;
  embedId: string;
  title: string;
  channel: string;
  category: 'Bài giảng Việt (Ngữ pháp/Pinyin)' | 'Từ vựng & Shadowing' | 'Truyện Chậm & Hội thoại' | 'Đa Vùng Miền' | 'Đường phố & Thi thử';
  pauseTask: string;
}

export const VIDEO_LISTENING_PLAYLIST: CuratedVideo[] = [
  {
    id: 'vid-lec-1',
    embedId: 'ciCE5v67P_w',
    title: 'Trọn Bộ A–Z Ngữ Pháp HSK 1 Siêu Dễ Hiểu (Bài giảng Tiếng Việt)',
    channel: 'Hyystudies',
    category: 'Bài giảng Việt (Ngữ pháp/Pinyin)',
    pauseTask: 'Xem từng mẫu câu ngữ pháp → bấm Pause và tự đặt 1 câu tương tự nói về bản thân mình!',
  },
  {
    id: 'vid-lec-2',
    embedId: 'F9hvmq6eEdc',
    title: 'Học Phát Âm Tiếng Trung Nhanh & Chuẩn Nhất (Pinyin, Thanh mẫu, Vận mẫu, 4 Thanh điệu)',
    channel: 'Bài giảng Pinyin Tiếng Việt',
    category: 'Bài giảng Việt (Ngữ pháp/Pinyin)',
    pauseTask: 'Nhìn kỹ khẩu hình miệng khi bật hơi p/t/k/q/c/ch, bấm dừng và bắt chước trước gương!',
  },
  {
    id: 'vid-lec-3',
    embedId: 'fpndEC2ZFCQ',
    title: 'Tổng Hợp Ngữ Pháp Dễ Nhầm HSK 1 (Phân biệt chi tiết bằng Tiếng Việt)',
    channel: 'Khoai Tây yêu tiếng Trung',
    category: 'Bài giảng Việt (Ngữ pháp/Pinyin)',
    pauseTask: 'Ghi chú lại các cặp dễ nhầm (不 vs 没, 二 vs 两, 会 vs 能) và kiểm chứng ngay ở tab Ngữ pháp Đúng/Sai!',
  },
  {
    id: 'vid-lec-4',
    embedId: 'dIUjMv0ktSY',
    title: 'Luyện Phát Âm Chuẩn Bản Xứ Từ Số 0 (Yangdexin)',
    channel: 'Yangdexin',
    category: 'Bài giảng Việt (Ngữ pháp/Pinyin)',
    pauseTask: 'Nghe kỹ lỗi phát âm người Việt hay mắc ở vần ü và nhóm z/c/s vs zh/ch/sh.',
  },
  {
    id: 'vid-1',
    embedId: 'ucxt34UvzA0',
    title: '200 Câu HSK 1 Luyện Nghe Nói Shadowing (Giải thích Tiếng Việt)',
    channel: 'Tự Học Tiếng Trung',
    category: 'Từ vựng & Shadowing',
    pauseTask: 'Nghe từng câu bản xứ đọc → Bấm Pause (Space) → Đọc nhại lại to đúng 4 thanh điệu rồi mới bấm phát tiếp!',
  },
  {
    id: 'vid-2',
    embedId: 'N7zOGZUtSU0',
    title: 'Trọn bộ 150 Từ Vựng & Câu Ví Dụ HSK 1 Chuẩn Bản Xứ',
    channel: 'Everyday Chinese',
    category: 'Từ vựng & Shadowing',
    pauseTask: 'Thử che phụ đề, nghe câu ví dụ rồi bấm Pause đoán xem từ khóa HSK 1 vừa xuất hiện là từ nào!',
  },
  {
    id: 'vid-3',
    embedId: 'cADmN8CU7HY',
    title: 'Hội Thoại Ngắn HSK 1 Theo Giáo Trình Chuẩn (Nghe hằng ngày)',
    channel: 'Luyện Nghe Tiếng Trung',
    category: 'Truyện Chậm & Hội thoại',
    pauseTask: 'Nghe 1 đoạn hội thoại ngắn, bấm dừng trước khi câu dịch hiện ra và tự dịch miệng sang tiếng Việt.',
  },
  {
    id: 'vid-4',
    embedId: 'rbLlUXT72C4',
    title: 'Truyện Chậm HSK 1: 我的家 (Ngôi nhà của tôi) — Comprehensible Input',
    channel: 'Mandarin Click',
    category: 'Truyện Chậm & Hội thoại',
    pauseTask: 'Tập trung bắt các từ vựng gia đình (爸爸, 妈妈, 妹妹, 猫) và chỉnh tốc độ 0.75x / 1.25x ngay trên trình phát YouTube!',
  },
  {
    id: 'vid-5',
    embedId: 'OBIrTIVxOhU',
    title: 'Truyện Chậm HSK 1: 猫和狗 (Mèo và Chó) — Nghe chậm rõ từng thanh',
    channel: 'Mandarin Click',
    category: 'Truyện Chậm & Hội thoại',
    pauseTask: 'Lần 1 nghe có phụ đề Pinyin; lần 2 nhắm mắt nghe hoàn toàn rồi bấm dừng sau mỗi đoạn kiểm tra độ hiểu.',
  },
  {
    id: 'vid-6',
    embedId: 'MYQrQvbR8Vk',
    title: 'Hội Thoại Thực Tế HSK 1–2: 我的一天 (Một ngày của tôi)',
    channel: 'Real Chinese Conversations',
    category: 'Truyện Chậm & Hội thoại',
    pauseTask: 'Lắng nghe các mốc thời gian (早上, 上午, 中午, 下午, 晚上) xem nhân vật làm gì vào từng khung giờ!',
  },
  {
    id: 'vid-7',
    embedId: 'vdl6Q-RCr2I',
    title: 'So sánh Giọng Đài Loan vs Đại Lục — Người bản xứ đọc đối chiếu',
    channel: 'Mandarin Accent Lab',
    category: 'Đa Vùng Miền',
    pauseTask: 'Chú ý sự khác biệt giữa âm uốn lưỡi zh/ch/sh Bắc Kinh và cách phát âm mềm mại của người Đài Loan!',
  },
  {
    id: 'vid-8',
    embedId: 'u6IshCOLjH8',
    title: 'Giọng Đài Loan vs Giọng Đông Bắc Trung Quốc (Thực tế cực thú vị)',
    channel: 'Regional Mandarin',
    category: 'Đa Vùng Miền',
    pauseTask: 'Bấm dừng sau mỗi cặp câu và thử bắt chước cả 2 ngữ điệu vùng miền để luyện tai nghe đa giọng!',
  },
  {
    id: 'vid-9',
    embedId: 'UfsY7R3G5UI',
    title: 'Phỏng vấn Đường phố Thực tế: Người Trung Tự Giới Thiệu Thế Nào?',
    channel: 'Street Interview China',
    category: 'Đường phố & Thi thử',
    pauseTask: 'Nghe tốc độ nói thật ngoài đường phố Trung Quốc! Dừng lại khi người được phỏng vấn giới thiệu tên, quê quán và nghề nghiệp.',
  },
  {
    id: 'vid-10',
    embedId: 'kXQSVNAVHEI',
    title: 'Đề Thi Nghe Thử HSK 1 Chuẩn (Giọng Nam – Nữ, có đáp án)',
    channel: 'HSK Listening Mock',
    category: 'Đường phố & Thi thử',
    pauseTask: 'Làm thử như đi thi thật: nghe hết câu hỏi → bấm Pause chọn đáp án ra nháp → đối chiếu đáp án trên màn hình!',
  },
];
