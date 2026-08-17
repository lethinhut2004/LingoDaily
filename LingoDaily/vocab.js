const WORDS = [{"word": "你好", "pinyin": "nǐ hǎo", "meaning": "xin chào", "example": "你好，我叫小美。", "examplePinyin": "Nǐ hǎo, wǒ jiào Xiǎoměi.", "exampleVi": "Xin chào, mình tên là Tiểu Mỹ."}, {"word": "我", "pinyin": "wǒ", "meaning": "tôi, mình", "example": "我是学生。", "examplePinyin": "Wǒ shì xuéshēng.", "exampleVi": "Mình là học sinh."}, {"word": "你", "pinyin": "nǐ", "meaning": "bạn", "example": "你好吗？", "examplePinyin": "Nǐ hǎo ma?", "exampleVi": "Bạn khỏe không?"}, {"word": "他", "pinyin": "tā", "meaning": "anh ấy, ông ấy", "example": "他是老师。", "examplePinyin": "Tā shì lǎoshī.", "exampleVi": "Anh ấy là giáo viên."}, {"word": "她", "pinyin": "tā", "meaning": "cô ấy, bà ấy", "example": "她是我的朋友。", "examplePinyin": "Tā shì wǒ de péngyou.", "exampleVi": "Cô ấy là bạn của tôi."}, {"word": "我们", "pinyin": "wǒmen", "meaning": "chúng tôi, chúng ta", "example": "我们一起学习。", "examplePinyin": "Wǒmen yìqǐ xuéxí.", "exampleVi": "Chúng ta cùng học."}, {"word": "你们", "pinyin": "nǐmen", "meaning": "các bạn", "example": "你们好！", "examplePinyin": "Nǐmen hǎo!", "exampleVi": "Chào các bạn!"}, {"word": "他们", "pinyin": "tāmen", "meaning": "họ", "example": "他们都是学生。", "examplePinyin": "Tāmen dōu shì xuéshēng.", "exampleVi": "Họ đều là học sinh."}, {"word": "好", "pinyin": "hǎo", "meaning": "tốt, khỏe", "example": "今天很好。", "examplePinyin": "Jīntiān hěn hǎo.", "exampleVi": "Hôm nay rất tốt."}, {"word": "是", "pinyin": "shì", "meaning": "là", "example": "我是越南人。", "examplePinyin": "Wǒ shì Yuènán rén.", "exampleVi": "Tôi là người Việt Nam."}, {"word": "不", "pinyin": "bù", "meaning": "không", "example": "我不喝咖啡。", "examplePinyin": "Wǒ bù hē kāfēi.", "exampleVi": "Tôi không uống cà phê."}, {"word": "有", "pinyin": "yǒu", "meaning": "có", "example": "我有一个朋友。", "examplePinyin": "Wǒ yǒu yí ge péngyou.", "exampleVi": "Tôi có một người bạn."}, {"word": "没有", "pinyin": "méiyǒu", "meaning": "không có", "example": "我没有钱。", "examplePinyin": "Wǒ méiyǒu qián.", "exampleVi": "Tôi không có tiền."}, {"word": "人", "pinyin": "rén", "meaning": "người", "example": "这里有很多人。", "examplePinyin": "Zhèlǐ yǒu hěn duō rén.", "exampleVi": "Ở đây có rất nhiều người."}, {"word": "名字", "pinyin": "míngzi", "meaning": "tên", "example": "你叫什么名字？", "examplePinyin": "Nǐ jiào shénme míngzi?", "exampleVi": "Bạn tên là gì?"}, {"word": "叫", "pinyin": "jiào", "meaning": "gọi, tên là", "example": "我叫李明。", "examplePinyin": "Wǒ jiào Lǐ Míng.", "exampleVi": "Tôi tên là Lý Minh."}, {"word": "学生", "pinyin": "xuéshēng", "meaning": "học sinh, sinh viên", "example": "我是学生。", "examplePinyin": "Wǒ shì xuéshēng.", "exampleVi": "Tôi là sinh viên."}, {"word": "老师", "pinyin": "lǎoshī", "meaning": "giáo viên", "example": "老师好！", "examplePinyin": "Lǎoshī hǎo!", "exampleVi": "Em chào thầy/cô!"}, {"word": "朋友", "pinyin": "péngyou", "meaning": "bạn bè", "example": "她是我的朋友。", "examplePinyin": "Tā shì wǒ de péngyou.", "exampleVi": "Cô ấy là bạn của tôi."}, {"word": "家", "pinyin": "jiā", "meaning": "nhà, gia đình", "example": "我在家学习。", "examplePinyin": "Wǒ zài jiā xuéxí.", "exampleVi": "Tôi học ở nhà."}, {"word": "学校", "pinyin": "xuéxiào", "meaning": "trường học", "example": "学校很大。", "examplePinyin": "Xuéxiào hěn dà.", "exampleVi": "Trường học rất lớn."}, {"word": "学习", "pinyin": "xuéxí", "meaning": "học, học tập", "example": "我学习汉语。", "examplePinyin": "Wǒ xuéxí Hànyǔ.", "exampleVi": "Tôi học tiếng Trung."}, {"word": "汉语", "pinyin": "Hànyǔ", "meaning": "tiếng Trung", "example": "我喜欢汉语。", "examplePinyin": "Wǒ xǐhuan Hànyǔ.", "exampleVi": "Tôi thích tiếng Trung."}, {"word": "说", "pinyin": "shuō", "meaning": "nói", "example": "请说慢一点。", "examplePinyin": "Qǐng shuō màn yìdiǎn.", "exampleVi": "Xin hãy nói chậm một chút."}, {"word": "听", "pinyin": "tīng", "meaning": "nghe", "example": "我喜欢听音乐。", "examplePinyin": "Wǒ xǐhuan tīng yīnyuè.", "exampleVi": "Tôi thích nghe nhạc."}, {"word": "看", "pinyin": "kàn", "meaning": "xem, nhìn, đọc", "example": "我看书。", "examplePinyin": "Wǒ kàn shū.", "exampleVi": "Tôi đọc sách."}, {"word": "书", "pinyin": "shū", "meaning": "sách", "example": "这是我的书。", "examplePinyin": "Zhè shì wǒ de shū.", "exampleVi": "Đây là sách của tôi."}, {"word": "吃", "pinyin": "chī", "meaning": "ăn", "example": "你吃饭了吗？", "examplePinyin": "Nǐ chīfàn le ma?", "exampleVi": "Bạn ăn cơm chưa?"}, {"word": "喝", "pinyin": "hē", "meaning": "uống", "example": "我喝水。", "examplePinyin": "Wǒ hē shuǐ.", "exampleVi": "Tôi uống nước."}, {"word": "水", "pinyin": "shuǐ", "meaning": "nước", "example": "请给我水。", "examplePinyin": "Qǐng gěi wǒ shuǐ.", "exampleVi": "Làm ơn cho tôi nước."}, {"word": "茶", "pinyin": "chá", "meaning": "trà", "example": "我喜欢喝茶。", "examplePinyin": "Wǒ xǐhuan hē chá.", "exampleVi": "Tôi thích uống trà."}, {"word": "咖啡", "pinyin": "kāfēi", "meaning": "cà phê", "example": "咖啡很好喝。", "examplePinyin": "Kāfēi hěn hǎohē.", "exampleVi": "Cà phê rất ngon."}, {"word": "今天", "pinyin": "jīntiān", "meaning": "hôm nay", "example": "今天是星期一。", "examplePinyin": "Jīntiān shì xīngqīyī.", "exampleVi": "Hôm nay là thứ Hai."}, {"word": "明天", "pinyin": "míngtiān", "meaning": "ngày mai", "example": "明天见！", "examplePinyin": "Míngtiān jiàn!", "exampleVi": "Hẹn gặp ngày mai!"}, {"word": "昨天", "pinyin": "zuótiān", "meaning": "hôm qua", "example": "昨天很忙。", "examplePinyin": "Zuótiān hěn máng.", "exampleVi": "Hôm qua rất bận."}, {"word": "现在", "pinyin": "xiànzài", "meaning": "bây giờ", "example": "现在几点？", "examplePinyin": "Xiànzài jǐ diǎn?", "exampleVi": "Bây giờ là mấy giờ?"}, {"word": "什么", "pinyin": "shénme", "meaning": "cái gì", "example": "这是什么？", "examplePinyin": "Zhè shì shénme?", "exampleVi": "Đây là cái gì?"}, {"word": "谁", "pinyin": "shéi", "meaning": "ai", "example": "他是谁？", "examplePinyin": "Tā shì shéi?", "exampleVi": "Anh ấy là ai?"}, {"word": "哪里", "pinyin": "nǎlǐ", "meaning": "ở đâu", "example": "你住在哪里？", "examplePinyin": "Nǐ zhù zài nǎlǐ?", "exampleVi": "Bạn sống ở đâu?"}, {"word": "多少", "pinyin": "duōshao", "meaning": "bao nhiêu", "example": "多少钱？", "examplePinyin": "Duōshao qián?", "exampleVi": "Bao nhiêu tiền?"}, {"word": "几", "pinyin": "jǐ", "meaning": "mấy, bao nhiêu", "example": "你有几个朋友？", "examplePinyin": "Nǐ yǒu jǐ ge péngyou?", "exampleVi": "Bạn có mấy người bạn?"}, {"word": "一", "pinyin": "yī", "meaning": "một", "example": "一个人。", "examplePinyin": "Yí ge rén.", "exampleVi": "Một người."}, {"word": "二", "pinyin": "èr", "meaning": "hai", "example": "二十岁。", "examplePinyin": "Èrshí suì.", "exampleVi": "Hai mươi tuổi."}, {"word": "三", "pinyin": "sān", "meaning": "ba", "example": "三个学生。", "examplePinyin": "Sān ge xuéshēng.", "exampleVi": "Ba học sinh."}, {"word": "四", "pinyin": "sì", "meaning": "bốn", "example": "四本书。", "examplePinyin": "Sì běn shū.", "exampleVi": "Bốn quyển sách."}, {"word": "五", "pinyin": "wǔ", "meaning": "năm", "example": "五个人。", "examplePinyin": "Wǔ ge rén.", "exampleVi": "Năm người."}, {"word": "六", "pinyin": "liù", "meaning": "sáu", "example": "六点。", "examplePinyin": "Liù diǎn.", "exampleVi": "Sáu giờ."}, {"word": "七", "pinyin": "qī", "meaning": "bảy", "example": "七月。", "examplePinyin": "Qī yuè.", "exampleVi": "Tháng bảy."}, {"word": "八", "pinyin": "bā", "meaning": "tám", "example": "八个苹果。", "examplePinyin": "Bā ge píngguǒ.", "exampleVi": "Tám quả táo."}, {"word": "九", "pinyin": "jiǔ", "meaning": "chín", "example": "九点见。", "examplePinyin": "Jiǔ diǎn jiàn.", "exampleVi": "Gặp lúc chín giờ."}, {"word": "十", "pinyin": "shí", "meaning": "mười", "example": "十分钟。", "examplePinyin": "Shí fēnzhōng.", "exampleVi": "Mười phút."}, {"word": "大", "pinyin": "dà", "meaning": "to, lớn", "example": "这个学校很大。", "examplePinyin": "Zhège xuéxiào hěn dà.", "exampleVi": "Trường này rất lớn."}, {"word": "小", "pinyin": "xiǎo", "meaning": "nhỏ", "example": "这个房间很小。", "examplePinyin": "Zhège fángjiān hěn xiǎo.", "exampleVi": "Căn phòng này rất nhỏ."}, {"word": "多", "pinyin": "duō", "meaning": "nhiều", "example": "这里人很多。", "examplePinyin": "Zhèlǐ rén hěn duō.", "exampleVi": "Ở đây có rất nhiều người."}, {"word": "少", "pinyin": "shǎo", "meaning": "ít", "example": "人很少。", "examplePinyin": "Rén hěn shǎo.", "exampleVi": "Có rất ít người."}, {"word": "喜欢", "pinyin": "xǐhuan", "meaning": "thích", "example": "我喜欢看电影。", "examplePinyin": "Wǒ xǐhuan kàn diànyǐng.", "exampleVi": "Tôi thích xem phim."}, {"word": "爱", "pinyin": "ài", "meaning": "yêu, thích", "example": "我爱我的家。", "examplePinyin": "Wǒ ài wǒ de jiā.", "exampleVi": "Tôi yêu gia đình mình."}, {"word": "想", "pinyin": "xiǎng", "meaning": "muốn, nghĩ", "example": "我想喝茶。", "examplePinyin": "Wǒ xiǎng hē chá.", "exampleVi": "Tôi muốn uống trà."}, {"word": "会", "pinyin": "huì", "meaning": "biết, có thể", "example": "我会说汉语。", "examplePinyin": "Wǒ huì shuō Hànyǔ.", "exampleVi": "Tôi biết nói tiếng Trung."}, {"word": "能", "pinyin": "néng", "meaning": "có thể", "example": "我能进去吗？", "examplePinyin": "Wǒ néng jìnqù ma?", "exampleVi": "Tôi có thể vào không?"}, {"word": "可以", "pinyin": "kěyǐ", "meaning": "có thể, được", "example": "可以坐这里。", "examplePinyin": "Kěyǐ zuò zhèlǐ.", "exampleVi": "Có thể ngồi ở đây."}, {"word": "请", "pinyin": "qǐng", "meaning": "xin, mời", "example": "请坐。", "examplePinyin": "Qǐng zuò.", "exampleVi": "Mời ngồi."}, {"word": "谢谢", "pinyin": "xièxie", "meaning": "cảm ơn", "example": "谢谢你。", "examplePinyin": "Xièxie nǐ.", "exampleVi": "Cảm ơn bạn."}, {"word": "对不起", "pinyin": "duìbuqǐ", "meaning": "xin lỗi", "example": "对不起，我迟到了。", "examplePinyin": "Duìbuqǐ, wǒ chídào le.", "exampleVi": "Xin lỗi, tôi đến muộn."}, {"word": "再见", "pinyin": "zàijiàn", "meaning": "tạm biệt", "example": "明天再见。", "examplePinyin": "Míngtiān zàijiàn.", "exampleVi": "Hẹn gặp lại ngày mai."}, {"word": "请问", "pinyin": "qǐngwèn", "meaning": "xin hỏi", "example": "请问，厕所在哪里？", "examplePinyin": "Qǐngwèn, cèsuǒ zài nǎlǐ?", "exampleVi": "Xin hỏi, nhà vệ sinh ở đâu?"}, {"word": "很", "pinyin": "hěn", "meaning": "rất", "example": "我很好。", "examplePinyin": "Wǒ hěn hǎo.", "exampleVi": "Tôi rất khỏe."}, {"word": "也", "pinyin": "yě", "meaning": "cũng", "example": "我也喜欢。", "examplePinyin": "Wǒ yě xǐhuan.", "exampleVi": "Tôi cũng thích."}, {"word": "都", "pinyin": "dōu", "meaning": "đều", "example": "我们都是学生。", "examplePinyin": "Wǒmen dōu shì xuéshēng.", "exampleVi": "Chúng tôi đều là sinh viên."}, {"word": "在", "pinyin": "zài", "meaning": "ở, tại, đang", "example": "我在学校。", "examplePinyin": "Wǒ zài xuéxiào.", "exampleVi": "Tôi ở trường."}, {"word": "来", "pinyin": "lái", "meaning": "đến", "example": "你什么时候来？", "examplePinyin": "Nǐ shénme shíhou lái?", "exampleVi": "Khi nào bạn đến?"}, {"word": "去", "pinyin": "qù", "meaning": "đi", "example": "我去学校。", "examplePinyin": "Wǒ qù xuéxiào.", "exampleVi": "Tôi đi đến trường."}, {"word": "回", "pinyin": "huí", "meaning": "về, quay lại", "example": "我回家了。", "examplePinyin": "Wǒ huí jiā le.", "exampleVi": "Tôi về nhà rồi."}, {"word": "住", "pinyin": "zhù", "meaning": "sống, ở", "example": "我住在河内。", "examplePinyin": "Wǒ zhù zài Hénèi.", "exampleVi": "Tôi sống ở Hà Nội."}, {"word": "工作", "pinyin": "gōngzuò", "meaning": "làm việc, công việc", "example": "我在这里工作。", "examplePinyin": "Wǒ zài zhèlǐ gōngzuò.", "exampleVi": "Tôi làm việc ở đây."}, {"word": "医生", "pinyin": "yīshēng", "meaning": "bác sĩ", "example": "她是医生。", "examplePinyin": "Tā shì yīshēng.", "exampleVi": "Cô ấy là bác sĩ."}, {"word": "同学", "pinyin": "tóngxué", "meaning": "bạn cùng lớp", "example": "他是我的同学。", "examplePinyin": "Tā shì wǒ de tóngxué.", "exampleVi": "Cậu ấy là bạn cùng lớp của tôi."}, {"word": "中国", "pinyin": "Zhōngguó", "meaning": "Trung Quốc", "example": "我想去中国。", "examplePinyin": "Wǒ xiǎng qù Zhōngguó.", "exampleVi": "Tôi muốn đi Trung Quốc."}, {"word": "越南", "pinyin": "Yuènán", "meaning": "Việt Nam", "example": "我来自越南。", "examplePinyin": "Wǒ láizì Yuènán.", "exampleVi": "Tôi đến từ Việt Nam."}, {"word": "妈妈", "pinyin": "māma", "meaning": "mẹ", "example": "我妈妈很好。", "examplePinyin": "Wǒ māma hěn hǎo.", "exampleVi": "Mẹ tôi rất khỏe."}, {"word": "爸爸", "pinyin": "bàba", "meaning": "bố", "example": "我爸爸在家。", "examplePinyin": "Wǒ bàba zài jiā.", "exampleVi": "Bố tôi ở nhà."}, {"word": "家人", "pinyin": "jiārén", "meaning": "người nhà, gia đình", "example": "我的家人都很好。", "examplePinyin": "Wǒ de jiārén dōu hěn hǎo.", "exampleVi": "Gia đình tôi đều khỏe."}, {"word": "电影", "pinyin": "diànyǐng", "meaning": "phim", "example": "我喜欢看电影。", "examplePinyin": "Wǒ xǐhuan kàn diànyǐng.", "exampleVi": "Tôi thích xem phim."}, {"word": "音乐", "pinyin": "yīnyuè", "meaning": "âm nhạc", "example": "我喜欢音乐。", "examplePinyin": "Wǒ xǐhuan yīnyuè.", "exampleVi": "Tôi thích âm nhạc."}, {"word": "苹果", "pinyin": "píngguǒ", "meaning": "quả táo", "example": "我吃一个苹果。", "examplePinyin": "Wǒ chī yí ge píngguǒ.", "exampleVi": "Tôi ăn một quả táo."}, {"word": "猫", "pinyin": "māo", "meaning": "mèo", "example": "我喜欢猫。", "examplePinyin": "Wǒ xǐhuan māo.", "exampleVi": "Tôi thích mèo."}, {"word": "狗", "pinyin": "gǒu", "meaning": "chó", "example": "他有一只狗。", "examplePinyin": "Tā yǒu yì zhī gǒu.", "exampleVi": "Cậu ấy có một con chó."}, {"word": "天气", "pinyin": "tiānqì", "meaning": "thời tiết", "example": "今天天气很好。", "examplePinyin": "Jīntiān tiānqì hěn hǎo.", "exampleVi": "Hôm nay thời tiết rất đẹp."}, {"word": "热", "pinyin": "rè", "meaning": "nóng", "example": "今天很热。", "examplePinyin": "Jīntiān hěn rè.", "exampleVi": "Hôm nay rất nóng."}, {"word": "冷", "pinyin": "lěng", "meaning": "lạnh", "example": "今天很冷。", "examplePinyin": "Jīntiān hěn lěng.", "exampleVi": "Hôm nay rất lạnh."}, {"word": "漂亮", "pinyin": "piàoliang", "meaning": "đẹp", "example": "她很漂亮。", "examplePinyin": "Tā hěn piàoliang.", "exampleVi": "Cô ấy rất xinh."}, {"word": "高兴", "pinyin": "gāoxìng", "meaning": "vui", "example": "认识你很高兴。", "examplePinyin": "Rènshi nǐ hěn gāoxìng.", "exampleVi": "Rất vui được làm quen với bạn."}, {"word": "忙", "pinyin": "máng", "meaning": "bận", "example": "今天我很忙。", "examplePinyin": "Jīntiān wǒ hěn máng.", "exampleVi": "Hôm nay tôi rất bận."}, {"word": "累", "pinyin": "lèi", "meaning": "mệt", "example": "我今天很累。", "examplePinyin": "Wǒ jīntiān hěn lèi.", "exampleVi": "Hôm nay tôi rất mệt."}, {"word": "快", "pinyin": "kuài", "meaning": "nhanh", "example": "请快一点。", "examplePinyin": "Qǐng kuài yìdiǎn.", "exampleVi": "Xin hãy nhanh một chút."}, {"word": "慢", "pinyin": "màn", "meaning": "chậm", "example": "请说慢一点。", "examplePinyin": "Qǐng shuō màn yìdiǎn.", "exampleVi": "Xin hãy nói chậm một chút."}, {"word": "分钟", "pinyin": "fēnzhōng", "meaning": "phút", "example": "等我五分钟。", "examplePinyin": "Děng wǒ wǔ fēnzhōng.", "exampleVi": "Đợi tôi năm phút."}, {"word": "时间", "pinyin": "shíjiān", "meaning": "thời gian", "example": "我没有时间。", "examplePinyin": "Wǒ méiyǒu shíjiān.", "exampleVi": "Tôi không có thời gian."}, {"word": "钱", "pinyin": "qián", "meaning": "tiền", "example": "多少钱？", "examplePinyin": "Duōshao qián?", "exampleVi": "Bao nhiêu tiền?"}, {"word": "买", "pinyin": "mǎi", "meaning": "mua", "example": "我想买书。", "examplePinyin": "Wǒ xiǎng mǎi shū.", "exampleVi": "Tôi muốn mua sách."}, {"word": "东西", "pinyin": "dōngxi", "meaning": "đồ vật, thứ", "example": "这是什么东西？", "examplePinyin": "Zhè shì shénme dōngxi?", "exampleVi": "Đây là thứ gì?"}, {"word": "商店", "pinyin": "shāngdiàn", "meaning": "cửa hàng", "example": "商店在哪里？", "examplePinyin": "Shāngdiàn zài nǎlǐ?", "exampleVi": "Cửa hàng ở đâu?"}, {"word": "饭", "pinyin": "fàn", "meaning": "cơm, bữa ăn", "example": "我吃饭了。", "examplePinyin": "Wǒ chīfàn le.", "exampleVi": "Tôi ăn cơm rồi."}, {"word": "米饭", "pinyin": "mǐfàn", "meaning": "cơm", "example": "我喜欢吃米饭。", "examplePinyin": "Wǒ xǐhuan chī mǐfàn.", "exampleVi": "Tôi thích ăn cơm."}, {"word": "水果", "pinyin": "shuǐguǒ", "meaning": "trái cây", "example": "我喜欢水果。", "examplePinyin": "Wǒ xǐhuan shuǐguǒ.", "exampleVi": "Tôi thích trái cây."}, {"word": "杯子", "pinyin": "bēizi", "meaning": "cái cốc", "example": "这是我的杯子。", "examplePinyin": "Zhè shì wǒ de bēizi.", "exampleVi": "Đây là cái cốc của tôi."}, {"word": "桌子", "pinyin": "zhuōzi", "meaning": "cái bàn", "example": "书在桌子上。", "examplePinyin": "Shū zài zhuōzi shàng.", "exampleVi": "Sách ở trên bàn."}, {"word": "椅子", "pinyin": "yǐzi", "meaning": "cái ghế", "example": "请坐在椅子上。", "examplePinyin": "Qǐng zuò zài yǐzi shàng.", "exampleVi": "Mời ngồi lên ghế."}, {"word": "房间", "pinyin": "fángjiān", "meaning": "phòng", "example": "我的房间很小。", "examplePinyin": "Wǒ de fángjiān hěn xiǎo.", "exampleVi": "Phòng của tôi rất nhỏ."}, {"word": "门", "pinyin": "mén", "meaning": "cửa", "example": "请开门。", "examplePinyin": "Qǐng kāi mén.", "exampleVi": "Xin hãy mở cửa."}, {"word": "开", "pinyin": "kāi", "meaning": "mở, lái", "example": "请开门。", "examplePinyin": "Qǐng kāi mén.", "exampleVi": "Xin hãy mở cửa."}, {"word": "关", "pinyin": "guān", "meaning": "đóng, tắt", "example": "请关门。", "examplePinyin": "Qǐng guān mén.", "exampleVi": "Xin hãy đóng cửa."}, {"word": "手机", "pinyin": "shǒujī", "meaning": "điện thoại di động", "example": "我的手机在这里。", "examplePinyin": "Wǒ de shǒujī zài zhèlǐ.", "exampleVi": "Điện thoại của tôi ở đây."}, {"word": "电脑", "pinyin": "diànnǎo", "meaning": "máy tính", "example": "我有一台电脑。", "examplePinyin": "Wǒ yǒu yì tái diànnǎo.", "exampleVi": "Tôi có một chiếc máy tính."}, {"word": "字", "pinyin": "zì", "meaning": "chữ", "example": "这个字怎么读？", "examplePinyin": "Zhège zì zěnme dú?", "exampleVi": "Chữ này đọc thế nào?"}, {"word": "怎么", "pinyin": "zěnme", "meaning": "thế nào, làm sao", "example": "这个字怎么读？", "examplePinyin": "Zhège zì zěnme dú?", "exampleVi": "Chữ này đọc thế nào?"}, {"word": "读", "pinyin": "dú", "meaning": "đọc", "example": "请读这个字。", "examplePinyin": "Qǐng dú zhège zì.", "exampleVi": "Xin hãy đọc chữ này."}, {"word": "写", "pinyin": "xiě", "meaning": "viết", "example": "我会写汉字。", "examplePinyin": "Wǒ huì xiě Hànzì.", "exampleVi": "Tôi biết viết chữ Hán."}, {"word": "汉字", "pinyin": "Hànzì", "meaning": "chữ Hán", "example": "汉字很有意思。", "examplePinyin": "Hànzì hěn yǒu yìsi.", "exampleVi": "Chữ Hán rất thú vị."}, {"word": "问题", "pinyin": "wèntí", "meaning": "câu hỏi, vấn đề", "example": "我有一个问题。", "examplePinyin": "Wǒ yǒu yí ge wèntí.", "exampleVi": "Tôi có một câu hỏi."}, {"word": "回答", "pinyin": "huídá", "meaning": "trả lời", "example": "请回答问题。", "examplePinyin": "Qǐng huídá wèntí.", "exampleVi": "Xin hãy trả lời câu hỏi."}, {"word": "知道", "pinyin": "zhīdào", "meaning": "biết", "example": "我不知道。", "examplePinyin": "Wǒ bù zhīdào.", "exampleVi": "Tôi không biết."}, {"word": "认识", "pinyin": "rènshi", "meaning": "biết, quen, làm quen", "example": "认识你很高兴。", "examplePinyin": "Rènshi nǐ hěn gāoxìng.", "exampleVi": "Rất vui được làm quen với bạn."}, {"word": "再", "pinyin": "zài", "meaning": "lại, nữa", "example": "再说一次。", "examplePinyin": "Zài shuō yí cì.", "exampleVi": "Nói lại một lần nữa."}, {"word": "次", "pinyin": "cì", "meaning": "lần", "example": "请再说一次。", "examplePinyin": "Qǐng zài shuō yí cì.", "exampleVi": "Xin hãy nói lại một lần."}, {"word": "一点", "pinyin": "yìdiǎn", "meaning": "một chút", "example": "慢一点。", "examplePinyin": "Màn yìdiǎn.", "exampleVi": "Chậm một chút."}, {"word": "这里", "pinyin": "zhèlǐ", "meaning": "ở đây", "example": "我在这里。", "examplePinyin": "Wǒ zài zhèlǐ.", "exampleVi": "Tôi ở đây."}, {"word": "那里", "pinyin": "nàlǐ", "meaning": "ở đó", "example": "他在那里。", "examplePinyin": "Tā zài nàlǐ.", "exampleVi": "Anh ấy ở đó."}, {"word": "这", "pinyin": "zhè", "meaning": "này, đây", "example": "这是什么？", "examplePinyin": "Zhè shì shénme?", "exampleVi": "Đây là gì?"}, {"word": "那", "pinyin": "nà", "meaning": "kia, đó", "example": "那是什么？", "examplePinyin": "Nà shì shénme?", "exampleVi": "Kia là gì?"}, {"word": "的", "pinyin": "de", "meaning": "trợ từ sở hữu", "example": "这是我的书。", "examplePinyin": "Zhè shì wǒ de shū.", "exampleVi": "Đây là sách của tôi."}, {"word": "了", "pinyin": "le", "meaning": "trợ từ hoàn thành/thay đổi", "example": "我吃饭了。", "examplePinyin": "Wǒ chīfàn le.", "exampleVi": "Tôi ăn cơm rồi."}, {"word": "吗", "pinyin": "ma", "meaning": "trợ từ nghi vấn", "example": "你好吗？", "examplePinyin": "Nǐ hǎo ma?", "exampleVi": "Bạn khỏe không?"}, {"word": "呢", "pinyin": "ne", "meaning": "trợ từ nghi vấn", "example": "你呢？", "examplePinyin": "Nǐ ne?", "exampleVi": "Còn bạn thì sao?"}, {"word": "和", "pinyin": "hé", "meaning": "và", "example": "我和朋友学习。", "examplePinyin": "Wǒ hé péngyou xuéxí.", "exampleVi": "Tôi học cùng bạn."}, {"word": "因为", "pinyin": "yīnwèi", "meaning": "bởi vì", "example": "因为我喜欢汉语。", "examplePinyin": "Yīnwèi wǒ xǐhuan Hànyǔ.", "exampleVi": "Bởi vì tôi thích tiếng Trung."}, {"word": "所以", "pinyin": "suǒyǐ", "meaning": "cho nên", "example": "所以我学习汉语。", "examplePinyin": "Suǒyǐ wǒ xuéxí Hànyǔ.", "exampleVi": "Cho nên tôi học tiếng Trung."}, {"word": "但是", "pinyin": "dànshì", "meaning": "nhưng", "example": "我很累，但是我学习。", "examplePinyin": "Wǒ hěn lèi, dànshì wǒ xuéxí.", "exampleVi": "Tôi rất mệt, nhưng tôi vẫn học."}, {"word": "一起", "pinyin": "yìqǐ", "meaning": "cùng nhau", "example": "我们一起去。", "examplePinyin": "Wǒmen yìqǐ qù.", "exampleVi": "Chúng ta cùng đi."}, {"word": "开始", "pinyin": "kāishǐ", "meaning": "bắt đầu", "example": "现在开始学习。", "examplePinyin": "Xiànzài kāishǐ xuéxí.", "exampleVi": "Bây giờ bắt đầu học."}, {"word": "结束", "pinyin": "jiéshù", "meaning": "kết thúc", "example": "课程结束了。", "examplePinyin": "Kèchéng jiéshù le.", "exampleVi": "Buổi học kết thúc rồi."}, {"word": "第一", "pinyin": "dì-yī", "meaning": "thứ nhất", "example": "这是第一课。", "examplePinyin": "Zhè shì dì-yī kè.", "exampleVi": "Đây là bài học thứ nhất."}, {"word": "课", "pinyin": "kè", "meaning": "bài học, tiết học", "example": "今天有汉语课。", "examplePinyin": "Jīntiān yǒu Hànyǔ kè.", "exampleVi": "Hôm nay có tiết tiếng Trung."}, {"word": "书店", "pinyin": "shūdiàn", "meaning": "hiệu sách", "example": "书店在学校旁边。", "examplePinyin": "Shūdiàn zài xuéxiào pángbiān.", "exampleVi": "Hiệu sách ở cạnh trường."}, {"word": "旁边", "pinyin": "pángbiān", "meaning": "bên cạnh", "example": "学校在商店旁边。", "examplePinyin": "Xuéxiào zài shāngdiàn pángbiān.", "exampleVi": "Trường học ở cạnh cửa hàng."}, {"word": "前面", "pinyin": "qiánmiàn", "meaning": "phía trước", "example": "学校在前面。", "examplePinyin": "Xuéxiào zài qiánmiàn.", "exampleVi": "Trường học ở phía trước."}, {"word": "后面", "pinyin": "hòumiàn", "meaning": "phía sau", "example": "书店在学校后面。", "examplePinyin": "Shūdiàn zài xuéxiào hòumiàn.", "exampleVi": "Hiệu sách ở phía sau trường."}, {"word": "上", "pinyin": "shàng", "meaning": "trên, lên", "example": "书在桌子上。", "examplePinyin": "Shū zài zhuōzi shàng.", "exampleVi": "Sách ở trên bàn."}, {"word": "下", "pinyin": "xià", "meaning": "dưới, xuống", "example": "猫在桌子下。", "examplePinyin": "Māo zài zhuōzi xià.", "exampleVi": "Con mèo ở dưới bàn."}, {"word": "里面", "pinyin": "lǐmiàn", "meaning": "bên trong", "example": "我在房间里面。", "examplePinyin": "Wǒ zài fángjiān lǐmiàn.", "exampleVi": "Tôi ở trong phòng."}];

