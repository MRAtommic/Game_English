(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  // Mode 1: Interactive Roleplay Simulator (v122 — 24 Full Scenarios x 6 Turns = 144 Partner Audio Clips)
  // Strictly separated by course: 12 EN + 12 ZH
  // Audio: assets/roleplay/audio/{id}-t{1..6}.mp3
  DATA.ROLEPLAY_SCENARIOS = [
    // ======================== EN 1: Coffee Shop Order (6 turns) ========================
    {
      id: "rp-en-coffee",
      lang: "en",
      level: "A1 • ชีวิตประจำวัน",
      accent: "#0F766E",
      titleEn: "Ordering at a Cafe",
      titleTh: "สั่งกาแฟที่คาเฟ่นิวยอร์ก",
      partnerName: "Maya",
      partnerRole: "บาริสต้า (Barista)",
      partnerVoice: "female",
      settingTh: "คุณเพิ่งเดินเข้าร้านกาแฟชื่อดังในนิวยอร์ก อยากสั่งกาแฟเย็น ขนม และสอบถาม Wi-Fi",
      turns: [
        {
          partnerText: "Hi there! Welcome to Sunny Brew. What can I get started for you today?",
          partnerTh: "สวัสดีค่ะ ยินดีต้อนรับสู่ Sunny Brew วันนี้รับอะไรดีคะ?",
          goalTh: "สั่งกาแฟลาเต้เย็น 1 แก้วแบบสุภาพ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Hi! Could I get an iced latte, please?", th: "สวัสดีครับ ขอลาเต้เย็นแก้วนึงครับ", tip: "ใช้ 'Could I get...' แทน 'I want...' ฟังดูเป็นมิตรและธรรมชาติมากครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "I'll have an iced latte, thanks.", th: "ขอเป็นลาเต้เย็นครับ ขอบคุณครับ", tip: "'I'll have...' เป็นประโยคสั่งเครื่องดื่มยอดฮิตในร้านคาเฟ่!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "One iced latte, please.", th: "ลาเต้เย็น 1 แก้วครับ", tip: "สั้น ชัด รอดแน่นอนครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Sure thing! Would you like medium or large? And any milk preference?",
          partnerTh: "ได้เลยค่ะ รับแก้วกลางหรือแก้วใหญ่คะ? แล้วอยากเลือกนมแบบไหนไหมคะ?",
          goalTh: "บอกขนาดแก้ว (กลาง) และเลือกนมโอ๊ต (oat milk)",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Medium with oat milk, please.", th: "แก้วกลางใส่นมโอ๊ตครับ", tip: "ใช้ 'with + ชนิดนม' ตรงสไตล์บาริสต้าเป๊ะ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Let's do a medium, and could you make it with oat milk?", th: "เอาแก้วกลางครับ ช่วยทำเป็นนมโอ๊ตให้หน่อยได้ไหมครับ", tip: "'Let's do...' และ 'make it with...' ธรรมชาติสุดๆ!", score: 100 },
            { style: "เอาตัวรอดง่ายๆ", text: "Medium size, oat milk please.", th: "ขนาดกลาง นมโอ๊ตครับ", tip: "สื่อสารเข้าใจ 100% ครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Got it! Would you like it for here or to go? We also have fresh croissants.",
          partnerTh: "รับทราบค่ะ ทานที่ร้านหรือรับกลับดีคะ? เรามีครัวซองต์อบใหม่ด้วยนะคะ",
          goalTh: "บอกว่ารับกลับบ้าน และสั่งครัวซองต์เพิ่ม 1 ชิ้น",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "To go, please. And I'll grab one croissant as well.", th: "รับกลับครับ แล้วขอครัวซองต์เพิ่มอีกชิ้นด้วยครับ", tip: "'to go' = รับกลับบ้าน, 'grab' = สั่งติดมือไปด้วย", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "To go, thanks! No food for me today.", th: "รับกลับครับ ขอบคุณครับ วันนี้ยังไม่รับขนมครับ", tip: "'No food for me today' ปฏิเสธได้นุ่มนวลมาก!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "To go, please. One croissant too.", th: "กลับบ้านครับ เอาครัวซองต์ 1 ชิ้นด้วย", tip: "ชัดเจน ครบถ้วนครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Got it! What name should I put on your order, and would you like napkins or a cup sleeve?",
          partnerTh: "รับทราบค่ะ ให้เขียนชื่ออะไรบนออเดอร์ดีคะ แล้วรับทิชชู่หรือปลอกสวมแก้วด้วยไหมคะ?",
          goalTh: "บอกชื่อเล่นของคุณและตอบเรื่องทิชชู่/ปลอกสวมแก้ว",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "The name is Alex, and a cup sleeve would be great, please!", th: "ชื่ออเล็กซ์ครับ ขอปลอกสวมแก้วด้วยจะดีมากเลยครับ!", tip: "'would be great' ฟังดูน่ารักและเจ้าของภาษาสุดๆ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Put it under Alex, and just a couple of napkins, thanks!", th: "ใส่ชื่ออเล็กซ์เลยครับ ขอทิชชู่สองสามแผ่นก็พอ ขอบคุณ!", tip: "'Put it under [ชื่อ]' = ใส่ชื่อนี้ได้เลย สไตล์อเมริกันแท้!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "My name is Alex. No napkins needed, thanks.", th: "ชื่อผมอเล็กซ์ครับ ไม่ต้องเอาทิชชู่ครับ ขอบคุณ", tip: "ชัดเจน เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Awesome, that comes to eight fifty. Would you like to pay by card or cash?",
          partnerTh: "เยี่ยมเลยค่ะ ทั้งหมด 8 ดอลลาร์ 50 เซนต์ จ่ายด้วยบัตรหรือเงินสดดีคะ?",
          goalTh: "บอกว่าจ่ายด้วยบัตร และขอใบเสร็จ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "I'll pay by card. Could I get a receipt, please?", th: "จ่ายด้วยบัตรครับ ขอใบเสร็จด้วยได้ไหมครับ", tip: "'receipt' อ่านว่า รี-ซีท (ตัว p ไม่ออกเสียงนะครับ!)", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Card is great. No receipt needed, thanks!", th: "จ่ายบัตรได้เลยครับ ไม่ต้องเอาใบเสร็จครับ ขอบคุณ!", tip: "'No receipt needed' สั้นและสุภาพมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "By card, please.", th: "จ่ายบัตรครับ", tip: "เข้าใจตรงกันทันทีครับ!", score: 85 }
          ]
        },
        {
          partnerText: "All set! Your order will be right up at the counter. Have a wonderful day!",
          partnerTh: "เรียบร้อยค่ะ ออเดอร์ของคุณจะเสิร์ฟที่เคาน์เตอร์สักครู่นะคะ ขอให้มีวันที่ดีค่ะ!",
          goalTh: "ขอบคุณและอวยพรกลับแบบเจ้าของภาษา",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you so much! You have a great day too.", th: "ขอบคุณมากครับ ขอให้มีวันที่ดีเช่นกันนะครับ", tip: "ปิดท้ายด้วย 'You have a great day too' อบอุ่นมากครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Thanks a lot! You too!", th: "ขอบคุณมากเลยครับ เช่นกันครับ!", tip: "สั้น จริงใจ และฝรั่งพูดบ่อยที่สุด!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you!", th: "ขอบคุณครับ!", tip: "สุภาพ ปลอดภัย ใช้ได้ทุกที่ครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== EN 2: Airport Immigration (6 turns) ========================
    {
      id: "rp-en-immigration",
      lang: "en",
      level: "A2 • ท่องเที่ยวต่างประเทศ",
      accent: "#2563EB",
      titleEn: "Airport Immigration",
      titleTh: "ผ่านด่าน ตม. สนามบินต่างประเทศ",
      partnerName: "Officer Grant",
      partnerRole: "เจ้าหน้าที่ ตม. (Immigration Officer)",
      partnerVoice: "male",
      settingTh: "คุณเพิ่งลงเครื่องที่สนามบินต่างประเทศ และกำลังตอบคำถามเจ้าหน้าที่ตรวจคนเข้าเมือง",
      turns: [
        {
          partnerText: "Next, please! May I see your passport and boarding pass?",
          partnerTh: "เชิญคนถัดไปครับ ขอดูพาสปอร์ตกับบอร์ดดิ้งพาสด้วยครับ",
          goalTh: "ยื่นเอกสารพร้อมพูดอย่างสุภาพ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Good morning! Here are my passport and boarding pass.", th: "สวัสดีตอนเช้าครับ นี่พาสปอร์ตกับบอร์ดดิ้งพาสของผมครับ", tip: "ใช้ 'Here are...' เมื่อยื่นของ 2 อย่างขึ้นไปครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Sure, here you go.", th: "ได้ครับ นี่ครับผม", tip: "'Here you go' ใช้เวลายื่นของ ธรรมชาติมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, here is my passport.", th: "ครับ นี่พาสปอร์ตของผมครับ", tip: "ชัดเจน รอดผ่านสบายครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Thank you. What is the purpose of your visit today?",
          partnerTh: "ขอบคุณครับ จุดประสงค์ในการเดินทางมาครั้งนี้คืออะไรครับ?",
          goalTh: "ตอบว่ามาท่องเที่ยวพักผ่อน",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "I'm here for sightseeing and a short vacation.", th: "ผมมาท่องเที่ยวและพักผ่อนระยะสั้นครับ", tip: "'sightseeing' + 'vacation' ชัดเจน ตม. ชอบมากครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "I'm just visiting on holiday.", th: "มาเที่ยวพักผ่อนครับ", tip: "สั้น ตรงประเด็น ใช้ได้ทั้ง holiday และ vacation!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Travel and tourism.", th: "มาท่องเที่ยวครับ", tip: "ตรงคำถาม เข้าใจทันทีครับ!", score: 85 }
          ]
        },
        {
          partnerText: "How long will you be staying, and where are you staying?",
          partnerTh: "จะพำนักอยู่นานกี่วัน และพักที่ไหนครับ?",
          goalTh: "บอกจำนวนวัน (5 วัน) และชื่อโรงแรมในเมือง",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "I'll be staying for five days at the Grand Central Hotel downtown.", th: "จะพัก 5 วันที่โรงแรมแกรนด์เซ็นทรัลในตัวเมืองครับ", tip: "ตอบครบทั้งระยะเวลาและที่พักในประโยคเดียว จบไวมาก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Five nights. I booked a hotel near the city center.", th: "ห้าคืนครับ ผมจองโรงแรมใกล้ใจกลางเมืองไว้", tip: "บอกเป็น 'nights' ก็ธรรมชาติมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Five days, at a hotel downtown.", th: "5 วันครับ พักที่โรงแรมในเมือง", tip: "ครบประเด็นหลักครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Are you traveling alone, and what do you do for a living back home?",
          partnerTh: "เดินทางมาคนเดียวหรือเปล่าครับ แล้วที่บ้านเกิดทำงานอาชีพอะไรครับ?",
          goalTh: "ตอบว่ามากับเพื่อน/คนเดียว และบอกอาชีพของคุณ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "I'm traveling solo this time, and I work as a designer back in Thailand.", th: "รอบนี้มาเที่ยวคนเดียวครับ ส่วนที่ไทยผมทำงานเป็นนักออกแบบครับ", tip: "'traveling solo' = เที่ยวคนเดียว, 'work as a...' = ทำงานเป็น...", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Yes, just me. I work at a tech company in Bangkok.", th: "ครับ มาคนเดียว ผมทำงานที่บริษัทเทคโนโลยีในกรุงเทพฯ ครับ", tip: "ตอบชัด มั่นใจ ไม่เกร็ง ผ่าน ตม. ง่ายมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "I travel alone. I am an office worker.", th: "มาคนเดียวครับ ผมเป็นพนักงานออฟฟิศครับ", tip: "สื่อสารเข้าใจ 100% ครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Do you have a return flight ticket and anything to declare?",
          partnerTh: "มีตั๋วเครื่องบินขากลับไหมครับ และมีสิ่งของต้องสำแดงไหม?",
          goalTh: "ยืนยันว่ามีตั๋วกลับวันอาทิตย์ และไม่มีของต้องสำแดง",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Yes, my return flight is on Sunday, and I have nothing to declare.", th: "มีครับ ไฟลต์ขากลับวันอาทิตย์ และไม่มีสิ่งของต้องสำแดงครับ", tip: "'I have nothing to declare' ประโยคทองที่ต้องจำทุกสนามบิน!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Yes, I fly back this Sunday. Nothing to declare.", th: "มีครับ บินกลับวันอาทิตย์นี้ ไม่มีของต้องสำแดงครับ", tip: "กระชับ มั่นใจ ผ่านฉลุยครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, I have a return ticket. Nothing to declare.", th: "มีตั๋วกลับครับ ไม่มีของสำแดงครับ", tip: "ตรงประเด็น 100% ครับ!", score: 88 }
          ]
        },
        {
          partnerText: "Everything looks good. Please look at the camera for a quick photo. Welcome and enjoy your stay!",
          partnerTh: "เอกสารเรียบร้อยครับ มองกล้องถ่ายรูปสักครู่นะครับ ยินดีต้อนรับและขอให้เที่ยวให้สนุกครับ!",
          goalTh: "ขอบคุณเจ้าหน้าที่ก่อนรับพาสปอร์ตคืน",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you very much, officer! Have a good shift.", th: "ขอบคุณมากครับเจ้าหน้าที่ ขอให้ทำงานราบรื่นนะครับ", tip: "สุภาพระดับโปร เจ้าหน้าที่ยิ้มแน่นอนครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Thanks a lot! I appreciate it.", th: "ขอบคุณมากครับ ซาบซึ้งเลยครับ", tip: "'I appreciate it' ดูดีและจริงใจมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you very much!", th: "ขอบคุณมากครับ!", tip: "สุภาพใช้ได้ทุกสถานการณ์ครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== EN 3: Hotel Check-in (6 turns) ========================
    {
      id: "rp-en-hotel",
      lang: "en",
      level: "A2 • โรงแรมและที่พัก",
      accent: "#D97706",
      titleEn: "Hotel Check-in",
      titleTh: "เช็คอินโรงแรม & ขอห้องชั้นสูง",
      partnerName: "Claire",
      partnerRole: "พนักงานต้อนรับ (Receptionist)",
      partnerVoice: "female",
      settingTh: "คุณเดินทางมาถึงโรงแรมหลังบินมาเหนื่อยๆ ต้องการเช็คอิน ขอห้องเงียบ และถามเรื่องเช็คเอาต์ช้า",
      turns: [
        {
          partnerText: "Good evening and welcome to Horizon Hotel! How may I assist you tonight?",
          partnerTh: "สวัสดีตอนเย็นและยินดีต้อนรับสู่โรงแรม Horizon ค่ะ ให้ดิฉันช่วยดูแลเรื่องอะไรดีคะ?",
          goalTh: "บอกว่าจองห้องไว้แล้วและต้องการเช็คอิน",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Good evening! I have a reservation under my name and would like to check in.", th: "สวัสดีตอนเย็นครับ ผมจองห้องไว้ในชื่อของผม ขอเช็คอินครับ", tip: "'have a reservation under...' ใช้ได้ทั้งโรงแรมและร้านอาหาร!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Hi! I'm checking in. I booked a room online.", th: "สวัสดีครับ มาเช็คอินครับ ผมจองห้องผ่านออนไลน์ไว้", tip: "สั้นและเป็นธรรมชาติมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Hello, check in please. I have a booking.", th: "สวัสดีครับ ขอเช็คอินครับ ผมจองไว้แล้ว", tip: "ชัดเจน เข้าใจทันทีครับ!", score: 85 }
          ]
        },
        {
          partnerText: "I found your booking for three nights. Do you have any room preferences?",
          partnerTh: "พบการจองสำหรับ 3 คืนแล้วค่ะ มีความต้องการพิเศษเกี่ยวกับห้องพักไหมคะ?",
          goalTh: "ขอห้องปลอดบุหรี่ ชั้นสูงที่เงียบสงบ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "If possible, could I have a quiet non-smoking room on a higher floor?", th: "ถ้าเป็นไปได้ ขอห้องปลอดบุหรี่ที่เงียบๆ บนชั้นสูงหน่อยได้ไหมครับ", tip: "'If possible, could I have...' ทำให้คำขอฟังดูน่ารักมากครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "A quiet room away from the elevator would be awesome.", th: "ถ้าได้ห้องเงียบๆ ไกลลิฟต์หน่อยจะดีมากเลยครับ", tip: "'away from the elevator' = ไกลจากลิฟต์ หลับสบายไม่หนวกหู!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Non-smoking room on a high floor, please.", th: "ขอห้องไม่สูบบุหรี่ชั้นสูงครับ", tip: "กระชับ ตรงความต้องการครับ!", score: 85 }
          ]
        },
        {
          partnerText: "We have a lovely room on the twelfth floor ready for you. Would you like breakfast included?",
          partnerTh: "เรามีห้องสวยๆ ที่ชั้น 12 พร้อมให้บริการค่ะ ต้องการรวมอาหารเช้าด้วยไหมคะ?",
          goalTh: "ถามเวลาเสิร์ฟอาหารเช้าและตอบรับ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "That sounds wonderful! What time is breakfast served?", th: "ฟังดูดีมากครับ อาหารเช้าเสิร์ฟกี่โมงถึงกี่โมงครับ?", tip: "'What time is breakfast served?' สุภาพและใช้บ่อยสุดในโรงแรม!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Yes, please! Where is the breakfast area?", th: "รับครับ ห้องอาหารเช้าอยู่ตรงไหนครับ?", tip: "ถามพิกัดห้องอาหารไปด้วยเลย สะดวกมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, include breakfast please.", th: "ครับ รวมอาหารเช้าด้วยครับ", tip: "ชัดเจน เรียบร้อยครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Breakfast runs from six thirty to ten on the second floor. Here are your key cards — Wi-Fi is free.",
          partnerTh: "อาหารเช้าเปิด 06:30 ถึง 10:00 น. ที่ชั้น 2 ค่ะ นี่คีย์การ์ดห้องพัก และ Wi-Fi ฟรีค่ะ",
          goalTh: "ถามเวลาเช็คเอาต์และขอเช็คเอาต์ช้าหน่อย (late check-out)",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you! Could you let me know check-out time, and is late check-out possible?", th: "ขอบคุณครับ เช็คเอาต์กี่โมงครับ และพอจะขอเช็คเอาต์ช้าได้ไหมครับ?", tip: "'late check-out' คือศัพท์ทองของนักเดินทางที่ต้องใช้บ่อยมาก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Awesome, thanks! What's the Wi-Fi password and check-out time?", th: "เยี่ยมเลย ขอบคุณครับ รหัส Wi-Fi กับเวลาเช็คเอาต์กี่โมงครับ?", tip: "ถามรวบ 2 เรื่องสำคัญในประโยคเดียว!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you! What time is check-out?", th: "ขอบคุณครับ เช็คเอาต์กี่โมงครับ?", tip: "สั้น ตรงประเด็นครับ!", score: 88 }
          ]
        },
        {
          partnerText: "Standard check-out is at noon, and we can gladly extend it to one p.m. for free. Need help with your bags?",
          partnerTh: "เช็คเอาต์ปกติเที่ยงตรงค่ะ แต่เราขยายให้เป็นบ่ายโมงฟรีได้เลย ให้ช่วยยกกระเป๋าไหมคะ?",
          goalTh: "ขอบคุณเรื่องเช็คเอาต์และตอบเรื่องกระเป๋า",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "One p.m. is super helpful, thank you! I can manage my bags myself.", th: "บ่ายโมงช่วยได้เยอะเลยครับ ขอบคุณมาก! กระเป๋าผมถือเองไหวครับ", tip: "'I can manage myself' = ฉันจัดการเองได้ สุภาพและเป็นธรรมชาติมาก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "That's so kind of you! Yes, a hand with the heavy suitcase would be great.", th: "ใจดีจังเลยครับ! รบกวนช่วยใบใหญ่ใบนึงจะดีมากเลยครับ", tip: "'a hand with...' = ขอแรงช่วยเรื่อง... สำนวนเจ้าของภาษาเป๊ะ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you! I am fine with my bags.", th: "ขอบคุณครับ กระเป๋าผมโอเคครับ", tip: "สุภาพ เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "My pleasure! Just dial zero from your room phone if you need anything at all. Enjoy your stay!",
          partnerTh: "ยินดีมากค่ะ หากต้องการอะไรกดศูนย์จากโทรศัพท์ในห้องได้เลยนะคะ ขอให้พักผ่อนอย่างมีความสุขค่ะ!",
          goalTh: "กล่าวขอบคุณและลาก่อนขึ้นห้อง",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Will do! Thanks again for the warm welcome.", th: "ได้เลยครับ ขอบคุณอีกครั้งสำหรับการต้อนรับที่อบอุ่นนะครับ", tip: "'Will do!' = รับทราบเดี๋ยวทำตามนั้น! พูดสั้นๆ แต่โปรสุดๆ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Thanks a ton! Have a great evening.", th: "ขอบคุณมากๆ เลยครับ ขอให้มีความสุขตอนเย็นนะครับ", tip: "'Thanks a ton!' = ขอบคุณเป็นตันๆ (ขอบคุณมากจริงๆ)", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you, good night!", th: "ขอบคุณครับ ราตรีสวัสดิ์ครับ!", tip: "น่ารัก สุภาพครับ!", score: 86 }
          ]
        }
      ]
    },

    // ======================== EN 4: Job Interview (6 turns) ========================
    {
      id: "rp-en-interview",
      lang: "en",
      level: "B1 • การทำงาน & สมัครงาน",
      accent: "#4F46E5",
      titleEn: "Job Interview Round",
      titleTh: "สัมภาษณ์งานภาษาอังกฤษ",
      partnerName: "David",
      partnerRole: "หัวหน้าฝ่าย (Hiring Manager)",
      partnerVoice: "male",
      settingTh: "คุณกำลังเข้าสัมภาษณ์งานรอบแรกกับหัวหน้าฝ่ายที่บริษัทอินเตอร์ ตอบให้มั่นใจและมืออาชีพ",
      turns: [
        {
          partnerText: "Thanks for coming in today! To start off, could you briefly tell me about yourself?",
          partnerTh: "ขอบคุณที่มาสัมภาษณ์วันนี้นะครับ เริ่มแรกช่วยแนะนำตัวสั้นๆ ให้ฟังหน่อยได้ไหมครับ?",
          goalTh: "แนะนำตัวและจุดแข็งด้านการทำงานอย่างกระชับ",
          options: [
            { style: "มืออาชีพโดดเด่น", text: "Thank you for having me! I have three years of experience in customer service and love solving real problems.", th: "ขอบคุณที่ให้โอกาสครับ ผมมีประสบการณ์งานบริการลูกค้า 3 ปี และชอบแก้ปัญหาหน้างานจริงครับ", tip: "'Thank you for having me!' สร้างความประทับใจแรกได้ยอดเยี่ยม!", score: 100 },
            { style: "มั่นใจเป็นกันเอง", text: "Glad to be here! I'm a quick learner who enjoys collaborating with international teams.", th: "ยินดีที่ได้มาที่นี่ครับ ผมเป็นคนเรียนรู้ไวและสนุกกับการทำงานร่วมกับทีมนานาชาติครับ", tip: "'quick learner' + 'collaborating' คีย์เวิร์ดที่ HR ชอบมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Hello, I am hardworking and ready to learn new skills here.", th: "สวัสดีครับ ผมขยันและพร้อมเรียนรู้ทักษะใหม่ๆ ที่นี่ครับ", tip: "ปลอดภัยและชัดเจนครับ!", score: 85 }
          ]
        },
        {
          partnerText: "That's great to hear. What would you say is your biggest strength at work?",
          partnerTh: "ฟังดูเยี่ยมมากครับ คุณคิดว่าจุดแข็งที่โดดเด่นที่สุดในการทำงานของคุณคืออะไร?",
          goalTh: "บอกจุดแข็งพร้อมเหตุผลสั้นๆ",
          options: [
            { style: "มืออาชีพโดดเด่น", text: "My biggest strength is staying calm under pressure and keeping the whole team organized.", th: "จุดแข็งที่สุดของผมคือการคุมสติได้ดีภายใต้ความกดดันและช่วยจัดระบบให้ทีมครับ", tip: "'staying calm under pressure' ประโยคนี้คะแนนเต็มสิบครับ!", score: 100 },
            { style: "มั่นใจเป็นกันเอง", text: "I'm very reliable — when I promise a deadline, I always deliver on time.", th: "ผมเป็นคนที่ไว้ใจได้ครับ ถ้ารับปากกำหนดส่งงานไว้ ผมส่งตรงเวลาเสมอ", tip: "'deliver on time' ภาษาคนทำงานระดับอินเตอร์เลยครับ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "I communicate well and always help my teammates.", th: "ผมสื่อสารได้ดีและช่วยเพื่อนร่วมทีมเสมอครับ", tip: "แสดงถึงทีมเวิร์กชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Can you tell me about a tough challenge you faced at work and how you handled it?",
          partnerTh: "ช่วยเล่าเหตุการณ์ท้าทายที่คุณเคยเจอในที่ทำงาน และวิธีที่คุณรับมือหน่อยครับ?",
          goalTh: "เล่าปัญหาและทางแก้แบบสั้นกระชับ (STAR method)",
          options: [
            { style: "มืออาชีพโดดเด่น", text: "When a key client had an urgent issue, I listened calmly, coordinated with the tech team, and resolved it within an hour.", th: "ตอนลูกค้าคนสำคัญเจอปัญหาด่วน ผมรับฟังอย่างใจเย็น ประสานทีมเทคนิค และแก้จบภายในหนึ่งชั่วโมงครับ", tip: "สูตร STAR ครบเป๊ะ: ปัญหา -> การกระทำ -> ผลลัพธ์ในประโยคเดียว!", score: 100 },
            { style: "มั่นใจเป็นกันเอง", text: "We once had a tight deadline, so I broke the project into smaller steps and helped everyone finish early.", th: "เราเคยเจอเดดไลน์กระชั้นมาก ผมเลยแบ่งงานเป็นขั้นย่อยๆ จนทุกคนส่งงานเสร็จก่อนกำหนดครับ", tip: "'broke into smaller steps' แสดงทักษะบริหารงานที่เก่งมาก!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "When problems happen, I stay calm and ask my team to solve it together.", th: "เวลาเกิดปัญหา ผมจะใจเย็นและชวนทีมช่วยกันแก้ครับ", tip: "ทัศนคติดีมากครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Why do you want to join our company specifically?",
          partnerTh: "ทำไมคุณถึงอยากมาร่วมงานกับบริษัทของเราโดยเฉพาะครับ?",
          goalTh: "เชื่อมโยงจุดเด่นของบริษัทกับเป้าหมายของคุณ",
          options: [
            { style: "มืออาชีพโดดเด่น", text: "I really admire your innovative products, and I'd love to grow my career while contributing here.", th: "ผมชื่นชมผลิตภัณฑ์ที่สร้างสรรค์ของที่นี่มาก และอยากเติบโตในสายงานพร้อมสร้างผลงานให้บริษัทครับ", tip: "'contributing' แสดงว่าคุณมาสร้างคุณค่าให้บริษัท!", score: 100 },
            { style: "มั่นใจเป็นกันเอง", text: "Your team culture looks super supportive, and this role matches my skills perfectly.", th: "วัฒนธรรมทีมที่นี่ดูสนับสนุนกันดีมาก และตำแหน่งนี้ตรงกับทักษะของผมพอดีเลยครับ", tip: "ฟังดูทำการบ้านมาดีมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "I like your company and want to improve my skills here.", th: "ผมชอบบริษัทนี้และอยากพัฒนาทักษะที่นี่ครับ", tip: "จริงใจและตรงประเด็นครับ!", score: 84 }
          ]
        },
        {
          partnerText: "Awesome answer. Before we wrap up, do you have any questions for me?",
          partnerTh: "คำตอบยอดเยี่ยมมากครับ ก่อนจบการสัมภาษณ์ คุณมีคำถามอะไรอยากถามผมไหมครับ?",
          goalTh: "ถามคำถามกลับที่แสดงความใส่ใจในตำแหน่งงาน",
          options: [
            { style: "มืออาชีพโดดเด่น", text: "Yes! What does success look like in the first three months for this role?", th: "มีครับ ความสำเร็จใน 3 เดือนแรกของตำแหน่งนี้หน้าตาเป็นอย่างไรครับ?", tip: "คำถามไม้ตายระดับผู้บริหาร! HR ทั่วโลกประทับใจสุดๆ!", score: 100 },
            { style: "มั่นใจเป็นกันเอง", text: "What do you enjoy most about working with this team?", th: "คุณชอบอะไรมากที่สุดในการทำงานกับทีมนี้ครับ?", tip: "ช่วยเปลี่ยนบรรยากาศให้เป็นกันเองมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "When can I expect to hear back about the next step?", th: "ผมจะทราบผลขั้นตอนถัดไปได้ประมาณเมื่อไหร่ครับ?", tip: "สุภาพและได้ข้อมูลไทม์ไลน์ชัดครับ!", score: 90 }
          ]
        },
        {
          partnerText: "That's a fantastic question. We'll reach out by Friday with an update. Thanks again for your time!",
          partnerTh: "เป็นคำถามที่ยอดเยี่ยมมากครับ เราจะติดต่ออัปเดตผลภายในวันศุกร์ ขอบคุณสำหรับเวลาวันนี้ครับ!",
          goalTh: "ขอบคุณและปิดท้ายอย่างมั่นใจ",
          options: [
            { style: "มืออาชีพโดดเด่น", text: "Thank you so much for your time, David. I'm really excited about this opportunity and look forward to hearing from you!", th: "ขอบคุณสำหรับเวลามากครับเดวิด ผมตื่นเต้นกับโอกาสนี้มากและรอฟังข่าวดีนะครับ!", tip: "เรียกชื่อผู้สัมภาษณ์ + 'look forward to hearing from you' ปิดจ๊อบ 10/10!", score: 100 },
            { style: "มั่นใจเป็นกันเอง", text: "Thanks for a great conversation! Have a wonderful rest of your week.", th: "ขอบคุณสำหรับการพูดคุยที่ดีครับ ขอให้สัปดาห์นี้เป็นวันที่ดีนะครับ", tip: "เป็นกันเองและดูมีเสน่ห์มากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you very much! See you again soon.", th: "ขอบคุณมากครับ หวังว่าจะได้พบกันอีกนะครับ", tip: "สุภาพชัดเจนครับ!", score: 86 }
          ]
        }
      ]
    },

    // ======================== EN 5 (NEW): Pharmacy & Feeling Sick (6 turns) ========================
    {
      id: "rp-en-pharmacy",
      lang: "en",
      level: "A2 • สุขภาพ & ฉุกเฉิน",
      accent: "#059669",
      titleEn: "At the Pharmacy",
      titleTh: "ซื้อยาและบอกอาการป่วยที่ต่างประเทศ",
      partnerName: "Dr. Hannah",
      partnerRole: "เภสัชกร (Pharmacist)",
      partnerVoice: "female",
      settingTh: "คุณเป็นหวัดและเจ็บคอระหว่างเที่ยวต่างประเทศ จึงแวะร้านขายยาเพื่อบอกอาการและสอบถามวิธีทานยา",
      turns: [
        {
          partnerText: "Hello! Welcome to CarePlus Pharmacy. How are you feeling today — how can I help?",
          partnerTh: "สวัสดีค่ะ ยินดีต้อนรับสู่ร้านขายยา CarePlus วันนี้มีอาการยังไงบ้างคะ ให้ช่วยอะไรดี?",
          goalTh: "บอกว่ามีอาการเจ็บคอและคัดจมูกมาตั้งแต่เมื่อวาน",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Hi! I've had a sore throat and a stuffy nose since yesterday.", th: "สวัสดีครับ ผมเจ็บคอและคัดจมูกมาตั้งแต่เมื่อวานแล้วครับ", tip: "'sore throat' = เจ็บคอ, 'stuffy nose' = คัดจมูก ศัพท์เอาตัวรอดสุดสำคัญ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Not great — I think I caught a mild cold and my throat hurts.", th: "ไม่ค่อยดีเลยครับ คิดว่าติดหวัดอ่อนๆ แล้วก็เจ็บคอด้วย", tip: "'caught a cold' = เป็นหวัด ฟังธรรมชาติกว่า 'have cold' ครับ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Hello, I have a sore throat and a cold.", th: "สวัสดีครับ ผมเจ็บคอและเป็นหวัดครับ", tip: "เข้าใจอาการทันที 100% ครับ!", score: 86 }
          ]
        },
        {
          partnerText: "I'm sorry to hear that. Do you have a fever, a cough, or any drug allergies I should know about?",
          partnerTh: "เสียใจด้วยนะคะ มีไข้ ไอ หรือมีประวัติแพ้ยาอะไรที่ต้องแจ้งไหมคะ?",
          goalTh: "บอกว่าไม่มีไข้ ไม่มีประวัติแพ้ยา แค่ไอเล็กน้อย",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "No fever and no drug allergies, just a slight dry cough.", th: "ไม่มีไข้และไม่แพ้ยาครับ มีแค่ไอแห้งนิดหน่อย", tip: "'drug allergies' = แพ้ยา, 'dry cough' = ไอแห้ง สำคัญมากเวลาซื้อยา!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "No allergies at all. Just a little cough, no fever.", th: "ไม่แพ้อะไรเลยครับ แค่ไอนิดหน่อย ไม่มีไข้", tip: "ชัดเจน ปลอดภัยสำหรับเภสัชกรจัดยาครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "No fever, no allergies.", th: "ไม่มีไข้ ไม่แพ้ยาครับ", tip: "สั้นและตรงคำถามครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Okay, I recommend these soothing throat lozenges and a gentle daytime cold medicine.",
          partnerTh: "โอเคค่ะ ดิฉันแนะนำยาอมแก้เจ็บคอและยาแก้หวัดสูตรกลางวันแบบอ่อนโยนนี้นะคะ",
          goalTh: "ถามว่ายาตัวนี้ทานแล้วง่วงนอนไหม เพราะต้องออกไปเที่ยวต่อ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Will this medicine make me drowsy? I'm planning to sightsee today.", th: "ยาตัวนี้ทานแล้วง่วงไหมครับ? วันนี้ผมวางแผนจะออกไปเที่ยวต่อ", tip: "'make me drowsy' = ทำให้ง่วงซึม (non-drowsy = สูตรไม่ง่วง) จำคำนี้ไว้เลยครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Is it a non-drowsy formula? I don't want to fall asleep on the train!", th: "เป็นสูตรไม่ง่วงใช่ไหมครับ? ไม่อยากหลับคาบนรถไฟ!", tip: "ธรรมชาติและมีอารมณ์ขันแบบเจ้าของภาษา!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Does it make me sleepy?", th: "กินแล้วง่วงนอนไหมครับ?", tip: "เข้าใจชัดเจนทันทีครับ!", score: 88 }
          ]
        },
        {
          partnerText: "Great question — it's completely non-drowsy! Take one tablet every six hours after a meal.",
          partnerTh: "ถามได้ดีมากค่ะ สูตรนี้ไม่ง่วงเลย! ทานครั้งละ 1 เม็ดทุก 6 ชั่วโมงหลังอาหารนะคะ",
          goalTh: "ทวนวิธีทานยาเพื่อความมั่นใจ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Got it — one tablet every six hours after eating. Should I drink lots of warm water too?", th: "เข้าใจแล้วครับ 1 เม็ดทุก 6 ชั่วโมงหลังอาหาร ควรดื่มน้ำอุ่นเยอะๆ ด้วยใช่ไหมครับ?", tip: "การทวนขนาดยาช่วยป้องกันทานยาผิดได้ 100%!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Perfect, after meals every six hours. Anything else I should avoid?", th: "โอเคครับ หลังอาหารทุก 6 ชม. มีอะไรที่ควรเลี่ยงไหมครับ?", tip: "'Anything I should avoid?' = มีของแสลงหรือสิ่งที่ควรเลี่ยงไหม ดีมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "One tablet after food, every six hours. Okay!", th: "1 เม็ดหลังอาหาร ทุก 6 ชั่วโมง โอเคครับ!", tip: "ครบถ้วนเข้าใจตรงกันครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Yes, plenty of warm water and good rest will help you bounce back fast. Would you like a pack of tissues too?",
          partnerTh: "ใช่ค่ะ ดื่มน้ำอุ่นเยอะๆ พักผ่อนให้พอจะหายไวมาก รับทิชชู่พกพาเพิ่มสักห่อไหมคะ?",
          goalTh: "รับทิชชู่เพิ่ม 1 ห่อและถามราคารวม",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Yes, that would be really handy! How much is everything altogether?", th: "รับครับ สะดวกเลย! ทั้งหมดรวมเท่าไหร่ครับ?", tip: "'handy' = สะดวกมีประโยชน์, 'altogether' = รวมทั้งหมด", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Sure, throw in one pack of tissues. What's the total?", th: "ได้เลยครับ เพิ่มทิชชู่ห่อนึง ทั้งหมดเท่าไหร่ครับ?", tip: "'throw in...' = เพิ่มเข้าไปด้วย สำนวนฝรั่งแท้!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes please. How much is it?", th: "เอาครับ ทั้งหมดเท่าไหร่ครับ?", tip: "สั้น รอดแน่นอนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "That's fourteen dollars total. Hope you feel much better very soon!",
          partnerTh: "ทั้งหมด 14 ดอลลาร์ค่ะ ขอให้หายดีไวๆ นะคะ!",
          goalTh: "จ่ายเงินและขอบคุณเภสัชกร",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Here's my card. Thank you so much for your kind advice!", th: "นี่บัตรของผมครับ ขอบคุณมากสำหรับคำแนะนำที่ใจดีนะครับ!", tip: "สุภาพ อบอุ่น ปิดท้ายสมบูรณ์แบบครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Thanks a lot for your help! Fingers crossed I'll be fine tomorrow.", th: "ขอบคุณมากที่ช่วยครับ ขอให้พรุ่งนี้หายปลิดทิ้งเลย!", tip: "'Fingers crossed' = ขอให้โชคดี/ขอให้เป็นไปตามหวัง!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you very much!", th: "ขอบคุณมากครับ!", tip: "สุภาพใช้ได้ทุกสถานการณ์ครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== EN 6 (NEW): Returning an Item at a Store (6 turns) ========================
    {
      id: "rp-en-return",
      lang: "en",
      level: "B1 • ช้อปปิ้ง & แก้ปัญหา",
      accent: "#DC2626",
      titleEn: "Returning a Purchase",
      titleTh: "ขอเปลี่ยนไซส์หรือคืนสินค้าที่ร้าน",
      partnerName: "Liam",
      partnerRole: "พนักงานร้านเสื้อผ้า (Store Staff)",
      partnerVoice: "male",
      settingTh: "คุณซื้อแจ็คเก็ตมาเมื่อวานแต่ลองใส่แล้วคับไปหน่อย จึงนำกลับมาที่ร้านพร้อมใบเสร็จเพื่อขอเปลี่ยนไซส์",
      turns: [
        {
          partnerText: "Hi! Welcome back to Urban Wear. Are you looking for something specific, or returning an item?",
          partnerTh: "สวัสดีครับ ยินดีต้อนรับสู่ Urban Wear กำลังมองหาอะไรเป็นพิเศษ หรือนำสินค้ามาเปลี่ยน/คืนครับ?",
          goalTh: "บอกว่าซื้อแจ็คเก็ตเมื่อวานแต่ไซส์เล็กไป อยากขอเปลี่ยนไซส์",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Hi! I bought this jacket yesterday, but it's a bit too tight. Could I exchange it for a larger size?", th: "สวัสดีครับ ผมซื้อแจ็คเก็ตตัวนี้เมื่อวานแต่มันคับไปหน่อย ขอเปลี่ยนเป็นไซส์ใหญ่ขึ้นได้ไหมครับ?", tip: "'exchange it for a larger size' = ขอเปลี่ยนเป็นไซส์ใหญ่ขึ้น ชัดและสุภาพมาก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Hey, this jacket didn't quite fit right. Do you mind if I swap it for a large?", th: "หวัดดีครับ แจ็คเก็ตตัวนี้ใส่ไม่ค่อยพอดี ขอเปลี่ยนเป็นไซส์ L ได้ไหมครับ?", tip: "'swap it for...' = ขอเปลี่ยนเป็น... เจ้าของภาษาใช้บ่อยสุดๆ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Hello, this jacket is too small. Can I change the size?", th: "สวัสดีครับ แจ็คเก็ตตัวนี้เล็กไป ขอเปลี่ยนไซส์ได้ไหมครับ?", tip: "เข้าใจตรงประเด็นทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Of course! Do you happen to have the original receipt and tags still attached?",
          partnerTh: "ได้เลยครับ ไม่ทราบว่ามีใบเสร็จตัวจริงและป้ายราคายังติดอยู่ครบไหมครับ?",
          goalTh: "ยื่นใบเสร็จให้และยืนยันว่าป้ายยังอยู่ครบ ยังไม่ได้ใส่",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Yes, I have the receipt right here, and all the tags are still on.", th: "มีครับ นี่ใบเสร็จครับ และป้ายราคายังติดอยู่ครบหมดเลย", tip: "'tags are still on' = ป้ายยังติดอยู่ครบ เป๊ะมาก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Yep, here's the receipt. I only tried it on once at home.", th: "มีครับ นี่ใบเสร็จ ผมแค่ลองใส่ครั้งเดียวที่บ้านเอง", tip: "'tried it on' = ลองสวมดู เป็น phrasal verb ที่ใช้บ่อยมากเวลาซื้อเสื้อผ้า!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, here is the receipt. The tag is still here.", th: "ครับ นี่ใบเสร็จ ป้ายยังอยู่ครับ", tip: "ชัดเจนเรียบร้อยครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Let me check our stock... Oh, it looks like we're sold out of the navy blue in Large. We do have black or olive green.",
          partnerTh: "ขอเช็กสต็อกสักครู่นะครับ... อ้าว สีกรมท่าไซส์ L หมดพอดีเลยครับ แต่เรามีสีดำกับสีเขียวมะกอกนะ",
          goalTh: "ขอลองดูสีดำก่อน หรือถามว่าขอคืนเงินได้ไหมถ้าไม่ชอบ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "I'd love to try on the black one! If it doesn't suit me, could I get a refund instead?", th: "ขอลองสีดำดูหน่อยครับ! แต่ถ้าใส่แล้วไม่เข้า ขอคืนเงินแทนได้ไหมครับ?", tip: "'suit me' = เข้ากับฉัน, 'get a refund' = ขอคืนเงิน ศัพท์ทองสายช้อป!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Sure, let's check out the black one. Do you offer full refunds just in case?", th: "ได้ครับ ขอดูสีดำหน่อย ที่นี่คืนเงินเต็มจำนวนใช่ไหมครับเผื่อไว้?", tip: "'just in case' = เผื่อไว้ก่อน ธรรมชาติมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Let me see the black one, or can I get a refund?", th: "ขอดูสีดำหน่อย หรือขอคืนเงินได้ไหมครับ?", tip: "ตรงประเด็นชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Absolutely, full refunds within thirty days! The fitting rooms are right over there on your left.",
          partnerTh: "แน่นอนครับ คืนเงินเต็มจำนวนภายใน 30 วัน! ห้องลองเสื้ออยู่ด้านซ้ายมือตรงนั้นเลยครับ",
          goalTh: "ลองเสร็จแล้วออกมาบอกว่าสีดำพอดีเป๊ะและดูดีมาก",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "This black one fits like a glove! I'll definitely take this one instead.", th: "ตัวสีดำนี้ใส่พอดีเป๊ะเลยครับ! ผมเอาตัวนี้แทนแน่นอนครับ", tip: "'fits like a glove' = พอดีเป๊ะเหมือนตัดมาให้โดยเฉพาะ สำนวนเด็ดมาก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Oh nice, the large fits way better! I'm happy to swap for this one.", th: "โอ้ดีเลย ไซส์ L ใส่สบายกว่าเยอะ! เปลี่ยนเป็นตัวนี้เลยครับ", tip: "'way better' = ดีกว่าเยอะมาก ฟังเหมือนเจ้าของภาษาเป๊ะ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "The black one fits well. I will take this one.", th: "สีดำพอดีครับ ผมเอาตัวนี้ครับ", tip: "ชัดเจนเข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Awesome choice — it's the exact same price, so there's no difference to pay. Let me print your new receipt.",
          partnerTh: "เลือกได้ดีมากครับ ราคาเท่ากันเป๊ะเลยไม่ต้องจ่ายส่วนต่าง เดี๋ยวผมพิมพ์ใบเสร็จใหม่ให้นะครับ",
          goalTh: "ถามว่าใบเสร็จใหม่ยังมีประกันเปลี่ยนคืน 30 วันเหมือนเดิมไหม",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Great! Does the thirty-day return policy still apply to this exchanged item?", th: "เยี่ยมเลยครับ นโยบายเปลี่ยนคืน 30 วันยังครอบคลุมสินค้าตัวที่เปลี่ยนนี้ด้วยไหมครับ?", tip: "'return policy' = นโยบายการคืนสินค้า, 'still apply' = ยังมีผลบังคับใช้", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Sweet, thanks! Could you put it in a paper bag for me?", th: "เยี่ยมเลย ขอบคุณครับ รบกวนใส่ถุงกระดาษให้ด้วยได้ไหมครับ?", tip: "สั้น เป็นกันเอง ใช้งานได้จริงครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Great, thank you! Can I have a bag please?", th: "เยี่ยมครับ ขอบคุณครับ ขอถุงหน่อยครับ", tip: "สุภาพเข้าใจง่ายครับ!", score: 86 }
          ]
        },
        {
          partnerText: "All bagged up with your new receipt inside. Thanks for shopping with us, enjoy your new jacket!",
          partnerTh: "ใส่ถุงพร้อมใบเสร็จใหม่เรียบร้อยครับ ขอบคุณที่มาอุดหนุน ใส่แจ็คเก็ตใหม่ให้สนุกนะครับ!",
          goalTh: "ขอบคุณพนักงานและกล่าวลา",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you so much for making the exchange so smooth! Have a great day.", th: "ขอบคุณมากที่ช่วยเปลี่ยนสินค้าให้ราบรื่นขนาดนี้นะครับ ขอให้มีวันที่ดีครับ!", tip: "'making it so smooth' = ช่วยให้ทุกอย่างราบรื่น พนักงานประทับใจแน่นอน!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Appreciate your help, Liam! Take care.", th: "ขอบคุณที่ช่วยนะเลียม ดูแลตัวเองด้วยครับ", tip: "'Take care' ใช้บอกลาได้อย่างอบอุ่นมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you! Goodbye!", th: "ขอบคุณครับ ลาก่อนครับ!", tip: "สุภาพชัดเจนครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== EN 7: Lost Luggage at Airport (6 turns) ========================
    {
      id: "rp-en-luggage",
      lang: "en",
      level: "B1 • สนามบินฉุกเฉิน",
      accent: "#DC2626",
      titleEn: "Lost Luggage Desk",
      titleTh: "แจ้งกระเป๋าเดินทางหายที่สนามบิน",
      partnerName: "Claire",
      partnerRole: "เจ้าหน้าที่ฝ่ายสัมภาระ (Baggage Agent)",
      partnerVoice: "female",
      settingTh: "คุณเพิ่งลงเครื่องแต่กระเป๋าเดินทางไม่มาบนสายพาน จึงรีบไปแจ้งเรื่องที่เคาน์เตอร์ Baggage Claim",
      turns: [
        {
          partnerText: "Good evening, Airline Baggage Service. How can I help you today?",
          partnerTh: "สวัสดีตอนเย็นค่ะ ฝ่ายบริการสัมภาระสายการบิน มีอะไรให้ช่วยคะ?",
          goalTh: "แจ้งว่ากระเป๋าเดินทางที่โหลดไว้ไม่มาบนสายพาน",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Hi, my checked suitcase didn't show up on the baggage carousel.", th: "สวัสดีครับ กระเป๋าที่ผมโหลดไว้ไม่ออกมาบนสายพานครับ", tip: "'didn't show up' + 'baggage carousel' ภาษาสนามบินระดับเจ้าของภาษาเป๊ะ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Hello, I think my luggage is missing from Flight TG 640.", th: "สวัสดีครับ ผมว่ากระเป๋าเดินทางจากไฟลต์ TG 640 หายครับ", tip: "แจ้งหมายเลขไฟลต์ตั้งแต่ประโยคแรกช่วยประหยัดเวลาได้เยอะ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "My suitcase did not arrive. Can you help me?", th: "กระเป๋าผมไม่มาครับ ช่วยดูให้หน่อยได้ไหมครับ?", tip: "สื่อสารเข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "I'm so sorry about that! Could I see your boarding pass and the baggage claim tag?",
          partnerTh: "ขออภัยด้วยนะคะ ขอดูบอร์ดดิ้งพาสกับสติกเกอร์แท็กกระเป๋าหน่อยได้ไหมคะ?",
          goalTh: "ยื่นบอร์ดดิ้งพาสและแท็กกระเป๋าให้เจ้าหน้าที่",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Of course, here is my boarding pass with the claim tag attached on the back.", th: "ได้ครับ นี่บอร์ดดิ้งพาสพร้อมแท็กกระเป๋าที่ติดไว้ด้านหลังครับ", tip: "'attached on the back' = ติดไว้ด้านหลัง", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Sure, here you go — I kept the sticker right here.", th: "ได้ครับ นี่ครับ ผมเก็บสติกเกอร์ไว้ตรงนี้เลย", tip: "'here you go' ธรรมชาติมากเวลาส่งของให้ใคร!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Here is my boarding pass and baggage tag.", th: "นี่บอร์ดดิ้งพาสกับแท็กกระเป๋าครับ", tip: "สั้นและชัดครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Thank you. Let me track it... Can you describe what your suitcase looks like — color and size?",
          partnerTh: "ขอบคุณค่ะ ขอเช็กในระบบแป๊บนะคะ ช่วยบอกลักษณะกระเป๋าหน่อยได้ไหมคะ สีอะไรและขนาดไหน?",
          goalTh: "บรรยายลักษณะกระเป๋า (เช่น สีกรมท่า ขนาดใหญ่ มีริบบิ้นแดงผูกไว้)",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "It's a large dark blue hard-shell suitcase with a red ribbon on the handle.", th: "เป็นกระเป๋าแบบแข็งใบใหญ่สีกรมท่า มีริบบิ้นสีแดงผูกไว้ที่หูจับครับ", tip: "'hard-shell suitcase' = กระเป๋าเดินทางแบบแข็ง, 'handle' = หูจับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Medium black spinner suitcase with a yellow name tag.", th: "กระเป๋าล้อลากสีดำขนาดกลาง มีป้ายชื่อสีเหลืองครับ", tip: "บอกจุดสังเกตเด่นๆ ช่วยให้เจ้าหน้าที่หาเจอไวขึ้นเยอะ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "It is a large blue suitcase with a red ribbon.", th: "เป็นกระเป๋าใบใหญ่สีน้ำเงินมีริบบิ้นแดงครับ", tip: "ชัดเจนเข้าใจง่ายครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Great news — it was accidentally left on the connecting flight and will arrive tonight! Where should we deliver it?",
          partnerTh: "ข่าวดีค่ะ กระเป๋าตกค้างอยู่ที่เที่ยวบินต่อเครื่องและจะมาถึงคืนนี้! ให้เราส่งไปที่ไหนดีคะ?",
          goalTh: "บอกชื่อโรงแรมที่จะให้ส่งกระเป๋าไปถึงหน้าฟรอนต์",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "What a relief! Please deliver it to the Grand View Hotel downtown under my name.", th: "โล่งอกเลยครับ! รบกวนส่งไปที่โรงแรมแกรนด์วิวใจกลางเมืองในชื่อผมได้เลย", tip: "'What a relief!' = โล่งอกไปที! ประโยคเจ้าของภาษาสุดๆ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Awesome! Here's my hotel address and phone number.", th: "เยี่ยมเลยครับ! นี่ที่อยู่โรงแรมกับเบอร์โทรของผมครับ", tip: "ให้ทั้งที่อยู่และเบอร์โทรครบจบทีเดียว!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Please send it to Grand View Hotel.", th: "รบกวนส่งไปที่โรงแรมแกรนด์วิวครับ", tip: "ชัดเจนทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Got it! We'll send it directly to your hotel by ten A.M. tomorrow. Do you need an overnight amenity kit?",
          partnerTh: "รับทราบค่ะ เราจะส่งตรงถึงโรงแรมก่อนสิบโมงเช้าพรุ่งนี้ ต้องการชุดของใช้ค้างคืน (แปรงสีฟัน/เสื้อยืด) ด้วยไหมคะ?",
          goalTh: "ขอรับชุดของใช้ค้างคืนและถามเลข Reference เอาไว้ติดตามสถานะ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Yes, an amenity kit would be super helpful! Could I also get a tracking reference number?", th: "เอาครับ ชุดของใช้ช่วยได้เยอะเลย! ขอเลขติดตามสถานะกระเป๋าด้วยได้ไหมครับ?", tip: "'tracking reference number' = เลขอ้างอิงสำหรับติดตามกระเป๋า!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Yes please, and will I get an SMS update when it's on the way?", th: "เอาครับ แล้วจะมี SMS แจ้งตอนกระเป๋ากำลังมาส่งไหมครับ?", tip: "ถามเรื่องแจ้งเตือนได้โปรสุดๆ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes please, and my reference number too.", th: "เอาครับ แล้วขอเลขอ้างอิงด้วยครับ", tip: "เข้าใจตรงกันครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Here is your file reference and amenity kit. Again, we're very sorry for the trouble — enjoy your stay!",
          partnerTh: "นี่ใบเลขอ้างอิงกับชุดของใช้ค่ะ ขออภัยในความไม่สะดวกอีกครั้ง ขอให้พักผ่อนอย่างมีความสุขนะคะ!",
          goalTh: "ขอบคุณเจ้าหน้าที่ที่ช่วยจัดการให้รวดเร็วและกล่าวลา",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you so much for sorting this out so quickly, Claire! Have a great evening.", th: "ขอบคุณมากที่ช่วยจัดการให้ไวขนาดนี้นะแคลร์! ขอให้มีค่ำคืนที่ดีครับ", tip: "'sorting this out' = จัดการแก้ปัญหาให้เรียบร้อย!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "No worries, thanks for your help tonight!", th: "ไม่เป็นไรครับ ขอบคุณที่ช่วยคืนนี้นะครับ!", tip: "ใจเย็นและสุภาพมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you for helping! Goodbye!", th: "ขอบคุณที่ช่วยครับ ลาก่อนครับ!", tip: "สุภาพชัดเจนครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== EN 8: Airport Taxi & Directions (6 turns) ========================
    {
      id: "rp-en-taxi",
      lang: "en",
      level: "A1–A2 • ท่องเที่ยว & เดินทาง",
      accent: "#EA580C",
      titleEn: "Taking a Taxi to the Hotel",
      titleTh: "นั่งแท็กซี่จากสนามบินไปโรงแรม",
      partnerName: "Sam",
      partnerRole: "คนขับแท็กซี่ (Taxi Driver)",
      partnerVoice: "male",
      settingTh: "คุณเพิ่งออกจากสนามบินพร้อมกระเป๋าเดินทาง ขึ้นแท็กซี่เพื่อไปยังโรงแรมใจกลางเมือง",
      turns: [
        {
          partnerText: "Hop right in! I'll put your suitcase in the trunk. Where are we heading today?",
          partnerTh: "ขึ้นมาเลยครับ! เดี๋ยวผมยกกระเป๋าใส่ท้ายรถให้ วันนี้จะไปที่ไหนดีครับ?",
          goalTh: "บอกชื่อโรงแรมและที่อยู่ให้คนขับ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Hi! Could you take me to the Grand River Hotel downtown, please?", th: "สวัสดีครับ รบกวนพาไปโรงแรมแกรนด์ริเวอร์ใจกลางเมืองหน่อยครับ", tip: "'Could you take me to...' ประโยคบอกจุดหมายแท็กซี่ที่สุภาพที่สุด!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Grand River Hotel, please. I have the address right here on my phone.", th: "ไปโรงแรมแกรนด์ริเวอร์ครับ ผมมีที่อยู่บนมือถือตรงนี้เลย", tip: "ยื่นแผนที่ประกอบคำพูด ช่วยลดโอกาสสื่อสารผิดพลาดได้ 100%!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "To Grand River Hotel, please.", th: "ไปโรงแรมแกรนด์ริเวอร์ครับ", tip: "สั้นชัด ตรงจุดครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Sure thing, I know exactly where that is. Is this your first time visiting the city?",
          partnerTh: "ได้เลยครับ ผมรู้จักดีเลย มาเที่ยวเมืองนี้ครั้งแรกหรือเปล่าครับ?",
          goalTh: "ตอบว่าเป็นครั้งแรกที่มาและถามว่าจะใช้เวลาเดินทางกี่นาที",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Yes, it's my first time! Roughly how long will it take to get there?", th: "ใช่ครับ ครั้งแรกเลย! ประมาณกี่นาทีถึงโรงแรมเหรอครับ?", tip: "'Roughly how long...' = ใช้เวลาประมาณนานแค่ไหน ฟังดูโปรมาก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Yeah, first visit! How's the traffic right now?", th: "ใช่ครับ มาครั้งแรกเลย ตอนนี้รถติดไหมครับ?", tip: "'How's the traffic?' ชวนคนขับคุยได้ธรรมชาติสุดๆ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, first time. How many minutes to the hotel?", th: "ครับ ครั้งแรก กี่นาทีถึงโรงแรมครับ?", tip: "เข้าใจง่ายทันทีครับ!", score: 85 }
          ]
        },
        {
          partnerText: "About twenty-five minutes if we take the highway. Would you like me to use the tollway to save time?",
          partnerTh: "ประมาณ 25 นาทีถ้าขึ้นทางด่วนครับ อยากให้ผมขึ้นทางด่วนเพื่อประหยัดเวลาไหมครับ?",
          goalTh: "ตกลงขึ้นทางด่วนหรือเลือกทางธรรมดาก็ได้",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Yes, please take the tollway. I'd love to get there a bit faster.", th: "ขึ้นทางด่วนเลยครับ อยากไปถึงเร็วหน่อยครับ", tip: "'tollway / expressway' = ทางด่วนเก็บค่าผ่านทาง", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "No rush at all — the regular road is totally fine!", th: "ไม่รีบเลยครับ วิ่งทางธรรมดาก็ได้สบายๆ!", tip: "'No rush at all' = ไม่รีบเลย ใช้ได้หลายสถานการณ์มาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, tollway is fine.", th: "ครับ ทางด่วนได้เลย", tip: "ชัดเจนทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "You got it! By the way, is the air conditioning comfortable back there?",
          partnerTh: "จัดไปครับ! ว่าแต่ข้างหลังแอร์เย็นสบายดีไหมครับ?",
          goalTh: "บอกว่าเย็นสบายดี หรือขอปรับแอร์ให้เบาลงนิดหน่อย",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "It's super comfortable, thank you for asking!", th: "เย็นสบายมากเลยครับ ขอบคุณที่ถามนะครับ!", tip: "'thank you for asking' ฟังดูน่ารักและมีมารยาทสุดๆ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Could you turn the AC down just a little bit? It's a bit chilly.", th: "ช่วยเบาแอร์ลงนิดนึงได้ไหมครับ เริ่มหนาวนิดหน่อย", tip: "'turn the AC down' = ลดแอร์, 'a bit chilly' = เย็น/หนาวนิดๆ", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, it feels great. Thanks!", th: "ครับ สบายดีมาก ขอบคุณ!", tip: "สั้นและสุภาพครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Here we are — Grand River Hotel! Would you like me to pull right up to the main entrance?",
          partnerTh: "ถึงแล้วครับ โรงแรมแกรนด์ริเวอร์! ให้ผมจอดเทียบหน้าประตูใหญ่เลยไหมครับ?",
          goalTh: "บอกว่าจอดตรงหน้าประตูได้เลย และถามว่าจ่ายด้วยบัตรได้ไหม",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Right by the entrance is perfect! Do you accept credit cards?", th: "จอดหน้าประตูได้เลยครับ รับบัตรเครดิตไหมครับ?", tip: "'Right by the entrance is perfect' ลื่นหูเหมือนเจ้าของภาษาเป๊ะ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Right here is great, thanks! How much do I owe you?", th: "จอดตรงนี้ได้เลยครับ ขอบคุณ! ทั้งหมดเท่าไหร่ครับ?", tip: "'How much do I owe you?' = ค่าโดยสารเท่าไหร่ ฝรั่งพูดบ่อยมาก!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Stop here please. Can I pay by card?", th: "จอดตรงนี้ครับ จ่ายบัตรได้ไหมครับ?", tip: "ชัดและใช้งานได้จริง 100%!", score: 86 }
          ]
        },
        {
          partnerText: "Card works great — thirty-two dollars total. Here's your suitcase. Enjoy your trip!",
          partnerTh: "จ่ายบัตรได้เลยครับ ทั้งหมด 32 ดอลลาร์ นี่กระเป๋าเดินทางของคุณครับ ขอให้เที่ยวให้สนุกนะครับ!",
          goalTh: "ขอบคุณคนขับและบอกลาอย่างเป็นมิตร",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thanks for the smooth ride! Have a great rest of your day.", th: "ขอบคุณที่ขับรถนิ่มมากนะครับ ขอให้วันนี้ราบรื่นนะครับ!", tip: "'smooth ride' = นั่งรถสบาย/ขับดีมาก คนขับยิ้มแก้มปริแน่นอน!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Thanks a lot, Sam! Drive safely!", th: "ขอบคุณมากครับแซม ขับรถปลอดภัยนะครับ!", tip: "'Drive safely!' ปิดท้ายได้อบอุ่นสุดๆ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you! Goodbye!", th: "ขอบคุณครับ บ๊ายบายครับ!", tip: "ง่าย สุภาพ ชัดเจนครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== EN 9: Office Daily Standup (6 turns) ========================
    {
      id: "rp-en-office",
      lang: "en",
      level: "B1 • ทำงาน & ประชุมทีม",
      accent: "#4F46E5",
      titleEn: "Team Standup Meeting",
      titleTh: "ประชุมอัปเดตงานตอนเช้ากับทีมอินเตอร์",
      partnerName: "Rachel",
      partnerRole: "หัวหน้าทีม (Project Manager)",
      partnerVoice: "female",
      settingTh: "คุณเข้าประชุม Daily Standup ออนไลน์กับหัวหน้าทีมต่างชาติ เพื่ออัปเดตงานและแจ้งเดดไลน์",
      turns: [
        {
          partnerText: "Morning everyone! Let's do a quick round of updates. How is your part of the launch going?",
          partnerTh: "มอร์นิ่งทุกคน! เรามาอัปเดตงานสั้นๆ กันเถอะ ส่วนงานเปิดตัวของคุณคืบหน้าไปถึงไหนแล้วคะ?",
          goalTh: "บอกว่างานคืบหน้าไปได้ดี และทำส่วนดีไซน์เสร็จแล้ว",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Morning Rachel! Things are moving smoothly — I finished the main design yesterday.", th: "มอร์นิ่งเรเชล! ทุกอย่างเดินหน้าไปได้สวยครับ ผมทำดีไซน์หลักเสร็จเมื่อวานแล้ว", tip: "'moving smoothly' = ราบรื่นดีมาก ภาษาประชุมระดับโปร!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Going well! I wrapped up the first draft and I'm testing it today.", th: "ไปได้ดีเลยครับ ผมทำดราฟต์แรกเสร็จแล้ว วันนี้กำลังเทสต์อยู่", tip: "'wrapped up' = ทำเสร็จเรียบร้อยแล้ว ใช้บ่อยมากในออฟฟิศ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "It is going well. I finished my main task yesterday.", th: "ไปได้ดีครับ ผมทำงานหลักเสร็จเมื่อวานแล้ว", tip: "ชัดเจนเข้าใจง่ายครับ!", score: 86 }
          ]
        },
        {
          partnerText: "That's awesome progress! Are there any blockers or anything the team can help you with?",
          partnerTh: "คืบหน้าดีมากเลยค่ะ มีติดขัดตรงไหนหรือมีอะไรให้ทีมช่วยไหมคะ?",
          goalTh: "บอกว่าตอนนี้ยังรอไฟล์จากทีมลูกค้า หรือบอกว่ายังไม่ติดขัดอะไร",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Just one small blocker — I'm still waiting for the final images from the client.", th: "ติดอยู่นิดเดียวครับ ตอนนี้ยังรอรูปชุดสุดท้ายจากฝั่งลูกค้าอยู่", tip: "'blocker' = จุดติดขัดที่ทำให้งานไปต่อไม่ได้ ศัพท์ฮิตทีม Tech/Startup!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "No blockers on my end right now, everything is on track!", th: "ฝั่งผมยังไม่ติดขัดอะไรครับ ทุกอย่างเป็นไปตามแผน!", tip: "'on my end' = ในส่วนของฉัน, 'on track' = ตามกำหนดการเป๊ะ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "No problems right now, thank you.", th: "ตอนนี้ไม่มีปัญหาอะไรครับ ขอบคุณครับ", tip: "สั้นและชัดเจนครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Got it, I'll follow up with them right after this call. Do you think we'll be ready for Friday's demo?",
          partnerTh: "รับทราบค่ะ เดี๋ยวฉันช่วยตามเรื่องให้หลังจบสายนี้ คิดว่าเราจะพร้อมสำหรับเดโม่วันศุกร์ไหมคะ?",
          goalTh: "ยืนยันว่าน่าจะทันวันศุกร์ หรือเสนอส่งตัวพรีวิวให้ดูก่อนวันพฤหัส",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Definitely! I'll share a preview link by Thursday afternoon so we can review it.", th: "ทันแน่นอนครับ! เดี๋ยวผมส่งลิงก์พรีวิวให้ภายในบ่ายวันพฤหัส จะได้ช่วยกันตรวจก่อน", tip: "'by Thursday afternoon' = ภายในบ่ายวันพฤหัส (เส้นตายชัดเจน!)", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Yes, we should be totally ready by Friday morning.", th: "ครับ เราน่าจะพร้อมเต็มที่ภายในเช้าวันศุกร์เลย", tip: "'totally ready' สร้างความมั่นใจให้หัวหน้าทีมครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, it will be ready on Friday.", th: "ครับ จะพร้อมในวันศุกร์ครับ", tip: "ตรงประเด็นชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Perfect! Also, would you be free for a quick fifteen-minute sync at two P.M. today?",
          partnerTh: "เยี่ยมเลยค่ะ แล้ววันนี้บ่ายสองโมงคุณพอจะว่างคุยสั้นๆ สัก 15 นาทีไหมคะ?",
          goalTh: "ตอบตกลงเวลาบ่ายสอง หรือขอเลื่อนเป็นบ่ายสามเพราะติดนัดอื่น",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Two P.M. works perfectly for me. Feel free to send over the calendar invite!", th: "บ่ายสองสะดวกมากเลยครับ ส่งปฏิทินนัดหมายมาได้เลยครับ!", tip: "'works perfectly for me' = สะดวกมากสำหรับผม ประโยคนัดประชุมอันดับ 1!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "I have a quick call at two — could we push it to three P.M. instead?", th: "บ่ายสองผมติดสายสั้นๆ นิดนึง เลื่อนเป็นบ่ายสามแทนได้ไหมครับ?", tip: "'push it to...' = ขอเลื่อนเวลาไปเป็น... สุภาพและมืออาชีพสุดๆ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, two P.M. is fine for me.", th: "ครับ บ่ายสองผมว่างครับ", tip: "ชัดเจนเข้าใจง่ายครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Sounds great, I'll lock that in! Before we wrap up, do you have any questions for the group?",
          partnerTh: "ดีเลยค่ะ เดี๋ยวฉันล็อกตารางไว้ให้! ก่อนจะจบประชุม มีคำถามอะไรฝากถึงทีมไหมคะ?",
          goalTh: "บอกว่าไม่มีคำถามเพิ่มเติมแล้ว ทุกอย่างเคลียร์มาก",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Everything is crystal clear on my side. Thanks for organizing, Rachel!", th: "ฝั่งผมชัดเจนทุกอย่างแล้วครับ ขอบคุณที่จัดประชุมนะเรเชล!", tip: "'crystal clear' = ชัดเจนแจ่มแจ้งสุดๆ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "All good here! Ready to dive in.", th: "เรียบร้อยดีครับ พร้อมลุยงานเลย!", tip: "'dive in' = ลงมือลุยงานทันที ฟังดูแอ็กทีฟมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "No questions from me, thank you.", th: "ผมไม่มีคำถามครับ ขอบคุณครับ", tip: "สุภาพชัดเจนครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Awesome, thanks everyone! Let's have a productive day and talk later!",
          partnerTh: "ยอดเยี่ยมค่ะ ขอบคุณทุกคน! ขอให้ทำงานราบรื่นแล้วคุยกันทีหลังนะคะ!",
          goalTh: "ขอบคุณและบอกลาเพื่อนร่วมทีม",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thanks everyone! Catch you all later.", th: "ขอบคุณทุกคนครับ แล้วเจอกันทีหลังนะครับ", tip: "'Catch you all later' ปิดสายประชุม Zoom ได้เป็นธรรมชาติมาก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Have a great one, team! Bye!", th: "ขอให้มีวันที่ดีนะทุกคน บายครับ!", tip: "'Have a great one' ฝรั่งพูดปิดท้ายทุกวัน!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you, bye everyone!", th: "ขอบคุณครับ บ๊ายบายทุกคน!", tip: "สุภาพน่ารักครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== EN 10: Gym Membership Inquiry (6 turns) ========================
    {
      id: "rp-en-gym",
      lang: "en",
      level: "A2 • ไลฟ์สไตล์ & สุขภาพ",
      accent: "#0284C7",
      titleEn: "Joining a Fitness Club",
      titleTh: "สอบถามสมัครสมาชิกฟิตเนส & ทดลองเล่นฟรี",
      partnerName: "Jake",
      partnerRole: "เจ้าหน้าที่ฟิตเนส (Club Advisor)",
      partnerVoice: "male",
      settingTh: "คุณแวะเข้าไปดูฟิตเนสใกล้ที่พัก เพื่อสอบถามราคารายเดือน คลาสโยคะ และขอทดลองเล่นฟรี",
      turns: [
        {
          partnerText: "Hey there! Welcome to Pulse Fitness. Are you here for a workout or looking to check out our memberships?",
          partnerTh: "สวัสดีครับ! ยินดีต้อนรับสู่ Pulse Fitness วันนี้มาออกกำลังกายหรือมาดูแพ็กเกจสมาชิกครับ?",
          goalTh: "บอกว่าสนใจดูแพ็กเกจสมาชิกรายเดือน",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Hi! I just moved nearby and I'm interested in a monthly membership.", th: "สวัสดีครับ ผมเพิ่งย้ายมาอยู่แถวนี้ เลยสนใจสมัครสมาชิกรายเดือนครับ", tip: "'interested in...' ใช้เปิดบทสนทนาสอบถามบริการได้ดีมากครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Hey! Could you tell me a bit about your membership plans?", th: "หวัดดีครับ ช่วยเล่าเรื่องแพ็กเกจสมาชิกให้ฟังหน่อยได้ไหมครับ?", tip: "'tell me a bit about...' ฟังดูเป็นกันเองและสุภาพมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Hi, I want to check monthly membership prices.", th: "สวัสดีครับ อยากเช็กราคาสมาชิกรายเดือนครับ", tip: "ตรงประเด็นชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Welcome to the neighborhood! Our standard plan is forty dollars a month with full gym access. What kind of workouts do you enjoy?",
          partnerTh: "ยินดีต้อนรับสู่ย่านนี้ครับ! แพ็กเกจมาตรฐานเดือนละ 40 ดอลลาร์ เข้าใช้เครื่องเล่นได้ครบ ปกติชอบออกกำลังกายแนวไหนครับ?",
          goalTh: "บอกว่าชอบวิ่งคาร์ดิโอ เวตเทรนนิ่ง หรือคลาสโยคะ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Mostly weight training and treadmill running, plus yoga classes on weekends.", th: "ส่วนใหญ่เล่นเวตกับวิ่งลู่วิ่งครับ แล้วก็อยากเข้าคลาสโยคะวันหยุดด้วย", tip: "'treadmill' = ลู่วิ่งไฟฟ้า, 'weight training' = เวตเทรนนิ่ง", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "I'm mainly into cardio and group cycling classes!", th: "ผมเน้นคาร์ดิโอกับคลาสปั่นจักรยานเป็นหลักเลยครับ!", tip: "'I'm mainly into...' = ฉันเน้น/ชอบแนวนี้เป็นหลัก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "I like running and yoga classes.", th: "ผมชอบวิ่งกับคลาสโยคะครับ", tip: "สื่อสารเข้าใจ 100% ครับ!", score: 85 }
          ]
        },
        {
          partnerText: "You're in luck — all group classes like yoga and cycling are included! Do you have any questions about our opening hours?",
          partnerTh: "โชคดีเลยครับ คลาสกลุ่มอย่างโยคะและปั่นจักรยานรวมในราคาแล้ว! อยากสอบถามเรื่องเวลาเปิด-ปิดด้วยไหมครับ?",
          goalTh: "ถามเวลาเปิดปิดและถามว่ามีห้องอาบน้ำ/ล็อกเกอร์ฟรีไหม",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Yes, what time do you open and close, and are lockers and showers free?", th: "ครับ ที่นี่เปิดปิดกี่โมงครับ แล้วล็อกเกอร์กับห้องอาบน้ำใช้ฟรีไหมครับ?", tip: "'lockers and showers' = ตู้ล็อกเกอร์และห้องอาบน้ำ", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "How late are you open on weekdays? I usually work out after work.", th: "วันธรรมดาเปิดดึกสุดกี่โมงครับ? ปกติผมมาเล่นหลังเลิกงาน", tip: "'How late are you open?' = เปิดดึกถึงกี่โมง ฝรั่งถามแบบนี้ประจำ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "What are your opening hours?", th: "เปิดปิดกี่โมงครับ?", tip: "สั้นและชัดครับ!", score: 85 }
          ]
        },
        {
          partnerText: "We're open six A.M. to eleven P.M. every day, with free showers and towels! Would you like to try a free three-day pass first?",
          partnerTh: "เปิดทุกวัน 6 โมงเช้าถึง 5 ทุ่ม พร้อมห้องอาบน้ำและผ้าเช็ดตัวฟรีครับ! อยากลองรับบัตรทดลองเล่นฟรี 3 วันก่อนไหมครับ?",
          goalTh: "ตอบรับบัตรทดลองเล่นฟรี 3 วันอย่างยินดี",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "That sounds amazing! I'd love to try the three-day pass before signing up.", th: "ฟังดูเยี่ยมเลยครับ! ขอลองบัตร 3 วันก่อนตัดสินใจสมัครนะครับ", tip: "'signing up' = สมัครสมาชิก", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Yes please! That's a great way to test out the equipment.", th: "เอาเลยครับ! จะได้ลองเทสต์เครื่องเล่นดูด้วย", tip: "'test out' = ทดลองใช้งานจริง", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, I want the free pass please.", th: "ครับ ขอบัตรทดลองเล่นฟรีครับ", tip: "สื่อสารเข้าใจทันทีครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Awesome! I just need your name and email to activate your pass, and there's no cancellation fee if you join later.",
          partnerTh: "เยี่ยมเลยครับ! ขอแค่ชื่อกับอีเมลเพื่อเปิดสิทธิ์ให้ แล้วถ้าสมัครทีหลังก็ไม่มีค่ายกเลิกสัญญานะครับ",
          goalTh: "ให้ชื่อและบอกว่าพร้อมเริ่มเล่นวันพรุ่งนี้เช้า",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Sure, my name is Alex and I'm planning to start tomorrow morning!", th: "ได้เลยครับ ผมชื่ออเล็กซ์ ตั้งใจจะมาเริ่มเล่นพรุ่งนี้เช้าเลยครับ!", tip: "'planning to...' = วางแผนจะ...", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "No problem, I'll type my email right here. Good to know there's no fee!", th: "ได้เลยครับ เดี๋ยวพิมพ์อีเมลให้ตรงนี้ ดีเลยที่ไม่มีค่ายกเลิก!", tip: "'Good to know' = ดีเลยที่ได้รู้ไว้ ฝรั่งพูดบ่อยสุดๆ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "My name is Alex. I will start tomorrow.", th: "ชื่ออเล็กซ์ครับ เดี๋ยวเริ่มพรุ่งนี้ครับ", tip: "ชัดเจนเข้าใจง่ายครับ!", score: 86 }
          ]
        },
        {
          partnerText: "All activated! Just scan your phone at the front gate whenever you arrive. See you tomorrow!",
          partnerTh: "เปิดสิทธิ์เรียบร้อยครับ! มาถึงเมื่อไหร่สแกนมือถือหน้าประตูได้เลย แล้วเจอกันพรุ่งนี้นะครับ!",
          goalTh: "ขอบคุณและบอกลา",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you so much for showing me around, Jake! See you tomorrow.", th: "ขอบคุณมากที่พาชมฟิตเนสนะเจค! เจอกันพรุ่งนี้ครับ", tip: "'showing me around' = พาเดินชมสถานที่", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Thanks a lot! Looking forward to my first workout!", th: "ขอบคุณมากครับ ตื่นเต้นอยากมาเล่นวันแรกแล้ว!", tip: "'Looking forward to...' = ตั้งตารอคอย...", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you! See you tomorrow!", th: "ขอบคุณครับ เจอกันพรุ่งนี้ครับ!", tip: "สั้นและเป็นมิตรครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== EN 11: Rescheduling by Phone (6 turns) ========================
    {
      id: "rp-en-dentist",
      lang: "en",
      level: "B1 • โทรศัพท์ & นัดหมาย",
      accent: "#7C3AED",
      titleEn: "Rescheduling an Appointment",
      titleTh: "โทรเลื่อนนัดหมอฟันทางโทรศัพท์",
      partnerName: "Hannah",
      partnerRole: "เจ้าหน้าที่คลินิก (Receptionist)",
      partnerVoice: "female",
      settingTh: "คุณติดงานด่วนจึงต้องโทรไปคลินิกทันตกรรมเพื่อขอเลื่อนนัดขูดหินปูนจากวันพรุ่งนี้ไปเป็นสัปดาห์หน้า",
      turns: [
        {
          partnerText: "Good afternoon, BrightSmile Dental Clinic, Hannah speaking. How may I assist you?",
          partnerTh: "สวัสดีตอนบ่ายค่ะ คลินิกทันตกรรม BrightSmile ฮันนาห์รับสายค่ะ ให้ช่วยเรื่องอะไรดีคะ?",
          goalTh: "แจ้งว่าโทรมาขอเลื่อนนัดตรวจฟันวันพรุ่งนี้",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Hi Hannah, I'm calling to reschedule my dental appointment for tomorrow.", th: "สวัสดีครับฮันนาห์ ผมโทรมาขอเลื่อนนัดตรวจฟันของวันพรุ่งนี้ครับ", tip: "'I'm calling to reschedule...' ประโยคเปิดสายเลื่อนนัดที่โปรที่สุด!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Hello! Something came up at work, so I need to move my appointment tomorrow.", th: "สวัสดีครับ พอดีมีงานด่วนเข้า เลยต้องขอขยับนัดวันพรุ่งนี้ออกไปหน่อยครับ", tip: "'Something came up' = มีธุระด่วนเข้ามา เจ้าของภาษาใช้บ่อยมาก!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Hello, I want to change my appointment tomorrow.", th: "สวัสดีครับ ผมอยากเปลี่ยนวันนัดพรุ่งนี้ครับ", tip: "ชัดเจนเข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "No problem at all! May I have your full name so I can pull up your booking?",
          partnerTh: "ไม่มีปัญหาเลยค่ะ ขอทราบชื่อ-นามสกุลเพื่อดึงข้อมูลการจองหน่อยได้ไหมคะ?",
          goalTh: "บอกชื่อและเวลาที่นัดไว้เดิม (10 โมงเช้า)",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Sure, it's Alex Lee, and my original slot was ten A.M. tomorrow.", th: "ได้ครับ ชื่ออเล็กซ์ ลี ครับ นัดเดิมคือสิบโมงเช้าพรุ่งนี้ครับ", tip: "'original slot' = ช่วงเวลานัดเดิม ศัพท์ธรรมชาติมาก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "It's under Alex Lee — ten o'clock tomorrow morning.", th: "จองไว้ในชื่ออเล็กซ์ ลี ครับ สิบโมงเช้าพรุ่งนี้", tip: "'under [ชื่อ]' ใช้ได้ทั้งโรงแรม ร้านอาหาร และคลินิก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "My name is Alex Lee. Ten A.M. tomorrow.", th: "ผมชื่ออเล็กซ์ ลี ครับ สิบโมงเช้าพรุ่งนี้", tip: "สั้นและชัดครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Found it! We have openings next Tuesday at eleven A.M. or next Thursday at three P.M. Which works better for you?",
          partnerTh: "เจอแล้วค่ะ เรามีคิวว่างวันอังคารหน้า 11:00 น. หรือวันพฤหัสหน้า 15:00 น. สะดวกวันไหนกว่าคะ?",
          goalTh: "เลือกวันอังคารหน้า 11 โมง หรือวันพฤหัสหน้าบ่ายสาม",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Next Thursday at three P.M. works much better for me, please!", th: "วันพฤหัสหน้าบ่ายสามสะดวกกว่าเยอะเลยครับ เอาคิวนั้นนะครับ!", tip: "'works much better for me' ใช้เลือกเวลานัดได้เนียนมาก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Let's go with next Tuesday at eleven A.M.!", th: "เอาเป็นวันอังคารหน้า 11 โมงเช้าเลยครับ!", tip: "'Let's go with...' = ตกลงเอาตัวเลือกนี้เลย!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Next Tuesday at eleven A.M., please.", th: "วันอังคารหน้า 11 โมงเช้าครับ", tip: "เข้าใจตรงกัน 100% ครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Got you booked in! Would you like us to send a reminder message by SMS or email?",
          partnerTh: "ลงคิวใหม่ให้เรียบร้อยแล้วค่ะ อยากให้ส่งข้อความแจ้งเตือนทาง SMS หรืออีเมลดีคะ?",
          goalTh: "เลือกรับแจ้งเตือนทาง SMS หรืออีเมล",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "An SMS reminder would be super helpful, thank you!", th: "แจ้งเตือนทาง SMS จะช่วยได้มากเลยครับ ขอบคุณครับ!", tip: "'would be super helpful' ฟังดูน่ารักและขอบคุณอย่างจริงใจ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Email works best for me, thanks!", th: "ทางอีเมลสะดวกสุดครับ ขอบคุณครับ!", tip: "สั้น กระชับ ชัดเจนครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "By SMS, please.", th: "ทาง SMS ครับ", tip: "เข้าใจทันทีครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Done! Just a quick reminder to arrive ten minutes early. Is there anything else I can help with?",
          partnerTh: "เรียบร้อยค่ะ ฝากมาถึงก่อนเวลา 10 นาทีนะคะ มีอะไรให้ช่วยเพิ่มเติมไหมคะ?",
          goalTh: "บอกว่าไม่มีแล้ว ขอบคุณมากที่ช่วยเลื่อนนัดให้",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "That's everything! Sorry again for the last-minute change.", th: "เรียบร้อยแค่นี้เลยครับ ขอโทษอีกครั้งที่ขอเลื่อนกะทันหันนะครับ", tip: "'last-minute change' = การเปลี่ยนแปลงกะทันหัน มารยาทดีมากครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "All set, thanks for being so flexible!", th: "เรียบร้อยครับ ขอบคุณที่ยืดหยุ่นช่วยเลื่อนให้นะครับ!", tip: "'so flexible' = ยืดหยุ่น/ใจดีมาก ฝรั่งชอบคำชมนี้!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "No, that is all. Thank you!", th: "ไม่มีแล้วครับ แค่นี้ครับ ขอบคุณ!", tip: "สุภาพชัดเจนครับ!", score: 85 }
          ]
        },
        {
          partnerText: "No worries at all! We'll see you next week. Have a lovely afternoon!",
          partnerTh: "ไม่เป็นไรเลยค่ะ แล้วเจอกันสัปดาห์หน้านะคะ ขอให้มีช่วงบ่ายที่สดใสค่ะ!",
          goalTh: "กล่าวขอบคุณและวางสายอย่างสุภาพ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you, Hannah! You have a lovely afternoon too. Goodbye!", th: "ขอบคุณครับฮันนาห์ ขอให้มีช่วงบ่ายที่ดีเช่นกันนะครับ สวัสดีครับ!", tip: "การทวนคำอวยพรกลับก่อนวางสายทำให้ดูมืออาชีพมากครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Thanks again, bye!", th: "ขอบคุณอีกครั้งนะครับ บายครับ!", tip: "สั้นและเป็นธรรมชาติครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you, goodbye!", th: "ขอบคุณครับ สวัสดีครับ!", tip: "สุภาพใช้ได้ทุกสายครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== EN 12: Fine Dining Restaurant (6 turns) ========================
    {
      id: "rp-en-restaurant",
      lang: "en",
      level: "A2 • ร้านอาหาร & การกิน",
      accent: "#D97706",
      titleEn: "Dinner at a Bistro",
      titleTh: "จองโต๊ะ สั่งสเต๊ก และเช็กบิลที่ร้านอาหารฝรั่ง",
      partnerName: "Marco",
      partnerRole: "บริกร (Waiter)",
      partnerVoice: "male",
      settingTh: "คุณพาเพื่อนมากินมื้อค่ำที่ร้านอาหารฝรั่ง เลือกโต๊ะ ถามเมนูแนะนำ สั่งระดับความสุกสเต๊ก และขอเช็กบิล",
      turns: [
        {
          partnerText: "Good evening! Welcome to Olive Bistro. Do you have a reservation or a table for how many?",
          partnerTh: "สวัสดีตอนเย็นครับ ยินดีต้อนรับสู่ Olive Bistro จองโต๊ะไว้ไหมครับ หรือมากันกี่ท่านครับ?",
          goalTh: "บอกว่าไม่ได้จองไว้ และขอโต๊ะสำหรับ 2 ท่าน",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Hi! No reservation, could we get a table for two, please?", th: "สวัสดีครับ ไม่ได้จองไว้ ขอโต๊ะสำหรับ 2 ที่หน่อยได้ไหมครับ?", tip: "'a table for two' = โต๊ะสำหรับ 2 ท่าน ประโยคมาตรฐานทุกร้านอาหาร!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Just two of us tonight — anywhere near the window would be lovely!", th: "คืนนี้มากัน 2 คนครับ ถ้าได้โต๊ะริมหน้าต่างจะดีมากเลย!", tip: "'Just two of us' ฟังดูอบอุ่นและธรรมชาติสุดๆ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Table for two, please.", th: "โต๊ะ 2 ที่ครับ", tip: "สั้น ชัด รอด 100% ครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Right this way! Here are your menus. Can I start you off with some drinks?",
          partnerTh: "เชิญทางนี้เลยครับ! นี่เมนูครับ รับเครื่องดื่มอะไรก่อนไหมครับ?",
          goalTh: "สั่งน้ำเปล่าหรือน้ำส้มคั้นก่อนดูเมนูอาหาร",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Could we start with two glasses of sparkling water, please?", th: "ขอเริ่มด้วยน้ำแร่มีฟอง 2 แก้วก่อนนะครับ", tip: "ในร้านฝรั่งจะมี 'still water' (น้ำเปล่าธรรมดา) กับ 'sparkling water' (น้ำมีฟอง)!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Just tap water with ice for now, thanks!", th: "ขอน้ำเปล่าใส่น้ำแข็งก่อนนะครับ ขอบคุณครับ!", tip: "'for now' = เอาแค่นี้ก่อนในตอนนี้ ใช้บ่อยมากในร้านอาหาร!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Two iced waters, please.", th: "ขอน้ำเย็น 2 แก้วครับ", tip: "เข้าใจง่ายทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Coming right up! Have you had a chance to look at the mains, or would you like a recommendation?",
          partnerTh: "รอสักครู่ครับ! ดูอาหารจานหลักหรือยังครับ หรืออยากให้ผมแนะนำเมนูเด็ดไหมครับ?",
          goalTh: "ขอให้พนักงานแนะนำเมนูซิกเนเจอร์ของร้าน",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Yes please! What's your most popular dish here?", th: "แนะนำหน่อยครับ! เมนูที่ขายดีที่สุดของที่นี่คืออะไรครับ?", tip: "'most popular dish' = เมนูยอดฮิตที่สุด สั่งตามนี้ไม่มีพลาด!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "I'm ready to order — I'll go with the grilled salmon and a side salad.", th: "พร้อมสั่งแล้วครับ ผมเอาแซลมอนย่างกับสลัดจานเล็กครับ", tip: "'I'll go with...' = ผมเลือกสั่งจานนี้ครับ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "What do you recommend?", th: "คุณแนะนำจานไหนครับ?", tip: "สั้นและใช้ได้ผลทุกร้านครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Our ribeye steak and truffle pasta are top favorites! If you order steak, how would you like it cooked — or any food allergies?",
          partnerTh: "สเต๊กริบอายกับพาสต้าทรัฟเฟิลคือจานโปรดของลูกค้าเลยครับ! ถ้าสั่งสเต๊กชอบความสุกระดับไหน หรือแพ้อาหารอะไรไหมครับ?",
          goalTh: "สั่งความสุกแบบ Medium Rare และบอกว่าไม่แพ้อาหารอะไร",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "I'll have the ribeye cooked medium rare, please, and no allergies at all.", th: "ผมเอาสเต๊กริบอายแบบมีเดียมแรร์ครับ และไม่แพ้อาหารเลยครับ", tip: "ความสุกสเต๊ก: rare → medium rare → medium → well done!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Sounds delicious! Let's do the truffle pasta instead — I'm allergic to nuts.", th: "ฟังดูน่ากินมาก! เอาเป็นพาสต้าทรัฟเฟิลแทนครับ ผมแพ้ถั่วนะครับ", tip: "บอกเรื่องแพ้อาหาร ('allergic to...') สำคัญมากเวลาเที่ยวต่างประเทศ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Medium steak please. No allergies.", th: "สเต๊กสุกกลางครับ ไม่แพ้อาหารครับ", tip: "สื่อสารชัดเจนครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Excellent choice! How is everything tasting so far? Would you like dessert or the check when you're ready?",
          partnerTh: "เลือกได้ดีมากครับ! อาหารอร่อยถูกปากไหมครับ? รับของหวานเพิ่มหรือจะรับเช็กบิลเมื่อพร้อมดีครับ?",
          goalTh: "ชมว่าอาหารอร่อยมาก และขอเช็กบิลเลย",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Everything was absolutely delicious! Could we get the check whenever you're ready?", th: "อาหารอร่อยมากทุกจานเลยครับ ขอเช็กบิลตอนที่คุณสะดวกได้เลยนะครับ", tip: "'whenever you're ready' ทำให้การเรียกเช็กบิลดูมีระดับและสุภาพสุดๆ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "It was amazing, we're stuffed! Just the bill, please.", th: "อร่อยมากเลย อิ่มแปล้แล้วครับ! ขอเช็กบิลเลยครับ", tip: "'I'm stuffed!' = อิ่มจนพุงกางแล้ว ธรรมชาติกว่า 'I'm very full'!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Very delicious! Check please.", th: "อร่อยมากครับ เช็กบิลด้วยครับ", tip: "เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "Here is your receipt! Thank you for dining with us tonight — hope to see you again soon!",
          partnerTh: "นี่ใบเสร็จครับ! ขอบคุณที่มาทานมื้อค่ำกับเราคืนนี้นะครับ หวังว่าจะได้ต้อนรับอีกเร็วๆ นี้ครับ!",
          goalTh: "ขอบคุณบริกรและชมการบริการก่อนออกจากร้าน",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you for the wonderful service, Marco! We'll definitely be back.", th: "ขอบคุณสำหรับการบริการที่ยอดเยี่ยมนะมาร์โค! พวกเราจะกลับมาอีกแน่นอนครับ", tip: "'We'll definitely be back' คำชมที่ร้านอาหารชอบได้ยินที่สุด!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Thanks for a great dinner! Have a good night!", th: "ขอบคุณสำหรับมื้อค่ำที่ยอดเยี่ยมครับ ฝันดีครับ!", tip: "สั้นและอบอุ่นมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you! Good night!", th: "ขอบคุณครับ ราตรีสวัสดิ์ครับ!", tip: "สุภาพชัดเจนครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== ZH 1: Ordering Bubble Tea (6 turns) ========================
    {
      id: "rp-zh-milktea",
      lang: "zh",
      level: "HSK 1–2 • ร้านอาหารจีน",
      accent: "#0F766E",
      titleEn: "点奶茶 (Diǎn nǎichá)",
      titleTh: "สั่งชานมไข่มุกสไตล์คนจีนแท้",
      partnerName: "小美 (Xiǎoměi)",
      partnerRole: "พนักงานร้านชานม",
      partnerVoice: "female",
      settingTh: "คุณยืนอยู่หน้าร้านชานมยอดฮิตในเซี่ยงไฮ้ อยากสั่งชานมไข่มุก เพิ่มท็อปปิ้ง หวานน้อย น้ำแข็งน้อย",
      turns: [
        {
          partnerText: "你好，欢迎光临！请问今天想喝点什么？",
          partnerPinyin: "Nǐ hǎo, huānyíng guānglín! Qǐngwèn jīntiān xiǎng hē diǎn shénme?",
          partnerTh: "สวัสดีค่ะ ยินดีต้อนรับค่ะ วันนี้อยากดื่มอะไรดีคะ?",
          goalTh: "สั่งชานมไข่มุกแก้วกลาง 1 แก้ว",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "你好，我要一杯中杯的珍珠奶茶。", pinyin: "Nǐ hǎo, wǒ yào yì bēi zhōngbēi de zhēnzhū nǎichá.", th: "สวัสดีครับ ขอชานมไข่มุกแก้วกลาง 1 แก้วครับ", tip: "中杯 (จงเปย) = แก้วกลาง, 珍珠奶茶 (เจินจูหน่ายฉา) = ชานมไข่มุก!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "请给我来一杯珍珠奶茶，谢谢。", pinyin: "Qǐng gěi wǒ lái yì bēi zhēnzhū nǎichá, xièxie.", th: "ขอชานมไข่มุกให้ผมสักแก้วครับ ขอบคุณครับ", tip: "'给我来一杯...' สำนวนสั่งของกินที่คนจีนใช้ทุกวัน!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "一杯珍珠奶茶，谢谢。", pinyin: "Yì bēi zhēnzhū nǎichá, xièxie.", th: "ชานมไข่มุก 1 แก้ว ขอบคุณครับ", tip: "สั้น ชัด คนขายเข้าใจทันที 100% ครับ!", score: 86 }
          ]
        },
        {
          partnerText: "好的，请问要多少冰，甜度怎么选？",
          partnerPinyin: "Hǎo de, qǐngwèn yào duōshao bīng, tiándù zěnme xuǎn?",
          partnerTh: "ได้ค่ะ รับน้ำแข็งแค่ไหน และเลือกระดับความหวานแบบไหนดีคะ?",
          goalTh: "สั่งน้ำแข็งน้อย (少冰) และหวานครึ่งเดียว (半糖)",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "少冰，半糖就可以了。", pinyin: "Shǎobīng, bàntáng jiù kěyǐ le.", th: "น้ำแข็งน้อย หวานครึ่งเดียวพอครับ", tip: "สูตรทองคำ: 少冰 (น้ำแข็งน้อย) + 半糖 (หวาน 50%) หรือ 微糖 (หวาน 30%)!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "麻烦去冰，微糖，谢谢！", pinyin: "Máfan qùbīng, wēitáng, xièxie!", th: "รบกวนไม่ใส่น้ำแข็ง หวานน้อยครับ ขอบคุณ!", tip: "去冰 = ไม่เอาน้ำแข็ง, 麻烦 = รบกวนหน่อยครับ สุภาพมาก!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "少冰，少糖。", pinyin: "Shǎobīng, shǎotáng.", th: "น้ำแข็งน้อย หวานน้อยครับ", tip: "4 พยางค์จำง่าย ใช้ได้ทุกร้านในจีนครับ!", score: 88 }
          ]
        },
        {
          partnerText: "需要另外加小料吗？比如布丁或者椰果？",
          partnerPinyin: "Xūyào lìngwài jiā xiǎoliào ma? Bǐrú bùdīng huòzhě yēguǒ?",
          partnerTh: "ต้องการเพิ่มท็อปปิ้งไหมคะ? เช่น พุดดิ้ง หรือ วุ้นมะพร้าว?",
          goalTh: "ขอเพิ่มพุดดิ้ง (布丁) หรือบอกว่าไม่ต้องเพิ่มท็อปปิ้ง",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "再加一份布丁吧，谢谢！", pinyin: "Zài jiā yí fèn bùdīng ba, xièxie!", th: "เพิ่มพุดดิ้งอีกที่นึงครับ ขอบคุณครับ!", tip: "加小料 (เจีย เสี่ยวเลี่ยว) = เพิ่มท็อปปิ้ง, 布丁 = พุดดิ้ง!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "不用加小料了，这样就很好。", pinyin: "Búyòng jiā xiǎoliào le, zhèyàng jiù hěn hǎo.", th: "ไม่ต้องเพิ่มท็อปปิ้งแล้วครับ แบบนี้ดีมากแล้ว", tip: "ปฏิเสธการเพิ่มท็อปปิ้งได้สุภาพนุ่มนวลมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "加布丁，谢谢。", pinyin: "Jiā bùdīng, xièxie.", th: "เพิ่มพุดดิ้งครับ ขอบคุณ", tip: "สั้นและเข้าใจตรงกันทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "请问是这里喝还是打包带走？我们现在第二杯半价哦。",
          partnerPinyin: "Qǐngwèn shì zhèlǐ hē háishi dǎbāo dàizǒu? Wǒmen xiànzài dì-èr bēi bànjià o.",
          partnerTh: "ดื่มที่นี่หรือรับกลับดีคะ? ตอนนี้แก้วที่สองลดครึ่งราคาด้วยนะคะ",
          goalTh: "บอกว่าดื่มคนเดียวเอาแค่แก้วเดียว และรับกลับบ้าน",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "我一个人喝不完，一杯打包带走就行。", pinyin: "Wǒ yí gè rén hē bù wán, yì bēi dǎbāo dàizǒu jiù xíng.", th: "ผมอยู่คนเดียวดื่มไม่หมดครับ เอาแก้วเดียวใส่ถุงกลับบ้านพอครับ", tip: "'喝不完' = ดื่มไม่หมด, '打包带走' = ห่อกลับบ้าน โคตรธรรมชาติ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "哇真划算！那再来一杯乌龙茶，一起打包吧。", pinyin: "Wa zhēn huásuàn! Nà zài lái yì bēi wūlóngchá, yìqǐ dǎbāo ba.", th: "ว้าวคุ้มจัง! งั้นเอาชาอู่หลงอีกแก้ว ใส่ถุงกลับด้วยกันเลยครับ", tip: "划算 (หวาซ่วน = คุ้มค่ามาก) คำฮิตของคนจีน!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "打包带走，一杯就好。", pinyin: "Dǎbāo dàizǒu, yì bēi jiù hǎo.", th: "รับกลับบ้านครับ แก้วเดียวพอ", tip: "กระชับชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "好的，总价已经在屏幕上了，请问您怎么支付？",
          partnerPinyin: "Hǎo de, zǒngjià yǐjīng zài píngmù shàng le, qǐngwèn nín zěnme zhīfù?",
          partnerTh: "ได้ค่ะ ราคารวมขึ้นบนหน้าจอแล้ว ชำระด้วยวิธีไหนดีคะ?",
          goalTh: "บอกว่าจ่ายผ่าน WeChat Pay / Alipay",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "我用微信支付，扫这个二维码吗？", pinyin: "Wǒ yòng Wēixìn zhīfù, sǎo zhège èrwéimǎ ma?", th: "ผมจ่ายด้วย WeChat Pay ครับ สแกนคิวอาร์โค้ดอันนี้ใช่ไหมครับ?", tip: "扫二维码 (เส่า เอ้อร์เหวยหม่า) = สแกน QR Code ใช้ทุกวันในจีน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我用支付宝付款，请扫我吧。", pinyin: "Wǒ yòng Zhīfùbǎo fùkuǎn, qǐng sǎo wǒ ba.", th: "ผมจ่ายด้วย Alipay ครับ เชิญสแกนเครื่องผมได้เลย", tip: "'请扫我' (สแกนบาร์โค้ดบนจอมือถือฉันได้เลย) สไตล์จีนแท้ 100%!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "我用支付宝，谢谢。", pinyin: "Wǒ yòng Zhīfùbǎo, xièxie.", th: "ผมใช้ Alipay ครับ ขอบคุณ", tip: "เข้าใจทันทีครับ!", score: 88 }
          ]
        },
        {
          partnerText: "支付成功啦！请稍等两分钟，这是您的小票，祝您愉快！",
          partnerPinyin: "Zhīfù chénggōng la! Qǐng shāoděng liǎng fēnzhōng, zhè shì nín de xiǎopiào, zhù nín yúkuài!",
          partnerTh: "ชำระเงินสำเร็จแล้วค่ะ รอสัก 2 นาทีนะคะ นี่ใบเสร็จของคุณ ขอให้มีความสุขค่ะ!",
          goalTh: "ขอบคุณพนักงานแบบสุภาพเป็นธรรมชาติ",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "好的，辛苦了，谢谢你！", pinyin: "Hǎo de, xīnkǔ le, xièxie nǐ!", th: "ได้ครับ เหนื่อยหน่อยนะครับ ขอบคุณครับ!", tip: "辛苦了 (ซินขู่เลอ) พูดแล้วคนจีนยิ้มปลื้มทุกคนครับ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "太谢谢了，等会儿我过来拿！", pinyin: "Tài xièxie le, děnghuìr wǒ guòlái ná!", th: "ขอบคุณมากครับ เดี๋ยวผมเดินมารับนะครับ!", tip: "等会儿 (เดี๋ยวสักครู่) เป็นภาษาพูดที่ลื่นมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢！", pinyin: "Xièxie!", th: "ขอบคุณครับ!", tip: "สั้น สุภาพ ใช้ได้ทุกที่ครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== ZH 2: Night Market Bargaining (6 turns) ========================
    {
      id: "rp-zh-market",
      lang: "zh",
      level: "HSK 2 • ต่อราคาตลาดจีน",
      accent: "#D97706",
      titleEn: "夜市砍价 (Yèshì kǎnjià)",
      titleTh: "ต่อราคาซื้อของที่ตลาดกลางคืน",
      partnerName: "王老板 (Wáng lǎobǎn)",
      partnerRole: "เจ้าของร้านของฝาก",
      partnerVoice: "male",
      settingTh: "คุณเจอพัดจีนสวยมากที่ตลาดกลางคืน ลองถามราคา เช็กคุณภาพ และต่อรองกับเถ้าแก่อย่างสนุกๆ",
      turns: [
        {
          partnerText: "你好！来看看吧，这些手工扇子都是新到的，你喜欢哪一把？",
          partnerPinyin: "Nǐ hǎo! Lái kànkan ba, zhèxiē shǒugōng shànzi dōu shì xīndào de, nǐ xǐhuan nǎ yì bǎ?",
          partnerTh: "สวัสดีครับ มาดูได้เลย พัดทำมือพวกนี้เพิ่งมาใหม่ ชอบอันไหนครับ?",
          goalTh: "ถามราคาพัดสีน้ำเงินอันนี้",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "老板，请问这把蓝色的扇子多少钱？", pinyin: "Lǎobǎn, qǐngwèn zhè bǎ lánsè de shànzi duōshao qián?", th: "เถ้าแก่ครับ พัดสีน้ำเงินอันนี้ราคาเท่าไหร่ครับ?", tip: "เรียก 老板 (เถ้าแก่) เปิดการคุยแบบเป็นกันเองสุดๆ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "你好，我想看看这个，怎么卖呀？", pinyin: "Nǐ hǎo, wǒ xiǎng kànkan zhège, zěnme mài ya?", th: "สวัสดีครับ ขอดูอันนี้หน่อย ขายยังไงครับ?", tip: "'怎么卖' (ขายยังไง) ภาษาตลาดจีนแท้!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "这个多少钱？", pinyin: "Zhège duōshao qián?", th: "อันนี้เท่าไหร่ครับ?", tip: "ประโยคเอาตัวรอดอันดับ 1 ครับ!", score: 85 }
          ]
        },
        {
          partnerText: "这把质量特别好，竹子做的，八十块钱，很划算的！",
          partnerPinyin: "Zhè bǎ zhìliàng tèbié hǎo, zhúzi zuò de, bāshí kuài qián, hěn huásuàn de!",
          partnerTh: "อันนี้คุณภาพดีมาก ทำจากไม้ไผ่ครับ 80 หยวน คุ้มสุดๆ!",
          goalTh: "บอกว่าแพงไปหน่อย ขอต่อราคาลงอีกนิด",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "有点贵呀，老板能不能便宜一点儿？", pinyin: "Yǒudiǎn guì ya, lǎobǎn néng bu néng piányi yìdiǎnr?", th: "แพงไปนิดนะครับ เถ้าแก่ลดให้หน่อยได้ไหมครับ?", tip: "能不能便宜一点儿 คีย์เวิร์ดต่อราคาที่ต้องมีติดตัว!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "五十块钱可以吗？我真心想买。", pinyin: "Wǔshí kuài qián kěyǐ ma? Wǒ zhēnxīn xiǎng mǎi.", th: "50 หยวนได้ไหมครับ ผมตั้งใจซื้อจริงๆ นะ", tip: "'真心想买' มักทำให้เถ้าแก่ใจอ่อนยอมลดให้เลย!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "太贵了，便宜一点吧。", pinyin: "Tài guì le, piányi yìdiǎn ba.", th: "แพงเกินไป ลดหน่อยนะครับ", tip: "ตรงประเด็น เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "哎呀，五十块太低了！这样吧，六十块交个朋友，卖给你了！",
          partnerPinyin: "Āiyā, wǔshí kuài tài dī le! Zhèyàng ba, liùshí kuài jiāo gè péngyou, mài gěi nǐ le!",
          partnerTh: "โธ่ 50 หยวนต่ำไปครับ! เอาอย่างนี้ 60 หยวนถือว่าผูกมิตรกัน ขายให้เลยครับ!",
          goalTh: "ต่อรองซื้อ 2 อันเพื่อขอราคาพิเศษ 110 หยวน",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "好成交！那我买两把，一百一可以吗？", pinyin: "Hǎo chéngjiāo! Nà wǒ mǎi liǎng bǎ, yìbǎi yī kěyǐ ma?", th: "ตกลงครับ! งั้นผมซื้อสองอัน 110 หยวนได้ไหมครับ?", tip: "成交 (เฉิงเจียว = ดีล!) เท่และธรรมชาติเหมือนคนจีนเป๊ะ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "好吧，六十块就六十块，谢谢老板！", pinyin: "Hǎo ba, liùshí kuài jiù liùshí kuài, xièxie lǎobǎn!", th: "โอเคครับ 60 ก็ 60 ขอบคุณเถ้าแก่ครับ!", tip: "ซื้อขายแบบแฮปปี้ทั้งสองฝ่ายครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "好的，我要两把，便宜点。", pinyin: "Hǎo de, wǒ yào liǎng bǎ, piányi diǎn.", th: "ตกลงครับ เอาสองอัน ลดหน่อยนะ", tip: "เข้าใจตรงกันครับ!", score: 86 }
          ]
        },
        {
          partnerText: "行行行，真痛快！再送你一个漂亮的小袋子装起来，要选什么颜色呢？",
          partnerPinyin: "Xíng xíng xíng, zhēn tòngkuài! Zài sòng nǐ yí gè piàoliang de xiǎo dàizi zhuāng qǐlái, yào xuǎn shénme yánsè ne?",
          partnerTh: "โอเคเลย คุยง่ายดีมาก! แถมถุงผ้าสวยๆ ให้ด้วยเลย จะเลือกสีไหนดีครับ?",
          goalTh: "ชมเถ้าแก่ว่าใจกว้างและขอเลือกอีกอันเป็นสีแดง",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "老板真爽快！另一把我选红色的，带回去当礼物。", pinyin: "Lǎobǎn zhēn shuǎngkuài! Lìng yì bǎ wǒ xuǎn hóngsè de, dài huíqù dāng lǐwù.", th: "เถ้าแก่ใจป้ำมาก! อีกอันผมเลือกสีแดงนะครับ จะเอาไปเป็นของฝาก", tip: "爽快 (ส่วงไคว่ = ใจกว้าง/คุยง่าย) คำชมระดับเทพในตลาดจีน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "太谢谢了！我要一把蓝色的，一把红色的。", pinyin: "Tài xièxie le! Wǒ yào yì bǎ lánsè de, yì bǎ hóngsè de.", th: "ขอบคุณมากครับ! ผมเอาสีน้ำเงินอันนึง สีแดงอันนึงครับ", tip: "ระบุสีครบถ้วนชัดเจนครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢，再要一把红色的。", pinyin: "Xièxie, zài yào yì bǎ hóngsè de.", th: "ขอบคุณ เอาสีแดงอีกอันครับ", tip: "เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "没问题，帮你检查过了，完全没有瑕疵。这里扫码付款就行。",
          partnerPinyin: "Méi wèntí, bāng nǐ jiǎnchá guo le, wánquán méiyǒu xiácī. Zhèlǐ sǎomǎ fùkuǎn jiù xíng.",
          partnerTh: "ไม่มีปัญหา เช็กให้แล้วไม่มีตำหนิเลยครับ สแกนจ่ายตรงนี้ได้เลย",
          goalTh: "บอกว่าสแกนจ่ายเรียบร้อยแล้วให้เถ้าแก่เช็กดู",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "扫好了，一百一已经转过去了，您核对一下！", pinyin: "Sǎo hǎo le, yìbǎi yī yǐjīng zhuǎn guòqù le, nín héduì yíxià!", th: "สแกนแล้วครับ โอนไป 110 หยวนเรียบร้อย ลองเช็กดูนะครับ!", tip: "'转过去了' = โอนไปให้แล้ว, '核对一下' = เช็กยอดหน่อยครับ โปรสุดๆ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "付好了，您看看收到没有？", pinyin: "Fù hǎo le, nín kànkan shōudào méiyǒu?", th: "จ่ายเรียบร้อยแล้ว ลองดูว่าได้รับหรือยังครับ?", tip: "ใช้งานได้จริงทุกร้านในจีนเลยครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "付好了，谢谢！", pinyin: "Fù hǎo le, xièxie!", th: "จ่ายแล้วครับ ขอบคุณ!", tip: "สั้น ชัด ใช้งานได้จริง!", score: 86 }
          ]
        },
        {
          partnerText: "收到啦！哈哈，你真会砍价！拿好您的东西，欢迎下次再来！",
          partnerPinyin: "Shōudào la! Hāhā, nǐ zhēn huì kǎnjià! Ná hǎo nín de dōngxi, huānyíng xiàcì zài lái!",
          partnerTh: "ได้รับแล้วครับ! ฮ่าๆ คุณต่อราคาเก่งจริงๆ! ถือของดีๆ นะครับ โอกาสหน้าเชิญใหม่!",
          goalTh: "ขอบคุณและอวยพรให้ค้าขายร่ำรวย",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "谢谢老板，祝您生意兴隆！", pinyin: "Xièxie lǎobǎn, zhù nín shēngyì xīnglóng!", th: "ขอบคุณครับเถ้าแก่ ขอให้ค้าขายร่ำรวยนะครับ!", tip: "祝您生意兴隆 พูดคำนี้พ่อค้าจีนรักทุกคนครับ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "谢谢您，再见！", pinyin: "Xièxie nín, zàijiàn!", th: "ขอบคุณครับ ลาก่อนครับ!", tip: "สุภาพด้วยคำว่า 您 ครับ!", score: 94 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢，拜拜！", pinyin: "Xièxie, bàibài!", th: "ขอบคุณ บ๊ายบาย!", tip: "เป็นกันเองครับ!", score: 86 }
          ]
        }
      ]
    },

    // ======================== ZH 3: Asking Directions (6 turns) ========================
    {
      id: "rp-zh-directions",
      lang: "zh",
      level: "HSK 2 • ถามทางเดินทาง",
      accent: "#2563EB",
      titleEn: "问路坐地铁 (Wènlù zuò dìtiě)",
      titleTh: "ถามทางไปสถานีรถไฟใต้ดิน",
      partnerName: "李阿姨 (Lǐ āyí)",
      partnerRole: "คนท้องถิ่นใจดี",
      partnerVoice: "female",
      settingTh: "คุณกำลังเดินหาสถานีรถไฟใต้ดินที่ใกล้ที่สุดในปักกิ่ง ลองสอบถามคุณป้าใจดีและถามสายรถไฟที่ต้องขึ้น",
      turns: [
        {
          partnerText: "你好呀小伙子，有什么需要帮忙的吗？",
          partnerPinyin: "Nǐ hǎo ya xiǎohuǒzi, yǒu shénme xūyào bāngmáng de ma?",
          partnerTh: "สวัสดีจ้ะ มีอะไรให้ป้าช่วยไหม?",
          goalTh: "ถามทางไปสถานีรถไฟใต้ดินอย่างสุภาพ",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "阿姨您好，请问最近的地铁站怎么走？", pinyin: "Āyí nín hǎo, qǐngwèn zuìjìn de dìtiězhàn zěnme zǒu?", th: "สวัสดีครับคุณป้า ขอถามหน่อยครับสถานีรถไฟใต้ดินที่ใกล้ที่สุดไปทางไหนครับ?", tip: "'请问 + สถานที่ + 怎么走' ประโยคทองสำหรับถามทาง!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "打扰一下，请问地铁站在哪里？", pinyin: "Dǎrǎo yíxià, qǐngwèn dìtiězhàn zài nǎlǐ?", th: "ขอรบกวนหน่อยครับ สถานีรถไฟใต้ดินอยู่ที่ไหนครับ?", tip: "打扰一下 ขึ้นต้นแบบนี้สุภาพสุดๆ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "请问，地铁站怎么走？", pinyin: "Qǐngwèn, dìtiězhàn zěnme zǒu?", th: "ขอถามหน่อย สถานีรถไฟใต้ดินไปยังไงครับ?", tip: "สั้น ชัด ใช้งานได้จริงทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "不远！你一直往前走，到红绿灯那里往右拐就看见了。",
          partnerPinyin: "Bù yuǎn! Nǐ yìzhí wǎng qián zǒu, dào hónglǜdēng nàlǐ wǎng yòu guǎi jiù kànjiàn le.",
          partnerTh: "ไม่ไกลจ้ะ เดินตรงไปเรื่อยๆ ถึงไฟแดงแล้วเลี้ยวขวาก็เห็นเลย",
          goalTh: "ทวนทางเพื่อความชัวร์และถามว่าเดินกี่นาที",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "明白啦，红绿灯右拐！走路大概要几分钟呢？", pinyin: "Míngbai la, hónglǜdēng yòuguǎi! Zǒulù dàgài yào jǐ fēnzhōng ne?", th: "เข้าใจแล้วครับ ถึงไฟแดงเลี้ยวขวา! เดินประมาณกี่นาทีครับ?", tip: "大概 (ประมาณ) + 几分钟 (กี่นาที) กะเวลาเดินได้เป๊ะ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "请问走路远不远？需要五分钟吗？", pinyin: "Qǐngwèn zǒulù yuǎn bu yuǎn? Xūyào wǔ fēnzhōng ma?", th: "เดินไกลไหมครับ ต้องใช้เวลา 5 นาทีไหม?", tip: "ถามย้ำเวลาเป็นธรรมชาติมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "往前走，再往右拐，对吗？", pinyin: "Wǎng qián zǒu, zài wǎng yòu guǎi, duì ma?", th: "เดินตรงไป แล้วเลี้ยวขวา ใช่ไหมครับ?", tip: "ทวนทิศทางกันหลงได้ดีมากครับ!", score: 88 }
          ]
        },
        {
          partnerText: "走路大概五分钟就到了，入口旁边有一家便利店。你是想去哪儿呀？",
          partnerPinyin: "Zǒulù dàgài wǔ fēnzhōng jiù dào le, rùkǒu pángbiān yǒu yì jiā biànlìdiàn. Nǐ shì xiǎng qù nǎr ya?",
          partnerTh: "เดินประมาณ 5 นาทีก็ถึงแล้ว ข้างทางเข้ามีร้านสะดวกซื้อ ว่าแต่หนูจะไปไหนเหรอ?",
          goalTh: "บอกว่าอยากไปพระราชวังกู้กง (故宫) ต้องนั่งสายไหน",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "我想去故宫玩，请问坐几号线最方便？", pinyin: "Wǒ xiǎng qù Gùgōng wán, qǐngwèn zuò jǐ hào xiàn zuì fāngbiàn?", th: "ผมอยากไปเที่ยวพระราชวังกู้กงครับ นั่งรถไฟสายไหนสะดวกสุดครับ?", tip: "几号线 (จี่ ห้าว เซี่ยน = สายหมายเลขอะไร) ศัพท์รถไฟใต้ดินที่ต้องรู้!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我要去故宫，请问需要换乘吗？", pinyin: "Wǒ yào qù Gùgōng, qǐngwèn xūyào huànchéng ma?", th: "ผมจะไปกู้กง ต้องเปลี่ยนขบวนไหมครับ?", tip: "换乘 (ห้วนเฉิง = เปลี่ยนสายรถไฟ) คำสำคัญเวลาเดินทางในจีน!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "我去故宫，坐几号线？", pinyin: "Wǒ qù Gùgōng, zuò jǐ hào xiàn?", th: "ไปกู้กงครับ นั่งสายไหนครับ?", tip: "สั้น เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "去故宫坐一号线直达，坐四站到天安门东下车就行，非常方便！",
          partnerPinyin: "Qù Gùgōng zuò yī hào xiàn zhídá, zuò sì zhàn dào Tiān'ānmén Dōng xiàchē jiù xíng, fēicháng fāngbiàn!",
          partnerTh: "ไปกู้กงนั่งสาย 1 ตรงไปได้เลย 4 สถานีลงเทียนอันเหมินตง สะดวกมากจ้ะ!",
          goalTh: "ถามว่าซื้อตั๋วที่ตู้หรือสแกนมือถือเข้าได้เลยไหม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太好了不用换乘！进站可以直接用手机扫码吗？", pinyin: "Tài hǎo le búyòng huànchéng! Jìnzhàn kěyǐ zhíjiē yòng shǒujī sǎomǎ ma?", th: "ดีจังไม่ต้องเปลี่ยนสาย! เข้าสถานีใช้มือถือสแกนได้เลยไหมครับ?", tip: "'进站' = เข้าสถานี, '用手机扫码' = ใช้มือถือสแกน ตรงชีวิตจริงจีน 100%!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "请问在哪里买地铁票呀？", pinyin: "Qǐngwèn zài nǎlǐ mǎi dìtiěpiào ya?", th: "ซื้อตั๋วรถไฟใต้ดินตรงไหนครับ?", tip: "买地铁票 = ซื้อตั๋วรถไฟใต้ดิน ใช้งานได้จริง!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "一号线四站，手机可以扫码吗？", pinyin: "Yī hào xiàn sì zhàn, shǒujī kěyǐ sǎomǎ ma?", th: "สาย 1 สี่สถานี ใช้มือถือสแกนได้ไหมครับ?", tip: "ทวนครบชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "可以直接用微信或者支付宝刷乘车码，不用排队买票！",
          partnerPinyin: "Kěyǐ zhíjiē yòng Wēixìn huòzhě Zhīfùbǎo shuā chéngchēmǎ, búyòng páiduì mǎipiào!",
          partnerTh: "ใช้ WeChat หรือ Alipay แตะโค้ดโดยสารได้เลย ไม่ต้องต่อคิวซื้อตั๋วจ้ะ!",
          goalTh: "ขอบคุณคุณป้าที่อธิบายละเอียดมาก",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太方便了！今天幸好遇到阿姨，帮了我大忙！", pinyin: "Tài fāngbiàn le! Jīntiān xìnghǎo yùdào āyí, bāng le wǒ dàmáng!", th: "สะดวกมากเลย! วันนี้โชคดีจังที่เจอคุณป้า ช่วยผมไว้ได้เยอะเลยครับ!", tip: "'帮了我大忙' = ช่วยฉันไว้ได้เยอะมาก คนจีนฟังแล้วประทับใจมาก!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我明白了，多亏您的详细指路！", pinyin: "Wǒ míngbai le, duōkuī nín de xiángxì zhǐlù!", th: "ผมเข้าใจแล้วครับ ขอบคุณที่บอกทางอย่างละเอียดครับ!", tip: "指路 (จื่อลู่ = บอกทาง) สละสลวยมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "太清楚了，谢谢阿姨！", pinyin: "Tài qīngchu le, xièxie āyí!", th: "ชัดเจนมากครับ ขอบคุณคุณป้าครับ!", tip: "น่ารักชัดเจนครับ!", score: 88 }
          ]
        },
        {
          partnerText: "不客气不客气，祝你在北京玩得开心！",
          partnerPinyin: "Bú kèqi bú kèqi, zhù nǐ zài Běijīng wán de kāixīn!",
          partnerTh: "ไม่เป็นไรเลยจ้ะ ขอให้เที่ยวปักกิ่งให้สนุกนะ!",
          goalTh: "กล่าวลาคุณป้าอย่างนอบน้อม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "谢谢阿姨，您慢走，保重身体！", pinyin: "Xièxie āyí, nín màn zǒu, bǎozhòng shēntǐ!", th: "ขอบคุณครับป้า เดินดีๆ นะครับ รักษาสุขภาพด้วยครับ!", tip: "保重身体 (ดูแลสุขภาพด้วย) เป็นคำลาผู้ใหญ่ที่อบอุ่นที่สุดในจีน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "非常感谢，阿姨再见！", pinyin: "Fēicháng gǎnxiè, āyí zàijiàn!", th: "ขอบคุณมากครับ คุณป้าลาก่อนครับ!", tip: "สุภาพเรียบร้อยครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢阿姨，再见！", pinyin: "Xièxie āyí, zàijiàn!", th: "ขอบคุณครับป้า ลาก่อนครับ!", tip: "เป็นกันเองน่ารักครับ!", score: 88 }
          ]
        }
      ]
    },

    // ======================== ZH 4: Hotel Check-in Shanghai (6 turns) ========================
    {
      id: "rp-zh-hotel",
      lang: "zh",
      level: "HSK 3 • ท่องเที่ยว & โรงแรม",
      accent: "#4F46E5",
      titleEn: "酒店入住 (Jiǔdiàn rùzhù)",
      titleTh: "เช็คอินโรงแรมที่เซี่ยงไฮ้",
      partnerName: "陈经理 (Chén jīnglǐ)",
      partnerRole: "พนักงานต้อนรับโรงแรม",
      partnerVoice: "male",
      settingTh: "คุณมาถึงโรงแรมในเซี่ยงไฮ้ ต้องการเช็คอิน ขอห้องปลอดบุหรี่ และถามข้อมูลอาหารเช้ากับฝากกระเป๋า",
      turns: [
        {
          partnerText: "您好，欢迎入住云端酒店！请问您预订房间了吗？",
          partnerPinyin: "Nín hǎo, huānyíng rùzhù Yúnduān Jiǔdiàn! Qǐngwèn nín yùdìng fángjiān le ma?",
          partnerTh: "สวัสดีครับ ยินดีต้อนรับสู่โรงแรมหยุนตวน คุณจองห้องพักไว้หรือยังครับ?",
          goalTh: "แจ้งว่าจองห้องไว้แล้วและต้องการเช็คอิน",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "您好，我在网上预订了房间，现在办理入住。", pinyin: "Nín hǎo, wǒ zài wǎngshàng yùdìng le fángjiān, xiànzài bànlǐ rùzhù.", th: "สวัสดีครับ ผมจองห้องผ่านเว็บไว้แล้ว ตอนนี้ขอทำเรื่องเช็คอินครับ", tip: "办理入住 = เช็คอินโรงแรม ศัพท์สำคัญ HSK 3–4!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "你好，我订了一间房，这是我的护照。", pinyin: "Nǐ hǎo, wǒ dìng le yì jiān fáng, zhè shì wǒ de hùzhào.", th: "สวัสดีครับ ผมจองห้องไว้ 1 ห้อง นี่พาสปอร์ตของผมครับ", tip: "ยื่น 护照 (พาสปอร์ต) พร้อมแจ้งการจอง เป็นธรรมชาติมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "你好，我要入住，有预订。", pinyin: "Nǐ hǎo, wǒ yào rùzhù, yǒu yùdìng.", th: "สวัสดีครับ ขอเช็คอิน มีการจองไว้ครับ", tip: "ชัดเจนเข้าใจ 100% ครับ!", score: 86 }
          ]
        },
        {
          partnerText: "查到了，您订的是大床房。请问对房间有什么要求吗？",
          partnerPinyin: "Chádào le, nín dìng de shì dàchuángfáng. Qǐngwèn duì fángjiān yǒu shénme yāoqiú ma?",
          partnerTh: "พบข้อมูลแล้วครับ จองเป็นห้องเตียงใหญ่ ไม่ทราบว่ามีความต้องการพิเศษเรื่องห้องไหมครับ?",
          goalTh: "ขอห้องปลอดบุหรี่ที่เงียบสงบ",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "如果方便的话，请帮我安排一间安静的无烟房。", pinyin: "Rúguǒ fāngbiàn de huà, qǐng bāng wǒ ānpái yì jiān ānjìng de wúyānfáng.", th: "ถ้าสะดวก ช่วยจัดห้องปลอดบุหรี่ที่เงียบๆ ให้ผมสักห้องนะครับ", tip: "安排 + 无烟房 (ห้องปลอดบุหรี่) มืออาชีพสุดๆ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我想住楼层高一点的房间，谢谢。", pinyin: "Wǒ xiǎng zhù lóucéng gāo yìdiǎn de fángjiān, xièxie.", th: "ผมอยากพักห้องชั้นสูงหน่อยครับ ขอบคุณครับ", tip: "楼层高一点 = ชั้นสูงขึ้นหน่อย ใช้ได้ทุกโรงแรม!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "要安静的无烟房，谢谢。", pinyin: "Yào ānjìng de wúyānfáng, xièxie.", th: "ขอห้องเงียบและปลอดบุหรี่ครับ ขอบคุณ", tip: "ครบประเด็นชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "没问题，给您安排了十楼的无烟房，房卡和无线网密码都在信封里。",
          partnerPinyin: "Méi wèntí, gěi nín ānpái le shílóu de wúyānfáng, fángkǎ hé wúxiànwǎng mìmǎ dōu zài xìnfēng lǐ.",
          partnerTh: "ไม่มีปัญหาครับ จัดห้องปลอดบุหรี่ชั้น 10 ให้แล้ว คีย์การ์ดกับรหัส Wi-Fi อยู่ในซองครับ",
          goalTh: "ถามเวลาอาหารเช้าและเวลาเช็คเอาต์",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太好了！请问早餐几点开始，退房是几点？", pinyin: "Tài hǎo le! Qǐngwèn zǎocān jǐ diǎn kāishǐ, tuìfáng shì jǐ diǎn?", th: "เยี่ยมเลยครับ! อาหารเช้าเริ่มกี่โมง และเช็คเอาต์กี่โมงครับ?", tip: "退房 (เช็คเอาต์) คู่กับ 入住 (เช็คอิน) จำง่ายมาก!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "谢谢您！请问房费包含早餐吗？", pinyin: "Xièxie nín! Qǐngwèn fángfèi bāohán zǎocān ma?", th: "ขอบคุณครับ ค่าห้องรวมอาหารเช้าไหมครับ?", tip: "包含 (เปาหาน = รวมอยู่ในนั้น) คำสำคัญ HSK 4!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢，早餐几点？", pinyin: "Xièxie, zǎocān jǐ diǎn?", th: "ขอบคุณ อาหารเช้ากี่โมงครับ?", tip: "สั้นและสื่อสารได้ชัดครับ!", score: 86 }
          ]
        },
        {
          partnerText: "早餐在二楼，早上七点到十点，已经包含在房费里了。退房时间是中午十二点。",
          partnerPinyin: "Zǎocān zài èrlóu, zǎoshang qī diǎn dào shí diǎn, yǐjīng bāohán zài fángfèi lǐ le. Tuìfáng shíjiān shì zhōngwǔ shí'èr diǎn.",
          partnerTh: "อาหารเช้าที่ชั้น 2 เจ็ดโมงถึงสิบโมง รวมในค่าห้องแล้วครับ เช็คเอาต์เที่ยงตรง",
          goalTh: "ถามว่าหลังเช็คเอาต์วันกลับ สามารถฝากกระเป๋าไว้ที่ล็อบบี้ฟรีได้ไหม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "请问退房以后，可以把行李免费寄存在前台吗？", pinyin: "Qǐngwèn tuìfáng yǐhòu, kěyǐ bǎ xíngli miǎnfèi jìcún zài qiántái ma?", th: "ขอถามหน่อยครับ หลังเช็คเอาต์ฝากกระเป๋าไว้ที่เคาน์เตอร์ฟรีได้ไหมครับ?", tip: "寄存行李 (จี้ฉุน สิงหลี่ = ฝากกระเป๋า) ประโยคทองของนักท่องเที่ยวจีน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "明白了！那请问我可以延迟到下午一点退房吗？", pinyin: "Míngbai le! Nà qǐngwèn wǒ kěyǐ yánchí dào xiàwǔ yì diǎn tuìfáng ma?", th: "เข้าใจแล้วครับ ขอเลื่อนเช็คเอาต์เป็นบ่ายโมงได้ไหมครับ?", tip: "延迟退房 = late check-out ใช้ได้จริงทุกโรงแรม!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "退房后可以放行李吗？", pinyin: "Tuìfáng hòu kěyǐ fàng xíngli ma?", th: "หลังเช็คเอาต์ฝากกระเป๋าได้ไหมครับ?", tip: "เข้าใจชัดเจนทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "当然可以，前台二十四小时免费帮您寄存行李！电梯就在您右手边。",
          partnerPinyin: "Dāngrán kěyǐ, qiántái èrshísì xiǎoshí miǎnfèi bāng nín jìcún xíngli! Diàntī jiù zài nín yòushǒubiān.",
          partnerTh: "ได้เลยครับ ล็อบบี้รับฝากฟรีตลอด 24 ชม.! ลิฟต์อยู่ทางขวามือของคุณเลยครับ",
          goalTh: "ถามว่าต้องแตะคีย์การ์ดก่อนกดชั้นลิฟต์ใช่ไหม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "坐电梯需要先刷房卡才能按楼层吗？", pinyin: "Zuò diàntī xūyào xiān shuā fángkǎ cái néng àn lóucéng ma?", th: "ขึ้นลิฟต์ต้องแตะคีย์การ์ดก่อนถึงจะกดเลขชั้นได้ใช่ไหมครับ?", tip: "刷房卡 (ซวา ฝางข่า = แตะคีย์การ์ด) ตรงกับโรงแรมจีนยุคใหม่ 100%!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "太贴心了，谢谢陈经理！我先上楼休息了。", pinyin: "Tài tiēxīn le, xièxie Chén jīnglǐ! Wǒ xiān shànglóu xiūxi le.", th: "บริการใส่ใจมากครับ ขอบคุณผู้จัดการเฉิน! ผมขอขึ้นไปพักก่อนนะครับ", tip: "贴心 (เทียซิน = ใส่ใจรายละเอียด) คำชมที่หรูและสุภาพมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "好的，谢谢，我知道电梯在哪儿了。", pinyin: "Hǎo de, xièxie, wǒ zhīdào diàntī zài nǎr le.", th: "ได้ครับ ขอบคุณครับ รู้แล้วว่าลิฟต์อยู่ไหน", tip: "ชัดเจนเรียบร้อยครับ!", score: 86 }
          ]
        },
        {
          partnerText: "对的，先刷卡再按十楼。有任何需要随时拨打前台电话，祝您入住愉快！",
          partnerPinyin: "Duì de, xiān shuākǎ zài àn shílóu. Yǒu rènhé xūyào suíshí bōdǎ qiántái diànhuà, zhù nín rùzhù yúkuài!",
          partnerTh: "ใช่ครับ แตะบัตรก่อนแล้วกดชั้น 10 ต้องการอะไรโทรมาล็อบบี้ได้ตลอด ขอให้พักอย่างมีความสุขครับ!",
          goalTh: "ขอบคุณและกล่าวลา",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "非常感谢，服务真棒，辛苦了！", pinyin: "Fēicháng gǎnxiè, fúwù zhēn bàng, xīnkǔ le!", th: "ขอบคุณมากครับ บริการยอดเยี่ยมมาก เหนื่อยหน่อยนะครับ!", tip: "ชมบริการด้วย '服务真棒' ปิดการสนทนาแบบมืออาชีพ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "好的，麻烦您了，谢谢！", pinyin: "Hǎo de, máfan nín le, xièxie!", th: "ได้ครับ รบกวนคุณด้วยนะครับ ขอบคุณครับ!", tip: "สุภาพนอบน้อมมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢您，再见！", pinyin: "Xièxie nín, zàijiàn!", th: "ขอบคุณครับ ลาก่อนครับ!", tip: "สุภาพปลอดภัยครับ!", score: 86 }
          ]
        }
      ]
    },

    // ======================== ZH 5 (NEW): Pharmacy & Feeling Unwell (6 turns) ========================
    {
      id: "rp-zh-pharmacy",
      lang: "zh",
      level: "HSK 2–3 • สุขภาพ & ร้านขายยา",
      accent: "#059669",
      titleEn: "药店买药 (Yàodiàn mǎiyào)",
      titleTh: "ซื้อยาและบอกอาการป่วยที่ร้านขายยาจีน",
      partnerName: "张药师 (Zhāng yàoshī)",
      partnerRole: "เภสัชกร (Pharmacist)",
      partnerVoice: "female",
      settingTh: "คุณรู้สึกเจ็บคอและเป็นหวัดระหว่างเที่ยวจีน แวะร้านขายยาเพื่อบอกอาการและถามวิธีทานยา",
      turns: [
        {
          partnerText: "您好，请问您哪里不舒服？想买什么药呢？",
          partnerPinyin: "Nín hǎo, qǐngwèn nín nǎlǐ bù shūfu? Xiǎng mǎi shénme yào ne?",
          partnerTh: "สวัสดีค่ะ ไม่สบายตรงไหนคะ? อยากได้ยาอะไรดี?",
          goalTh: "บอกว่าเจ็บคอและมีน้ำมูกตั้งแต่เมื่อวาน น่าจะเป็นหวัด",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "你好，我从昨天开始喉咙痛，还有点流鼻涕，好像感冒了。", pinyin: "Nǐ hǎo, wǒ cóng zuótiān kāishǐ hóulóng tòng, hái yǒudiǎn liú bítì, hǎoxiàng gǎnmào le.", th: "สวัสดีครับ ตั้งแต่เมื่อวานผมเจ็บคอ แล้วก็มีน้ำมูกนิดหน่อย เหมือนจะเป็นหวัดครับ", tip: "喉咙痛 (เจ็บคอ) + 流鼻涕 (น้ำมูกไหล) + 感冒 (เป็นหวัด) ครบชุด!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "医生您好，我有点感冒，喉咙不太舒服。", pinyin: "Yīshēng nín hǎo, wǒ yǒudiǎn gǎnmào, hóulóng bú tài shūfu.", th: "สวัสดีครับหมอ ผมเป็นหวัดนิดหน่อย รู้สึกไม่สบายคอครับ", tip: "สุภาพและเข้าใจอาการชัดเจนครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "我感冒了，喉咙痛。", pinyin: "Wǒ gǎnmào le, hóulóng tòng.", th: "ผมเป็นหวัด เจ็บคอครับ", tip: "สั้น ชัด คนขายจัดยาให้ถูกแน่นอนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "请问有发烧吗？对什么药物过敏吗？",
          partnerPinyin: "Qǐngwèn yǒu fāshāo ma? Duì shénme yàowù guòmǐn ma?",
          partnerTh: "มีไข้ไหมคะ? แพ้ยาตัวไหนหรือเปล่า?",
          goalTh: "บอกว่าไม่มีไข้ และไม่มีประวัติแพ้ยา",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "没有发烧，也没有任何药物过敏，就是有点咳嗽。", pinyin: "Méiyǒu fāshāo, yě méiyǒu rènhé yàowù guòmǐn, jiùshì yǒudiǎn késou.", th: "ไม่มีไข้ครับ แล้วก็ไม่แพ้ยาอะไรเลย แค่มีอาการไอนิดหน่อย", tip: "过敏 (กั้วหมิ่น = แพ้) คำจำเป็นมากตอนไปร้านยาหรือร้านอาหารในจีน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "不发烧，不过敏，请帮我推荐一种感冒药吧。", pinyin: "Bù fāshāo, bù guòmǐn, qǐng bāng wǒ tuījiàn yì zhǒng gǎnmàoyào ba.", th: "ไม่มีไข้ ไม่แพ้ครับ ช่วยแนะนำยาแก้หวัดให้ผมสักตัวนะครับ", tip: "推荐 (ทุยเจี้ยน = แนะนำ) ใช้ได้ทั้งอาหารและยา!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "没有发烧，不过敏。", pinyin: "Méiyǒu fāshāo, bù guòmǐn.", th: "ไม่มีไข้ ไม่แพ้ครับ", tip: "ตอบตรงคำถามชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "那您可以试试这盒感冒冲剂，再配一盒润喉糖，效果很好。",
          partnerPinyin: "Nà nín kěyǐ shìshi zhè hé gǎnmào chōngjì, zài pèi yì hé rùnhóutáng, xiàoguǒ hěn hǎo.",
          partnerTh: "งั้นลองยาชงแก้หวัดกล่องนี้ คู่กับยาอมชุ่มคออีกกล่องนะคะ ได้ผลดีมากเลย",
          goalTh: "ถามว่าทานยานี้แล้วจะง่วงไหม เพราะวันนี้ต้องออกไปเที่ยวต่อ",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "请问吃了这种药会犯困吗？我今天还要出去逛街呢。", pinyin: "Qǐngwèn chī le zhè zhǒng yào huì fànkùn ma? Wǒ jīntiān hái yào chūqù guàngjiē ne.", th: "ทานยาตัวนี้แล้วจะง่วงนอนไหมครับ? วันนี้ผมยังต้องออกไปเดินเที่ยวต่อ", tip: "犯困 (ฟั่นคุ่น = ง่วงนอน) คำพูดธรรมชาติที่คนจีนใช้บ่อยมาก!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "这种药是中成药吗？吃了会不会想睡觉？", pinyin: "Zhè zhǒng yào shì zhōngchéngyào ma? Chī le huì bu huì xiǎng shuìjiào?", th: "ยานี้เป็นยาสมุนไพรจีนไหมครับ? ทานแล้วจะง่วงไหม?", tip: "ถามละเอียดและเข้าใจง่ายมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "吃了会想睡觉吗？", pinyin: "Chī le huì xiǎng shuìjiào ma?", th: "กินแล้วจะง่วงไหมครับ?", tip: "สั้น ชัด ใช้งานได้จริงครับ!", score: 86 }
          ]
        },
        {
          partnerText: "放心吧，这款不犯困！一天三次，每次一袋，饭后用温水冲服。",
          partnerPinyin: "Fàngxīn ba, zhè kuǎn bù fànkùn! Yì tiān sān cì, měi cì yí dài, fànhòu yòng wēnshuǐ chōngfú.",
          partnerTh: "สบายใจได้ค่ะ ตัวนี้ไม่ง่วง! วันละ 3 ครั้ง ครั้งละ 1 ซอง ชงกับน้ำอุ่นหลังอาหารนะคะ",
          goalTh: "ทวนวิธีทานยาเพื่อไม่ให้พลาด",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "明白，饭后温水冲，一天三次！饮食上需要注意什么吗？", pinyin: "Míngbai, fànhòu wēnshuǐ chōng, yì tiān sān cì! Yǐnshí shàng xūyào zhùyì shénme ma?", th: "เข้าใจแล้วครับ ชงน้ำอุ่นหลังอาหาร วันละ 3 ครั้ง! เรื่องอาหารต้องระวังอะไรไหมครับ?", tip: "'饮食上需要注意什么' = เรื่องอาหารการกินต้องระวังอะไรไหม โปรสุดๆ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "好的，一天三次，每次一袋，我记住了。", pinyin: "Hǎo de, yì tiān sān cì, měi cì yí dài, wǒ jìzhù le.", th: "ได้ครับ วันละ 3 ครั้ง ครั้งละ 1 ซอง ผมจำได้แล้วครับ", tip: "ทวนวิธีทานยาเป๊ะมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "饭后一天三次，明白了。", pinyin: "Fànhòu yì tiān sān cì, míngbai le.", th: "หลังอาหารวันละ 3 ครั้ง เข้าใจครับ", tip: "ชัดเจนเรียบร้อยครับ!", score: 86 }
          ]
        },
        {
          partnerText: "最近少吃辛辣油腻的东西，多喝温水早点休息。一共三十八块。",
          partnerPinyin: "Zuìjìn shǎo chī xīnlà yóunì de dōngxi, duō hē wēnshuǐ zǎodiǎn xiūxi. Yígòng sānshíbā kuài.",
          partnerTh: "ช่วงนี้เลี่ยงของเผ็ดของมัน ดื่มน้ำอุ่นเยอะๆ พักผ่อนแต่หัวค่ำนะคะ ทั้งหมด 38 หยวนค่ะ",
          goalTh: "จ่ายเงินและถามว่ามีน้ำอุ่นให้กินยาเลยไหม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "好的，我扫码支付了！请问这里有一次性杯子和温水吗？", pinyin: "Hǎo de, wǒ sǎomǎ zhīfù le! Qǐngwèn zhèlǐ yǒu yícìxìng bēizi hé wēnshuǐ ma?", th: "ได้ครับ สแกนจ่ายแล้ว! ที่นี่มีแก้วกระดาษกับน้ำอุ่นไหมครับ?", tip: "一次性杯子 (แก้วใช้แล้วทิ้ง) ศัพท์ชีวิตประจำวันสุดเป๊ะ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "付好了！谢谢提醒，这几天我一定少吃辣。", pinyin: "Fù hǎo le! Xièxie tíxǐng, zhè jǐ tiān wǒ yídìng shǎo chī là.", th: "จ่ายแล้วครับ! ขอบคุณที่เตือน ช่วงนี้ผมจะงดเผ็ดแน่นอนครับ", tip: "提醒 (ถีสิ่ง = เตือน/แนะนำ) ศัพท์ HSK 4 ที่ฟังดูสุภาพมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "付好了，谢谢！", pinyin: "Fù hǎo le, xièxie!", th: "จ่ายแล้วครับ ขอบคุณครับ!", tip: "สั้นกระชับครับ!", score: 86 }
          ]
        },
        {
          partnerText: "有的，饮水机就在门口，拿好您的药，祝您早日康复！",
          partnerPinyin: "Yǒu de, yǐnshuǐjī jiù zài ménkǒu, ná hǎo nín de yào, zhù nín zǎorì kāngfù!",
          partnerTh: "มีค่ะ ตู้น้ำอยู่ตรงประตูเลย ถือยาดีๆ นะคะ ขอให้หายป่วยไวๆ ค่ะ!",
          goalTh: "ขอบคุณเภสัชกรและบอกลา",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太贴心了，非常感谢张药师，再见！", pinyin: "Tài tiēxīn le, fēicháng gǎnxiè Zhāng yàoshī, zàijiàn!", th: "ใส่ใจมากเลยครับ ขอบคุณเภสัชกรจางมากๆ นะครับ ลาก่อนครับ!", tip: "เรียกชื่อตำแหน่ง + ขอบคุณอย่างสุภาพ จบสวยมากครับ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "借您吉言，谢谢您的帮助！", pinyin: "Jiè nín jíyán, xièxie nín de bāngzhù!", th: "สมพรปากครับ ขอบคุณสำหรับความช่วยเหลือครับ!", tip: "借您吉言 (ขอให้สมคำอวยพร) สำนวนจีนขั้นเทพ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢，再见！", pinyin: "Xièxie, zàijiàn!", th: "ขอบคุณครับ ลาก่อนครับ!", tip: "สุภาพเรียบร้อยครับ!", score: 86 }
          ]
        }
      ]
    },

    // ======================== ZH 6 (NEW): Hotpot Dinner with a Friend (6 turns) ========================
    {
      id: "rp-zh-hotpot",
      lang: "zh",
      level: "HSK 3 • นัดเพื่อน & วัฒนธรรมจีน",
      accent: "#9333EA",
      titleEn: "约朋友吃火锅 (Yuē péngyou chī huǒguō)",
      titleTh: "นัดเพื่อนจีนกินหม้อไฟ & คุยกันเป็นกันเอง",
      partnerName: "阿杰 (Ājié)",
      partnerRole: "เพื่อนซี้ชาวจีน",
      partnerVoice: "male",
      settingTh: "เพื่อนซี้ชาวจีนชวนคุณไปกินหม้อไฟเสฉวนเย็นวันศุกร์ ลองนัดเวลา เลือกน้ำซุป และคุยเล่นกัน",
      turns: [
        {
          partnerText: "嘿！好久不见，周五晚上有空吗？咱们去吃新开的那家重庆火锅吧！",
          partnerPinyin: "Hēi! Hǎojiǔ bújiàn, zhōuwǔ wǎnshang yǒukòng ma? Zánmen qù chī xīn kāi de nà jiā Chóngqìng huǒguō ba!",
          partnerTh: "เฮ้! ไม่ได้เจอกันนานเลย เย็นวันศุกร์ว่างไหม? ไปกินร้านหม้อไฟฉงชิ่งเปิดใหม่กันเถอะ!",
          goalTh: "ตอบรับอย่างตื่นเต้นและถามว่านัดเจอกันกี่โมง",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太棒了，我周五有空！咱们几点在哪里碰头？", pinyin: "Tài bàng le, wǒ zhōuwǔ yǒukòng! Zánmen jǐ diǎn zài nǎlǐ pèngtóu?", th: "เยี่ยมเลย วันศุกร์ฉันว่าง! พวกเราเจอกันกี่โมงที่ไหนดี?", tip: "碰头 (เพิ่งโถว = นัดเจอกัน) ภาษาพูดเพื่อนซี้จีนแท้!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "好呀，我也一直想尝尝那家火锅，几点合适？", pinyin: "Hǎo ya, wǒ yě yìzhí xiǎng chángchang nà jiā huǒguō, jǐ diǎn héshì?", th: "ได้เลย ฉันก็อยากลองร้านนั้นมานานแล้ว กี่โมงเหมาะดี?", tip: "尝尝 (ฉางฉาง = ลองชิม) เป็นธรรมชาติมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "有空！我们几点见面？", pinyin: "Yǒukòng! Wǒmen jǐ diǎn jiànmiàn?", th: "ว่างครับ! เราเจอกันกี่โมง?", tip: "ชัดเจนเข้าใจง่ายครับ!", score: 86 }
          ]
        },
        {
          partnerText: "六点半在地铁站B口见怎么样？晚一点的话可能要排队。",
          partnerPinyin: "Liù diǎn bàn zài dìtiězhàn B kǒu jiàn zěnmeyàng? Wǎn yìdiǎn de huà kěnéng yào páiduì.",
          partnerTh: "หกโมงครึ่งเจอทางออก B รถไฟใต้ดินโอเคไหม? ถ้าช้ากว่านั้นอาจต้องต่อคิวนะ",
          goalTh: "ขอเลื่อนเป็น 18:45 นิดนึงเพราะเลิกงานหกโมง และบอกว่าจะรีบไป",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "我六点才下班，六点四十五到行吗？你在手机上先取个号吧！", pinyin: "Wǒ liù diǎn cái xiàbān, liù diǎn sìshíwǔ dào xíng ma? Nǐ zài shǒujī shàng xiān qǔ gè hào ba!", th: "ฉันเลิกงานหกโมง ถึงหกโมงสี่สิบห้าโอเคไหม? นายกดบัตรคิวในมือถือไว้ก่อนเลย!", tip: "取个号 (กดบัตรคิว) ตรงกับวัฒนธรรมกินร้านดังในจีน 100%!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "没问题，我尽量六点半准时到，不见不散！", pinyin: "Méi wèntí, wǒ jǐnliàng liù diǎn bàn zhǔnshí dào, bújiànbúsàn!", th: "ไม่มีปัญหา ฉันจะพยายามไปให้ตรงเวลา 18:30 นะ เจอกันแน่นอน!", tip: "不见不散 (ไม่เจอไม่กลับ = นัดแล้วห้ามเบี้ยวนะ!) สำนวนเด็ดมาก!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "好，我六点半到B口。", pinyin: "Hǎo, wǒ liù diǎn bàn dào B kǒu.", th: "โอเค ฉันถึงทางออก B หกโมงครึ่งนะ", tip: "สั้น ชัด นัดรู้เรื่องครับ!", score: 86 }
          ]
        },
        {
          partnerText: "哈哈好主意，我提前在手机上取号！对了，你能吃辣吗，还是点鸳鸯锅？",
          partnerPinyin: "Hāhā hǎo zhǔyi, wǒ tíqián zài shǒujī shàng qǔhào! Duìle, nǐ néng chī là ma, háishi diǎn yuānyāngguō?",
          partnerTh: "ฮ่าๆ ไอเดียดี เดี๋ยวฉันกดคิวล่วงหน้าในมือถือให้! เออว่าแต่ นายกินเผ็ดไหวไหม หรือสั่งหม้อ 2 ช่องดี?",
          goalTh: "บอกว่าสั่งหม้อ 2 ช่อง (鸳鸯锅) เผ็ดน้อยกับซุปมะเขือเทศจะดีที่สุด",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "点鸳鸯锅最保险！一半微辣，一半番茄锅，咱俩都能吃爽！", pinyin: "Diǎn yuānyāngguō zuì bǎoxiǎn! Yíbàn wēilà, yíbàn fānqiéguō, zán liǎ dōu néng chī shuǎng!", th: "สั่งหม้อ 2 ช่องปลอดภัยสุด! ครึ่งนึงเผ็ดน้อย ครึ่งนึงซุปมะเขือเทศ กินฟินกันทั้งคู่เลย!", tip: "鸳鸯锅 (หม้อหยวนยาง 2 ช่อง) + 番茄锅 (ซุปมะเขือเทศ) เด็ดมาก!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我能吃一点辣，点鸳鸯锅挺合适的。", pinyin: "Wǒ néng chī yìdiǎn là, diǎn yuānyāngguō tǐng héshì de.", th: "ฉันกินเผ็ดได้นิดหน่อย สั่งหม้อ 2 ช่องกำลังเหมาะเลย", tip: "กำลังดีและสุภาพมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "点鸳鸯锅吧，微辣就好。", pinyin: "Diǎn yuānyāngguō ba, wēilà jiù hǎo.", th: "สั่งหม้อ 2 ช่องเถอะ เผ็ดน้อยพอ", tip: "ชัดเจนเข้าใจตรงกันครับ!", score: 86 }
          ]
        },
        {
          partnerText: "太懂行了！除了牛肉和毛肚，你还有什么特别想吃的配菜吗？",
          partnerPinyin: "Tài dǒngháng le! Chúle niúròu hé máodǔ, nǐ hái yǒu shénme tèbié xiǎng chī de pèicài ma?",
          partnerTh: "รู้จริงสุดๆ! นอกจากเนื้อวัวกับผ้าขี้ริ้ว มีเครื่องเคียงอะไรที่อยากกินเป็นพิเศษไหม?",
          goalTh: "สั่งลูกชิ้นกุ้ง (虾滑) กับผักสดเพิ่ม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "必须来一份招牌虾滑，再来点金针菇和青菜解腻！", pinyin: "Bìxū lái yí fèn zhāopái xiāhuá, zài lái diǎn jīnzhēngū hé qīngcài jiěnì!", th: "ต้องจัดลูกชิ้นกุ้งซิกเนเจอร์สักที่ แล้วก็เห็ดเข็มทองกับผักเขียวแก้เลี่ยนด้วย!", tip: "虾滑 (เซียหวา = กุ้งบดปั้นสด) + 解腻 (แก้เลี่ยน) ภาษาสายกินจีนแท้!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我对蔬菜和菌菇都很喜欢，你看着点就行！", pinyin: "Wǒ duì shūcài hé jūngū dōu hěn xǐhuan, nǐ kànzhe diǎn jiù xíng!", th: "ฉันชอบทั้งผักและเห็ดเลย นายสั่งตามชอบได้เลย!", tip: "'你看着点' (นายเลือกสั่งได้เลย) เป็นกันเองสุดๆ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "再来点青菜和豆腐吧。", pinyin: "Zài lái diǎn qīngcài hé dòufu ba.", th: "เอาผักเขียวกับเต้าหู้เพิ่มด้วยนะ", tip: "เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "哈哈听得我都饿了！对了，这顿我请客，庆祝你中文进步这么快！",
          partnerPinyin: "Hāhā tīng de wǒ dōu è le! Duìle, zhè dùn wǒ qǐngkè, qìngzhù nǐ Zhōngwén jìnbù zhème kuài!",
          partnerTh: "ฮ่าๆ ฟังแล้วหิวเลย! เออ มื้อนี้ฉันเลี้ยงเอง ฉลองที่ภาษาจีนนายเก่งขึ้นไวมาก!",
          goalTh: "ปฏิเสธอย่างมีมารยาทแล้วชวนหารกัน หรือบอกว่าเดี๋ยวฉันเลี้ยงชานมต่อเอง",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "那怎么好意思！咱们AA吧，或者吃完火锅我请你喝奶茶！", pinyin: "Nà zěnme hǎoyìsi! Zánmen AA ba, huòzhě chīwán huǒguō wǒ qǐng nǐ hē nǎichá!", th: "จะดีเหรอเกรงใจแย่! เราหารกันเถอะ ไม่งั้นกินหม้อไฟเสร็จฉันเลี้ยงชานมต่อเอง!", tip: "AA (หารเท่ากัน — อ่าน เอเอ) เป็นคำยอดฮิตที่วัยรุ่นจีนใช้ทุกวัน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "太客气了！这次你请，下次一定换我请客！", pinyin: "Tài kèqi le! Zhè cì nǐ qǐng, xià cì yídìng huàn wǒ qǐngkè!", th: "เกรงใจจังเลย! รอบนี้นายเลี้ยง รอบหน้าต้องให้ฉันเลี้ยงคืนแน่นอนนะ!", tip: "มารยาทการเลี้ยงข้าวสไตล์จีนเป๊ะ 100%!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢你，我们AA吧！", pinyin: "Xièxie nǐ, wǒmen AA ba!", th: "ขอบคุณนะ เราหารกันเถอะ!", tip: "สั้นและเป็นกันเองมากครับ!", score: 88 }
          ]
        },
        {
          partnerText: "一言为定！那周五晚上见，我提前把位置发你微信！",
          partnerPinyin: "Yìyánwéidìng! Nà zhōuwǔ wǎnshang jiàn, wǒ tíqián bǎ wèizhi fā nǐ Wēixìn!",
          partnerTh: "ตกลงตามนั้น! เจอกันเย็นวันศุกร์นะ เดี๋ยวฉันส่งโลเคชันให้ทาง WeChat ล่วงหน้า!",
          goalTh: "ตอบตกลงและบอกลาแบบเพื่อนซี้",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "收到！周五不见不散，到时候见！", pinyin: "Shōudào! Zhōuwǔ bújiànbúsàn, dàoshíhou jiàn!", th: "รับทราบ! วันศุกร์เจอกันแน่นอน แล้วเจอกันนะ!", tip: "到时候见 (ไว้เจอกันตอนนั้นนะ) พูดปิดแชตกับเพื่อนจีนได้เป๊ะสุดๆ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "好的，辛苦你了，周五见！", pinyin: "Hǎo de, xīnkǔ nǐ le, zhōuwǔ jiàn!", th: "โอเค ขอบใจมากนะ เจอกันวันศุกร์!", tip: "อบอุ่นเป็นกันเองครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "好，周五见，拜拜！", pinyin: "Hǎo, zhōuwǔ jiàn, bàibài!", th: "โอเค เจอกันวันศุกร์ บ๊ายบาย!", tip: "ง่าย ชัด ใช้ได้จริงครับ!", score: 86 }
          ]
        }
      ]
    },

    // ======================== ZH 7: Buying a China SIM Card (6 turns) ========================
    {
      id: "rp-zh-simcard",
      lang: "zh",
      level: "HSK 2 • สนามบิน & ซิมเน็ต",
      accent: "#0284C7",
      titleEn: "办手机卡 (Bàn shǒujīkǎ)",
      titleTh: "ซื้อซิมเน็ต & เบอร์โทรจีนที่สนามบิน",
      partnerName: "林小姐 (Lín xiǎojiě)",
      partnerRole: "พนักงานศูนย์มือถือ",
      partnerVoice: "female",
      settingTh: "คุณเพิ่งลงเครื่องที่สนามบินจีน อยากซื้อซิมมือถือพร้อมเน็ต 5G สำหรับท่องเที่ยว 7 วัน",
      turns: [
        {
          partnerText: "您好，欢迎光临！请问您想办理本地手机卡还是流量套餐？",
          partnerPinyin: "Nínhǎo, huānyíng guānglín! Qǐngwèn nín xiǎng bànlǐ běndì shǒujīkǎ háishì liúliàng tàocān?",
          partnerTh: "สวัสดีค่ะ ยินดีต้อนรับค่ะ ต้องการเปิดซิมมือถือท้องถิ่นหรือแพ็กเกจอินเทอร์เน็ตคะ?",
          goalTh: "บอกว่ามาเที่ยว 7 วัน อยากซื้อซิมท่องเที่ยวพร้อมอินเทอร์เน็ต",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "你好，我来旅游七天，想办一张带流量的旅游手机卡。", pinyin: "Nǐ hǎo, wǒ lái lǚyóu qī tiān, xiǎng bàn yì zhāng dài liúliàng de lǚyóu shǒujīkǎ.", th: "สวัสดีครับ ผมมาเที่ยว 7 วัน อยากเปิดซิมท่องเที่ยวที่มีเน็ตด้วยครับ", tip: "流量 (หลิวเลี่ยง = ดาต้าอินเทอร์เน็ต), 手机卡 (ซิมการ์ด)!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "请问有适合外国游客的短期上网卡吗？", pinyin: "Qǐngwèn yǒu shìhé wàiguó yóukè de duǎnqī shàngwǎngkǎ ma?", th: "มีซิมเน็ตระยะสั้นที่เหมาะกับนักท่องเที่ยวต่างชาติไหมครับ?", tip: "短期 (ระยะสั้น) + 上网卡 (ซิมเล่นเน็ต)!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "你好，我想买一张七天上网卡。", pinyin: "Nǐ hǎo, wǒ xiǎng mǎi yì zhāng qī tiān shàngwǎngkǎ.", th: "สวัสดีครับ อยากซื้อซิมเน็ต 7 วันครับ", tip: "สั้น ชัด เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "有的！我们有七天30G的5G旅游卡，八十八块钱，还送本地通话时间。",
          partnerPinyin: "Yǒu de! Wǒmen yǒu qī tiān sānshí-G de wǔ-G lǚyóukǎ, bāshíbā kuài qián, hái sòng běndì tōnghuà shíjiān.",
          partnerTh: "มีค่ะ เรามีซิม 5G ท่องเที่ยว 7 วัน 30GB ราคา 88 หยวน แถมค่าโทรในประเทศด้วยค่ะ",
          goalTh: "ตกลงเอาแพ็กเกจนี้ และถามว่าต้องใช้พาสปอร์ตลงทะเบียนใช่ไหม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "这个套餐很合适！是不是需要护照实名登记？", pinyin: "Zhège tàocān hěn héshì! Shì bú shì xūyào hùzhào shímíng dēngjì?", th: "แพ็กเกจนี้เหมาะมากเลยครับ! ต้องใช้พาสปอร์ตลงทะเบียนตัวตนใช่ไหมครับ?", tip: "实名登记 (ลงทะเบียนยืนยันตัวตนด้วยพาสปอร์ต — บังคับในจีน)!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "挺划算的，我要这个！给您我的护照。", pinyin: "Tǐng huásuàn de, wǒ yào zhège! Gěi nín wǒ de hùzhào.", th: "คุ้มดีเลยครับ ผมเอาอันนี้! นี่พาสปอร์ตของผมครับ", tip: "挺划算的 (คุ้มดีเลย) พูดเป็นธรรมชาติสุดๆ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "好的，我要这个，这是我的护照。", pinyin: "Hǎo de, wǒ yào zhège, zhè shì wǒ de hùzhào.", th: "โอเคครับ เอาอันนี้ นี่พาสปอร์ตครับ", tip: "ตรงประเด็นชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "对的，只需要扫描一下护照就行。请问您的手机支持双卡还是需要换卡？",
          partnerPinyin: "Duì de, zhǐ xūyào sǎomiáo yíxià hùzhào jiù xíng. Qǐngwèn nín de shǒujī zhīchí shuāngkǎ háishì xūyào huànkǎ?",
          partnerTh: "ใช่ค่ะ แค่สแกนพาสปอร์ตแป๊บเดียว มือถือคุณรองรับ 2 ซิมหรือต้องถอดเปลี่ยนซิมคะ?",
          goalTh: "บอกว่าช่วยใส่ซิมให้หน่อยได้ไหม และถามว่าจะรับ SMS แอปจีนได้ไหม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "麻烦帮我装一下卡吧！这个号能收美团和滴滴的短信吗？", pinyin: "Máfan bāng wǒ zhuāng yíxià kǎ ba! Zhège hào néng shōu Měituán hé Dīdī de duǎnxìn ma?", th: "รบกวนช่วยใส่ซิมให้หน่อยนะครับ! เบอร์นี้รับ SMS ของ Meituan กับ DiDi ได้ไหมครับ?", tip: "收短信 (รับ SMS) จำเป็นมากเวลาสมัครแอปเรียกรถ/สั่งอาหารในจีน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我的手机支持双卡，麻烦您帮我插进卡槽吧。", pinyin: "Wǒ de shǒujī zhīchí shuāngkǎ, máfan nín bāng wǒ chājìn kǎcáo ba.", th: "มือถือผมรองรับ 2 ซิมครับ รบกวนช่วยใส่เข้าถาดซิมให้หน่อยนะครับ", tip: "双卡 (2 ซิม) สุภาพและโปรมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "麻烦帮我换一下手机卡，谢谢。", pinyin: "Máfan bāng wǒ huàn yíxià shǒujīkǎ, xièxie.", th: "รบกวนช่วยเปลี่ยนซิมให้หน่อยครับ ขอบคุณ", tip: "ชัดเจนเข้าใจง่ายครับ!", score: 86 }
          ]
        },
        {
          partnerText: "都可以接收短信，而且我已经帮您装好激活了！您打开浏览器试试能不能上网？",
          partnerPinyin: "Dōu kěyǐ jiēshōu duǎnxìn, érqiě wǒ yǐjīng bāng nín zhuānghǎo jīhuó le! Nín dǎkāi liúlǎnqì shìshi néng bù néng shàngwǎng?",
          partnerTh: "รับ SMS ได้หมดค่ะ และใส่ซิมเปิดใช้งานให้เรียบร้อยแล้ว ลองเปิดเว็บเช็กดูนะคะว่าเล่นเน็ตได้ไหม?",
          goalTh: "เช็กแล้วบอกว่าขึ้นสัญญาณ 5G เร็วมาก ใช้ได้แล้ว!",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "可以了，信号满格而且网速特别快！太方便了！", pinyin: "Kěyǐ le, xìnhào mǎngé érqiě wǎngsù tèbié kuài! Tài fāngbiàn le!", th: "ได้แล้วครับ สัญญาณเต็มขีดแถมเน็ตเร็วมากเลย! สะดวกสุดๆ!", tip: "信号满格 (สัญญาณเต็มขีด), 网速快 (เน็ตเร็ว)!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "已经连上5G网络了，非常顺利！", pinyin: "Yǐjīng liánshàng wǔ-G wǎngluò le, fēicháng shùnlì!", th: "เชื่อมต่อเน็ต 5G ได้แล้วครับ ราบรื่นมาก!", tip: "连上网络 (เชื่อมต่อเน็ตได้แล้ว)!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "可以上网了，很快！", pinyin: "Kěyǐ shàngwǎng le, hěn kuài!", th: "เล่นเน็ตได้แล้ว เร็วมากครับ!", tip: "สั้นและชัดครับ!", score: 86 }
          ]
        },
        {
          partnerText: "太好了！一共八十八块钱，微信、支付宝或者现金都可以。",
          partnerPinyin: "Tài hǎo le! Yígòng bāshíbā kuài qián, Wēixìn, Zhīfùbǎo huòzhě xiànjīn dōu kěyǐ.",
          partnerTh: "เยี่ยมเลยค่ะ ทั้งหมด 88 หยวน รับทั้ง WeChat, Alipay หรือเงินสดค่ะ",
          goalTh: "จ่ายเงินและถามว่าครบ 7 วันแล้วซิมจะตัดอัตโนมัติเลยใช่ไหม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "我扫支付宝付钱！请问七天到期后会自动停机吗？", pinyin: "Wǒ sǎo Zhīfùbǎo fùqián! Qǐngwèn qī tiān dàoqī hòu huì zìdòng tíngjī ma?", th: "ผมสแกน Alipay จ่ายนะครับ! ครบ 7 วันแล้วมันจะตัดอัตโนมัติใช่ไหมครับ?", tip: "到期 (ครบกำหนด) + 自动停机 (ตัดสัญญาณอัตโนมัติ ไม่มีบิลค้าง)!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我用微信扫码付钱，谢谢你的帮忙！", pinyin: "Wǒ yòng Wēixìn sǎomǎ fùqián, xièxie nǐ de bāngmáng!", th: "ผมสแกนจ่ายด้วย WeChat นะครับ ขอบคุณที่ช่วยครับ!", tip: "สุภาพและเป็นธรรมชาติครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "我用支付宝付钱。", pinyin: "Wǒ yòng Zhīfùbǎo fùqián.", th: "ผมจ่ายด้วย Alipay ครับ", tip: "สั้นชัดครับ!", score: 86 }
          ]
        },
        {
          partnerText: "是的，到期自动失效不会乱扣费，卡针也送您备用。祝您在中国玩得开心！",
          partnerPinyin: "Shì de, dàoqī zìdòng shīxiào búhuì luàn kòufèi, kǎzhēn yě sòng nín bèiyòng. Zhù nín zài Zhōngguó wán de kāixīn!",
          partnerTh: "ใช่ค่ะ ครบกำหนดตัดอัตโนมัติไม่หักเงินเพิ่ม แถมเข็มจิ้มซิมไว้สำรองด้วยค่ะ ขอให้เที่ยวจีนให้สนุกนะคะ!",
          goalTh: "ขอบคุณพนักงานและกล่าวลา",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太周到了，非常感谢！辛苦你了，再见！", pinyin: "Tài zhōudào le, fēicháng gǎnxiè! Xīnkǔ nǐ le, zàijiàn!", th: "บริการรอบคอบมากเลย ขอบคุณมากๆ นะครับ! เหนื่อยหน่อยนะครับ ลาก่อนครับ!", tip: "周到 (โจวเต้า = ดูแลเอาใจใส่รอบคอบ) คำชมระดับสูง!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "谢谢你，卡针太有用了，再见！", pinyin: "Xièxie nǐ, kǎzhēn tài yǒuyòng le, zàijiàn!", th: "ขอบคุณนะครับ เข็มจิ้มซิมมีประโยชน์มากเลย ลาก่อนครับ!", tip: "เป็นมิตรและน่ารักมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢，再见！", pinyin: "Xièxie, zàijiàn!", th: "ขอบคุณครับ ลาก่อนครับ!", tip: "สุภาพชัดเจนครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== ZH 8: High-Speed Train Station (6 turns) ========================
    {
      id: "rp-zh-train",
      lang: "zh",
      level: "HSK 2 • รถไฟความเร็วสูง",
      accent: "#2563EB",
      titleEn: "坐高铁 (Zuò gāotiě)",
      titleTh: "ซื้อตั๋ว & ขึ้นรถไฟความเร็วสูงเมืองจีน",
      partnerName: "张师傅 (Zhāng shīfu)",
      partnerRole: "เจ้าหน้าที่สถานีรถไฟ",
      partnerVoice: "male",
      settingTh: "คุณอยู่ที่สถานีรถไฟความเร็วสูง (高铁) เพื่อซื้อตั๋วไปหางโจว เลือกที่นั่งริมหน้าต่าง และถามช่องตรวจตั๋ว",
      turns: [
        {
          partnerText: "您好，请问您要买去哪里的车票？",
          partnerPinyin: "Nínhǎo, qǐngwèn nín yào mǎi qù nǎlǐ de chēpiào?",
          partnerTh: "สวัสดีครับ ต้องการซื้อตั๋วรถไฟไปที่ไหนครับ?",
          goalTh: "บอกว่าต้องการซื้อตั๋วรถไฟความเร็วสูงไปหางโจว (杭州) 1 ใบ",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "你好，我想买一张今天去杭州的高铁票。", pinyin: "Nǐ hǎo, wǒ xiǎng mǎi yì zhāng jīntiān qù Hángzhōu de gāotiěpiào.", th: "สวัสดีครับ อยากซื้อตั๋วรถไฟความเร็วสูงไปหางโจววันนี้ 1 ใบครับ", tip: "高铁票 (เกาเถี่ยเพี่ยว) = ตั๋วรถไฟความเร็วสูง, ลักษณนามตั๋วคือ 张!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "请问去杭州下一班高铁是几点？我想买一张。", pinyin: "Qǐngwèn qù Hángzhōu xià yì bān gāotiě shì jǐ diǎn? Wǒ xiǎng mǎi yì zhāng.", th: "ขอถามหน่อย รถไฟความเร็วสูงไปหางโจวรอบถัดไปกี่โมงครับ? ขอซื้อ 1 ใบครับ", tip: "下一班 (เซี่ย อี้ ปัน = รอบ/ขบวนถัดไป)!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "一张去杭州的高铁票，谢谢。", pinyin: "Yì zhāng qù Hángzhōu de gāotiěpiào, xièxie.", th: "ตั๋วรถไฟไปหางโจว 1 ใบครับ ขอบคุณ", tip: "สั้นชัด ใช้งานได้จริงครับ!", score: 86 }
          ]
        },
        {
          partnerText: "最近一班是十点半的G7305次，二等座七十三块。您需要靠窗的座位吗？",
          partnerPinyin: "Zuìjìn yì bān shì shí diǎn bàn de G-qī-sān-líng-wǔ cì, èrděngzuò qīshísān kuài. Nín xūyào kàochuāng de zuòwèi ma?",
          partnerTh: "รอบใกล้สุดคือ 10:30 น. ขบวน G7305 ชั้นสอง 73 หยวน ต้องการที่นั่งริมหน้าต่างไหมครับ?",
          goalTh: "บอกว่าเอาชั้นสองและขอที่นั่งริมหน้าต่าง (靠窗)",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "好的，就这班二等座，麻烦给我靠窗的位置！", pinyin: "Hǎo de, jiù zhè bān èrděngzuò, máfan gěi wǒ kàochuāng de wèizhi!", th: "ได้ครับ เอารอบนี้ชั้นสองเลย รบกวนขอที่นั่งริมหน้าต่างนะครับ!", tip: "靠窗 (เข้าชวง = ริมหน้าต่าง), 靠过道 (ริมทางเดิน)!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "靠窗或者靠过道都可以，谢谢你！", pinyin: "Kàochuāng huòzhě kàoguòdào dōu kěyǐ, xièxie nǐ!", th: "ริมหน้าต่างหรือริมทางเดินก็ได้หมดครับ ขอบคุณ!", tip: "都可以 (ได้หมดเลย) สุภาพเป็นกันเอง!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "要靠窗的，谢谢。", pinyin: "Yào kàochuāng de, xièxie.", th: "เอาที่นั่งติดหน้าต่างครับ ขอบคุณ", tip: "เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "好的，请刷一下您的护照，然后再扫码支付七十三块。",
          partnerPinyin: "Hǎo de, qǐng shuā yíxià nín de hùzhào, ránhòu zài sǎomǎ zhīfù qīshísān kuài.",
          partnerTh: "ได้ครับ รบกวนสแกนพาสปอร์ต แล้วค่อยสแกนจ่าย 73 หยวนนะครับ",
          goalTh: "ยื่นพาสปอร์ตและถามว่าใช้ Alipay สแกนจ่ายได้ไหม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "给您护照！请问用支付宝扫码付款可以吗？", pinyin: "Gěi nín hùzhào! Qǐngwèn yòng Zhīfùbǎo sǎomǎ fùkuǎn kěyǐ ma?", th: "นี่พาสปอร์ตครับ! ใช้ Alipay สแกนจ่ายได้ไหมครับ?", tip: "支付宝 (จือฟู่เป่า = Alipay) ใช้ซื้อตั๋วในจีนสะดวกสุดๆ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "好的，我用微信扫这里付钱吧。", pinyin: "Hǎo de, wǒ yòng Wēixìn sǎo zhèlǐ fùqián ba.", th: "ได้ครับ ผมใช้ WeChat สแกนจ่ายตรงนี้นะครับ", tip: "ชัดเจนเป็นธรรมชาติครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "这是护照，我扫码付钱。", pinyin: "Zhè shì hùzhào, wǒ sǎomǎ fùqián.", th: "นี่พาสปอร์ต ผมสแกนจ่ายครับ", tip: "สั้นตรงประเด็นครับ!", score: 86 }
          ]
        },
        {
          partnerText: "已经出票成功了！外国人直接刷护照就能进站，不用纸质票。",
          partnerPinyin: "Yǐjīng chūpiào chénggōng le! Wàiguórén zhíjiē shuā hùzhào jiù néng jìnzhàn, búyòng zhǐzhìpiào.",
          partnerTh: "ออกตั๋วเรียบร้อยแล้วครับ! ชาวต่างชาติสแกนพาสปอร์ตเข้าสถานีได้เลย ไม่ต้องใช้ตั๋วกระดาษ",
          goalTh: "ถามว่าช่องตรวจตั๋ว (检票口) อยู่ชั้นไหนและหมายเลขอะไร",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太方便了！请问这班车的检票口在几楼，几号口？", pinyin: "Tài fāngbiàn le! Qǐngwèn zhè bān chē de jiǎnpiàokǒu zài jǐ lóu, jǐ hào kǒu?", th: "สะดวกมากเลย! ช่องตรวจตั๋วของขบวนนี้อยู่ชั้นไหน ประตูเบอร์อะไรครับ?", tip: "检票口 (เจี่ยนเพี่ยวโข่ว = ช่องตรวจตั๋ว) คำช่วยชีวิตในสถานีจีน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "明白了，请问我现在怎么去候车大厅？", pinyin: "Míngbai le, qǐngwèn wǒ xiànzài zěnme qù hòuchē dàtīng?", th: "เข้าใจแล้วครับ ตอนนี้เดินไปโถงพักผู้โดยสารทางไหนครับ?", tip: "候车大厅 (โถงรอขึ้นรถไฟ) ศัพท์ระดับโปร!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "请问检票口在哪里？", pinyin: "Qǐngwèn jiǎnpiàokǒu zài nǎlǐ?", th: "ช่องตรวจตั๋วอยู่ตรงไหนครับ?", tip: "สั้นและได้คำตอบทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "坐扶梯上二楼，去8B检票口候车，提前十五分钟开始检票。",
          partnerPinyin: "Zuò fútī shàng èr lóu, qù bā-B jiǎnpiàokǒu hòuchē, tíqián shíwǔ fēnzhōng kāishǐ jiǎnpiào.",
          partnerTh: "ขึ้นบันไดเลื่อนไปชั้น 2 ไปรอที่ช่อง 8B จะเปิดตรวจตั๋วล่วงหน้า 15 นาทีครับ",
          goalTh: "ทวนความเข้าใจ (ชั้น 2 ช่อง 8B) และถามว่าใช้เวลานั่งกี่ชั่วโมงถึงหางโจว",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "二楼8B检票口，记住了！请问到杭州大概要坐多久？", pinyin: "Èr lóu bā-B jiǎnpiàokǒu, jìzhù le! Qǐngwèn dào Hángzhōu dàgài yào zuò duōjiǔ?", th: "ชั้น 2 ช่อง 8B จำได้แล้วครับ! นั่งไปหางโจวประมาณนานแค่ไหนครับ?", tip: "要坐多久 (ต้องนั่งนานแค่ไหน) ใช้ถามได้ทั้งรถไฟ รถเมล์ เครื่องบิน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "好的，二楼8B，我现在就上去等车。", pinyin: "Hǎo de, èr lóu bā-B, wǒ xiànzài jiù shàngqù děngchē.", th: "โอเคครับ ชั้น 2 ช่อง 8B เดี๋ยวผมขึ้นไปรอเลยครับ", tip: "ธรรมชาติมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "二楼8B，知道了，谢谢！", pinyin: "Èr lóu bā-B, zhīdào le, xièxie!", th: "ชั้น 2 ช่อง 8B รับทราบครับ ขอบคุณ!", tip: "สั้นชัดครับ!", score: 86 }
          ]
        },
        {
          partnerText: "不到一个小时就到了，非常快！祝您一路平安！",
          partnerPinyin: "Búdào yí gè xiǎoshí jiù dào le, fēicháng kuài! Zhù nín yílù píng'ān!",
          partnerTh: "ไม่ถึงชั่วโมงก็ถึงแล้วครับ เร็วมาก! ขอให้เดินทางปลอดภัยนะครับ!",
          goalTh: "ขอบคุณเจ้าหน้าที่และบอกลา",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太快了！谢谢师傅，辛苦了！", pinyin: "Tài kuài le! Xièxie shīfu, xīnkǔ le!", th: "เร็วมากเลย! ขอบคุณมากครับพี่ เหนื่อยหน่อยนะครับ!", tip: "เป็นมิตรและธรรมชาติเหมือนคนจีนแท้!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "非常感谢您的帮忙，再见！", pinyin: "Fēicháng gǎnxiè nín de bāngmáng, zàijiàn!", th: "ขอบคุณมากๆ สำหรับความช่วยเหลือครับ ลาก่อนครับ!", tip: "สุภาพครบสูตรครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢您，再见！", pinyin: "Xièxie nín, zàijiàn!", th: "ขอบคุณครับ ลาก่อนครับ!", tip: "สุภาพใช้งานได้จริงครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== ZH 9: Seeing a Doctor / Pharmacy (6 turns) ========================
    {
      id: "rp-zh-clinic",
      lang: "zh",
      level: "HSK 2–3 • สุขภาพ & ร้านยา",
      accent: "#059669",
      titleEn: "看病买药 (Kànbìng mǎiyào)",
      titleTh: "บอกอาการไข้หวัดและซื้อยากับหมอจีน",
      partnerName: "李医生 (Lǐ yīshēng)",
      partnerRole: "แพทย์/เภสัชกร (Doctor)",
      partnerVoice: "male",
      settingTh: "อากาศที่ปักกิ่งเย็นลงกะทันหันจนคุณเริ่มมีไข้และเจ็บคอ จึงแวะมาคลินิกเพื่อบอกอาการและรับยา",
      turns: [
        {
          partnerText: "你好，请坐。请问你哪里不舒服？",
          partnerPinyin: "Nǐ hǎo, qǐng zuò. Qǐngwèn nǐ nǎlǐ bù shūfu?",
          partnerTh: "สวัสดีครับ เชิญนั่งครับ ไม่สบายตรงไหนบ้างครับ?",
          goalTh: "บอกว่าฉันปวดหัว เจ็บคอ และมีไข้เล็กน้อย",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "医生你好，我从昨天开始头疼、嗓子疼，还有点发烧。", pinyin: "Yīshēng nǐ hǎo, wǒ cóng zuótiān kāishǐ tóuténg, sǎngzi téng, hái yǒudiǎn fāshāo.", th: "สวัสดีครับคุณหมอ ผมเริ่มปวดหัว เจ็บคอ แล้วก็มีไข้นิดหน่อยตั้งแต่เมื่อวานครับ", tip: "嗓子疼 (ส่างจึ เถิง = เจ็บคอ), 发烧 (มีไข้) ใช้จริงได้ทันที!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我好像感冒了，一直流鼻涕，有点咳嗽。", pinyin: "Wǒ hǎoxiàng gǎnmào le, yìzhí liúbítì, yǒudiǎn késou.", th: "ผมเหมือนจะเป็นหวัดครับ น้ำมูกไหลตลอด แล้วก็ไอนิดหน่อย", tip: "流鼻涕 (น้ำมูกไหล), 咳嗽 (ไอ)!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "医生，我头疼，有点发烧。", pinyin: "Yīshēng, wǒ tóuténg, yǒudiǎn fāshāo.", th: "หมอครับ ผมปวดหัว มีไข้นิดหน่อย", tip: "สื่อสารอาการชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "量了一下体温，三十七度八，确实有点低烧。请问你对什么药物过敏吗？",
          partnerPinyin: "Liáng le yíxià tǐwēn, sānshíqī dù bā, quèshí yǒudiǎn dīshāo. Qǐngwèn nǐ duì shénme yàowù guòmǐn ma?",
          partnerTh: "วัดไข้ดูแล้ว 37.8 องศา มีไข้ต่ำๆ จริงด้วยครับ ไม่ทราบว่าแพ้ยาตัวไหนไหมครับ?",
          goalTh: "บอกว่าไม่แพ้ยาตัวไหนเลย",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "没有，我对任何药物都不过敏。", pinyin: "Méiyǒu, wǒ duì rènhé yàowù dōu bù guòmǐn.", th: "ไม่มีครับ ผมไม่แพ้ยาตัวไหนเลยครับ", tip: "对...过敏 (แพ้...) ใช้บอกได้ทั้งแพ้ยาและแพ้อาหาร!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我不过敏，医生放心开药吧。", pinyin: "Wǒ bù guòmǐn, yīshēng fàngxīn kāiyào ba.", th: "ผมไม่แพ้ยาครับ คุณหมอจัดยาได้เลยสบายใจครับ", tip: "开药 (ไคเย่า = สั่งจ่ายยา)!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "没有过敏。", pinyin: "Méiyǒu guòmǐn.", th: "ไม่แพ้ครับ", tip: "สั้นและชัดครับ!", score: 85 }
          ]
        },
        {
          partnerText: "好的，只是普通着凉感冒，不用担心。我给你开感冒药和润喉糖，可以吗？",
          partnerPinyin: "Hǎo de, zhǐshì pǔtōng zháoliáng gǎnmào, búyòng dānxīn. Wǒ gěi nǐ kāi gǎnmàoyào hé rùnhóutáng, kěyǐ ma?",
          partnerTh: "โอเคครับ เป็นแค่หวัดธรรมดาจากอากาศเย็น ไม่ต้องกังวล หมอจัดยาแก้หวัดกับยาอมชุ่มคอให้นะครับ?",
          goalTh: "ตกลง และถามว่ายานี้กินแล้วจะง่วงนอนไหม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "好的谢谢！请问这个感冒药吃了会犯困吗？", pinyin: "Hǎo de xièxie! Qǐngwèn zhège gǎnmàoyào chī le huì fànkùn ma?", th: "ได้ครับขอบคุณ! ยาแก้หวัดนี้กินแล้วจะง่วงนอนไหมครับ?", tip: "犯困 (ฟั่นคุ่น = ง่วงนอน) ถามหมอเรื่องนี้สำคัญมาก!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "太好了，请问大概要吃几天才能好？", pinyin: "Tài hǎo le, qǐngwèn dàgài yào chī jǐ tiān cái néng hǎo?", th: "ดีเลยครับ ต้องทานประมาณกี่วันถึงจะหายครับ?", tip: "ถามระยะเวลาหายได้เป็นธรรมชาติมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "可以，谢谢医生。", pinyin: "Kěyǐ, xièxie yīshēng.", th: "ได้ครับ ขอบคุณคุณหมอครับ", tip: "เข้าใจตรงกันทันทีครับ!", score: 85 }
          ]
        },
        {
          partnerText: "这种是白天吃的，不会犯困，大概两三天就会好转。关于吃法你清楚了吗？",
          partnerPinyin: "Zhè zhǒng shì báitiān chī de, búhuì fànkùn, dàgài liǎng-sān tiān jiù huì hǎozhuǎn. Guānyú chīfǎ nǐ qīngchu le ma?",
          partnerTh: "ตัวนี้เป็นสูตรกลางวัน ไม่ง่วงครับ ประมาณ 2-3 วันก็ดีขึ้นแล้ว เรื่องวิธีทานยาเข้าใจหรือยังครับ?",
          goalTh: "ถามให้ชัวร์ว่าต้องทานวันละกี่ครั้ง และทานก่อนหรือหลังอาหาร",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "请问这个药一天吃几次？饭前吃还是饭后吃？", pinyin: "Qǐngwèn zhège yào yìtiān chī jǐ cì? Fànqián chī háishì fànhòu chī?", th: "ยานี้กินวันละกี่ครั้งครับ? กินก่อนอาหารหรือหลังอาหารครับ?", tip: "饭前 (ก่อนอาหาร) vs 饭后 (หลังอาหาร) ต้องรู้ติดตัวไว้เลย!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "麻烦医生再告诉我一下，每次吃几片？", pinyin: "Máfan yīshēng zài gàosu wǒ yíxià, měi cì chī jǐ piàn?", th: "รบกวนคุณหมอบอกอีกทีนะครับ ครั้งละกี่เม็ดครับ?", tip: "片 (เพี่ยน) = ลักษณนามของเม็ดยา!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "一天吃几次，一次几片？", pinyin: "Yìtiān chī jǐ cì, yí cì jǐ piàn?", th: "วันละกี่ครั้ง ครั้งละกี่เม็ดครับ?", tip: "สั้น ชัด ปลอดภัยครับ!", score: 86 }
          ]
        },
        {
          partnerText: "一天吃三次，饭后吃两片，记得多喝温水，少吃辣的。",
          partnerPinyin: "Yìtiān chī sān cì, fànhòu chī liǎng piàn, jìde duō hē wēnshuǐ, shǎo chī là de.",
          partnerTh: "ทานวันละ 3 ครั้ง หลังอาหารครั้งละ 2 เม็ด อย่าลืมดื่มน้ำอุ่นเยอะๆ และงดของเผ็ดนะครับ",
          goalTh: "รับทราบคำแนะนำและถามว่าไปจ่ายเงินรับยาที่ไหน",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "记住了，多喝热水少吃辣！请问我在哪里交费拿药？", pinyin: "Jìzhù le, duō hē rèshuǐ shǎo chī là! Qǐngwèn wǒ zài nǎlǐ jiāofèi náyào?", th: "จำได้แล้วครับ ดื่มน้ำอุ่นเยอะๆ งดเผ็ด! ผมไปจ่ายเงินรับยาที่ตรงไหนครับ?", tip: "交费 (จ่ายเงิน) + 拿药 (รับยา) ใช้ได้ทุกโรงพยาบาลในจีน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "明白了，谢谢医生提醒！一共多少钱？", pinyin: "Míngbai le, xièxie yīshēng tíxǐng! Yígòng duōshao qián?", th: "เข้าใจแล้วครับ ขอบคุณที่เตือนครับ! ทั้งหมดกี่หยวนครับ?", tip: "สุภาพชัดเจนมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "知道了，谢谢，在哪里付钱？", pinyin: "Zhīdào le, xièxie, zài nǎlǐ fùqián?", th: "รับทราบครับ ขอบคุณ จ่ายเงินตรงไหนครับ?", tip: "เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "出门右转在一楼窗口扫码交费拿药就行。早日康复！",
          partnerPinyin: "Chūmén yòuzhuǎn zài yī lóu chuāngkǒu sǎomǎ jiāofèi náyào jiù xíng. Zǎorì kāngfù!",
          partnerTh: "ออกจากห้องเลี้ยวขวา สแกนจ่ายและรับยาที่ช่องชั้น 1 ได้เลยครับ ขอให้หายไวๆ นะครับ!",
          goalTh: "ขอบคุณคุณหมอและกล่าวลา",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "非常感谢李医生，您辛苦了！再见！", pinyin: "Fēicháng gǎnxiè Lǐ yīshēng, nín xīnkǔ le! Zàijiàn!", th: "ขอบคุณมากครับคุณหมอหลี่ เหนื่อยหน่อยนะครับ! ลาก่อนครับ!", tip: "เรียกแซ่ + 医生 (李医生) สุภาพเป๊ะสไตล์จีน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "谢谢医生，我会好好休息的！", pinyin: "Xièxie yīshēng, wǒ huì hǎohao xiūxi de!", th: "ขอบคุณครับหมอ ผมจะพักผ่อนดีๆ ครับ!", tip: "น่ารักและเป็นธรรมชาติครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢医生，再见！", pinyin: "Xièxie yīshēng, zàijiàn!", th: "ขอบคุณครับหมอ ลาก่อนครับ!", tip: "สั้นสุภาพครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== ZH 10: Convenience Store & Power Bank (6 turns) ========================
    {
      id: "rp-zh-convenience",
      lang: "zh",
      level: "HSK 1–2 • ชีวิตประจำวัน",
      accent: "#0D9488",
      titleEn: "便利店购物 (Biànlìdiàn gòuwù)",
      titleTh: "ร้านสะดวกซื้อ อุ่นข้าวกล่อง & เช่าพาวเวอร์แบงก์",
      partnerName: "小陈 (Xiǎo Chén)",
      partnerRole: "พนักงานร้านสะดวกซื้อ",
      partnerVoice: "female",
      settingTh: "ดึกแล้วคุณหิวจึงแวะร้านสะดวกซื้อในจีน ซื้อข้าวกล่องอุ่นร้อนและถามหาตู้เช่าพาวเวอร์แบงก์",
      turns: [
        {
          partnerText: "欢迎光临！您买的这个便当需要帮您加热吗？",
          partnerPinyin: "Huānyíng guānglín! Nín mǎi de zhège biàndāng xūyào bāng nín jiārè ma?",
          partnerTh: "ยินดีต้อนรับค่ะ ข้าวกล่องที่ซื้อต้องการให้ช่วยอุ่นร้อนให้ไหมคะ?",
          goalTh: "ตอบว่าขออุ่นร้อนด้วยครับ",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "要的，麻烦帮我加热一下，谢谢！", pinyin: "Yào de, máfan bāng wǒ jiārè yíxià, xièxie!", th: "เอาครับ รบกวนช่วยอุ่นให้หน่อยนะครับ ขอบคุณครับ!", tip: "加热一下 (เจียเย่อ อี๋เซี่ย = อุ่นร้อนให้หน่อย) พูดทุกครั้งที่ซื้อของกินในร้าน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "不用加热了，我带回酒店吃。", pinyin: "Búyòng jiārè le, wǒ dàihuí jiǔdiàn chī.", th: "ไม่ต้องอุ่นครับ เดี๋ยวผมเอากลับไปกินที่โรงแรม", tip: "带回酒店 (เอากลับโรงแรม) ชัดเจนมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "要加热，谢谢。", pinyin: "Yào jiārè, xièxie.", th: "อุ่นร้อนครับ ขอบคุณ", tip: "สั้นและเข้าใจ 100% ครับ!", score: 86 }
          ]
        },
        {
          partnerText: "好的，大概一分钟就好。请问还需要塑料袋或者一次性筷子吗？",
          partnerPinyin: "Hǎo de, dàgài yì fēnzhōng jiù hǎo. Qǐngwèn hái xūyào sùliàodài huòzhě yícìxìng kuàizi ma?",
          partnerTh: "ได้ค่ะ ประมาณ 1 นาทีเสร็จค่ะ รับถุงพลาสติกหรือตะเกียบใช้แล้วทิ้งด้วยไหมคะ?",
          goalTh: "บอกว่าขอตะเกียบ 1 คู่ แต่ไม่ต้องเอาถุง",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "给我一双筷子就行，不用袋子了。", pinyin: "Gěi wǒ yì shuāng kuàizi jiù xíng, búyòng dàizi le.", th: "ขอตะเกียบคู่เดียวพอครับ ไม่ต้องเอาถุงแล้วครับ", tip: "一双筷子 (อี้ ซวง ไคว่จึ = ตะเกียบ 1 คู่)!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "麻烦都要一个吧，谢谢你！", pinyin: "Máfan dōu yào yí gè ba, xièxie nǐ!", th: "รบกวนขอทั้งสองอย่างเลยนะครับ ขอบคุณ!", tip: "都要 (เอาทั้งคู่เลย) สั้นและใช้คล่องมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "要筷子，不要袋子。", pinyin: "Yào kuàizi, búyào dàizi.", th: "เอาตะเกียบ ไม่เอาถุงครับ", tip: "ตรงประเด็นทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "好的，热好了，小心烫哦！一共是二十八块五。",
          partnerPinyin: "Hǎo de, rè hǎo le, xiǎoxīn tàng o! Yígòng shì èrshíbā kuài wǔ.",
          partnerTh: "ได้แล้วค่ะ อุ่นเสร็จแล้ว ระวังร้อนนะคะ! ทั้งหมด 28.5 หยวนค่ะ",
          goalTh: "บอกว่าสแกนจ่ายด้วย Alipay หรือ WeChat Pay",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "谢谢提醒！我扫微信付钱吧。", pinyin: "Xièxie tíxǐng! Wǒ sǎo Wēixìn fùqián ba.", th: "ขอบคุณที่เตือนครับ! ผมสแกนจ่าย WeChat นะครับ", tip: "小心烫 (ระวังร้อนลวกนะ) พนักงานจีนพูดประโยคนี้ทุกวัน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "好的，请扫我的支付宝付款码。", pinyin: "Hǎo de, qǐng sǎo wǒ de Zhīfùbǎo fùkuǎnmǎ.", th: "ได้ครับ เชิญสแกนบาร์โค้ดจ่ายเงิน Alipay ของผมได้เลย", tip: "付款码 (ฟู่ข่วนหม่า = QR/บาร์โค้ดสำหรับให้ร้านสแกน)!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "我扫码付钱。", pinyin: "Wǒ sǎomǎ fùqián.", th: "ผมสแกนจ่ายครับ", tip: "สั้นและเข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "付款成功啦！请问还有什么需要帮忙的吗？",
          partnerPinyin: "Fùkuǎn chénggōng la! Qǐngwèn hái yǒu shénme xūyào bāngmáng de ma?",
          partnerTh: "จ่ายเงินสำเร็จแล้วค่ะ! มีอะไรให้ช่วยเพิ่มเติมอีกไหมคะ?",
          goalTh: "ถามว่าในร้านมีตู้เช่าพาวเวอร์แบงก์ไหมเพราะแบตมือถือใกล้หมด",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "我的手机快没电了，请问店里有共享充电宝吗？", pinyin: "Wǒ de shǒujī kuài méidiàn le, qǐngwèn diànlǐ yǒu gòngxiǎng chōngdiànbǎo ma?", th: "มือถือผมแบตจะหมดแล้ว ในร้านมีพาวเวอร์แบงก์ให้เช่าไหมครับ?", tip: "快没电了 (แบตใกล้หมดแล้ว) + 共享充电宝 (พาวเวอร์แบงก์เช่า)!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "顺便问一下，这里能借充电宝吗？", pinyin: "Shùnbiàn wèn yíxià, zhèlǐ néng jiè chōngdiànbǎo ma?", th: "ถามเผื่อหน่อย ตรงนี้ยืม/เช่าพาวเวอร์แบงก์ได้ไหมครับ?", tip: "借充电宝 (ยืมพาวเวอร์แบงก์) สั้นและธรรมชาติมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "请问有充电宝吗？", pinyin: "Qǐngwèn yǒu chōngdiànbǎo ma?", th: "มีพาวเวอร์แบงก์ไหมครับ?", tip: "เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "有的，就在门口左边！用微信或者支付宝扫一下就能弹出来，归还也很方便。",
          partnerPinyin: "Yǒu de, jiù zài ménkǒu zuǒbiān! Yòng Wēixìn huòzhě Zhīfùbǎo sǎo yíxià jiù néng tán chūlái, guīhuán yě hěn fāngbiàn.",
          partnerTh: "มีค่ะ อยู่ด้านซ้ายหน้าประตูเลย! สแกนด้วย WeChat หรือ Alipay ก็เด้งออกมาแล้ว คืนที่ไหนก็ได้สะดวกมากค่ะ",
          goalTh: "ถามว่าเช่าชั่วโมงละกี่หยวน หรือบอกว่าขอบคุณมากเดี๋ยวไปสแกนเลย",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太给力了！请问这个大概多少钱一个小时？", pinyin: "Tài gěilì le! Qǐngwèn zhège dàgài duōshao qián yí gè xiǎoshí?", th: "เจ๋งสุดๆ! อันนี้ประมาณชั่วโมงละกี่หยวนครับ?", tip: "多少钱一个小时 (ชั่วโมงละกี่หยวน) ใช้ถามค่าเช่าได้ทุกอย่าง!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "找到了，太方便了！谢谢你告诉我。", pinyin: "Zhǎodào le, tài fāngbiàn le! Xièxie nǐ gàosu wǒ.", th: "เจอแล้วครับ สะดวกมากเลย! ขอบคุณที่บอกนะครับ", tip: "อบอุ่นเป็นมิตรมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "看到了，谢谢你！", pinyin: "Kàndào le, xièxie nǐ!", th: "เห็นแล้วครับ ขอบคุณ!", tip: "สั้นและชัดครับ!", score: 85 }
          ]
        },
        {
          partnerText: "大概三四块一小时，用完在附近任意机柜都能还。慢走，欢迎下次光临！",
          partnerPinyin: "Dàgài sān-sì kuài yì xiǎoshí, yòngwán zài fùjìn rènyì jīguì dōu néng huán. Mànzǒu, huānyíng xiàcì guānglín!",
          partnerTh: "ประมาณ 3-4 หยวนต่อชั่วโมง ใช้เสร็จคืนตู้ไหนก็ได้แถวนี้ค่ะ เดินทางปลอดภัย โอกาสหน้าเชิญใหม่นะคะ!",
          goalTh: "ขอบคุณพนักงานและบอกลา",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "明白了，真的帮大忙了！拜拜！", pinyin: "Míngbai le, zhēnde bāng dàmáng le! Bàibài!", th: "เข้าใจแล้วครับ ช่วยได้เยอะมากจริงๆ! บ๊ายบาย!", tip: "帮大忙了 = ช่วยชีวิตไว้เยอะมาก!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "太谢谢你了，晚上辛苦了！", pinyin: "Tài xièxie nǐ le, wǎnshang xīnkǔ le!", th: "ขอบคุณมากๆ เลยครับ ทำงานกะดึกเหนื่อยหน่อยนะครับ!", tip: "มารยาทดีมาก คนจีนยิ้มแน่นอน!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢，再见！", pinyin: "Xièxie, zàijiàn!", th: "ขอบคุณครับ ลาก่อนครับ!", tip: "สุภาพใช้ได้ทุกที่ครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== ZH 11: Clothing Store & Sizing (6 turns) ========================
    {
      id: "rp-zh-clothing",
      lang: "zh",
      level: "HSK 2 • ชอปปิงเสื้อผ้า",
      accent: "#E11D48",
      titleEn: "试穿衣服 (Shìchuān yīfu)",
      titleTh: "ลองเสื้อผ้า ถามไซส์ และเปลี่ยนสีในร้านจีน",
      partnerName: "王店长 (Wáng diànzhǎng)",
      partnerRole: "พนักงานร้านเสื้อผ้า",
      partnerVoice: "female",
      settingTh: "คุณเจอเสื้อแจ็กเก็ตสวยๆ ในห้างเมืองจีน อยากขอลองสวม ขอเปลี่ยนไซส์ และดูสีอื่น",
      turns: [
        {
          partnerText: "你好，欢迎随便看！请问您想找什么款式的衣服？",
          partnerPinyin: "Nǐ hǎo, huānyíng suíbiàn kàn! Qǐngwèn nín xiǎng zhǎo shénme kuǎnshì de yīfu?",
          partnerTh: "สวัสดีค่ะ เชิญดูตามสบายนะคะ กำลังมองหาเสื้อผ้าสไตล์ไหนอยู่คะ?",
          goalTh: "บอกว่าสนใจเสื้อแจ็กเก็ตตัวนี้ ขอลองสวมดูหน่อยได้ไหม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "你好，我很喜欢这件外套，可以试穿一下吗？", pinyin: "Nǐ hǎo, wǒ hěn xǐhuan zhè jiàn wàitào, kěyǐ shìchuān yíxià ma?", th: "สวัสดีครับ ผมชอบเสื้อแจ็กเก็ตตัวนี้มาก ขอลองสวมหน่อยได้ไหมครับ?", tip: "外套 (ว่ายเท่า = เสื้อคลุม/แจ็กเก็ต), 试穿 (ซื่อชวน = ลองสวมเสื้อผ้า)!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我先随便看看，待会儿有喜欢的再叫您。", pinyin: "Wǒ xiān suíbiàn kànkan, dāihuìr yǒu xǐhuan de zài jiào nín.", th: "ผมขอดูไปเรื่อยๆ ก่อนนะครับ เดี๋ยวเจอตัวที่ชอบจะเรียกครับ", tip: "待会儿 (เดี๋ยวสักครู่) เป็นธรรมชาติมากเวลาปฏิเสธคนขายเดินตาม!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "我想试穿这件，谢谢。", pinyin: "Wǒ xiǎng shìchuān zhè jiàn, xièxie.", th: "ผมอยากลองตัวนี้ครับ ขอบคุณ", tip: "สั้นและชัดครับ!", score: 86 }
          ]
        },
        {
          partnerText: "当然可以，试衣间在最里面！您平时穿多大码的？",
          partnerPinyin: "Dāngrán kěyǐ, shìyījiān zài zuì lǐmiàn! Nín píngshí chuān duōdà mǎ de?",
          partnerTh: "ได้แน่นอนค่ะ ห้องลองชุดอยู่ด้านในสุดค่ะ ปกติใส่ไซส์อะไรคะ?",
          goalTh: "บอกว่าปกติใส่ไซส์ M (中码) หรือไซส์ L (大码)",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "我平时穿L码，麻烦帮我拿一件大码的试试。", pinyin: "Wǒ píngshí chuān L mǎ, máfan bāng wǒ ná yí jiàn dàmǎ de shìshi.", th: "ปกติผมใส่ไซส์ L ครับ รบกวนหยิบไซส์ใหญ่มาให้ลองสักตัวนะครับ", tip: "ไซส์เสื้อในจีน: S=小码, M=中码, L=大码!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "一般穿M码，不过宽松一点的也可以。", pinyin: "Yìbān chuān M mǎ, búguò kuānsōng yìdiǎn de yě kěyǐ.", th: "ปกติใส่ไซส์ M ครับ แต่ถ้าทรงหลวมหน่อยก็ได้เหมือนกัน", tip: "宽松 (ควนซง = ทรงหลวมสบาย)!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "我穿M码的，谢谢。", pinyin: "Wǒ chuān M mǎ de, xièxie.", th: "ผมใส่ไซส์ M ครับ ขอบคุณ", tip: "เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "穿上去真精神！请问您觉得大小合适吗？",
          partnerPinyin: "Chuān shàngqù zhēn jīngshen! Qǐngwèn nín juéde dàxiǎo héshì ma?",
          partnerTh: "ใส่แล้วดูหล่อ/ดูดีมากเลยค่ะ! รู้สึกว่าขนาดพอดีไหมคะ?",
          goalTh: "บอกว่าขนาดพอดีมาก หรือบอกว่าเล็กไปนิดขอใหญ่ขึ้น 1 ไซส์",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "肩膀有点紧，请问有再大一号的吗？", pinyin: "Jiānbǎng yǒudiǎn jǐn, qǐngwèn yǒu zài dà yí hào de ma?", th: "ช่วงไหล่คับไปนิดนึงครับ มีใหญ่ขึ้นอีก 1 เบอร์ไหมครับ?", tip: "有点紧 (คับไปนิด), 大一号 (ใหญ่ขึ้น 1 ไซส์)!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "大小刚刚好，穿着很舒服！", pinyin: "Dàxiǎo gānggāng hǎo, chuānzhe hěn shūfu!", th: "ขนาดพอดีเป๊ะเลยครับ ใส่สบายมาก!", tip: "刚刚好 (กังกังห่าว = พอดีเป๊ะเลย)!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "有点小，有大一号的吗？", pinyin: "Yǒudiǎn xiǎo, yǒu dà yí hào de ma?", th: "เล็กไปนิด มีใหญ่กว่านี้ 1 ไซส์ไหมครับ?", tip: "เข้าใจทันที 100% ครับ!", score: 86 }
          ]
        },
        {
          partnerText: "有的，我们还有黑色、米白色和深蓝色。您想看看别的颜色吗？",
          partnerPinyin: "Yǒu de, wǒmen hái yǒu hēisè, mǐbáisè hé shēnlánsè. Nín xiǎng kànkan biéde yánsè ma?",
          partnerTh: "มีค่ะ เรายังมีสีดำ สีขาวครีม และสีกรมท่าด้วย อยากดูสีอื่นเพิ่มไหมคะ?",
          goalTh: "บอกว่าอยากลองดูสีดำหรือสีกรมท่า หรือเอาสีนี้เลย",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "我看看深蓝色的吧，感觉比较百搭！", pinyin: "Wǒ kànkan shēnlánsè de ba, gǎnjué bǐjiào bǎidā!", th: "ขอดูสีกรมท่าหน่อยครับ รู้สึกว่าแมตช์กับชุดอื่นง่ายดี!", tip: "百搭 (ไป่ตา = ใส่เข้าได้กับทุกชุด) ศัพท์แฟชั่นจีนยอดฮิต!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我觉得黑色最好看，就拿黑色这件吧。", pinyin: "Wǒ juéde hēisè zuì hǎokàn, jiù ná hēisè zhè jiàn ba.", th: "ผมว่าสีดำสวยสุดแล้ว เอาตัวสีดำนี้เลยครับ", tip: "就拿...吧 (ตกลงเอาตัวนี้เลย)!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "我要黑色的，谢谢。", pinyin: "Wǒ yào hēisè de, xièxie.", th: "ผมเอาสีดำครับ ขอบคุณ", tip: "ชัดเจนทันทีครับ!", score: 85 }
          ]
        },
        {
          partnerText: "太有眼光了！这件原价三百九十九，今天会员打八折，只要三百一十九块。",
          partnerPinyin: "Tài yǒu yǎnguāng le! Zhè jiàn yuánjià sānbǎi jiǔshíjiǔ, jīntiān huìyuán dǎ bāzhé, zhǐyào sānbǎi yīshíjiǔ kuài.",
          partnerTh: "ตาถึงมากเลยค่ะ! ตัวนี้ราคาเต็ม 399 วันนี้สมาชิกลด 20% เหลือแค่ 319 หยวนเองค่ะ",
          goalTh: "ตกลงซื้อตัวนี้เลยและถามว่าขอใบทำ Tax Refund (退税) ได้ไหม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "挺划算的，我要这件！请问这里可以办退税吗？", pinyin: "Tǐng huásuàn de, wǒ yào zhè jiàn! Qǐngwèn zhèlǐ kěyǐ bàn tuìshuì ma?", th: "คุ้มดีเลยครับ ผมเอาตัวนี้! ที่นี่ทำ Tax Refund คืนภาษีได้ไหมครับ?", tip: "打八折 = ลด 20% (จ่าย 80%), 退税 (ทุ่ยซุ่ย) = ขอคืนภาษีนักท่องเที่ยว!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "好的，那我要这件，麻烦帮我包一下！", pinyin: "Hǎo de, nà wǒ yào zhè jiàn, máfan bāng wǒ bāo yíxià!", th: "โอเคครับ งั้นเอาตัวนี้เลย รบกวนช่วยห่อใส่ถุงให้หน่อยนะครับ!", tip: "ใช้งานได้ทุกห้างในจีนครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "好的，我要这件，扫码付钱。", pinyin: "Hǎo de, wǒ yào zhè jiàn, sǎomǎ fùqián.", th: "โอเคครับ เอาตัวนี้ สแกนจ่ายเงินครับ", tip: "สั้นชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "已经帮您装好啦，退税单也放袋子里了！祝您购物愉快！",
          partnerPinyin: "Yǐjīng bāng nín zhuānghǎo la, tuìshuìdān yě fàng dàizi lǐ le! Zhù nín gòuwù yúkuài!",
          partnerTh: "ใส่ถุงให้เรียบร้อยพร้อมใบคืนภาษีแล้วค่ะ! ขอให้ชอปปิงอย่างมีความสุขนะคะ!",
          goalTh: "ขอบคุณพนักงานและบอกลา",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太贴心了，非常感谢！再见！", pinyin: "Tài tiēxīn le, fēicháng gǎnxiè! Zàijiàn!", th: "ใส่ใจมากเลย ขอบคุณมากๆ นะครับ! ลาก่อนครับ!", tip: "贴心 (เทียซิน = ใส่ใจรายละเอียดดีมาก) คำชมระดับโปร!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "谢谢你的耐心介绍，再见！", pinyin: "Xièxie nǐ de nàixīn jièshào, zàijiàn!", th: "ขอบคุณที่ใจเย็นช่วยแนะนำนะครับ ลาก่อนครับ!", tip: "สุภาพประทับใจมากครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢，再见！", pinyin: "Xièxie, zàijiàn!", th: "ขอบคุณครับ บ๊ายบาย!", tip: "ง่ายชัดเจนครับ!", score: 85 }
          ]
        }
      ]
    },

    // ======================== ZH 12: Business Meeting Reception (6 turns) ========================
    {
      id: "rp-zh-office",
      lang: "zh",
      level: "HSK 3 • ธุรกิจ & การทำงาน",
      accent: "#4F46E5",
      titleEn: "商务会议 (Shāngwù huìyì)",
      titleTh: "ต้อนรับลูกค้าจีน & ประชุมประสานงานธุรกิจ",
      partnerName: "陈总 (Chén zǒng)",
      partnerRole: "ผู้บริหารพาร์ตเนอร์จีน (Director)",
      partnerVoice: "male",
      settingTh: "คุณต้อนรับผู้บริหารจากบริษัทพาร์ตเนอร์จีนที่มาเยี่ยมออฟฟิศที่ไทย แลกนามบัตร คุยแผนงาน และนัดส่งใบเสนอราคา",
      turns: [
        {
          partnerText: "你好！很高兴终于在线下见到你们团队，今天辛苦安排了。",
          partnerPinyin: "Nǐ hǎo! Hěn gāoxìng zhōngyú zài xiànxià jiàndào nǐmen tuánduì, jīntiān xīnkǔ ānpái le.",
          partnerTh: "สวัสดีครับ! ยินดีมากที่ในที่สุดก็ได้เจอทีมของคุณตัวจริง ขอบคุณที่ช่วยจัดเตรียมงานวันนี้นะครับ",
          goalTh: "ทักทายต้อนรับคุณเฉินสู่กรุงเทพฯ และเชิญนั่งในห้องประชุม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "陈总您好，欢迎来到曼谷！一路辛苦了，快请进会议室坐！", pinyin: "Chén zǒng nínhǎo, huānyíng láidào Màngǔ! Yílù xīnkǔ le, kuài qǐng jìn huìyìshì zuò!", th: "สวัสดีครับท่านประธานเฉิน ยินดีต้อนรับสู่กรุงเทพฯ ครับ! เดินทางมาเหนื่อยเลย เชิญนั่งในห้องประชุมก่อนครับ!", tip: "一路辛苦了 (เดินทางมาเหนื่อยหน่อยนะ) ประโยคต้อนรับแขกธุรกิจจีนระดับมือโปร!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "陈总好，非常荣幸见到您！这是我的名片。", pinyin: "Chén zǒng hǎo, fēicháng róngxìng jiàndào nín! Zhè shì wǒ de míngpiàn.", th: "สวัสดีครับคุณเฉิน เป็นเกียรติมากที่ได้พบครับ! นี่นามบัตรของผมครับ", tip: "荣幸 (เป็นเกียรติอย่างยิ่ง) + 名片 (นามบัตร) เป๊ะมาก!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "陈总你好，欢迎光临，请坐！", pinyin: "Chén zǒng nǐ hǎo, huānyíng guānglín, qǐng zuò!", th: "สวัสดีครับคุณเฉิน ยินดีต้อนรับ เชิญนั่งครับ!", tip: "สุภาพชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "谢谢！这是我的名片。曼谷天气真热情，你们平时工作节奏怎么样？",
          partnerPinyin: "Xièxie! Zhè shì wǒ de míngpiàn. Màngǔ tiānqì zhēn rèqíng, nǐmen píngshí gōngzuò jiézòu zěnmeyàng?",
          partnerTh: "ขอบคุณครับ! นี่นามบัตรผม อากาศกรุงเทพฯ อบอุ่นมาก ปกติทีมคุณทำงานกันเป็นยังไงบ้างครับ?",
          goalTh: "ชวนคุยเบาๆ และถามว่าคุณเฉินรับน้ำชาหรือกาแฟดี",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "我们团队节奏挺紧凑但很开心！开会前您想喝点热茶还是咖啡？", pinyin: "Wǒmen tuánduì jiézòu tǐng jǐncòu dàn hěn kāixīn! Kāihuì qián nín xiǎng hē diǎn rèchá háishì kāfēi?", th: "ทีมเราทำงานไวแต่สนุกมากครับ! ก่อนเริ่มประชุมรับชาร้อนหรือกาแฟดีครับ?", tip: "ชวนดื่มชาก่อนคุยธุรกิจเป็นมารยาทสำคัญของคนจีนเลยครับ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "非常充实！先请您喝杯茶休息一下，我们再看方案。", pinyin: "Fēicháng chōngshí! Xiān qǐng nín hē bēi chá xiūxi yíxià, wǒmen zài kàn fāng'àn.", th: "งานแน่นแต่สนุกครับ! เชิญดื่มชาพักสักครู่ก่อนค่อยดูแผนงานนะครับ", tip: "看方案 (ดูแผนงาน/Proposal)!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "很好，您想喝茶还是咖啡？", pinyin: "Hěn hǎo, nín xiǎng hē chá háishì kāfēi?", th: "ดีมากครับ รับชาหรือกาแฟดีครับ?", tip: "สุภาพและเข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "来杯热茶就好，谢谢！关于这次泰国市场的合作方案，你们最看重哪一部分？",
          partnerPinyin: "Lái bēi rèchá jiù hǎo, xièxie! Guānyú zhè cì Tàiguó shìchǎng de hézuò fāng'àn, nǐmen zuì kànzhòng nǎ yí bùfen?",
          partnerTh: "ขอชาร้อนสักแก้วก็พอครับ ขอบคุณ! สำหรับแผนความร่วมมือตลาดไทยรอบนี้ ทางคุณให้ความสำคัญกับส่วนไหนที่สุดครับ?",
          goalTh: "บอกว่าเราให้ความสำคัญกับคุณภาพสินค้าและการส่งมอบตรงเวลา",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "我们最看重产品质量和按时交货，这样客户才会长期信任我们。", pinyin: "Wǒmen zuì kànzhòng chǎnpǐn zhìliàng hé ànshí jiāohuò, zhèyàng kèhù cái huì chángqī xìnrèn wǒmen.", th: "เราให้ความสำคัญกับคุณภาพสินค้าและการส่งมอบตรงเวลาที่สุดครับ ลูกค้าจะได้เชื่อใจเราระยะยาว", tip: "产品质量 (คุณภาพสินค้า) + 按时交货 (ส่งมอบตรงเวลา) ศัพท์ธุรกิจจีนตัวท็อป!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "质量和售后服务都很重要，希望能实现双赢合作。", pinyin: "Zhìliàng hé shòuhòu fúwù dōu hěn zhòngyào, xīwàng néng shíxiàn shuāngyíng hézuò.", th: "ทั้งคุณภาพและบริการหลังการขายสำคัญมากครับ หวังว่าจะร่วมมือกันแบบ Win-Win", tip: "双赢 (ซวงอิ๋ง = Win-Win) คำโปรดของนักธุรกิจจีน!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "我们最看重质量和时间。", pinyin: "Wǒmen zuì kànzhòng zhìliàng hé shíjiān.", th: "เราให้ความสำคัญกับคุณภาพและเวลาที่สุดครับ", tip: "สั้นตรงจุดครับ!", score: 86 }
          ]
        },
        {
          partnerText: "说得太对了，我们完全同意！请问最新版的报价单大概什么时候能发给我们？",
          partnerPinyin: "Shuō de tài duì le, wǒmen wánquán tóngyì! Qǐngwèn zuìxīnbǎn de bàojiàdān dàgài shénme shíhou néng fā gěi wǒmen?",
          partnerTh: "พูดได้ถูกใจมากครับ เราเห็นด้วยเต็มร้อย! ใบเสนอราคาเวอร์ชันล่าสุดจะส่งให้เราได้ประมาณเมื่อไหร่ครับ?",
          goalTh: "แจ้งว่าจะส่งใบเสนอราคาเข้าอีเมลให้ภายในพรุ่งนี้บ่าย",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "没问题，我们明天下午五点之前一定把报价单发到您邮箱。", pinyin: "Méi wèntí, wǒmen míngtiān xiàwǔ wǔ diǎn zhīqián yídìng bǎ bàojiàdān fā dào nín yóuxiāng.", th: "ไม่มีปัญหาครับ พรุ่งนี้ก่อน 5 โมงเย็นเราจะส่งใบเสนอราคาเข้าอีเมลท่านแน่นอนครับ", tip: "报价单 (ใบเสนอราคา) + 之前 (ก่อนเวลา...) ชัดเจนระดับมืออาชีพ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "今天整理好细节后，明天一早就发给您确认！", pinyin: "Jīntiān zhěnglǐ hǎo xìjié hòu, míngtiān yìzǎo jiù fā gěi nín quèrèn!", th: "วันนี้สรุปรายละเอียดเสร็จแล้ว พรุ่งนี้เช้าตรู่จะส่งให้ยืนยันทันทีครับ!", tip: "确认 (เชวี่ยเริ่น = ยืนยัน/คอนเฟิร์ม)!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "明天下午发给您，没问题。", pinyin: "Míngtiān xiàwǔ fā gěi nín, méi wèntí.", th: "พรุ่งนี้บ่ายส่งให้ครับ ไม่มีปัญหา", tip: "ชัดและตรงประเด็นครับ!", score: 86 }
          ]
        },
        {
          partnerText: "效率真高！要不我们加个微信吧，以后平时沟通更方便。",
          partnerPinyin: "Xiàolǜ zhēn gāo! Yàobu wǒmen jiā gè Wēixìn ba, yǐhòu píngshí gōutōng gèng fāngbiàn.",
          partnerTh: "ทำงานไวมากครับ! งั้นเรามาแอด WeChat กันไว้ดีกว่า ต่อไปคุยประสานงานกันจะได้สะดวกขึ้น",
          goalTh: "ตอบตกลงแอด WeChat อย่างยินดี",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太好了，我扫您吧！以后有任何消息随时微信联系。", pinyin: "Tài hǎo le, wǒ sǎo nín ba! Yǐhòu yǒu rènhé xiāoxi suíshí Wēixìn liánxì.", th: "ดีเลยครับ เดี๋ยวผมสแกนท่านเอง! ต่อไปมีข่าวอะไรทัก WeChat ได้ตลอดเลยครับ", tip: "我扫您 (ให้ผมเป็นฝ่ายสแกน QR ของคุณนะ) มารยาทธุรกิจจีนเป๊ะ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "好的陈总，这是我的微信二维码，请扫一下！", pinyin: "Hǎo de Chén zǒng, zhè shì wǒ de Wēixìn èrwéimǎ, qǐng sǎo yíxià!", th: "ได้ครับคุณเฉิน นี่ QR Code WeChat ของผมครับ เชิญสแกนได้เลย!", tip: "二维码 (เอ้อร์เหวยหม่า = QR Code)!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "好的，我们加微信吧！", pinyin: "Hǎo de, wǒmen jiā Wēixìn ba!", th: "ได้ครับ แอด WeChat กันเลยครับ!", tip: "สั้นและเป็นกันเองครับ!", score: 86 }
          ]
        },
        {
          partnerText: "加上了！非常期待我们接下来的合作，合作愉快！",
          partnerPinyin: "Jiāshàng le! Fēicháng qīdài wǒmen jiēxiàlái de hézuò, hézuò yúkuài!",
          partnerTh: "แอดเรียบร้อยครับ! ตั้งตารอความร่วมมือของเราต่อจากนี้มากครับ ขอให้ร่วมงานกันอย่างราบรื่น!",
          goalTh: "กล่าวปิดท้าย '合作愉快' (ยินดีที่ได้ร่วมงานกัน) และส่งแขก",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "合作愉快，陈总！我送您到楼下，路上小心！", pinyin: "Hézuò yúkuài, Chén zǒng! Wǒ sòng nín dào lóuxià, lùshang xiǎoxīn!", th: "ยินดีที่ได้ร่วมงานกันครับคุณเฉิน! เดี๋ยวผมเดินลงไปส่งข้างล่าง เดินทางปลอดภัยนะครับ!", tip: "合作愉快 (เหอจั้ว อวี๋ไคว่ = ขอให้ร่วมงานกันอย่างราบรื่น) ประโยคปิดดีลอันดับ 1 ของจีน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "合作愉快！期待下次再见到您！", pinyin: "Hézuò yúkuài! Qīdài xiàcì zài jiàndào nín!", th: "ยินดีที่ได้ร่วมงานกันครับ! หวังว่าจะได้พบกันอีกเร็วๆ นี้ครับ!", tip: "สุภาพระดับผู้บริหารครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "合作愉快，再见！", pinyin: "Hézuò yúkuài, zàijiàn!", th: "ยินดีที่ได้ร่วมงานกันครับ ลาก่อนครับ!", tip: "สั้นแต่โปรมากครับ!", score: 88 }
          ]
        }
      ]
    }
  ];
})();
