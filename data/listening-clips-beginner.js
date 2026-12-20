(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});
  if (!DATA.LISTENING_CLIPS || !Array.isArray(DATA.LISTENING_CLIPS.en)) return;

  // v144 Phase 3.1: 10 True Beginner (A0-A1) Slow & Clear Listening Clips
  // Unshifted to the front so beginners always see easy clips first!
  var BEGINNER_CLIPS = [
    {
      id: "clip-en-a1-intro",
      level: "A0–A1",
      category: "มือใหม่เริ่มต้น",
      title: "แนะนำตัวและถามชื่อครั้งแรก",
      subtitle: "บทสนทนาสั้นช้าๆ สำหรับมือใหม่: ทักทาย บอกชื่อ และประเทศที่มา",
      durationLabel: "15 วินาที",
      color: "#0F766E",
      lines: [
        { speaker: "Anna", gender: "female", text: "Hi! My name is Anna. What is your name?", th: "สวัสดีค่ะ ฉันชื่อแอนนา คุณชื่ออะไรคะ?" },
        { speaker: "Nok", gender: "male", text: "Hello Anna! I am Nok. Nice to meet you.", th: "สวัสดีครับแอนนา ผมชื่อนก ยินดีที่ได้รู้จักครับ" },
        { speaker: "Anna", gender: "female", text: "Nice to meet you too! Where are you from?", th: "ยินดีที่ได้รู้จักเช่นกันค่ะ คุณมาจากประเทศอะไรคะ?" },
        { speaker: "Nok", gender: "male", text: "I am from Thailand. And you?", th: "ผมมาจากประเทศไทยครับ แล้วคุณล่ะครับ?" }
      ],
      vocab: [
        { word: "My name is", th: "ฉันชื่อ..." },
        { word: "Nice to meet you", th: "ยินดีที่ได้รู้จัก" },
        { word: "from", th: "มาจาก" }
      ],
      questions: [
        { q: "ผู้ชายชื่ออะไร?", options: ["Anna", "Nok", "Mark"], answer: 1, explainTh: "เขาพูดว่า 'I am Nok.'" },
        { q: "Nok มาจากประเทศอะไร?", options: ["Japan", "Thailand", "Korea"], answer: 1, explainTh: "เขาตอบว่า 'I am from Thailand.'" },
        { q: "ประโยคใดแปลว่า 'ยินดีที่ได้รู้จัก'?", options: ["Where are you from?", "My name is...", "Nice to meet you."], answer: 2, explainTh: "Nice to meet you ใช้พูดเมื่อเจอกันครั้งแรก" }
      ]
    },
    {
      id: "clip-en-a1-water",
      level: "A0–A1",
      category: "มือใหม่เริ่มต้น",
      title: "ซื้อน้ำดื่มและขนมในร้านสะดวกซื้อ",
      subtitle: "ฝึกฟังประโยคสั้นๆ เรื่องราคาและถุงใส่ของ",
      durationLabel: "16 วินาที",
      color: "#0F766E",
      lines: [
        { speaker: "Cashier", gender: "female", text: "Hi! Do you need a bag?", th: "สวัสดีค่ะ รับถุงใส่ของไหมคะ?" },
        { speaker: "Customer", gender: "male", text: "No, thank you. Just one bottle of water and bread.", th: "ไม่เป็นไรครับ ขอน้ำหนึ่งขวดกับขนมปังครับ" },
        { speaker: "Cashier", gender: "female", text: "Okay. That is forty baht, please.", th: "ได้ค่ะ ทั้งหมด 40 บาทค่ะ" },
        { speaker: "Customer", gender: "male", text: "Here you are. Thank you!", th: "นี่ครับเงิน ขอบคุณครับ!" }
      ],
      vocab: [
        { word: "bag", th: "ถุง" },
        { word: "bottle of water", th: "น้ำ 1 ขวด" },
        { word: "Here you are", th: "นี่ครับ/ค่ะ (ตอนยื่นให้)" }
      ],
      questions: [
        { q: "ลูกค้ารับถุงหรือไม่?", options: ["รับ 1 ใบ", "ไม่รับ", "ขอถุงใหญ่"], answer: 1, explainTh: "ลูกค้าตอบว่า 'No, thank you.'" },
        { q: "ราคารวมทั้งหมดกี่บาท?", options: ["20 บาท", "40 บาท", "50 บาท"], answer: 1, explainTh: "พนักงานบอกว่า 'That is forty baht.'" },
        { q: "ลูกค้าซื้ออะไรบ้าง?", options: ["น้ำกับขนมปัง", "นมกับไข่", "กาแฟกับเค้ก"], answer: 0, explainTh: "'one bottle of water and bread'" }
      ]
    },
    {
      id: "clip-en-a1-time",
      level: "A1",
      category: "มือใหม่เริ่มต้น",
      title: "ถามเวลาและเวลาร้านเปิด–ปิด",
      subtitle: "ฝึกฟังตัวเลขเวลา เช่น eight thirty, nine o'clock",
      durationLabel: "17 วินาที",
      color: "#0284C7",
      lines: [
        { speaker: "Tom", gender: "male", text: "Excuse me, what time is it now?", th: "ขอโทษครับ ตอนนี้กี่โมงแล้วครับ?" },
        { speaker: "Lisa", gender: "female", text: "It is eight thirty in the morning.", th: "ตอนนี้แปดโมงครึ่งตอนเช้าค่ะ" },
        { speaker: "Tom", gender: "male", text: "When does the bank open?", th: "ธนาคารเปิดกี่โมงครับ?" },
        { speaker: "Lisa", gender: "female", text: "It opens at nine o'clock. Only thirty minutes to wait.", th: "เปิดเก้าโมงตรงค่ะ รออีกแค่ 30 นาทีเอง" }
      ],
      vocab: [
        { word: "what time", th: "กี่โมง" },
        { word: "open", th: "เปิด" },
        { word: "wait", th: "รอ" }
      ],
      questions: [
        { q: "ตอนนี้กี่โมงแล้ว?", options: ["08:00 น.", "08:30 น.", "09:00 น."], answer: 1, explainTh: "'It is eight thirty in the morning.'" },
        { q: "ธนาคารเปิดกี่โมง?", options: ["08:30 น.", "09:00 น.", "10:00 น."], answer: 1, explainTh: "'It opens at nine o'clock.'" },
        { q: "ต้องรออีกกี่นาที?", options: ["15 นาที", "20 นาที", "30 นาที"], answer: 2, explainTh: "'Only thirty minutes to wait.'" }
      ]
    },
    {
      id: "clip-en-a1-price",
      level: "A1",
      category: "มือใหม่เริ่มต้น",
      title: "ถามราคาและจ่ายเงินสด/สแกนจ่าย",
      subtitle: "ฟังประโยคซื้อของที่ตลาดและห้างแบบง่ายที่สุด",
      durationLabel: "16 วินาที",
      color: "#D97706",
      lines: [
        { speaker: "Buyer", gender: "female", text: "Hi! How much is this T-shirt?", th: "สวัสดีค่ะ เสื้อยืดตัวนี้เท่าไรคะ?" },
        { speaker: "Seller", gender: "male", text: "It is two hundred baht.", th: "ตัวละ 200 บาทครับ" },
        { speaker: "Buyer", gender: "female", text: "Can I scan to pay?", th: "ฉันสแกนจ่ายได้ไหมคะ?" },
        { speaker: "Seller", gender: "male", text: "Yes, of course. The QR code is right here.", th: "ได้เลยครับ QR code อยู่ตรงนี้ครับ" }
      ],
      vocab: [
        { word: "How much", th: "ราคาเท่าไร" },
        { word: "two hundred", th: "สองร้อย" },
        { word: "pay", th: "จ่ายเงิน" }
      ],
      questions: [
        { q: "เสื้อยืดราคาเท่าไร?", options: ["100 บาท", "200 บาท", "300 บาท"], answer: 1, explainTh: "'two hundred baht' = 200 บาท" },
        { q: "ลูกค้าอยากจ่ายเงินวิธีไหน?", options: ["บัตรเครดิต", "เงินสด", "สแกน QR"], answer: 2, explainTh: "ลูกค้าถาม 'Can I scan to pay?'" },
        { q: "คนขายตอบตกลงว่าอย่างไร?", options: ["No, sorry.", "Yes, of course.", "Wait please."], answer: 1, explainTh: "Yes, of course. แปลว่าได้แน่นอนครับ" }
      ]
    },
    {
      id: "clip-en-a1-wifi",
      level: "A1",
      category: "มือใหม่เริ่มต้น",
      title: "ขอรหัส Wi-Fi และที่ชาร์จในคาเฟ่",
      subtitle: "ประโยคที่คนไปนั่งคาเฟ่ใช้จริงทุกวัน",
      durationLabel: "17 วินาที",
      color: "#0F766E",
      lines: [
        { speaker: "Guest", gender: "male", text: "Excuse me, do you have free Wi-Fi here?", th: "ขอโทษครับ ที่นี่มี Wi-Fi ฟรีไหมครับ?" },
        { speaker: "Staff", gender: "female", text: "Yes! The password is on your receipt.", th: "มีค่ะ รหัสผ่านอยู่บนใบเสร็จนะคะ" },
        { speaker: "Guest", gender: "male", text: "Oh, I see it. Can I charge my phone near the window?", th: "อ๋อ เห็นแล้วครับ ขอชาร์จมือถือแถวหน้าต่างได้ไหมครับ?" },
        { speaker: "Staff", gender: "female", text: "Sure! There is a plug under that table.", th: "ได้เลยค่ะ มีปลั๊กอยู่ใต้โต๊ะนั้นค่ะ" }
      ],
      vocab: [
        { word: "password", th: "รหัสผ่าน" },
        { word: "receipt", th: "ใบเสร็จ" },
        { word: "charge", th: "ชาร์จไฟ" }
      ],
      questions: [
        { q: "รหัส Wi-Fi อยู่ที่ไหน?", options: ["บนใบเสร็จ", "หน้าประตู", "บนแก้วน้ำ"], answer: 0, explainTh: "'on your receipt' = บนใบเสร็จ" },
        { q: "ลูกค้าขอทำอะไรต่อ?", options: ["ขอน้ำเพิ่ม", "ขอชาร์จมือถือ", "ขอเปิดแอร์"], answer: 1, explainTh: "'Can I charge my phone?'" },
        { q: "ปลั๊กไฟอยู่ตรงไหน?", options: ["บนโต๊ะ", "ใต้โต๊ะแถวหน้าต่าง", "หลังร้าน"], answer: 1, explainTh: "'under that table' = ใต้โต๊ะนั้น" }
      ]
    },
    {
      id: "clip-en-a1-bts",
      level: "A1",
      category: "มือใหม่เริ่มต้น",
      title: "ซื้อตั๋วและถามทางไปรถไฟฟ้า BTS",
      subtitle: "ฝึกฟังคำบอกทิศทางง่ายๆ: go straight, turn left",
      durationLabel: "18 วินาที",
      color: "#0284C7",
      lines: [
        { speaker: "Tourist", gender: "female", text: "Excuse me, where is the BTS station?", th: "ขอโทษค่ะ สถานี BTS อยู่ทางไหนคะ?" },
        { speaker: "Local", gender: "male", text: "Go straight for two minutes, then turn left.", th: "เดินตรงไป 2 นาที แล้วเลี้ยวซ้ายครับ" },
        { speaker: "Tourist", gender: "female", text: "Is it near the big mall?", th: "อยู่ใกล้ห้างใหญ่ใช่ไหมคะ?" },
        { speaker: "Local", gender: "male", text: "Yes, it is right next to the mall.", th: "ใช่ครับ อยู่ติดกับห้างเลย" }
      ],
      vocab: [
        { word: "go straight", th: "เดินตรงไป" },
        { word: "turn left", th: "เลี้ยวซ้าย" },
        { word: "next to", th: "อยู่ติดกับ" }
      ],
      questions: [
        { q: "ต้องเดินตรงไปกี่นาที?", options: ["2 นาที", "5 นาที", "10 นาที"], answer: 0, explainTh: "'Go straight for two minutes.'" },
        { q: "เดินตรงไปแล้วต้องเลี้ยวทางไหน?", options: ["เลี้ยวขวา", "เลี้ยวซ้าย", "เดินกลับ"], answer: 1, explainTh: "'then turn left' = แล้วเลี้ยวซ้าย" },
        { q: "สถานี BTS อยู่ติดกับอะไร?", options: ["โรงพยาบาล", "ห้างใหญ่", "สวนสาธารณะ"], answer: 1, explainTh: "'right next to the mall'" }
      ]
    },
    {
      id: "clip-en-a1-weather",
      level: "A1",
      category: "มือใหม่เริ่มต้น",
      title: "คุยเรื่องอากาศและพกร่ม",
      subtitle: "บทสนทนาเปิดเรื่องสุดฮิตกับเพื่อนและคนรู้จัก",
      durationLabel: "16 วินาที",
      color: "#0F766E",
      lines: [
        { speaker: "May", gender: "female", text: "Wow, it is very hot today!", th: "ว้าว วันนี้อากาศร้อนมากเลย!" },
        { speaker: "Ben", gender: "male", text: "Yes, but it might rain this evening.", th: "ใช่ครับ แต่ตอนเย็นนี้ฝนอาจจะตกนะ" },
        { speaker: "May", gender: "female", text: "Good to know. I will bring my umbrella.", th: "ดีเลยที่รู้ ฉันจะพกร่มไปด้วย" },
        { speaker: "Ben", gender: "male", text: "Me too! Let's stay dry.", th: "ผมก็เหมือนกันครับ จะได้ไม่เปียก" }
      ],
      vocab: [
        { word: "hot", th: "ร้อน" },
        { word: "rain", th: "ฝนตก" },
        { word: "umbrella", th: "ร่ม" }
      ],
      questions: [
        { q: "อากาศวันนี้เป็นอย่างไร?", options: ["หนาวมาก", "ร้อนมาก", "หิมะตก"], answer: 1, explainTh: "'it is very hot today!'" },
        { q: "ฝนอาจจะตกเมื่อไร?", options: ["ตอนเช้า", "ตอนเที่ยง", "ตอนเย็น"], answer: 2, explainTh: "'this evening' = ตอนเย็นนี้" },
        { q: "May จะพกอะไรไปด้วย?", options: ["ร่ม", "หมวก", "แจ็คเก็ต"], answer: 0, explainTh: "'I will bring my umbrella.'" }
      ]
    },
    {
      id: "clip-en-a1-meetup",
      level: "A1",
      category: "มือใหม่เริ่มต้น",
      title: "นัดเวลาและสถานที่เจอเพื่อน",
      subtitle: "ฝึกฟังการชวนกินข้าวและยืนยันเวลานัด",
      durationLabel: "17 วินาที",
      color: "#7C3AED",
      lines: [
        { speaker: "Jay", gender: "male", text: "Are you free for dinner tonight?", th: "คืนนี้คุณว่างกินข้าวเย็นด้วยกันไหม?" },
        { speaker: "Pim", gender: "female", text: "Yes, I am free! What time?", th: "ว่างค่ะ กี่โมงดีคะ?" },
        { speaker: "Jay", gender: "male", text: "Let's meet at seven at the Thai restaurant.", th: "เจอกันหนึ่งทุ่มที่ร้านอาหารไทยนะ" },
        { speaker: "Pim", gender: "female", text: "Great! See you there.", th: "เยี่ยมเลย แล้วเจอกันที่นั่นนะคะ" }
      ],
      vocab: [
        { word: "free", th: "ว่าง" },
        { word: "dinner", th: "อาหารเย็น" },
        { word: "See you there", th: "แล้วเจอกันที่นั่น" }
      ],
      questions: [
        { q: "Jay ชวน Pim ไปทำอะไร?", options: ["ดูหนัง", "กินข้าวเย็น", "ไปวิ่ง"], answer: 1, explainTh: "'free for dinner tonight?'" },
        { q: "นัดเจอกันกี่โมง?", options: ["6 โมงเย็น", "1 ทุ่ม", "2 ทุ่ม"], answer: 1, explainTh: "'at seven' = 19:00 น. (หนึ่งทุ่ม)" },
        { q: "นัดเจอกันที่ร้านแบบไหน?", options: ["ร้านอาหารไทย", "ร้านกาแฟ", "ร้านเบเกอรี่"], answer: 0, explainTh: "'at the Thai restaurant'" }
      ]
    },
    {
      id: "clip-en-a1-delivery",
      level: "A1",
      category: "มือใหม่เริ่มต้น",
      title: "รับสายพนักงานส่งอาหาร/พัสดุ",
      subtitle: "ฟังประโยคโทรศัพท์สั้นๆ ที่ใช้ได้จริงทันที",
      durationLabel: "16 วินาที",
      color: "#D97706",
      lines: [
        { speaker: "Rider", gender: "male", text: "Hello! I am at the lobby with your food.", th: "สวัสดีครับ ผมอยู่ที่ล็อบบี้พร้อมอาหารแล้วครับ" },
        { speaker: "Customer", gender: "female", text: "Oh great! Please leave it on the table.", th: "โอ้ เยี่ยมเลยค่ะ วางไว้บนโต๊ะได้เลยค่ะ" },
        { speaker: "Rider", gender: "male", text: "Okay, I sent you a photo. Have a nice meal!", th: "ได้ครับ ผมส่งรูปให้แล้วนะครับ ทานให้อร่อยครับ!" },
        { speaker: "Customer", gender: "female", text: "Thank you so much!", th: "ขอบคุณมากๆ เลยค่ะ!" }
      ],
      vocab: [
        { word: "lobby", th: "ล็อบบี้/โถงล่าง" },
        { word: "leave it", th: "วางทิ้งไว้" },
        { word: "photo", th: "รูปถ่าย" }
      ],
      questions: [
        { q: "คนส่งของอยู่ที่ไหนตอนนี้?", options: ["หน้าบ้าน", "ล็อบบี้", "ร้านอาหาร"], answer: 1, explainTh: "'I am at the lobby'" },
        { q: "ลูกค้าบอกให้วางอาหารตรงไหน?", options: ["หน้าห้อง", "บนโต๊ะ", "ในตู้"], answer: 1, explainTh: "'Please leave it on the table.'" },
        { q: "คนส่งของส่งอะไรให้ลูกค้า?", options: ["ใบเสร็จ", "รูปถ่าย", "คูปอง"], answer: 1, explainTh: "'I sent you a photo.'" }
      ]
    },
    {
      id: "clip-en-a1-sick",
      level: "A1",
      category: "มือใหม่เริ่มต้น",
      title: "บอกอาการปวดหัวและซื้อยาเบื้องต้น",
      subtitle: "ประโยคสั้นสำคัญเวลาไม่สบายแล้วต้องคุยกับเภสัชกร",
      durationLabel: "17 วินาที",
      color: "#DC2626",
      lines: [
        { speaker: "Pharmacist", gender: "female", text: "Hello, how can I help you today?", th: "สวัสดีค่ะ มีอะไรให้ช่วยคะวันนี้?" },
        { speaker: "Patient", gender: "male", text: "Hi, I have a headache and a fever.", th: "สวัสดีครับ ผมปวดหัวและมีไข้ครับ" },
        { speaker: "Pharmacist", gender: "female", text: "Take this medicine after dinner and rest well.", th: "ทานยานี้หลังอาหารเย็นแล้วพักผ่อนเยอะๆ นะคะ" },
        { speaker: "Patient", gender: "male", text: "Thank you. How much is it?", th: "ขอบคุณครับ ราคาเท่าไรครับ?" }
      ],
      vocab: [
        { word: "headache", th: "ปวดหัว" },
        { word: "fever", th: "มีไข้" },
        { word: "medicine", th: "ยา" }
      ],
      questions: [
        { q: "ผู้ป่วยมีอาการอะไร?", options: ["ปวดท้อง", "ปวดหัวและมีไข้", "เจ็บขา"], answer: 1, explainTh: "'a headache and a fever'" },
        { q: "ต้องทานยาเมื่อไร?", options: ["ก่อนอาหารเช้า", "หลังอาหารเย็น", "ก่อนนอน"], answer: 1, explainTh: "'after dinner' = หลังอาหารเย็น" },
        { q: "เภสัชกรแนะนำให้ทำอะไรเพิ่ม?", options: ["ไปวิ่ง", "พักผ่อนให้ดี", "ดื่มกาแฟ"], answer: 1, explainTh: "'rest well' = พักผ่อนเยอะๆ" }
      ]
    }
  ];

  DATA.LISTENING_CLIPS.en = BEGINNER_CLIPS.concat(DATA.LISTENING_CLIPS.en);
})();