const currentUser = (() => {
  try { return JSON.parse(localStorage.getItem("lingodaily_current_user") || "null"); }
  catch { return null; }
})();

if (!currentUser) {
  window.location.replace("login.html");
}

let filteredWords = [...WORDS];
let currentIndex = 0;
let known = new Set(JSON.parse(localStorage.getItem("lingodaily_known_words") || "[]"));
let points = Number(localStorage.getItem("lingodaily_vocab_points") || 0);

const $ = id => document.getElementById(id);

function saveProgress() {
  localStorage.setItem("lingodaily_known_words", JSON.stringify([...known]));
  localStorage.setItem("lingodaily_vocab_points", String(points));
  const users = JSON.parse(localStorage.getItem("lingodaily_users") || "[]");
  const idx = users.findIndex(u => u.id === currentUser?.id);
  if (idx >= 0) {
    users[idx].points = Number(users[idx].points || 0) + 0;
    localStorage.setItem("lingodaily_users", JSON.stringify(users));
  }
}

function updateStats() {
  $("knownWords").textContent = known.size;
  $("knownSide").textContent = known.size;
  $("vocabPoints").textContent = points;
  const pct = Math.round((known.size / WORDS.length) * 100);
  $("progressPercent").textContent = pct + "%";
  $("ringPercent").textContent = pct + "%";
  $("sideProgressBar").style.width = pct + "%";
  const ring = $("progressRing");
  ring.style.setProperty("--pct", pct * 3.6 + "deg");
}

