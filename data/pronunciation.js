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
      },
      {
        id: "pair-pf",
        title: "คู่เสียง P กับ F (ระเบิดลมริมฝีปาก vs ฟันแตะปาก)",
        tipTh: "ตัว P = เม้มริมฝีปากสองข้างแล้วระเบิดลมพ่นออก | ตัว F = ฟันบนแตะริมฝีปากล่างแล้วเป่าลมยาวๆ ไม่สั่นคอ",
        pairs: [
          { left: { word: "Pan", phoneticTh: "แพน", meaningTh: "กระทะ" }, right: { word: "Fan", phoneticTh: "แฟน", meaningTh: "พัดลม / แฟนคลับ" } },
          { left: { word: "Coffee", phoneticTh: "คอฟ-ฟี่", meaningTh: "กาแฟ" }, right: { word: "Copy", phoneticTh: "คอพ-พี่", meaningTh: "ถ่ายเอกสาร / ก๊อปปี้" } },
          { left: { word: "Pork", phoneticTh: "พอร์ค", meaningTh: "เนื้อหมู" }, right: { word: "Fork", phoneticTh: "ฟอร์ค", meaningTh: "ส้อม" } },
          { left: { word: "Pin", phoneticTh: "พิน", meaningTh: "เข็มหมุด / รหัส PIN" }, right: { word: "Fin", phoneticTh: "ฟิน", meaningTh: "ครีบปลา" } }
        ]
      },
      {
        id: "pair-sz",
        title: "คู่เสียง S กับ Z (เสียงลมเบา vs สั่นเส้นเสียงเหมือนผึ้ง)",
        tipTh: "ตัว S = เป่าลมซู่เบาๆ ไม่สั่นลำคอ | ตัว Z = วางลิ้นเหมือน S แต่สั่นลำคอเหมือนเสียงผึ้งบิน 'ซซซ~'",
        pairs: [
          { left: { word: "Sip", phoneticTh: "ซิพ (ลมเบา)", meaningTh: "จิบน้ำ" }, right: { word: "Zip", phoneticTh: "ซิพ (สั่นคอ)", meaningTh: "รูดซิป" } },
          { left: { word: "Price", phoneticTh: "ไพรซ์ (ลง ซ)", meaningTh: "ราคา" }, right: { word: "Prize", phoneticTh: "ไพรซ์ (สั่นคอ)", meaningTh: "รางวัล" } },
          { left: { word: "Sue", phoneticTh: "ซู (ลมเบา)", meaningTh: "ฟ้องร้อง" }, right: { word: "Zoo", phoneticTh: "ซู (สั่นคอ)", meaningTh: "สวนสัตว์" } },
          { left: { word: "Bus", phoneticTh: "บัส (ลมเบา)", meaningTh: "รถเมล์" }, right: { word: "Buzz", phoneticTh: "บัซ (สั่นคอ)", meaningTh: "เสียงหึ่งๆ" } }
        ]
      },
      {
        id: "pair-vowels",
        title: "สระสั้น vs สระยาว (พูดสั้นไปฝรั่งเข้าใจผิดทันที!)",
        tipTh: "สระสั้นพูดกระชับสั้นแล้วหยุด | สระยาวลากเสียงชัดและยิ้มปากกว้างกว่า (ระวัง Beach กับคำหยาบ!)",
        pairs: [
          { left: { word: "Live", phoneticTh: "ลิฟ (สั้น)", meaningTh: "อาศัยอยู่" }, right: { word: "Leave", phoneticTh: "ลีฟ (ยาว)", meaningTh: "ออกจาก / ลางาน" } },
          { left: { word: "Sit", phoneticTh: "ซิท (สั้น)", meaningTh: "นั่ง" }, right: { word: "Seat", phoneticTh: "ซีท (ยาว)", meaningTh: "ที่นั่ง" } },
          { left: { word: "Full", phoneticTh: "ฟุล (สั้น)", meaningTh: "เต็ม / อิ่ม" }, right: { word: "Fool", phoneticTh: "ฟูล (ยาว)", meaningTh: "คนโง่ / หลอก" } },
          { left: { word: "Slip", phoneticTh: "สลิพ (สั้น)", meaningTh: "ลื่นหกล้ม" }, right: { word: "Sleep", phoneticTh: "สลีพ (ยาว)", meaningTh: "นอนหลับ" } },
          { left: { word: "Reach", phoneticTh: "รีช (ยาว)", meaningTh: "เอื้อมถึง / ไปถึง" }, right: { word: "Rich", phoneticTh: "ริช (สั้น)", meaningTh: "ร่ำรวย" } }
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
      { id: "sh-10", level: "สูง", en: "Think carefully before you make a decision.", th: "คิดให้รอบคอบก่อนตัดสินใจนะ" },
      { id: "sh-11", level: "ง่าย", en: "What is the Wi-Fi password here?", th: "รหัส Wi-Fi ที่นี่คืออะไรครับ?" },
      { id: "sh-12", level: "ง่าย", en: "Take your time, there is no rush.", th: "ตามสบายเลย ไม่ต้องรีบครับ" },
      { id: "sh-13", level: "กลาง", en: "Sorry, I did not quite catch that.", th: "ขอโทษนะ เมื่อกี้ฉันฟังไม่ค่อยทัน" },
      { id: "sh-14", level: "กลาง", en: "Can I pay by credit card or QR code?", th: "จ่ายด้วยบัตรเครดิตหรือสแกน QR ได้ไหมครับ?" },
      { id: "sh-15", level: "กลาง", en: "Could you recommend something popular on the menu?", th: "ช่วยแนะนำเมนูยอดนิยมของร้านหน่อยได้ไหมครับ?" },
      { id: "sh-16", level: "สูง", en: "I will keep you posted as soon as I hear back.", th: "เดี๋ยวฉันรีบอัปเดตให้ทันทีที่ได้รับข่าวกลับนะ" },
      { id: "sh-17", level: "สูง", en: "Thank you for waiting, I really appreciate your patience.", th: "ขอบคุณที่รอครับ ซาบซึ้งในความใจเย็นของคุณจริงๆ" },
      { id: "sh-18", level: "สูง", en: "Let us schedule a quick catch-up call next Tuesday.", th: "เรานัดโทรอัปเดตงานสั้นๆ วันอังคารหน้ากันเถอะ" }
    ]
  };
})();
