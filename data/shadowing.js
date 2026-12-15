(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  // Mode 2: Shadowing & A-B Repeat Studio (v112)
  // 8 Real-Life Native Shadowing Packs strictly separated by course: 4 EN + 4 ZH
  // Audio files: assets/shadowing/audio/{id}-s{n}.mp3 + exact WordBoundary timings in data/shadowing-timings.js
  DATA.SHADOWING_PACKS = [
    // =========================================================================
    // EN 1: Surviving Fast English
    // =========================================================================
    {
      id: "sh-en-fast",
      lang: "en",
      level: "A2 • เอาตัวรอดจริง",
      accent: "#0F766E",
      titleEn: "When Natives Speak Too Fast",
      titleTh: "ขอให้ฝรั่งพูดช้าลงแบบมืออาชีพ",
      voice: "female",
      subtitle: "4 ประโยคทองเวลาฟังไม่ทัน ใช้จริงได้ทั้งประชุมงานและท่องเที่ยว",
      lines: [
        { text: "Sorry, I didn't quite catch that. Could you say it one more time?", th: "ขอโทษนะครับ เมื่อกี้ผมฟังไม่ทัน ช่วยพูดอีกครั้งได้ไหมครับ?", focus: "เชื่อมเสียง 'didn't quite' และเน้นเสียงคำว่า 'catch'" },
        { text: "Would you mind slowing down just a little bit for me?", th: "รบกวนช่วยพูดช้าลงอีกนิดนึงได้ไหมครับ?", focus: "ฝึกเชื่อมเสียง 'Would you' เป็น 'วูด-จู' และ 'just a little bit'" },
        { text: "So if I understand correctly, we are meeting at three today.", th: "ถ้าผมเข้าใจไม่ผิด วันนี้เรานัดเจอกันตอนบ่ายสามใช่ไหมครับ?", focus: "ใช้ทวนความเข้าใจก่อนจบเรื่อง ป้องกันพลาดนัด 100%" },
        { text: "Got it, that makes total sense now. Thanks for explaining!", th: "เข้าใจแล้วครับ ชัดเจนเลยตอนนี้ ขอบคุณที่อธิบายให้นะครับ!", focus: "เชื่อม 'Got it' (ก๊อท-ดิท) และเน้นเสียง 'total sense'" }
      ]
    },

    // =========================================================================
    // EN 2: Office Small Talk
    // =========================================================================
    {
      id: "sh-en-office",
      lang: "en",
      level: "A2–B1 • ออฟฟิศอินเตอร์",
      accent: "#4F46E5",
      titleEn: "Natural Office Small Talk",
      titleTh: "ทักทายคุยเล่นกับเพื่อนร่วมงานฝรั่ง",
      voice: "male",
      subtitle: "4 ประโยคเปิดบทสนทนาตอนเช้าและก่อนกลับบ้านให้ดูเป็นกันเอง",
      lines: [
        { text: "Morning! How was your weekend? Did you do anything fun?", th: "มอร์นิ่ง! วันหยุดเป็นไงบ้าง? ไปทำอะไรสนุกๆ มาไหม?", focus: "ลากเสียงขึ้นท้ายคำถาม 'anything fun?' ให้ดูเป็นมิตร" },
        { text: "I'm grabbing a quick coffee. Can I bring you anything?", th: "กำลังจะลงไปซื้อกาแฟแป๊บเดียว ฝากซื้ออะไรไหม?", focus: "เชื่อมเสียง 'grabbing a' และ 'bring you'" },
        { text: "Sorry I'm running a few minutes behind. Thanks for waiting!", th: "ขอโทษที่ช้าไปสองสามนาทีนะ ขอบคุณที่รอครับ!", focus: "'running behind' = มาช้ากว่ากำหนด ธรรมชาติกว่า 'I am late'" },
        { text: "Let's call it a day. Have a relaxing evening, everyone!", th: "วันนี้พอแค่นี้ก่อนเนอะ พักผ่อนให้เต็มที่ตอนเย็นนะทุกคน!", focus: "เชื่อม 'call it a' เป็น 'คอล-ลิท-ดะ'" }
      ]
    },

    // =========================================================================
    // EN 3: Restaurant & Cafe Fluency
    // =========================================================================
    {
      id: "sh-en-dining",
      lang: "en",
      level: "A1–A2 • ร้านอาหาร",
      accent: "#D97706",
      titleEn: "Ordering Food Like a Local",
      titleTh: "สั่งอาหารและเช็คบิลแบบเจ้าของภาษา",
      voice: "female",
      subtitle: "4 ประโยคเด็ดใช้ได้ทุกร้านอาหารต่างประเทศ ฟังแล้วลื่นหูทันที",
      lines: [
        { text: "Hi, could we get a table for two near the window, please?", th: "สวัสดีครับ ขอโต๊ะสำหรับ 2 ที่ใกล้หน้าต่างหน่อยได้ไหมครับ?", focus: "เชื่อม 'could we' และ 'table for two'" },
        { text: "What would you recommend for someone trying this for the first time?", th: "ถ้าเพิ่งมากินที่นี่ครั้งแรก คุณแนะนำเมนูไหนดีครับ?", focus: "เน้นเสียงคำว่า 'recommend' (เรค-เคอ-เมนด์)" },
        { text: "Everything tastes amazing! Could we also get some extra water?", th: "อาหารอร่อยมากทุกอย่างเลยครับ ขอน้ำเปล่าเพิ่มหน่อยได้ไหมครับ?", focus: "ออกเสียงท้าย 'tastes' และเชื่อม 'get some'" },
        { text: "Whenever you're ready, we'd love to take the check, please.", th: "ถ้าสะดวกเมื่อไหร่ รบกวนช่วยเก็บเงินด้วยนะครับ", focus: "'Whenever you're ready' ทำให้การเรียกเช็คบิลสุภาพสุดๆ" }
      ]
    },

    // =========================================================================
    // EN 4: Travel Emergency & Delays
    // =========================================================================
    {
      id: "sh-en-travel",
      lang: "en",
      level: "B1 • ท่องเที่ยวฉุกเฉิน",
      accent: "#DC2626",
      titleEn: "Handling Flight Delays Calmly",
      titleTh: "รับมือไฟลต์ดีเลย์ & ขอความช่วยเหลือที่สนามบิน",
      voice: "male",
      subtitle: "4 ประโยคสำคัญเวลาเที่ยวบินล่าช้าหรือกระเป๋าเดินทางมีปัญหา",
      lines: [
        { text: "Excuse me, it looks like my flight has been delayed. Any updates?", th: "ขอโทษนะครับ ดูเหมือนไฟลต์ของผมจะดีเลย์ พอมีอัปเดตไหมครับ?", focus: "เชื่อม 'looks like' และออกเสียง 'delayed' (ดิ-เลด)" },
        { text: "I have a tight connection in Tokyo. Could you rebook me on an earlier flight?", th: "ผมมีต่อเครื่องกระชั้นชิดที่โตเกียว ช่วยเปลี่ยนเป็นไฟลต์ที่เร็วขึ้นได้ไหมครับ?", focus: "เน้นคำว่า 'tight connection' และ 'rebook'" },
        { text: "Could you point me in the direction of gate twenty-four?", th: "รบกวนช่วยชี้ทางไปเกต 24 ให้หน่อยได้ไหมครับ?", focus: "'point me in the direction of...' สุภาพและเจ้าของภาษาใช้บ่อยมาก" },
        { text: "Thank you so much for sorting that out for me. Really appreciate it!", th: "ขอบคุณมากที่ช่วยจัดการเรื่องนั้นให้ครับ ซาบซึ้งมากจริงๆ!", focus: "'sort out' = จัดการแก้ปัญหาให้เรียบร้อย" }
      ]
    },

    // =========================================================================
    // ZH 1: Everyday Native Greetings
    // =========================================================================
    {
      id: "sh-zh-daily",
      lang: "zh",
      level: "HSK 1–2 • ชีวิตประจำวัน",
      accent: "#0F766E",
      titleEn: "地道日常口语 (Dìdào rìcháng kǒuyǔ)",
      titleTh: "ประโยคทักทายสไตล์คนจีนแท้",
      voice: "female",
      subtitle: "4 ประโยคที่คนจีนพูดจริงทุกวัน ฝึกออกเสียงวรรณยุกต์ให้เป๊ะ",
      lines: [
        { text: "好久不见！最近忙什么呢，过得怎么样？", pinyin: "Hǎojiǔ bújiàn! Zuìjìn máng shénme ne, guò de zěnmeyàng?", th: "ไม่ได้เจอกันนานเลย! ช่วงนี้ยุ่งอะไรอยู่ เป็นยังไงบ้าง?", focus: "เน้นจังหวะวรรณยุกต์ 'hǎojiǔ bújiàn' (เห่าจิ่ว ปู๋เจี้ยน)" },
        { text: "不好意思，刚才没听清楚，能再说一遍吗？", pinyin: "Bùhǎoyìsi, gāngcái méi tīng qīngchu, néng zài shuō yíbiàn ma?", th: "ขอโทษนะครับ เมื่อกี้ฟังไม่ชัด ช่วยพูดอีกรอบได้ไหมครับ?", focus: "พูด '不好意思' (ปู้เห่าอี้สึ) ให้ลื่นไหลเป็นธรรมชาติ" },
        { text: "没关系，小意思，不用这么客气！", pinyin: "Méi guānxi, xiǎoyìsi, búyòng zhème kèqi!", th: "ไม่เป็นไรเลย เรื่องเล็กน้อย ไม่ต้องเกรงใจขนาดนี้!", focus: "小意思 (เสี่ยวอี้สึ) = เรื่องเล็กน้อย คนจีนพูดบ่อยมาก" },
        { text: "太感谢你了，改天我请你喝咖啡！", pinyin: "Tài gǎnxiè nǐ le, gǎitiān wǒ qǐng nǐ hē kāfēi!", th: "ขอบคุณนายมากเลย วันหลังฉันเลี้ยงกาแฟนะ!", focus: "改天 (ไก่เทียน = วันหลัง) ใช้จบการสนทนาแบบเป็นกันเองสุดๆ" }
      ]
    },

    // =========================================================================
    // ZH 2: Ordering Food & Delivery
    // =========================================================================
    {
      id: "sh-zh-food",
      lang: "zh",
      level: "HSK 2 • ร้านอาหารจีน",
      accent: "#D97706",
      titleEn: "餐厅点菜实战 (Cāntīng diǎncài)",
      titleTh: "สั่งอาหารที่ร้านอาหารจีนแบบคล่องปรื๋อ",
      voice: "male",
      subtitle: "4 ประโยคสำคัญตั้งแต่เลือกเมนู ขอไม่เผ็ด ไปจนถึงเรียกเก็บเงิน",
      lines: [
        { text: "服务员，请问你们这里有什么招牌菜推荐吗？", pinyin: "Fúwùyuán, qǐngwèn nǐmen zhèlǐ yǒu shénme zhāopáicài tuījiàn ma?", th: "พนักงานครับ ที่นี่มีเมนูซิกเนเจอร์อะไรแนะนำบ้างไหมครับ?", focus: "招牌菜 (เจาไผไช่ = เมนูเด็ดประจำร้าน) พูดแล้วดูโปรทันที!" },
        { text: "麻烦这道菜不要放香菜，微微辣就可以了。", pinyin: "Máfan zhè dào cài búyào fàng xiāngcài, wēiwēi là jiù kěyǐ le.", th: "รบกวนจานนี้ไม่ใส่ผักชี เผ็ดนิดเดียวพอนะครับ", focus: "อย่าลืมคำว่า 不要放... (ไม่ใส่...) กับ 微微辣 (เผ็ดน้อยมาก)" },
        { text: "这道菜味道太香了，真是色香味俱全！", pinyin: "Zhè dào cài wèidào tài xiāng le, zhēnshì sèxiāngwèi jùquán!", th: "จานนี้หอมอร่อยมากเลย สีสันกลิ่นรสครบเครื่องจริงๆ!", focus: "太香了 (ไท่เซียงเลอ = หอมน่ากินมาก) คำชมอาหารอันดับ 1 ของคนจีน" },
        { text: "服务员，麻烦买单，剩下这些帮我打包一下。", pinyin: "Fúwùyuán, máfan mǎidān, shèngxià zhèxiē bāng wǒ dǎbāo yíxià.", th: "พนักงานครับ รบกวนเก็บเงิน และช่วยห่อที่เหลือกลับบ้านหน่อยครับ", focus: "买单 (ใหม่ตัน = เช็คบิล) + 打包 (ต่าเปา = ห่อกลับบ้าน)" }
      ]
    },

    // =========================================================================
    // ZH 3: Office & Polite Mandarin
    // =========================================================================
    {
      id: "sh-zh-work",
      lang: "zh",
      level: "HSK 3 • ออฟฟิศและธุรกิจ",
      accent: "#4F46E5",
      titleEn: "职场礼貌表达 (Zhíchǎng lǐmào)",
      titleTh: "พูดภาษาจีนสุภาพในที่ทำงาน",
      voice: "female",
      subtitle: "4 ประโยคมืออาชีพสำหรับประสานงาน ประชุม และส่งงานกับเพื่อนร่วมงานจีน",
      lines: [
        { text: "收到！这个方案我下午三点前发给您确认。", pinyin: "Shōudào! Zhège fāng'àn wǒ xiàwǔ sāndiǎn qián fā gěi nín quèrèn.", th: "รับทราบครับ! แผนงานนี้ผมจะส่งให้คุณยืนยันก่อนบ่ายสามนะครับ", focus: "ขึ้นต้นด้วย '收到!' (โซวเต้า = รับทราบ!) คือมาตรฐานออฟฟิศจีน" },
        { text: "不好意思打扰您一下，这件事方便现在聊两分钟吗？", pinyin: "Bùhǎoyìsi dǎrǎo nín yíxià, zhè jiàn shì fāngbiàn xiànzài liáo liǎng fēnzhōng ma?", th: "ขอโทษที่รบกวนสักครู่นะครับ เรื่องนี้สะดวกคุยสองนาทีตอนนี้ไหมครับ?", focus: "方便...吗 (สะดวก...ไหม) ทำให้คำขอสุภาพนุ่มนวลมาก" },
        { text: "大家这段时间都辛苦了，这个项目完成得非常出色！", pinyin: "Dàjiā zhè duàn shíjiān dōu xīnkǔ le, zhège xiàngmù wánchéng de fēicháng chūsè!", th: "ช่วงนี้ทุกคนเหนื่อยกันมาก โปรเจกต์นี้ทำออกมาได้ยอดเยี่ยมมากครับ!", focus: "出色 (ชูเซ่อ = โดดเด่น/ยอดเยี่ยม) คำชมระดับมืออาชีพ" },
        { text: "如果有任何问题，随时在微信上联系我就行。", pinyin: "Rúguǒ yǒu rènhé wèntí, suíshí zài Wēixìn shàng liánxì wǒ jiù xíng.", th: "ถ้ามีปัญหาอะไร ติดต่อผมทาง WeChat ได้ตลอดเวลาเลยนะครับ", focus: "随时 (สุยสือ = ตลอดเวลา) + 联系 (เหลียนซี่ = ติดต่อ)" }
      ]
    },

    // =========================================================================
    // ZH 4: China Travel Survival
    // =========================================================================
    {
      id: "sh-zh-travel",
      lang: "zh",
      level: "HSK 2–3 • เที่ยวจีนด้วยตัวเอง",
      accent: "#2563EB",
      titleEn: "中国自由行必备 (Zìyóuxíng bìbèi)",
      titleTh: "ประโยคเอาตัวรอดตอนเที่ยวจีนด้วยตัวเอง",
      voice: "male",
      subtitle: "4 ประโยคใช้จริงตั้งแต่ขึ้นรถไฟความเร็วสูง สแกนจ่าย จนถึงขอให้ถ่ายรูปให้",
      lines: [
        { text: "请问去上海的高铁在哪个检票口候车？", pinyin: "Qǐngwèn qù Shànghǎi de gāotiě zài nǎge jiǎnpiàokǒu hòuchē?", th: "ขอถามหน่อยครับ รถไฟความเร็วสูงไปเซี่ยงไฮ้ต้องรอที่ช่องตรวจตั๋วไหนครับ?", focus: "高铁 (เกาเถี่ย = รถไฟความเร็วสูง) + 检票口 (ช่องตรวจตั๋ว)" },
        { text: "师傅您好，麻烦送我去机场一号航站楼。", pinyin: "Shīfu nín hǎo, máfan sòng wǒ qù jīchǎng yīhào hángzhànlóu.", th: "สวัสดีครับคุณพี่คนขับ รบกวนไปส่งที่สนามบินเทอร์มินอล 1 นะครับ", focus: "เรียกคนขับแท็กซี่ว่า 师傅 (ซือฝุ) สุภาพและถูกใจคนขับจีนมาก!" },
        { text: "你好，可以麻烦帮我们拍一张合影吗？谢谢！", pinyin: "Nǐ hǎo, kěyǐ máfan bāng wǒmen pāi yì zhāng héyǐng ma? Xièxie!", th: "สวัสดีครับ รบกวนช่วยถ่ายรูปหมู่ให้พวกเราสักใบได้ไหมครับ? ขอบคุณครับ!", focus: "拍合影 (ไพ เหออิ๋ง = ถ่ายรูปรวมกัน)" },
        { text: "我的手机快没电了，请问附近可以借充电宝吗？", pinyin: "Wǒ de shǒujī kuài méidiàn le, qǐngwèn fùjìn kěyǐ jiè chōngdiànbǎo ma?", th: "มือถือผมใกล้แบตหมดแล้ว แถวนี้เช่าพาวเวอร์แบงก์ได้ที่ไหนไหมครับ?", focus: "充电宝 (ชงเตี้ยนเป่า = พาวเวอร์แบงก์) ศัพท์เอาตัวรอดสุดจำเป็นในจีน!" }
      ]
    }
  ];
})();
