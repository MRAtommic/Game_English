(function () {
  window.LINGO_DATA = window.LINGO_DATA || {};

  window.LINGO_DATA.PRONUNCIATION = {
    minimalPairs: [
      {
        id: "pair-rl",
        title: "คู่เสียง R กับ L (ออกเสียงชัด ไม่ปนกัน)",
        tipTh: "ตัว R = ม้วนปลายลิ้นขึ้นด้านบนโดยไม่แตะเพดานปาก | ตัว L = เอาปลายลิ้นแตะปุ่มเหงือกหลังฟันบนแล้วปล่อยลม",
        pairs: [
          { left: { word: "Rice", phoneticTh: "ไรซ์", meaningTh: "ข้าว" }, right: { word: "Lice", phoneticTh: "ไลซ์", meaningTh: "เหา" } },
          { left: { word: "Right", phoneticTh: "ไรท์", meaningTh: "ขวา / ถูกต้อง" }, right: { word: "Light", phoneticTh: "ไลท์", meaningTh: "ไฟ / เบา" } },
          { left: { word: "Read", phoneticTh: "รีด", meaningTh: "อ่าน" }, right: { word: "Lead", phoneticTh: "ลีด", meaningTh: "นำทาง" } },
          { left: { word: "Pray", phoneticTh: "เพรย์", meaningTh: "อธิษฐาน" }, right: { word: "Play", phoneticTh: "เพลย์", meaningTh: "เล่น" } },
          { left: { word: "Road", phoneticTh: "โรด", meaningTh: "ถนน" }, right: { word: "Load", phoneticTh: "โหลด", meaningTh: "บรรทุก / โหลด" } }
        ]
      },
      {
        id: "pair-vw",
        title: "คู่เสียง V กับ W (คนไทยชอบอ่าน ว แหวน เหมือนกัน)",
        tipTh: "ตัว V = ฟันบนแตะริมฝีปากล่างเบาๆ แล้วสั่นเสียง (คล้าย ฟ+ว) | ตัว W = ห่อริมฝีปากกลมคล้ายจะเป่าลมแล้วปล่อยเสียง ว",
        pairs: [
          { left: { word: "Very", phoneticTh: "เว-รี่ (ฟันแตะปาก)", meaningTh: "มาก" }, right: { word: "Wary", phoneticTh: "แว-รี่ (ห่อปาก)", meaningTh: "ระมัดระวัง" } },
          { left: { word: "Vine", phoneticTh: "ไวน์ (ฟันแตะปาก)", meaningTh: "เถาองุ่น" }, right: { word: "Wine", phoneticTh: "ไวน์ (ห่อปาก)", meaningTh: "ไวน์" } },
          { left: { word: "Vest", phoneticTh: "เวสท์", meaningTh: "เสื้อกั๊ก" }, right: { word: "West", phoneticTh: "เวสท์", meaningTh: "ทิศตะวันตก" } },
          { left: { word: "Vet", phoneticTh: "เว็ท", meaningTh: "สัตวแพทย์" }, right: { word: "Wet", phoneticTh: "เว็ท", meaningTh: "เปียก" } }
        ]
      },
      {
        id: "pair-th",
        title: "เสียง TH (อย่าอ่านเป็น ซ หรือ ท/ด ตรงๆ)",
        tipTh: "แลบปลายลิ้นออกมาแตะขอบฟันบนเบาๆ แล้วเป่าลมผ่านร่องฟัน (Think = ลมเบา, They = สั่นเส้นเสียงด้วย)",
        pairs: [
          { left: { word: "Think", phoneticTh: "ติ๊งค์ (แลบลิ้น)", meaningTh: "คิด" }, right: { word: "Sink", phoneticTh: "ซิ้งค์", meaningTh: "จม / อ่างล้างจาน" } },
          { left: { word: "Thank", phoneticTh: "แต๊งค์ (แลบลิ้น)", meaningTh: "ขอบคุณ" }, right: { word: "Tank", phoneticTh: "แท้งค์", meaningTh: "ถัง / รถถัง" } },
          { left: { word: "Three", phoneticTh: "ทรี (แลบลิ้น)", meaningTh: "เลข 3" }, right: { word: "Tree", phoneticTh: "ทรี", meaningTh: "ต้นไม้" } },
          { left: { word: "They", phoneticTh: "เดย์ (แลบลิ้น)", meaningTh: "พวกเขา" }, right: { word: "Day", phoneticTh: "เดย์", meaningTh: "วัน" } }
        ]
      },
      {
        id: "pair-shch",
        title: "คู่เสียง SH กับ CH (พ่นลมยาว vs กักแล้วปล่อย)",
        tipTh: "SH = พ่นลมยาวๆ นุ่มๆ เหมือนเสียง 'ชู่~' | CH = กักลมที่เพดานปากแล้วดันออกสั้นๆ หนักๆ 'ชึ!'",
        pairs: [
          { left: { word: "Ship", phoneticTh: "ชิพ (ลมยาว)", meaningTh: "เรือใหญ่" }, right: { word: "Chip", phoneticTh: "ชิพ (สั้นหนัก)", meaningTh: "มันฝรั่งแผ่น / ชิป" } },
          { left: { word: "Sheep", phoneticTh: "ชีพ (ลมยาว)", meaningTh: "แกะ" }, right: { word: "Cheap", phoneticTh: "ชีพ (สั้นหนัก)", meaningTh: "ราคาถูก" } },
          { left: { word: "Wash", phoneticTh: "วอช (ลมยาว)", meaningTh: "ล้าง / ซัก" }, right: { word: "Watch", phoneticTh: "วอทช์ (สั้นหนัก)", meaningTh: "นาฬิกา / ดู" } },
          { left: { word: "Share", phoneticTh: "แชร์ (ลมยาว)", meaningTh: "แบ่งปัน" }, right: { word: "Chair", phoneticTh: "แชร์ (สั้นหนัก)", meaningTh: "เก้าอี้" } }
        ]
      },
      {
        id: "pair-endings",
        title: "เสียงท้ายคำ -s / -t / -d (จุดตายที่คนไทยชอบตัดทิ้ง)",
        tipTh: "ภาษาอังกฤษต้องออกเสียงพยัญชนะท้ายเบาๆ เสมอ ไม่อย่างนั้นความหมายเปลี่ยนทันที!",
        pairs: [
          { left: { word: "Like", phoneticTh: "ไลค์", meaningTh: "ชอบ (ปัจจุบัน)" }, right: { word: "Liked", phoneticTh: "ไลคท์", meaningTh: "เคยชอบ (อดีต)" } },
          { left: { word: "Work", phoneticTh: "เวิร์ค", meaningTh: "ทำงาน" }, right: { word: "Worked", phoneticTh: "เวิร์คท์", meaningTh: "ทำงานแล้ว" } },
          { left: { word: "Bus", phoneticTh: "บัส (มี ซ)", meaningTh: "รถเมล์" }, right: { word: "But", phoneticTh: "บัท (มี ท)", meaningTh: "แต่" } },
          { left: { word: "Cat", phoneticTh: "แคท (มี ท)", meaningTh: "แมว" }, right: { word: "Cap", phoneticTh: "แคพ (มี พ)", meaningTh: "หมวกแก๊ป" } }
        ]
      }
    ],

    shadowingSentences: [
      { id: "sh-1", level: "ง่าย", en: "Excuse me, where is the restroom?", th: "ขอโทษครับ ห้องน้ำอยู่ทางไหนครับ?" },
      { id: "sh-2", level: "ง่าย", en: "Could I have an iced coffee, please?", th: "ขอกาแฟเย็นหนึ่งแก้วครับ" },
      { id: "sh-3", level: "ง่าย", en: "Thank you so much for your help.", th: "ขอบคุณมากๆ สำหรับความช่วยเหลือครับ" },
      { id: "sh-4", level: "กลาง", en: "How much does this cost?", th: "อันนี้ราคาเท่าไหร่ครับ?" },
      { id: "sh-5", level: "กลาง", en: "Could you speak a little slower, please?", th: "รบกวนพูดช้าลงอีกนิดได้ไหมครับ?" },
      { id: "sh-6", level: "กลาง", en: "I really like Thai food.", th: "ฉันชอบอาหารไทยมากๆ เลย" },
      { id: "sh-7", level: "กลาง", en: "Let me check the schedule for you.", th: "เดี๋ยวฉันเช็กตารางเวลาให้นะครับ" },
      { id: "sh-8", level: "สูง", en: "I would like to check in for my flight.", th: "ฉันต้องการเช็กอินเที่ยวบินครับ" },
      { id: "sh-9", level: "สูง", en: "We should discuss the project tomorrow morning.", th: "พวกเราควรคุยเรื่องโปรเจกต์พรุ่งนี้เช้า" },
      { id: "sh-10", level: "สูง", en: "Think carefully before you make a decision.", th: "คิดให้รอบคอบก่อนตัดสินใจนะ" }
    ]
  };
})();
