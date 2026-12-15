(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  DATA.LISTENING_CLIPS = {
    en: [
      {
        id: "clip-en-cafe",
        level: "A1–A2",
        category: "ชีวิตประจำวัน",
        title: "สั่งเครื่องดื่มที่ร้านกาแฟ (Sunny Cafe)",
        subtitle: "ฟังบทสนทนาระหว่างพนักงานกับลูกค้า แล้วจับใจความเรื่องเมนู ระดับความหวาน และราคา",
        durationLabel: "25 วินาที",
        color: "#0D9488",
        lines: [
          { speaker: "Barista", gender: "female", text: "Good morning! Welcome to Sunny Cafe. What can I make for you today?", th: "สวัสดีตอนเช้าครับ ยินดีต้อนรับสู่ Sunny Cafe วันนี้รับอะไรดีครับ?" },
          { speaker: "Customer", gender: "male", text: "Hi! Could I get a large iced matcha latte with oat milk, and please make it less sweet.", th: "สวัสดีครับ ขอชาเขียวมัทฉะเย็นแก้วใหญ่ใส่นมโอ๊ต และขอหวานน้อยนะครับ" },
          { speaker: "Barista", gender: "female", text: "Sure thing! Would you like to add a warm butter croissant? It's half price before ten A.M.", th: "ได้เลยครับ รับครัวซองต์เนยอุ่นๆ เพิ่มไหมครับ ลดครึ่งราคาก่อน 10 โมงเช้า" },
          { speaker: "Customer", gender: "male", text: "Oh, yes please! That sounds great. I'll pay by QR code.", th: "โอ้ เอาด้วยครับ ฟังดูดีเลย ผมสแกนจ่าย QR code นะครับ" }
        ],
        vocab: [
          { word: "oat milk", th: "นมโอ๊ต" },
          { word: "less sweet", th: "หวานน้อย" },
          { word: "half price", th: "ลดครึ่งราคา" }
        ],
        questions: [
          {
            q: "ลูกค้าสั่งเครื่องดื่มอะไรและปรับแต่งอย่างไร?",
            options: [
              "กาแฟร้อนใส่นมวัวหวานปกติ",
              "มัทฉะลาเต้เย็นแก้วใหญ่ ใส่นมโอ๊ต หวานน้อย",
              "ชานมไข่มุกแก้วเล็ก ไม่ใส่น้ำแข็ง",
              "น้ำส้มคั้นสดแก้วใหญ่"
            ],
            answer: 1,
            explainTh: "ลูกค้าพูดว่า 'a large iced matcha latte with oat milk, and please make it less sweet' ครับ"
          },
          {
            q: "ทำไมลูกค้าถึงตกลงสั่งครัวซองต์เพิ่ม?",
            options: [
              "เพราะแจกฟรีสำหรับสมาชิกใหม่",
              "เพราะลดครึ่งราคาก่อน 10 โมงเช้า",
              "เพราะเพื่อนฝากซื้อกลับบ้าน",
              "เพราะร้านกำลังจะปิด"
            ],
            answer: 1,
            explainTh: "พนักงานแนะนำว่า 'It's half price before ten A.M.' (ลดครึ่งราคาก่อนสิบโมงเช้า) ครับ"
          },
          {
            q: "ลูกค้าเลือกชำระเงินด้วยวิธีใด?",
            options: ["เงินสด", "บัตรเครดิต", "สแกน QR code", "คูปองส่วนลด"],
            answer: 2,
            explainTh: "ประโยคท้ายลูกค้าบอกว่า 'I'll pay by QR code.' ครับ"
          }
        ]
      },
      {
        id: "clip-en-airport",
        level: "A2–B1",
        category: "ท่องเที่ยว & สนามบิน",
        title: "ประกาศเปลี่ยนเกตที่สนามบิน (Boarding Alert)",
        subtitle: "ฝึกฟังประกาศเสียงตามสายในสนามบิน จับตัวเลขไฟลต์ เกตใหม่ และเวลาขึ้นเครื่องให้เป๊ะ",
        durationLabel: "22 วินาที",
        color: "#2563EB",
        lines: [
          { speaker: "Announcer", gender: "female", text: "Attention please. This is a gate change announcement for Flight SQ 705 to Singapore.", th: "โปรดทราบ นี่คือประกาศเปลี่ยนประตูขึ้นเครื่องสำหรับเที่ยวบิน SQ 705 ไปสิงคโปร์" },
          { speaker: "Announcer", gender: "female", text: "The departure gate has been changed from Gate B4 to Gate C9 on the second floor.", th: "ประตูขึ้นเครื่องถูกเปลี่ยนจากเกต B4 ไปเป็นเกต C9 ที่ชั้นสอง" },
          { speaker: "Announcer", gender: "female", text: "Boarding will start in twenty minutes at eleven-forty. Passengers with small children may board first.", th: "จะเริ่มขึ้นเครื่องในอีก 20 นาที เวลา 11:40 น. ผู้โดยสารที่มีเด็กเล็กสามารถขึ้นเครื่องก่อนได้" }
        ],
        vocab: [
          { word: "departure gate", th: "ประตูขึ้นเครื่อง" },
          { word: "announcement", th: "ประกาศ" },
          { word: "board first", th: "ขึ้นเครื่องก่อน" }
        ],
        questions: [
          {
            q: "เที่ยวบิน SQ 705 กำลังจะเดินทางไปที่เมืองใด?",
            options: ["โตเกียว", "สิงคโปร์", "โซล", "ฮ่องกง"],
            answer: 1,
            explainTh: "ประกาศระบุว่า 'Flight SQ 705 to Singapore' ครับ"
          },
          {
            q: "ผู้โดยสารต้องเดินไปขึ้นเครื่องที่เกตใหม่หมายเลขอะไร?",
            options: ["Gate B4 ชั้น 1", "Gate C9 ชั้น 2", "Gate A9 ชั้น 2", "Gate C4 ชั้น 3"],
            answer: 1,
            explainTh: "เปลี่ยนจาก B4 ไปเป็น 'Gate C9 on the second floor' ครับ"
          },
          {
            q: "ใครได้รับสิทธิ์ขึ้นเครื่องเป็นกลุ่มแรก?",
            options: [
              "ผู้โดยสารที่มีกระเป๋าใบใหญ่",
              "ผู้โดยสารที่มีเด็กเล็ก",
              "ผู้โดยสารที่เช็กอินคนแรก",
              "ผู้โดยสารที่นั่งติดหน้าต่าง"
            ],
            answer: 1,
            explainTh: "ประโยคท้ายแจ้งว่า 'Passengers with small children may board first.' ครับ"
          }
        ]
      },
      {
        id: "clip-en-voicemail",
        level: "B1",
        category: "โทรศัพท์ & นัดหมาย",
        title: "ข้อความเสียงจากคลินิกหมอ (Voicemail)",
        subtitle: "ฝึกฟังข้อความฝากเสียง (Voicemail) เพื่อจับวัน-เวลาที่เลื่อนและเบอร์โทรกลับ",
        durationLabel: "24 วินาที",
        color: "#7C3AED",
        lines: [
          { speaker: "Receptionist", gender: "female", text: "Hello Mr. Krit, this is Sara calling from Central Health Clinic.", th: "สวัสดีค่ะคุณกฤต ซาร่าโทรจากคลินิก Central Health ค่ะ" },
          { speaker: "Receptionist", gender: "female", text: "Dr. Lee has an urgent hospital meeting this Tuesday morning, so we need to move your checkup to Wednesday at three P.M.", th: "คุณหมอลีติดประชุมด่วนที่โรงพยาบาลเช้าวันอังคารนี้ เราจึงต้องขอเลื่อนนัดตรวจของคุณไปเป็นวันพุธเวลาบ่าย 3 โมงค่ะ" },
          { speaker: "Receptionist", gender: "female", text: "Please bring your previous blood test report. If Wednesday doesn't work for you, call us back before six P.M.", th: "กรุณานำผลตรวจเลือดครั้งก่อนมาด้วยนะคะ หากวันพุธไม่สะดวก โทรกลับก่อน 6 โมงเย็นได้เลยค่ะ" }
        ],
        vocab: [
          { word: "urgent meeting", th: "ประชุมด่วน" },
          { word: "checkup", th: "การตรวจสุขภาพ" },
          { word: "blood test report", th: "ผลตรวจเลือด" }
        ],
        questions: [
          {
            q: "ทำไมคลินิกถึงต้องโทรมาเลื่อนนัด?",
            options: [
              "คลินิกปิดปรับปรุงวันอังคาร",
              "คุณหมอลีติดประชุมด่วนที่โรงพยาบาล",
              "ผลตรวจเลือดยังไม่ออก",
              "คุณกฤตขอยกเลิกนัดเอง"
            ],
            answer: 1,
            explainTh: "ซาร่าแจ้งว่า 'Dr. Lee has an urgent hospital meeting this Tuesday morning' ครับ"
          },
          {
            q: "วันและเวลานัดหมายใหม่คือเมื่อไหร่?",
            options: [
              "วันอังคาร 9 โมงเช้า",
              "วันพุธ บ่าย 3 โมง",
              "วันพุธ 6 โมงเย็น",
              "วันพฤหัสบดี บ่าย 3 โมง"
            ],
            answer: 1,
            explainTh: "เลื่อนไปเป็น 'Wednesday at three P.M.' (วันพุธ 15:00 น.) ครับ"
          },
          {
            q: "คุณกฤตต้องนำเอกสารอะไรติดตัวมาด้วย?",
            options: ["พาสปอร์ต", "ใบเสร็จค่ายา", "ผลตรวจเลือดครั้งก่อน", "บัตรประกันรถ"],
            answer: 2,
            explainTh: "ซาร่าขอว่า 'Please bring your previous blood test report.' ครับ"
          }
        ]
      },
      {
        id: "clip-en-hotel",
        level: "A2–B1",
        category: "โรงแรม & ท่องเที่ยว",
        title: "ข้อมูลอาหารเช้าและรถรับส่งโรงแรม",
        subtitle: "ฟังพนักงานต้อนรับอธิบายเวลาอาหารเช้า สระว่ายน้ำ และวิธีจองรถไปสนามบิน",
        durationLabel: "25 วินาที",
        color: "#D97706",
        lines: [
          { speaker: "Front Desk", gender: "male", text: "Here is your key card for Room 812 on the eighth floor. The elevator is just around the corner to your left.", th: "นี่คีย์การ์ดห้อง 812 ชั้น 8 ครับ ลิฟต์อยู่ตรงหัวมุมด้านซ้ายมือเลย" },
          { speaker: "Guest", gender: "female", text: "Thank you! What time is breakfast served tomorrow, and do you have a free airport shuttle?", th: "ขอบคุณค่ะ พรุ่งนี้อาหารเช้าเสิร์ฟกี่โมงคะ แล้วมีรถรับส่งสนามบินฟรีไหม?" },
          { speaker: "Front Desk", gender: "male", text: "Breakfast runs from six-thirty to ten A.M. on the second floor. Our airport shuttle leaves every hour, just reserve your seat at the desk tonight.", th: "อาหารเช้ามีตั้งแต่ 6:30 ถึง 10:00 น. ที่ชั้น 2 ครับ รถไปสนามบินออกทุกชั่วโมง แค่แจ้งจองที่นั่งที่เคาน์เตอร์คืนนี้ได้เลย" }
        ],
        vocab: [
          { word: "key card", th: "คีย์การ์ดห้องพัก" },
          { word: "airport shuttle", th: "รถรับส่งสนามบิน" },
          { word: "reserve your seat", th: "จองที่นั่ง" }
        ],
        questions: [
          {
            q: "แขกพักอยู่ห้องหมายเลขอะไร และชั้นไหน?",
            options: ["ห้อง 218 ชั้น 2", "ห้อง 812 ชั้น 8", "ห้อง 802 ชั้น 8", "ห้อง 630 ชั้น 6"],
            answer: 1,
            explainTh: "พนักงานแจ้งว่า 'Room 812 on the eighth floor' ครับ"
          },
          {
            q: "อาหารเช้าให้บริการถึงกี่โมง?",
            options: ["9:00 น.", "9:30 น.", "10:00 น.", "11:00 น."],
            answer: 2,
            explainTh: "'Breakfast runs from six-thirty to ten A.M.' (6:30–10:00 น.) ครับ"
          },
          {
            q: "ถ้าจะนั่งรถรับส่งสนามบิน แขกต้องทำอย่างไร?",
            options: [
              "จองที่นั่งที่เคาน์เตอร์คืนนี้",
              "จ่ายเงินเพิ่ม 200 บาทบนรถ",
              "โทรเรียกแท็กซี่เองตอนเช้า",
              "รอขึ้นที่ชั้น 2"
            ],
            answer: 0,
            explainTh: "พนักงานบอกว่า 'just reserve your seat at the desk tonight.' ครับ"
          }
        ]
      },
      {
        id: "clip-en-office",
        level: "B1–B2",
        category: "ทำงาน & ออฟฟิศ",
        title: "ประชุมอัปเดตงานสั้นๆ (Team Stand-up)",
        subtitle: "ฟังเพื่อนร่วมงานคุยกันเรื่องสไลด์พรีเซนต์ลูกค้าและเดดไลน์ส่งงาน",
        durationLabel: "24 วินาที",
        color: "#059669",
        lines: [
          { speaker: "Manager", gender: "male", text: "Hey Pim, how are the presentation slides for Friday's client pitch coming along?", th: "เฮ้ พิม สไลด์พรีเซนต์สำหรับนำเสนอลูกค้าวันศุกร์คืบหน้าไปถึงไหนแล้ว?" },
          { speaker: "Designer", gender: "female", text: "Almost done! I finished the budget charts, and I'm just waiting for the updated product photos from the studio.", th: "เกือบเสร็จแล้วค่ะ พิมทำกราฟงบประมาณเสร็จแล้ว ตอนนี้รอแค่รูปสินค้าอัปเดตจากสตูดิโอ" },
          { speaker: "Manager", gender: "male", text: "Great. Once you get the photos, upload the draft to our shared drive by four P.M. so we can rehearse tomorrow morning.", th: "เยี่ยมเลย พอได้รูปแล้วอัปโหลดฉบับร่างขึ้นไดรฟ์ส่วนกลางก่อน 4 โมงเย็นนะ พรุ่งนี้เช้าเราจะได้ซ้อมพูดกัน" }
        ],
        vocab: [
          { word: "client pitch", th: "การนำเสนองานให้ลูกค้า" },
          { word: "shared drive", th: "ไดรฟ์ส่วนกลาง" },
          { word: "rehearse", th: "ซ้อมพูด/ซ้อมนำเสนอ" }
        ],
        questions: [
          {
            q: "ตอนนี้พิมกำลังรออะไรอยู่เพื่อทำให้สไลด์เสร็จสมบูรณ์?",
            options: [
              "ข้อมูลกราฟงบประมาณ",
              "รูปสินค้าอัปเดตจากสตูดิโอ",
              "คำอนุมัติจากลูกค้า",
              "เครื่องโปรเจกเตอร์ใหม่"
            ],
            answer: 1,
            explainTh: "พิมบอกว่า 'I'm just waiting for the updated product photos from the studio.' ครับ"
          },
          {
            q: "หัวหน้าขอให้พิมอัปโหลดไฟล์ฉบับร่างภายในกี่โมง?",
            options: ["เที่ยงตรง", "บ่าย 2 โมง", "บ่าย 4 โมงเย็น", "เช้าวันศุกร์"],
            answer: 2,
            explainTh: "'upload the draft to our shared drive by four P.M.' ครับ"
          },
          {
            q: "ทีมวางแผนจะทำอะไรในเช้าวันพรุ่งนี้?",
            options: ["ไปถ่ายรูปที่สตูดิโอ", "ซ้อมการนำเสนอ (rehearse)", "ยกเลิกนัดลูกค้า", "แก้กราฟงบประมาณใหม่"],
            answer: 1,
            explainTh: "'so we can rehearse tomorrow morning' (เพื่อจะได้ซ้อมพูดพรุ่งนี้เช้า) ครับ"
          }
        ]
      },
      {
        id: "clip-en-podcast",
        level: "B1–B2",
        category: "พอดแคสต์ & ข่าวสั้น",
        title: "พยากรณ์อากาศ & การเดินทางตอนเช้า (Radio)",
        subtitle: "ฝึกฟังสไตล์ข่าววิทยุ/พอดแคสต์สั้นๆ จับใจความสภาพอากาศและคำแนะนำเดินทาง",
        durationLabel: "22 วินาที",
        color: "#E11D48",
        lines: [
          { speaker: "Host", gender: "male", text: "Good morning Bangkok! Expect bright sunshine until noon, with temperatures reaching thirty-five degrees.", th: "สวัสดีตอนเช้ากรุงเทพฯ! ช่วงเช้าถึงเที่ยงแดดจัด อุณหภูมิสูงสุด 35 องศา" },
          { speaker: "Host", gender: "male", text: "However, heavy afternoon showers are expected after three P.M., so don't forget to pack an umbrella before leaving home.", th: "อย่างไรก็ตาม คาดว่าจะมีฝนตกหนักช่วงบ่ายหลัง 15:00 น. อย่าลืมพกร่มก่อนออกจากบ้านนะครับ" },
          { speaker: "Host", gender: "male", text: "Also, traffic on Sukhumvit Road is moving slowly due to roadwork — taking the skytrain will save you at least thirty minutes today.", th: "นอกจากนี้ ถนนสุขุมวิทการจราจรติดขัดจากการซ่อมถนน นั่งรถไฟฟ้าวันนี้จะช่วยประหยัดเวลาได้อย่างน้อย 30 นาทีครับ" }
        ],
        vocab: [
          { word: "afternoon showers", th: "ฝนตกช่วงบ่าย" },
          { word: "roadwork", th: "การซ่อมถนน" },
          { word: "save you time", th: "ช่วยประหยัดเวลาให้คุณ" }
        ],
        questions: [
          {
            q: "คาดว่าฝนจะเริ่มตกหนักช่วงเวลาใด?",
            options: ["ช่วงเช้าก่อนเที่ยง", "หลังบ่าย 3 โมงเย็น", "ตอนเที่ยงคืน", "ไม่มีฝนตกเลยทั้งวัน"],
            answer: 1,
            explainTh: "'heavy afternoon showers are expected after three P.M.' ครับ"
          },
          {
            q: "ทำไมถนนสุขุมวิทถึงรถติดในวันนี้?",
            options: ["มีงานวิ่งมาราธอน", "น้ำท่วมถนน", "มีการซ่อมถนน (roadwork)", "รถไฟฟ้าเสีย"],
            answer: 2,
            explainTh: "'moving slowly due to roadwork' ครับ"
          },
          {
            q: "ผู้ประกาศแนะนำให้เดินทางด้วยวิธีใดเพื่อประหยัดเวลา?",
            options: ["นั่งรถไฟฟ้า (Skytrain)", "ขับรถขึ้นทางด่วน", "นั่งเรือด่วน", "เดินเท้า"],
            answer: 0,
            explainTh: "'taking the skytrain will save you at least thirty minutes today.' ครับ"
          }
        ]
      },
      {
        id: "clip-en-hotel",
        level: "A2",
        category: "ท่องเที่ยว & โรงแรม",
        title: "เช็กอินโรงแรม & ขอห้องชั้นสูง (Grand View Hotel)",
        subtitle: "ฝึกฟังบทสนทนาที่ฟรอนต์โรงแรม จับรายละเอียดเลขห้อง เวลาอาหารเช้า และรหัส Wi-Fi",
        durationLabel: "26 วินาที",
        color: "#0284C7",
        lines: [
          { speaker: "Receptionist", gender: "female", text: "Good evening! Welcome to Grand View Hotel. Do you have a reservation with us?", th: "สวัสดีตอนเย็นค่ะ ยินดีต้อนรับสู่โรงแรมแกรนด์วิว ไม่ทราบว่าได้จองห้องไว้ไหมคะ?" },
          { speaker: "Guest", gender: "male", text: "Yes, under the name Somchai. I booked a deluxe room for three nights. Is it possible to get a quiet room on a higher floor?", th: "จองไว้ครับ ชื่อสมชาย จองห้องดีลักซ์ไว้ 3 คืน พอจะขอห้องเงียบๆ ชั้นสูงหน่อยได้ไหมครับ?" },
          { speaker: "Receptionist", gender: "female", text: "Let me check... Great news! I've assigned you Room 1408 on the fourteenth floor with a river view.", th: "ขอตรวจสอบสักครู่นะคะ... ข่าวดีค่ะ จัดห้อง 1408 ชั้น 14 วิวแม่น้ำให้เรียบร้อยแล้วค่ะ" },
          { speaker: "Receptionist", gender: "female", text: "Breakfast is served from six-thirty to ten A.M. on the second floor, and the Wi-Fi password is on your keycard sleeve.", th: "อาหารเช้าบริการ 6:30 ถึง 10:00 น. ที่ชั้น 2 ส่วนรหัส Wi-Fi อยู่บนซองคีย์การ์ดนะคะ" }
        ],
        vocab: [
          { word: "higher floor", th: "ชั้นสูง" },
          { word: "assigned", th: "จัดสรร/กำหนดให้" },
          { word: "keycard sleeve", th: "ซองใส่คีย์การ์ด" }
        ],
        questions: [
          {
            q: "คุณสมชายจองห้องพักไว้ทั้งหมดกี่คืน?",
            options: ["1 คืน", "2 คืน", "3 คืน", "4 คืน"],
            answer: 2,
            explainTh: "ลูกค้าบอกว่า 'I booked a deluxe room for three nights.' ครับ"
          },
          {
            q: "พนักงานจัดห้องหมายเลขใดและวิวอะไรให้?",
            options: ["ห้อง 408 ชั้น 4 วิวสระ", "ห้อง 1408 ชั้น 14 วิวแม่น้ำ", "ห้อง 1402 ชั้น 14 วิวเมือง", "ห้อง 1208 ชั้น 12 วิวสวน"],
            answer: 1,
            explainTh: "'Room 1408 on the fourteenth floor with a river view.' ครับ"
          },
          {
            q: "แขกสามารถดูรหัส Wi-Fi ได้จากที่ไหน?",
            options: ["ป้ายหน้าลิฟต์", "บนซองคีย์การ์ด", "ในอีเมลยืนยัน", "โทรถามรูมเซอร์วิส"],
            answer: 1,
            explainTh: "'the Wi-Fi password is on your keycard sleeve.' ครับ"
          }
        ]
      },
      {
        id: "clip-en-pharmacy",
        level: "A2–B1",
        category: "สุขภาพ & ร้านยา",
        title: "ซื้อยาแก้หวัดและวิธีทานยา (City Pharmacy)",
        subtitle: "ฝึกฟังคำแนะนำจากเภสัชกรเรื่องอาการป่วย ขนาดยา และข้อควรระวังเรื่องความง่วง",
        durationLabel: "25 วินาที",
        color: "#059669",
        lines: [
          { speaker: "Pharmacist", gender: "female", text: "Hi there! How can I help you today?", th: "สวัสดีค่ะ วันนี้ให้ช่วยเรื่องอะไรดีคะ?" },
          { speaker: "Customer", gender: "male", text: "I've had a sore throat and a runny nose since yesterday, and I have a big presentation this afternoon, so I need something non-drowsy.", th: "ผมเจ็บคอแล้วก็น้ำมูกไหลตั้งแต่เมื่อวาน แต่วันนี้บ่ายมีพรีเซนต์สำคัญ เลยอยากได้ยาแบบไม่ง่วงครับ" },
          { speaker: "Pharmacist", gender: "female", text: "I recommend these daytime cold tablets. Take two pills after lunch with plenty of water, and avoid cold drinks for a couple of days.", th: "แนะนำยาแก้หวัดสูตรกลางวันตัวนี้ค่ะ ทาน 2 เม็ดหลังอาหารกลางวันพร้อมน้ำเยอะๆ และงดน้ำเย็นสัก 2-3 วันนะคะ" },
          { speaker: "Customer", gender: "male", text: "Thank you so much! I'll also grab a pack of honey throat lozenges.", th: "ขอบคุณมากครับ งั้นขอเพิ่มยาอมแก้เจ็บคอรสน้ำผึ้งอีกซองด้วยครับ" }
        ],
        vocab: [
          { word: "non-drowsy", th: "แบบไม่ง่วงนอน" },
          { word: "runny nose", th: "น้ำมูกไหล" },
          { word: "throat lozenges", th: "ยาอมแก้เจ็บคอ" }
        ],
        questions: [
          {
            q: "ทำไมลูกค้าจึงเน้นว่าต้องการยาแบบไม่ง่วง (non-drowsy)?",
            options: ["ต้องขับรถทางไกลตอนกลางคืน", "มีพรีเซนต์สำคัญช่วงบ่ายวันนี้", "ต้องไปสอบภาษาอังกฤษ", "ต้องเลี้ยงลูกเล็กที่บ้าน"],
            answer: 1,
            explainTh: "ลูกค้าบอกว่า 'I have a big presentation this afternoon, so I need something non-drowsy.' ครับ"
          },
          {
            q: "เภสัชกรแนะนำให้ทานยาครั้งละกี่เม็ดและตอนไหน?",
            options: ["1 เม็ดก่อนอาหารเช้า", "2 เม็ดหลังอาหารกลางวัน", "2 เม็ดก่อนนอน", "3 เม็ดทุก 4 ชั่วโมง"],
            answer: 1,
            explainTh: "'Take two pills after lunch with plenty of water' ครับ"
          },
          {
            q: "นอกจากยาแก้หวัด ลูกค้าซื้ออะไรเพิ่มอีก?",
            options: ["วิตามินซี", "สเปรย์พ่นจมูก", "ยาอมแก้เจ็บคอรสน้ำผึ้ง", "ปรอทวัดไข้"],
            answer: 2,
            explainTh: "'a pack of honey throat lozenges' = ยาอมแก้เจ็บคอรสน้ำผึ้งครับ"
          }
        ]
      },
      {
        id: "clip-en-delivery",
        level: "A2",
        category: "ชีวิตประจำวัน",
        title: "ไรเดอร์โทรมาส่งพัสดุ (Express Delivery)",
        subtitle: "ฝึกฟังสายโทรศัพท์จากคนส่งพัสดุเมื่อเราไม่อยู่บ้าน และสั่งฝากของไว้กับนิติบุคคล",
        durationLabel: "22 วินาที",
        color: "#D97706",
        lines: [
          { speaker: "Courier", gender: "male", text: "Hello, is this Ms. Ploy? I'm outside your condo with an express parcel from Flash Express.", th: "สวัสดีครับ คุณพลอยใช่ไหมครับ? ผมอยู่หน้าคอนโดเอาพัสดุด่วนจาก Flash Express มาส่งครับ" },
          { speaker: "Ploy", gender: "female", text: "Oh hi! I'm actually stuck in a meeting right now. Could you please leave it at the juristic office on the ground floor?", th: "อ๋อ สวัสดีค่ะ พอดีตอนนี้ติดประชุมอยู่เลย รบกวนฝากไว้ที่ห้องนิติบุคคลชั้น 1 ได้ไหมคะ?" },
          { speaker: "Courier", gender: "male", text: "No problem at all! It's already paid online, right? I'll snap a photo and send it to your chat once it's dropped off.", th: "ได้เลยครับ อันนี้จ่ายเงินออนไลน์มาแล้วใช่ไหมครับ? เดี๋ยววางเสร็จผมถ่ายรูปส่งเข้าแชตให้นะครับ" },
          { speaker: "Ploy", gender: "female", text: "Yes, already paid! Thanks a ton, I really appreciate it.", th: "ใช่ค่ะ จ่ายแล้วค่ะ ขอบคุณมากๆ เลยนะคะ" }
        ],
        vocab: [
          { word: "stuck in a meeting", th: "ติดประชุมอยู่" },
          { word: "juristic office", th: "สำนักงานนิติบุคคล" },
          { word: "snap a photo", th: "ถ่ายรูปส่งให้" }
        ],
        questions: [
          {
            q: "ทำไมคุณพลอยถึงลงมารับพัสดุเองไม่ได้?",
            options: ["อยู่ต่างจังหวัด", "กำลังติดประชุมอยู่", "กำลังอาบน้ำอยู่", "ติดรถติดบนทางด่วน"],
            answer: 1,
            explainTh: "คุณพลอยบอกว่า 'I'm actually stuck in a meeting right now.' ครับ"
          },
          {
            q: "คุณพลอยขอให้ไรเดอร์ฝากพัสดุไว้ที่ไหน?",
            options: ["ป้อมยามหน้าทางเข้า", "ห้องนิติบุคคลชั้น 1", "หน้าประตูห้องชั้น 5", "ร้านสะดวกซื้อข้างตึก"],
            answer: 1,
            explainTh: "'leave it at the juristic office on the ground floor' ครับ"
          },
          {
            q: "ไรเดอร์จะยืนยันการส่งพัสดุด้วยวิธีใด?",
            options: ["โทรกลับมาอีกครั้ง", "ถ่ายรูปส่งให้ทางแชต", "ให้เซ็นชื่อวันพรุ่งนี้", "ส่ง SMS รหัส OTP"],
            answer: 1,
            explainTh: "'I'll snap a photo and send it to your chat once it's dropped off.' ครับ"
          }
        ]
      },
      {
        id: "clip-en-interview",
        level: "B1",
        category: "ทำงาน & ออฟฟิศ",
        title: "คำถามสัมภาษณ์งานภาษาอังกฤษ (HR Screening)",
        subtitle: "ฝึกฟังการคุยกับ HR เรื่องจุดแข็ง ประสบการณ์ทำงาน และตารางนัดสัมภาษณ์รอบต่อไป",
        durationLabel: "28 วินาที",
        color: "#7C3AED",
        lines: [
          { speaker: "HR", gender: "female", text: "Thanks for joining the call today, Ken. Could you tell me why you're interested in joining our marketing team?", th: "ขอบคุณที่มาร่วมสัมภาษณ์วันนี้นะคะคุณเคน ช่วยเล่าหน่อยได้ไหมคะว่าทำไมถึงสนใจร่วมทีมการตลาดของเรา?" },
          { speaker: "Ken", gender: "male", text: "I've followed your campaigns for two years and love how creative they are. In my previous role, I grew our social engagement by forty percent.", th: "ผมติดตามแคมเปญของบริษัทมา 2 ปีแล้วและชอบความสร้างสรรค์มากครับ ในงานเดิมผมช่วยเพิ่มยอดการมีส่วนร่วมโซเชียลได้ถึง 40%" },
          { speaker: "HR", gender: "female", text: "That's really impressive! Our hiring manager would love to meet you next Tuesday at ten A.M. on Zoom. Does that work for you?", th: "น่าประทับใจมากเลยค่ะ หัวหน้าทีมอยากนัดคุยกับคุณวันอังคารหน้า 10 โมงเช้าทาง Zoom สะดวกไหมคะ?" },
          { speaker: "Ken", gender: "male", text: "Tuesday at ten works perfectly. I'll look out for the calendar invite!", th: "วันอังคารสิบโมงสะดวกมากเลยครับ เดี๋ยวผมรอรับปฏิทินนัดหมายนะครับ" }
        ],
        vocab: [
          { word: "previous role", th: "ตำแหน่งงานเดิม" },
          { word: "social engagement", th: "การมีส่วนร่วมบนโซเชียล" },
          { word: "calendar invite", th: "อีเมลนัดหมายในปฏิทิน" }
        ],
        questions: [
          {
            q: "ผลงานเด่นที่คุณเคนเล่าจากงานเดิมคืออะไร?",
            options: ["ลดต้นทุนบริษัทได้ 20%", "เพิ่มยอด Social Engagement ได้ 40%", "เปิดสาขาใหม่ 3 แห่ง", "พัฒนาแอปมือถือภายใน 2 เดือน"],
            answer: 1,
            explainTh: "'I grew our social engagement by forty percent.' ครับ"
          },
          {
            q: "HR นัดสัมภาษณ์รอบต่อไปกับหัวหน้าทีมวันและเวลาใด?",
            options: ["วันจันทร์หน้า 9:00 น.", "วันอังคารหน้า 10:00 น.", "วันพุธหน้า 14:00 น.", "วันศุกร์นี้ 10:00 น."],
            answer: 1,
            explainTh: "'next Tuesday at ten A.M. on Zoom.' ครับ"
          },
          {
            q: "การสัมภาษณ์รอบถัดไปจัดขึ้นในรูปแบบใด?",
            options: ["เดินทางไปที่ออฟฟิศ", "คุยโทรศัพท์มือถือ", "วิดีโอคอลผ่าน Zoom", "ทำแบบทดสอบออนไลน์อย่างเดียว"],
            answer: 2,
            explainTh: "'at ten A.M. on Zoom' ครับ"
          }
        ]
      },
      {
        id: "clip-en-train",
        level: "A2–B1",
        category: "ท่องเที่ยว & สนามบิน",
        title: "ถามทางเปลี่ยนสายรถไฟในลอนดอน (Subway Help)",
        subtitle: "ฝึกฟังการบอกทางเปลี่ยนสายรถไฟ นับจำนวนสถานี และดูป้ายทางออกให้ไม่หลง",
        durationLabel: "24 วินาที",
        color: "#0F766E",
        lines: [
          { speaker: "Tourist", gender: "female", text: "Excuse me, does this train go directly to the British Museum?", th: "ขอโทษนะคะ รถไฟขบวนนี้ไปพิพิธภัณฑ์บริติชโดยตรงเลยไหมคะ?" },
          { speaker: "Local", gender: "male", text: "Not directly, but it's super easy! Stay on this blue line for three stops and get off at Holborn station.", th: "ไม่ได้ตรงไปครับ แต่ง่ายมากเลย! นั่งสายสีน้ำเงินนี้ไปอีก 3 สถานีแล้วลงที่สถานีโฮลบอร์นครับ" },
          { speaker: "Local", gender: "male", text: "Once you take Exit Two, turn left at the coffee shop and walk straight for five minutes — you can't miss it.", th: "พอออกทางออกที่ 2 แล้วเลี้ยวซ้ายตรงร้านกาแฟ เดินตรงไปอีก 5 นาทีก็ถึงเลยครับ ไม่มีทางหลงแน่นอน" },
          { speaker: "Tourist", gender: "female", text: "Three stops to Holborn, then Exit Two and turn left. Got it, thank you!", th: "3 สถานีลงโฮลบอร์น ออกทางออก 2 แล้วเลี้ยวซ้าย เข้าใจแล้วค่ะ ขอบคุณมากนะคะ" }
        ],
        vocab: [
          { word: "three stops", th: "3 สถานี" },
          { word: "get off at", th: "ลงรถที่สถานี..." },
          { word: "you can't miss it", th: "หาเจอง่ายมาก ไม่มีทางพลาด" }
        ],
        questions: [
          {
            q: "นักท่องเที่ยวต้องนั่งรถไฟสายสีน้ำเงินต่อไปอีกกี่สถานี?",
            options: ["1 สถานี", "2 สถานี", "3 สถานี", "5 สถานี"],
            answer: 2,
            explainTh: "'Stay on this blue line for three stops' ครับ"
          },
          {
            q: "เมื่อถึงสถานี Holborn ต้องออกทางออกหมายเลขอะไร?",
            options: ["Exit 1", "Exit 2", "Exit 3", "Exit 4"],
            answer: 1,
            explainTh: "'Once you take Exit Two, turn left at the coffee shop' ครับ"
          },
          {
            q: "หลังจากออกจากสถานีแล้วต้องเดินต่อประมาณกี่นาที?",
            options: ["2 นาที", "5 นาที", "15 นาที", "20 นาที"],
            answer: 1,
            explainTh: "'walk straight for five minutes' ครับ"
          }
        ]
      },
      {
        id: "clip-en-gym",
        level: "B1",
        category: "ชีวิตประจำวัน",
        title: "สมัครสมาชิกฟิตเนส & โปรทดลองฟรี (FitZone Club)",
        subtitle: "ฝึกฟังเงื่อนไขราคาสมาชิกรายเดือน เวลาเปิดปิด และคลาสออกกำลังกายฟรี",
        durationLabel: "25 วินาที",
        color: "#EA580C",
        lines: [
          { speaker: "Staff", gender: "female", text: "Welcome to FitZone! Are you looking for a monthly membership or a day pass?", th: "ยินดีต้อนรับสู่ฟิตโซนค่ะ สนใจสมัครสมาชิกรายเดือนหรือบัตรรายวันดีคะ?" },
          { speaker: "Visitor", gender: "male", text: "I live nearby, so I'm thinking about a monthly plan. Do you include yoga or cycling classes in the price?", th: "ผมอยู่แถวนี้เลยคิดว่าจะสมัครรายเดือนครับ ราคาเนี่ยรวมคลาสโยคะกับปั่นจักรยานด้วยไหมครับ?" },
          { speaker: "Staff", gender: "female", text: "Yes! Our standard plan is twelve hundred baht per month with unlimited classes, and we're open from six A.M. to eleven P.M. daily.", th: "รวมค่ะ แพ็กเกจมาตรฐานเดือนละ 1,200 บาท เข้าคลาสได้ไม่จำกัด เปิดทุกวัน 6 โมงเช้าถึง 5 ทุ่มค่ะ" },
          { speaker: "Staff", gender: "female", text: "If you sign up this week, we'll also give you two free sessions with a personal trainer!", th: "ถ้าสมัครสัปดาห์นี้ เราแถมเทรนเนอร์ส่วนตัวให้ฟรีอีก 2 ครั้งด้วยนะคะ!" }
        ],
        vocab: [
          { word: "day pass", th: "บัตรเล่นรายวัน" },
          { word: "unlimited classes", th: "เข้าคลาสได้ไม่จำกัด" },
          { word: "personal trainer", th: "เทรนเนอร์ส่วนตัว" }
        ],
        questions: [
          {
            q: "ค่าสมาชิกรายเดือนแบบมาตรฐานราคาเท่าไหร่?",
            options: ["900 บาท/เดือน", "1,200 บาท/เดือน", "1,500 บาท/เดือน", "2,000 บาท/เดือน"],
            answer: 1,
            explainTh: "'twelve hundred baht per month' = 1,200 บาทต่อเดือนครับ"
          },
          {
            q: "ฟิตเนสเปิดให้บริการตั้งแต่กี่โมงถึงกี่โมง?",
            options: ["7:00 – 21:00 น.", "6:00 – 23:00 น.", "เปิด 24 ชั่วโมง", "8:00 – 22:00 น."],
            answer: 1,
            explainTh: "'open from six A.M. to eleven P.M. daily.' ครับ"
          },
          {
            q: "หากสมัครภายในสัปดาห์นี้จะได้รับสิทธิพิเศษอะไร?",
            options: ["ลดราคา 50% เดือนแรก", "แถมฟรีเทรนเนอร์ส่วนตัว 2 ครั้ง", "แถมกระเป๋าฟิตเนส", "ฟรีค่าจอดรถ 1 ปี"],
            answer: 1,
            explainTh: "'two free sessions with a personal trainer!' ครับ"
          }
        ]
      }
    ],
    zh: [
      {
        id: "clip-zh-tea",
        level: "HSK 1",
        category: "ชีวิตประจำวัน",
        title: "点珍珠奶茶 (สั่งชานมไข่มุกที่เซี่ยงไฮ้)",
        subtitle: "ฟังบทสนทนาจริงในร้านชานม จับคำสั่งหวานน้อย ไม่ใส่น้ำแข็ง และราคา",
        durationLabel: "20 วินาที",
        color: "#E11D48",
        lines: [
          { speaker: "店员", gender: "female", text: "你好！欢迎光临，请问今天想喝什么？", pinyin: "Nǐ hǎo! Huānyíng guānglín, qǐngwèn jīntiān xiǎng hē shénme?", th: "สวัสดีค่ะ ยินดีต้อนรับ วันนี้รับเครื่องดื่มอะไรดีคะ?" },
          { speaker: "顾客", gender: "male", text: "我要一杯大杯珍珠奶茶，少糖，去冰。", pinyin: "Wǒ yào yì bēi dàbēi zhēnzhū nǎichá, shǎotáng, qùbīng.", th: "ผมเอาชานมไข่มุกแก้วใหญ่ 1 แก้ว หวานน้อย ไม่ใส่น้ำแข็งครับ" },
          { speaker: "店员", gender: "female", text: "好的，一共二十二块钱，请扫码付款。", pinyin: "Hǎo de, yígòng èrshí'èr kuài qián, qǐng sǎomǎ fùkuǎn.", th: "ได้เลยค่ะ ทั้งหมด 22 หยวน เชิญสแกนจ่ายเงินค่ะ" }
        ],
        vocab: [
          { word: "珍珠奶茶", pinyin: "zhēnzhū nǎichá", th: "ชานมไข่มุก" },
          { word: "少糖", pinyin: "shǎotáng", th: "หวานน้อย" },
          { word: "去冰", pinyin: "qùbīng", th: "ไม่ใส่น้ำแข็ง" }
        ],
        questions: [
          {
            q: "ลูกค้าสั่งชานมไข่มุกแบบไหน?",
            options: ["แก้วเล็ก หวานมาก น้ำแข็งเยอะ", "แก้วใหญ่ หวานน้อย ไม่ใส่น้ำแข็ง", "แก้วกลาง ไม่หวาน ร้อน", "กาแฟเย็น 2 แก้ว"],
            answer: 1,
            explainTh: "ลูกค้าสั่ง '大杯珍珠奶茶，少糖，去冰' = แก้วใหญ่ หวานน้อย ไม่ใส่น้ำแข็งครับ"
          },
          {
            q: "ราคาทั้งหมดกี่หยวน?",
            options: ["12 หยวน", "20 หยวน", "22 หยวน", "32 หยวน"],
            answer: 2,
            explainTh: "พนักงานพูดว่า '一共二十二块钱' (22 หยวน) ครับ"
          }
        ]
      },
      {
        id: "clip-zh-station",
        level: "HSK 2",
        category: "ท่องเที่ยว & เดินทาง",
        title: "高铁站广播 (ประกาศสถานีรถไฟความเร็วสูง)",
        subtitle: "ฝึกฟังประกาศรถไฟจีน จับหมายเลขขบวน ช่องตรวจตั๋ว และเวลาออกเดินทาง",
        durationLabel: "22 วินาที",
        color: "#2563EB",
        lines: [
          { speaker: "广播", gender: "female", text: "各位旅客请注意，开往上海的G218次列车现在开始检票。", pinyin: "Gèwèi lǚkè qǐng zhùyì, kāiwǎng Shànghǎi de G218 cì lièchē xiànzài kāishǐ jiǎnpiào.", th: "ผู้โดยสารทุกท่านโปรดทราบ รถไฟขบวน G218 มุ่งหน้าเซี่ยงไฮ้เริ่มเปิดตรวจตั๋วแล้ว" },
          { speaker: "广播", gender: "female", text: "请您带好护照和车票，到六号检票口排队上车。", pinyin: "Qǐng nín dài hǎo hùzhào hé chēpiào, dào liù hào jiǎnpiàokǒu páiduì shàngchē.", th: "กรุณาเตรียมพาสปอร์ตและตั๋ว ไปเข้าแถวขึ้นรถที่ช่องตรวจตั๋วหมายเลข 6" },
          { speaker: "广播", gender: "female", text: "列车将于上午十点三十分准时发车，祝您旅途愉快。", pinyin: "Lièchē jiāng yú shàngwǔ shí diǎn sānshí fēn zhǔnshí fāchē, zhù nín lǚtú yúkuài.", th: "รถไฟจะออกเดินทางตรงเวลา 10:30 น. ขอให้เดินทางโดยสวัสดิภาพ" }
        ],
        vocab: [
          { word: "检票口", pinyin: "jiǎnpiàokǒu", th: "ช่องตรวจตั๋ว" },
          { word: "排队", pinyin: "páiduì", th: "เข้าแถว" },
          { word: "准时", pinyin: "zhǔnshí", th: "ตรงเวลา" }
        ],
        questions: [
          {
            q: "รถไฟขบวน G218 กำลังจะเดินทางไปที่เมืองไหน?",
            options: ["ปักกิ่ง", "เซี่ยงไฮ้", "กวางโจว", "เฉิงตู"],
            answer: 1,
            explainTh: "ประกาศแจ้งว่า '开往上海的G218次列车' (มุ่งหน้าเซี่ยงไฮ้) ครับ"
          },
          {
            q: "ผู้โดยสารต้องไปเข้าแถวที่ช่องตรวจตั๋วหมายเลขอะไร?",
            options: ["ช่อง 2", "ช่อง 4", "ช่อง 6", "ช่อง 8"],
            answer: 2,
            explainTh: "'到六号检票口排队上车' = ช่องตรวจตั๋วหมายเลข 6 ครับ"
          },
          {
            q: "รถไฟจะออกเดินทางเวลาใด?",
            options: ["10:00 น.", "10:30 น.", "11:30 น.", "12:30 น."],
            answer: 1,
            explainTh: "'上午十点三十分' = 10 โมง 30 นาทีครับ"
          }
        ]
      },
      {
        id: "clip-zh-hotpot",
        level: "HSK 2–3",
        category: "ร้านอาหาร & โทรศัพท์",
        title: "电话订座 (โทรจองโต๊ะร้านหม้อไฟ)",
        subtitle: "ฝึกฟังบทสนทนาทางโทรศัพท์ จับจำนวนคน เวลาจอง และน้ำซุปที่ลูกค้าขอ",
        durationLabel: "22 วินาที",
        color: "#D97706",
        lines: [
          { speaker: "服务员", gender: "female", text: "喂，你好！这里是老北京火锅店，请问需要订座吗？", pinyin: "Wéi, nǐ hǎo! Zhèlǐ shì Lǎo Běijīng huǒguōdiàn, qǐngwèn xūyào dìngzuò ma?", th: "ฮัลโหล สวัสดีค่ะ ร้านหม้อไฟเหล่าเป่ยจิงค่ะ ต้องการจองโต๊ะไหมคะ?" },
          { speaker: "顾客", gender: "male", text: "你好，我想预订今天晚上七点钟的桌子，一共四个人。", pinyin: "Nǐ hǎo, wǒ xiǎng yùdìng jīntiān wǎnshang qī diǎnzhōng de zhuōzi, yígòng sì gè rén.", th: "สวัสดีครับ ขอจองโต๊ะคืนนี้เวลา 1 ทุ่ม ทั้งหมด 4 คนครับ" },
          { speaker: "顾客", gender: "male", text: "对了，我们有朋友不吃辣，可以准备清汤锅吗？", pinyin: "Duìle, wǒmen yǒu péngyou bù chī là, kěyǐ zhǔnbèi qīngtāngguō ma?", th: "อ้อ เพื่อนเราไม่กินเผ็ด ช่วยเตรียมหม้อซุปใส (ไม่เผ็ด) ให้ได้ไหมครับ?" }
        ],
        vocab: [
          { word: "订座", pinyin: "dìngzuò", th: "จองโต๊ะ" },
          { word: "火锅店", pinyin: "huǒguōdiàn", th: "ร้านหม้อไฟ" },
          { word: "清汤锅", pinyin: "qīngtāngguō", th: "หม้อซุปใส (ไม่เผ็ด)" }
        ],
        questions: [
          {
            q: "ลูกค้าจองโต๊ะสำหรับกี่คน และเวลาใด?",
            options: ["2 คน ตอน 6 โมงเย็น", "4 คน ตอน 1 ทุ่ม", "4 คน ตอน 2 ทุ่ม", "6 คน ตอน 1 ทุ่ม"],
            answer: 1,
            explainTh: "'今天晚上七点钟... 一共四个人' = คืนนี้ 1 ทุ่ม 4 คนครับ"
          },
          {
            q: "ลูกค้าขอให้ร้านเตรียมน้ำซุปแบบไหนเป็นพิเศษ?",
            options: ["หม้อหมาล่าเผ็ดพิเศษ", "หม้อซุปใสไม่เผ็ด", "หม้อซุปมะเขือเทศ", "หม้อซุปเห็ด"],
            answer: 1,
            explainTh: "เพราะมีเพื่อนไม่กินเผ็ด จึงขอ '清汤锅' (ซุปใสไม่เผ็ด) ครับ"
          }
        ]
      },
      {
        id: "clip-zh-weather",
        level: "HSK 3",
        category: "ข่าวสั้น & สภาพอากาศ",
        title: "北京周末天气 (พยากรณ์อากาศสุดสัปดาห์)",
        subtitle: "ฝึกฟังข่าวพยากรณ์อากาศสั้นๆ แยกความต่างระหว่างวันเสาร์กับวันอาทิตย์",
        durationLabel: "20 วินาที",
        color: "#0F766E",
        lines: [
          { speaker: "播音员", gender: "male", text: "大家好，现在为您播报北京周末天气预报。", pinyin: "Dàjiā hǎo, xiànzài wèi nín bōbào Běijīng zhōumò tiānqì yùbào.", th: "สวัสดีครับ ขอรายงานพยากรณ์อากาศสุดสัปดาห์กรุงปักกิ่ง" },
          { speaker: "播音员", gender: "male", text: "星期六天气晴朗，气温二十二度，非常适合去公园散步。", pinyin: "Xīngqīliù tiānqì qínglǎng, qìwēn èrshí'èr dù, fēicháng shìhé qù gōngyuán sànbù.", th: "วันเสาร์อากาศแจ่มใส อุณหภูมิ 22 องศา เหมาะมากสำหรับการไปเดินเล่นสวนสาธารณะ" },
          { speaker: "播音员", gender: "male", text: "但是星期天下午会下雨，而且风比较大，出门请记得带伞。", pinyin: "Dànshì xīngqītiān xiàwǔ huì xiàyǔ, érqiě fēng bǐjiào dà, chūmén qǐng jìde dài sǎn.", th: "แต่วันอาทิตย์ช่วงบ่ายจะมีฝนตกและลมแรง ออกจากบ้านอย่าลืมพกร่มนะครับ" }
        ],
        vocab: [
          { word: "天气预报", pinyin: "tiānqì yùbào", th: "พยากรณ์อากาศ" },
          { word: "晴朗", pinyin: "qínglǎng", th: "อากาศแจ่มใส" },
          { word: "带伞", pinyin: "dài sǎn", th: "พกร่ม" }
        ],
        questions: [
          {
            q: "อากาศวันเสาร์ที่ปักกิ่งเป็นอย่างไร?",
            options: ["ฝนตกหนักทั้งวัน", "อากาศแจ่มใส 22 องศา", "หิมะตกหนาวมาก", "ลมแรงและมีหมอก"],
            answer: 1,
            explainTh: "'星期六天气晴朗，气温二十二度' = วันเสาร์แจ่มใส 22 องศาครับ"
          },
          {
            q: "วันอาทิตย์บ่ายผู้ประกาศเตือนให้พกอะไรออกจากบ้าน?",
            options: ["พาสปอร์ต", "ร่ม (伞)", "แว่นกันแดด", "น้ำดื่ม"],
            answer: 1,
            explainTh: "'星期天下午会下雨... 出门请记得带伞' = อย่าลืมพกร่มครับ"
          }
        ]
      },
      {
        id: "clip-zh-milktea",
        level: "HSK 1–2",
        category: "ชีวิตประจำวัน",
        title: "点珍珠奶茶 (สั่งชานมไข่มุกที่ร้าน)",
        subtitle: "ฝึกฟังการสั่งไซส์แก้ว ความหวาน น้ำแข็ง และวิธีสแกนจ่ายเงินในร้านเครื่องดื่มจีน",
        durationLabel: "22 วินาที",
        color: "#0D9488",
        lines: [
          { speaker: "店员", gender: "female", text: "你好，欢迎光临！请问想喝点儿什么？", pinyin: "Nǐ hǎo, huānyíng guānglín! Qǐngwèn xiǎng hē diǎnr shénme?", th: "สวัสดีค่ะ ยินดีต้อนรับค่ะ วันนี้อยากดื่มอะไรดีคะ?" },
          { speaker: "顾客", gender: "male", text: "我要一杯大杯的珍珠奶茶，麻烦少糖、少冰。", pinyin: "Wǒ yào yì bēi dàbēi de zhēnzhū nǎichá, máfan shǎotáng, shǎobīng.", th: "ผมขอชานมไข่มุกแก้วใหญ่ 1 แก้วครับ รบกวนขอหวานน้อย น้ำแข็งน้อยนะ" },
          { speaker: "店员", gender: "female", text: "好的，大杯珍珠奶茶少糖少冰，一共十八块钱。请问需要打包带走吗？", pinyin: "Hǎode, dàbēi zhēnzhū nǎichá shǎotáng shǎobīng, yígòng shíbā kuài qián. Qǐngwèn xūyào dǎbāo dàizǒu ma?", th: "ได้ค่ะ ชานมไข่มุกแก้วใหญ่หวานน้อยน้ำแข็งน้อย ทั้งหมด 18 หยวนค่ะ รับกลับบ้านไหมคะ?" },
          { speaker: "顾客", gender: "male", text: "对，带走。我用微信扫码支付。", pinyin: "Duì, dàizǒu. Wǒ yòng Wēixìn sǎomǎ zhīfù.", th: "ครับ เอากลับบ้าน ผมสแกนจ่ายด้วย WeChat นะครับ" }
        ],
        vocab: [
          { word: "少糖少冰", pinyin: "shǎotáng shǎobīng", th: "หวานน้อย น้ำแข็งน้อย" },
          { word: "打包带走", pinyin: "dǎbāo dàizǒu", th: "ห่อกลับบ้าน" },
          { word: "扫码支付", pinyin: "sǎomǎ zhīfù", th: "สแกน QR จ่ายเงิน" }
        ],
        questions: [
          {
            q: "ลูกค้าสั่งชานมไข่มุกแบบใด?",
            options: ["แก้วเล็ก หวานปกติ", "แก้วใหญ่ หวานน้อย น้ำแข็งน้อย", "แก้วกลาง ไม่ใส่น้ำแข็ง", "แก้วใหญ่ เพิ่มไข่มุกสองเท่า"],
            answer: 1,
            explainTh: "'大杯的珍珠奶茶，麻烦少糖、少冰' = แก้วใหญ่ หวานน้อย น้ำแข็งน้อยครับ"
          },
          {
            q: "ชานมแก้วนี้ราคาทั้งหมดกี่หยวน?",
            options: ["12 หยวน", "15 หยวน", "18 หยวน", "28 หยวน"],
            answer: 2,
            explainTh: "'一共十八块钱' = ทั้งหมด 18 หยวนครับ"
          },
          {
            q: "ลูกค้าชำระเงินด้วยวิธีใด?",
            options: ["เงินสด", "บัตรเครดิต", "สแกนจ่าย WeChat", "คูปองฟรี"],
            answer: 2,
            explainTh: "'我用微信扫码支付' = สแกนจ่ายด้วย WeChat ครับ"
          }
        ]
      },
      {
        id: "clip-zh-subway",
        level: "HSK 2",
        category: "ท่องเที่ยว & เดินทาง",
        title: "坐地铁去天安门 (นั่งรถไฟใต้ดินเปลี่ยนสาย)",
        subtitle: "ฝึกฟังการถามสายรถไฟ จำนวนสถานีที่ต้องนั่ง และป้ายเปลี่ยนสายในปักกิ่ง",
        durationLabel: "24 วินาที",
        color: "#2563EB",
        lines: [
          { speaker: "游客", gender: "female", text: "请问，去天安门坐几号线地铁？", pinyin: "Qǐngwèn, qù Tiān'ānmén zuò jǐ hào xiàn dìtiě?", th: "ขอโทษนะคะ ไปจัตุรัสเทียนอันเหมินต้องนั่งรถไฟใต้ดินสายไหนคะ?" },
          { speaker: "工作人员", gender: "male", text: "您先坐二号线，坐三站以后在建国门站下车。", pinyin: "Nín xiān zuò èr hào xiàn, zuò sān zhàn yǐhòu zài Jiànguómén zhàn xiàchē.", th: "คุณนั่งสาย 2 ไปก่อนครับ นั่งไป 3 สถานีแล้วลงที่สถานีเจี้ยนกั๋วเหมิน" },
          { speaker: "工作人员", gender: "male", text: "然后在那里换乘一号线，再坐两站就到天安门东站了。", pinyin: "Ránhòu zài nàlǐ huànchéng yī hào xiàn, zài zuò liǎng zhàn jiù dào Tiān'ānmén Dōng zhàn le.", th: "จากนั้นเปลี่ยนไปขึ้นสาย 1 ตรงนั้น นั่งต่ออีก 2 สถานีก็ถึงสถานีเทียนอันเหมินตะวันออกแล้วครับ" },
          { speaker: "游客", gender: "female", text: "太清楚了，谢谢您！", pinyin: "Tài qīngchu le, xièxie nín!", th: "ชัดเจนมากเลยค่ะ ขอบคุณมากนะคะ!" }
        ],
        vocab: [
          { word: "几号线", pinyin: "jǐ hào xiàn", th: "รถไฟสายที่เท่าไหร่" },
          { word: "换乘", pinyin: "huànchéng", th: "เปลี่ยนสายรถไฟ" },
          { word: "下车", pinyin: "xiàchē", th: "ลงรถ" }
        ],
        questions: [
          {
            q: "นักท่องเที่ยวต้องเริ่มนั่งรถไฟใต้ดินสายใดก่อน?",
            options: ["สาย 1", "สาย 2", "สาย 3", "สาย 5"],
            answer: 1,
            explainTh: "'您先坐二号线' = เริ่มนั่งสาย 2 ก่อนครับ"
          },
          {
            q: "หลังจากเปลี่ยนเป็นสาย 1 แล้ว ต้องนั่งต่ออีกกี่สถานี?",
            options: ["1 สถานี", "2 สถานี", "3 สถานี", "4 สถานี"],
            answer: 1,
            explainTh: "'换乘一号线，再坐两站就到天安门东站了' = นั่งต่ออีก 2 สถานีครับ"
          }
        ]
      },
      {
        id: "clip-zh-hotel",
        level: "HSK 2–3",
        category: "ท่องเที่ยว & โรงแรม",
        title: "酒店办理入住 (เช็กอินโรงแรม & อาหารเช้า)",
        subtitle: "ฝึกฟังพนักงานโรงแรมแจ้งเลขห้อง เวลาอาหารเช้า และเวลาเช็กเอาต์",
        durationLabel: "25 วินาที",
        color: "#7C3AED",
        lines: [
          { speaker: "前台", gender: "female", text: "您好，请问您有预订房间吗？请出示您的护照。", pinyin: "Nín hǎo, qǐngwèn nín yǒu yùdìng fángjiān ma? Qǐng chūshì nín de hùzhào.", th: "สวัสดีค่ะ ไม่ทราบว่าจองห้องไว้ไหมคะ? ขอชมหนังสือเดินทางหน่อยค่ะ" },
          { speaker: "客人", gender: "male", text: "有的，我预订了一间双人房，住两个晚上。请问包含早餐吗？", pinyin: "Yǒu de, wǒ yùdìng le yì jiān shuāngrénfáng, zhù liǎng gè wǎnshang. Qǐngwèn bāohán zǎocān ma?", th: "จองไว้ครับ จองห้องเตียงคู่ 1 ห้อง พัก 2 คืน รวมอาหารเช้าไหมครับ?" },
          { speaker: "前台", gender: "female", text: "包含两份免费早餐，时间是早上七点到九点半，在三楼餐厅。", pinyin: "Bāohán liǎng fèn miǎnfèi zǎocān, shíjiān shì zǎoshang qī diǎn dào jiǔ diǎn bàn, zài sān lóu cāntīng.", th: "รวมอาหารเช้าฟรี 2 ที่ค่ะ เวลา 7:00 ถึง 9:30 น. ที่ห้องอาหารชั้น 3 ค่ะ" },
          { speaker: "前台", gender: "female", text: "这是您的房卡，八零六号房。退房时间是中午十二点以前。", pinyin: "Zhè shì nín de fángkǎ, bā líng liù hào fáng. Tuìfáng shíjiān shì zhōngwǔ shí'èr diǎn yǐqián.", th: "นี่คีย์การ์ดห้อง 806 ค่ะ เวลาเช็กเอาต์คือไม่เกินเที่ยงวันนะคะ" }
        ],
        vocab: [
          { word: "预订", pinyin: "yùdìng", th: "จองล่วงหน้า" },
          { word: "免费早餐", pinyin: "miǎnfèi zǎocān", th: "อาหารเช้าฟรี" },
          { word: "退房", pinyin: "tuìfáng", th: "เช็กเอาต์" }
        ],
        questions: [
          {
            q: "อาหารเช้าของโรงแรมเปิดให้บริการกี่โมงและอยู่ชั้นไหน?",
            options: ["6:30–9:00 ชั้น 1", "7:00–9:30 ชั้น 3", "7:30–10:00 ชั้น 2", "8:00–10:30 ชั้น 8"],
            answer: 1,
            explainTh: "'早上七点到九点半，在三楼餐厅' = 7:00 ถึง 9:30 น. ชั้น 3 ครับ"
          },
          {
            q: "แขกได้พักห้องหมายเลขอะไร?",
            options: ["ห้อง 608", "ห้อง 806", "ห้อง 306", "ห้อง 812"],
            answer: 1,
            explainTh: "'八零六号房' = ห้อง 806 ครับ"
          },
          {
            q: "โรงแรมกำหนดให้เช็กเอาต์ก่อนกี่โมง?",
            options: ["10:00 น.", "11:00 น.", "12:00 น. (เที่ยงวัน)", "14:00 น."],
            answer: 2,
            explainTh: "'退房时间是中午十二点以前' = ก่อนเที่ยง 12:00 น. ครับ"
          }
        ]
      },
      {
        id: "clip-zh-hospital",
        level: "HSK 2–3",
        category: "สุขภาพ & คลินิก",
        title: "看医生拿药 (หาหมอเมื่อเป็นหวัดมีไข้)",
        subtitle: "ฝึกฟังการบอกอาการป่วย คำวินิจฉัยของหมอ และวิธีทานยาวันละกี่ครั้ง",
        durationLabel: "24 วินาที",
        color: "#DC2626",
        lines: [
          { speaker: "医生", gender: "male", text: "你好，请问哪里不舒服？", pinyin: "Nǐ hǎo, qǐngwèn nǎlǐ bù shūfu?", th: "สวัสดีครับ ไม่สบายตรงไหนครับ?" },
          { speaker: "病人", gender: "female", text: "医生，我从昨天晚上开始头疼、发烧，还有点儿咳嗽。", pinyin: "Yīshēng, wǒ cóng zuótiān wǎnshang kāishǐ tóuténg, fāshāo, hái yǒudiǎnr késou.", th: "คุณหมอคะ หนูเริ่มปวดหัว มีไข้ แล้วก็ไอนิดหน่อยตั้งแต่เมื่อคืนค่ะ" },
          { speaker: "医生", gender: "male", text: "别担心，只是普通感冒。我给你开点儿药，每天吃三次，饭后吃两片。", pinyin: "Bié dānxīn, zhǐshì pǔtōng gǎnmào. Wǒ gěi nǐ kāi diǎnr yào, měitiān chī sān cì, fànhòu chī liǎng piàn.", th: "ไม่ต้องกังวลครับ เป็นแค่หวัดธรรมดา หมอจัดยาให้ทานวันละ 3 ครั้ง หลังอาหารครั้งละ 2 เม็ดนะ" },
          { speaker: "医生", gender: "male", text: "这几天记得多喝热水，好好休息。", pinyin: "Zhè jǐ tiān jìde duō hē rèshuǐ, hǎohao xiūxi.", th: "ช่วงนี้อย่าลืมดื่มน้ำอุ่นเยอะๆ แล้วก็พักผ่อนให้เต็มที่นะครับ" }
        ],
        vocab: [
          { word: "发烧", pinyin: "fāshāo", th: "มีไข้ / ตัวร้อน" },
          { word: "饭后", pinyin: "fànhòu", th: "หลังอาหาร" },
          { word: "多喝热水", pinyin: "duō hē rèshuǐ", th: "ดื่มน้ำอุ่น/น้ำร้อนเยอะๆ" }
        ],
        questions: [
          {
            q: "คนไข้เริ่มมีอาการไม่สบายตั้งแต่เมื่อไหร่?",
            options: ["เมื่อเช้านี้", "เมื่อคืนวาน", "สามวันก่อน", "สัปดาห์ที่แล้ว"],
            answer: 1,
            explainTh: "'从昨天晚上开始头疼、发烧' = ตั้งแต่เมื่อคืนวานครับ"
          },
          {
            q: "คุณหมอสั่งให้ทานยาอย่างไร?",
            options: ["วันละ 2 ครั้ง ก่อนอาหาร", "วันละ 3 ครั้ง หลังอาหารครั้งละ 2 เม็ด", "วันละ 1 ครั้ง ก่อนนอน", "วันละ 3 ครั้ง ก่อนอาหารครั้งละ 1 เม็ด"],
            answer: 1,
            explainTh: "'每天吃三次，饭后吃两片' = วันละ 3 ครั้ง หลังอาหารครั้งละ 2 เม็ดครับ"
          }
        ]
      },
      {
        id: "clip-zh-office",
        level: "HSK 3",
        category: "ทำงาน & ออฟฟิศ",
        title: "安排明天的会议 (เลื่อนนัดประชุมในออฟฟิศ)",
        subtitle: "ฝึกฟังการเปลี่ยนเวลาและห้องประชุมในที่ทำงานจีน ซึ่งเป็นแนวข้อสอบ HSK 3 ตัวจริง!",
        durationLabel: "23 วินาที",
        color: "#0284C7",
        lines: [
          { speaker: "同事小王", gender: "male", text: "小李，通知你一下，明天上午的会议时间改了。", pinyin: "Xiǎo Lǐ, tōngzhī nǐ yíxià, míngtiān shàngwǔ de huìyì shíjiān gǎi le.", th: "เสี่ยวหลี่ แจ้งหน่อยนะ เวลาประชุมเช้าพรุ่งนี้เปลี่ยนแล้ว" },
          { speaker: "小李", gender: "female", text: "啊？不是九点在二楼会议室吗？改成几点了？", pinyin: "A? Bú shì jiǔ diǎn zài èr lóu huìyìshì ma? Gǎichéng jǐ diǎn le?", th: "อ้าว ไม่ใช่ 9 โมงที่ห้องประชุมชั้น 2 เหรอ? เปลี่ยนเป็นกี่โมงล่ะ?" },
          { speaker: "同事小王", gender: "male", text: "因为经理上午要去机场接客户，所以改成下午两点半，地点还是在二楼会议室。", pinyin: "Yīnwèi jīnglǐ shàngwǔ yào qù jīchǎng jiē kèhù, suǒyǐ gǎichéng xiàwǔ liǎng diǎn bàn, dìdiǎn háishì zài èr lóu huìyìshì.", th: "เพราะตอนเช้าผู้จัดการต้องไปรับลูกค้าที่สนามบิน เลยเลื่อนเป็นบ่าย 2 โมงครึ่ง สถานที่ยังเป็นที่ห้องประชุมชั้น 2 เหมือนเดิมนะ" },
          { speaker: "小李", gender: "female", text: "好的，收到！我正好可以把报告再检查一遍。", pinyin: "Hǎode, shōudào! Wǒ zhènghǎo kěyǐ bǎ bàogào zài jiǎnchá yí biàn.", th: "โอเค รับทราบเลย! พอดีฉันจะได้ตรวจรายงานอีกรอบด้วย" }
        ],
        vocab: [
          { word: "通知", pinyin: "tōngzhī", th: "แจ้งให้ทราบ" },
          { word: "接客户", pinyin: "jiē kèhù", th: "ไปรับลูกค้า" },
          { word: "检查一遍", pinyin: "jiǎnchá yí biàn", th: "ตรวจสอบซ้ำอีกรอบ" }
        ],
        questions: [
          {
            q: "ทำไมจึงต้องเลื่อนเวลาประชุมของวันพรุ่งนี้?",
            options: ["ห้องประชุมชั้น 2 ปิดซ่อม", "ผู้จัดการต้องไปรับลูกค้าที่สนามบิน", "เสี่ยวหลี่ยังทำรายงานไม่เสร็จ", "ฝนตกหนักไฟดับ"],
            answer: 1,
            explainTh: "'因为经理上午要去机场接客户' = ผู้จัดการต้องไปรับลูกค้าที่สนามบินครับ"
          },
          {
            q: "การประชุมถูกเลื่อนไปเป็นกี่โมงและจัดที่ห้องไหน?",
            options: ["บ่าย 2:00 น. ชั้น 3", "บ่าย 2:30 น. ชั้น 2", "เช้า 10:30 น. ชั้น 2", "บ่าย 3:30 น. ชั้น 1"],
            answer: 1,
            explainTh: "'改成下午两点半，地点还是在二楼会议室' = บ่าย 2 โมงครึ่ง ชั้น 2 เหมือนเดิมครับ"
          }
        ]
      },
      {
        id: "clip-zh-market",
        level: "HSK 2",
        category: "ชอปปิง & ต่อราคา",
        title: "在夜市买礼物 (ซื้อของฝากและต่อราคาตลาดกลางคืน)",
        subtitle: "ฝึกฟังการถามราคา การต่อรองแบบซื้อ 2 ชิ้นลดพิเศษ และจำนวนเงินที่ต้องจ่ายจริง",
        durationLabel: "22 วินาที",
        color: "#D97706",
        lines: [
          { speaker: "顾客", gender: "female", text: "老板，这个熊猫钥匙扣多少钱一个？", pinyin: "Lǎobǎn, zhège xióngmāo yàoshikòu duōshao qián yí gè?", th: "เถ้าแก่คะ พวงกุญแจแพนด้าอันนี้ราคาเท่าไหร่คะ?" },
          { speaker: "老板", gender: "male", text: "二十五块一个，质量特别好！买得多可以便宜点儿。", pinyin: "Èrshíwǔ kuài yí gè, zhìliàng tèbié hǎo! Mǎi de duō kěyǐ piányi diǎnr.", th: "อันละ 25 หยวนครับ งานดีมาก! ซื้อเยอะลดให้ได้หน่อยนะ" },
          { speaker: "顾客", gender: "female", text: "我要买四个送给泰国的朋友，八十块行不行？", pinyin: "Wǒ yào mǎi sì gè sònggěi Tàiguó de péngyou, bāshí kuài xíng bù xíng?", th: "หนูจะซื้อ 4 อันไปฝากเพื่อนที่ไทย 80 หยวนได้ไหมคะ?" },
          { speaker: "老板", gender: "male", text: "行，看你这么爽快，八十块成交！我帮你装进礼品袋里。", pinyin: "Xíng, kàn nǐ zhème shuǎngkuài, bāshí kuài chéngjiāo! Wǒ bāng nǐ zhuāng jìn lǐpǐndài lǐ.", th: "ได้เลย เห็นคุณซื้อไวคุยง่าย 80 หยวนตกลงครับ! เดี๋ยวใส่ถุงของขวัญให้เลย" }
        ],
        vocab: [
          { word: "钥匙扣", pinyin: "yàoshikòu", th: "พวงกุญแจ" },
          { word: "成交", pinyin: "chéngjiāo", th: "ตกลงซื้อขาย / ดีล!" },
          { word: "礼品袋", pinyin: "lǐpǐndài", th: "ถุงของขวัญ" }
        ],
        questions: [
          {
            q: "ราคาตั้งต้นของพวงกุญแจแพนด้า 1 อันคือกี่หยวน?",
            options: ["15 หยวน", "20 หยวน", "25 หยวน", "30 หยวน"],
            answer: 2,
            explainTh: "'二十五块一个' = อันละ 25 หยวนครับ"
          },
          {
            q: "สุดท้ายลูกค้าซื้อกี่อันและจ่ายไปทั้งหมดกี่หยวน?",
            options: ["3 อัน 60 หยวน", "4 อัน 80 หยวน", "4 อัน 100 หยวน", "5 อัน 90 หยวน"],
            answer: 1,
            explainTh: "'我要买四个... 八十块成交' = ซื้อ 4 อัน จ่าย 80 หยวนครับ"
          }
        ]
      }
    ]
  };
})();
