(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  // Mode 3: Native vs Textbook Swipe Quiz (v117 — 200 High-Impact Cards: 100 EN + 100 ZH)
  // Balanced punctuation (zero '!' tell!) strictly separated by course
  // isNative: true  -> Swipe RIGHT ("เจ้าของภาษาพูดจริง!")
  // isNative: false -> Swipe LEFT  ("แปลตรงตัว / แข็งไป!")
  DATA.NATIVE_SWIPE_CARDS = [
    // ======================== ENGLISH (100 CARDS) ========================
    {
      id: "ns-en-1", lang: "en", context: "อยากบอกว่า 'ยุ่งมากจนหัวหมุน'",
      phrase: "I'm completely swamped today!", isNative: true,
      nativeUpgrade: "I'm completely swamped today!",
      th: "วันนี้ฉันยุ่งจนหัวหมุนเลย!",
      explain: "เจ้าของภาษานิยมใช้ 'swamped' แทน 'very very busy' ฟังดูธรรมชาติมากครับ!"
    },
    {
      id: "ns-en-2", lang: "en", context: "อยากบอกว่า 'ฉันชอบมันมากเลย'",
      phrase: "I very like this song!", isNative: false,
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
      phrase: "Let's call it a day.", isNative: true,
      nativeUpgrade: "Let's call it a day.",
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
      phrase: "Hang on a sec.", isNative: true,
      nativeUpgrade: "Hang on a sec.",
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
      phrase: "You are very look good today!", isNative: false,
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
      phrase: "Sorry for the late reply.", isNative: true,
      nativeUpgrade: "Sorry for the late reply.",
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
      phrase: "Long time no see.", isNative: true,
      nativeUpgrade: "Long time no see.",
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
      phrase: "No worries at all.", isNative: true,
      nativeUpgrade: "No worries at all.",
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
      phrase: "That makes total sense.", isNative: true,
      nativeUpgrade: "That makes total sense.",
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
    {
      id: "ns-en-21", lang: "en", context: "อยากบอกว่า 'ขอโทษนะ ฉันทำผิดพลาดเอง'",
      phrase: "My bad! I totally missed that.", isNative: true,
      nativeUpgrade: "My bad! I totally missed that.",
      th: "โทษที ฉันพลาดไปเองเต็มๆ เลย!",
      explain: "'My bad!' เป็นวิธีรับผิดแบบเป็นกันเองที่เจ้าของภาษาใช้บ่อยสุดเวลาคุยกับเพื่อน/ทีม"
    },
    {
      id: "ns-en-22", lang: "en", context: "อยากบอกว่า 'ฉันไม่มีเงินสดติดตัว'",
      phrase: "I don't have money cash on body.", isNative: false,
      nativeUpgrade: "I don't have any cash on me.",
      th: "ฉันไม่ได้พกเงินสดติดตัวเลย",
      explain: "ใช้ '...on me' แปลว่า 'ติดตัว' ห้ามแปลตรงตัวว่า 'on body' ครับ!"
    },
    {
      id: "ns-en-23", lang: "en", context: "อยากบอกเพื่อนว่า 'ไม่เป็นไร เรื่องแค่นี้เอง'",
      phrase: "Don't sweat it.", isNative: true,
      nativeUpgrade: "Don't sweat it.",
      th: "ไม่ต้องกังวลไปหรอก สบายมาก!",
      explain: "'Don't sweat it' แปลตรงๆ คือไม่ต้องเหงื่อตก = ไม่ต้องเครียด ธรรมชาติสุดๆ!"
    },
    {
      id: "ns-en-24", lang: "en", context: "อยากชวนเพื่อน 'ไปกินข้าวกันไหม?'",
      phrase: "Do you want to eat meal with me?", isNative: false,
      nativeUpgrade: "Wanna grab some food together?",
      th: "ไปหาอะไรกินด้วยกันไหม?",
      explain: "'eat meal' ฟังแข็งแบบตำรามากครับ เจ้าของภาษาใช้ 'grab some food / get dinner'"
    },
    {
      id: "ns-en-25", lang: "en", context: "อยากบอกว่า 'ฉันจะติดต่อกลับไปนะ'",
      phrase: "I'll get back to you soon.", isNative: true,
      nativeUpgrade: "I'll get back to you soon.",
      th: "เดี๋ยวฉันรีบติดต่อกลับไปนะ!",
      explain: "'get back to someone' ใช้ได้ทั้งในอีเมลธุรกิจและแชตส่วนตัวเลยครับ!"
    },
    {
      id: "ns-en-26", lang: "en", context: "อยากบอกว่า 'วันนี้อากาศร้อนมาก'",
      phrase: "Today weather is very hot too much!", isNative: false,
      nativeUpgrade: "It's boiling hot today!",
      th: "วันนี้อากาศร้อนยังกับต้มน้ำเลย!",
      explain: "ไม่ใช้ 'very ... too much' ซ้อนกันครับ ใช้ 'It's boiling / scorching hot' ปังมาก!"
    },
    {
      id: "ns-en-27", lang: "en", context: "อยากบอกว่า 'ตัดสินใจได้แล้วตามนั้นเลย!'",
      phrase: "Sounds like a plan.", isNative: true,
      nativeUpgrade: "Sounds like a plan.",
      th: "เยี่ยมเลย เอาตามแผนนั้นแหละ!",
      explain: "ใช้ตอบตกลงนัดหมายกับเพื่อนหรือที่ทำงาน ฟังดูคล่องปรื๋อเหมือนอยู่เมืองนอก!"
    },
    {
      id: "ns-en-28", lang: "en", context: "อยากบอกว่า 'ฉันเห็นด้วยกับเธอ 100%'",
      phrase: "I am agree with you.", isNative: false,
      nativeUpgrade: "I totally agree with you!",
      th: "ฉันเห็นด้วยกับเธอเต็มที่เลย!",
      explain: "จุดพลาดยอดฮิต! 'agree' เป็นคำกริยาอยู่แล้ว ห้ามใส่ 'am' นำหน้าเด็ดขาดครับ!"
    },
    {
      id: "ns-en-29", lang: "en", context: "อยากบอกว่า 'ฉันกำลังจะนอนแล้วนะ'",
      phrase: "I'm about to hit the hay.", isNative: true,
      nativeUpgrade: "I'm about to hit the hay.",
      th: "ฉันกำลังจะเข้านอนแล้วนะ",
      explain: "'hit the hay / hit the sack' เป็นสำนวนเจ้าของภาษาที่น่ารักมาก แปลว่าไปนอน!"
    },
    {
      id: "ns-en-30", lang: "en", context: "อยากบอกว่า 'ช่วยส่งไฟล์ให้ฉันหน่อย'",
      phrase: "Please send me file for look.", isNative: false,
      nativeUpgrade: "Could you send over the file for me to take a look?",
      th: "รบกวนส่งไฟล์มาให้ผมดูหน่อยได้ไหมครับ?",
      explain: "'take a look' = ขอดูหน่อย ใช้แทน 'for look' ที่แปลตรงตัวครับ!"
    },
    {
      id: "ns-en-31", lang: "en", context: "อยากบอกว่า 'โชคดีนะ สู้ๆ!'",
      phrase: "Break a leg!", isNative: true,
      nativeUpgrade: "Break a leg!",
      th: "ขอให้โชคดีนะ ทำได้เต็มที่เลย!",
      explain: "ไม่ใช่แช่งให้ขาหักนะครับ! เป็นสำนวนฝรั่งแท้ใช้อวยพรก่อนขึ้นเวที/สอบ/สัมภาษณ์"
    },
    {
      id: "ns-en-32", lang: "en", context: "อยากบอกว่า 'ฉันเพิ่งกินข้าวอิ่มมาก'",
      phrase: "I am full stomach already.", isNative: false,
      nativeUpgrade: "I'm completely stuffed!",
      th: "ฉันอิ่มแปล้จนแทบเดินไม่ไหวแล้ว!",
      explain: "ไม่ต้องเติม 'stomach' ครับ พูดแค่ 'I'm full' หรือแบบเจ้าของภาษา 'I'm stuffed!'"
    },
    {
      id: "ns-en-33", lang: "en", context: "อยากบอกว่า 'เรื่องนี้ขึ้นอยู่กับเธอเลย'",
      phrase: "It's completely up to you.", isNative: true,
      nativeUpgrade: "It's completely up to you.",
      th: "แล้วแต่เธอเลย ตามใจเธอเต็มที่!",
      explain: "สั้น ชัด และเจ้าของภาษาพูดกันทุกวันครับ!"
    },
    {
      id: "ns-en-34", lang: "en", context: "อยากถามฝรั่งว่า 'คุณอายุเท่าไหร่?'",
      phrase: "How many years old are you?", isNative: false,
      nativeUpgrade: "How old are you?",
      th: "คุณอายุเท่าไหร่ครับ?",
      explain: "ไม่ต้องใส่ 'many years' ครับ พูดสั้นๆ ว่า 'How old are you?' ถูกต้องเป๊ะ"
    },
    {
      id: "ns-en-35", lang: "en", context: "อยากบอกว่า 'นึกชื่อไม่ออก ติดอยู่ที่ริมฝีปาก'",
      phrase: "It's right on the tip of my tongue.", isNative: true,
      nativeUpgrade: "It's right on the tip of my tongue.",
      th: "ติดอยู่ที่ปลายลิ้นเลย นึกชื่อไม่ออก!",
      explain: "สำนวนตรงกับภาษาไทยเป๊ะ ใช้บ่อยสุดๆ เวลาลืมชื่อคนหรือชื่อเพลง!"
    },
    {
      id: "ns-en-36", lang: "en", context: "อยากบอกว่า 'ฉันไม่ค่อยสบาย'",
      phrase: "My body is not comfortable.", isNative: false,
      nativeUpgrade: "I'm feeling a bit under the weather.",
      th: "ฉันรู้สึกไม่ค่อยสบายครั่นเนื้อครั่นตัว",
      explain: "อย่าแปลตรงตัวว่า 'body not comfortable' ครับ ใช้ 'under the weather' คือสำนวนฝรั่งแท้!"
    },
    {
      id: "ns-en-37", lang: "en", context: "อยากบอกว่า 'ขอบคุณนะ เธอช่วยชีวิตฉันไว้เลย'",
      phrase: "You're a lifesaver!", isNative: true,
      nativeUpgrade: "You're a lifesaver!",
      th: "เธอคือผู้ช่วยชีวิตฉันเลย ขอบคุณมาก!",
      explain: "ใช้ขอบคุณตอนเพื่อนช่วยแก้ปัญหาด่วนให้ ฟังแล้วปลื้มสุดๆ ครับ!"
    },
    {
      id: "ns-en-38", lang: "en", context: "อยากบอกว่า 'ช่วยปิดแอร์หน่อยได้ไหม'",
      phrase: "Can you close the air conditioner?", isNative: false,
      nativeUpgrade: "Could you turn off the AC?",
      th: "ช่วยปิดแอร์ให้หน่อยได้ไหม?",
      explain: "ปิดเครื่องใช้ไฟฟ้าใช้ 'turn off / switch off' ครับ ไม่ใช้ 'close' และแอร์ฝรั่งเรียกสั้นๆ ว่า 'AC'!"
    },
    {
      id: "ns-en-39", lang: "en", context: "อยากบอกว่า 'เรามาคุยเรื่องเดียวกันอยู่'",
      phrase: "We're on the same page!", isNative: true,
      nativeUpgrade: "We're on the same page!",
      th: "เราเข้าใจตรงกันเป๊ะเลย!",
      explain: "สำนวนออฟฟิศยอดฮิต แปลว่าเข้าใจตรงกันในทิศทางเดียวกัน"
    },
    {
      id: "ns-en-40", lang: "en", context: "อยากบอกว่า 'ฉันแต่งงานกับเขาแล้ว'",
      phrase: "I am married with him.", isNative: false,
      nativeUpgrade: "I'm married to him.",
      th: "ฉันแต่งงานกับเขาแล้ว",
      explain: "จำแม่นๆ เลยครับ: married ใช้คู่กับ 'to' เสมอ ห้ามใช้ 'with'!"
    },
    {
      id: "ns-en-41", lang: "en", context: "อยากบอกว่า 'ขอเลื่อนไปคราวหน้าก่อนนะ'",
      phrase: "Can I take a rain check?", isNative: true,
      nativeUpgrade: "Can I take a rain check?",
      th: "ขอติดไว้เป็นคราวหน้าก่อนได้ไหม?",
      explain: "วิธีขอเลื่อนนัดเพื่อนแบบสุภาพและเท่มากของเจ้าของภาษา!"
    },
    {
      id: "ns-en-42", lang: "en", context: "อยากบอกว่า 'ขอบคุณที่แนะนำให้ฉันนะ'",
      phrase: "Thank you for your advices.", isNative: false,
      nativeUpgrade: "Thanks for the great advice!",
      th: "ขอบคุณสำหรับคำแนะนำดีๆ นะ!",
      explain: "'advice' เป็นคำนามนับไม่ได้ ห้ามเติม -s เด็ดขาดครับ!"
    },
    {
      id: "ns-en-43", lang: "en", context: "อยากบอกว่า 'บอกฉันมาตรงๆ เลย ไม่ต้องอ้อมค้อม'",
      phrase: "Cut to the chase.", isNative: true,
      nativeUpgrade: "Cut to the chase.",
      th: "เข้าเรื่องเลย ไม่ต้องอ้อมค้อม!",
      explain: "สำนวนฮิตในหนังและที่ทำงาน แปลว่าตัดเข้าประเด็นสำคัญเลย"
    },
    {
      id: "ns-en-44", lang: "en", context: "อยากบอกว่า 'ฉันกำลังรอเธออยู่'",
      phrase: "I am waiting you here.", isNative: false,
      nativeUpgrade: "I'm waiting for you here.",
      th: "ฉันกำลังรอเธออยู่ตรงนี้นะ",
      explain: "'wait' ต้องมี 'for' ตามหลังเสมอเมื่อมีกรรม (wait for you) ครับ!"
    },
    {
      id: "ns-en-45", lang: "en", context: "อยากบอกว่า 'ไม่ได้เจอกันนาน ไว้มาอัปเดตชีวิตกัน!'",
      phrase: "Let's catch up soon.", isNative: true,
      nativeUpgrade: "Let's catch up soon.",
      th: "ไว้รีบมานั่งคุยอัปเดตชีวิตกันนะ!",
      explain: "ฝรั่งใช้ 'catch up' บ่อยมากเวลาชวนเพื่อนเก่ามาเจอกันครับ!"
    },
    {
      id: "ns-en-46", lang: "en", context: "อยากบอกว่า 'ฉันชอบฟังเพลงมาก'",
      phrase: "I like listen music very much.", isNative: false,
      nativeUpgrade: "I love listening to music!",
      th: "ฉันชอบฟังเพลงมากเลย!",
      explain: "'listen' ต้องตามด้วย 'to' เสมอ (listening to music) และใช้ love จะสื่ออารมณ์ดีกว่า!"
    },
    {
      id: "ns-en-47", lang: "en", context: "อยากบอกว่า 'เดี๋ยวฉันดูให้นะ ไม่ต้องห่วง'",
      phrase: "I'll look into it right away.", isNative: true,
      nativeUpgrade: "I'll look into it right away.",
      th: "เดี๋ยวผมรีบตรวจสอบให้ทันทีเลยครับ!",
      explain: "'look into' = ตรวจสอบ/สืบดูให้ เป็นประโยคทองในงานบริการและออฟฟิศ"
    },
    {
      id: "ns-en-48", lang: "en", context: "อยากบอกว่า 'เธอพูดภาษาอังกฤษเก่งมาก'",
      phrase: "You speak English very good.", isNative: false,
      nativeUpgrade: "You speak English really well!",
      th: "คุณพูดภาษาอังกฤษเก่งมากเลย!",
      explain: "ขยายคำกริยา 'speak' ต้องใช้ adverb 'well' แทน 'good' ครับ!"
    },
    {
      id: "ns-en-49", lang: "en", context: "อยากบอกว่า 'ฉันยังไม่แน่ใจ ขอดูอีกทีก่อน'",
      phrase: "I'm still on the fence about it.", isNative: true,
      nativeUpgrade: "I'm still on the fence about it.",
      th: "ฉันยังลังเลตัดสินใจไม่ได้เลย",
      explain: "'on the fence' = นั่งอยู่บนรั้วยังไม่เลือกฝั่ง (ยังลังเล) ธรรมชาติแบบเจ้าของภาษาเลย!"
    },
    {
      id: "ns-en-50", lang: "en", context: "อยากบอกว่า 'บ้านฉันอยู่ใกล้ BTS'",
      phrase: "My house is near to the station.", isNative: false,
      nativeUpgrade: "My place is right next to the station.",
      th: "บ้านฉันอยู่ติดกับสถานีรถไฟฟ้าเลย",
      explain: "'near' ไม่ต้องใส่ 'to' ครับ (ใช้ near the station หรือ close to / next to)"
    },
    {
      id: "ns-en-51", lang: "en", context: "อยากบอกว่า 'เดี๋ยวฉันจะแจ้งอัปเดตให้ตลอดนะ'",
      phrase: "I'll keep you posted.", isNative: true,
      nativeUpgrade: "I'll keep you posted.",
      th: "เดี๋ยวฉันคอยอัปเดตข่าวให้นะ",
      explain: "'keep someone posted' เป็นประโยคมาตรฐานที่ฝรั่งใช้ทั้งในงานและคุยกับเพื่อนครับ"
    },
    {
      id: "ns-en-52", lang: "en", context: "อยากบอกว่า 'เมื่อคืนฉันนอนดึกมาก'",
      phrase: "Last night I slept very late.", isNative: false,
      nativeUpgrade: "I stayed up way too late last night.",
      th: "เมื่อคืนฉันนอนดึกเกินไปหน่อย",
      explain: "'slept late' ฝรั่งเข้าใจว่า 'ตื่นสาย' ครับ! ถ้านอนดึกต้องใช้ 'stayed up late'"
    },
    {
      id: "ns-en-53", lang: "en", context: "อยากบอกว่า 'มันไม่ได้แย่อย่างที่คิดนะ'",
      phrase: "It's not as bad as it sounds.", isNative: true,
      nativeUpgrade: "It's not as bad as it sounds.",
      th: "มันไม่ได้แย่อย่างที่ฟังดูหรอกนะ",
      explain: "โครงสร้าง 'not as ... as it sounds' ธรรมชาติมาก ใช้ปลอบหรืออธิบายเรื่องยากให้ง่ายขึ้น"
    },
    {
      id: "ns-en-54", lang: "en", context: "อยากบอกว่า 'ฉันต้องรีบไปทำงานแล้ว'",
      phrase: "I must hurry go to work now!", isNative: false,
      nativeUpgrade: "I've gotta run to work!",
      th: "ฉันต้องรีบวิ่งไปทำงานแล้ว!",
      explain: "ห้ามวาง 'hurry go' ติดกันครับ ใช้ 'I've gotta run' หรือ 'I need to head to work' เป็นธรรมชาติสุดๆ"
    },
    {
      id: "ns-en-55", lang: "en", context: "อยากบอกว่า 'เดี๋ยวฉันคิดดูก่อนนะ'",
      phrase: "Let me sleep on it.", isNative: true,
      nativeUpgrade: "Let me sleep on it.",
      th: "ขอฉันเก็บไปนอนคิดดูก่อนนะ",
      explain: "สำนวนฮิตแปลว่าขอเวลาคิดข้ามคืนก่อนตัดสินใจเรื่องสำคัญครับ"
    },
    {
      id: "ns-en-56", lang: "en", context: "อยากถามเพื่อนว่า 'เธอได้กินข้าวเที่ยงหรือยัง'",
      phrase: "Did you eat lunch already?", isNative: false,
      nativeUpgrade: "Have you had lunch yet?",
      th: "กินมื้อเที่ยงหรือยัง?",
      explain: "คำถามว่า '...หรือยัง' ฝรั่งใช้ 'Have you ... yet?' แทน 'Did you ... already?' จะฟังลื่นหูกว่ามากครับ"
    },
    {
      id: "ns-en-57", lang: "en", context: "อยากบอกว่า 'ฉันง่วงจนตาจะปิดแล้ว'",
      phrase: "I can barely keep my eyes open.", isNative: true,
      nativeUpgrade: "I can barely keep my eyes open.",
      th: "ฉันง่วงจนแทบลืมตาไม่ขึ้นแล้ว",
      explain: "เห็นภาพและธรรมชาติกว่า 'I am very sleepy' หลายเท่าครับ!"
    },
    {
      id: "ns-en-58", lang: "en", context: "อยากบอกว่า 'ฉันกำลังยุ่งอยู่ โทรกลับทีหลังนะ'",
      phrase: "I am busy now, I call back you later.", isNative: false,
      nativeUpgrade: "I'm a bit tied up right now, I'll call you back.",
      th: "ตอนนี้ติดพันอยู่นิดหน่อย เดี๋ยวโทรกลับนะ",
      explain: "ต้องวางกรรม 'you' ไว้ระหว่าง 'call ... back' (call you back) ไม่ใช่ call back you ครับ"
    },
    {
      id: "ns-en-59", lang: "en", context: "อยากบอกว่า 'ช่วยอธิบายคร่าวๆ หน่อยได้ไหม'",
      phrase: "Could you give me a quick rundown?", isNative: true,
      nativeUpgrade: "Could you give me a quick rundown?",
      th: "ช่วยสรุปภาพรวมสั้นๆ ให้หน่อยได้ไหม?",
      explain: "'quick rundown' = สรุปประเด็นสำคัญแบบกระชับ ฝรั่งในออฟฟิศใช้กันทุกวันครับ"
    },
    {
      id: "ns-en-60", lang: "en", context: "อยากบอกว่า 'ฉันไม่เคยไปญี่ปุ่นเลย'",
      phrase: "I never go to Japan before.", isNative: false,
      nativeUpgrade: "I've never been to Japan.",
      th: "ฉันไม่เคยไปญี่ปุ่นมาก่อนเลย",
      explain: "เล่าประสบการณ์ชีวิตต้องใช้ Present Perfect 'I've never been to...' ไม่ใช้ 'never go' ครับ"
    },
    {
      id: "ns-en-61", lang: "en", context: "อยากบอกว่า 'คุ้มค่าเงินมากเลย'",
      phrase: "It's totally worth every penny.", isNative: true,
      nativeUpgrade: "It's totally worth every penny.",
      th: "คุ้มค่าทุกบาททุกสตางค์เลย",
      explain: "'worth every penny' = คุ้มทุกสตางค์ ใช้รีวิวอาหาร ที่พัก หรือของที่ซื้อมาแล้วถูกใจสุดๆ"
    },
    {
      id: "ns-en-62", lang: "en", context: "อยากบอกว่า 'รถติดมากวันนี้'",
      phrase: "Today traffic is very jam!", isNative: false,
      nativeUpgrade: "Traffic is bumper to bumper today!",
      th: "วันนี้รถติดหนึบขยับแทบไม่ได้เลย!",
      explain: "'traffic jam' เป็นคำนามครับ ห้ามใช้ 'is very jam' ให้พูด 'Traffic is crazy / bumper to bumper'"
    },
    {
      id: "ns-en-63", lang: "en", context: "อยากบอกว่า 'ไม่ต้องเกรงใจ ทำตัวตามสบายนะ'",
      phrase: "Make yourself at home.", isNative: true,
      nativeUpgrade: "Make yourself at home.",
      th: "ทำตัวตามสบายเหมือนอยู่บ้านตัวเองเลยนะ",
      explain: "ประโยคต้อนรับแขกสุดอบอุ่นที่เจ้าของภาษาทุกคนพูดติดปากครับ"
    },
    {
      id: "ns-en-64", lang: "en", context: "อยากบอกว่า 'ฉันชอบกินอาหารเผ็ด'",
      phrase: "I like to eat spicy taste food.", isNative: false,
      nativeUpgrade: "I'm a huge fan of spicy food.",
      th: "ฉันเป็นสายกินเผ็ดตัวยงเลย",
      explain: "ไม่ต้องเติมคำว่า 'taste' หลัง 'spicy' ครับ ใช้ 'spicy food' สั้นๆ หรือ 'a huge fan of spicy food'"
    },
    {
      id: "ns-en-65", lang: "en", context: "อยากบอกว่า 'บังเอิญจังเลย!'",
      phrase: "What a small world!", isNative: true,
      nativeUpgrade: "What a small world!",
      th: "โลกกลมจังเลยนะ!",
      explain: "เวลาเจอคนรู้จักโดยบังเอิญหรือเพื่อนของเพื่อน ฝรั่งพูด 'What a small world!' ทันทีครับ"
    },
    {
      id: "ns-en-66", lang: "en", context: "อยากขอโทษที่ทำให้รอนาน",
      phrase: "Sorry to make you wait so long time.", isNative: false,
      nativeUpgrade: "Sorry to keep you waiting.",
      th: "ขอโทษที่ให้รอนานนะครับ",
      explain: "เจ้าของภาษาใช้ 'keep you waiting' แทน 'make you wait' และไม่ใช้ 'so long time' ติดกันครับ"
    },
    {
      id: "ns-en-67", lang: "en", context: "อยากบอกว่า 'ฉันไม่ถนัดเรื่องตัวเลขเลย'",
      phrase: "Numbers aren't really my thing.", isNative: true,
      nativeUpgrade: "Numbers aren't really my thing.",
      th: "เรื่องตัวเลขไม่ใช่ทางของฉันเลย",
      explain: "'not really my thing' = ไม่ใช่แนว/ไม่ถนัด ใช้ปฏิเสธหรือออกตัวได้สุภาพและธรรมชาติมาก"
    },
    {
      id: "ns-en-68", lang: "en", context: "อยากบอกว่า 'เขามาถึงช้า 15 นาที'",
      phrase: "He arrived late for fifteen minutes.", isNative: false,
      nativeUpgrade: "He showed up fifteen minutes late.",
      th: "เขามาสายไป 15 นาที",
      explain: "ภาษาอังกฤษวางจำนวนเวลาก่อนคำว่า 'late' เสมอครับ (fifteen minutes late) ไม่ใช่ late for..."
    },
    {
      id: "ns-en-69", lang: "en", context: "อยากบอกว่า 'เอาไว้ค่อยว่ากันทีหลังนะ'",
      phrase: "Let's play it by ear.", isNative: true,
      nativeUpgrade: "Let's play it by ear.",
      th: "ค่อยดูสถานการณ์หน้างานแล้วว่ากันอีกทีนะ",
      explain: "'play it by ear' = ยังไม่ล็อกแผนตายตัว ค่อยดูหน้างาน ฝรั่งใช้บ่อยมากเวลานัดเที่ยว!"
    },
    {
      id: "ns-en-70", lang: "en", context: "อยากบอกว่า 'ฉันเปิดแอร์ไม่เป็น'",
      phrase: "I don't know how to open the aircon.", isNative: false,
      nativeUpgrade: "I'm not sure how to turn on the AC.",
      th: "ฉันไม่แน่ใจว่าเปิดแอร์ยังไง",
      explain: "นอกจากต้องใช้ 'turn on' แทน 'open' แล้ว ฝรั่งนิยมเรียกแอร์สั้นๆ ว่า 'the AC' ครับ"
    },
    {
      id: "ns-en-71", lang: "en", context: "อยากบอกว่า 'ขอโทษนะ ฉันฟังไม่ทันเมื่อกี้'",
      phrase: "Sorry, I didn't quite catch that.", isNative: true,
      nativeUpgrade: "Sorry, I didn't quite catch that.",
      th: "ขอโทษนะ เมื่อกี้ฉันฟังไม่ค่อยทัน",
      explain: "สุภาพและธรรมชาติกว่า 'Speak again please' เยอะมาก ใช้ได้ทั้งในห้องประชุมและร้านค้า"
    },
    {
      id: "ns-en-72", lang: "en", context: "อยากบอกว่า 'แบตมือถือฉันกำลังจะหมด'",
      phrase: "My phone battery is going to finish!", isNative: false,
      nativeUpgrade: "My phone is about to die!",
      th: "มือถือฉันแบตจะหมดแล้ว!",
      explain: "แบตหมดฝรั่งไม่ใช้ 'finish' ครับ ใช้ 'My phone is about to die' หรือ 'running low on battery'"
    },
    {
      id: "ns-en-73", lang: "en", context: "อยากบอกว่า 'ใจเย็นๆ ก่อนนะ'",
      phrase: "Take it easy.", isNative: true,
      nativeUpgrade: "Take it easy.",
      th: "ใจเย็นๆ สบายๆ นะ",
      explain: "ใช้ได้ทั้งตอนปลอบให้ใจเย็น และใช้บอกลาเพื่อนแบบกันเองว่า 'ดูแลตัวเองด้วยนะ'"
    },
    {
      id: "ns-en-74", lang: "en", context: "อยากบอกว่า 'ฉันมีงานเยอะมากที่ต้องทำ'",
      phrase: "I have many works to do today.", isNative: false,
      nativeUpgrade: "I've got a lot on my plate today.",
      th: "วันนี้ฉันมีงานล้นมือเลย",
      explain: "'work' เป็นคำนามนับไม่ได้ ห้ามเติม s ('many works') ครับ! ใช้ 'a lot of work' หรือ 'a lot on my plate'"
    },
    {
      id: "ns-en-75", lang: "en", context: "อยากถามว่า 'คุณมีแผนจะทำอะไรสุดสัปดาห์นี้'",
      phrase: "Any plans for the weekend?", isNative: true,
      nativeUpgrade: "Any plans for the weekend?",
      th: "สุดสัปดาห์นี้มีแพลนไปไหนไหม?",
      explain: "ประโยคชวนคุยวันศุกร์ยอดฮิต สั้น กระชับ และเป็นมิตรสุดๆ ครับ"
    },
    {
      id: "ns-en-76", lang: "en", context: "อยากบอกว่า 'ฉันถ่ายรูปไม่สวยเลย'",
      phrase: "I am not beautiful in take photo.", isNative: false,
      nativeUpgrade: "I'm not very photogenic.",
      th: "ฉันไม่ค่อยขึ้นกล้องเลย",
      explain: "คำว่า 'ขึ้นกล้อง' ภาษาอังกฤษมีคำเดียวจบคือ 'photogenic' ครับ ไม่ต้องแปลตรงตัว!"
    },
    {
      id: "ns-en-77", lang: "en", context: "อยากบอกว่า 'เธอพูดถูกเผงเลย'",
      phrase: "You hit the nail on the head.", isNative: true,
      nativeUpgrade: "You hit the nail on the head.",
      th: "เธอพูดตรงจุดเป๊ะเลย",
      explain: "สำนวน 'ตอกตะปูตรงหัวเป๊ะ' = พูดหรือวิเคราะห์ได้ตรงประเด็นที่สุดครับ"
    },
    {
      id: "ns-en-78", lang: "en", context: "อยากบอกว่า 'ช่วยส่งรหัสไวไฟให้หน่อย'",
      phrase: "Please give me the Wi-Fi secret code.", isNative: false,
      nativeUpgrade: "Could I get the Wi-Fi password?",
      th: "ขอรหัส Wi-Fi หน่อยได้ไหมครับ?",
      explain: "ไม่ต้องแปลตรงตัวว่า 'secret code' ครับ ฝรั่งใช้ 'Wi-Fi password' คำเดียวเข้าใจทั่วโลก"
    },
    {
      id: "ns-en-79", lang: "en", context: "อยากบอกว่า 'ดีใจด้วยนะ สำเร็จจนได้!'",
      phrase: "Good for you! You nailed it.", isNative: true,
      nativeUpgrade: "Good for you! You nailed it.",
      th: "เยี่ยมมากเลย! เธอทำได้เป๊ะสุดๆ",
      explain: "'You nailed it' = ทำได้สมบูรณ์แบบสุดๆ ฝรั่งชอบใช้ชมหลังพรีเซนต์หรือสอบผ่าน"
    },
    {
      id: "ns-en-80", lang: "en", context: "อยากบอกว่า 'ฉันตื่นสายวันนี้'",
      phrase: "I woke up late time this morning.", isNative: false,
      nativeUpgrade: "I overslept this morning.",
      th: "เมื่อเช้าฉันนอนตื่นสายเลย",
      explain: "คำเดียวจบที่ฝรั่งใช้ทุกครั้งเมื่อนาฬิกาปลุกไม่ตื่นคือ 'overslept' ครับ!"
    },
    {
      id: "ns-en-81", lang: "en", context: "อยากบอกว่า 'ไม่ต้องคิดมาก เดี๋ยวก็ผ่านไป'",
      phrase: "Don't overthink it.", isNative: true,
      nativeUpgrade: "Don't overthink it.",
      th: "อย่าคิดมากเกินไปเลยนะ",
      explain: "สั้น ชัด และใช้ได้จริงทุกสถานการณ์ แทนการแปลยาวๆ ว่า 'don't think too much about it'"
    },
    {
      id: "ns-en-82", lang: "en", context: "อยากบอกว่า 'ฉันเป็นหวัดคัดจมูก'",
      phrase: "My nose is stuck and I have flu.", isNative: false,
      nativeUpgrade: "I have a stuffy nose and a cold.",
      th: "ฉันคัดจมูกแล้วก็เป็นหวัดนิดหน่อย",
      explain: "คัดจมูกใช้ 'stuffy nose' หรือ 'blocked nose' ไม่ใช่ 'nose is stuck' ครับ!"
    },
    {
      id: "ns-en-83", lang: "en", context: "อยากบอกว่า 'ฉันเลี้ยงกาแฟเอง เพื่อเป็นการขอบคุณ'",
      phrase: "Coffee's on me as a thank-you.", isNative: true,
      nativeUpgrade: "Coffee's on me as a thank-you.",
      th: "เดี๋ยวฉันเลี้ยงกาแฟแทนคำขอบคุณนะ",
      explain: "สุภาพ เป็นกันเอง และฟังดูโปรเหมือนเจ้าของภาษาในออฟฟิศต่างประเทศเลยครับ"
    },
    {
      id: "ns-en-84", lang: "en", context: "อยากบอกว่า 'ฉันกำลังเรียนภาษาอังกฤษอยู่'",
      phrase: "I am studying English language now.", isNative: false,
      nativeUpgrade: "I'm working on my English right now.",
      th: "ตอนนี้ฉันกำลังฝึกภาษาอังกฤษอยู่เลย",
      explain: "ไม่ต้องเติมคำว่า 'language' หลัง 'English' ครับ และใช้ 'working on my English' ฟังดูเท่ขึ้นเยอะ!"
    },
    {
      id: "ns-en-85", lang: "en", context: "อยากบอกว่า 'มีอะไรให้ช่วยก็บอกได้ตลอดนะ'",
      phrase: "Just give me a shout if you need anything.", isNative: true,
      nativeUpgrade: "Just give me a shout if you need anything.",
      th: "ถ้าต้องการอะไรก็เรียกได้ตลอดเลยนะ",
      explain: "'give me a shout' = ทักมา/เรียกได้เลย เป็นประโยคเปิดทางที่อบอุ่นมากครับ"
    },
    {
      id: "ns-en-86", lang: "en", context: "อยากบอกว่า 'ฉันไม่ค่อยสบายท้อง'",
      phrase: "My stomach is not very good feeling.", isNative: false,
      nativeUpgrade: "I have an upset stomach.",
      th: "ฉันปั่นป่วนท้อง ไม่ค่อยสบายท้องเลย",
      explain: "ปวดท้อง/ท้องไส้ปั่นป่วน เจ้าของภาษาใช้ 'an upset stomach' สั้นและตรงจุดที่สุดครับ"
    },
    {
      id: "ns-en-87", lang: "en", context: "อยากบอกว่า 'เรื่องนี้ฉันนึกออกแล้ว!'",
      phrase: "Oh, that rings a bell.", isNative: true,
      nativeUpgrade: "Oh, that rings a bell.",
      th: "อ๋อ คุ้นๆ หูขึ้นมาเลย",
      explain: "'rings a bell' = ฟังดูคุ้นๆ เหมือนเคยได้ยินมาก่อน สำนวนยอดฮิตที่ใช้บ่อยมากครับ"
    },
    {
      id: "ns-en-88", lang: "en", context: "อยากบอกว่า 'ฉันกลับมาถึงบ้านแล้ว'",
      phrase: "I already arrived back to my home.", isNative: false,
      nativeUpgrade: "I just got home.",
      th: "ฉันเพิ่งถึงบ้านเลย",
      explain: "หน้า 'home' ห้ามใส่ 'to' ครับ! ใช้ 'got home' แค่ 2 คำจบ ธรรมชาติสุดๆ"
    },
    {
      id: "ns-en-89", lang: "en", context: "อยากบอกว่า 'ค่อยๆ ทำ ไม่ต้องรีบ'",
      phrase: "Take your time, no rush.", isNative: true,
      nativeUpgrade: "Take your time, no rush.",
      th: "ตามสบายเลย ไม่ต้องรีบนะ",
      explain: "คู่หู 'Take your time, no rush' ใช้ได้ทั้งตอนรอเพื่อนจ่ายเงิน รอส่งงาน หรือรอตอบแชต"
    },
    {
      id: "ns-en-90", lang: "en", context: "อยากบอกว่า 'ฉันอยากไปเที่ยวทะเล'",
      phrase: "I want to go travel at the sea!", isNative: false,
      nativeUpgrade: "I'm dying for a beach trip!",
      th: "ฉันอยากไปเที่ยวทะเลจะแย่แล้ว!",
      explain: "ฝรั่งไปเที่ยวทะเลใช้ 'go to the beach' ครับ ไม่ใช่ 'travel at the sea'!"
    },
    {
      id: "ns-en-91", lang: "en", context: "อยากบอกว่า 'น่าเสียดายจัง'",
      phrase: "What a bummer.", isNative: true,
      nativeUpgrade: "What a bummer.",
      th: "เสียดายจังเลยแฮะ",
      explain: "'bummer' เป็นคำพูดเล่นที่ฝรั่งใช้บ่อยมากเวลาแผนล่มหรือเจอเรื่องน่าผิดหวังเล็กๆ น้อยๆ"
    },
    {
      id: "ns-en-92", lang: "en", context: "อยากบอกว่า 'ช่วยเช็กบิลหน่อยครับ'",
      phrase: "Excuse me, check bill please.", isNative: false,
      nativeUpgrade: "Excuse me, could we get the check please?",
      th: "ขอโทษนะครับ ขอเก็บเงินหน่อยครับ",
      explain: "คนไทยมักพูด 'check bill' ตรงตัว แต่ฝรั่งใช้ 'get the check' (อเมริกัน) หรือ 'get the bill' (อังกฤษ) แยกกันครับ!"
    },
    {
      id: "ns-en-93", lang: "en", context: "อยากบอกว่า 'พูดง่ายแต่ทำยากนะ'",
      phrase: "Easier said than done.", isNative: true,
      nativeUpgrade: "Easier said than done.",
      th: "พูดมันง่าย แต่ทำจริงมันยากนะ",
      explain: "สำนวนสั้น 4 คำที่ใช้ตอบกลับเวลาใครให้คำแนะนำที่ฟังดูง่ายแต่ปฏิบัติยากครับ"
    },
    {
      id: "ns-en-94", lang: "en", context: "อยากบอกว่า 'ฉันได้ยินเสียงฝนตก'",
      phrase: "I am hearing the rain sound now.", isNative: false,
      nativeUpgrade: "I can hear it raining outside.",
      th: "ฉันได้ยินเสียงฝนตกข้างนอกเลย",
      explain: "คำว่า 'hear' ไม่นิยมใช้รูป -ing ครับ ใช้ 'I can hear...' แทนจะถูกหลักและลื่นหูกว่ามาก"
    },
    {
      id: "ns-en-95", lang: "en", context: "อยากบอกว่า 'พูดอีกทีก็ถูกอีกนั่นแหละ'",
      phrase: "Fair enough.", isNative: true,
      nativeUpgrade: "Fair enough.",
      th: "ก็จริงของเธอนะ / โอเค เข้าใจได้",
      explain: "'Fair enough' เป็นคำตอบรับสุดฮิตเวลาเรายอมรับเหตุผลของอีกฝ่ายแบบแฟร์ๆ"
    },
    {
      id: "ns-en-96", lang: "en", context: "อยากบอกว่า 'ช่วยถ่ายรูปให้พวกเราหน่อยได้ไหม'",
      phrase: "Can you help me shoot a photo?", isNative: false,
      nativeUpgrade: "Would you mind taking a quick photo of us?",
      th: "รบกวนช่วยถ่ายรูปให้พวกเราสักรูปได้ไหมครับ?",
      explain: "ขอคนแปลกหน้าถ่ายรูปใช้ 'take a photo of us' ครับ ไม่ใช่ 'shoot a photo'"
    },
    {
      id: "ns-en-97", lang: "en", context: "อยากบอกว่า 'นานๆ ทีค่อยได้เจอกัน'",
      phrase: "Once in a blue moon.", isNative: true,
      nativeUpgrade: "Once in a blue moon.",
      th: "นานๆ ทีปีหนเลยนะ",
      explain: "สำนวนแปลว่านานมากกว่าจะเกิดขึ้นสักครั้ง เจ้าของภาษาใช้กันบ่อยมากครับ"
    },
    {
      id: "ns-en-98", lang: "en", context: "อยากบอกว่า 'วันพรุ่งนี้ฉันว่างทั้งวัน'",
      phrase: "Tomorrow I have free time all the day.", isNative: false,
      nativeUpgrade: "I'm completely free all day tomorrow.",
      th: "พรุ่งนี้ฉันว่างทั้งวันเลย",
      explain: "ใช้ 'all day' ไม่มี 'the' คั่นครับ และใช้ 'I'm free' สั้นกระชับกว่า 'have free time'"
    },
    {
      id: "ns-en-99", lang: "en", context: "อยากบอกว่า 'ฉันหมดแรงแล้ววันนี้'",
      phrase: "I'm totally wiped out.", isNative: true,
      nativeUpgrade: "I'm totally wiped out.",
      th: "วันนี้ฉันหมดสภาพ หมดแรงเกลี้ยงเลย",
      explain: "'wiped out' = เหนื่อยจนแบตเหลือ 0% ฟังดูเป็นธรรมชาติกว่า 'very very tired' เยอะครับ"
    },
    {
      id: "ns-en-100", lang: "en", context: "อยากบอกว่า 'ฉันชอบบรรยากาศร้านนี้มาก'",
      phrase: "I like the atmosphere of this shop so much!", isNative: false,
      nativeUpgrade: "I love the vibe of this place!",
      th: "ฉันชอบฟีลของร้านนี้มากเลย!",
      explain: "เวลาคุยเล่นชมคาเฟ่หรือร้านอาหาร ฝรั่งใช้คำว่า 'the vibe of this place' ธรรมชาติกว่า 'atmosphere of this shop' ครับ"
    },

    // ======================== CHINESE (100 CARDS) ========================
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
      phrase: "今天真是累坏了。", pinyin: "Jīntiān zhēnshì lèi huài le.", isNative: true,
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
      phrase: "收到，马上处理。", pinyin: "Shōudào, mǎshàng chǔlǐ.", isNative: true,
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
      phrase: "不着急，慢慢来。", pinyin: "Bù zháojí, mànmàn lái.", isNative: true,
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
      phrase: "您慢走，路上小心。", pinyin: "Nín màn zǒu, lùshang xiǎoxīn.", isNative: true,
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
      phrase: "老板，便宜点儿呗。", pinyin: "Lǎobǎn, piányi diǎnr bei.", isNative: true,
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
    },
    {
      id: "ns-zh-21", lang: "zh", context: "อยากบอกว่า 'ขำจะตายอยู่แล้ว ตลกมาก!'",
      phrase: "哈哈，笑死我了！", pinyin: "Hāhā, xiàosǐ wǒ le!", isNative: true,
      nativeUpgrade: "哈哈，笑死我了！ (Hāhā, xiàosǐ wǒ le!)",
      th: "ฮ่าๆ ขำจะตายอยู่แล้ว!",
      explain: "ประโยคฮิตติดปากคนจีนทุกวัยเวลาเจอเรื่องตลกมากๆ ครับ!"
    },
    {
      id: "ns-zh-22", lang: "zh", context: "อยากบอกว่า 'ฉันชอบกินอาหารไทยมาก'",
      phrase: "我喜欢吃泰国菜非常！", pinyin: "Wǒ xǐhuan chī Tàiguócài fēicháng!", isNative: false,
      nativeUpgrade: "我非常喜欢吃泰国菜。 (Wǒ fēicháng xǐhuan chī Tàiguócài.)",
      th: "ฉันชอบกินอาหารไทยมาก",
      explain: "'非常' ต้องวางไว้หน้าคำกริยา '喜欢' เสมอครับ!"
    },
    {
      id: "ns-zh-23", lang: "zh", context: "อยากชมเพื่อนว่า 'นายไว้ใจได้ พึ่งพาได้มาก'",
      phrase: "你做事真靠谱。", pinyin: "Nǐ zuòshì zhēn kàopǔ.", isNative: true,
      nativeUpgrade: "你做事真靠谱！ (Nǐ zuòshì zhēn kàopǔ!)",
      th: "นายทำงานไว้ใจได้จริงๆ!",
      explain: "'靠谱 (เข่าผู่)' เป็นคำชมยอดฮิตอันดับต้นๆ ของคนจีนยุคใหม่ครับ!"
    },
    {
      id: "ns-zh-24", lang: "zh", context: "อยากบอกว่า 'วันนี้ฉันมีเรียน 3 วิชา'",
      phrase: "我今天有上课三个。", pinyin: "Wǒ jīntiān yǒu shàngkè sān gè.", isNative: false,
      nativeUpgrade: "我今天有三节课。 (Wǒ jīntiān yǒu sān jié kè.)",
      th: "วันนี้ฉันมีเรียน 3 คาบ",
      explain: "จำนวน + ลักษณนาม (三节) ต้องวางหน้าคำนาม (课) เสมอ ห้ามวางไว้ข้างหลังแบบไทยครับ!"
    },
    {
      id: "ns-zh-25", lang: "zh", context: "อยากบอกว่า 'แล้วแต่นายเลย ฉันได้หมด'",
      phrase: "随便吧，我都行。", pinyin: "Suíbiàn ba, wǒ dōu xíng.", isNative: true,
      nativeUpgrade: "随便吧，我都行！ (Suíbiàn ba, wǒ dōu xíng!)",
      th: "ตามสบายเลย ฉันยังไงก็ได้หมด!",
      explain: "'我都行 (หวั่ว โตว สิง)' เป็นธรรมชาติและฟังดูเป็นกันเองกว่า '都可以' เยอะ!"
    },
    {
      id: "ns-zh-26", lang: "zh", context: "อยากบอกว่า 'ฉันรู้จักเขา 5 ปีแล้ว'",
      phrase: "我认识他五年了已经。", pinyin: "Wǒ rènshi tā wǔ nián le yǐjīng.", isNative: false,
      nativeUpgrade: "我已经认识他五年了。 (Wǒ yǐjīng rènshi tā wǔ nián le.)",
      th: "ฉันรู้จักเขามา 5 ปีแล้ว",
      explain: "คำว่า '已经' (แล้ว) ต้องวางหน้ากริยา '认识' ครับ!"
    },
    {
      id: "ns-zh-27", lang: "zh", context: "อยากบอกว่า 'นัดแล้วห้ามเบี้ยวนะ เจอกันแน่นอน!'",
      phrase: "咱们不见不散。", pinyin: "Zánmen bújiànbúsàn.", isNative: true,
      nativeUpgrade: "咱们不见不散！ (Zánmen bújiànbúsàn!)",
      th: "พวกเราเจอกันแน่นอน ห้ามเบี้ยวนะ!",
      explain: "สำนวน 4 พยางค์ที่ใช้บ่อยมากตอนปิดท้ายการนัดเจอเพื่อนจีน!"
    },
    {
      id: "ns-zh-28", lang: "zh", context: "อยากบอกว่า 'ช่วยฉันเปิดไฟหน่อย'",
      phrase: "帮我打开电灯一下。", pinyin: "Bāng wǒ dǎkāi diàndēng yíxià.", isNative: false,
      nativeUpgrade: "麻烦帮我开一下灯。 (Máfan bāng wǒ kāi yíxià dēng.)",
      th: "รบกวนช่วยเปิดไฟให้หน่อยครับ",
      explain: "'一下' ต้องวางคั่นระหว่างกริยากับกรรม (开一下灯) จะเป็นธรรมชาติเหมือนคนจีนแท้!"
    },
    {
      id: "ns-zh-29", lang: "zh", context: "อยากบอกว่า 'ไม่เป็นไรหรอก คิดซะว่าฟาดเคราะห์'",
      phrase: "算了吧，别往心里去。", pinyin: "Suànle ba, bié wǎng xīnlǐ qù.", isNative: true,
      nativeUpgrade: "算了吧，别往心里去！ (Suànle ba, bié wǎng xīnlǐ qù!)",
      th: "ช่างเถอะ อย่าเก็บมาคิดมากเลย!",
      explain: "'别往心里去' = อย่าเก็บไปใส่ใจ เป็นคำปลอบใจที่อบอุ่นสไตล์จีนแท้!"
    },
    {
      id: "ns-zh-30", lang: "zh", context: "อยากบอกว่า 'โทรศัพท์ของฉันสีดำ'",
      phrase: "我的手机黑色的。", pinyin: "Wǒ de shǒujī hēisè de.", isNative: false,
      nativeUpgrade: "我的手机是黑色的。 (Wǒ de shǒujī shì hēisè de.)",
      th: "มือถือของฉันเป็นสีดำ",
      explain: "บอกสีหรือลักษณะด้วยโครงสร้าง '是...的' ต้องมี '是' ด้วยครับ!"
    },
    {
      id: "ns-zh-31", lang: "zh", context: "อยากบอกว่า 'ขอบคุณมาก ช่วยได้เยอะเลย!'",
      phrase: "太给力了，帮大忙了！", pinyin: "Tài gěilì le, bāng dàmáng le!", isNative: true,
      nativeUpgrade: "太给力了，帮大忙了！ (Tài gěilì le, bāng dàmáng le!)",
      th: "สุดยอดมากเลย ช่วยไว้ได้เยอะจริงๆ!",
      explain: "'给力 (เก่ยลี่)' = เจ๋ง/ทรงพลังมาก คำพูดวัยรุ่นและคนทำงานจีนใช้ทุกวัน!"
    },
    {
      id: "ns-zh-32", lang: "zh", context: "อยากบอกว่า 'ฉันสูงกว่าน้องชาย'",
      phrase: "我很高比弟弟。", pinyin: "Wǒ hěn gāo bǐ dìdi.", isNative: false,
      nativeUpgrade: "我比弟弟高。 (Wǒ bǐ dìdi gāo.)",
      th: "ฉันสูงกว่าน้องชาย",
      explain: "ประโยคเปรียบเทียบจีนต้องใช้โครงสร้าง 'A 比 B + คุณศัพท์' และห้ามใส่ '很' หน้าคุณศัพท์ครับ!"
    },
    {
      id: "ns-zh-33", lang: "zh", context: "อยากบอกว่า 'เดี๋ยวฉันไปถึงในอีก 10 นาที'",
      phrase: "马上到，还有十分钟。", pinyin: "Mǎshàng dào, hái yǒu shí fēnzhōng.", isNative: true,
      nativeUpgrade: "马上到，还有十分钟！ (Mǎshàng dào, hái yǒu shí fēnzhōng!)",
      th: "ใกล้ถึงแล้ว อีกสิบนาทีนะ!",
      explain: "'马上到' (กำลังจะถึงเดี๋ยวนี้) ประโยคแชตที่คนจีนพิมพ์ส่งกันทุกวัน!"
    },
    {
      id: "ns-zh-34", lang: "zh", context: "อยากบอกว่า 'ฉันอยากดื่มน้ำเย็น'",
      phrase: "我想喝水冰。", pinyin: "Wǒ xiǎng hē shuǐ bīng.", isNative: false,
      nativeUpgrade: "我想喝冰水。 (Wǒ xiǎng hē bīngshuǐ.)",
      th: "ฉันอยากดื่มน้ำเย็น",
      explain: "คำขยาย (冰 = เย็น) ต้องวางไว้หน้าคำนาม (水 = น้ำ) เสมอครับ ตรงข้ามกับภาษาไทย!"
    },
    {
      id: "ns-zh-35", lang: "zh", context: "อยากบอกว่า 'เสียดายจัง พลาดไปนิดเดียว!'",
      phrase: "真可惜，差一点儿就成功了！", pinyin: "Zhēn kěxī, chàyìdiǎnr jiù chénggōng le!", isNative: true,
      nativeUpgrade: "真可惜，差一点儿就成功了！ (Zhēn kěxī, chàyìdiǎnr jiù chénggōng le!)",
      th: "น่าเสียดายจัง เกือบสำเร็จแล้วเชียว!",
      explain: "'差一点儿 (ช่าอี้เตี๋ยร์)' = เกือบจะ... ใช้ได้บ่อยมากในชีวิตจริง!"
    },
    {
      id: "ns-zh-36", lang: "zh", context: "อยากบอกว่า 'พรุ่งนี้ตอน 8 โมงเช้าเจอกัน'",
      phrase: "我们见面明天早上八点。", pinyin: "Wǒmen jiànmiàn míngtiān zǎoshang bā diǎn.", isNative: false,
      nativeUpgrade: "我们明天早上八点见。 (Wǒmen míngtiān zǎoshang bā diǎn jiàn.)",
      th: "พรุ่งนี้แปดโมงเช้าเจอกันนะ",
      explain: "เวลา (明天早上八点) ต้องวางหน้ากริยา (见) เสมอในภาษาจีนครับ!"
    },
    {
      id: "ns-zh-37", lang: "zh", context: "อยากบอกว่า 'มื้อนี้เรามาหารกันนะ'",
      phrase: "这顿饭咱们AA制吧。", pinyin: "Zhè dùn fàn zánmen AA zhì ba.", isNative: true,
      nativeUpgrade: "这顿饭咱们AA制吧！ (Zhè dùn fàn zánmen AA zhì ba!)",
      th: "มื้อนี้เราหารกันนะ!",
      explain: "คำว่า AA (หารค่าอาหารเท่าๆ กัน) คนจีนใช้กันทั้งประเทศเลยครับ!"
    },
    {
      id: "ns-zh-38", lang: "zh", context: "อยากบอกว่า 'ฉันไปเมืองจีนมาแล้ว 2 ครั้ง'",
      phrase: "我去中国两次了已经。", pinyin: "Wǒ qù Zhōngguó liǎng cì le yǐjīng.", isNative: false,
      nativeUpgrade: "我去过两次中国。 (Wǒ qùguo liǎng cì Zhōngguó.)",
      th: "ฉันเคยไปเมืองจีนมาแล้วสองครั้ง",
      explain: "เล่าประสบการณ์ใช้ '过 (guo)' หลังกริยา และวางจำนวนครั้ง (两次) ไว้หน้าชื่อประเทศครับ!"
    },
    {
      id: "ns-zh-39", lang: "zh", context: "อยากบอกว่า 'อ๋อ เข้าใจแจ่มแจ้งเลย!'",
      phrase: "原来如此，我懂了。", pinyin: "Yuánlái rúcǐ, wǒ dǒng le.", isNative: true,
      nativeUpgrade: "原来如此，我懂了！ (Yuánlái rúcǐ, wǒ dǒng le!)",
      th: "ที่แท้เป็นอย่างนี้นี่เอง ฉันเข้าใจแล้ว!",
      explain: "'原来如此 (หยวนไหล หรูฉื่อ)' ฟังดูฉลาดและเป็นธรรมชาติมากเวลาเพิ่งถึงบางอ้อ!"
    },
    {
      id: "ns-zh-40", lang: "zh", context: "อยากบอกว่า 'ขอถามหน่อย ห้องน้ำอยู่ไหน'",
      phrase: "问一下，厕所哪里在？", pinyin: "Wèn yíxià, cèsuǒ nǎlǐ zài?", isNative: false,
      nativeUpgrade: "请问洗手间在哪里？ (Qǐngwèn xǐshǒujiān zài nǎlǐ?)",
      th: "ขอถามหน่อยครับ ห้องน้ำอยู่ที่ไหนครับ?",
      explain: "ใช้ '洗手间 (ห้องล้างมือ/ห้องน้ำ)' สุภาพกว่า 厕所 และต้องเรียงเป็น '在哪里' ครับ!"
    },
    {
      id: "ns-zh-41", lang: "zh", context: "อยากบอกว่า 'ไว้โอกาสหน้าค่อยว่ากันนะ'",
      phrase: "改天再约，回见。", pinyin: "Gǎitiān zài yuē, huíjiàn.", isNative: true,
      nativeUpgrade: "改天再约，回见！ (Gǎitiān zài yuē, huíjiàn!)",
      th: "วันหลังค่อยนัดกันใหม่นะ แล้วเจอกัน!",
      explain: "'改天再约' + '回见' เป็นคำบอกลาสไตล์เพื่อนสนิทในปักกิ่ง/เซี่ยงไฮ้เลย!"
    },
    {
      id: "ns-zh-42", lang: "zh", context: "อยากบอกว่า 'ฉันฟังภาษาจีนไม่ค่อยออก'",
      phrase: "我听中文不明白。", pinyin: "Wǒ tīng Zhōngwén bù míngbai.", isNative: false,
      nativeUpgrade: "我有点儿听不懂中文。 (Wǒ yǒudiǎnr tīng bù dǒng Zhōngwén.)",
      th: "ฉันฟังภาษาจีนไม่ค่อยเข้าใจ",
      explain: "ฟังไม่เข้าใจต้องใช้โครงสร้างผลลัพธ์ '听不懂 (ทิง ปู้ ต่ง)' ครับ!"
    },
    {
      id: "ns-zh-43", lang: "zh", context: "อยากบอกว่า 'สู้ๆ นะ เธอทำได้อยู่แล้ว!'",
      phrase: "加油，你一定行的。", pinyin: "Jiāyóu, nǐ yídìng xíng de.", isNative: true,
      nativeUpgrade: "加油，你一定行的！ (Jiāyóu, nǐ yídìng xíng de!)",
      th: "สู้ๆ นะ เธอทำได้แน่นอน!",
      explain: "'行 (สิง = ทำได้/ผ่านฉลุย)' คู่กับ '加油' ให้กำลังใจได้ทรงพลังมาก!"
    },
    {
      id: "ns-zh-44", lang: "zh", context: "อยากบอกว่า 'เสื้อตัวนี้ราคาถูกมาก'",
      phrase: "这件衣服很便宜的价钱。", pinyin: "Zhè jiàn yīfu hěn piányi de jiàqián.", isNative: false,
      nativeUpgrade: "这件衣服性价比真高！ (Zhè jiàn yīfu xìngjiàbǐ zhēn gāo!)",
      th: "เสื้อตัวนี้คุ้มค่าราคาสุดๆ!",
      explain: "'性价比高 (ซิ่งเจี้ยปี่ เกา = คุ้มค่าเกินราคา)' คำพูดเจ้าของภาษาที่คนจีนใช้บ่อยมาก!"
    },
    {
      id: "ns-zh-45", lang: "zh", context: "อยากบอกว่า 'เพิ่งนึกขึ้นได้พอดีเลย!'",
      phrase: "对了，我刚想起来一件事。", pinyin: "Duìle, wǒ gāng xiǎng qǐlái yí jiàn shì.", isNative: true,
      nativeUpgrade: "对了，我刚想起来一件事！ (Duìle, wǒ gāng xiǎng qǐlái yí jiàn shì!)",
      th: "เออใช่ ฉันเพิ่งนึกเรื่องนึงขึ้นมาได้พอดี!",
      explain: "ขึ้นต้นด้วย '对了 (ตุ้ยเลอ = เออใช่!)' เชื่อมเปลี่ยนเรื่องคุยได้ลื่นมาก!"
    },
    {
      id: "ns-zh-46", lang: "zh", context: "อยากบอกว่า 'ฉันกำลังดูหนังอยู่'",
      phrase: "我正在看电影了。", pinyin: "Wǒ zhèngzài kàn diànyǐng le.", isNative: false,
      nativeUpgrade: "我正在看电影呢！ (Wǒ zhèngzài kàn diànyǐng ne!)",
      th: "ฉันกำลังดูหนังอยู่เลย!",
      explain: "กำลังทำอะไรอยู่ (正在...) ให้ปิดท้ายด้วย '呢 (ne)' ไม่ใช่ '了 (le)' ครับ!"
    },
    {
      id: "ns-zh-47", lang: "zh", context: "อยากบอกว่า 'ไม่เป็นไรหรอก เรื่องเล็กน้อยอย่าคิดมาก'",
      phrase: "多大点事儿，别放在心上。", pinyin: "Duō dà diǎn shìr, bié fàng zài xīnshang.", isNative: true,
      nativeUpgrade: "多大点事儿，别放在心上！ (Duō dà diǎn shìr, bié fàng zài xīnshang!)",
      th: "เรื่องจิ๊บๆ เอง อย่าเก็บมาคิดมากเลย!",
      explain: "สำนวนปลอบใจระดับเจ้าของภาษาตัวจริง ฟังแล้วโล่งใจทันที!"
    },
    {
      id: "ns-zh-48", lang: "zh", context: "อยากบอกว่า 'ช่วยส่งรูปให้ฉันหน่อย'",
      phrase: "帮我送照片给我。", pinyin: "Bāng wǒ sòng zhàopiàn gěi wǒ.", isNative: false,
      nativeUpgrade: "麻烦把照片发给我一下。 (Máfan bǎ zhàopiàn fā gěi wǒ yíxià.)",
      th: "รบกวนช่วยส่งรูปมาให้ฉันหน่อยนะ",
      explain: "ส่งไฟล์/รูปทางมือถือใช้ '发 (fā)' ครับ ไม่ใช่ '送 (ให้เป็นของขวัญ/ไปส่งคน)'!"
    },
    {
      id: "ns-zh-49", lang: "zh", context: "อยากบอกว่า 'อร่อยจนหยุดกินไม่ได้!'",
      phrase: "太好吃了，根本停不下来！", pinyin: "Tài hǎochī le, gēnběn tíng bù xiàlái!", isNative: true,
      nativeUpgrade: "太好吃了，根本停不下来！ (Tài hǎochī le, gēnběn tíng bù xiàlái!)",
      th: "อร่อยมากจนหยุดกินไม่ได้เลย!",
      explain: "'根本停不下来 (หยุดไม่ได้เลยจริงๆ)' คำฮิตที่คนจีนชอบใช้รีวิวของอร่อย!"
    },
    {
      id: "ns-zh-50", lang: "zh", context: "อยากบอกว่า 'ฉันลืมเอาพาสปอร์ตมา'",
      phrase: "我忘记带护照在酒店。", pinyin: "Wǒ wàngjì dài hùzhào zài jiǔdiàn.", isNative: false,
      nativeUpgrade: "我把护照落在酒店了！ (Wǒ bǎ hùzhào là zài jiǔdiàn le!)",
      th: "ฉันลืมพาสปอร์ตทิ้งไว้ที่โรงแรม!",
      explain: "ลืมของไว้ที่ไหนต้องใช้ '把 + ของ + 落(là) + 在 + สถานที่' เป๊ะเหมือนคนจีนแท้ 100%!"
    },
    {
      id: "ns-zh-51", lang: "zh", context: "อยากบอกว่า 'ไม่เป็นไรหรอก อย่าคิดมากเลย'",
      phrase: "别想太多了。", pinyin: "Bié xiǎng tài duō le.", isNative: true,
      nativeUpgrade: "别想太多了。 (Bié xiǎng tài duō le.)",
      th: "อย่าคิดมากเกินไปเลยนะ",
      explain: "คนจีนใช้ปลอบเพื่อนสั้นๆ ตรงประเด็นและเป็นธรรมชาติที่สุดครับ"
    },
    {
      id: "ns-zh-52", lang: "zh", context: "อยากบอกว่า 'ฉันกินข้าวอิ่มมากแล้ว'",
      phrase: "我吃饭很饱已经！", pinyin: "Wǒ chīfàn hěn bǎo yǐjīng!", isNative: false,
      nativeUpgrade: "我已经吃得很饱了！ (Wǒ yǐjīng chī de hěn bǎo le!)",
      th: "ฉันกินอิ่มมากแล้ว!",
      explain: "ภาษาจีนต้องวาง '已经 (แล้ว)' ไว้หน้ากริยาครับ ห้ามวางไว้ท้ายประโยคเหมือนภาษาไทย!"
    },
    {
      id: "ns-zh-53", lang: "zh", context: "อยากบอกว่า 'ช่วงนี้เป็นยังไงบ้าง สบายดีไหม'",
      phrase: "最近怎么样？", pinyin: "Zuìjìn zěnmeyàng?", isNative: true,
      nativeUpgrade: "最近怎么样？ (Zuìjìn zěnmeyàng?)",
      th: "ช่วงนี้เป็นยังไงบ้าง?",
      explain: "คนจีนแท้ทักเพื่อนด้วย '最近怎么样' บ่อยกว่า '你好吗' ในตำราเรียนร้อยเท่าเลยครับ"
    },
    {
      id: "ns-zh-54", lang: "zh", context: "อยากบอกว่า 'ฉันชอบดื่มชานมไข่มุก'",
      phrase: "我喜欢喝奶茶很。", pinyin: "Wǒ xǐhuan hē nǎichá hěn.", isNative: false,
      nativeUpgrade: "我超喜欢喝奶茶的！ (Wǒ chāo xǐhuan hē nǎichá de!)",
      th: "ฉันชอบกินชานมไข่มุกสุดๆ เลย!",
      explain: "ห้ามวาง '很' ไว้ท้ายประโยคครับ ต้องวางไว้หน้า '喜欢' (很喜欢 หรือ 超喜欢)!"
    },
    {
      id: "ns-zh-55", lang: "zh", context: "อยากบอกว่า 'เดี๋ยวฉันเลี้ยงเอง'",
      phrase: "今天我请客。", pinyin: "Jīntiān wǒ qǐngkè.", isNative: true,
      nativeUpgrade: "今天我请客。 (Jīntiān wǒ qǐngkè.)",
      th: "วันนี้ฉันเลี้ยงเองนะ",
      explain: "'请客 (qǐngkè)' = เลี้ยงอาหาร/เลี้ยงเครื่องดื่ม เป็นคำที่คนจีนใช้กันเป็นประจำครับ"
    },
    {
      id: "ns-zh-56", lang: "zh", context: "อยากถามว่า 'ตรงนี้ถ่ายรูปได้ไหม'",
      phrase: "这里可以拍照片吗不？", pinyin: "Zhèlǐ kěyǐ pāi zhàopiàn ma bù?", isNative: false,
      nativeUpgrade: "请问这里可以拍照吗？ (Qǐngwèn zhèlǐ kěyǐ pāizhào ma?)",
      th: "ขอโทษนะครับ ตรงนี้ถ่ายรูปได้ไหม?",
      explain: "ห้ามใส่ '吗' กับ '不' ปนกันครับ ใช้แค่ '...可以拍照吗？' หรือ '...能不能拍照？' อย่างใดอย่างหนึ่ง"
    },
    {
      id: "ns-zh-57", lang: "zh", context: "อยากบอกว่า 'ขอโทษที่ให้รอนานนะ'",
      phrase: "不好意思，让你久等了。", pinyin: "Bù hǎoyìsi, ràng nǐ jiǔděng le.", isNative: true,
      nativeUpgrade: "不好意思，让你久等了。 (Bù hǎoyìsi, ràng nǐ jiǔděng le.)",
      th: "ขอโทษนะ ให้รอนานเลย",
      explain: "'不好意思 (เกรงใจจัง/ขอโทษนะ)' + '让你久等了' สุภาพและเป็นธรรมชาติสุดๆ ครับ"
    },
    {
      id: "ns-zh-58", lang: "zh", context: "อยากบอกว่า 'ฉันจะไปซื้อกาแฟแก้วหนึ่ง'",
      phrase: "我去买咖啡一杯。", pinyin: "Wǒ qù mǎi kāfēi yì bēi.", isNative: false,
      nativeUpgrade: "我去买一杯咖啡。 (Wǒ qù mǎi yì bēi kāfēi.)",
      th: "ฉันจะไปซื้อกาแฟสักแก้ว",
      explain: "ภาษาจีนต้องวาง 'จำนวน + ลักษณนาม (一杯)' ไว้หน้าคำนาม (咖啡) เสมอครับ ต่างจากไทย!"
    },
    {
      id: "ns-zh-59", lang: "zh", context: "อยากบอกว่า 'เข้าใจแล้ว โอเคเลย'",
      phrase: "明白了，没问题。", pinyin: "Míngbai le, méi wèntí.", isNative: true,
      nativeUpgrade: "明白了，没问题。 (Míngbai le, méi wèntí.)",
      th: "เข้าใจแล้ว ไม่มีปัญหาครับ",
      explain: "ใช้ตอบรับงานหรือคำแนะนำได้สุภาพ มั่นใจ และเป็นมืออาชีพมากครับ"
    },
    {
      id: "ns-zh-60", lang: "zh", context: "อยากบอกว่า 'พรุ่งนี้ฝนจะตกหนัก'",
      phrase: "明天雨会下很大！", pinyin: "Míngtiān yǔ huì xià hěn dà!", isNative: false,
      nativeUpgrade: "明天会下大雨！ (Míngtiān huì xià dàyǔ!)",
      th: "พรุ่งนี้ฝนจะตกหนักเลย!",
      explain: "ฝนตกหนักในภาษาจีนใช้สั้นๆ ว่า '下大雨 (xià dàyǔ)' ไม่ต้องแยกคำว่า雨ไว้ข้างหน้าครับ"
    },
    {
      id: "ns-zh-61", lang: "zh", context: "อยากบอกว่า 'ขอบคุณมากเลย ช่วยได้เยอะมาก'",
      phrase: "真是太感谢你了。", pinyin: "Zhēn shì tài gǎnxiè nǐ le.", isNative: true,
      nativeUpgrade: "真是太感谢你了。 (Zhēn shì tài gǎnxiè nǐ le.)",
      th: "ขอบคุณเธอมากๆ เลยจริงๆ นะ",
      explain: "จริงใจและอบอุ่นกว่า '谢谢' ธรรมดามาก ใช้เวลาเพื่อนช่วยเรื่องสำคัญครับ"
    },
    {
      id: "ns-zh-62", lang: "zh", context: "อยากบอกว่า 'มือถือฉันแบตหมดแล้ว'",
      phrase: "我的手机没有电完成了。", pinyin: "Wǒ de shǒujī méiyǒu diàn wánchéng le.", isNative: false,
      nativeUpgrade: "我的手机快没电了。 (Wǒ de shǒujī kuài méidiàn le.)",
      th: "มือถือฉันแบตจะหมดแล้ว",
      explain: "แบตหมดใช้ '没电了 (méidiàn le)' ครับ ห้ามเติม '完成 (เสร็จสิ้น)' ต่อท้าย!"
    },
    {
      id: "ns-zh-63", lang: "zh", context: "อยากบอกว่า 'ค่อยคุยกันนะ ฉันยุ่งอยู่นิดหน่อย'",
      phrase: "回头聊，我现在有点忙。", pinyin: "Huítóu liáo, wǒ xiànzài yǒudiǎn máng.", isNative: true,
      nativeUpgrade: "回头聊，我现在有点忙。 (Huítóu liáo, wǒ xiànzài yǒudiǎn máng.)",
      th: "เดี๋ยวค่อยคุยกันนะ ตอนนี้ยุ่งนิดหน่อย",
      explain: "'回头聊 (ไว้ค่อยคุยกัน)' เป็นคำพูดติดปากใน WeChat ที่คนจีนใช้ทุกวันครับ"
    },
    {
      id: "ns-zh-64", lang: "zh", context: "อยากบอกว่า 'ฉันเปิดแอร์ไม่ได้'",
      phrase: "我不会开冷气机。", pinyin: "Wǒ bú huì kāi lěngqìjī.", isNative: false,
      nativeUpgrade: "这个空调我打不开。 (Zhège kōngtiáo wǒ dǎ bù kāi.)",
      th: "แอร์เครื่องนี้ฉันเปิดไม่ออกเลย",
      explain: "จีนแผ่นดินใหญ่เรียกแอร์ว่า '空调 (kōngtiáo)' และถ้าเปิดไม่ออกใช้ '打不开' ชัดเจนที่สุดครับ"
    },
    {
      id: "ns-zh-65", lang: "zh", context: "อยากบอกว่า 'เอาแบบหวานน้อยนะ'",
      phrase: "麻烦少糖去冰。", pinyin: "Máfan shǎotáng qùbīng.", isNative: true,
      nativeUpgrade: "麻烦少糖去冰。 (Máfan shǎotáng qùbīng.)",
      th: "รบกวนขอหวานน้อย ไม่ใส่น้ำแข็งนะครับ",
      explain: "สูตรสั่งชานมระดับโปรในจีน! '少糖 (หวานน้อย) + 去冰 (ไม่ใส่น้ำแข็ง)' พูดปุ๊บพนักงานรู้เรื่องปั๊บ"
    },
    {
      id: "ns-zh-66", lang: "zh", context: "อยากบอกว่า 'วันนี้ฉันตื่นสาย'",
      phrase: "我今天起床迟到了！", pinyin: "Wǒ jīntiān qǐchuáng chídào le!", isNative: false,
      nativeUpgrade: "我今天睡过头了！ (Wǒ jīntiān shuì guòtóu le!)",
      th: "วันนี้ฉันนอนตื่นสายเลย!",
      explain: "'迟到' ใช้กับการไปโรงเรียน/ไปทำงานสายครับ ถ้านอนตื่นสายต้องใช้ '睡过头了 (shuì guòtóu le)'!"
    },
    {
      id: "ns-zh-67", lang: "zh", context: "อยากบอกว่า 'บังเอิญจังเลย'",
      phrase: "真巧啊，在这儿碰见你。", pinyin: "Zhēn qiǎo a, zài zhèr pèngjiàn nǐ.", isNative: true,
      nativeUpgrade: "真巧啊，在这儿碰见你。 (Zhēn qiǎo a, zài zhèr pèngjiàn nǐ.)",
      th: "บังเอิญจัง มาเจอกันตรงนี้ได้ไง",
      explain: "'真巧 (zhēn qiǎo)' = บังเอิญจัง ใช้ได้ทุกครั้งที่เจอคนรู้จักโดยไม่นัดหมายครับ"
    },
    {
      id: "ns-zh-68", lang: "zh", context: "อยากบอกว่า 'ฉันไม่เข้าใจที่คุณพูด'",
      phrase: "我不明白你说的话什么。", pinyin: "Wǒ bù míngbai nǐ shuō de huà shénme.", isNative: false,
      nativeUpgrade: "不好意思，我没太听懂。 (Bù hǎoyìsi, wǒ méi tài tīngdǒng.)",
      th: "ขอโทษนะ ฉันฟังไม่ค่อยเข้าใจเท่าไหร่",
      explain: "ไม่ต้องเติม '什么' ท้ายประโยคบอกเล่าครับ และใช้ '没太听懂' ฟังดูนุ่มนวลสุภาพกว่ามาก"
    },
    {
      id: "ns-zh-69", lang: "zh", context: "อยากบอกว่า 'เรื่องนี้ฉันไม่แน่ใจเหมือนกัน'",
      phrase: "这个我也不太确定。", pinyin: "Zhège wǒ yě bú tài quèdìng.", isNative: true,
      nativeUpgrade: "这个我也不太确定。 (Zhège wǒ yě bú tài quèdìng.)",
      th: "เรื่องนี้ฉันก็ไม่ค่อยแน่ใจเหมือนกัน",
      explain: "ใช้ '不太确定' แทน '不知道' ฟังดูสุภาพและมีความเป็นมืออาชีพขึ้นเยอะครับ"
    },
    {
      id: "ns-zh-70", lang: "zh", context: "อยากบอกว่า 'ร้านนี้อร่อยมาก แถมราคาไม่แพง'",
      phrase: "这个店好吃，而且钱不多。", pinyin: "Zhège diàn hǎochī, érqiě qián bù duō.", isNative: false,
      nativeUpgrade: "这家店性价比超高！ (Zhè jiā diàn xìngjiàbǐ chāo gāo!)",
      th: "ร้านนี้คุ้มค่าคุ้มราคาสุดๆ ไปเลย!",
      explain: "ลักษณะนามของร้านคือ '家 (jiā)' และคนจีนชมของดีราคาถูกว่า '性价比高 (คุ้มราคา)' ครับ"
    },
    {
      id: "ns-zh-71", lang: "zh", context: "อยากถามว่า 'สแกนจ่ายเงินได้ไหม'",
      phrase: "可以扫码支付吗？", pinyin: "Kěyǐ sǎomǎ zhīfù ma?", isNative: true,
      nativeUpgrade: "可以扫码支付吗？ (Kěyǐ sǎomǎ zhīfù ma?)",
      th: "สแกนจ่ายเงินได้ไหมครับ?",
      explain: "ประโยคต้องรู้เมื่อไปเที่ยวจีน! '扫码支付 (sǎomǎ zhīfù)' = สแกน QR จ่ายเงินครับ"
    },
    {
      id: "ns-zh-72", lang: "zh", context: "อยากบอกว่า 'ฉันอยากไปเที่ยวปักกิ่งปีหน้า'",
      phrase: "我想去玩北京明年。", pinyin: "Wǒ xiǎng qù wán Běijīng míngnián.", isNative: false,
      nativeUpgrade: "我明年想去北京玩。 (Wǒ míngniān xiǎng qù Běijīng wán.)",
      th: "ปีหน้าฉันอยากไปเที่ยวปักกิ่ง",
      explain: "คำบอกเวลา '明年 (ปีหน้า)' ต้องอยู่หน้าประโยคหรือหลังประธานครับ ไม่เอาไปต่อท้าย!"
    },
    {
      id: "ns-zh-73", lang: "zh", context: "อยากบอกว่า 'สู้ๆ นะ เดี๋ยวทุกอย่างก็ดีขึ้น'",
      phrase: "别灰心，一切都会好起来的。", pinyin: "Bié huīxīn, yíqiè dōu huì hǎo qǐlái de.", isNative: true,
      nativeUpgrade: "别灰心，一切都会好起来的。 (Bié huīxīn, yíqiè dōu huì hǎo qǐlái de.)",
      th: "อย่าท้อนะ ทุกอย่างเดี๋ยวก็ดีขึ้นเอง",
      explain: "ประโยคให้กำลังใจที่คนจีนใช้ปลอบเพื่อนตอนเครียด ฟังแล้วอบอุ่นหัวใจมากครับ"
    },
    {
      id: "ns-zh-74", lang: "zh", context: "อยากบอกว่า 'รถติดมากบนถนน'",
      phrase: "路上的车很多塞住了！", pinyin: "Lùshang de chē hěn duō sāizhù le!", isNative: false,
      nativeUpgrade: "路上堵车堵得厉害！ (Lùshang dǔchē dǔ de lìhai!)",
      th: "บนถนนรถติดหนักมากเลย!",
      explain: "คำว่ารถติดในภาษาจีนใช้คำเดียวตรงๆ คือ '堵车 (dǔchē)' ไม่ต้องแปลตรงตัวว่า 车塞住 ครับ"
    },
    {
      id: "ns-zh-75", lang: "zh", context: "อยากบอกว่า 'ไว้ว่างๆ ออกมาเจอกันนะ'",
      phrase: "有空出来聚聚啊。", pinyin: "Yǒukòng chūlái jùju a.", isNative: true,
      nativeUpgrade: "有空出来聚聚啊。 (Yǒukòng chūlái jùju a.)",
      th: "ว่างๆ ออกมาแฮงเอาต์เจอกันนะ",
      explain: "'聚聚 (jùju)' = มารวมตัวกินข้าวเม้าท์มอยกัน เป็นคำชวนที่ดูสนิทและเป็นกันเองมาก"
    },
    {
      id: "ns-zh-76", lang: "zh", context: "อยากบอกว่า 'ฉันอยากกินข้าวผัดหนึ่งจาน'",
      phrase: "我要吃炒饭一个。", pinyin: "Wǒ yào chī chǎofàn yí gè.", isNative: false,
      nativeUpgrade: "麻烦来一份炒饭。 (Máfan lái yí fèn chǎofàn.)",
      th: "ขอข้าวผัด 1 ที่นะครับ",
      explain: "สั่งอาหารในร้านจีนใช้ '来一份 + ชื่อเมนู' (ขอ ... 1 ที่) ฟังดูเหมือนคนท้องถิ่นสั่งเองเลย!"
    },
    {
      id: "ns-zh-77", lang: "zh", context: "อยากบอกว่า 'ง่วงจะแย่แล้ววันนี้'",
      phrase: "今天困死了。", pinyin: "Jīntiān kùn sǐ le.", isNative: true,
      nativeUpgrade: "今天困死了。 (Jīntiān kùn sǐ le.)",
      th: "วันนี้ง่วงจะตายอยู่แล้ว",
      explain: "โครงสร้าง 'Adj + 死了' (เช่น 困死了 ง่วงจะตาย, 饿死了 หิวจะตาย) คนจีนพูดกันทุกวันครับ"
    },
    {
      id: "ns-zh-78", lang: "zh", context: "อยากบอกว่า 'อากาศวันนี้ร้อนมากเลย'",
      phrase: "今天天气是太热了。", pinyin: "Jīntiān tiānqì shì tài rè le.", isNative: false,
      nativeUpgrade: "今天简直热死了！ (Jīntiān jiǎnzhí rè sǐ le!)",
      th: "วันนี้ร้อนแทบละลายเลย!",
      explain: "หน้าคำคุณศัพท์อย่าง '热' ไม่ใส่ '是' ครับ ใช้ '今天太热了' หรือ '热死了' ธรรมชาติสุดๆ"
    },
    {
      id: "ns-zh-79", lang: "zh", context: "อยากถามว่า 'รหัส Wi-Fi อะไรเหรอ'",
      phrase: "请问Wi-Fi密码是多少？", pinyin: "Qǐngwèn Wi-Fi mìmǎ shì duōshao?", isNative: true,
      nativeUpgrade: "请问Wi-Fi密码是多少？ (Qǐngwèn Wi-Fi mìmǎ shì duōshao?)",
      th: "ขอโทษนะครับ รหัส Wi-Fi อะไรครับ?",
      explain: "คำถามที่ต้องใช้ทุกคาเฟ่ในจีน! '密码 (mìmǎ)' = รหัสผ่าน ถามด้วย '是多少' ได้เป๊ะเลย"
    },
    {
      id: "ns-zh-80", lang: "zh", context: "อยากบอกว่า 'ฉันชอบฟังเพลงจีนมาก'",
      phrase: "我喜欢听中文歌非常！", pinyin: "Wǒ xǐhuan tīng Zhōngwén gē fēicháng!", isNative: false,
      nativeUpgrade: "我非常喜欢听中文歌！ (Wǒ fēicháng xǐhuan tīng Zhōngwén gē!)",
      th: "ฉันชอบฟังเพลงจีนมากเลย!",
      explain: "'非常 (มาก)' ต้องวางไว้หน้าคำกริยาความรู้สึก (非常喜欢) ห้ามวางท้ายประโยคเด็ดขาดครับ!"
    },
    {
      id: "ns-zh-81", lang: "zh", context: "อยากบอกว่า 'ช่วยถ่ายรูปให้หน่อยได้ไหม'",
      phrase: "能帮我们拍张照吗？", pinyin: "Néng bāng wǒmen pāi zhāng zhào ma?", isNative: true,
      nativeUpgrade: "能帮我们拍张照吗？ (Néng bāng wǒmen pāi zhāng zhào ma?)",
      th: "ช่วยถ่ายรูปให้พวกเราสักรูปได้ไหมครับ?",
      explain: "สั้น สุภาพ และใช้ '拍张照 (ถ่ายสักรูป)' เหมือนเจ้าของภาษาจีนพูดเป๊ะเลยครับ"
    },
    {
      id: "ns-zh-82", lang: "zh", context: "อยากบอกว่า 'ฉันเป็นหวัดไม่สบาย'",
      phrase: "我生病有感冒了。", pinyin: "Wǒ shēngbìng yǒu gǎnmào le.", isNative: false,
      nativeUpgrade: "我有点感冒了。 (Wǒ yǒudiǎn gǎnmào le.)",
      th: "ฉันเป็นหวัดนิดหน่อย",
      explain: "ไม่ใช้ '有感冒' แปลตรงตัวจากภาษาอังกฤษ have a cold ครับ ใช้ '感冒了' หรือ '有点感冒了' ได้เลย"
    },
    {
      id: "ns-zh-83", lang: "zh", context: "อยากบอกว่า 'ของชิ้นนี้สวยจัง'",
      phrase: "这个也太好看了吧。", pinyin: "Zhège yě tài hǎokàn le ba.", isNative: true,
      nativeUpgrade: "这个也太好看了吧。 (Zhège yě tài hǎokàn le ba.)",
      th: "อันนี้มันสวยเกินต้านไปแล้ว",
      explain: "โครงสร้าง '也太...了吧' เป็นวลีฮิตอันดับ 1 ของวัยรุ่นจีนเวลาชมของสวยหรือของดีครับ"
    },
    {
      id: "ns-zh-84", lang: "zh", context: "อยากบอกว่า 'ฉันกลับบ้านแล้วนะ'",
      phrase: "我回去我的家了。", pinyin: "Wǒ huíqù wǒ de jiā le.", isNative: false,
      nativeUpgrade: "我回家了，拜拜！ (Wǒ huíjiā le, bàibai!)",
      th: "ฉันกลับบ้านแล้วนะ บ๊ายบาย!",
      explain: "คนจีนพูดสั้นๆ แค่ '我回家了' หรือ '我先回去了' ไม่ต้องยืดเยื้อว่า 回去我的家 ครับ"
    },
    {
      id: "ns-zh-85", lang: "zh", context: "อยากบอกว่า 'ขอเช็กบิลด้วยครับ'",
      phrase: "服务员，买单。", pinyin: "Fúwùyuán, mǎidān.", isNative: true,
      nativeUpgrade: "服务员，买单。 (Fúwùyuán, mǎidān.)",
      th: "น้องพนักงานครับ เก็บเงินด้วยครับ",
      explain: "'买单 (mǎidān)' หรือ '结账 (jiézhàng)' ใช้เรียกเก็บเงินได้ทุกภัตตาคารทั่วประเทศจีน!"
    },
    {
      id: "ns-zh-86", lang: "zh", context: "อยากบอกว่า 'ฉันอาศัยอยู่ที่กรุงเทพฯ'",
      phrase: "我住在曼谷城市里面。", pinyin: "Wǒ zhù zài Màngǔ chéngshì lǐmiàn.", isNative: false,
      nativeUpgrade: "我住在曼谷。 (Wǒ zhù zài Màngǔ.)",
      th: "ฉันอยู่ที่กรุงเทพฯ",
      explain: "ชื่อเมืองไม่ต้องเติม '城市里面 (ข้างในเมือง)' ครับ แค่ '我住在曼谷' สั้นกระชับเป๊ะที่สุด"
    },
    {
      id: "ns-zh-87", lang: "zh", context: "อยากบอกว่า 'เรื่องแค่นี้ สบายมาก'",
      phrase: "小菜一碟，包在我身上。", pinyin: "Xiǎocài yì dié, bāo zài wǒ shēnshang.", isNative: true,
      nativeUpgrade: "小菜一碟，包在我身上。 (Xiǎocài yì dié, bāo zài wǒ shēnshang.)",
      th: "เรื่องจิ๊บๆ ปล่อยให้เป็นหน้าที่ฉันเอง",
      explain: "'小菜一碟 (เครื่องเคียงจานเล็กๆ)' = ง่ายเหมือนปอกกล้วยของฝั่งจีนเลยครับ!"
    },
    {
      id: "ns-zh-88", lang: "zh", context: "อยากบอกว่า 'ฉันอยากลองชุดนี้หน่อย'",
      phrase: "我想穿看看这件衣服。", pinyin: "Wǒ xiǎng chuān kànkan zhè jiàn yīfu.", isNative: false,
      nativeUpgrade: "我可以试穿一下这件吗？ (Wǒ kěyǐ shìchuān yíxià zhè jiàn ma?)",
      th: "ขอลองสวมตัวนี้หน่อยได้ไหมคะ?",
      explain: "ลองเสื้อผ้าต้องใช้คำว่า '试穿 (shìchuān)' ไม่ใช่ '穿看看' ครับ!"
    },
    {
      id: "ns-zh-89", lang: "zh", context: "อยากบอกว่า 'ไม่เผ็ดเลย กินได้สบาย'",
      phrase: "一点儿也不辣。", pinyin: "Yìdiǎnr yě bú là.", isNative: true,
      nativeUpgrade: "一点儿也不辣。 (Yìdiǎnr yě bú là.)",
      th: "ไม่เผ็ดเลยแม้แต่นิดเดียว",
      explain: "โครงสร้าง '一点儿也不 + Adj' = ไม่...เลยแม้แต่นิดเดียว เป็นโครงสร้าง HSK 2 ที่ใช้บ่อยสุดๆ"
    },
    {
      id: "ns-zh-90", lang: "zh", context: "อยากบอกว่า 'ฉันดูหนังเรื่องนี้แล้วสองครั้ง'",
      phrase: "我看这个电影两次了。", pinyin: "Wǒ kàn zhège diànyǐng liǎng cì le.", isNative: false,
      nativeUpgrade: "这部电影我看过两遍了！ (Zhè bù diànyǐng wǒ kànguo liǎng biàn le!)",
      th: "หนังเรื่องนี้ฉันดูจบไปแล้วสองรอบ!",
      explain: "ดูหนัง/อ่านหนังสือตั้งแต่ต้นจนจบใช้ลักษณนาม '遍 (biàn)' + '看过' จะธรรมชาติกว่า '两次' เยอะครับ"
    },
    {
      id: "ns-zh-91", lang: "zh", context: "อยากบอกว่า 'ขอโทษนะ พูดช้าลงหน่อยได้ไหม'",
      phrase: "不好意思，能说慢一点儿吗？", pinyin: "Bù hǎoyìsi, néng shuō màn yìdiǎnr ma?", isNative: true,
      nativeUpgrade: "不好意思，能说慢一点儿吗？ (Bù hǎoyìsi, néng shuō màn yìdiǎnr ma?)",
      th: "ขอโทษนะครับ ช่วยพูดช้าลงหน่อยได้ไหม?",
      explain: "ประโยคช่วยชีวิตอันดับ 1 เวลาคุยกับคนจีนที่พูดเร็ว สุภาพและได้ผล 100% ครับ"
    },
    {
      id: "ns-zh-92", lang: "zh", context: "อยากบอกว่า 'ฉันไปซูเปอร์มาร์เก็ตซื้อผลไม้'",
      phrase: "我去买水果在超市。", pinyin: "Wǒ qù mǎi shuǐguǒ zài chāoshì.", isNative: false,
      nativeUpgrade: "我去超市买水果。 (Wǒ qù chāoshì mǎi shuǐguǒ.)",
      th: "ฉันไปซื้อผลไม้ที่ซูเปอร์มาร์เก็ต",
      explain: "ภาษาจีนเรียงตามลำดับเหตุการณ์จริง: 'ไปซูเปอร์ฯ ก่อน → ค่อยซื้อผลไม้' ไม่เอา 在超市 ไปต่อท้าย!"
    },
    {
      id: "ns-zh-93", lang: "zh", context: "อยากบอกว่า 'ฉันถึงแล้ว รออยู่ข้างล่างนะ'",
      phrase: "我到了，在楼下等你。", pinyin: "Wǒ dào le, zài lóuxià děng nǐ.", isNative: true,
      nativeUpgrade: "我到了，在楼下等你。 (Wǒ dào le, zài lóuxià děng nǐ.)",
      th: "ฉันถึงแล้วนะ รออยู่ข้างล่างตึก",
      explain: "ประโยคส่งแชตนัดเพื่อนที่คนจีนพิมพ์บ่อยที่สุดในชีวิตประจำวันครับ"
    },
    {
      id: "ns-zh-94", lang: "zh", context: "อยากบอกว่า 'ภาษาจีนของฉันไม่ค่อยเก่ง'",
      phrase: "我的中文不好很。", pinyin: "Wǒ de Zhōngwén bù hǎo hěn.", isNative: false,
      nativeUpgrade: "我的中文还不太好。 (Wǒ de Zhōngwén hái bú tài hǎo.)",
      th: "ภาษาจีนของฉันยังไม่ค่อยเก่งเท่าไหร่",
      explain: "ห้ามเอา '很' ไปไว้หลัง '不好' ครับ ใช้ '还不太好 (ยังไม่ค่อยเก่ง)' ถ่อมตัวน่ารักสไตล์จีน"
    },
    {
      id: "ns-zh-95", lang: "zh", context: "อยากบอกว่า 'ไม่ต้องเกรงใจนะ'",
      phrase: "别客气，随便坐。", pinyin: "Bié kèqi, suíbiàn zuò.", isNative: true,
      nativeUpgrade: "别客气，随便坐。 (Bié kèqi, suíbiàn zuò.)",
      th: "ไม่ต้องเกรงใจนะ นั่งตามสบายเลย",
      explain: "'别客气 (ไม่ต้องเกรงใจ)' + '随便坐 (นั่งตามสบาย)' ประโยคต้อนรับสุดคลาสสิกครับ"
    },
    {
      id: "ns-zh-96", lang: "zh", context: "อยากบอกว่า 'เพื่อนของฉันสูงมาก'",
      phrase: "我的朋友是很高的身高！", pinyin: "Wǒ de péngyou shì hěn gāo de shēngāo!", isNative: false,
      nativeUpgrade: "我朋友个子特别高！ (Wǒ péngyou gèzi tèbié gāo!)",
      th: "เพื่อนฉันตัวสูงมากเลย!",
      explain: "คนจีนพูดว่า '个子高 (รูปร่าง/ส่วนสูงสูง)' แทนการซ้ำคำว่า '很高的身高' ครับ"
    },
    {
      id: "ns-zh-97", lang: "zh", context: "อยากบอกว่า 'ยินดีที่ได้รู้จักนะครับ'",
      phrase: "很高兴认识你。", pinyin: "Hěn gāoxìng rènshi nǐ.", isNative: true,
      nativeUpgrade: "很高兴认识你。 (Hěn gāoxìng rènshi nǐ.)",
      th: "ยินดีที่ได้รู้จักนะครับ",
      explain: "ประโยคแนะนำตัวพื้นฐานที่ใช้ได้จริงทุกสถานการณ์และถูกต้อง 100% ครับ"
    },
    {
      id: "ns-zh-98", lang: "zh", context: "อยากบอกว่า 'พรุ่งนี้ฉันไม่ว่างต้องทำงาน'",
      phrase: "明天我没有空闲因为工作。", pinyin: "Míngtiān wǒ méiyǒu kòngxián yīnwèi gōngzuò.", isNative: false,
      nativeUpgrade: "明天我没空，要加班。 (Míngtiān wǒ méikòng, yào jiābān.)",
      th: "พรุ่งนี้ฉันไม่ว่าง ต้องอยู่โอทีทำงาน",
      explain: "คำว่าไม่ว่างในภาษาพูดใช้สั้นๆ แค่ '没空 (méikòng)' และทำงานล่วงเวลาใช้ '加班 (jiābān)' ครับ"
    },
    {
      id: "ns-zh-99", lang: "zh", context: "อยากบอกว่า 'ระวังหน่อยนะ ถนนลื่น'",
      phrase: "小心点儿，路很滑。", pinyin: "Xiǎoxīn diǎnr, lù hěn huá.", isNative: true,
      nativeUpgrade: "小心点儿，路很滑。 (Xiǎoxīn diǎnr, lù hěn huá.)",
      th: "เดินระวังหน่อยนะ ถนนมันลื่น",
      explain: "ประโยคเตือนด้วยความห่วงใยที่ธรรมชาติและใช้ได้จริงวันฝนตกครับ"
    },
    {
      id: "ns-zh-100", lang: "zh", context: "อยากบอกว่า 'ฉันกำลังฝึกพูดภาษาจีนอยู่ทุกวัน'",
      phrase: "我天天练习说话中文！", pinyin: "Wǒ tiāntiān liànxí shuōhuà Zhōngwén!", isNative: false,
      nativeUpgrade: "我每天都在练中文口语！ (Wǒ měitiān dōu zài liàn Zhōngwén kǒuyǔ!)",
      th: "ฉันฝึกพูดภาษาจีนอยู่ทุกวันเลย!",
      explain: "'说话' มีกรรม '话' อยู่ในตัวแล้ว ห้ามต่อด้วย '中文' ตรงๆ ครับ! ต้องใช้ '练中文口语' หรือ '说中文'"
    }
  ];
})();
