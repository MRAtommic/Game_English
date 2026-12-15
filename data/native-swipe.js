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
      phrase: "Don't sweat it!", isNative: true,
      nativeUpgrade: "Don't sweat it!",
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
      phrase: "I'll get back to you soon!", isNative: true,
      nativeUpgrade: "I'll get back to you soon!",
      th: "เดี๋ยวฉันรีบติดต่อกลับไปนะ!",
      explain: "'get back to someone' ใช้ได้ทั้งในอีเมลธุรกิจและแชตส่วนตัวเลยครับ!"
    },
    {
      id: "ns-en-26", lang: "en", context: "อยากบอกว่า 'วันนี้อากาศร้อนมาก'",
      phrase: "Today weather is very hot too much.", isNative: false,
      nativeUpgrade: "It's boiling hot today!",
      th: "วันนี้อากาศร้อนยังกับต้มน้ำเลย!",
      explain: "ไม่ใช้ 'very ... too much' ซ้อนกันครับ ใช้ 'It's boiling / scorching hot' ปังมาก!"
    },
    {
      id: "ns-en-27", lang: "en", context: "อยากบอกว่า 'ตัดสินใจได้แล้วตามนั้นเลย!'",
      phrase: "Sounds like a plan!", isNative: true,
      nativeUpgrade: "Sounds like a plan!",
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
      phrase: "It's completely up to you!", isNative: true,
      nativeUpgrade: "It's completely up to you!",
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
      phrase: "It's right on the tip of my tongue!", isNative: true,
      nativeUpgrade: "It's right on the tip of my tongue!",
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
      phrase: "Cut to the chase!", isNative: true,
      nativeUpgrade: "Cut to the chase!",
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
      phrase: "Let's catch up soon!", isNative: true,
      nativeUpgrade: "Let's catch up soon!",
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
      phrase: "I'll look into it right away!", isNative: true,
      nativeUpgrade: "I'll look into it right away!",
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
      explain: "'on the fence' = นั่งอยู่บนรั้วยังไม่เลือกฝั่ง (ยังลังเล) โคตรเจ้าของภาษา!"
    },
    {
      id: "ns-en-50", lang: "en", context: "อยากบอกว่า 'บ้านฉันอยู่ใกล้ BTS'",
      phrase: "My house is near to the station.", isNative: false,
      nativeUpgrade: "My place is right next to the station.",
      th: "บ้านฉันอยู่ติดกับสถานีรถไฟฟ้าเลย",
      explain: "'near' ไม่ต้องใส่ 'to' ครับ (ใช้ near the station หรือ close to / next to)"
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
      phrase: "我喜欢吃泰国菜非常。", pinyin: "Wǒ xǐhuan chī Tàiguócài fēicháng.", isNative: false,
      nativeUpgrade: "我非常喜欢吃泰国菜。 (Wǒ fēicháng xǐhuan chī Tàiguócài.)",
      th: "ฉันชอบกินอาหารไทยมาก",
      explain: "'非常' ต้องวางไว้หน้าคำกริยา '喜欢' เสมอครับ!"
    },
    {
      id: "ns-zh-23", lang: "zh", context: "อยากชมเพื่อนว่า 'นายไว้ใจได้ พึ่งพาได้มาก'",
      phrase: "你做事真靠谱！", pinyin: "Nǐ zuòshì zhēn kàopǔ!", isNative: true,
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
      phrase: "随便吧，我都行！", pinyin: "Suíbiàn ba, wǒ dōu xíng!", isNative: true,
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
      phrase: "咱们不见不散！", pinyin: "Zánmen bújiànbúsàn!", isNative: true,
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
      phrase: "算了吧，别往心里去！", pinyin: "Suànle ba, bié wǎng xīnlǐ qù!", isNative: true,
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
      phrase: "马上到，还有十分钟！", pinyin: "Mǎshàng dào, hái yǒu shí fēnzhōng!", isNative: true,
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
      phrase: "这顿饭咱们AA制吧！", pinyin: "Zhè dùn fàn zánmen AA zhì ba!", isNative: true,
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
      phrase: "原来如此，我懂了！", pinyin: "Yuánlái rúcǐ, wǒ dǒng le!", isNative: true,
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
      phrase: "改天再约，回见！", pinyin: "Gǎitiān zài yuē, huíjiàn!", isNative: true,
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
      phrase: "加油，你一定行的！", pinyin: "Jiāyóu, nǐ yídìng xíng de!", isNative: true,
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
      phrase: "对了，我刚想起来一件事！", pinyin: "Duìle, wǒ gāng xiǎng qǐlái yí jiàn shì!", isNative: true,
      nativeUpgrade: "对了，我刚想起来一件事！ (Duìle, wǒ gāng xiǎng qǐlái yí jiàn shì!)",
      th: "เออใช่ ฉันเพิ่งนึกเรื่องนึงขึ้นมาได้พอดี!",
      explain: "ขึ้นต้นด้วย '对了 (ตุ้ยเลอ = เออใช่!)' เชื่อมเปลี่ยนเรื่องคุยได้โคตรลื่น!"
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
      phrase: "多大点事儿，别放在心上！", pinyin: "Duō dà diǎn shìr, bié fàng zài xīnshang!", isNative: true,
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
    }
  ];
})();
