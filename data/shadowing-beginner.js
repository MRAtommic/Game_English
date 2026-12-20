(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});
  if (!Array.isArray(DATA.SHADOWING_PACKS)) return;

  // v144 Phase 4.2: 4 True Beginner (A1) Shadowing Packs (6 short sentences each)
  var BEGINNER_SH = [
    {
      id: "sh-en-a1-greetings",
      lang: "en",
      level: "A1 • มือใหม่เริ่มต้น",
      accent: "#0F766E",
      titleEn: "Everyday Greetings & Polite Words",
      titleTh: "ทักทาย ขอบคุณ ขอโทษ ให้ฟังธรรมชาติ",
      voice: "female",
      useTts: true,
      subtitle: "6 ประโยคสั้นที่ใช้เปิดบทสนทนาได้ทุกวัน พูดชัด จังหวะนุ่ม",
      lines: [
        { text: "Hi there! How are you today?", th: "สวัสดี วันนี้คุณเป็นยังไงบ้าง?", focus: "เชื่อมเสียง 'How are' ให้นุ่ม ไม่ห้วน" },
        { text: "I am doing great, thank you!", th: "ฉันสบายดีมาก ขอบคุณนะ!", focus: "เน้นเสียงคำว่า 'great' และลงท้ายด้วยรอยยิ้ม" },
        { text: "Nice to meet you. My name is May.", th: "ยินดีที่ได้รู้จัก ฉันชื่อเมย์", focus: "เสียง 'to' อ่านสั้นเบาๆ 'ทึ'" },
        { text: "Excuse me, can I ask a question?", th: "ขอโทษครับ ขอถามคำถามหน่อยได้ไหม?", focus: "เน้นคำว่า 'question' ชัดๆ" },
        { text: "Thank you so much for your help.", th: "ขอบคุณมากจริงๆ สำหรับความช่วยเหลือ", focus: "เสียง TH ใน 'Thank' แตะลิ้นที่ขอบฟันบน" },
        { text: "Have a great day! See you soon.", th: "ขอให้มีวันที่ดีนะ แล้วเจอกันเร็วๆ นี้", focus: "ลากเสียง 'great day' ต่อเนื่องเป็นจังหวะเดียว" }
      ]
    },
    {
      id: "sh-en-a1-daily",
      lang: "en",
      level: "A1 • ชีวิตประจำวัน",
      accent: "#0284C7",
      titleEn: "Talking About Your Day & Likes",
      titleTh: "เล่ากิจวัตรและความชอบสั้นๆ",
      voice: "male",
      useTts: true,
      subtitle: "6 ประโยคเล่าเรื่องตัวเองแบบง่ายสุดๆ ใช้คุยกับเพื่อนต่างชาติได้ทันที",
      lines: [
        { text: "I wake up at seven every morning.", th: "ฉันตื่นนอนตอนเจ็ดโมงทุกเช้า", focus: "เชื่อมเสียง 'wake up' → 'เวค-คัพ'" },
        { text: "I usually drink iced coffee.", th: "ปกติฉันดื่มกาแฟเย็น", focus: "เน้นคำว่า 'usually' และเสียง -d ท้าย iced" },
        { text: "I really like listening to music.", th: "ฉันชอบฟังเพลงมากเลย", focus: "ฝึกพูด 'really like' แทน very like" },
        { text: "Today I am a little bit tired.", th: "วันนี้ฉันรู้สึกเหนื่อยนิดหน่อย", focus: "พูดรวบ 'a little bit' ให้เบาและเป็นธรรมชาติ" },
        { text: "I want to go home and rest.", th: "ฉันอยากกลับบ้านไปพักผ่อน", focus: "ไม่ใส่ 'to' หน้า home!" },
        { text: "I stay up late on weekends.", th: "วันหยุดสุดสัปดาห์ฉันนอนดึก", focus: "จำสำนวน 'stay up late' = นอนดึก" }
      ]
    },
    {
      id: "sh-en-a1-numbers",
      lang: "en",
      level: "A1 • ซื้อของ & เวลา",
      accent: "#D97706",
      titleEn: "Prices, Time & Simple Requests",
      titleTh: "ถามราคา เวลา และสั่งของแบบชัดๆ",
      voice: "female",
      useTts: true,
      subtitle: "6 ประโยคเอาตัวรอดตอนซื้อของ สั่งน้ำ และถามเวลานัด",
      lines: [
        { text: "Excuse me, how much is this?", th: "ขอโทษครับ อันนี้ราคาเท่าไร?", focus: "เน้นคำว่า 'much' และขึ้นเสียงท้ายเล็กน้อย" },
        { text: "Can I have one iced latte, please?", th: "ขอลาเต้เย็นแก้วนึงครับ?", focus: "เชื่อมเสียง 'Can I' → 'แคน-ไน'" },
        { text: "Please make it less sweet.", th: "ขอหวานน้อยนะครับ", focus: "ฝึกออกเสียง 'sweet' ให้ชัดท้ายคำ -t" },
        { text: "What time does the store open?", th: "ร้านเปิดกี่โมงครับ?", focus: "เสียง s ใน 'does' สั่นเบาๆ" },
        { text: "I will pay by QR code.", th: "ฉันขอสแกนจ่าย QR code ครับ", focus: "พูดจังหวะสม่ำเสมอไม่รีบ" },
        { text: "No bag, thank you very much.", th: "ไม่รับถุงครับ ขอบคุณมากครับ", focus: "เสียง V ใน 'very' ฟันบนแตะริมฝีปากล่าง" }
      ]
    },
    {
      id: "sh-en-a1-help",
      lang: "en",
      level: "A1 • กู้สถานการณ์",
      accent: "#7C3AED",
      titleEn: "Simple Rescue Phrases",
      titleTh: "ประโยคช่วยชีวิตเวลาฟังไม่ทัน",
      voice: "male",
      useTts: true,
      subtitle: "ฝึกพูด 6 ประโยคนี้ให้คล่องปาก แล้วจะกล้าคุยกับฝรั่งทุกที่!",
      lines: [
        { text: "Sorry, could you say that again?", th: "ขอโทษครับ ช่วยพูดอีกครั้งได้ไหม?", focus: "เชื่อม 'could you' → 'คูด-จู'" },
        { text: "Please speak a little bit slower.", th: "กรุณาพูดช้าลงอีกนิดนะครับ", focus: "เน้นคำว่า 'slower' ชัดๆ" },
        { text: "My English is still growing.", th: "ภาษาอังกฤษของฉันกำลังฝึกอยู่ครับ", focus: "พูดด้วยน้ำเสียงมั่นใจ สบายๆ" },
        { text: "What does this word mean?", th: "คำนี้แปลว่าอะไรครับ?", focus: "เน้น 'word' และ 'mean'" },
        { text: "Could you write it down for me?", th: "ช่วยเขียนให้ดูหน่อยได้ไหมครับ?", focus: "เชื่อม 'write it' → 'ไร-ทิท'" },
        { text: "Oh, I understand now. Thank you!", th: "อ๋อ ตอนนี้เข้าใจแล้ว ขอบคุณครับ!", focus: "เน้น 'understand' พยางค์ท้าย" }
      ]
    }
  ];

  DATA.SHADOWING_PACKS = BEGINNER_SH.concat(DATA.SHADOWING_PACKS);
})();