function renderCard() {
  if (!filteredWords.length) return;
  currentIndex = Math.max(0, Math.min(currentIndex, filteredWords.length - 1));
  const item = filteredWords[currentIndex];
  $("cardIndex").textContent = `${currentIndex + 1} / ${filteredWords.length}`;
  $("hanzi").textContent = item.word;
  $("pinyin").textContent = item.pinyin;
  $("meaning").textContent = item.meaning;
  $("exampleCn").textContent = item.example;
  $("examplePinyin").textContent = item.examplePinyin;
  $("exampleVi").textContent = item.exampleVi;
  $("quizWord").textContent = item.word;
  $("knownButton").textContent = known.has(item.word) ? "✓ Đã nhớ" : "○ Đánh dấu đã nhớ";
  $("knownButton").classList.toggle("is-known", known.has(item.word));
  buildQuiz(item);
}

function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("Trình duyệt của bạn không hỗ trợ phát âm tự động.");
    return;
  }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.8;
  speechSynthesis.speak(utterance);
}

function buildQuiz(item) {
  const pool = WORDS.filter(x => x.word !== item.word);
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 3);
  const options = [...shuffled.map(x => x.meaning), item.meaning].sort(() => Math.random() - 0.5);
  $("quizOptions").innerHTML = options.map(opt => `<button data-answer="${opt.replaceAll('"','&quot;')}">${opt}</button>`).join("");
  $("quizResult").textContent = "";
  document.querySelectorAll("#quizOptions button").forEach(btn => btn.addEventListener("click", () => {
    const correct = btn.dataset.answer === item.meaning;
    document.querySelectorAll("#quizOptions button").forEach(b => b.disabled = true);
    btn.classList.add(correct ? "correct" : "wrong");
    $("quizResult").textContent = correct ? "🎉 Chính xác! +5 điểm" : `💡 Đáp án đúng: ${item.meaning}`;
    if (correct) { points += 5; saveProgress(); updateStats(); }
  }));
}

