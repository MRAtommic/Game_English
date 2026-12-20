(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});
  if (!Array.isArray(DATA.ROLEPLAY_SCENARIOS)) return;

  // v144 Phase 4.1: 4 True Beginner (A0-A1) Roleplay Scenarios (6 turns each, short clear sentences)
  var BEGINNER_RP = [
    {
      id: "rp-en-a1-intro",
      lang: "en",
      level: "A0–A1 • เริ่มต้นจากศูนย์",
      accent: "#0F766E",
      titleEn: "First-Time Greeting & Self-Intro",
      titleTh: "ทักทายและแนะนำตัวครั้งแรก",
      partnerName: "Emma",
      partnerRole: "เพื่อนใหม่ (New Friend)",
      partnerVoice: "female",
      useTts: true,
      settingTh: "คุณเพิ่งเจอเพื่อนใหม่ชาวต่างชาติในคลาสเรียนหรือคาเฟ่ ฝึกทักทาย แนะนำชื่อ และประเทศที่มาแบบง่ายที่สุด",
      turns: [
        { partnerText: "Hi! I am Emma. What is your name?", partnerTh: "สวัสดีค่ะ ฉันชื่อเอ็มม่า คุณชื่ออะไรคะ?", goalTh: "ทักทายและบอกชื่อของคุณ", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Hi Emma! My name is Nop. Nice to meet you.", th: "สวัสดีเอ็มม่า ผมชื่อนพ ยินดีที่ได้รู้จักครับ", tip: "เพิ่ม 'Nice to meet you' ปิดท้ายจะดูเป็นมิตรมาก!", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Hello! I am Nop.", th: "สวัสดีครับ ผมชื่อนพครับ", tip: "สั้น ชัดเจน เข้าใจง่ายสำหรับมือใหม่ครับ", score: 90 },
          { style: "เอาตัวรอดสั้นสุด", text: "Hi, I'm Nop.", th: "หวัดดี ผมนพ", tip: "พูดได้สั้นๆ ในบรรยากาศสบายๆ ครับ", score: 80 }
        ]},
        { partnerText: "Nice to meet you too! Where are you from?", partnerTh: "ยินดีที่ได้รู้จักเช่นกันค่ะ คุณมาจากที่ไหนคะ?", goalTh: "บอกประเทศที่มาและถามกลับ", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "I am from Thailand. Where are you from?", th: "ผมมาจากประเทศไทยครับ แล้วคุณมาจากที่ไหนครับ?", tip: "ถามกลับช่วยให้บทสนทนาไหลลื่นไม่เงียบครับ!", score: 100 },
          { style: "กันเองสั้นง่าย", text: "I'm from Bangkok, Thailand.", th: "ผมมาจากกรุงเทพฯ ประเทศไทยครับ", tip: "บอกชื่อเมืองเพิ่มทำให้คุยต่อได้ง่าย", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "From Thailand.", th: "มาจากไทยครับ", tip: "เข้าใจได้ทันที แต่อย่าลืมฝึกเติม 'I am' บ่อยๆ นะ", score: 78 }
        ]},
        { partnerText: "Oh, I love Thailand! How are you today?", partnerTh: "โอ้ ฉันชอบประเทศไทยมาก! วันนี้คุณเป็นยังไงบ้างคะ?", goalTh: "ตอบว่าสบายดีและขอบคุณ", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "I'm doing great, thank you! How about you?", th: "สบายดีมากครับ ขอบคุณ แล้วคุณล่ะครับ?", tip: "How about you? คือวิธีถามกลับแบบเจ้าของภาษา", score: 100 },
          { style: "กันเองสั้นง่าย", text: "I'm good, thanks!", th: "ดีเลยครับ ขอบคุณครับ!", tip: "สั้น กระชับ ใช้ได้ทุกวัน", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Fine, thank you.", th: "สบายดีครับ ขอบคุณ", tip: "คลาสสิกและสุภาพครับ", score: 82 }
        ]},
        { partnerText: "I'm great too! What do you do for work?", partnerTh: "ฉันก็สบายดีค่ะ คุณทำงานอะไรคะ?", goalTh: "บอกงานหรือบอกว่ากำลังเรียนอยู่", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "I work in an office. What about you?", th: "ผมทำงานออฟฟิศครับ แล้วคุณล่ะครับ?", tip: "ประโยคสั้นๆ ใช้ได้กับงานหลากหลาย", score: 100 },
          { style: "กันเองสั้นง่าย", text: "I am a student right now.", th: "ตอนนี้ผมยังเรียนอยู่ครับ", tip: "ใช้ right now เพื่อเน้นว่าปัจจุบัน", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Office worker.", th: "พนักงานออฟฟิศครับ", tip: "เข้าใจได้ทันทีครับ", score: 76 }
        ]},
        { partnerText: "Cool! Do you like coffee?", partnerTh: "เจ๋งเลย! คุณชอบดื่มกาแฟไหมคะ?", goalTh: "ตอบว่าชอบหรือไม่ชอบ", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Yes, I really like iced coffee!", th: "ชอบครับ ผมชอบกาแฟเย็นมาก!", tip: "ใช้ 'really like' แทน 'very like' นะครับ", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Yes, I do!", th: "ชอบครับ!", tip: "ตอบสั้นให้ตรงคำถาม Do you ด้วย Yes, I do!", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "No, I prefer tea.", th: "ไม่ครับ ผมชอบชามากกว่า", tip: "สุภาพและบอกสิ่งที่ชอบแทน", score: 88 }
        ]},
        { partnerText: "It was so nice talking to you! See you soon.", partnerTh: "ดีใจมากที่ได้คุยกับคุณค่ะ แล้วเจอกันเร็วๆ นี้นะ!", goalTh: "กล่าวลาอย่างเป็นมิตร", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Nice talking to you too! Have a great day.", th: "ดีใจที่ได้คุยเช่นกันครับ ขอให้เป็นวันที่ดีนะครับ", tip: "ปิดบทสนทนาได้อบอุ่นมากครับ!", score: 100 },
          { style: "กันเองสั้นง่าย", text: "See you soon! Bye!", th: "แล้วเจอกันครับ บ๊ายบาย!", tip: "สั้นๆ เป็นกันเอง", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Thank you, bye!", th: "ขอบคุณครับ ลาก่อน", tip: "ง่ายและสุภาพครับ", score: 82 }
        ]}
      ]
    },
    {
      id: "rp-en-a1-7eleven",
      lang: "en",
      level: "A1 • ชีวิตประจำวัน",
      accent: "#0284C7",
      titleEn: "Buying Snacks at a Store",
      titleTh: "ซื้อของจ่ายเงินที่ร้านสะดวกซื้อ",
      partnerName: "Sam",
      partnerRole: "พนักงานแคชเชียร์ (Cashier)",
      partnerVoice: "male",
      useTts: true,
      settingTh: "คุณถือขวดน้ำกับขนมปังมาจ่ายเงินที่เคาน์เตอร์ร้านสะดวกซื้อ",
      turns: [
        { partnerText: "Hello! Is that everything for you today?", partnerTh: "สวัสดีครับ ทั้งหมดมีเท่านี้ใช่ไหมครับ?", goalTh: "ตอบว่าใช่ทั้งหมดแค่นี้ครับ", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Yes, that's everything. Thank you!", th: "ใช่ครับ ทั้งหมดเท่านี้ครับ ขอบคุณครับ", tip: "That's everything ใช้ได้ทุกเคาน์เตอร์ทั่วโลก", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Yes, just these two things.", th: "ใช่ครับ แค่สองอย่างนี้ครับ", tip: "ชัดเจนและสุภาพ", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Yes, thank you.", th: "ใช่ครับ ขอบคุณ", tip: "ง่ายสุดและเข้าใจทันที", score: 82 }
        ]},
        { partnerText: "Do you want me to heat up the bread?", partnerTh: "ต้องการให้ช่วยอุ่นขนมปังไหมครับ?", goalTh: "ตอบว่าช่วยอุ่นให้หน่อย", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Yes, please. That would be great!", th: "รบกวนอุ่นให้ด้วยนะครับ ขอบคุณมากครับ", tip: "สุภาพและเป็นธรรมชาติมาก", score: 100 },
          { style: "กันเองสั้นง่าย", text: "No, thank you. It's okay.", th: "ไม่เป็นไรครับ ไม่ต้องอุ่นครับ", tip: "ปฏิเสธอย่างสุภาพ", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Yes, please.", th: "ครับ กรุณาอุ่นให้ด้วย", tip: "สั้นและสุภาพเสมอ", score: 86 }
        ]},
        { partnerText: "Would you like a bag?", partnerTh: "รับถุงใส่ของไหมครับ?", goalTh: "ตอบว่าไม่รับถุง", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "No, thanks. I brought my own bag.", th: "ไม่รับครับ ผมเอาถุงผ้ามาเองครับ", tip: "ประโยคที่คนยุคใหม่ใช้บ่อยมาก!", score: 100 },
          { style: "กันเองสั้นง่าย", text: "No bag, thank you.", th: "ไม่รับถุงครับ ขอบคุณ", tip: "พูดสั้น ชัดเจน", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "One small bag, please.", th: "ขอถุงเล็กหนึ่งใบครับ", tip: "ใช้กรณีต้องการถุง", score: 88 }
        ]},
        { partnerText: "Okay! Your total is sixty baht.", partnerTh: "โอเคครับ ราคารวมทั้งหมด 60 บาทครับ", goalTh: "ถามว่าสแกนจ่ายได้ไหม", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Can I pay by QR code, please?", th: "ผมสแกนจ่าย QR code ได้ไหมครับ?", tip: "pay by + วิธีจ่าย (card/QR) · เงินสดใช้ pay in cash", score: 100 },
          { style: "กันเองสั้นง่าย", text: "I will pay in cash. Here is one hundred.", th: "ผมจ่ายเงินสดครับ นี่แบงก์ร้อยครับ", tip: "จำไว้ใช้กับเงินสดบ่อยๆ", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Can I scan?", th: "สแกนได้ไหมครับ?", tip: "เข้าใจได้ทันทีในไทยครับ", score: 80 }
        ]},
        { partnerText: "Yes, sure! Please scan right here.", partnerTh: "ได้เลยครับ สแกนตรงนี้เลยครับ", goalTh: "บอกว่าจ่ายเรียบร้อยแล้ว", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "All done! Could I get a receipt, please?", th: "เรียบร้อยแล้วครับ ขอใบเสร็จด้วยได้ไหมครับ?", tip: "All done! = เสร็จแล้ว", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Done! Thank you.", th: "เสร็จแล้วครับ ขอบคุณครับ", tip: "กระชับมากครับ", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Okay, finished.", th: "โอเค เสร็จแล้ว", tip: "เข้าใจได้ครับ", score: 78 }
        ]},
        { partnerText: "Here is your receipt. Have a nice day!", partnerTh: "นี่ใบเสร็จครับ ขอให้เป็นวันที่ดีนะครับ!", goalTh: "ขอบคุณและลา", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you so much! You too!", th: "ขอบคุณมากครับ เช่นกันนะครับ!", tip: "ตอบกลับคำอวยพรสั้นๆ ด้วย 'You too!' เสมอ", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Thanks! Have a good one.", th: "ขอบใจนะ โชคดีครับ", tip: "Have a good one = ขอให้เป็นวันที่ดี (กันเอง)", score: 94 },
          { style: "เอาตัวรอดสั้นสุด", text: "Thank you!", th: "ขอบคุณครับ!", tip: "ใช้ได้ทุกสถานการณ์", score: 82 }
        ]}
      ]
    },
    {
      id: "rp-en-a1-directions",
      lang: "en",
      level: "A1 • ท่องเที่ยว & เดินทาง",
      accent: "#D97706",
      titleEn: "Asking Simple Directions",
      titleTh: "ถามทางง่ายๆ และขึ้นรถไฟฟ้า",
      partnerName: "Leo",
      partnerRole: "คนท้องถิ่น (Local)",
      partnerVoice: "male",
      useTts: true,
      settingTh: "คุณกำลังเดินหาสถานีรถไฟฟ้า BTS และร้านกาแฟแถวนี้",
      turns: [
        { partnerText: "Oh hi! Do you need any help?", partnerTh: "อ้าว สวัสดีครับ มีอะไรให้ช่วยไหมครับ?", goalTh: "ถามทางไปสถานีรถไฟฟ้า", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Excuse me, where is the nearest BTS station?", th: "ขอโทษครับ สถานี BTS ที่ใกล้ที่สุดอยู่ไหนครับ?", tip: "nearest = ใกล้ที่สุด", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Hi! How can I get to the train station?", th: "หวัดดีครับ ไปสถานีรถไฟยังไงครับ?", tip: "How can I get to... เป็นประโยคถามทางยอดฮิต", score: 94 },
          { style: "เอาตัวรอดสั้นสุด", text: "Where is BTS, please?", th: "BTS อยู่ไหนครับ?", tip: "สั้นและตรงประเด็น", score: 82 }
        ]},
        { partnerText: "It's very close! Go straight and turn left at the bank.", partnerTh: "ใกล้มากครับ เดินตรงไปแล้วเลี้ยวซ้ายตรงธนาคารนะ", goalTh: "ขอให้ช่วยพูดช้าลงหน่อย", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Sorry, could you say that a bit slower, please?", th: "ขอโทษครับ ช่วยพูดช้าลงอีกนิดได้ไหมครับ?", tip: "ประโยคช่วยชีวิตมือใหม่อันดับ 1!", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Go straight, then turn left. Right?", th: "เดินตรงไป แล้วเลี้ยวซ้าย ใช่ไหมครับ?", tip: "ทวนซ้ำเพื่อเช็กความเข้าใจ", score: 94 },
          { style: "เอาตัวรอดสั้นสุด", text: "One more time, please?", th: "ขออีกครั้งได้ไหมครับ?", tip: "สั้น จำง่าย ใช้ได้จริง", score: 84 }
        ]},
        { partnerText: "Sure! Walk straight for two minutes, then turn left.", partnerTh: "ได้เลยครับ เดินตรงไป 2 นาที แล้วเลี้ยวซ้ายครับ", goalTh: "ถามว่าไกลไหม", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Got it! Is it far from here?", th: "เข้าใจแล้วครับ ไกลจากตรงนี้ไหมครับ?", tip: "Got it! = เข้าใจแล้ว/รับทราบ", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Can I walk there easily?", th: "เดินไปได้สบายเลยไหมครับ?", tip: "ใช้ถามเมื่ออยากรู้ว่าเดินไหวไหม", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Far or near?", th: "ไกลหรือใกล้ครับ?", tip: "สั้นเข้าใจได้", score: 76 }
        ]},
        { partnerText: "No, it's only a five-minute walk!", partnerTh: "ไม่ไกลครับ เดินแค่ 5 นาทีเอง!", goalTh: "ถามหาห้องน้ำแถวนั้นด้วย", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Great! Also, is there a restroom nearby?", th: "เยี่ยมเลยครับ แล้วแถวนี้มีห้องน้ำใกล้ๆ ไหมครับ?", tip: "ใช้ restroom หรือ toilet ก็ได้", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Where is the nearest convenience store?", th: "ร้านสะดวกซื้อใกล้สุดอยู่ตรงไหนครับ?", tip: "ประโยคที่ใช้บ่อยมาก", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Thank you, got it!", th: "ขอบคุณครับ เข้าใจแล้ว", tip: "สุภาพเรียบง่าย", score: 82 }
        ]},
        { partnerText: "Yes, there is one inside the mall next to the station.", partnerTh: "มีครับ อยู่ข้างในห้างติดกับสถานีเลย", goalTh: "ยืนยันว่าเห็นป้ายแล้ว", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Oh, I see the sign now! That's super clear.", th: "อ๋อ เห็นป้ายแล้วครับ ชัดเจนมากเลยครับ", tip: "I see = อ๋อ เห็น/เข้าใจแล้ว", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Awesome, I understand now!", th: "ยอดเลย ตอนนี้เข้าใจแล้วครับ!", tip: "เป็นกันเองและสดใส", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Okay, I see!", th: "โอเค เห็นแล้วครับ", tip: "สั้นและตรงความหมาย", score: 84 }
        ]},
        { partnerText: "You're welcome! Enjoy your trip.", partnerTh: "ยินดีครับ เที่ยวให้สนุกนะครับ", goalTh: "ขอบคุณอีกครั้งก่อนเดินไป", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Thank you so much for your help!", th: "ขอบคุณมากจริงๆ สำหรับความช่วยเหลือครับ!", tip: "คำขอบคุณที่อบอุ่นที่สุด", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Thanks a lot! Have a nice day.", th: "ขอบคุณมากๆ ครับ ขอให้เป็นวันที่ดีนะ", tip: "ธรรมชาติมากครับ", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Thanks, bye!", th: "ขอบใจ บ๊ายบาย", tip: "สั้นกระชับ", score: 80 }
        ]}
      ]
    },
    {
      id: "rp-en-a1-weekend",
      lang: "en",
      level: "A1 • ชีวิตประจำวัน & เพื่อน",
      accent: "#7C3AED",
      titleEn: "Making Weekend Plans",
      titleTh: "ชวนเพื่อนกินข้าวและนัดเวลา",
      partnerName: "Chloe",
      partnerRole: "เพื่อนสนิท (Friend)",
      partnerVoice: "female",
      useTts: true,
      settingTh: "คุณทักเพื่อนชวนออกไปกินข้าวหรือดูหนังวันเสาร์นี้",
      turns: [
        { partnerText: "Hey! Are you free this Saturday?", partnerTh: "เฮ้! วันเสาร์นี้คุณว่างไหม?", goalTh: "ตอบว่าว่างและถามว่ามีแผนอะไร", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Yes, I am free! What's your plan?", th: "ว่างครับ! คุณมีแผนอะไรเหรอ?", tip: "What's your plan? เปิดทางให้เพื่อนเสนอไอเดีย", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Yes, I am! Why?", th: "ว่างสิ! มีอะไรเหรอ?", tip: "สั้นๆ แบบเพื่อนคุยกัน", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Yes, free.", th: "ว่างครับ", tip: "ควรเติม I am ให้ครบประโยคนะ", score: 78 }
        ]},
        { partnerText: "Let's have dinner together at a Thai restaurant!", partnerTh: "ไปกินข้าวเย็นที่ร้านอาหารไทยด้วยกันเถอะ!", goalTh: "ตอบตกลงอย่างกระตือรือร้น", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "That sounds great! I'd love to.", th: "ฟังดูดีมากเลย! ไปด้วยแน่นอนครับ", tip: "That sounds great! ใช้ได้ทุกการชวน", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Sure! I love Thai food.", th: "ได้เลย! ผมชอบอาหารไทยมาก", tip: "สดใสและเป็นธรรมชาติ", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Okay, let's go!", th: "โอเค ไปกัน!", tip: "สั้นง่ายเข้าใจทันที", score: 84 }
        ]},
        { partnerText: "What time should we meet?", partnerTh: "เรานัดเจอกันกี่โมงดี?", goalTh: "เสนอเวลา 18:30 น.", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "How about six thirty in the evening?", th: "ตอนหกโมงครึ่งตอนเย็นดีไหมครับ?", tip: "How about + เวลา = เสนอเวลาแบบเจ้าของภาษา", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Let's meet at seven o'clock.", th: "เจอกันหนึ่งทุ่มตรงนะ", tip: "Let's meet at + เวลา", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "Six thirty is okay.", th: "หกโมงครึ่งโอเค", tip: "เข้าใจได้ทันทีครับ", score: 82 }
        ]},
        { partnerText: "Six thirty works for me! Where should we meet?", partnerTh: "หกโมงครึ่งฉันสะดวกเลย! เจอกันตรงไหนดี?", goalTh: "นัดเจอกันหน้าทางออกรถไฟฟ้า", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Let's meet at the BTS station exit.", th: "เจอกันที่ทางออกสถานี BTS นะครับ", tip: "ชัดเจน หาเจอง่าย", score: 100 },
          { style: "กันเองสั้นง่าย", text: "In front of the restaurant is easy.", th: "หน้าร้านอาหารเลยก็ง่ายดีนะ", tip: "in front of = ข้างหน้า", score: 92 },
          { style: "เอาตัวรอดสั้นสุด", text: "At the mall.", th: "ที่ห้างครับ", tip: "สั้นกระชับ", score: 80 }
        ]},
        { partnerText: "Perfect! Do you want to invite Tom too?", partnerTh: "เยี่ยมเลย! อยากชวนทอมมาด้วยไหม?", goalTh: "ตอบว่าชวนได้เลย ยิ่งเยอะยิ่งสนุก", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Of course! The more, the merrier.", th: "แน่นอนเลย! ยิ่งคนเยอะยิ่งสนุก", tip: "สำนวนฝรั่งน่ารักๆ แปลว่ายิ่งมากยิ่งสนุก", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Yes, please text him!", th: "ได้เลย ชวนเขาทางแชตเลยนะ!", tip: "text = ส่งข้อความแชต", score: 94 },
          { style: "เอาตัวรอดสั้นสุด", text: "Yes, good idea!", th: "ได้ ไอเดียดีเลย", tip: "ใช้ง่ายมาก", score: 84 }
        ]},
        { partnerText: "Awesome! I will text you the pin later. See you!", partnerTh: "เยี่ยมมาก! เดี๋ยวฉันส่งโลเคชันให้ทีหลังนะ แล้วเจอกัน!", goalTh: "ตอบรับและบอกลา", options: [
          { style: "สุภาพแบบเจ้าของภาษา", text: "Sounds good! See you on Saturday.", th: "โอเคเลยครับ แล้วเจอกันวันเสาร์นะ!", tip: "จำไว้: หน้าวันใช้ on Saturday", score: 100 },
          { style: "กันเองสั้นง่าย", text: "Can't wait! See you then.", th: "รอเลย! แล้วเจอกันตอนนั้นนะ", tip: "Can't wait = อดใจรอไม่ไหวแล้ว", score: 94 },
          { style: "เอาตัวรอดสั้นสุด", text: "Okay, see you!", th: "โอเค แล้วเจอกัน", tip: "สั้นชัดเจน", score: 84 }
        ]}
      ]
    }
  ];

  DATA.ROLEPLAY_SCENARIOS = BEGINNER_RP.concat(DATA.ROLEPLAY_SCENARIOS);
})();
