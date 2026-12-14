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
      }
    ]
  };
})();
