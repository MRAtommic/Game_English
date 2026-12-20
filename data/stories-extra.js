(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});
  if (!Array.isArray(DATA.stories)) return;

  // v144 Phase 4.3: Expand the 4 short beginner stories from 2 scenes -> 4 scenes & 4 quiz questions each
  var EXTRAS = {
    "story-first-steps": {
      scenes: [
        {
          id: "s0-cafe-3",
          storyText: "The barista asks if you want ice in your water.",
          storyTh: "พนักงานถามว่าคุณอยากใส่น้ำแข็งในน้ำเปล่าไหม",
          npcName: "Barista",
          npcLine: "With ice or no ice?",
          npcLineTh: "ใส่น้ำแข็งหรือไม่ใส่ครับ?",
          task: "ตอบว่าไม่ใส่น้ำแข็งอย่างสุภาพ",
          choices: [
            { text: "No ice, please.", textTh: "ไม่ใส่น้ำแข็งครับ", isCorrect: true, feedbackTh: "เก่งมาก! สั้น ง่าย และฝรั่งใช้จริงทุกวัน" },
            { text: "Yes, airport.", textTh: "ใช่ สนามบินครับ", isCorrect: false, feedbackTh: "airport แปลว่าสนามบิน ลองตอบ No ice, please. นะ" },
            { text: "My bag is blue.", textTh: "กระเป๋าฉันสีฟ้า", isCorrect: false, feedbackTh: "ตอบเรื่องน้ำแข็งดีกว่าครับ ใช้ No ice, please." }
          ],
          vocab: [
            { word: "Ice", meaningTh: "น้ำแข็ง", phoneticTh: "ไอซ์" },
            { word: "No ice", meaningTh: "ไม่ใส่น้ำแข็ง", phoneticTh: "โน ไอซ์" }
          ]
        },
        {
          id: "s0-cafe-4",
          storyText: "You are leaving the cafe with your bottle of water.",
          storyTh: "คุณกำลังจะเดินออกจากร้านกาแฟพร้อมน้ำดื่ม",
          npcName: "Barista",
          npcLine: "Have a nice day!",
          npcLineTh: "ขอให้มีวันที่ดีนะครับ!",
          task: "ตอบกลับคำอวยพรของพนักงาน",
          choices: [
            { text: "Thank you! You too.", textTh: "ขอบคุณครับ เช่นกันนะครับ!", isCorrect: true, feedbackTh: "สมบูรณ์แบบ! ตอบกลับ Have a nice day ด้วย You too! เสมอ" },
            { text: "No menu.", textTh: "ไม่มีเมนู", isCorrect: false, feedbackTh: "กำลังจะลาแล้วครับ ตอบ You too! จะน่ารักที่สุด" },
            { text: "Where is bed?", textTh: "เตียงอยู่ไหน?", isCorrect: false, feedbackTh: "ไม่เกี่ยวกันครับ ลองตอบ Thank you! You too." }
          ],
          vocab: [
            { word: "Have a nice day", meaningTh: "ขอให้มีวันที่ดี", phoneticTh: "แฮฟ อะ ไนซ์ เดย์" },
            { word: "You too", meaningTh: "เช่นกันนะ", phoneticTh: "ยู ทู" }
          ]
        }
      ],
      quiz: [
        { q: "ถ้าไม่ต้องการใส่น้ำแข็ง พูดสั้นๆ ว่าอะไร?", options: ["No ice, please.", "Hot ice, please.", "Two bags, please."], answer: 0 },
        { q: "มีคนอวยพรว่า 'Have a nice day!' ควรตอบกลับว่าอะไร?", options: ["Thank you! You too.", "I am hungry.", "Sorry, goodbye."], answer: 0 }
      ]
    },
    "story-cafe": {
      scenes: [
        {
          id: "s-cafe-3",
          storyText: "The barista asks about your seating preference.",
          storyTh: "พนักงานถามว่าคุณจะทานที่ร้านหรือซื้อกลับบ้าน",
          npcName: "Barista",
          npcLine: "For here or to go?",
          npcLineTh: "ทานที่ร้านหรือกลับบ้านครับ?",
          task: "ตอบว่าซื้อกลับบ้าน",
          choices: [
            { text: "To go, please.", textTh: "ซื้อกลับบ้านครับ", isCorrect: true, feedbackTh: "ถูกต้องครับ! To go แปลว่าสั่งกลับบ้าน" },
            { text: "I go sleep.", textTh: "ฉันไปนอน", isCorrect: false, feedbackTh: "อันนี้แปลว่าไปนอนครับ ถ้าซื้อกลับบ้านพูด To go, please." },
            { text: "No table menu.", textTh: "ไม่มีเมนูโต๊ะ", isCorrect: false, feedbackTh: "ตอบสั้นๆ ว่า To go, please. ก็เข้าใจทันทีครับ" }
          ],
          vocab: [
            { word: "For here", meaningTh: "ทานที่ร้าน", phoneticTh: "ฟอร์ เฮียร์" },
            { word: "To go", meaningTh: "กลับบ้าน", phoneticTh: "ทู โก" }
          ]
        },
        {
          id: "s-cafe-4",
          storyText: "You want to use your laptop in the cafe.",
          storyTh: "คุณอยากนั่งทำงานต่อและขอรหัส Wi-Fi",
          npcName: "Barista",
          npcLine: "Anything else I can help you with?",
          npcLineTh: "มีอะไรให้ช่วยเพิ่มไหมครับ?",
          task: "ถามรหัสผ่าน Wi-Fi อย่างสุภาพ",
          choices: [
            { text: "Could I have the Wi-Fi password, please?", textTh: "ขอรหัส Wi-Fi หน่อยได้ไหมครับ?", isCorrect: true, feedbackTh: "ยอดเยี่ยม! ใช้ Could I have... สุภาพมากครับ" },
            { text: "Open the Wi-Fi!", textTh: "เปิดไวไฟเดี๋ยวนี้!", isCorrect: false, feedbackTh: "ฟังดูห้วนไปครับ ใช้ Could I have... จะสุภาพกว่า" },
            { text: "Check bill water.", textTh: "เช็กบิลน้ำ", isCorrect: false, feedbackTh: "ถ้าขอรหัสไวไฟใช้ Wi-Fi password นะครับ" }
          ],
          vocab: [
            { word: "Password", meaningTh: "รหัสผ่าน", phoneticTh: "พาส-เวิร์ด" },
            { word: "Receipt", meaningTh: "ใบเสร็จ", phoneticTh: "รี-ซีท" }
          ]
        }
      ],
      quiz: [
        { q: "ประโยค 'For here or to go?' หมายความว่าอะไร?", options: ["ร้อนหรือเย็น?", "ทานที่ร้านหรือกลับบ้าน?", "สดหรือบัตร?"], answer: 1 }
      ]
    },
    "story-bts": {
      scenes: [
        {
          id: "s-bts-3",
          storyText: "The tourist asks which platform to stand on.",
          storyTh: "นักท่องเที่ยวถามว่าต้องยืนรอรถไฟฟ้าที่ชานชาลาไหน",
          npcName: "Tourist",
          npcLine: "Which platform goes to Siam?",
          npcLineTh: "ชานชาลาไหนไปสยามครับ?",
          task: "บอกให้ไปทางขวาตามป้าย",
          choices: [
            { text: "Go up the stairs and turn right.", textTh: "ขึ้นบันไดไปแล้วเลี้ยวขวาครับ", isCorrect: true, feedbackTh: "ชัดเจนและเข้าใจง่ายมากครับ!" },
            { text: "Please eat the ticket.", textTh: "กรุณากินตั๋วครับ", isCorrect: false, feedbackTh: "ไม่ใช่นะครับ ลองบอกทางว่า turn right" },
            { text: "My phone is dead.", textTh: "แบตมือถือฉันหมด", isCorrect: false, feedbackTh: "ไม่เกี่ยวกับคำถามครับ" }
          ],
          vocab: [
            { word: "Platform", meaningTh: "ชานชาลา", phoneticTh: "แพลท-ฟอร์ม" },
            { word: "Turn right", meaningTh: "เลี้ยวขวา", phoneticTh: "เทิร์น ไรท์" }
          ]
        },
        {
          id: "s-bts-4",
          storyText: "The tourist checks how many stops away Siam is.",
          storyTh: "นักท่องเที่ยวถามอีกว่าอีกกี่สถานีจะถึงสยาม",
          npcName: "Tourist",
          npcLine: "How many stops to Siam?",
          npcLineTh: "อีกกี่สถานีถึงสยามครับ?",
          task: "ตอบว่าอีก 3 สถานี",
          choices: [
            { text: "Just three stops from here.", textTh: "แค่ 3 สถานีจากตรงนี้ครับ", isCorrect: true, feedbackTh: "ตอบชัดกระชับมาก!" },
            { text: "Three baht, please.", textTh: "สามบาทครับ", isCorrect: false, feedbackTh: "stops แปลว่าสถานี ไม่ใช่บาทครับ" },
            { text: "No ice today.", textTh: "วันนี้ไม่ใส่น้ำแข็ง", isCorrect: false, feedbackTh: "อันนั้นใช้ในร้านกาแฟครับ" }
          ],
          vocab: [
            { word: "Stop", meaningTh: "สถานี/ป้าย", phoneticTh: "สต็อป" },
            { word: "From here", meaningTh: "จากตรงนี้", phoneticTh: "ฟรอม เฮียร์" }
          ]
        }
      ],
      quiz: [
        { q: "คำว่า 'Which platform?' ถามเรื่องอะไร?", options: ["ราคาตั๋ว", "ชานชาลาไหน", "เวลาปิด"], answer: 1 }
      ]
    },
    "story-convenience": {
      scenes: [
        {
          id: "s-conv-3",
          storyText: "The cashier asks if you need a bag for your snacks.",
          storyTh: "พนักงานถามว่าคุณรับถุงใส่ของไหม",
          npcName: "Cashier",
          npcLine: "Would you like a bag?",
          npcLineTh: "รับถุงใส่ของไหมครับ?",
          task: "ปฏิเสธอย่างสุภาพว่าไม่รับถุง",
          choices: [
            { text: "No, thank you. I have my own bag.", textTh: "ไม่เป็นไรครับ ผมมีถุงมาเองครับ", isCorrect: true, feedbackTh: "สุภาพและเป็นธรรมชาติมากครับ!" },
            { text: "Yes, very spicy.", textTh: "ครับ เผ็ดมาก", isCorrect: false, feedbackTh: "ไม่เกี่ยวกับถุงครับ ลองเลือก No, thank you." },
            { text: "I am lost.", textTh: "ฉันหลงทาง", isCorrect: false, feedbackTh: "ไม่ใช่คำตอบเรื่องถุงครับ" }
          ],
          vocab: [
            { word: "Bag", meaningTh: "ถุง", phoneticTh: "แบ็ก" },
            { word: "My own", meaningTh: "ของฉันเอง", phoneticTh: "มาย โอน" }
          ]
        },
        {
          id: "s-conv-4",
          storyText: "You want to pay by scanning QR code.",
          storyTh: "คุณต้องการจ่ายเงินด้วยการสแกน QR code",
          npcName: "Cashier",
          npcLine: "That will be fifty baht, please.",
          npcLineTh: "ทั้งหมด 50 บาทครับ",
          task: "ถามว่าสแกนจ่ายได้ไหม",
          choices: [
            { text: "Can I pay by QR code, please?", textTh: "สแกนจ่าย QR code ได้ไหมครับ?", isCorrect: true, feedbackTh: "ใช้ได้จริงทุกที่ในไทยเลยครับ!" },
            { text: "Can I sleep here?", textTh: "ขอนอนที่นี่ได้ไหม?", isCorrect: false, feedbackTh: "ไม่ใช่ครับ ลองถาม Can I pay by QR code?" },
            { text: "Where is the exit?", textTh: "ทางออกอยู่ไหน?", isCorrect: false, feedbackTh: "ยังไม่ได้จ่ายเงินครับ ต้องจ่ายก่อนนะ" }
          ],
          vocab: [
            { word: "Pay by", meaningTh: "จ่ายด้วย...", phoneticTh: "เพย์ บาย" },
            { word: "Total", meaningTh: "ยอดรวม", phoneticTh: "โท-ทัล" }
          ]
        }
      ],
      quiz: [
        { q: "ถ้าต้องการจ่ายด้วยการสแกน พูดว่าอะไร?", options: ["Can I pay by QR code?", "Can I eat the bag?", "No spicy, please."], answer: 0 }
      ]
    }
  };

  DATA.stories.forEach(function (st) {
    var ex = EXTRAS[st.id];
    if (!ex) return;
    if (Array.isArray(st.scenes) && st.scenes.length < 4) {
      st.scenes = st.scenes.concat(ex.scenes);
    }
    if (Array.isArray(st.quiz) && st.quiz.length < 4) {
      st.quiz = st.quiz.concat(ex.quiz);
    }
  });
})();