function applyFilters() {
  const q = $("vocabSearch").value.trim().toLowerCase();
  filteredWords = WORDS.filter(item =>
    !q ||
    item.word.toLowerCase().includes(q) ||
    item.pinyin.toLowerCase().includes(q) ||
    item.meaning.toLowerCase().includes(q)
  );
  currentIndex = 0;
  renderCard();
}

$("vocabSearch").addEventListener("input", applyFilters);
$("globalSearch").addEventListener("input", e => {
  $("vocabSearch").value = e.target.value;
  applyFilters();
});

document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  applyFilters();
}));

document.querySelectorAll(".topic").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".topic").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  // Topic filters are visual for now; the HSK 1 starter list is the first content pack.
  applyFilters();
}));

$("shuffleButton").addEventListener("click", () => {
  filteredWords.sort(() => Math.random() - 0.5);
  currentIndex = 0;
  renderCard();
});

$("prevButton").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + filteredWords.length) % filteredWords.length;
  renderCard();
});
$("nextButton").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % filteredWords.length;
  renderCard();
});
$("knownButton").addEventListener("click", () => {
  const item = filteredWords[currentIndex];
  if (known.has(item.word)) {
    known.delete(item.word);
  } else {
    known.add(item.word);
    points += 2;
  }
  saveProgress(); updateStats(); renderCard();
});
$("speakButton").addEventListener("click", () => speak(filteredWords[currentIndex].word));

document.addEventListener("keydown", e => {
  if (["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) return;
  if (e.key === "ArrowLeft") $("prevButton").click();
  if (e.key === "ArrowRight") $("nextButton").click();
  if (e.code === "Space") { e.preventDefault(); $("speakButton").click(); }
});

const profileButton = $("profileButton"), profileMenu = $("profileMenu");
$("profileMenuName").textContent = currentUser?.name || "Tài khoản";
$("profileAvatar").textContent = currentUser?.avatar || "👦🏻";
$("streakValue").textContent = currentUser?.streak || 0;
$("pointsValue").textContent = currentUser?.points || 0;
profileButton.addEventListener("click", e => { e.stopPropagation(); profileMenu.classList.toggle("show"); });
document.addEventListener("click", () => profileMenu.classList.remove("show"));
$("logoutButton").addEventListener("click", () => {
  localStorage.removeItem("lingodaily_current_user");
  window.location.replace("login.html");
});

updateStats();
renderCard();
