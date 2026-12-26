import { LessonUnit } from '../types';

// Progressive HSK 1 Curriculum — Lessons 1 to 8
export const LESSONS_PART1: LessonUnit[] = [
  {
    id: 'lesson-01',
    number: 1,
    title: 'Xin chào, Cảm ơn & Xin lỗi',
    subtitle: 'Phản xạ giao tiếp lịch sự đầu tiên — mở miệng nói chuẩn ngay ngày 1',
    themeTag: 'Giao tiếp mở đầu',
    coreVocabIds: ['hsk1-002', 'hsk1-092', 'hsk1-124', 'hsk1-125', 'hsk1-126', 'hsk1-127', 'hsk1-128', 'hsk1-129'],
    bonusVocabIds: ['bonus-044', 'bonus-001', 'bonus-045', 'bonus-009', 'bonus-008'],
    grammarIds: ['gr-05'],
    memoryFocus: 'Nhớ quy tắc biến điệu 2 thanh 3: 你好 (nǐ + hǎo) khi đọc đổi thành ní hǎo! Và 不客气 đổi thành bú kèqi vì 客 là thanh 4.',
    rightWrongTip: {
      wrong: 'Dùng 对不起 cho mọi tình huống nhỏ (lách qua người khác, hỏi đường).',
      right: 'Dùng 不好意思 (ngại quá / xin lỗi nhẹ) khi làm phiền nhẹ; 对不起 chỉ dùng khi thực sự có lỗi!',
      explain: 'Người bản xứ dùng 不好意思 hàng chục lần mỗi ngày, nghe tự nhiên và thân thiện hơn nhiều.'
    },
    dialogue: [
      { speaker: 'A (Nữ)', hanzi: '您好！不好意思，请问现在几点了？', pinyin: 'Nín hǎo! Bù hǎoyìsi, qǐngwèn xiànzài jǐ diǎn le?', vi: 'Chào ngài ạ! Ngại quá, xin hỏi bây giờ là mấy giờ rồi?' },
      { speaker: 'B (Nam)', hanzi: '现在上午九点。', pinyin: 'Xiànzài shàngwǔ jiǔ diǎn.', vi: 'Bây giờ là 9 giờ sáng.' },
      { speaker: 'A (Nữ)', hanzi: '谢谢您！', pinyin: 'Xièxie nín!', vi: 'Cảm ơn ngài nhiều ạ!' },
      { speaker: 'B (Nam)', hanzi: '不客气！再见！', pinyin: 'Bú kèqi! Zàijiàn!', vi: 'Không có gì đâu! Tạm biệt!' }
    ],
    exercises: [
      {
        id: 'l1-e1',
        type: 'listen',
        prompt: 'Nghe âm thanh và chọn nghĩa đúng:',
        audioText: '不好意思',
        options: ['Không có gì', 'Ngại quá / Xin lỗi nhẹ', 'Tạm biệt', 'Chúc ngủ ngon'],
        answer: 'Ngại quá / Xin lỗi nhẹ',
        explanation: '不好意思 (bù hǎoyìsi) = ngại quá, xin lỗi nhẹ khi làm phiền ai đó.'
      },
      {
        id: 'l1-e2',
        type: 'choice',
        prompt: 'Khi ai đó nói "谢谢你！" (Cảm ơn bạn), bạn đáp lại thế nào?',
        options: ['没关系 (Méi guānxi)', '不客气 (Bú kèqi)', '对不起 (Duìbuqǐ)', '再见 (Zàijiàn)'],
        answer: '不客气 (Bú kèqi)',
        explanation: '谢谢 đi cặp với 不客气 (đừng khách sáo); còn 对不起 đi cặp với 没关系 (không sao đâu).'
      },
      {
        id: 'l1-e3',
        type: 'truefalse',
        prompt: 'Câu sau ĐÚNG hay SAI: "Khi chào thầy giáo lớn tuổi, nói 您好 lịch sự hơn 你好."',
        options: ['ĐÚNG ✓', 'SAI ✗'],
        answer: 'ĐÚNG ✓',
        explanation: '您 (nín) gồm chữ 你 đặt trên trái tim 心 → thể hiện sự kính trọng!'
      },
      {
        id: 'l1-e4',
        type: 'scramble',
        prompt: 'Ghép thành câu: "Xin lỗi, không sao đâu."',
        tokens: ['没关系', '，', '对不起'],
        answer: '对不起，没关系',
        explanation: '对不起 (xin lỗi) → 没关系 (không sao đâu).'
      }
    ]
  },
  {
    id: 'lesson-02',
    number: 2,
    title: 'Bạn tên là gì? Người nước nào?',
    subtitle: 'Giới thiệu bản thân, quốc tịch và hỏi tên lịch sự',
    themeTag: 'Tự giới thiệu',
    coreVocabIds: ['hsk1-001', 'hsk1-003', 'hsk1-004', 'hsk1-005', 'hsk1-011', 'hsk1-028', 'hsk1-060', 'hsk1-073', 'hsk1-016', 'hsk1-101', 'hsk1-008'],
    bonusVocabIds: ['bonus-036', 'bonus-046', 'bonus-048', 'bonus-004'],
    grammarIds: ['gr-01', 'gr-06', 'gr-07'],
    memoryFocus: 'Mẹo phân biệt 他 (anh ấy - bộ Nhân 亻) và 她 (cô ấy - bộ Nữ 女): đọc giống hệt nhau là tā, chỉ khác mặt chữ! Và 哪 (nào - có miệng 口 để hỏi) vs 那 (kia).',
    rightWrongTip: {
      wrong: '你叫什么名字吗？ (Lạm dụng thêm 吗)',
      right: '你叫什么名字？ (Bỏ 吗 đi!)',
      explain: 'Câu đã có từ để hỏi 什么 (gì) thì tuyệt đối KHÔNG gắn 吗 ở cuối câu.'
    },
    dialogue: [
      { speaker: 'A (Nam)', hanzi: '你好！请问您贵姓？', pinyin: 'Nǐ hǎo! Qǐngwèn nín guìxìng?', vi: 'Chào bạn! Xin hỏi quý danh (họ) của bạn?' },
      { speaker: 'B (Nữ)', hanzi: '我姓阮，叫阿达。我是越南人，你呢？', pinyin: 'Wǒ xìng Ruǎn, jiào Ādá. Wǒ shì Yuènán rén, nǐ ne?', vi: 'Tôi họ Nguyễn, tên Đạt. Tôi là người Việt Nam, còn bạn?' },
      { speaker: 'A (Nam)', hanzi: '我叫李明，我是中国人。很高兴认识你！', pinyin: 'Wǒ jiào Lǐ Míng, wǒ shì Zhōngguó rén. Hěn gāoxìng rènshi nǐ!', vi: 'Tôi tên Lý Minh, tôi là người Trung Quốc. Rất vui được quen bạn!' }
    ],
    exercises: [
      {
        id: 'l2-e1',
        type: 'listen',
        prompt: 'Nghe câu nói và chọn đúng nội dung:',
        audioText: '你是哪国人',
        options: ['Bạn tên là gì?', 'Bạn là người nước nào?', 'Bạn sống ở đâu?', 'Anh ấy là ai?'],
        answer: 'Bạn là người nước nào?',
        explanation: '你是哪国人？(Nǐ shì nǎ guó rén?) = Bạn là người nước nào?'
      },
      {
        id: 'l2-e2',
        type: 'scramble',
        prompt: 'Sắp xếp thành câu: "Tôi là người Việt Nam."',
        tokens: ['越南人', '我', '是'],
        answer: '我是越南人',
        explanation: 'Chủ ngữ (我) + 是 + Quốc tịch (越南人).'
      },
      {
        id: 'l2-e3',
        type: 'choice',
        prompt: 'Chọn chữ ĐÚNG để hỏi "Bạn là người nước NÀO?":',
        options: ['那 (nà)', '哪 (nǎ)', '呢 (ne)', '吗 (ma)'],
        answer: '哪 (nǎ)',
        explanation: '哪 có bộ Khẩu (口) bên trái để hỏi "nào".'
      },
      {
        id: 'l2-e4',
        type: 'truefalse',
        prompt: 'Câu "我不是中国人，我是越南人。" ĐÚNG hay SAI?',
        options: ['ĐÚNG ✓', 'SAI ✗'],
        answer: 'ĐÚNG ✓',
        explanation: 'Phủ định của 是 là 不是 (đọc biến điệu búshì). Câu hoàn toàn chính xác!'
      }
    ]
  },
  {
    id: 'lesson-03',
    number: 3,
    title: 'Gia đình, Bạn bè & Nghề nghiệp',
    subtitle: 'Kể vanh vách về từng thành viên gia đình & công việc',
    themeTag: 'Gia đình & Con người',
    coreVocabIds: ['hsk1-029', 'hsk1-017', 'hsk1-018', 'hsk1-019', 'hsk1-020', 'hsk1-021', 'hsk1-022', 'hsk1-023', 'hsk1-024', 'hsk1-025'],
    bonusVocabIds: ['bonus-061', 'bonus-062', 'bonus-063', 'bonus-064', 'bonus-065', 'bonus-066', 'bonus-067', 'bonus-049'],
    grammarIds: ['gr-03', 'gr-13'],
    memoryFocus: 'Chiết tự chữ 家 (nhà): mái nhà 宀 + con lợn 豕. Phân biệt 同学 (bạn cùng học) vs 同事 (bạn cùng làm / đồng nghiệp)!',
    rightWrongTip: {
      wrong: '老师王 / 书的我 (Đặt ngược trật tự giống tiếng Việt)',
      right: '王老师 (Thầy Vương) / 我的书 (Sách của tôi)',
      explain: 'Trong tiếng Trung, Họ đặt TRƯỚC chức danh, và Chủ sở hữu đặt TRƯỚC 的 + Danh từ!'
    },
    dialogue: [
      { speaker: 'A (Nữ)', hanzi: '你家有几口人？', pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Nhà bạn có mấy người?' },
      { speaker: 'B (Nam)', hanzi: '我家有五口人：爸爸、妈妈、哥哥、妹妹和我。', pinyin: 'Wǒ jiā yǒu wǔ kǒu rén: bàba, māma, gēge, mèimei hé wǒ.', vi: 'Nhà tôi có 5 người: bố, mẹ, anh trai, em gái và tôi.' },
      { speaker: 'A (Nữ)', hanzi: '你哥哥做什么工作？', pinyin: 'Nǐ gēge zuò shénme gōngzuò?', vi: 'Anh trai bạn làm nghề gì?' },
      { speaker: 'B (Nam)', hanzi: '他在一家公司当工程师。', pinyin: 'Tā zài yì jiā gōngsī dāng gōngchéngshī.', vi: 'Anh ấy làm kỹ sư ở một công ty.' }
    ],
    exercises: [
      {
        id: 'l3-e1',
        type: 'listen',
        prompt: 'Nghe và chọn đúng người thân được nhắc đến:',
        audioText: '我姐姐是医生',
        options: ['Mẹ tôi là bác sĩ', 'Chị gái tôi là bác sĩ', 'Em gái tôi là giáo viên', 'Anh trai tôi là kỹ sư'],
        answer: 'Chị gái tôi là bác sĩ',
        explanation: '姐姐 (jiějie) = chị gái; 医生 (yīshēng) = bác sĩ.'
      },
      {
        id: 'l3-e2',
        type: 'choice',
        prompt: 'Lượng từ nào chuẩn nhất khi đếm số người trong gia đình (你家有几___人)?',
        options: ['本 (běn)', '口 (kǒu)', '辆 (liàng)', '张 (zhāng)'],
        answer: '口 (kǒu)',
        explanation: '口 (khẩu - nhân khẩu) dùng riêng để đếm thành viên trong gia đình.'
      },
      {
        id: 'l3-e3',
        type: 'truefalse',
        prompt: 'Câu "我不有弟弟" (Tôi không có em trai) ĐÚNG hay SAI?',
        options: ['ĐÚNG ✓', 'SAI ✗'],
        answer: 'SAI ✗',
        explanation: 'Phủ định của 有 LUÔN LÀ 没有 → 我没有弟弟!'
      },
      {
        id: 'l3-e4',
        type: 'scramble',
        prompt: 'Ghép thành câu: "Anh ấy là đồng nghiệp của tôi."',
        tokens: ['同事', '他', '我的', '是'],
        answer: '他是我的同事',
        explanation: 'Chủ ngữ (他) + 是 + Định ngữ (我的) + Danh từ (同事).'
      }
    ]
  },
  {
    id: 'lesson-04',
    number: 4,
    title: 'Con số 0 → 10.000 & Hỏi Tuổi',
    subtitle: 'Làm chủ hệ đếm, biến điệu số 1, bẫy 二 vs 两 và cách hỏi tuổi tinh tế',
    themeTag: 'Số đếm & Lượng từ',
    coreVocabIds: ['hsk1-040', 'hsk1-030', 'hsk1-031', 'hsk1-032', 'hsk1-033', 'hsk1-034', 'hsk1-035', 'hsk1-036', 'hsk1-037', 'hsk1-038', 'hsk1-039', 'hsk1-012', 'hsk1-013', 'hsk1-044', 'hsk1-041'],
    bonusVocabIds: ['bonus-038', 'bonus-019', 'bonus-074', 'bonus-073'],
    grammarIds: ['gr-16'],
    memoryFocus: 'Nhớ hệ Vạn (万 = 10.000): tiếng Trung đếm theo cụm 4 số 0 (không phải 3 số 0 như tiếng Việt)! 10.000 = 一万, 50.000 = 五万.',
    rightWrongTip: {
      wrong: '我今年是二十岁 / 二个朋友',
      right: '我今年二十岁 (Bỏ 是!) / 两个朋友 (Dùng 两!)',
      explain: 'Nói tuổi không cần 是; đứng trước lượng từ 个 dùng 两 (không dùng 二).'
    },
    dialogue: [
      { speaker: 'A (Nữ)', hanzi: '你女儿今年几岁了？', pinyin: 'Nǐ nǚ’ér jīnnián jǐ suì le?', vi: 'Con gái bạn năm nay mấy tuổi rồi?' },
      { speaker: 'B (Nam)', hanzi: '她今年六岁了。你今年多大？', pinyin: 'Tā jīnnián liù suì le. Nǐ jīnnián duō dà?', vi: 'Bé năm nay 6 tuổi rồi. Còn bạn năm nay bao nhiêu tuổi?' },
      { speaker: 'A (Nữ)', hanzi: '我今年二十五岁。', pinyin: 'Wǒ jīnnián èrshíwǔ suì.', vi: 'Tôi năm nay 25 tuổi.' }
    ],
    exercises: [
      {
        id: 'l4-e1',
        type: 'listen',
        prompt: 'Nghe con số và chọn đáp án đúng:',
        audioText: '三十八',
        options: ['28', '38', '83', '48'],
        answer: '38',
        explanation: '三十八 (sānshíbā) = 30 + 8 = 38.'
      },
      {
        id: 'l4-e2',
        type: 'choice',
        prompt: 'Nói "10.000" trong tiếng Trung thế nào cho đúng?',
        options: ['十千 (shí qiān)', '一万 (yí wàn)', '一百百 (yì bǎi bǎi)', '十百 (shí bǎi)'],
        answer: '一万 (yí wàn)',
        explanation: 'Tiếng Trung có đơn vị 万 (vạn = 10.000), không bao giờ nói 十千!'
      },
      {
        id: 'l4-e3',
        type: 'choice',
        prompt: 'Hỏi tuổi một em bé 5 tuổi dùng câu nào tự nhiên nhất?',
        options: ['你几岁了？', '你多少岁？', '你几号？', '你几点？'],
        answer: '你几岁了？',
        explanation: '几岁 dùng hỏi trẻ em dưới 10 tuổi; người lớn dùng 你多大 (duō dà).'
      },
      {
        id: 'l4-e4',
        type: 'truefalse',
        prompt: 'Cụm từ "第二课" (Bài thứ hai) dùng 二 thay vì 两 là ĐÚNG hay SAI?',
        options: ['ĐÚNG ✓', 'SAI ✗'],
        answer: 'ĐÚNG ✓',
        explanation: 'Số thứ tự (第...) luôn dùng 二 (第二), KHÔNG dùng 两!'
      }
    ]
  },
  {
    id: 'lesson-05',
    number: 5,
    title: 'Ngày, Tháng, Năm & Thứ trong tuần',
    subtitle: 'Đặt lịch hẹn, nói sinh nhật không bao giờ nhầm thứ tiếng Trung!',
    themeTag: 'Lịch & Thời gian',
    coreVocabIds: ['hsk1-046', 'hsk1-047', 'hsk1-048', 'hsk1-049', 'hsk1-050', 'hsk1-051', 'hsk1-052'],
    bonusVocabIds: ['bonus-068', 'bonus-070', 'bonus-072'],
    grammarIds: ['gr-09'],
    memoryFocus: 'Công thức chống nhầm Thứ: Thứ tiếng Việt - 1 = Số tiếng Trung! Thứ Hai = 星期一, Thứ Bảy = 星期六, Chủ Nhật = 星期天 / 星期日.',
    rightWrongTip: {
      wrong: '今天是26号12月2026年 (Xếp từ nhỏ đến lớn như tiếng Việt)',
      right: '今天是2026年12月26号 (Lớn → Nhỏ: Năm → Tháng → Ngày)',
      explain: 'Tiếng Trung luôn sắp xếp thời gian từ đơn vị LỚN nhất đến NHỎ nhất!'
    },
    dialogue: [
      { speaker: 'A (Nam)', hanzi: '请问，今天几月几号？星期几？', pinyin: 'Qǐngwèn, jīntiān jǐ yuè jǐ hào? Xīngqījǐ?', vi: 'Xin hỏi hôm nay ngày mấy tháng mấy? Thứ mấy?' },
      { speaker: 'B (Nữ)', hanzi: '今天十二月二十六号，星期六！', pinyin: 'Jīntiān shí’èr yuè èrshíliù hào, xīngqīliù!', vi: 'Hôm nay là ngày 26 tháng 12, thứ Bảy!' },
      { speaker: 'A (Nam)', hanzi: '明天是我的生日！', pinyin: 'Míngtiān shì wǒ de shēngrì!', vi: 'Ngày mai là sinh nhật của tôi đấy!' },
      { speaker: 'B (Nữ)', hanzi: '真的吗？提前祝你生日快乐！', pinyin: 'Zhēn de ma? Tíqián zhù nǐ shēngrì kuàilè!', vi: 'Thật à? Chúc mừng sinh nhật sớm nhé!' }
    ],
    exercises: [
      {
        id: 'l5-e1',
        type: 'listen',
        prompt: 'Nghe và chọn đúng thứ trong tuần:',
        audioText: '星期四',
        options: ['Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Ba'],
        answer: 'Thứ Năm',
        explanation: '星期四 (số 4 + 1 = Thứ Năm tiếng Việt)!'
      },
      {
        id: 'l5-e2',
        type: 'choice',
        prompt: 'Cách nói "Năm ngoái" đúng là gì?',
        options: ['昨年 (zuónián)', '去年 (qùnián)', '前年 (qiánnián)', '明年 (míngnián)'],
        answer: '去年 (qùnián)',
        explanation: 'Hôm qua là 昨天, nhưng Năm ngoái phải là 去年 (khứ niên)!'
      },
      {
        id: 'l5-e3',
        type: 'scramble',
        prompt: 'Sắp xếp đúng thứ tự: "Ngày 1 tháng 5 năm 2026"',
        tokens: ['一号', '五月', '二零二六年'],
        answer: '二零二六年五月一号',
        explanation: 'Luôn theo trật tự Lớn → Nhỏ: Năm (年) → Tháng (月) → Ngày (号).'
      },
      {
        id: 'l5-e4',
        type: 'truefalse',
        prompt: 'Câu "星期日 và 星期天 đều có nghĩa là Chủ Nhật" ĐÚNG hay SAI?',
        options: ['ĐÚNG ✓', 'SAI ✗'],
        answer: 'ĐÚNG ✓',
        explanation: '星期天 dùng trong khẩu ngữ hàng ngày, 星期日 dùng trong văn viết/lịch.'
      }
    ]
  },
  {
    id: 'lesson-06',
    number: 6,
    title: 'Giờ giấc & Lịch trình 1 ngày',
    subtitle: 'Nói giờ chính xác, kể thời khóa biểu sáng – trưa – chiều – tối',
    themeTag: 'Sinh hoạt hằng ngày',
    coreVocabIds: ['hsk1-056', 'hsk1-057', 'hsk1-058', 'hsk1-053', 'hsk1-054', 'hsk1-055', 'hsk1-059', 'hsk1-082', 'hsk1-077', 'hsk1-078'],
    bonusVocabIds: ['bonus-069', 'bonus-071', 'bonus-073', 'bonus-072'],
    grammarIds: ['gr-04', 'gr-09'],
    memoryFocus: 'Bộ 5 buổi trong ngày: 早上 (sáng sớm) → 上午 (sáng) → 中午 (trưa) → 下午 (chiều) → 晚上 (tối). Luôn nói 两点 (2 giờ), cấm nói 二点!',
    rightWrongTip: {
      wrong: '我睡觉晚上十一点。 (Đưa thời gian ra cuối câu như tiếng Anh)',
      right: '我晚上十一点睡觉。 (Thời gian đứng TRƯỚC động từ!)',
      explain: 'Trạng ngữ thời gian luôn đặt ngay đầu câu hoặc ngay sau Chủ ngữ.'
    },
    dialogue: [
      { speaker: 'A (Nữ)', hanzi: '你每天几点起床？', pinyin: 'Nǐ měitiān jǐ diǎn qǐchuáng?', vi: 'Mỗi ngày bạn thức dậy lúc mấy giờ?' },
      { speaker: 'B (Nam)', hanzi: '我早上七点起床，八点半上班。', pinyin: 'Wǒ zǎoshang qī diǎn qǐchuáng, bā diǎn bàn shàngbān.', vi: 'Tôi dậy lúc 7 giờ sáng, 8 giờ rưỡi đi làm.' },
      { speaker: 'A (Nữ)', hanzi: '你下午几点下班？', pinyin: 'Nǐ xiàwǔ jǐ diǎn xiàbān?', vi: 'Chiều mấy giờ bạn tan làm?' },
      { speaker: 'B (Nam)', hanzi: '下午五点半。晚上我学习汉语。', pinyin: 'Xiàwǔ wǔ diǎn bàn. Wǎnshang wǒ xuéxí Hànyǔ.', vi: '5 giờ rưỡi chiều. Buổi tối tôi học tiếng Trung.' }
    ],
    exercises: [
      {
        id: 'l6-e1',
        type: 'listen',
        prompt: 'Nghe giờ và chọn đồng hồ đúng:',
        audioText: '两点半',
        options: ['12:30', '02:30', '02:15', '03:30'],
        answer: '02:30',
        explanation: '两点半 (liǎng diǎn bàn) = 2 giờ rưỡi (02:30).'
      },
      {
        id: 'l6-e2',
        type: 'choice',
        prompt: '"3 giờ 15 phút" nói thế nào ngắn gọn nhất?',
        options: ['三点半', '三点一刻', '差一刻三点', '三分钟'],
        answer: '三点一刻',
        explanation: '一刻 (yí kè) = 15 phút. 三点一刻 = 3 giờ 15.'
      },
      {
        id: 'l6-e3',
        type: 'scramble',
        prompt: 'Ghép thành câu: "Tối nay 10 giờ tôi đi ngủ."',
        tokens: ['睡觉', '十点', '我', '晚上'],
        answer: '我晚上十点睡觉',
        explanation: 'Chủ ngữ (我) + Buổi (晚上) + Giờ (十点) + Động từ (睡觉).'
      },
      {
        id: 'l6-e4',
        type: 'truefalse',
        prompt: 'Cụm "请等我十分" (Xin đợi tôi 10 phút) ĐÚNG hay SAI?',
        options: ['ĐÚNG ✓', 'SAI ✗'],
        answer: 'SAI ✗',
        explanation: 'Khoảng thời gian (10 phút) bắt buộc dùng 分钟 → 请等我十分钟!'
      }
    ]
  },
  {
    id: 'lesson-07',
    number: 7,
    title: 'Ăn uống, Gọi món & Trà sữa',
    subtitle: 'Tự tin bước vào nhà hàng Trung Quốc gọi món, dặn không cay & tính tiền',
    themeTag: 'Ẩm thực thực chiến',
    coreVocabIds: ['hsk1-074', 'hsk1-075', 'hsk1-113', 'hsk1-114', 'hsk1-115', 'hsk1-116', 'hsk1-117', 'hsk1-118', 'hsk1-106', 'hsk1-119'],
    bonusVocabIds: ['bonus-024', 'bonus-025', 'bonus-026', 'bonus-027', 'bonus-028', 'bonus-029', 'bonus-030', 'bonus-031', 'bonus-055', 'bonus-056', 'bonus-057', 'bonus-058'],
    grammarIds: ['gr-14'],
    memoryFocus: 'Nhìn bộ Thực (饣) ở 饭, 馆, 饺 là biết đồ ăn! Nhìn bộ Khẩu (口) ở 吃, 喝 là hành động miệng! Cẩn thận 喝 (uống - 口) vs 渴 (khát - 氵).',
    rightWrongTip: {
      wrong: '我要喝一个茶 / 我不吃辣的菜很',
      right: '我要一杯茶 (Dùng lượng từ 杯!) / 我不能吃辣 (Không ăn được cay)',
      explain: 'Đồ uống dùng lượng từ 杯 (ly) hoặc 瓶 (chai), đồ ăn bát dùng 碗 (tô/bát).'
    },
    dialogue: [
      { speaker: 'Phục vụ (Nữ)', hanzi: '你好！请问想吃点儿什么？', pinyin: 'Nǐ hǎo! Qǐngwèn xiǎng chī diǎnr shénme?', vi: 'Chào bạn! Xin hỏi muốn ăn chút gì ạ?' },
      { speaker: 'Khách (Nam)', hanzi: '请给我菜单。我要一碗牛肉面和一盘饺子。', pinyin: 'Qǐng gěi wǒ càidān. Wǒ yào yì wǎn niúròumiàn hé yì pán jiǎozi.', vi: 'Cho tôi xem menu. Tôi lấy 1 tô mì bò và 1 đĩa sủi cảo.' },
      { speaker: 'Phục vụ (Nữ)', hanzi: '喝什么？有热茶和冰奶茶。', pinyin: 'Hē shénme? Yǒu rèchá hé bīng nǎichá.', vi: 'Uống gì ạ? Có trà nóng và trà sữa đá.' },
      { speaker: 'Khách (Nam)', hanzi: '来一杯冰奶茶，少冰半糖。对了，我不吃辣！', pinyin: 'Lái yì bēi bīng nǎichá, shǎo bīng bàn táng. Duìle, wǒ bù chī là!', vi: 'Cho 1 ly trà sữa đá, ít đá nửa đường. À, tôi không ăn cay nhé!' }
    ],
    exercises: [
      {
        id: 'l7-e1',
        type: 'listen',
        prompt: 'Nghe yêu cầu order trà sữa và chọn đúng ý:',
        audioText: '少冰半糖',
        options: ['Nhiều đá nhiều đường', 'Ít đá nửa đường', 'Không đá không đường', 'Trà nóng không đường'],
        answer: 'Ít đá nửa đường',
        explanation: '少冰 (ít đá) + 半糖 (nửa đường).'
      },
      {
        id: 'l7-e2',
        type: 'choice',
        prompt: 'Ăn xong muốn gọi nhân viên tính tiền, bạn hô to câu nào?',
        options: ['菜单！(Càidān!)', '买单！(Mǎidān!)', '打包！(Dǎbāo!)', '慢走！(Mànzǒu!)'],
        answer: '买单！(Mǎidān!)',
        explanation: '买单 = tính tiền; 打包 = gói mang về; 菜单 = thực đơn.'
      },
      {
        id: 'l7-e3',
        type: 'choice',
        prompt: 'Cả hai chữ 喝 (hē) và 渴 (kě) viết gần giống nhau. Chữ nào nghĩa là "UỐNG"?',
        options: ['喝 (có bộ Khẩu 口)', '渴 (có 3 chấm Thủy 氵)'],
        answer: '喝 (có bộ Khẩu 口)',
        explanation: 'Uống bằng MIỆNG → 喝 (口); Khát vì thiếu NƯỚC → 渴 (氵)!'
      },
      {
        id: 'l7-e4',
        type: 'scramble',
        prompt: 'Ghép thành câu: "Cho tôi một đôi đũa."',
        tokens: ['一双筷子', '给我', '请'],
        answer: '请给我一双筷子',
        explanation: '请 (xin) + 给我 (cho tôi) + 一双筷子 (một đôi đũa).'
      }
    ]
  },
  {
    id: 'lesson-08',
    number: 8,
    title: 'Mua sắm, Mặc cả & Quét mã QR',
    subtitle: 'Hỏi giá, giảm giá 打折, thử đồ và thanh toán thực tế',
    themeTag: 'Mua sắm & Tài chính',
    coreVocabIds: ['hsk1-079', 'hsk1-121', 'hsk1-120', 'hsk1-043', 'hsk1-105', 'hsk1-122', 'hsk1-093', 'hsk1-094', 'hsk1-095', 'hsk1-096'],
    bonusVocabIds: ['bonus-051', 'bonus-020', 'bonus-021', 'bonus-022', 'bonus-023', 'bonus-052', 'bonus-053', 'bonus-054', 'bonus-087'],
    grammarIds: ['gr-15'],
    memoryFocus: 'Nhớ bẫy giảm giá Trung Quốc: 打八折 = trả 80% (tức là giảm 20%)! 打七折 = giảm 30%! Đừng hiểu nhầm là giảm 80% nhé!',
    rightWrongTip: {
      wrong: '这件衣服不太贵了。(Gắn 了 trong câu phủ định 不太)',
      right: '这件衣服太贵了！(Khẳng định có 了) | 这件衣服不太贵。(Phủ định BỎ 了)',
      explain: 'Khẳng định dùng 太...了; Phủ định dùng 不太 + Tính từ (bỏ 了).'
    },
    dialogue: [
      { speaker: 'Khách (Nữ)', hanzi: '老板，这件红色的衣服多少钱？', pinyin: 'Lǎobǎn, zhè jiàn hóngsè de yīfu duōshao qián?', vi: 'Chủ quán ơi, chiếc áo màu đỏ này bao nhiêu tiền?' },
      { speaker: 'Chủ quán (Nam)', hanzi: '一百块钱，今天打八折，只要八十块！', pinyin: 'Yìbǎi kuài qián, jīntiān dǎ bā zhé, zhǐ yào bāshí kuài!', vi: '100 tệ, hôm nay giảm 20%, chỉ còn 80 tệ thôi!' },
      { speaker: 'Khách (Nữ)', hanzi: '我可以试一下吗？便宜一点儿吧，七十块！', pinyin: 'Wǒ kěyǐ shì yíxià ma? Piányi yìdiǎnr ba, qīshí kuài!', vi: 'Tôi thử chút được không? Bớt chút đi, 70 tệ nhé!' },
      { speaker: 'Chủ quán (Nam)', hanzi: '行，七十块！你扫我微信吧。', pinyin: 'Xíng, qīshí kuài! Nǐ sǎo wǒ Wēixìn ba.', vi: 'Được, 70 tệ! Bạn quét WeChat tôi nhé.' }
    ],
    exercises: [
      {
        id: 'l8-e1',
        type: 'listen',
        prompt: 'Nghe câu mặc cả và chọn nghĩa đúng:',
        audioText: '太贵了，便宜一点儿吧',
        options: ['Rẻ quá, tôi mua hết!', 'Đắt quá, giảm rẻ chút đi!', 'Áo này hơi nhỏ', 'Tôi không mang tiền mặt'],
        answer: 'Đắt quá, giảm rẻ chút đi!',
        explanation: '太贵了 (đắt quá) + 便宜一点儿吧 (rẻ một chút đi).'
      },
      {
        id: 'l8-e2',
        type: 'choice',
        prompt: 'Cửa hàng treo biển "打七折" cho món đồ 100 tệ. Bạn phải trả bao nhiêu tệ?',
        options: ['30 tệ', '70 tệ', '7 tệ', '93 tệ'],
        answer: '70 tệ',
        explanation: '打七折 = thanh toán 7 phần (70% giá gốc = 70 tệ, giảm 30%).'
      },
      {
        id: 'l8-e3',
        type: 'choice',
        prompt: 'Phân biệt mặt chữ: 买 (mǎi) và 卖 (mài). Chữ nào nghĩa là "BÁN"?',
        options: ['买 (không có chữ 十 trên đầu)', '卖 (có chữ 十 trên đầu)'],
        answer: '卖 (có chữ 十 trên đầu)',
        explanation: '卖 (mài - bán) có thêm chữ 十 trên đầu tượng trưng cho hàng hóa đem đi bán.'
      },
      {
        id: 'l8-e4',
        type: 'truefalse',
        prompt: 'Câu "这个苹果不太贵了" ĐÚNG hay SAI?',
        options: ['ĐÚNG ✓', 'SAI ✗'],
        answer: 'SAI ✗',
        explanation: 'Phủ định 不太 không đi với 了 → 这个苹果不太贵.'
      }
    ]
  }
];
