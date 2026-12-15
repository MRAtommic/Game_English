(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  // Mode 1: Interactive Roleplay Simulator (v112)
  // 8 Full Multi-Turn Scenarios strictly separated by course: 4 EN + 4 ZH
  // Each partner turn plays studio multi-voice Neural MP3: assets/roleplay/audio/{id}-t{turnIndex+1}.mp3
  DATA.ROLEPLAY_SCENARIOS = [
    // =========================================================================
    // EN 1: Coffee Shop Order (A1)
    // =========================================================================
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
      settingTh: "คุณเพิ่งเดินเข้าร้านกาแฟชื่อดังในนิวยอร์ก อยากสั่งกาแฟเย็นและขนมกลับบ้าน",
      turns: [
        {
          partnerText: "Hi there! Welcome to Sunny Brew. What can I get started for you today?",
          partnerTh: "สวัสดีค่ะ ยินดีต้อนรับสู่ Sunny Brew วันนี้รับอะไรดีคะ?",
          goalTh: "สั่งกาแฟลาเต้เย็น 1 แก้วแบบสุภาพ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Hi! Could I get an iced latte, please?", th: "สวัสดีครับ ขอลาเต้เย็นแก้วนึงครับ", tip: "เจ้าของภาษานิยมพูด 'Could I get...' หรือ 'Can I have...' แทน 'I want...' เพราะฟังดูเป็นมิตรกว่ามากครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "I'll have an iced latte, thanks.", th: "ขอเป็นลาเต้เย็นครับ ขอบคุณครับ", tip: "'I'll have...' เป็นประโยคสั่งอาหารที่ธรรมชาติสุดๆ ในร้านคาเฟ่และร้านอาหาร!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "One iced latte, please.", th: "ลาเต้เย็น 1 แก้วครับ", tip: "สั้น ชัด รอดแน่นอน! ถ้าอยากดูโปรขึ้นรอบหน้าลองเติม 'Could I get...' นำหน้านะครับ", score: 85 }
          ]
        },
        {
          partnerText: "Sure thing! Would you like medium or large? And any milk preference?",
          partnerTh: "ได้เลยค่ะ รับแก้วกลางหรือแก้วใหญ่คะ? แล้วอยากเลือกนมแบบไหนไหมคะ?",
          goalTh: "บอกขนาดแก้ว (กลาง) และเลือกนมโอ๊ต (oat milk)",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Medium with oat milk, please.", th: "แก้วกลางใส่นมโอ๊ตครับ", tip: "ใช้ 'with + ชนิดนม' ได้ทันที สั้นและตรงสไตล์บาริสต้าเป๊ะ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Let's do a medium, and could you make it with oat milk?", th: "เอาแก้วกลางครับ ช่วยทำเป็นนมโอ๊ตให้หน่อยได้ไหมครับ", tip: "'Let's do...' และ 'make it with...' คือสำนวนที่คนอเมริกันพูดทุกวันเลยครับ!", score: 100 },
            { style: "เอาตัวรอดง่ายๆ", text: "Medium size, oat milk please.", th: "ขนาดกลาง นมโอ๊ตครับ", tip: "สื่อสารเข้าใจ 100% ชัดเจนไม่ผิดพลาดครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Got it! Would you like it for here or to go? We also have fresh croissants.",
          partnerTh: "รับทราบค่ะ ทานที่ร้านหรือรับกลับดีคะ? เรามีครัวซองต์อบใหม่ด้วยนะคะ",
          goalTh: "บอกว่ารับกลับบ้าน และสั่งครัวซองต์เพิ่ม 1 ชิ้น",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "To go, please. And I'll grab one croissant as well.", th: "รับกลับครับ แล้วขอครัวซองต์เพิ่มอีกชิ้นด้วยครับ", tip: "'to go' = รับกลับบ้าน (ในอังกฤษนิยม 'takeaway'), 'grab' = หยิบ/สั่งติดมือไปด้วย", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "To go, thanks! No food for me today.", th: "รับกลับครับ ขอบคุณครับ วันนี้ยังไม่รับขนมครับ", tip: "'No food for me today' ปฏิเสธการเชียร์ขายได้นุ่มนวลและเป็นธรรมชาติมาก!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "To go, please. One croissant too.", th: "กลับบ้านครับ เอาครัวซองต์ 1 ชิ้นด้วย", tip: "สื่อสารได้ครบถ้วน รอดสบายครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Awesome, that comes to eight fifty. Would you like to pay by card or cash?",
          partnerTh: "เยี่ยมเลยค่ะ ทั้งหมด 8 ดอลลาร์ 50 เซนต์ จ่ายด้วยบัตรหรือเงินสดดีคะ?",
          goalTh: "บอกว่าจ่ายด้วยบัตร และขอใบเสร็จ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "I'll pay by card. Could I get a receipt, please?", th: "จ่ายด้วยบัตรครับ ขอใบเสร็จด้วยได้ไหมครับ", tip: "จำการออกเสียง 'receipt' (รี-ซีท) ตัว p ไม่ออกเสียงนะครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Card is great. No receipt needed, thanks!", th: "จ่ายบัตรได้เลยครับ ไม่ต้องเอาใบเสร็จครับ ขอบคุณ!", tip: "'No receipt needed' สุภาพและสั้นมากเวลาจ่ายเงิน!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "By card, please.", th: "จ่ายบัตรครับ", tip: "สั้นกระชับ เข้าใจตรงกันทันทีครับ!", score: 85 }
          ]
        },
        {
          partnerText: "All set! Your iced oat latte will be right up at the counter. Have a wonderful day!",
          partnerTh: "เรียบร้อยค่ะ ลาเต้เย็นนมโอ๊ตจะเสิร์ฟที่เคาน์เตอร์สักครู่นะคะ ขอให้มีวันที่ดีค่ะ!",
          goalTh: "ขอบคุณและอวยพรกลับแบบเจ้าของภาษา",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you so much! You have a great day too.", th: "ขอบคุณมากครับ ขอให้มีวันที่ดีเช่นกันนะครับ", tip: "การพูด 'You too!' หรือ 'You have a great day too' ช่วยให้บทสนทนาจบแบบอบอุ่นมากครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Thanks a lot! You too!", th: "ขอบคุณมากเลยครับ เช่นกันครับ!", tip: "สั้น จริงใจ และฝรั่งพูดแบบนี้บ่อยที่สุด!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you!", th: "ขอบคุณครับ!", tip: "สุภาพปลอดภัย ใช้ได้ทุกที่ครับ!", score: 85 }
          ]
        }
      ]
    },

    // =========================================================================
    // EN 2: Airport Immigration (A2)
    // =========================================================================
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
      settingTh: "คุณเพิ่งลงเครื่องที่สนามบินต่างประเทศ และกำลังยืนคุยกับเจ้าหน้าที่ตรวจคนเข้าเมือง",
      turns: [
        {
          partnerText: "Next, please! May I see your passport and boarding pass?",
          partnerTh: "เชิญคนถัดไปครับ ขอดูพาสปอร์ตกับบอร์ดดิ้งพาสด้วยครับ",
          goalTh: "ยื่นเอกสารพร้อมพูดอย่างสุภาพ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Good morning! Here are my passport and boarding pass.", th: "สวัสดีตอนเช้าครับ นี่พาสปอร์ตกับบอร์ดดิ้งพาสของผมครับ", tip: "ใช้ 'Here are...' (พหูพจน์) เมื่อยื่นของ 2 อย่างขึ้นไปครับ เป๊ะมาก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Sure, here you go.", th: "ได้ครับ นี่ครับผม", tip: "'Here you go' ใช้ได้ทุกครั้งเวลายื่นของให้ใครสักคน ธรรมชาติมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, here is my passport.", th: "ครับ นี่พาสปอร์ตของผมครับ", tip: "เข้าใจชัดเจน รอดผ่านสบายครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Thank you. What is the purpose of your visit today?",
          partnerTh: "ขอบคุณครับ จุดประสงค์ในการเดินทางมาครั้งนี้คืออะไรครับ?",
          goalTh: "ตอบว่ามาท่องเที่ยวพักผ่อน",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "I'm here for sightseeing and a short vacation.", th: "ผมมาท่องเที่ยวและพักผ่อนระยะสั้นครับ", tip: "คำว่า 'sightseeing' (เที่ยวชมสถานที่) + 'vacation' ชัดเจนและ ตม. ชอบมากครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "I'm just visiting on holiday.", th: "มาเที่ยวพักผ่อนครับ", tip: "สั้น ตรงประเด็น ใช้ 'on holiday' หรือ 'on vacation' ได้ทั้งคู่ครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Travel and tourism.", th: "มาท่องเที่ยวครับ", tip: "ตอบสั้นๆ ตรงคำถาม ตม. เข้าใจทันทีครับ!", score: 85 }
          ]
        },
        {
          partnerText: "How long will you be staying, and where are you staying?",
          partnerTh: "จะพำนักอยู่นานกี่วัน และพักที่ไหนครับ?",
          goalTh: "บอกจำนวนวัน (5 วัน) และชื่อโรงแรมในเมือง",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "I'll be staying for five days at the Grand Central Hotel downtown.", th: "จะพัก 5 วันที่โรงแรมแกรนด์เซ็นทรัลในตัวเมืองครับ", tip: "ตอบครบทั้ง 'for + จำนวนวัน' และ 'at + ชื่อโรงแรม' ในประโยคเดียว จบไวมาก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Five nights. I booked a hotel near the city center.", th: "ห้าคืนครับ ผมจองโรงแรมใกล้ใจกลางเมืองไว้", tip: "บอกเป็น 'nights' (กี่คืน) ก็ธรรมชาติมากและชัดเจนเรื่องวันกลับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Five days, at a hotel downtown.", th: "5 วันครับ พักที่โรงแรมในเมือง", tip: "ครบประเด็นหลัก ผ่านด่านได้แน่นอนครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Do you have a return flight ticket and anything to declare?",
          partnerTh: "มีตั๋วเครื่องบินขากลับไหมครับ และมีสิ่งของต้องสำแดงไหม?",
          goalTh: "ยืนยันว่ามีตั๋วกลับวันอาทิตย์ และไม่มีของต้องสำแดง",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Yes, my return flight is on Sunday, and I have nothing to declare.", th: "มีครับ ไฟลต์ขากลับวันอาทิตย์ และไม่มีสิ่งของต้องสำแดงครับ", tip: "'I have nothing to declare' คือประโยคทองที่ควรจำไว้ใช้ทุกสนามบินทั่วโลก!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Yes, I fly back this Sunday. Nothing to declare.", th: "มีครับ บินกลับวันอาทิตย์นี้ ไม่มีของต้องสำแดงครับ", tip: "กระชับ มั่นใจ ตอบชัดแบบนี้ผ่านฉลุยครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, I have a return ticket. Nothing to declare.", th: "มีตั๋วกลับครับ ไม่มีของสำแดงครับ", tip: "เข้าใจตรงประเด็น 100% ครับ!", score: 88 }
          ]
        },
        {
          partnerText: "Everything looks good. Please look at the camera for a quick photo. Welcome and enjoy your stay!",
          partnerTh: "เอกสารเรียบร้อยครับ มองกล้องถ่ายรูปสักครู่นะครับ ยินดีต้อนรับและขอให้เที่ยวให้สนุกครับ!",
          goalTh: "ขอบคุณเจ้าหน้าที่ก่อนรับพาสปอร์ตคืน",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you very much, officer! Have a good shift.", th: "ขอบคุณมากครับเจ้าหน้าที่ ขอให้ทำงานราบรื่นนะครับ", tip: "สุภาพระดับโปรเลยครับ เจ้าหน้าที่ยิ้มแน่นอน!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Thanks a lot! I appreciate it.", th: "ขอบคุณมากครับ ซาบซึ้งเลยครับ", tip: "'I appreciate it' ใช้แสดงความขอบคุณได้ดูดีมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you very much!", th: "ขอบคุณมากครับ!", tip: "สุภาพและใช้ได้ทุกสถานการณ์ครับ!", score: 85 }
          ]
        }
      ]
    },

    // =========================================================================
    // EN 3: Hotel Check-in & Room Request (A2)
    // =========================================================================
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
      settingTh: "คุณเดินทางมาถึงโรงแรมหลังบินมาเหนื่อยๆ ต้องการเช็คอินและขอห้องเงียบๆ ชั้นสูง",
      turns: [
        {
          partnerText: "Good evening and welcome to Horizon Hotel! How may I assist you tonight?",
          partnerTh: "สวัสดีตอนเย็นและยินดีต้อนรับสู่โรงแรม Horizon ค่ะ ให้ดิฉันช่วยดูแลเรื่องอะไรดีคะ?",
          goalTh: "บอกว่าจองห้องไว้แล้วและต้องการเช็คอิน",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Good evening! I have a reservation under my name and would like to check in.", th: "สวัสดีตอนเย็นครับ ผมจองห้องไว้ในชื่อของผม ขอเช็คอินครับ", tip: "'have a reservation under [name]' คือสำนวนมาตรฐานสากลที่ใช้ได้ทั้งโรงแรมและร้านอาหาร!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Hi! I'm checking in. I booked a room online.", th: "สวัสดีครับ มาเช็คอินครับ ผมจองห้องผ่านออนไลน์ไว้", tip: "สั้นและเป็นธรรมชาติมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Hello, check in please. I have a booking.", th: "สวัสดีครับ ขอเช็คอินครับ ผมจองไว้แล้ว", tip: "ชัดเจน เข้าใจทันทีครับ!", score: 85 }
          ]
        },
        {
          partnerText: "I found your booking for three nights. Do you have any room preferences?",
          partnerTh: "พบการจองสำหรับ 3 คืนแล้วค่ะ มีความต้องการพิเศษเกี่ยวกับห้องพักไหมคะ?",
          goalTh: "ขอห้องปลอดบุหรี่ ชั้นสูงที่เงียบสงบ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "If possible, could I have a quiet non-smoking room on a higher floor?", th: "ถ้าเป็นไปได้ ขอห้องปลอดบุหรี่ที่เงียบๆ บนชั้นสูงหน่อยได้ไหมครับ", tip: "ขึ้นต้นด้วย 'If possible, could I have...' ทำให้คำขอฟังดูน่ารักและมักได้อัปเกรดด้วยครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "A quiet room away from the elevator would be awesome.", th: "ถ้าได้ห้องเงียบๆ ไกลลิฟต์หน่อยจะดีมากเลยครับ", tip: "'away from the elevator' = ไกลจากลิฟต์ ช่วยให้หลับสบายไม่โดนเสียงคนเดินรบกวน!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "Non-smoking room on a high floor, please.", th: "ขอห้องไม่สูบบุหรี่ชั้นสูงครับ", tip: "กระชับ ตรงความต้องการครับ!", score: 85 }
          ]
        },
        {
          partnerText: "We have a lovely room on the twelfth floor ready for you. Would you like breakfast included?",
          partnerTh: "เรามีห้องสวยๆ ที่ชั้น 12 พร้อมให้บริการค่ะ ต้องการรวมอาหารเช้าด้วยไหมคะ?",
          goalTh: "ถามเวลาเสิร์ฟอาหารเช้าและตอบรับ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "That sounds wonderful! What time is breakfast served?", th: "ฟังดูดีมากครับ อาหารเช้าเสิร์ฟกี่โมงถึงกี่โมงครับ?", tip: "'What time is breakfast served?' เป็นประโยคที่สุภาพและใช้บ่อยสุดเวลาพักโรงแรม!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Yes, please! Where is the breakfast area?", th: "รับครับ ห้องอาหารเช้าอยู่ตรงไหนครับ?", tip: "ถามพิกัดห้องอาหารไปด้วยเลย สะดวกมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Yes, include breakfast please.", th: "ครับ รวมอาหารเช้าด้วยครับ", tip: "ชัดเจน เรียบร้อยครับ!", score: 85 }
          ]
        },
        {
          partnerText: "Breakfast runs from six thirty to ten on the second floor. Here are your key cards — Wi-Fi is free.",
          partnerTh: "อาหารเช้าเปิด 06:30 ถึง 10:00 น. ที่ชั้น 2 ค่ะ นี่คีย์การ์ดห้องพัก และ Wi-Fi ฟรีค่ะ",
          goalTh: "ถามเวลาเช็คเอาต์และขอบคุณ",
          options: [
            { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you! Could you also let me know what time check-out is?", th: "ขอบคุณครับ รบกวนแจ้งหน่อยได้ไหมครับว่าเช็คเอาต์กี่โมง?", tip: "ถามเวลาเช็คเอาต์ล่วงหน้าด้วย 'Could you also let me know...' ฟังดูมืออาชีพมากครับ!", score: 100 },
            { style: "กันเองสั้นกระชับ", text: "Awesome, thanks! And what's the Wi-Fi password?", th: "เยี่ยมเลย ขอบคุณครับ รหัส Wi-Fi คืออะไรครับ?", tip: "คำถามสำคัญที่ขาดไม่ได้เลยตอนเข้าพัก!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "Thank you! What time is check-out?", th: "ขอบคุณครับ เช็คเอาต์กี่โมงครับ?", tip: "สั้น ตรงประเด็น ใช้งานได้จริงครับ!", score: 88 }
          ]
        }
      ]
    },

    // =========================================================================
    // EN 4: Job Interview Quick Round (B1)
    // =========================================================================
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
            { style: "มืออาชีพโดดเด่น", text: "Thank you for having me! I have three years of experience in customer service and love solving real problems.", th: "ขอบคุณที่ให้โอกาสครับ ผมมีประสบการณ์งานบริการลูกค้า 3 ปี และชอบแก้ปัญหาหน้างานจริงครับ", tip: "เริ่มต้นด้วย 'Thank you for having me!' สร้างความประทับใจแรกได้ยอดเยี่ยมมากครับ!", score: 100 },
            { style: "มั่นใจเป็นกันเอง", text: "Glad to be here! I'm a quick learner who enjoys collaborating with international teams.", th: "ยินดีที่ได้มาที่นี่ครับ ผมเป็นคนเรียนรู้ไวและสนุกกับการทำงานร่วมกับทีมนานาชาติครับ", tip: "คำว่า 'quick learner' + 'collaborating' เป็นคีย์เวิร์ดที่ HR ชอบมาก!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "Hello, I am hardworking and ready to learn new skills here.", th: "สวัสดีครับ ผมขยันและพร้อมเรียนรู้ทักษะใหม่ๆ ที่นี่ครับ", tip: "ปลอดภัยและชัดเจน ลองเติมประสบการณ์สั้นๆ เข้าไปจะปังขึ้นอีกครับ!", score: 85 }
          ]
        },
        {
          partnerText: "That's great to hear. What would you say is your biggest strength at work?",
          partnerTh: "ฟังดูเยี่ยมมากครับ คุณคิดว่าจุดแข็งที่โดดเด่นที่สุดในการทำงานของคุณคืออะไร?",
          goalTh: "บอกจุดแข็งพร้อมเหตุผลสั้นๆ",
          options: [
            { style: "มืออาชีพโดดเด่น", text: "My biggest strength is staying calm under pressure and keeping the whole team organized.", th: "จุดแข็งที่สุดของผมคือการคุมสติได้ดีภายใต้ความกดดันและช่วยจัดระบบให้ทีมครับ", tip: "'staying calm under pressure' = ใจเย็นแม้เจอความกดดัน ประโยคนี้คะแนนเต็มสิบครับ!", score: 100 },
            { style: "มั่นใจเป็นกันเอง", text: "I'm very reliable — when I promise a deadline, I always deliver on time.", th: "ผมเป็นคนที่ไว้ใจได้ครับ ถ้ารับปากกำหนดส่งงานไว้ ผมส่งตรงเวลาเสมอ", tip: "'deliver on time' = ส่งมอบงานตรงเวลา ภาษาคนทำงานระดับอินเตอร์เลยครับ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "I communicate well and always help my teammates.", th: "ผมสื่อสารได้ดีและช่วยเพื่อนร่วมทีมเสมอครับ", tip: "ดีเลยครับ แสดงถึงความเป็นทีมเวิร์กชัดเจน!", score: 86 }
          ]
        },
        {
          partnerText: "Why do you want to join our company specifically?",
          partnerTh: "ทำไมคุณถึงอยากมาร่วมงานกับบริษัทของเราโดยเฉพาะครับ?",
          goalTh: "เชื่อมโยงจุดเด่นของบริษัทกับเป้าหมายของคุณ",
          options: [
            { style: "มืออาชีพโดดเด่น", text: "I really admire your innovative products, and I'd love to grow my career while contributing here.", th: "ผมชื่นชมผลิตภัณฑ์ที่สร้างสรรค์ของที่นี่มาก และอยากเติบโตในสายงานพร้อมสร้างผลงานให้บริษัทครับ", tip: "'contributing' (สร้างคุณค่า/มีส่วนร่วม) แสดงให้เห็นว่าคุณไม่ได้มาแค่รับ แต่มาช่วยสร้างให้บริษัทด้วย!", score: 100 },
            { style: "มั่นใจเป็นกันเอง", text: "Your team culture looks super supportive, and this role matches my skills perfectly.", th: "วัฒนธรรมทีมที่นี่ดูสนับสนุนกันดีมาก และตำแหน่งนี้ตรงกับทักษะของผมพอดีเลยครับ", tip: "ชี้จุดตรงกันระหว่าง 'team culture' กับ 'my skills' ฟังดูทำการบ้านมาดีมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "I like your company and want to improve my skills here.", th: "ผมชอบบริษัทนี้และอยากพัฒนาทักษะที่นี่ครับ", tip: "จริงใจและตรงประเด็นครับ!", score: 84 }
          ]
        },
        {
          partnerText: "Awesome answer. Before we wrap up, do you have any questions for me?",
          partnerTh: "คำตอบยอดเยี่ยมมากครับ ก่อนจบการสัมภาษณ์ คุณมีคำถามอะไรอยากถามผมไหมครับ?",
          goalTh: "ถามคำถามกลับที่แสดงความใส่ใจในตำแหน่งงาน",
          options: [
            { style: "มืออาชีพโดดเด่น", text: "Yes! What does success look like in the first three months for this role?", th: "มีครับ ความสำเร็จใน 3 เดือนแรกของตำแหน่งนี้หน้าตาเป็นอย่างไรครับ?", tip: "คำถามไม้ตายระดับผู้บริหาร! HR ทั่วโลกประทับใจคำถามนี้สุดๆ ครับ!", score: 100 },
            { style: "มั่นใจเป็นกันเอง", text: "What do you enjoy most about working with this team?", th: "คุณชอบอะไรมากที่สุดในการทำงานกับทีมนี้ครับ?", tip: "ช่วยเปลี่ยนบรรยากาศให้เป็นกันเองและเห็นภาพวัฒนธรรมองค์กรจริง!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "When can I expect to hear back about the next step?", th: "ผมจะทราบผลขั้นตอนถัดไปได้ประมาณเมื่อไหร่ครับ?", tip: "สุภาพและได้ข้อมูลชัดเจนเรื่องไทม์ไลน์ครับ!", score: 90 }
          ]
        }
      ]
    },

    // =========================================================================
    // ZH 1: Ordering Bubble Tea & Food (HSK 1-2)
    // =========================================================================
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
      settingTh: "คุณยืนอยู่หน้าร้านชานมยอดฮิตในเซี่ยงไฮ้ อยากสั่งชานมไข่มุกหวานน้อย น้ำแข็งน้อย",
      turns: [
        {
          partnerText: "你好，欢迎光临！请问今天想喝点什么？",
          partnerPinyin: "Nǐ hǎo, huānyíng guānglín! Qǐngwèn jīntiān xiǎng hē diǎn shénme?",
          partnerTh: "สวัสดีค่ะ ยินดีต้อนรับค่ะ วันนี้อยากดื่มอะไรดีคะ?",
          goalTh: "สั่งชานมไข่มุกแก้วกลาง 1 แก้ว",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "你好，我要一杯中杯的珍珠奶茶。", pinyin: "Nǐ hǎo, wǒ yào yì bēi zhōngbēi de zhēnzhū nǎichá.", th: "สวัสดีครับ ขอชานมไข่มุกแก้วกลาง 1 แก้วครับ", tip: "中杯 (จงเปย) = แก้วกลาง, 珍珠奶茶 (เจินจูหน่ายฉา) = ชานมไข่มุก!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "请给我来一杯珍珠奶茶，谢谢。", pinyin: "Qǐng gěi wǒ lái yì bēi zhēnzhū nǎichá, xièxie.", th: "ขอชานมไข่มุกให้ผมสักแก้วครับ ขอบคุณครับ", tip: "给我来一杯... (จัดมาให้สักแก้ว...) เป็นสำนวนสั่งของกินที่คนจีนใช้ทุกวันเลยครับ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "一杯珍珠奶茶，谢谢。", pinyin: "Yì bēi zhēnzhū nǎichá, xièxie.", th: "ชานมไข่มุก 1 แก้ว ขอบคุณครับ", tip: "สั้น ชัด คนขายเข้าใจทันที 100% ครับ!", score: 86 }
          ]
        },
        {
          partnerText: "好的，请问要多少冰，甜度怎么选？",
          partnerPinyin: "Hǎo de, qǐngwèn yào duōshao bīng, tiándù zěnme xuǎn?",
          partnerTh: "ได้ค่ะ รับน้ำแข็งแค่ไหน และเลือกระดับความหวานแบบไหนดีคะ?",
          goalTh: "สั่งน้ำแข็งน้อย (少冰) และหวานครึ่งเดียว (半糖)",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "少冰，半糖就可以了。", pinyin: "Shǎobīng, bàntáng jiù kěyǐ le.", th: "น้ำแข็งน้อย หวานครึ่งเดียวพอครับ", tip: "สูตรทองคำเวลากินชานมที่จีน: 少冰 (น้ำแข็งน้อย) + 半糖 (หวาน 50%) หรือ 微糖 (หวาน 30%)!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "麻烦去冰，微糖，谢谢！", pinyin: "Máfan qùbīng, wēitáng, xièxie!", th: "รบกวนไม่ใส่น้ำแข็ง หวานน้อยครับ ขอบคุณ!", tip: "去冰 (ชวี่-ปิง) = ไม่เอาน้ำแข็ง, 麻烦 (หมาฝาน) = รบกวนหน่อยครับ สุภาพมาก!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "少冰，少糖。", pinyin: "Shǎobīng, shǎotáng.", th: "น้ำแข็งน้อย หวานน้อยครับ", tip: "จำง่ายแค่ 4 พยางค์ ใช้สั่งได้ทุกร้านในจีนครับ!", score: 88 }
          ]
        },
        {
          partnerText: "好的，一共十八块钱，请问怎么支付？",
          partnerPinyin: "Hǎo de, yígòng shíbā kuài qián, qǐngwèn zěnme zhīfù?",
          partnerTh: "ได้ค่ะ ทั้งหมด 18 หยวน ชำระด้วยวิธีไหนดีคะ?",
          goalTh: "บอกว่าจ่ายผ่านสแกนมือถือ (Alipay/WeChat) และรับกลับ",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "我用微信支付，打包带走。", pinyin: "Wǒ yòng Wēixìn zhīfù, dǎbāo dàizǒu.", th: "ผมจ่ายด้วย WeChat Pay ครับ ใส่ถุงกลับบ้าน", tip: "打包带走 (ต่าเปา ไต้โจ่ว) = ห่อ/ใส่ถุงกลับบ้าน ใช้ได้ทุกร้านอาหารในจีน!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "可以扫二维码吗？我带走。", pinyin: "Kěyǐ sǎo èrwéimǎ ma? Wǒ dàizǒu.", th: "สแกน QR Code ได้ไหมครับ ผมเอากลับครับ", tip: "扫二维码 (เส่า เอ้อร์เหวยหม่า) = สแกนคิวอาร์โค้ด ใช้บ่อยสุดๆ ในจีนยุคนี้!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "我用支付宝，谢谢。", pinyin: "Wǒ yòng Zhīfùbǎo, xièxie.", th: "ผมใช้ Alipay ครับ ขอบคุณครับ", tip: "支付宝 (จือฟู่เป่า) = Alipay เข้าใจทันทีครับ!", score: 88 }
          ]
        },
        {
          partnerText: "支付成功啦！请稍等两分钟，这是您的小票，祝您愉快！",
          partnerPinyin: "Zhīfù chénggōng la! Qǐng shāoděng liǎng fēnzhōng, zhè shì nín de xiǎopiào, zhù nín yúkuài!",
          partnerTh: "ชำระเงินสำเร็จแล้วค่ะ รอสัก 2 นาทีนะคะ นี่ใบเสร็จของคุณ ขอให้มีความสุขค่ะ!",
          goalTh: "ขอบคุณพนักงานแบบสุภาพเป็นธรรมชาติ",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "好的，辛苦了，谢谢你！", pinyin: "Hǎo de, xīnkǔ le, xièxie nǐ!", th: "ได้ครับ เหนื่อยหน่อยนะครับ ขอบคุณครับ!", tip: "辛苦了 (ซินขู่เลอ = เหนื่อยหน่อยนะ/ขอบคุณที่บริการ) คนจีนฟังแล้วปลื้มมากครับ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "太谢谢了，不客气！", pinyin: "Tài xièxie le, bù kèqi!", th: "ขอบคุณมากๆ เลยครับ!", tip: "น้ำเสียงอบอุ่นเป็นมิตรมากครับ!", score: 92 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢！", pinyin: "Xièxie!", th: "ขอบคุณครับ!", tip: "สั้น สุภาพ ใช้ได้ทุกสถานการณ์ครับ!", score: 85 }
          ]
        }
      ]
    },

    // =========================================================================
    // ZH 2: Night Market Bargaining (HSK 2)
    // =========================================================================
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
      settingTh: "คุณเจอพัดจีนสวยมากที่ตลาดกลางคืน ลองถามราคาและต่อรองกับเถ้าแก่อย่างสุภาพสนุกๆ",
      turns: [
        {
          partnerText: "你好！来看看吧，这些手工扇子都是新到的，你喜欢哪一把？",
          partnerPinyin: "Nǐ hǎo! Lái kànkan ba, zhèxiē shǒugōng shànzi dōu shì xīndào de, nǐ xǐhuan nǎ yì bǎ?",
          partnerTh: "สวัสดีครับ มาดูได้เลย พัดทำมือพวกนี้เพิ่งมาใหม่ ชอบอันไหนครับ?",
          goalTh: "ถามราคาพัดสีน้ำเงินอันนี้",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "老板，请问这把蓝色的扇子多少钱？", pinyin: "Lǎobǎn, qǐngwèn zhè bǎ lánsè de shànzi duōshao qián?", th: "เถ้าแก่ครับ พัดสีน้ำเงินอันนี้ราคาเท่าไหร่ครับ?", tip: "เรียกคนขายว่า 老板 (เหลาปั่น = เถ้าแก่) เป็นกันเองและคนจีนชอบมากครับ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "你好，我想看看这个，怎么卖呀？", pinyin: "Nǐ hǎo, wǒ xiǎng kànkan zhège, zěnme mài ya?", th: "สวัสดีครับ ขอดูอันนี้หน่อย ขายยังไงครับ?", tip: "怎么卖 (เจิ่นเมอไม่ = ขายยังไง) เป็นคำถามราคาสไตล์เจ้าของภาษาเลยครับ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "这个多少钱？", pinyin: "Zhège duōshao qián?", th: "อันนี้เท่าไหร่ครับ?", tip: "ประโยคเอาตัวรอดอันดับ 1 ใช้ได้ทั่วประเทศจีนครับ!", score: 85 }
          ]
        },
        {
          partnerText: "这把质量特别好，八十块钱，很划算的！",
          partnerPinyin: "Zhè bǎ zhìliàng tèbié hǎo, bāshí kuài qián, hěn huásuàn de!",
          partnerTh: "อันนี้คุณภาพดีมากเลยครับ 80 หยวน คุ้มสุดๆ!",
          goalTh: "บอกว่าแพงไปหน่อย ขอต่อราคาลงอีกนิด",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "有点贵呀，老板能不能便宜一点儿？", pinyin: "Yǒudiǎn guì ya, lǎobǎn néng bu néng piányi yìdiǎnr?", th: "แพงไปนิดนะครับ เถ้าแก่ลดให้หน่อยได้ไหมครับ?", tip: "能不能便宜一点儿 (เหนิงปู้เหนิง เผียนอี้ อี้เตี๋ยร์) คือคีย์เวิร์ดต่อราคาที่ต้องมีติดตัว!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "五十块钱可以吗？我真心想买。", pinyin: "Wǔshí kuài qián kěyǐ ma? Wǒ zhēnxīn xiǎng mǎi.", th: "50 หยวนได้ไหมครับ ผมตั้งใจซื้อจริงๆ นะ", tip: "พูดว่า 真心想买 (ตั้งใจซื้อจริง) มักทำให้เถ้าแก่ใจอ่อนยอมลดให้เลยครับ!", score: 98 },
            { style: "เอาตัวรอดง่ายๆ", text: "太贵了，便宜一点吧。", pinyin: "Tài guì le, piányi yìdiǎn ba.", th: "แพงเกินไป ลดหน่อยนะครับ", tip: "ตรงประเด็น เข้าใจทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "哎呀，五十块太低了！这样吧，六十块交个朋友，卖给你了！",
          partnerPinyin: "Āiyā, wǔshí kuài tài dī le! Zhèyàng ba, liùshí kuài jiāo gè péngyou, mài gěi nǐ le!",
          partnerTh: "โธ่ 50 หยวนต่ำไปครับ! เอาอย่างนี้ 60 หยวนถือว่าผูกมิตรกัน ขายให้เลยครับ!",
          goalTh: "ตกลงซื้อ 2 อันถ้าลดให้อีกนิด หรือรับราคา 60 หยวนอย่างยินดี",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "好成交！那我买两把，一百一可以吗？", pinyin: "Hǎo chéngjiāo! Nà wǒ mǎi liǎng bǎ, yìbǎi yī kěyǐ ma?", th: "ตกลงครับ! งั้นผมซื้อสองอัน 110 หยวนได้ไหมครับ?", tip: "成交 (เฉิงเจียว = ดีล!/ตกลง!) เท่และธรรมชาติเหมือนคนจีนเป๊ะ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "好吧，六十块就六十块，谢谢老板！", pinyin: "Hǎo ba, liùshí kuài jiù liùshí kuài, xièxie lǎobǎn!", th: "โอเคครับ 60 ก็ 60 ขอบคุณเถ้าแก่ครับ!", tip: "ซื้อขายแบบแฮปปี้ทั้งสองฝ่ายครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "好的，我要这个，谢谢。", pinyin: "Hǎo de, wǒ yào zhège, xièxie.", th: "ตกลงครับ ผมเอาอันนี้ ขอบคุณครับ", tip: "ชัดเจน สุภาพครับ!", score: 86 }
          ]
        },
        {
          partnerText: "哈哈，你真会砍价！帮您包好了，欢迎下次再来！",
          partnerPinyin: "Hāhā, nǐ zhēn huì kǎnjià! Bāng nín bāo hǎo le, huānyíng xiàcì zài lái!",
          partnerTh: "ฮ่าๆ คุณต่อราคาเก่งจริงๆ! ห่อให้เรียบร้อยแล้ว โอกาสหน้าเชิญใหม่นะครับ!",
          goalTh: "ขอบคุณและกล่าวลา",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "谢谢老板，祝您生意兴隆！", pinyin: "Xièxie lǎobǎn, zhù nín shēngyì xīnglóng!", th: "ขอบคุณครับเถ้าแก่ ขอให้ค้าขายร่ำรวยนะครับ!", tip: "祝您生意兴隆 (จู้หนิน เซิงอี้ ซิงหลง = ขอให้กิจการรุ่งเรือง) พูดคำนี้พ่อค้าจีนรักตายเลยครับ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "谢谢您，再见！", pinyin: "Xièxie nín, zàijiàn!", th: "ขอบคุณครับ ลาก่อนครับ!", tip: "สุภาพด้วยคำว่า 您 (หนิน) ครับ!", score: 94 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢，拜拜！", pinyin: "Xièxie, bàibài!", th: "ขอบคุณ บ๊ายบาย!", tip: "เป็นกันเอง ง่ายและใช้ได้จริงครับ!", score: 86 }
          ]
        }
      ]
    },

    // =========================================================================
    // ZH 3: Asking Directions to the Subway (HSK 2)
    // =========================================================================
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
      settingTh: "คุณกำลังเดินหาสถานีรถไฟใต้ดินที่ใกล้ที่สุดในปักกิ่ง ลองสอบถามคุณป้าใจดีข้างทาง",
      turns: [
        {
          partnerText: "你好呀小伙子，有什么需要帮忙的吗？",
          partnerPinyin: "Nǐ hǎo ya xiǎohuǒzi, yǒu shénme xūyào bāngmáng de ma?",
          partnerTh: "สวัสดีจ้ะ มีอะไรให้ป้าช่วยไหม?",
          goalTh: "ถามทางไปสถานีรถไฟใต้ดินอย่างสุภาพ",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "阿姨您好，请问最近的地铁站怎么走？", pinyin: "Āyí nín hǎo, qǐngwèn zuìjìn de dìtiězhàn zěnme zǒu?", th: "สวัสดีครับคุณป้า ขอถามหน่อยครับสถานีรถไฟใต้ดินที่ใกล้ที่สุดไปทางไหนครับ?", tip: "请问 + สถานที่ + 怎么走 (เจิ่นเมอโจ่ว = เดินไปยังไง) ประโยคทองสำหรับถามทางเลยครับ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "打扰一下，请问地铁站在哪里？", pinyin: "Dǎrǎo yíxià, qǐngwèn dìtiězhàn zài nǎlǐ?", th: "ขอรบกวนหน่อยครับ สถานีรถไฟใต้ดินอยู่ที่ไหนครับ?", tip: "打扰一下 (ต่าเหร่า อี๋เซี่ย = ขอรบกวนสักครู่) ขึ้นต้นแบบนี้สุภาพสุดๆ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "请问，地铁站怎么走？", pinyin: "Qǐngwèn, dìtiězhàn zěnme zǒu?", th: "ขอถามหน่อย สถานีรถไฟใต้ดินไปยังไงครับ?", tip: "สั้น ชัด ใช้งานได้จริงทันทีครับ!", score: 86 }
          ]
        },
        {
          partnerText: "不远！你一直往前走，到红绿灯那里往右拐就看见了。",
          partnerPinyin: "Bù yuǎn! Nǐ yìzhí wǎng qián zǒu, dào hónglǜdēng nàlǐ wǎng yòu guǎi jiù kànjiàn le.",
          partnerTh: "ไม่ไกลจ้ะ เดินตรงไปเรื่อยๆ ถึงไฟแดงแล้วเลี้ยวขวาก็เห็นเลย",
          goalTh: "ทวนทางเพื่อความชัวร์และถามว่าเดินกี่นาที",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "明白啦，红绿灯右拐！走路大概要几分钟呢？", pinyin: "Míngbai la, hónglǜdēng yòuguǎi! Zǒulù dàgài yào jǐ fēnzhōng ne?", th: "เข้าใจแล้วครับ ถึงไฟแดงเลี้ยวขวา! เดินประมาณกี่นาทีครับ?", tip: "大概 (ต้าไก้ = ประมาณ) + 几分钟 (กี่นาที) ช่วยกะเวลาเดินได้เป๊ะ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "请问走路远不远？需要五分钟吗？", pinyin: "Qǐngwèn zǒulù yuǎn bu yuǎn? Xūyào wǔ fēnzhōng ma?", th: "เดินไกลไหมครับ ต้องใช้เวลา 5 นาทีไหม?", tip: "ถามย้ำเวลาเป็นธรรมชาติมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "往前走，再往右拐，对吗？", pinyin: "Wǎng qián zǒu, zài wǎng yòu guǎi, duì ma?", th: "เดินตรงไป แล้วเลี้ยวขวา ใช่ไหมครับ?", tip: "ทวนทิศทางกันหลงได้ดีมากครับ!", score: 88 }
          ]
        },
        {
          partnerText: "对，走路大概五分钟就到了，入口旁边有一家便利店。",
          partnerPinyin: "Duì, zǒulù dàgài wǔ fēnzhōng jiù dào le, rùkǒu pángbiān yǒu yì jiā biànlìdiàn.",
          partnerTh: "ใช่จ้ะ เดินประมาณ 5 นาทีก็ถึงแล้ว ข้างทางเข้ามีร้านสะดวกซื้ออยู่ร้านหนึ่ง",
          goalTh: "ขอบคุณคุณป้าและบอกลาอย่างนอบน้อม",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太清楚了！非常感谢阿姨，您慢走！", pinyin: "Tài qīngchu le! Fēicháng gǎnxiè āyí, nín màn zǒu!", th: "ชัดเจนมากเลยครับ! ขอบคุณคุณป้ามากๆ นะครับ เดินทางปลอดภัยครับ!", tip: "您慢走 (หนิน มั่นโจ่ว = เดินดีๆ นะครับ) คำอวยพรผู้ใหญ่สไตล์จีนที่น่ารักมาก!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "谢谢您的帮助，再见！", pinyin: "Xièxie nín de bāngzhù, zàijiàn!", th: "ขอบคุณสำหรับความช่วยเหลือครับ ลาก่อนครับ!", tip: "สุภาพเรียบร้อยมากครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢阿姨，再见！", pinyin: "Xièxie āyí, zàijiàn!", th: "ขอบคุณครับป้า ลาก่อนครับ!", tip: "น่ารักและเป็นกันเองครับ!", score: 88 }
          ]
        }
      ]
    },

    // =========================================================================
    // ZH 4: Hotel Check-in in Shanghai (HSK 3)
    // =========================================================================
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
      settingTh: "คุณเพิ่งมาถึงโรงแรมในเซี่ยงไฮ้ ต้องการเช็คอินด้วยพาสปอร์ตและถามข้อมูลอาหารเช้ากับ Wi-Fi",
      turns: [
        {
          partnerText: "您好，欢迎入住云端酒店！请问您预订房间了吗？",
          partnerPinyin: "Nín hǎo, huānyíng rùzhù Yúnduān Jiǔdiàn! Qǐngwèn nín yùdìng fángjiān le ma?",
          partnerTh: "สวัสดีครับ ยินดีต้อนรับสู่โรงแรมหยุนตวน คุณจองห้องพักไว้หรือยังครับ?",
          goalTh: "แจ้งว่าจองห้องไว้แล้วและต้องการเช็คอิน",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "您好，我在网上预订了房间，现在办理入住。", pinyin: "Nín hǎo, wǒ zài wǎngshàng yùdìng le fángjiān, xiànzài bànlǐ rùzhù.", th: "สวัสดีครับ ผมจองห้องผ่านเว็บไว้แล้ว ตอนนี้ขอทำเรื่องเช็คอินครับ", tip: "办理入住 (ปั้นหลี่ รู่จู้) = เช็คอินโรงแรม เป็นศัพท์สำคัญระดับ HSK 3–4!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "你好，我订了一间房，这是我的护照。", pinyin: "Nǐ hǎo, wǒ dìng le yì jiān fáng, zhè shì wǒ de hùzhào.", th: "สวัสดีครับ ผมจองห้องไว้ 1 ห้อง นี่พาสปอร์ตของผมครับ", tip: "ยื่น 护照 (ฮู่เจ้า = พาสปอร์ต) พร้อมแจ้งการจอง จบไวและเป็นธรรมชาติครับ!", score: 96 },
            { style: "เอาตัวรอดง่ายๆ", text: "你好，我要入住，有预订。", pinyin: "Nǐ hǎo, wǒ yào rùzhù, yǒu yùdìng.", th: "สวัสดีครับ ขอเช็คอิน มีการจองไว้ครับ", tip: "สั้น ชัดเจน เข้าใจ 100% ครับ!", score: 86 }
          ]
        },
        {
          partnerText: "查到了，您订的是大床房。请问对房间有什么要求吗？",
          partnerPinyin: "Chádào le, nín dìng de shì dàchuángfáng. Qǐngwèn duì fángjiān yǒu shénme yāoqiú ma?",
          partnerTh: "พบข้อมูลแล้วครับ จองเป็นห้องเตียงใหญ่ ไม่ทราบว่ามีความต้องการพิเศษเรื่องห้องไหมครับ?",
          goalTh: "ขอห้องปลอดบุหรี่ที่เงียบสงบ",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "如果方便的话，请帮我安排一间安静的无烟房。", pinyin: "Rúguǒ fāngbiàn de huà, qǐng bāng wǒ ānpái yì jiān ānjìng de wúyānfáng.", th: "ถ้าสะดวก ช่วยจัดห้องปลอดบุหรี่ที่เงียบๆ ให้ผมสักห้องนะครับ", tip: "安排 (อันไผ = จัดเตรียม) + 无烟房 (อู๋เยียนฝาง = ห้องปลอดบุหรี่) มืออาชีพสุดๆ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "我想住楼层高一点的房间，谢谢。", pinyin: "Wǒ xiǎng zhù lóucéng gāo yìdiǎn de fángjiān, xièxie.", th: "ผมอยากพักห้องชั้นสูงหน่อยครับ ขอบคุณครับ", tip: "楼层高一点 = ชั้นสูงขึ้นหน่อย ใช้ได้จริงทุกโรงแรมในจีนครับ!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "要安静的无烟房，谢谢。", pinyin: "Yào ānjìng de wúyānfáng, xièxie.", th: "ขอห้องเงียบและปลอดบุหรี่ครับ ขอบคุณ", tip: "ครบประเด็นหลักชัดเจนครับ!", score: 86 }
          ]
        },
        {
          partnerText: "没问题，给您安排了十楼的无烟房，房卡和无线网密码都在信封里。",
          partnerPinyin: "Méi wèntí, gěi nín ānpái le shílóu de wúyānfáng, fángkǎ hé wúxiànwǎng mìmǎ dōu zài xìnfēng lǐ.",
          partnerTh: "ไม่มีปัญหาครับ จัดห้องปลอดบุหรี่ชั้น 10 ให้แล้ว คีย์การ์ดกับรหัส Wi-Fi อยู่ในซองครับ",
          goalTh: "ถามเวลาอาหารเช้าและเวลาเช็คเอาต์",
          options: [
            { style: "พูดแบบคนจีนแท้", text: "太好了！请问早餐几点开始，退房是几点？", pinyin: "Tài hǎo le! Qǐngwèn zǎocān jǐ diǎn kāishǐ, tuìfáng shì jǐ diǎn?", th: "เยี่ยมเลยครับ! ขอถามหน่อยครับอาหารเช้าเริ่มกี่โมง และเช็คเอาต์กี่โมงครับ?", tip: "退房 (ทุ่ยฝาง) = เช็คเอาต์! คู่กับ 入住 (เช็คอิน) จำง่ายมากครับ!", score: 100 },
            { style: "สุภาพนุ่มนวล", text: "谢谢您！请问电梯在哪个方向？", pinyin: "Xièxie nín! Qǐngwèn diàntī zài nǎge fāngxiàng?", th: "ขอบคุณครับ! ลิฟต์อยู่ทางทิศไหนครับ?", tip: "电梯 (เตี้ยนที = ลิฟต์) ถามทางขึ้นห้องได้ทันที!", score: 95 },
            { style: "เอาตัวรอดง่ายๆ", text: "谢谢，早餐几点？", pinyin: "Xièxie, zǎocān jǐ diǎn?", th: "ขอบคุณ อาหารเช้ากี่โมงครับ?", tip: "สั้นและสื่อสารได้ชัดเจนครับ!", score: 86 }
          ]
        }
      ]
    }
  ];
})();
