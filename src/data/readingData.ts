import { ReadingDialogue } from '../types';

export const READING_DIALOGUES: ReadingDialogue[] = [
  {
    id: 'read-01',
    title: 'Làm quen bạn mới ở lớp tiếng Trung',
    topic: 'Chào hỏi & Tự giới thiệu',
    levelNote: 'HSK 1 Cơ bản',
    lines: [
      { speaker: 'A (Nữ)', hanzi: '你好！请问你叫什么名字？', pinyin: 'Nǐ hǎo! Qǐngwèn nǐ jiào shénme míngzi?', vi: 'Xin chào! Xin hỏi bạn tên là gì?' },
      { speaker: 'B (Nam)', hanzi: '你好！我叫阿达，我是越南人。你呢？', pinyin: 'Nǐ hǎo! Wǒ jiào Ādá, wǒ shì Yuènán rén. Nǐ ne?', vi: 'Chào bạn! Tôi tên Đạt, tôi là người Việt Nam. Còn bạn?' },
      { speaker: 'A (Nữ)', hanzi: '我叫李明，我是北京人。很高兴认识你！', pinyin: 'Wǒ jiào Lǐ Míng, wǒ shì Běijīng rén. Hěn gāoxìng rènshi nǐ!', vi: 'Tôi tên Lý Minh, tôi là người Bắc Kinh. Rất vui được quen bạn!' },
      { speaker: 'B (Nam)', hanzi: '我也很高兴认识你！你是学生吗？', pinyin: 'Wǒ yě hěn gāoxìng rènshi nǐ! Nǐ shì xuésheng ma?', vi: 'Tôi cũng rất vui được quen bạn! Bạn là sinh viên à?' },
      { speaker: 'A (Nữ)', hanzi: '不是，我是汉语老师。我们加个微信吧！', pinyin: 'Búshì, wǒ shì Hànyǔ lǎoshī. Wǒmen jiā ge Wēixìn ba!', vi: 'Không phải, tôi là giáo viên tiếng Trung. Chúng mình kết bạn WeChat nhé!' }
    ],
    keyWords: ['请问', '名字', '越南', '认识', '汉语', '微信'],
    question: {
      prompt: 'Lý Minh (李明) làm nghề gì?',
      options: ['Sinh viên đại học', 'Bác sĩ', 'Giáo viên tiếng Trung'],
      correctIndex: 2,
      explanation: 'Lý Minh nói: "不是，我是汉语老师。" (Không phải, tôi là giáo viên tiếng Trung).'
    }
  },
  {
    id: 'read-02',
    title: 'Gọi món & Dặn không cay ở quán ăn',
    topic: 'Ăn uống & Thanh toán',
    levelNote: 'HSK 1 + Thực tế',
    lines: [
      { speaker: 'Phục vụ (Nữ)', hanzi: '欢迎光临！请问几位？', pinyin: 'Huānyíng guānglín! Qǐngwèn jǐ wèi?', vi: 'Chào mừng quý khách! Xin hỏi đi mấy người ạ?' },
      { speaker: 'Khách (Nam)', hanzi: '两位。请给我菜单。', pinyin: 'Liǎng wèi. Qǐng gěi wǒ càidān.', vi: 'Hai người. Cho tôi xem thực đơn.' },
      { speaker: 'Khách (Nam)', hanzi: '我们要一碗米饭，一个中国菜，还有两杯冰茶。', pinyin: 'Wǒmen yào yì wǎn mǐfàn, yíge Zhōngguó cài, háiyǒu liǎng bēi bīngchá.', vi: 'Chúng tôi gọi 1 bát cơm, 1 món Trung Quốc và 2 ly trà đá.' },
      { speaker: 'Phục vụ (Nữ)', hanzi: '好的，请等一下。你们能吃辣吗？', pinyin: 'Hǎo de, qǐng děng yíxià. Nǐmen néng chī là ma?', vi: 'Vâng, xin đợi chút. Các bạn ăn được cay không?' },
      { speaker: 'Khách (Nam)', hanzi: '我不能吃辣，不要放辣椒。谢谢！', pinyin: 'Wǒ bù néng chī là, búyào fàng làjiāo. Xièxie!', vi: 'Tôi không ăn được cay, đừng bỏ ớt nhé. Cảm ơn!' }
    ],
    keyWords: ['菜单', '米饭', '等一下', '辣', '杯'],
    question: {
      prompt: 'Vị khách yêu cầu điều gì về món ăn?',
      options: ['Cho thật nhiều ớt', 'Không bỏ ớt vì không ăn được cay', 'Gói mang về'],
      correctIndex: 1,
      explanation: 'Khách nói: "我不能吃辣，不要放辣椒。"'
    }
  },
  {
    id: 'read-03',
    title: 'Đi mua táo và mặc cả ở cửa hàng',
    topic: 'Mua sắm & Mặc cả',
    levelNote: 'HSK 1 + Thực tế',
    lines: [
      { speaker: 'Khách (Nữ)', hanzi: '老板，这个苹果多少钱？', pinyin: 'Lǎobǎn, zhège píngguǒ duōshao qián?', vi: 'Chủ quán ơi, táo này bao nhiêu tiền?' },
      { speaker: 'Chủ quán (Nam)', hanzi: '八块钱一斤，很甜！', pinyin: 'Bā kuài qián yì jīn, hěn tián!', vi: '8 tệ một cân (500g), rất ngọt!' },
      { speaker: 'Khách (Nữ)', hanzi: '太贵了！便宜一点儿吧，六块钱可以吗？', pinyin: 'Tài guì le! Piányi yìdiǎnr ba, liù kuài qián kěyǐ ma?', vi: 'Đắt quá! Rẻ chút đi, 6 tệ được không?' },
      { speaker: 'Chủ quán (Nam)', hanzi: '好吧，七块钱。你要几个？', pinyin: 'Hǎo ba, qī kuài qián. Nǐ yào jǐ ge?', vi: 'Thôi được, 7 tệ. Bạn lấy mấy quả?' },
      { speaker: 'Khách (Nữ)', hanzi: '我要五个。一共多少钱？我扫你微信。', pinyin: 'Wǒ yào wǔ ge. Yígòng duōshao qián? Wǒ sǎo nǐ Wēixìn.', vi: 'Tôi lấy 5 quả. Tổng cộng bao nhiêu? Tôi quét WeChat của bạn.' }
    ],
    keyWords: ['苹果', '多少钱', '贵', '便宜', '一共', '扫'],
    question: {
      prompt: 'Cuối cùng chủ quán bán táo với giá bao nhiêu một cân?',
      options: ['8 tệ', '7 tệ', '6 tệ'],
      correctIndex: 1,
      explanation: 'Chủ quán chốt giá: "好吧，七块钱。"'
    }
  },
  {
    id: 'read-04',
    title: 'Một ngày cuối tuần của tôi',
    topic: 'Đoạn văn ngắn HSK 1',
    levelNote: 'Đọc hiểu đoạn văn',
    lines: [
      { speaker: 'Người kể (Nữ)', hanzi: '今天是星期六，天气很好，不冷也不热。', pinyin: 'Jīntiān shì xīngqīliù, tiānqì hěn hǎo, bù lěng yě bú rè.', vi: 'Hôm nay là thứ Bảy, thời tiết rất đẹp, không lạnh cũng không nóng.' },
      { speaker: 'Người kể (Nữ)', hanzi: '上午九点，我在家喝咖啡，学习汉语。', pinyin: 'Shàngwǔ jiǔ diǎn, wǒ zài jiā hē kāfēi, xuéxí Hànyǔ.', vi: '9 giờ sáng, tôi uống cà phê ở nhà và học tiếng Trung.' },
      { speaker: 'Người kể (Nữ)', hanzi: '中午十二点，我和好朋友去饭馆吃中国菜。', pinyin: 'Zhōngwǔ shí’èr diǎn, wǒ hé hǎo péngyou qù fànguǎn chī Zhōngguó cài.', vi: '12 giờ trưa, tôi và bạn thân đi quán ăn ăn món Trung Quốc.' },
      { speaker: 'Người kể (Nữ)', hanzi: '下午三点，我们坐出租车去看电影。', pinyin: 'Xiàwǔ sān diǎn, wǒmen zuò chūzūchē qù kàn diànyǐng.', vi: '3 giờ chiều, chúng tôi đi taxi đi xem phim.' },
      { speaker: 'Người kể (Nữ)', hanzi: '今天我很高兴！', pinyin: 'Jīntiān wǒ hěn gāoxìng!', vi: 'Hôm nay tôi rất vui!' }
    ],
    keyWords: ['星期六', '天气', '上午', '饭馆', '出租车', '电影'],
    question: {
      prompt: 'Chiều thứ Bảy nhân vật "tôi" đi xem phim bằng phương tiện gì?',
      options: ['Đi máy bay', 'Đi tàu hỏa', 'Đi taxi'],
      correctIndex: 2,
      explanation: 'Đoạn văn ghi: "下午三点，我们坐出租车去看电影。"'
    }
  },
  {
    id: 'read-05',
    title: 'Hỏi thăm gia đình & thú cưng',
    topic: 'Gia đình & Tuổi tác',
    levelNote: 'HSK 1 Chuẩn',
    lines: [
      { speaker: 'A (Nữ)', hanzi: '你家有几口人？', pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Nhà bạn có mấy người?' },
      { speaker: 'B (Nam)', hanzi: '我家有四口人：爸爸、妈妈、我，还有一只小猫。', pinyin: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, wǒ, háiyǒu yì zhī xiǎo māo.', vi: 'Nhà tôi có 4 thành viên: bố, mẹ, tôi và một chú mèo nhỏ.' },
      { speaker: 'A (Nữ)', hanzi: '你爸爸妈妈做什么工作？', pinyin: 'Nǐ bàba māma zuò shénme gōngzuò?', vi: 'Bố mẹ bạn làm nghề gì?' },
      { speaker: 'B (Nam)', hanzi: '爸爸在医院工作，他是医生。妈妈在学校工作。', pinyin: 'Bàba zài yīyuàn gōngzuò, tā shì yīshēng. Māma zài xuéxiào gōngzuò.', vi: 'Bố làm việc ở bệnh viện, bố là bác sĩ. Mẹ làm việc ở trường học.' },
      { speaker: 'A (Nữ)', hanzi: '太好了！你的小猫几岁了？', pinyin: 'Tài hǎo le! Nǐ de xiǎo māo jǐ suì le?', vi: 'Tuyệt quá! Chú mèo nhỏ của bạn mấy tuổi rồi?' },
      { speaker: 'B (Nam)', hanzi: '它两岁了，很可爱！', pinyin: 'Tā liǎng suì le, hěn kě’ài!', vi: 'Nó 2 tuổi rồi, rất đáng yêu!' }
    ],
    keyWords: ['家', '医生', '医院', '学校', '猫', '岁'],
    question: {
      prompt: 'Mẹ của B làm việc ở đâu?',
      options: ['Ở bệnh viện', 'Ở cửa hàng', 'Ở trường học'],
      correctIndex: 2,
      explanation: 'B nói: "妈妈在学校工作。"'
    }
  },
  {
    id: 'read-06',
    title: 'Hỏi đường ra ga tàu điện ngầm',
    topic: 'Giao thông & Chỉ đường',
    levelNote: 'Thực tế đường phố',
    lines: [
      { speaker: 'Khách (Nam)', hanzi: '不好意思，请问地铁站在哪儿？', pinyin: 'Bù hǎoyìsi, qǐngwèn dìtiězhàn zài nǎr?', vi: 'Ngại quá, xin hỏi ga tàu điện ngầm ở đâu ạ?' },
      { speaker: 'Người dân (Nữ)', hanzi: '很近！你往前一直走，看到超市后左转。', pinyin: 'Hěn jìn! Nǐ wǎng qián yìzhí zǒu, kàndào chāoshì hòu zuǒ zhuǎn.', vi: 'Gần lắm! Bạn đi thẳng phía trước, thấy siêu thị thì rẽ trái.' },
      { speaker: 'Khách (Nam)', hanzi: '走路大概需要几分钟？', pinyin: 'Zǒulù dàgài xūyào jǐ fēnzhōng?', vi: 'Đi bộ khoảng mất mấy phút ạ?' },
      { speaker: 'Người dân (Nữ)', hanzi: '大概五分钟就到了，就在医院的对面。', pinyin: 'Dàgài wǔ fēnzhōng jiù dào le, jiù zài yīyuàn de duìmiàn.', vi: 'Khoảng 5 phút là tới, ngay đối diện bệnh viện.' },
      { speaker: 'Khách (Nam)', hanzi: '太谢谢您了！', pinyin: 'Tài xièxie nín le!', vi: 'Cảm ơn chị nhiều quá ạ!' }
    ],
    keyWords: ['地铁', '一直走', '超市', '分钟', '对面'],
    question: {
      prompt: 'Đi bộ tới ga tàu điện ngầm mất bao lâu?',
      options: ['Khoảng 15 phút', 'Khoảng 5 phút', 'Phải đi taxi mới tới'],
      correctIndex: 1,
      explanation: 'Người dân trả lời: "大概五分钟就到了。"'
    }
  },
  {
    id: 'read-07',
    title: 'Nhận cuộc gọi Shipper giao hàng Taobao',
    topic: 'Đời sống & Mua hàng',
    levelNote: 'Thực tế Trung Quốc',
    lines: [
      { speaker: 'Shipper (Nam)', hanzi: '喂，你好！请问是阮先生吗？你的快递到了！', pinyin: 'Wéi, nǐ hǎo! Qǐngwèn shì Ruǎn xiānsheng ma? Nǐ de kuàidì dào le!', vi: 'A lô chào anh! Có phải anh Nguyễn không ạ? Đơn chuyển phát của anh tới rồi!' },
      { speaker: 'Khách (Nam)', hanzi: '你好！我现在在公司上班，不在家。', pinyin: 'Nǐ hǎo! Wǒ xiànzài zài gōngsī shàngbān, bú zài jiā.', vi: 'Chào bạn! Giờ tôi đang đi làm ở công ty, không có ở nhà.' },
      { speaker: 'Shipper (Nam)', hanzi: '没问题，那我帮你放在楼下超市旁边，好吗？', pinyin: 'Méi wèntí, nà wǒ bāng nǐ fàng zài lóuxià chāoshì pángbiān, hǎo ma?', vi: 'Không sao, vậy tôi để giúp anh ở cạnh siêu thị dưới tầng nhé?' },
      { speaker: 'Khách (Nam)', hanzi: '好的，太谢谢了！辛苦了！', pinyin: 'Hǎo de, tài xièxie le! Xīnkǔ le!', vi: 'Được ạ, cảm ơn nhiều nhé! Vất vả cho bạn rồi!' }
    ],
    keyWords: ['喂', '快递', '上班', '没问题', '辛苦了'],
    question: {
      prompt: 'Tại sao anh Nguyễn không ra nhận hàng trực tiếp được?',
      options: ['Đang đi du lịch Bắc Kinh', 'Đang đi làm ở công ty', 'Đang ngủ ở nhà'],
      correctIndex: 1,
      explanation: 'Anh Nguyễn nói: "我现在在公司上班，不在家。"'
    }
  },
  {
    id: 'read-08',
    title: 'Check-in khách sạn & Hỏi mật khẩu Wi-Fi',
    topic: 'Du lịch & Khách sạn',
    levelNote: 'Thực tế du lịch',
    lines: [
      { speaker: 'Lễ tân (Nữ)', hanzi: '您好，欢迎入住！请给我看一下您的护照。', pinyin: 'Nín hǎo, huānyíng rùzhù! Qǐng gěi wǒ kàn yíxià nín de hùzhào.', vi: 'Xin chào, chào mừng nhận phòng! Xin cho tôi xem hộ chiếu của ngài ạ.' },
      { speaker: 'Khách (Nam)', hanzi: '给你。请问房间里有Wi-Fi吗？密码是多少？', pinyin: 'Gěi nǐ. Qǐngwèn fángjiān lǐ yǒu Wi-Fi ma? Mìmǎ shì duōshao?', vi: 'Của bạn đây. Xin hỏi trong phòng có Wi-Fi không? Mật khẩu là gì?' },
      { speaker: 'Lễ tân (Nữ)', hanzi: '有的，密码是88886666。您的房间在五楼。', pinyin: 'Yǒu de, mìmǎ shì bā bā bā bā liù liù liù liù. Nín de fángjiān zài wǔ lóu.', vi: 'Có ạ, mật khẩu là 88886666. Phòng của ngài ở tầng 5.' },
      { speaker: 'Khách (Nam)', hanzi: '请问明天上午几点吃早饭？', pinyin: 'Qǐngwèn míngtiān shàngwǔ jǐ diǎn chī zǎofàn?', vi: 'Xin hỏi sáng mai mấy giờ ăn sáng?' },
      { speaker: 'Lễ tân (Nữ)', hanzi: '早上七点到九点半，在一楼餐厅。', pinyin: 'Zǎoshang qī diǎn dào jiǔ diǎn bàn, zài yī lóu cāntīng.', vi: 'Từ 7 giờ đến 9 giờ rưỡi sáng, ở nhà hàng tầng 1 ạ.' }
    ],
    keyWords: ['酒店', '密码', '上午', '早上', '半'],
    question: {
      prompt: 'Bữa sáng của khách sạn phục vụ ở đâu và khung giờ nào?',
      options: ['Tầng 5, 6h–8h', 'Tầng 1, 7h–9h30 sáng', 'Không có bữa sáng'],
      correctIndex: 1,
      explanation: 'Lễ tân nói: "早上七点到九点半，在一楼餐厅。"'
    }
  },
  {
    id: 'read-09',
    title: 'Đi khám bác sĩ khi bị cảm cúm',
    topic: 'Sức khỏe & Bệnh viện',
    levelNote: 'HSK 1+ Thực tế',
    lines: [
      { speaker: 'Bác sĩ (Nam)', hanzi: '你好，你哪儿不舒服？', pinyin: 'Nǐ hǎo, nǐ nǎr bù shūfu?', vi: 'Chào bạn, bạn thấy khó chịu ở đâu?' },
      { speaker: 'Bệnh nhân (Nữ)', hanzi: '医生，我昨天淋雨了，今天头很疼，也很累。', pinyin: 'Yīshēng, wǒ zuótiān línyǔ le, jīntiān tóu hěn téng, yě hěn lèi.', vi: 'Thưa bác sĩ, hôm qua tôi bị mắc mưa, hôm nay đầu rất đau và cũng rất mệt.' },
      { speaker: 'Bác sĩ (Nam)', hanzi: '你感冒了，不太严重。多喝热水，多睡觉。', pinyin: 'Nǐ gǎnmào le, bú tài yánzhòng. Duō hē rèshuǐ, duō shuìjiào.', vi: 'Bạn bị cảm cúm rồi, không nghiêm trọng lắm. Uống nhiều nước ấm và ngủ nhiều nhé.' },
      { speaker: 'Bệnh nhân (Nữ)', hanzi: '谢谢医生！我明天可以上班吗？', pinyin: 'Xièxie yīshēng! Wǒ míngtiān kěyǐ shàngbān ma?', vi: 'Cảm ơn bác sĩ! Ngày mai tôi đi làm được không ạ?' },
      { speaker: 'Bác sĩ (Nam)', hanzi: '最好在家休息两天。', pinyin: 'Zuìhǎo zài jiā xiūxi liǎng tiān.', vi: 'Tốt nhất nên ở nhà nghỉ ngơi 2 ngày.' }
    ],
    keyWords: ['舒服', '医生', '感冒', '疼', '热', '睡觉'],
    question: {
      prompt: 'Bác sĩ khuyên bệnh nhân nên làm gì?',
      options: ['Uống trà đá và đi làm ngay', 'Uống nhiều nước ấm, ngủ nhiều và nghỉ ở nhà 2 ngày', 'Đi bệnh viện khác'],
      correctIndex: 1,
      explanation: 'Bác sĩ dặn: "多喝热水，多睡觉... 最好在家休息两天。"'
    }
  },
  {
    id: 'read-10',
    title: 'Trò chuyện cùng người bạn mới quen qua mạng',
    topic: 'Kết nối & Học tiếng Trung',
    levelNote: 'Đoạn văn HSK 1+',
    lines: [
      { speaker: 'Người kể (Nam)', hanzi: '我叫阿达，住在越南。我今年开始学习汉语。', pinyin: 'Wǒ jiào Ādá, zhù zài Yuènán. Wǒ jīnnián kāishǐ xuéxí Hànyǔ.', vi: 'Tôi tên Đạt, sống ở Việt Nam. Năm nay tôi bắt đầu học tiếng Trung.' },
      { speaker: 'Người kể (Nam)', hanzi: '虽然汉字有点儿难写，但是我觉得很有意思！', pinyin: 'Suīrán Hànzì yǒudiǎnr nán xiě, dànshì wǒ juéde hěn yǒuyìsi!', vi: 'Tuy chữ Hán hơi khó viết, nhưng tôi thấy rất thú vị!' },
      { speaker: 'Người kể (Nam)', hanzi: '我在网上认识了一位北京朋友，他每天帮我练习说话。', pinyin: 'Wǒ zài wǎngshang rènshi le yí wèi Běijīng péngyou, tā měitiān bāng wǒ liànxí shuōhuà.', vi: 'Tôi quen trên mạng một người bạn Bắc Kinh, mỗi ngày anh ấy giúp tôi luyện nói.' },
      { speaker: 'Người kể (Nam)', hanzi: '明年我想坐飞机去北京旅游，还要吃正宗的中国菜！', pinyin: 'Míngnián wǒ xiǎng zuò fēijī qù Běijīng lǚyóu, hái yào chī zhèngzōng de Zhōngguó cài!', vi: 'Năm sau tôi muốn đi máy bay sang Bắc Kinh du lịch, còn muốn ăn món Trung chuẩn vị nữa!' }
    ],
    keyWords: ['越南', '虽然', '认识', '帮', '旅游'],
    question: {
      prompt: 'Năm sau tác giả dự định làm gì?',
      options: ['Mua xe ô tô mới', 'Đi máy bay sang Bắc Kinh du lịch và ăn món Trung', 'Đi học bác sĩ'],
      correctIndex: 1,
      explanation: 'Câu cuối nêu rõ: "明年我想坐飞机去北京旅游，还要吃正宗的中国菜！"'
    }
  }
];

export const MULTI_PLATFORM_RESOURCES = [
  {
    platform: 'YouTube',
    name: 'Mandarin Click — Slow Chinese HSK 1 Stories',
    desc: 'Chuyện kể HSK 1 đọc chậm rõ chữ, có Pinyin + phụ đề song ngữ, luyện nghe đọc cực đỉnh.',
    url: 'https://www.youtube.com/results?search_query=Mandarin+Click+HSK+1+Slow+Chinese+Story',
    badge: 'Video + Audio',
  },
  {
    platform: 'Bilibili (B站)',
    name: 'HSK 1 情景对话 (Hội thoại tình huống thực tế)',
    desc: 'Nền tảng video lớn nhất Trung Quốc — xem người bản xứ diễn tình huống đời thật & bình luận danmu.',
    url: 'https://search.bilibili.com/all?keyword=HSK1%E6%83%85%E6%99%AF%E5%AF%B9%E8%AF%9D',
    badge: 'Bản xứ 100%',
  },
  {
    platform: 'The Mandarin Bean',
    name: 'Graded HSK 1 Reading & Listening Lessons',
    desc: 'Kho bài đọc phân cấp HSK 1 miễn phí có cả 2 nút nghe: Chậm (Slow) và Nhanh (Normal)!',
    url: 'https://mandarinbean.com/hsk-1-reading/',
    badge: 'Đọc Chậm/Nhanh',
  },
  {
    platform: 'Du Chinese',
    name: 'Đọc truyện ngắn HSK 1 chạm từ tra nghĩa',
    desc: 'Bài đọc minh họa đẹp theo cấp độ Newbie (HSK 1), giọng đọc chuẩn chuyên nghiệp.',
    url: 'https://duchinese.net/lessons?level=newbie',
    badge: 'Graded Reader',
  },
  {
    platform: 'Little Fox Chinese',
    name: 'Phim hoạt hình luyện nghe tiếng Trung sơ cấp',
    desc: 'Hoạt hình ngắn 2–3 phút/tập dùng từ HSK 1 lặp đi lặp lại giúp nhớ tự nhiên không áp lực.',
    url: 'https://chinese.littlefox.com/',
    badge: 'Hoạt hình',
  },
  {
    platform: 'Spotify / Podcast',
    name: 'Slow Chinese / Coffee Break Chinese',
    desc: 'Nghe thụ động lúc đi đường hoặc trước khi ngủ để tai tự ngấm ngữ điệu 4 thanh điệu.',
    url: 'https://open.spotify.com/search/HSK%201%20Chinese',
    badge: 'Podcast',
  },
];
