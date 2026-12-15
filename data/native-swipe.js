(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  // Mode 3: Native vs Textbook Swipe Quiz (v112)
  // 40 High-Impact Cards strictly separated by course: 20 EN + 20 ZH
  // isNative: true  -> Swipe RIGHT ("เจ้าของภาษาพูดจริง!")
  // isNative: false -> Swipe LEFT  ("แปลตรงตัว / แข็งไป!")
  DATA.NATIVE_SWIPE_CARDS = [
    // ======================== ENGLISH (20 CARDS) ========================
    {
      id: "ns-en-1", lang: "en", context: "อยากบอกว่า 'ยุ่งมากจนหัวหมุน'",
      phrase: "I'm completely swamped today!", isNative: true,
      nativeUpgrade: "I'm completely swamped today!",
      th: "วันนี้ฉันยุ่งจนหัวหมุนเลย!",
      explain: "เจ้าของภาษานิยมใช้ 'swamped' แทน 'very very busy' ฟังดูธรรมชาติมากครับ!"
    },
    {
      id: "ns-en-2", lang: "en", context: "อยากบอกว่า 'ฉันชอบมันมากเลย'",
      phrase: "I very like this song.", isNative: false,
      nativeUpgrade: "I'm really into this song!",
      th: "ฉันอินกับเพลงนี้มากเลย!",
      explain: "ภาษาอังกฤษห้ามวาง 'very' หน้าคำกริยา 'like' ครับ! เปลี่ยนเป็น 'really like' หรือ 'really into' จะโปรทันที"
    },
    {
      id: "ns-en-3", lang: "en", context: "อยากบอกเพื่อนว่า 'เดี๋ยวฉันเลี้ยงเอง'",
      phrase: "It's on me today!", isNative: true,
      nativeUpgrade: "It's on me today!",
      th: "วันนี้ฉันเลี้ยงเอง!",
      explain: "'It's on me' = มื้อนี้ฉันจ่ายเอง เป็นสำนวนสั้นที่ฝรั่งพูดกันทุกวันครับ!"
    },
    {
      id: "ns-en-4", lang: "en", context: "อยากขอให้ช่วย 'เปิดไฟหน่อย'",
      phrase: "Can you open the light?", isNative: false,
      nativeUpgrade: "Could you turn on the light?",
      th: "ช่วยเปิดไฟให้หน่อยได้ไหม?",
      explain: "เครื่องใช้ไฟฟ้าต้องใช้ 'turn on / switch on' เสมอครับ ไม่ใช้ 'open' แบบแปลตรงตัวจากภาษาไทย"
    },
    {
      id: "ns-en-5", lang: "en", context: "อยากบอกทีมว่า 'วันนี้เลิกงานแค่นี้ก่อนเนอะ'",
      phrase: "Let's call it a day!", isNative: true,
      nativeUpgrade: "Let's call it a day!",
      th: "วันนี้พอแค่นี้ก่อนเนอะ!",
      explain: "สำนวนฮิตติดปากในออฟฟิศทั่วโลก แปลว่าหยุดทำงานของวันนี้แล้วกลับบ้านกันเถอะ"
    },
    {
      id: "ns-en-6", lang: "en", context: "อยากถามฝรั่งว่า 'คุณกำลังคิดอะไรอยู่?'",
      phrase: "What do you think in your heart?", isNative: false,
      nativeUpgrade: "What's on your mind?",
      th: "กำลังคิดเรื่องอะไรอยู่เหรอ?",
      explain: "ไม่ต้องแปลตรงตัวว่า 'in your heart' ใช้ 'What's on your mind?' ฟังดูอบอุ่นและเป็นธรรมชาติสุดๆ!"
    },
    {
      id: "ns-en-7", lang: "en", context: "อยากบอกว่า 'ขอเวลาแป๊บเดียวนะ'",
      phrase: "Hang on a sec!", isNative: true,
      nativeUpgrade: "Hang on a sec!",
      th: "รอแป๊บเดียวนะ!",
      explain: "ธรรมชาติกว่า 'Please wait a moment' มากเวลาคุยกับเพื่อนหรือเพื่อนร่วมงานครับ"
    },
    {
      id: "ns-en-8", lang: "en", context: "อยากบอกว่า 'เดี๋ยวฉันไปกินข้าวก่อนนะ'",
      phrase: "I go to eat rice first.", isNative: false,
      nativeUpgrade: "I'm gonna grab a bite to eat.",
      th: "เดี๋ยวไปหาอะไรกินก่อนนะ",
      explain: "'eat rice' เป็นการแปลตรงตัวจากภาษาไทยครับ เจ้าของภาษาใช้ 'grab a bite' หรือ 'have lunch/dinner'"
    },
    {
      id: "ns-en-9", lang: "en", context: "อยากบอกว่า 'เรื่องง่ายนิดเดียว สบายมาก!'",
      phrase: "It's a piece of cake!", isNative: true,
      nativeUpgrade: "It's a piece of cake!",
      th: "ง่ายเหมือนปอกกล้วยเลย!",
      explain: "สำนวนยอดฮิตที่ตรงกับ 'ง่ายเหมือนปอกกล้วยเข้าปาก' ของไทยเป๊ะเลยครับ"
    },
    {
      id: "ns-en-10", lang: "en", context: "อยากชมว่า 'ชุดเธอสวยจังวันนี้'",
      phrase: "You are very look good today.", isNative: false,
      nativeUpgrade: "You look great today!",
      th: "วันนี้เธอแต่งตัวดูดีจังเลย!",
      explain: "ห้ามใส่ทั้ง 'are' และ 'look' ติดกันครับ ใช้ 'You look great!' สั้น คม และถูกต้องเป๊ะ"
    },
    {
      id: "ns-en-11", lang: "en", context: "อยากบอกว่า 'ฉันเห็นด้วยสุดๆ เลย!'",
      phrase: "Couldn't agree more!", isNative: true,
      nativeUpgrade: "Couldn't agree more!",
      th: "เห็นด้วยที่สุดไปเลย!",
      explain: "ฝรั่งใช้ประโยคนี้บ่อยมากเวลาเห็นด้วยแบบ 100% ฟังดูฉลาดและโปรกว่า 'I agree with you'"
    },
    {
      id: "ns-en-12", lang: "en", context: "อยากถามราคาสินค้าในร้าน",
      phrase: "How much of this one price?", isNative: false,
      nativeUpgrade: "How much is this one?",
      th: "อันนี้ราคาเท่าไหร่ครับ?",
      explain: "ไม่ต้องเติม 'price' ซ้ำหลัง 'How much' เพราะคำว่า How much ถามราคาอยู่แล้วครับ!"
    },
    {
      id: "ns-en-13", lang: "en", context: "อยากบอกว่า 'ขอโทษที่ตอบแชตช้านะ'",
      phrase: "Sorry for the late reply!", isNative: true,
      nativeUpgrade: "Sorry for the late reply!",
      th: "ขอโทษที่ตอบกลับช้านะครับ!",
      explain: "ประโยคมาตรฐานที่ใช้ได้ทั้งอีเมลงานและแชตส่วนตัวกับชาวต่างชาติครับ"
    },
    {
      id: "ns-en-14", lang: "en", context: "อยากบอกว่า 'วันนี้ฝนตกหนักมาก'",
      phrase: "Today rain is very big.", isNative: false,
      nativeUpgrade: "It's pouring outside!",
      th: "ข้างนอกฝนเทลงมาหนักมาก!",
      explain: "ภาษาอังกฤษไม่ใช้ 'big rain' ครับ ใช้ 'raining heavily' หรือแบบเจ้าของภาษาสุดๆ คือ 'It's pouring!'"
    },
    {
      id: "ns-en-15", lang: "en", context: "อยากบอกว่า 'ไม่ได้เจอกันนานเลยนะ!'",
      phrase: "Long time no see!", isNative: true,
      nativeUpgrade: "Long time no see!",
      th: "ไม่ได้เจอกันนานเลยนะ!",
      explain: "แม้จะสั้นเหมือนผิดไวยากรณ์ แต่เป็นสำนวนเจ้าของภาษาที่ใช้กันจริงทั่วโลกเลยครับ!"
    },
    {
      id: "ns-en-16", lang: "en", context: "อยากบอกว่า 'ฉันลืมเอาโทรศัพท์มา'",
      phrase: "I forgot my phone at home.", isNative: false,
      nativeUpgrade: "I left my phone at home.",
      th: "ฉันลืมวางมือถือไว้ที่บ้าน",
      explain: "เมื่อระบุสถานที่ (at home) เจ้าของภาษาใช้ 'left' (ทิ้งไว้/ลืมไว้) แทน 'forgot' ครับ!"
    },
    {
      id: "ns-en-17", lang: "en", context: "อยากบอกว่า 'ไม่เป็นไรเลย ไม่ต้องคิดมาก'",
      phrase: "No worries at all!", isNative: true,
      nativeUpgrade: "No worries at all!",
      th: "ไม่เป็นไรเลย สบายมาก!",
      explain: "'No worries' เป็นวิธีตอบรับคำขอโทษและคำขอบคุณที่อบอุ่นและทันสมัยมากครับ"
    },
    {
      id: "ns-en-18", lang: "en", context: "อยากถามว่า 'ห้องน้ำอยู่ไหนครับ'",
      phrase: "Where is the toilet room?", isNative: false,
      nativeUpgrade: "Excuse me, where's the restroom?",
      th: "ขอโทษนะครับ ห้องน้ำอยู่ทางไหนครับ?",
      explain: "ไม่ต้องเติม 'room' หลัง toilet ครับ และในที่สาธารณะใช้ 'restroom / washroom' สุภาพกว่ามาก!"
    },
    {
      id: "ns-en-19", lang: "en", context: "อยากบอกว่า 'เข้าใจเลย ฟังดูมีเหตุผลมาก'",
      phrase: "That makes total sense!", isNative: true,
      nativeUpgrade: "That makes total sense!",
      th: "เข้าใจเลย สมเหตุสมผลมาก!",
      explain: "ใช้ตอบรับตอนฟังเพื่อนหรือหัวหน้าอธิบายงาน ฟังดูโปรสุดๆ ครับ!"
    },
    {
      id: "ns-en-20", lang: "en", context: "อยากบอกว่า 'ฉันกำลังไปถึงแล้ว'",
      phrase: "I am coming to arrive.", isNative: false,
      nativeUpgrade: "I'm on my way!",
      th: "กำลังเดินทางไปนะ!",
      explain: "ประโยคสั้นๆ ทรงพลัง 'I'm on my way!' ใช้แทน 'coming to arrive' ได้เลยครับ!"
    },

    // ======================== CHINESE (20 CARDS) ========================
    {
      id: "ns-zh-1", lang: "zh", context: "อยากชมว่าอาหาร 'อร่อยหอมสุดๆ ไปเลย!'",
      phrase: "这也太香了吧！", pinyin: "Zhè yě tài xiāng le ba!", isNative: true,
      nativeUpgrade: "这也太香了吧！ (Zhè yě tài xiāng le ba!)",
      th: "อันนี้มันหอมอร่อยสุดๆ ไปเลย!",
      explain: "คนจีนแท้ชมของอร่อยด้วย '太香了' บ่อยกว่า '很好吃' เสียอีกครับ ฟังแล้วอินมาก!"
    },
    {
      id: "ns-zh-2", lang: "zh", context: "อยากบอกว่า 'ฉันไปกินข้าวกับเพื่อน'",
      phrase: "我去吃饭和朋友。", pinyin: "Wǒ qù chīfàn hé péngyou.", isNative: false,
      nativeUpgrade: "我和朋友去吃饭。 (Wǒ hé péngyou qù chīfàn.)",
      th: "ฉันไปกินข้าวกับเพื่อน",
      explain: "ภาษาจีนต้องวาง '和 + ใคร' ไว้หน้าคำกริยาเสมอครับ ห้ามวางไว้ท้ายประโยคแบบภาษาไทย!"
    },
    {
      id: "ns-zh-3", lang: "zh", context: "อยากบอกว่า 'ไม่เป็นไร เรื่องจิ๊บๆ เอง'",
      phrase: "没事儿，小意思！", pinyin: "Méishìr, xiǎoyìsi!", isNative: true,
      nativeUpgrade: "没事儿，小意思！ (Méishìr, xiǎoyìsi!)",
      th: "ไม่เป็นไรเลย เรื่องเล็กน้อย!",
      explain: "เป็นกันเองและเป็นธรรมชาติกว่า '没关系' แบบท่องตำรามากครับ!"
    },
    {
      id: "ns-zh-4", lang: "zh", context: "อยากบอกว่า 'ฉันอยู่ที่บ้านอ่านหนังสือ'",
      phrase: "我读书在家。", pinyin: "Wǒ dúshū zài jiā.", isNative: false,
      nativeUpgrade: "我在家看书。 (Wǒ zài jiā kànshū.)",
      th: "ฉันอ่านหนังสืออยู่ที่บ้าน",
      explain: "ไวยากรณ์จีนต้องเอา 'สถานที่ (在家)' วางหน้า 'การกระทำ (看书)' เสมอครับ!"
    },
    {
      id: "ns-zh-5", lang: "zh", context: "อยากชมเพื่อนว่า 'นายเก่งเทพมาก!'",
      phrase: "你也太厉害了吧！", pinyin: "Nǐ yě tài lìhai le ba!", isNative: true,
      nativeUpgrade: "你也太厉害了吧！ (Nǐ yě tài lìhai le ba!)",
      th: "นายจะเก่งเกินไปแล้วนะ!",
      explain: "โครงสร้าง '太...了吧' ช่วยเพิ่มอารมณ์ทึ่งแบบคนจีนพูดคุยกันจริงเลยครับ!"
    },
    {
      id: "ns-zh-6", lang: "zh", context: "อยากบอกว่า 'ฉันมีเพื่อน 2 คน'",
      phrase: "我有二个朋友。", pinyin: "Wǒ yǒu èr gè péngyou.", isNative: false,
      nativeUpgrade: "我有两个朋友。 (Wǒ yǒu liǎng gè péngyou.)",
      th: "ฉันมีเพื่อนสองคน",
      explain: "เมื่อมีลักษณนาม (个) ตามหลัง เลข 2 ต้องใช้ '两 (liǎng)' เสมอ ห้ามใช้ 二 (èr) ครับ!"
    },
    {
      id: "ns-zh-7", lang: "zh", context: "อยากบอกว่า 'เหนื่อยจนหมดแรงแล้ว'",
      phrase: "今天真是累坏了！", pinyin: "Jīntiān zhēnshì lèi huài le!", isNative: true,
      nativeUpgrade: "今天真是累坏了！ (Jīntiān zhēnshì lèi huài le!)",
      th: "วันนี้เหนื่อยแทบขาดใจเลย!",
      explain: "'累坏了 / 累瘫了' สื่ออารมณ์เหนื่อยสุดขีดได้เหมือนเจ้าของภาษามากกว่า '我很累'"
    },
    {
      id: "ns-zh-8", lang: "zh", context: "อยากบอกว่า 'กาแฟแก้วนี้แพงมาก'",
      phrase: "这杯咖啡是很贵。", pinyin: "Zhè bēi kāfēi shì hěn guì.", isNative: false,
      nativeUpgrade: "这杯咖啡很贵。 (Zhè bēi kāfēi hěn guì.)",
      th: "กาแฟแก้วนี้แพงมาก",
      explain: "จุดพลาดอันดับ 1 ของคนไทย! หน้าคำคุณศัพท์ (很贵) ห้ามใส่ 是 (shì) ครับ!"
    },
    {
      id: "ns-zh-9", lang: "zh", context: "อยากบอกพนักงานว่า 'ช่วยห่อกลับบ้านหน่อย'",
      phrase: "麻烦帮我打包一下。", pinyin: "Máfan bāng wǒ dǎbāo yíxià.", isNative: true,
      nativeUpgrade: "麻烦帮我打包一下。 (Máfan bāng wǒ dǎbāo yíxià.)",
      th: "รบกวนช่วยห่อกลับบ้านหน่อยครับ",
      explain: "ใช้ 麻烦 (รบกวน) + 打包 (ห่อกลับ) สุภาพและเหมือนคนจีนท้องถิ่น 100%!"
    },
    {
      id: "ns-zh-10", lang: "zh", context: "อยากบอกว่า 'ฉันไปโรงเรียนโดยรถไฟใต้ดิน'",
      phrase: "我去学校坐地铁。", pinyin: "Wǒ qù xuéxiào zuò dìtiě.", isNative: false,
      nativeUpgrade: "我坐地铁去学校。 (Wǒ zuò dìtiě qù xuéxiào.)",
      th: "ฉันนั่งรถไฟใต้ดินไปโรงเรียน",
      explain: "ภาษาจีนต้องบอก 'วิธีการเดินทาง (坐地铁)' ก่อน 'จุดหมาย (去学校)' ครับ!"
    },
    {
      id: "ns-zh-11", lang: "zh", context: "อยากตอบรับงานในแชตว่า 'รับทราบครับ!'",
      phrase: "收到，马上处理！", pinyin: "Shōudào, mǎshàng chǔlǐ!", isNative: true,
      nativeUpgrade: "收到，马上处理！ (Shōudào, mǎshàng chǔlǐ!)",
      th: "รับทราบครับ รีบจัดการให้ทันที!",
      explain: "ประโยคทองในออฟฟิศและ WeChat ของคนจีน ฟังดูคล่องแคล่วและไว้ใจได้มาก!"
    },
    {
      id: "ns-zh-12", lang: "zh", context: "อยากถามว่า 'เธออยากกินอะไร?'",
      phrase: "你想吃什么东西？", pinyin: "Nǐ xiǎng chī shénme dōngxi?", isNative: false,
      nativeUpgrade: "你想吃点什么？ (Nǐ xiǎng chī diǎn shénme?)",
      th: "อยากทานอะไรดีครับ?",
      explain: "เติม '点' เป็น '吃点什么' ฟังดูนุ่มนวลและเป็นกันเองกว่า '吃什么东西' เยอะเลยครับ!"
    },
    {
      id: "ns-zh-13", lang: "zh", context: "อยากบอกว่า 'ไม่รีบ ค่อยๆ ทำนะ'",
      phrase: "不着急，慢慢来！", pinyin: "Bù zháojí, mànmàn lái!", isNative: true,
      nativeUpgrade: "不着急，慢慢来！ (Bù zháojí, mànmàn lái!)",
      th: "ไม่ต้องรีบนะ ค่อยๆ ทำไป!",
      explain: "อบอุ่นและใช้ปลอบหรือให้กำลังใจเพื่อนจีนได้ทุกโอกาสเลยครับ!"
    },
    {
      id: "ns-zh-14", lang: "zh", context: "อยากบอกว่า 'ฉันไม่ได้ไปเมื่อวาน'",
      phrase: "我昨天不去。", pinyin: "Wǒ zuótiān bú qù.", isNative: false,
      nativeUpgrade: "我昨天没去。 (Wǒ zuótiān méi qù.)",
      th: "เมื่อวานฉันไม่ได้ไป",
      explain: "ปฏิเสธเหตุการณ์ในอดีต (เมื่อวาน) ต้องใช้ '没 (méi)' เสมอ ไม่ใช้ '不 (bù)' ครับ!"
    },
    {
      id: "ns-zh-15", lang: "zh", context: "อยากบอกลาผู้ใหญ่ว่า 'เดินทางปลอดภัยนะครับ'",
      phrase: "您慢走，路上小心！", pinyin: "Nín màn zǒu, lùshang xiǎoxīn!", isNative: true,
      nativeUpgrade: "您慢走，路上小心！ (Nín màn zǒu, lùshang xiǎoxīn!)",
      th: "เดินดีๆ นะครับ ระวังตัวระหว่างทางด้วย!",
      explain: "คำบอกลาที่แสดงความใส่ใจและมารยาทงามสไตล์จีนแท้ๆ ครับ"
    },
    {
      id: "ns-zh-16", lang: "zh", context: "อยากบอกว่า 'ฉันเรียนภาษาจีนมา 1 ปีแล้ว'",
      phrase: "我学中文一年已经。", pinyin: "Wǒ xué Zhōngwén yì nián yǐjīng.", isNative: false,
      nativeUpgrade: "我已经学了一年中文了。 (Wǒ yǐjīng xué le yì nián Zhōngwén le.)",
      th: "ฉันเรียนภาษาจีนมา 1 ปีแล้ว",
      explain: "'已经 (แล้ว)' ต้องวางหน้าคำกริยาเสมอครับ ห้ามวางปิดท้ายประโยคแบบภาษาไทย!"
    },
    {
      id: "ns-zh-17", lang: "zh", context: "อยากขอให้ช่วยลดราคาหน่อย",
      phrase: "老板，便宜点儿呗！", pinyin: "Lǎobǎn, piányi diǎnr bei!", isNative: true,
      nativeUpgrade: "老板，便宜点儿呗！ (Lǎobǎn, piányi diǎnr bei!)",
      th: "เถ้าแก่ ลดให้หน่อยน่า!",
      explain: "คำลงท้าย '呗 (bei)' แบบอ้อนเบาๆ ช่วยให้การต่อราคาน่ารักและได้ลดง่ายขึ้นเยอะ!"
    },
    {
      id: "ns-zh-18", lang: "zh", context: "อยากบอกว่า 'ฉันกำลังจะไปสนามบิน'",
      phrase: "我现在去飞机场很忙。", pinyin: "Wǒ xiànzài qù fēijīchǎng hěn máng.", isNative: false,
      nativeUpgrade: "我现在正赶去机场呢。 (Wǒ xiànzài zhèng gǎnqù jīchǎng ne.)",
      th: "ตอนนี้ฉันกำลังรีบไปสนามบินอยู่เลย",
      explain: "ใช้ '赶去机场' (รีบมุ่งหน้าไปสนามบิน) สั้น ชัด และธรรมชาติกว่ามากครับ!"
    },
    {
      id: "ns-zh-19", lang: "zh", context: "อยากตอบเพื่อนว่า 'ไม่มีปัญหา จัดให้เลย!'",
      phrase: "没问题，包在我身上！", pinyin: "Méi wèntí, bāo zài wǒ shēnshang!", isNative: true,
      nativeUpgrade: "没问题，包在我身上！ (Méi wèntí, bāo zài wǒ shēnshang!)",
      th: "ไม่มีปัญหา ปล่อยให้เป็นหน้าที่ฉันเอง!",
      explain: "'包在我身上' = ไว้ใจฉันได้เลย ฟังแล้วเท่และเป็นคนจีนแท้สุดๆ!"
    },
    {
      id: "ns-zh-20", lang: "zh", context: "อยากบอกว่า 'ภาษาจีนของเธอดีมาก'",
      phrase: "你的中文好非常。", pinyin: "Nǐ de Zhōngwén hǎo fēicháng.", isNative: false,
      nativeUpgrade: "你的中文说得太棒了！ (Nǐ de Zhōngwén shuō de tài bàng le!)",
      th: "เธอพูดภาษาจีนเก่งมากเลย!",
      explain: "'非常 (มาก)' ต้องวางหน้าคำคุณศัพท์ ห้ามวางไว้ข้างหลังแบบ 'ดีมาก' ในภาษาไทยครับ!"
    }
  ];
})();
