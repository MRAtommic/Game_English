(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});
  DATA.PRONUNCIATION = DATA.PRONUNCIATION || {};

  // v144 Phase 1: Zero-to-Reading A-Z Phonics & CVC Lab (4 Modules, 48 Sound Cards, 32 Listening Quizzes)
  DATA.PRONUNCIATION.phonicsModules = [
    {
      id: "ph-consonants",
      badge: "บทที่ 1",
      title: "เสียงพยัญชนะ 21 ตัว (ไม่ท่องชื่อ — ฝึกเสียงจริง!)",
      subtitle: "แตะการ์ดเพื่อฟังเสียงคำตัวอย่างและเทียบเสียงไทยที่ใกล้เคียงที่สุด ก่อนนำไปผสมคำ",
      tip: "คนไทยมักจำแค่ 'B = บี, C = ซี' แต่เวลาผสมคำจริงให้ใช้ 'เสียงแรก' เช่น B = บึ (ball), C = คึ (cat), H = ฮึ (hat) — ยกเว้นพยัญชนะที่มีลม (F, V, S, Z, J) ต้องทำปากให้ตรงด้วยครับ!",
      cards: [
        { symbol: "B b", soundTh: "บึ", example: "ball", exampleTh: "ลูกบอล (บอล)", tip: "เม้มริมฝีปากแล้วปล่อยเสียง บ" },
        { symbol: "C c", soundTh: "คึ / ซึ", example: "cat", exampleTh: "แมว (แคท)", tip: "ส่วนใหญ่เป็น ค; หน้า e/i/y เป็น ซ (city)" },
        { symbol: "D d", soundTh: "ดึ", example: "dog", exampleTh: "สุนัข (ด็อก)", tip: "แตะลิ้นหลังฟันบนแล้วออกเสียง ด" },
        { symbol: "F f", soundTh: "ฟึ (เป่าลม)", example: "fish", exampleTh: "ปลา (ฟิช)", tip: "ฟันบนแตะริมฝีปากล่างเบาๆ แล้วเป่าลม" },
        { symbol: "G g", soundTh: "กึ / จึ", example: "go", exampleTh: "ไป (โก)", tip: "ส่วนใหญ่เป็น ก; หน้า e/i/y มักเป็น จ (gym)" },
        { symbol: "H h", soundTh: "ฮึ", example: "hat", exampleTh: "หมวก (แฮท)", tip: "พ่นลมออกจากคอเบาๆ" },
        { symbol: "J j", soundTh: "จึ (ก้อง)", example: "jump", exampleTh: "กระโดด (จัมพ์)", tip: "เสียง จ แน่นๆ ไม่ใช่ ย" },
        { symbol: "K k", soundTh: "คึ", example: "key", exampleTh: "กุญแจ (คี)", tip: "พ่นลมเสียง ค ชัดเจน" },
        { symbol: "L l", soundTh: "ลึ", example: "lamp", exampleTh: "โคมไฟ (แลมป์)", tip: "ปลายลิ้นแตะหลังฟันบน (ไม่ม้วนลิ้น)" },
        { symbol: "M m", soundTh: "มึ", example: "map", exampleTh: "แผนที่ (แมพ)", tip: "ปิดริมฝีปากให้เสียงขึ้นจมูก" },
        { symbol: "N n", soundTh: "นึ", example: "net", exampleTh: "ตาข่าย (เน็ท)", tip: "ปลายลิ้นแตะปุ่มเหงือกหลังฟันบน" },
        { symbol: "P p", soundTh: "พึ (พ่นลม)", example: "pen", exampleTh: "ปากกา (เพ็น)", tip: "พ่นลมแรงกว่า ป ปลา ไทยเล็กน้อย" },
        { symbol: "Q q", soundTh: "ควึ", example: "queen", exampleTh: "ราชินี (ควีน)", tip: "มักมาคู่ u ออกเสียง 'คว'" },
        { symbol: "R r", soundTh: "รึ (ห่อลิ้น)", example: "red", exampleTh: "สีแดง (เรด)", tip: "ห่อปลายลิ้นลอยไว้ในปาก ไม่แตะเพดาน" },
        { symbol: "S s", soundTh: "ซึ (ลมเบา)", example: "sun", exampleTh: "พระอาทิตย์ (ซัน)", tip: "เป่าลมผ่านฟัน เส้นเสียงไม่สั่น" },
        { symbol: "T t", soundTh: "ทึ (พ่นลม)", example: "top", exampleTh: "ด้านบน (ท็อป)", tip: "พ่นลม ท แรงและคมชัด" },
        { symbol: "V v", soundTh: "วึ (สั่นปาก)", example: "van", exampleTh: "รถตู้ (แวน)", tip: "ฟันบนแตะริมฝีปากล่างแล้วสั่นคอ" },
        { symbol: "W w", soundTh: "วึ (ห่อปาก)", example: "water", exampleTh: "น้ำ (วอ-เทอร์)", tip: "ห่อปากกลมเหมือนจะเป่า แล้วเปิดเสียง ว" },
        { symbol: "X x", soundTh: "คส์", example: "box", exampleTh: "กล่อง (บ็อกซ์)", tip: "ท้ายคำออกเสียง ค + ซ ต่อกัน" },
        { symbol: "Y y", soundTh: "ยึ", example: "yes", exampleTh: "ใช่ (เยส)", tip: "ต้นคำเป็น ย; ท้ายคำมักเป็นเสียง อี/ไอ" },
        { symbol: "Z z", soundTh: "ซึ (สั่นคอ)", example: "zoo", exampleTh: "สวนสัตว์ (ซู)", tip: "ทำเสียงเหมือนผึ้งบินให้คอสั่น" }
      ],
      quizzes: [
        { target: "fan", choices: ["fan", "van", "pan"], answer: 0, hint: "เสียง F เป่าลมผ่านฟัน ไม่สั่นคอ" },
        { target: "van", choices: ["fan", "van", "man"], answer: 1, hint: "เสียง V ฟันบนแตะปากล่างและสั่นคอ" },
        { target: "red", choices: ["led", "red", "bed"], answer: 1, hint: "เสียง R ห่อลิ้นลอยในปาก" },
        { target: "led", choices: ["red", "wed", "led"], answer: 2, hint: "เสียง L ปลายลิ้นแตะหลังฟันบน" },
        { target: "zoo", choices: ["sue", "zoo", "do"], answer: 1, hint: "เสียง Z สั่นเส้นเสียงเหมือนผึ้ง" },
        { target: "pen", choices: ["ben", "ten", "pen"], answer: 2, hint: "เสียง P พ่นลมริมฝีปากแรงกว่า B" },
        { target: "jump", choices: ["bump", "jump", "dump"], answer: 1, hint: "เสียง J ออกเสียง จึ ชัดเจน" },
        { target: "key", choices: ["tea", "see", "key"], answer: 2, hint: "เสียง K ออกเสียง คึ จากหลังลิ้น" }
      ]
    },
    {
      id: "ph-cvc",
      badge: "บทที่ 2",
      title: "สระสั้น 5 ตัว & สูตรผสมคำ 3 ตัว (CVC)",
      subtitle: "ฝึกแยกเสียงทีละตัวแล้วลากมารวมเป็นคำจริง — อ่านเป็นภายใน 5 นาที!",
      tip: "คำอังกฤษ 3 ตัวแบบ พยัญชนะ + สระ + พยัญชนะ (CVC) สระจะออกเสียงสั้นเสมอ: a = แอะ, e = เอะ, i = อิ, o = เอาะ/ออ, u = อะ!",
      cards: [
        { symbol: "a = แอะ", blend: ["c", "a", "t"], soundTh: "แคท", example: "cat", exampleTh: "แมว", tip: "คึ + แอะ + ทึ → แคท" },
        { symbol: "a = แอะ", blend: ["m", "a", "p"], soundTh: "แมพ", example: "map", exampleTh: "แผนที่", tip: "มึ + แอะ + พึ → แมพ" },
        { symbol: "e = เอะ", blend: ["b", "e", "d"], soundTh: "เบด", example: "bed", exampleTh: "เตียง", tip: "บึ + เอะ + ดึ → เบด" },
        { symbol: "e = เอะ", blend: ["p", "e", "n"], soundTh: "เพ็น", example: "pen", exampleTh: "ปากกา", tip: "พึ + เอะ + นึ → เพ็น" },
        { symbol: "i = อิ", blend: ["s", "i", "t"], soundTh: "ซิท", example: "sit", exampleTh: "นั่ง", tip: "ซึ + อิ + ทึ → ซิท" },
        { symbol: "i = อิ", blend: ["b", "i", "g"], soundTh: "บิก", example: "big", exampleTh: "ใหญ่", tip: "บึ + อิ + กึ → บิก" },
        { symbol: "o = เอาะ", blend: ["h", "o", "t"], soundTh: "ฮอท", example: "hot", exampleTh: "ร้อน", tip: "ฮึ + เอาะ + ทึ → ฮอท" },
        { symbol: "o = เอาะ", blend: ["d", "o", "g"], soundTh: "ด็อก", example: "dog", exampleTh: "สุนัข", tip: "ดึ + เอาะ + กึ → ด็อก" },
        { symbol: "u = อะ", blend: ["c", "u", "p"], soundTh: "คัพ", example: "cup", exampleTh: "ถ้วย", tip: "คึ + อะ + พึ → คัพ" },
        { symbol: "u = อะ", blend: ["b", "u", "s"], soundTh: "บัส", example: "bus", exampleTh: "รถเมล์", tip: "บึ + อะ + ซึ → บัส" }
      ],
      quizzes: [
        { target: "cat", choices: ["cat", "cut", "cot"], answer: 0, hint: "สระ a เสียง 'แอะ' → แคท" },
        { target: "cut", choices: ["cat", "cut", "cot"], answer: 1, hint: "สระ u เสียง 'อะ' → คัท" },
        { target: "bed", choices: ["bad", "bid", "bed"], answer: 2, hint: "สระ e เสียง 'เอะ' → เบด" },
        { target: "sit", choices: ["set", "sat", "sit"], answer: 2, hint: "สระ i เสียง 'อิ' → ซิท" },
        { target: "hot", choices: ["hat", "hit", "hot"], answer: 2, hint: "สระ o เสียง 'เอาะ/ออ' → ฮอท" },
        { target: "cup", choices: ["cap", "cup", "cop"], answer: 1, hint: "สระ u เสียง 'อะ' → คัพ" },
        { target: "map", choices: ["map", "mop", "mat"], answer: 0, hint: "ลงท้ายเสียง p → แมพ" },
        { target: "dog", choices: ["dig", "dug", "dog"], answer: 2, hint: "สระ o เสียง 'ออ' → ด็อก" }
      ]
    },
    {
      id: "ph-magic-e",
      badge: "บทที่ 3",
      title: "กฎ Magic-E & สระคู่ยอดฮิต (อ่านคำยาวได้เอง!)",
      subtitle: "เห็นตัว e เงียบๆ ท้ายคำ หรือสระ 2 ตัวติดกัน ให้เปลี่ยนเป็นเสียงยาวทันที",
      tip: "Magic-E คือตัว e ท้ายคำที่ไม่ต้องออกเสียง แต่ไปบังคับให้สระตัวหน้าอ่าน 'ชื่อเต็ม' ของมัน (a=เอ, i=ไอ, o=โอ, u=ยู)!",
      cards: [
        { symbol: "a_e → เอ", blend: ["c", "a", "k", "e"], soundTh: "เค้ก", example: "cake", exampleTh: "ขนมเค้ก (cap→cape)", tip: "e ท้ายเงียบ เปลี่ยน a จาก แอะ เป็น เอ" },
        { symbol: "i_e → ไอ", blend: ["b", "i", "t", "e"], soundTh: "ไบท์", example: "bite", exampleTh: "กัด (bit→bite)", tip: "เติม e ท้ายคำ เสียงสั้น อิ กลายเป็น ไอ" },
        { symbol: "o_e → โอ", blend: ["h", "o", "p", "e"], soundTh: "โฮพ", example: "hope", exampleTh: "ความหวัง (hop→hope)", tip: "เติม e ท้ายคำ เปลี่ยน o เป็น โอ" },
        { symbol: "u_e → ยู", blend: ["c", "u", "t", "e"], soundTh: "คิ้วท์", example: "cute", exampleTh: "น่ารัก (cut→cute)", tip: "เติม e ท้ายคำ เปลี่ยน u เป็น ยู" },
        { symbol: "ee / ea → อี", soundTh: "อี (ยาว)", example: "see", exampleTh: "เห็น (sea/tea/read)", tip: "e คู่ หรือ ea มักออกเสียง อี ยาวๆ" },
        { symbol: "oo → อู/อุ", soundTh: "อู (food) / อุ (book)", example: "food", exampleTh: "อาหาร (moon/cool)", tip: "จดจำคู่ฮิต: food (อูยาว) vs book (อุสั้น)" },
        { symbol: "ai / ay → เอ", soundTh: "เอ", example: "rain", exampleTh: "ฝน (day/play/wait)", tip: "ai กลางคำ, ay ท้ายคำ อ่านว่า เอ" },
        { symbol: "oa → โอ", soundTh: "โอ", example: "boat", exampleTh: "เรือ (coat/road)", tip: "oa ติดกันอ่านเสียง โอ ยาวชัด" },
        { symbol: "ou / ow → เอา", soundTh: "เอา", example: "house", exampleTh: "บ้าน (now/down/out)", tip: "ou/ow มักออกเสียง เอา เหมือน cow" }
      ],
      quizzes: [
        { target: "bite", choices: ["bit", "bite", "bat"], answer: 1, hint: "มี Magic-E ท้ายคำ เสียง i เป็น 'ไอ'" },
        { target: "cape", choices: ["cap", "cup", "cape"], answer: 2, hint: "มี Magic-E ท้ายคำ เสียง a เป็น 'เอ'" },
        { target: "hope", choices: ["hop", "hope", "hip"], answer: 1, hint: "มี Magic-E ท้ายคำ เสียง o เป็น 'โอ'" },
        { target: "cute", choices: ["cut", "cat", "cute"], answer: 2, hint: "มี Magic-E ท้ายคำ เสียง u เป็น 'ยู'" },
        { target: "rain", choices: ["ran", "run", "rain"], answer: 2, hint: "สระคู่ ai ออกเสียง 'เอ'" },
        { target: "boat", choices: ["bat", "boat", "boot"], answer: 1, hint: "สระคู่ oa ออกเสียง 'โอ'" },
        { target: "food", choices: ["food", "foot", "fed"], answer: 0, hint: "oo ใน food ออกเสียง 'อู' ยาว" },
        { target: "house", choices: ["horse", "house", "hose"], answer: 1, hint: "ou ออกเสียง 'เอา' → เฮาส์" }
      ]
    },
    {
      id: "ph-digraphs",
      badge: "บทที่ 4",
      title: "พยัญชนะควบ & หางคำเจอบ่อย (Digraphs & Endings)",
      subtitle: "จำ 10 กลุ่มเสียงนี้ได้ จะอ่านป้ายร้านอาหาร เมนู และข่าวอังกฤษง่ายขึ้น 3 เท่า!",
      tip: "เห็น -ing (อิ้ง), -tion (ชั่น), sh (ช ลมยาว), th (แลบลิ้นแตะฟัน) ให้รวบอ่านเป็น 'เสียงเดียว' ห้ามแยกอ่านทีละตัวอักษร!",
      cards: [
        { symbol: "sh → ช (ลมยาว)", soundTh: "ชึ (ยาว)", example: "shop", exampleTh: "ร้านค้า (she/fish)", tip: "ห่อปากเป่าลมยาวๆ เหมือนจุ๊ปาก" },
        { symbol: "ch → ช (กักเสียง)", soundTh: "ชึ (สั้น)", example: "chair", exampleTh: "เก้าอี้ (chat/lunch)", tip: "กักลมหลังฟันแล้วปล่อยเสียงสั้นคม" },
        { symbol: "th (ลม) → ซ/ท", soundTh: "ธึ (ไม่สั่น)", example: "think", exampleTh: "คิด (thank/three)", tip: "ปลายลิ้นแตะขอบฟันบนแล้วเป่าลม" },
        { symbol: "th (สั่น) → ด/ซ", soundTh: "ธึ (สั่นคอ)", example: "this", exampleTh: "นี่ (that/the)", tip: "วางลิ้นเหมือนเดิมแต่สั่นเส้นเสียง" },
        { symbol: "ph → ฟ", soundTh: "ฟึ", example: "phone", exampleTh: "โทรศัพท์ (photo)", tip: "p+h ติดกันอ่านเป็นเสียง F เสมอ" },
        { symbol: "wh → ว/ฮ", soundTh: "วึ", example: "what", exampleTh: "อะไร (when/where)", tip: "ส่วนใหญ่อ่าน ว (ยกเว้น who = ฮู)" },
        { symbol: "ck → ค", soundTh: "คึ", example: "back", exampleTh: "กลับ/หลัง (clock)", tip: "จบเสียง ค สั้นๆ ชัดๆ" },
        { symbol: "-ng / -ing", soundTh: "งึ / อิ้ง", example: "going", exampleTh: "กำลังไป (song/long)", tip: "เสียงขึ้นจมูก นุ่มและต่อเนื่อง" },
        { symbol: "-tion", soundTh: "ชั่น", example: "station", exampleTh: "สถานี (action/option)", tip: "เห็น -tion ท้ายคำอ่านว่า 'ชั่น' เสมอ" },
        { symbol: "-ed (3 เสียง)", soundTh: "ท / ด / อิด", example: "wanted", exampleTh: "ต้องการแล้ว (walked/played)", tip: "หลัง t/d อ่าน 'อิด', หลังเสียงเบาอ่าน 'ท', อื่นๆ 'ด'" }
      ],
      quizzes: [
        { target: "shop", choices: ["chop", "shop", "top"], answer: 1, hint: "sh เป่าลมยาวๆ แบบจุ๊ปาก" },
        { target: "chair", choices: ["share", "care", "chair"], answer: 2, hint: "ch กักแล้วปล่อยเสียงสั้นคม" },
        { target: "think", choices: ["sink", "think", "wink"], answer: 1, hint: "th แตะปลายลิ้นที่ขอบฟันบนแล้วเป่าลม" },
        { target: "phone", choices: ["bone", "tone", "phone"], answer: 2, hint: "ph อ่านเป็นเสียง F (ฟ)" },
        { target: "station", choices: ["status", "station", "stay"], answer: 1, hint: "หางคำ -tion อ่านว่า 'ชั่น'" },
        { target: "back", choices: ["bag", "bat", "back"], answer: 2, hint: "ck ลงท้ายเสียง ค สั้นคม" },
        { target: "going", choices: ["gone", "go", "going"], answer: 2, hint: "หางคำ -ing อ่านว่า 'อิ้ง'" },
        { target: "wanted", choices: ["want", "wants", "wanted"], answer: 2, hint: "ลงท้ายด้วย t เติม -ed ออกเสียง 'อิด'" }
      ]
    }
  ];
})();
