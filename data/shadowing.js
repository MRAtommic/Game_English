(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  // Mode 2: Shadowing & A-B Repeat Studio (v113 — 12 Full Packs x 6 Lines = 72 Studio Neural Clips)
  // Strictly separated by course: 6 EN + 6 ZH
  // Audio: assets/shadowing/audio/{id}-s{1..6}.mp3 + WordBoundary timings in data/shadowing-timings.js
  DATA.SHADOWING_PACKS = [
    // ======================== EN 1 (6 lines) ========================
    {
      id: "sh-en-fast",
      lang: "en",
      level: "A2 • เอาตัวรอดจริง",
      accent: "#0F766E",
      titleEn: "When Natives Speak Too Fast",
      titleTh: "ขอให้ฝรั่งพูดช้าลงแบบมืออาชีพ",
      voice: "female",
      subtitle: "6 ประโยคทองเวลาฟังไม่ทัน ใช้จริงได้ทั้งประชุมงานและท่องเที่ยว",
      lines: [
        { text: "Sorry, I didn't quite catch that. Could you say it one more time?", th: "ขอโทษนะครับ เมื่อกี้ผมฟังไม่ทัน ช่วยพูดอีกครั้งได้ไหมครับ?", focus: "เชื่อมเสียง 'didn't quite' และเน้นเสียงคำว่า 'catch'" },
        { text: "Would you mind slowing down just a little bit for me?", th: "รบกวนช่วยพูดช้าลงอีกนิดนึงได้ไหมครับ?", focus: "ฝึกเชื่อมเสียง 'Would you' เป็น 'วูด-จู' และ 'just a little bit'" },
        { text: "So if I understand correctly, we are meeting at three today.", th: "ถ้าผมเข้าใจไม่ผิด วันนี้เรานัดเจอกันตอนบ่ายสามใช่ไหมครับ?", focus: "ใช้ทวนความเข้าใจก่อนจบเรื่อง ป้องกันพลาดนัด 100%" },
        { text: "Got it, that makes total sense now. Thanks for explaining!", th: "เข้าใจแล้วครับ ชัดเจนเลยตอนนี้ ขอบคุณที่อธิบายให้นะครับ!", focus: "เชื่อม 'Got it' (ก๊อท-ดิท) และเน้นเสียง 'total sense'" },
        { text: "Could you spell that name for me so I write it down right?", th: "ช่วยสะกดชื่อนั้นให้หน่อยได้ไหมครับ ผมจะได้จดให้ถูกต้อง?", focus: "เชื่อม 'write it down' เป็น 'ไรท์-ทิท-ดาวน์'" },
        { text: "Bear with me a second — English isn't my first language, so I want to be sure.", th: "รอผมแป๊บนึงนะครับ อังกฤษไม่ใช่ภาษาแม่ของผม เลยอยากเช็กให้ชัวร์", focus: "'Bear with me' = อดใจรอฉันหน่อยนะ สุภาพและโปรสุดๆ" }
      ]
    },

    // ======================== EN 2 (6 lines) ========================
    {
      id: "sh-en-office",
      lang: "en",
      level: "A2–B1 • ออฟฟิศอินเตอร์",
      accent: "#4F46E5",
      titleEn: "Natural Office Small Talk",
      titleTh: "ทักทายคุยเล่นกับเพื่อนร่วมงานฝรั่ง",
      voice: "male",
      subtitle: "6 ประโยคเปิดบทสนทนาตอนเช้า ประชุม และก่อนเลิกงานให้ดูเป็นกันเอง",
      lines: [
        { text: "Morning! How was your weekend? Did you do anything fun?", th: "มอร์นิ่ง! วันหยุดเป็นไงบ้าง? ไปทำอะไรสนุกๆ มาไหม?", focus: "ลากเสียงขึ้นท้ายคำถาม 'anything fun?' ให้ดูเป็นมิตร" },
        { text: "I'm grabbing a quick coffee. Can I bring you anything?", th: "กำลังจะลงไปซื้อกาแฟแป๊บเดียว ฝากซื้ออะไรไหม?", focus: "เชื่อมเสียง 'grabbing a' และ 'bring you'" },
        { text: "Sorry I'm running a few minutes behind. Thanks for waiting!", th: "ขอโทษที่ช้าไปสองสามนาทีนะ ขอบคุณที่รอครับ!", focus: "'running behind' = มาช้ากว่ากำหนด ธรรมชาติกว่า 'I am late'" },
        { text: "Let's call it a day. Have a relaxing evening, everyone!", th: "วันนี้พอแค่นี้ก่อนเนอะ พักผ่อนให้เต็มที่ตอนเย็นนะทุกคน!", focus: "เชื่อม 'call it a' เป็น 'คอล-ลิท-ดะ'" },
        { text: "I'll send over the updated slides right after lunch today.", th: "เดี๋ยวผมส่งสไลด์เวอร์ชันอัปเดตให้ทันทีหลังพักเที่ยงนะครับ", focus: "'send over' = ส่งไปให้, เน้นเสียง 'updated slides'" },
        { text: "Just wanted to check in and see how the project is coming along.", th: "แวะมาถามอัปเดตหน่อยว่าโปรเจกต์คืบหน้าไปถึงไหนแล้วครับ", focus: "'check in' + 'coming along' สำนวนออฟฟิศอเมริกันแท้" }
      ]
    },

    // ======================== EN 3 (6 lines) ========================
    {
      id: "sh-en-dining",
      lang: "en",
      level: "A1–A2 • ร้านอาหาร",
      accent: "#D97706",
      titleEn: "Ordering Food Like a Local",
      titleTh: "สั่งอาหารและเช็คบิลแบบเจ้าของภาษา",
      voice: "female",
      subtitle: "6 ประโยคเด็ดใช้ได้ทุกร้านอาหารต่างประเทศ ฟังแล้วลื่นหูทันที",
      lines: [
        { text: "Hi, could we get a table for two near the window, please?", th: "สวัสดีครับ ขอโต๊ะสำหรับ 2 ที่ใกล้หน้าต่างหน่อยได้ไหมครับ?", focus: "เชื่อม 'could we' และ 'table for two'" },
        { text: "What would you recommend for someone trying this for the first time?", th: "ถ้าเพิ่งมากินที่นี่ครั้งแรก คุณแนะนำเมนูไหนดีครับ?", focus: "เน้นเสียงคำว่า 'recommend' (เรค-เคอ-เมนด์)" },
        { text: "Everything tastes amazing! Could we also get some extra water?", th: "อาหารอร่อยมากทุกอย่างเลยครับ ขอน้ำเปล่าเพิ่มหน่อยได้ไหมครับ?", focus: "ออกเสียงท้าย 'tastes' และเชื่อม 'get some'" },
        { text: "Whenever you're ready, we'd love to take the check, please.", th: "ถ้าสะดวกเมื่อไหร่ รบกวนช่วยเก็บเงินด้วยนะครับ", focus: "'Whenever you're ready' ทำให้การเรียกเช็คบิลสุภาพสุดๆ" },
        { text: "Could I get the sauce on the side? I'm not great with super spicy food.", th: "ขอแยกซอสไว้ข้างๆ ได้ไหมครับ? ผมกินเผ็ดจัดไม่ค่อยเก่ง", focus: "'on the side' = ขอแยกซอส/น้ำจิ้มไว้ต่างหาก" },
        { text: "Could we split the bill on two separate cards, please?", th: "รบกวนแยกบิลจ่ายด้วยบัตรสองใบได้ไหมครับ?", focus: "'split the bill' = หารบิลแยกจ่าย ใช้บ่อยมากเวลาไปกับเพื่อน" }
      ]
    },

    // ======================== EN 4 (6 lines) ========================
    {
      id: "sh-en-travel",
      lang: "en",
      level: "B1 • ท่องเที่ยวฉุกเฉิน",
      accent: "#DC2626",
      titleEn: "Handling Flight Delays Calmly",
      titleTh: "รับมือไฟลต์ดีเลย์ & ขอความช่วยเหลือที่สนามบิน",
      voice: "male",
      subtitle: "6 ประโยคสำคัญเวลาเที่ยวบินล่าช้า ต่อเครื่อง หรือกระเป๋าเดินทางมีปัญหา",
      lines: [
        { text: "Excuse me, it looks like my flight has been delayed. Any updates?", th: "ขอโทษนะครับ ดูเหมือนไฟลต์ของผมจะดีเลย์ พอมีอัปเดตไหมครับ?", focus: "เชื่อม 'looks like' และออกเสียง 'delayed' (ดิ-เลด)" },
        { text: "I have a tight connection in Tokyo. Could you rebook me on an earlier flight?", th: "ผมมีต่อเครื่องกระชั้นชิดที่โตเกียว ช่วยเปลี่ยนเป็นไฟลต์ที่เร็วขึ้นได้ไหมครับ?", focus: "เน้นคำว่า 'tight connection' และ 'rebook'" },
        { text: "Could you point me in the direction of gate twenty-four?", th: "รบกวนช่วยชี้ทางไปเกต 24 ให้หน่อยได้ไหมครับ?", focus: "'point me in the direction of...' สุภาพและเจ้าของภาษาใช้บ่อยมาก" },
        { text: "Thank you so much for sorting that out for me. Really appreciate it!", th: "ขอบคุณมากที่ช่วยจัดการเรื่องนั้นให้ครับ ซาบซึ้งมากจริงๆ!", focus: "'sort out' = จัดการแก้ปัญหาให้เรียบร้อย" },
        { text: "My checked suitcase didn't show up on the carousel. Where do I file a report?", th: "กระเป๋าโหลดของผมไม่ออกมาบนสายพาน ต้องไปแจ้งเรื่องที่ไหนครับ?", focus: "'carousel' (แคร์-ระ-เซล) = สายพานรับกระเป๋า" },
        { text: "Is there an airport lounge or a quiet spot with power outlets nearby?", th: "แถวนี้มีเลานจ์สนามบินหรือมุมเงียบๆ ที่มีปลั๊กไฟไหมครับ?", focus: "'power outlets' = ปลั๊กเสียบชาร์จไฟ" }
      ]
    },

    // ======================== EN 5 (NEW — 6 lines) ========================
    {
      id: "sh-en-opinions",
      lang: "en",
      level: "B1 • ประชุม & ออกความเห็น",
      accent: "#0284C7",
      titleEn: "Sharing Opinions & Polite Disagreement",
      titleTh: "ออกความเห็นและแย้งอย่างสุภาพในที่ประชุม",
      voice: "female",
      subtitle: "6 ประโยคระดับโปรสำหรับแสดงความคิดเห็นและปฏิเสธแบบไม่เสียน้ำใจ",
      lines: [
        { text: "That's a really solid point, and I'd love to build on that idea.", th: "เป็นประเด็นที่เฉียบมากครับ และผมอยากต่อยอดไอเดียนั้นอีกนิด", focus: "'solid point' + 'build on' ภาษาประชุมระดับอินเตอร์" },
        { text: "I see where you're coming from, though I look at it a bit differently.", th: "ผมเข้าใจมุมมองของคุณนะ แต่ผมมองต่างออกไปอีกนิดนึง", focus: "วิธีแย้งแบบมืออาชีพที่ไม่ทำให้คนฟังเสียหน้า" },
        { text: "Honestly, I'd love to help, but my plate is completely full this week.", th: "พูดตรงๆ เลยผมอยากช่วยมาก แต่สัปดาห์นี้งานผมล้นมือจริงๆ ครับ", focus: "'my plate is full' = งานล้นมือแล้ว ปฏิเสธได้นุ่มนวลสุดๆ" },
        { text: "What if we test this on a smaller scale before rolling it out?", th: "จะดีไหมถ้าเราลองเทสต์สเกลเล็กๆ ก่อนปล่อยจริงทั้งหมด?", focus: "'roll it out' = ปล่อยใช้งานจริง" },
        { text: "Let's sleep on it tonight and make a final call tomorrow morning.", th: "เก็บไปนอนคิดคืนนี้ก่อน แล้วค่อยตัดสินใจขั้นสุดท้ายพรุ่งนี้เช้ากัน", focus: "'sleep on it' = เก็บไปคิดข้ามคืน, 'make a final call' = ฟันธง" },
        { text: "Thanks for bringing that up — it's definitely worth keeping in mind.", th: "ขอบคุณที่หยิบประเด็นนี้ขึ้นมาพูดครับ คุ้มค่าที่จะจำไว้พิจารณาเลย", focus: "'bring that up' + 'keep in mind'" }
      ]
    },

    // ======================== EN 6 (NEW — 6 lines) ========================
    {
      id: "sh-en-friends",
      lang: "en",
      level: "A2–B1 • มิตรภาพ & เข้าสังคม",
      accent: "#9333EA",
      titleEn: "Making Friends & Hanging Out",
      titleTh: "ชวนเพื่อนต่างชาติคุยและนัดเที่ยวแบบเป็นธรรมชาติ",
      voice: "male",
      subtitle: "6 ประโยคผูกมิตรกับเพื่อนใหม่ต่างชาติ คุยไหลลื่นไม่เดดแอร์",
      lines: [
        { text: "Hey! How long have you been living in this city? Do you love it here?", th: "เฮ้! คุณมาอยู่ที่เมืองนี้นานแค่ไหนแล้ว? ชอบที่นี่ไหม?", focus: "เชื่อม 'How long have you' และยกเสียงขึ้นท้ายคำถาม" },
        { text: "No way! I'm huge into street photography too — small world!", th: "จริงดิ! ฉันก็อินกับการถ่ายภาพสตรีทเหมือนกัน โลกกลมชะมัด!", focus: "'No way!' (จริงเหรอ!) + 'small world!' (โลกกลมมาก)" },
        { text: "Are you free sometime this weekend to grab dinner and catch up?", th: "สุดสัปดาห์นี้ว่างแวะไปกินข้าวอัปเดตชีวิตกันไหม?", focus: "'catch up' = เจอกันคุยอัปเดตเรื่องราวชีวิต" },
        { text: "Count me in! Just text me the address and I'll meet you there.", th: "นับฉันไปด้วยเลย! ส่งที่อยู่มาในแชตแล้วเดี๋ยวไปเจอกันที่นั่น", focus: "'Count me in!' = ไปด้วยคน! สั้นและกระตือรือร้นมาก" },
        { text: "Sorry I have to head out early — it was awesome hanging out with you!", th: "ขอโทษนะต้องขอตัวกลับก่อน สนุกมากเลยที่ได้มาเจอกันวันนี้!", focus: "'head out' = ออกเดินทางกลับ, 'hanging out' = ใช้เวลาด้วยกัน" },
        { text: "Let's definitely stay in touch! Here, let me add you on Instagram.", th: "ติดต่อกันไว้เรื่อยๆ นะ! มาเดี๋ยวฉันแอดไอจีไว้เลย", focus: "'stay in touch' = ติดต่อกันเรื่อยๆ นะ" }
      ]
    },

    // ======================== ZH 1 (6 lines) ========================
    {
      id: "sh-zh-daily",
      lang: "zh",
      level: "HSK 1–2 • ชีวิตประจำวัน",
      accent: "#0F766E",
      titleEn: "地道日常口语 (Dìdào rìcháng kǒuyǔ)",
      titleTh: "ประโยคทักทายสไตล์คนจีนแท้",
      voice: "female",
      subtitle: "6 ประโยคที่คนจีนพูดจริงทุกวัน ฝึกออกเสียงวรรณยุกต์ให้เป๊ะ",
      lines: [
        { text: "好久不见！最近忙什么呢，过得怎么样？", pinyin: "Hǎojiǔ bújiàn! Zuìjìn máng shénme ne, guò de zěnmeyàng?", th: "ไม่ได้เจอกันนานเลย! ช่วงนี้ยุ่งอะไรอยู่ เป็นยังไงบ้าง?", focus: "เน้นจังหวะวรรณยุกต์ 'hǎojiǔ bújiàn' (เห่าจิ่ว ปู๋เจี้ยน)" },
        { text: "不好意思，刚才没听清楚，能再说一遍吗？", pinyin: "Bùhǎoyìsi, gāngcái méi tīng qīngchu, néng zài shuō yíbiàn ma?", th: "ขอโทษนะครับ เมื่อกี้ฟังไม่ชัด ช่วยพูดอีกรอบได้ไหมครับ?", focus: "พูด '不好意思' (ปู้เห่าอี้สึ) ให้ลื่นไหลเป็นธรรมชาติ" },
        { text: "没关系，小意思，不用这么客气！", pinyin: "Méi guānxi, xiǎoyìsi, búyòng zhème kèqi!", th: "ไม่เป็นไรเลย เรื่องเล็กน้อย ไม่ต้องเกรงใจขนาดนี้!", focus: "小意思 (เสี่ยวอี้สึ) = เรื่องเล็กน้อย คนจีนพูดบ่อยมาก" },
        { text: "太感谢你了，改天我请你喝咖啡！", pinyin: "Tài gǎnxiè nǐ le, gǎitiān wǒ qǐng nǐ hē kāfēi!", th: "ขอบคุณนายมากเลย วันหลังฉันเลี้ยงกาแฟนะ!", focus: "改天 (ไก่เทียน = วันหลัง) ใช้จบการสนทนาแบบเป็นกันเองสุดๆ" },
        { text: "今天的天气真舒服，非常适合出去散步！", pinyin: "Jīntiān de tiānqì zhēn shūfu, fēicháng shìhé chūqù sànbù!", th: "อากาศวันนี้สบายจังเลย เหมาะกับการออกไปเดินเล่นมาก!", focus: "เน้นเสียง '舒服 (shūfu)' และ '散步 (sànbù)'" },
        { text: "不早了，我先回去了，有空再联系啊！", pinyin: "Bù zǎo le, wǒ xiān huíqù le, yǒukòng zài liánxì a!", th: "ดึกแล้ว ฉันขอตัวกลับก่อนนะ ว่างๆ ค่อยติดต่อกัน!", focus: "'不早了' (ไม่เช้าแล้ว = ดึกแล้ว) วิธีขอตัวกลับที่ธรรมชาติมาก" }
      ]
    },

    // ======================== ZH 2 (6 lines) ========================
    {
      id: "sh-zh-food",
      lang: "zh",
      level: "HSK 2 • ร้านอาหารจีน",
      accent: "#D97706",
      titleEn: "餐厅点菜实战 (Cāntīng diǎncài)",
      titleTh: "สั่งอาหารที่ร้านอาหารจีนแบบคล่องปรื๋อ",
      voice: "male",
      subtitle: "6 ประโยคสำคัญตั้งแต่เลือกเมนู ขอไม่เผ็ด ไปจนถึงเรียกเก็บเงิน",
      lines: [
        { text: "服务员，请问你们这里有什么招牌菜推荐吗？", pinyin: "Fúwùyuán, qǐngwèn nǐmen zhèlǐ yǒu shénme zhāopáicài tuījiàn ma?", th: "พนักงานครับ ที่นี่มีเมนูซิกเนเจอร์อะไรแนะนำบ้างไหมครับ?", focus: "招牌菜 (เจาไผไช่ = เมนูเด็ดประจำร้าน) พูดแล้วดูโปรทันที!" },
        { text: "麻烦这道菜不要放香菜，微微辣就可以了。", pinyin: "Máfan zhè dào cài búyào fàng xiāngcài, wēiwēi là jiù kěyǐ le.", th: "รบกวนจานนี้ไม่ใส่ผักชี เผ็ดนิดเดียวพอนะครับ", focus: "อย่าลืมคำว่า 不要放... (ไม่ใส่...) กับ 微微辣 (เผ็ดน้อยมาก)" },
        { text: "这道菜味道太香了，真是色香味俱全！", pinyin: "Zhè dào cài wèidào tài xiāng le, zhēnshì sèxiāngwèi jùquán!", th: "จานนี้หอมอร่อยมากเลย สีสันกลิ่นรสครบเครื่องจริงๆ!", focus: "太香了 (ไท่เซียงเลอ = หอมน่ากินมาก) คำชมอาหารอันดับ 1 ของคนจีน" },
        { text: "服务员，麻烦买单，剩下这些帮我打包一下。", pinyin: "Fúwùyuán, máfan mǎidān, shèngxià zhèxiē bāng wǒ dǎbāo yíxià.", th: "พนักงานครับ รบกวนเก็บเงิน และช่วยห่อที่เหลือกลับบ้านหน่อยครับ", focus: "买单 (ใหม่ตัน = เช็คบิล) + 打包 (ต่าเปา = ห่อกลับบ้าน)" },
        { text: "请问我们点的宫保鸡丁大概还要等多久？", pinyin: "Qǐngwèn wǒmen diǎn de gōngbǎo jīdīng dàgài hái yào děng duōjiǔ?", th: "ขอถามหน่อยครับ ไก่ผัดเม็ดมะม่วงที่เราสั่งต้องรออีกนานไหมครับ?", focus: "大概还要等多久 (ต้องรออีกประมาณนานแค่ไหน)" },
        { text: "麻烦再帮我们加一点儿热水和两双筷子，谢谢！", pinyin: "Máfan zài bāng wǒmen jiā yìdiǎnr rèshuǐ hé liǎng shuāng kuàizi, xièxie!", th: "รบกวนช่วยเติมน้ำร้อนกับขอตะเกียบเพิ่มสองคู่ครับ ขอบคุณ!", focus: "两双筷子 (เหลี่ยง ซวง ไคว่จึ = ตะเกียบสองคู่)" }
      ]
    },

    // ======================== ZH 3 (6 lines) ========================
    {
      id: "sh-zh-work",
      lang: "zh",
      level: "HSK 3 • ออฟฟิศและธุรกิจ",
      accent: "#4F46E5",
      titleEn: "职场礼貌表达 (Zhíchǎng lǐmào)",
      titleTh: "พูดภาษาจีนสุภาพในที่ทำงาน",
      voice: "female",
      subtitle: "6 ประโยคมืออาชีพสำหรับประสานงาน ประชุม และส่งงานกับเพื่อนร่วมงานจีน",
      lines: [
        { text: "收到！这个方案我下午三点前发给您确认。", pinyin: "Shōudào! Zhège fāng'àn wǒ xiàwǔ sāndiǎn qián fā gěi nín quèrèn.", th: "รับทราบครับ! แผนงานนี้ผมจะส่งให้คุณยืนยันก่อนบ่ายสามนะครับ", focus: "ขึ้นต้นด้วย '收到!' (โซวเต้า = รับทราบ!) คือมาตรฐานออฟฟิศจีน" },
        { text: "不好意思打扰您一下，这件事方便现在聊两分钟吗？", pinyin: "Bùhǎoyìsi dǎrǎo nín yíxià, zhè jiàn shì fāngbiàn xiànzài liáo liǎng fēnzhōng ma?", th: "ขอโทษที่รบกวนสักครู่นะครับ เรื่องนี้สะดวกคุยสองนาทีตอนนี้ไหมครับ?", focus: "方便...吗 (สะดวก...ไหม) ทำให้คำขอสุภาพนุ่มนวลมาก" },
        { text: "大家这段时间都辛苦了，这个项目完成得非常出色！", pinyin: "Dàjiā zhè duàn shíjiān dōu xīnkǔ le, zhège xiàngmù wánchéng de fēicháng chūsè!", th: "ช่วงนี้ทุกคนเหนื่อยกันมาก โปรเจกต์นี้ทำออกมาได้ยอดเยี่ยมมากครับ!", focus: "出色 (ชูเซ่อ = โดดเด่น/ยอดเยี่ยม) คำชมระดับมืออาชีพ" },
        { text: "如果有任何问题，随时在微信上联系我就行。", pinyin: "Rúguǒ yǒu rènhé wèntí, suíshí zài Wēixìn shàng liánxì wǒ jiù xíng.", th: "ถ้ามีปัญหาอะไร ติดต่อผมทาง WeChat ได้ตลอดเวลาเลยนะครับ", focus: "随时 (สุยสือ = ตลอดเวลา) + 联系 (เหลียนซี่ = ติดต่อ)" },
        { text: "关于这个细节，我有一点小建议想和大家讨论一下。", pinyin: "Guānyú zhège xìjié, wǒ yǒu yìdiǎn xiǎo jiànyì xiǎng hé dàjiā tǎolùn yíxià.", th: "เกี่ยวกับรายละเอียดจุดนี้ ผมมีข้อเสนอแนะเล็กน้อยอยากคุยกับทุกคนครับ", focus: "小建议 (ข้อเสนอแนะเล็กน้อย) พูดแล้วดูถ่อมตัวและมืออาชีพ" },
        { text: "感谢各位的配合，今天的会议就先到这里吧！", pinyin: "Gǎnxiè gèwèi de pèihé, jīntiān de huìyì jiù xiān dào zhèlǐ ba!", th: "ขอบคุณความร่วมมือของทุกท่าน การประชุมวันนี้ขอจบเพียงเท่านี้ครับ!", focus: "配合 (เพ่ยเหอ = ความร่วมมือ) ปิดประชุมอย่างสง่างาม" }
      ]
    },

    // ======================== ZH 4 (6 lines) ========================
    {
      id: "sh-zh-travel",
      lang: "zh",
      level: "HSK 2–3 • เที่ยวจีนด้วยตัวเอง",
      accent: "#2563EB",
      titleEn: "中国自由行必备 (Zìyóuxíng bìbèi)",
      titleTh: "ประโยคเอาตัวรอดตอนเที่ยวจีนด้วยตัวเอง",
      voice: "male",
      subtitle: "6 ประโยคใช้จริงตั้งแต่ขึ้นรถไฟความเร็วสูง เรียกรถ จนถึงเช่าพาวเวอร์แบงก์",
      lines: [
        { text: "请问去上海的高铁在哪个检票口候车？", pinyin: "Qǐngwèn qù Shànghǎi de gāotiě zài nǎge jiǎnpiàokǒu hòuchē?", th: "ขอถามหน่อยครับ รถไฟความเร็วสูงไปเซี่ยงไฮ้ต้องรอที่ช่องตรวจตั๋วไหนครับ?", focus: "高铁 (เกาเถี่ย = รถไฟความเร็วสูง) + 检票口 (ช่องตรวจตั๋ว)" },
        { text: "师傅您好，麻烦送我去机场一号航站楼。", pinyin: "Shīfu nín hǎo, máfan sòng wǒ qù jīchǎng yīhào hángzhànlóu.", th: "สวัสดีครับคุณพี่คนขับ รบกวนไปส่งที่สนามบินเทอร์มินอล 1 นะครับ", focus: "เรียกคนขับแท็กซี่ว่า 师傅 (ซือฝุ) สุภาพและถูกใจคนขับจีนมาก!" },
        { text: "你好，可以麻烦帮我们拍一张合影吗？谢谢！", pinyin: "Nǐ hǎo, kěyǐ máfan bāng wǒmen pāi yì zhāng héyǐng ma? Xièxie!", th: "สวัสดีครับ รบกวนช่วยถ่ายรูปหมู่ให้พวกเราสักใบได้ไหมครับ? ขอบคุณครับ!", focus: "拍合影 (ไพ เหออิ๋ง = ถ่ายรูปรวมกัน)" },
        { text: "我的手机快没电了，请问附近可以借充电宝吗？", pinyin: "Wǒ de shǒujī kuài méidiàn le, qǐngwèn fùjìn kěyǐ jiè chōngdiànbǎo ma?", th: "มือถือผมใกล้แบตหมดแล้ว แถวนี้เช่าพาวเวอร์แบงก์ได้ที่ไหนไหมครับ?", focus: "充电宝 (ชงเตี้ยนเป่า = พาวเวอร์แบงก์) ศัพท์เอาตัวรอดสุดจำเป็นในจีน!" },
        { text: "请问这个景点的门票可以在手机上预约吗？", pinyin: "Qǐngwèn zhège jǐngdiǎn de ménpiào kěyǐ zài shǒujī shàng yùyuē ma?", th: "ขอถามหน่อยครับ ตั๋วเข้าสถานที่ท่องเที่ยวนี้จองผ่านมือถือได้ไหมครับ?", focus: "景点 (สถานที่เที่ยว) + 预约 (จองล่วงหน้า)" },
        { text: "麻烦请问一下，附近哪儿有可以换现金的银行？", pinyin: "Máfan qǐngwèn yíxià, fùjìn nǎr yǒu kěyǐ huàn xiànjīn de yínháng?", th: "ขอรบกวนถามหน่อย แถวนี้มีธนาคารที่แลกเงินสดได้ตรงไหนไหมครับ?", focus: "换现金 (ห้วน เสี้ยนจิน = แลกเงินสด)" }
      ]
    },

    // ======================== ZH 5 (NEW — 6 lines) ========================
    {
      id: "sh-zh-wechat",
      lang: "zh",
      level: "HSK 2–3 • แชต WeChat",
      accent: "#059669",
      titleEn: "微信聊天高频句 (Wēixìn liáotiān)",
      titleTh: "ประโยคฮิตแชต WeChat กับเพื่อนจีน",
      voice: "female",
      subtitle: "6 ประโยคส่งเสียงและแชตกับเพื่อนจีนให้ดูสนิทและทันสมัย",
      lines: [
        { text: "在吗？刚才在开会，没来得及回你消息！", pinyin: "Zài ma? Gāngcái zài kāihuì, méi láidejí huí nǐ xiāoxi!", th: "อยู่ไหม? เมื่อกี้ติดประชุมอยู่ เลยตอบข้อความไม่ทัน!", focus: "没来得及 (เหมย ไหลเต๋อจี๋ = ทำไม่ทัน) คำฮิต HSK 3–4!" },
        { text: "哈哈笑死我了，你发来的这个视频太有趣了！", pinyin: "Hāhā xiàosǐ wǒ le, nǐ fālái de zhège shìpín tài yǒuqù le!", th: "ฮ่าๆ ขำจะตายอยู่แล้ว คลิปที่นายส่งมาตลกมาก!", focus: "笑死我了 (เซี่ยวสือหวั่วเลอ = ขำตายเลย) วัยรุ่นจีนพูดทุกวัน!" },
        { text: "我已经到门口啦，你慢慢来不用着急。", pinyin: "Wǒ yǐjīng dào ménkǒu la, nǐ mànmàn lái búyòng zháojí.", th: "ฉันถึงหน้าประตูแล้วนะ นายค่อยๆ มาไม่ต้องรีบ", focus: "ถึงแล้วทักเพื่อนแบบอบอุ่นไม่กดดัน" },
        { text: "等你安全到家了，记得给我发个消息报平安哦。", pinyin: "Děng nǐ ānquán dàojiā le, jìde gěi wǒ fā gè xiāoxi bào píng'ān o.", th: "ถึงบ้านปลอดภัยแล้วอย่าลืมทักมาบอกกันด้วยนะ", focus: "报平安 (เป้า ผิงอัน = ส่งข่าวว่าถึงปลอดภัยแล้ว) น่ารักมาก!" },
        { text: "周末我想去看新上映的电影，你要不要一起去？", pinyin: "Zhōumò wǒ xiǎng qù kàn xīn shàngyìng de diànyǐng, nǐ yào bu yào yìqǐ qù?", th: "เสาร์อาทิตย์นี้ฉันอยากไปดูหนังเข้าใหม่ ไปด้วยกันไหม?", focus: "新上映 (ซิน ซั่งอิ้ง = เพิ่งเข้าฉายใหม่)" },
        { text: "一言为定，回头把定位发你，晚安早点睡！", pinyin: "Yìyánwéidìng, huítóu bǎ dìngwèi fā nǐ, wǎn'ān zǎodiǎn shuì!", th: "ตกลงตามนั้น เดี๋ยวส่งปักหมุดให้ ฝันดีรีบนอนนะ!", focus: "定位 (ติ้งเว่ย = ปักหมุดโลเคชัน) + 晚安 (ฝันดี)" }
      ]
    },

    // ======================== ZH 6 (NEW — 6 lines) ========================
    {
      id: "sh-zh-feelings",
      lang: "zh",
      level: "HSK 3 • อารมณ์ & ปฏิเสธสุภาพ",
      accent: "#9333EA",
      titleEn: "表达情绪与礼貌拒绝 (Biǎodá qíngxù)",
      titleTh: "บอกความรู้สึก & ปฏิเสธคนจีนอย่างนุ่มนวล",
      voice: "male",
      subtitle: "6 ประโยคช่วยสื่อสารความรู้สึกจริงใจและปฏิเสธแบบรักษาน้ำใจ",
      lines: [
        { text: "真不好意思，我那天刚好有别的安排，下次一定去！", pinyin: "Zhēn bùhǎoyìsi, wǒ nà tiān gānghǎo yǒu biéde ānpái, xià cì yídìng qù!", th: "ขอโทษจริงๆ นะ วันนั้นฉันติดธุระอื่นพอดี รอบหน้าไปแน่นอน!", focus: "刚好有安排 (ติดนัดพอดี) วิธีปฏิเสธที่ถนอมน้ำใจที่สุดในจีน!" },
        { text: "听你这么说我放心多了，之前一直挺担心的。", pinyin: "Tīng nǐ zhème shuō wǒ fàngxīn duō le, zhīqián yìzhí tǐng dānxīn de.", th: "ฟังนายพูดแบบนี้ฉันก็โล่งใจขึ้นเยอะ เมื่อก่อนกังวลอยู่ตลอดเลย", focus: "放心多了 (โล่งใจขึ้นเยอะเลย) คู่กับ 担心 (กังวล)" },
        { text: "别给自己太大压力，慢慢调整心态，一切都会变好的。", pinyin: "Bié gěi zìjǐ tài dà yālì, mànmàn tiáozhěng xīntài, yíqiè dōu huì biànhǎo de.", th: "อย่ากดดันตัวเองมากไป ค่อยๆ ปรับใจนะ ทุกอย่างจะดีขึ้นเอง", focus: "压力 (ความกดดัน) + 心态 (สภาพจิตใจ) ใช้ปลอบเพื่อนได้ซึ้งมาก!" },
        { text: "你今天穿这件衣服特别显精神，非常适合你！", pinyin: "Nǐ jīntiān chuān zhè jiàn yīfu tèbié xiǎn jīngshen, fēicháng shìhé nǐ!", th: "วันนี้เธอใส่เสื้อตัวนี้แล้วดูสดใสมีออร่ามาก เข้ากับเธอสุดๆ!", focus: "显精神 (เสี่ยน จิงเสิน = ดูสดใสกระปรี้กระเปร่า)" },
        { text: "能认识你这么靠谱的朋友，我真的觉得很幸运！", pinyin: "Néng rènshi nǐ zhème kàopǔ de péngyou, wǒ zhēnde juéde hěn xìngyùn!", th: "ที่ได้รู้จักเพื่อนที่พึ่งพาได้อย่างนาย ฉันรู้สึกโชคดีจริงๆ!", focus: "靠谱 (เข่าผู่ = ไว้ใจได้/พึ่งพาได้) คำชมระดับท็อปของคนจีน!" },
        { text: "不管遇到什么困难，只要需要帮忙，随时告诉我！", pinyin: "Bùguǎn yùdào shénme kùnnan, zhǐyào xūyào bāngmáng, suíshí gàosu wǒ!", th: "ไม่ว่าจะเจอปัญหาอะไร ขอแค่ต้องการความช่วยเหลือ บอกฉันได้ตลอดเลยนะ!", focus: "不管...只要... (ไม่ว่า...ขอแค่...) โครงสร้าง HSK 3–4 ตัวท็อป!" }
      ]
    }
  ];
})();
