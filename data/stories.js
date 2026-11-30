(function () {
  window.LINGO_DATA = window.LINGO_DATA || {};

  // Story Mode: จำลองสถานการณ์ภาษาอังกฤษในชีวิตจริง
  // Each story has: id, title, titleTh, subtitle, setting, difficulty, xpReward, bgColor, bgDark,
  //   scenes: [ { id, storyText, storyTh, npcName, npcLine, npcLineTh, task, choices } ]
  //   After all scenes: a quiz [ { q, options, answer } ]

  window.LINGO_DATA.stories = [

    // ==================== ตอนที่ 1 ====================
    {
      id: "story-airport",
      order: 1,
      title: "Lost at the Airport",
      titleTh: "ช่วยชาวต่างชาติที่สนามบิน",
      subtitle: "นักท่องเที่ยวชาวอเมริกันหลงทางที่สนามบินสุวรรณภูมิ ช่วยเขาหน่อยได้ไหม?",
      setting: "สนามบินสุวรรณภูมิ",
      difficulty: "beginner",
      xpReward: 25,
      bgColor: "#1E88E5",
      bgDark: "#1565C0",
      scenes: [
        {
          id: "s1-airport-1",
          storyText: "You are walking through Suvarnabhumi Airport. A foreign tourist looks confused and approaches you.",
          storyTh: "คุณกำลังเดินอยู่ที่สนามบินสุวรรณภูมิ นักท่องเที่ยวต่างชาติดูงงๆ แล้วเดินเข้ามาหาคุณ",
          npcName: "Mike (American tourist)",
          npcLine: "Excuse me! I'm lost. Where is the taxi stand?",
          npcLineTh: "ขอโทษนะ! ผมหลงทาง ป้ายแท็กซี่อยู่ที่ไหนครับ?",
          task: "เลือกประโยคตอบที่ถูกต้องและสุภาพที่สุด",
          choices: [
            { text: "It's on Level 1, Exit 4. Follow the signs for 'Public Taxi'.", isCorrect: true, feedbackTh: "ถูกต้องมาก! ตอบชัดเจนและเป็นประโยชน์" },
            { text: "I don't know. Go away.", isCorrect: false, feedbackTh: "ไม่สุภาพเลย ลองใหม่!" },
            { text: "Taxi... taxi... yes taxi good.", isCorrect: false, feedbackTh: "ไม่ครบถ้วน ลองตอบให้ชัดเจนกว่านี้ครับ" }
          ],
          vocab: [
            { word: "Excuse me", meaningTh: "ขอโทษ / ขอโทษรบกวน", phoneticTh: "เอ็กซ์-คิวส์ มี" },
            { word: "Lost", meaningTh: "หลงทาง", phoneticTh: "ลอสท์" },
            { word: "Taxi stand", meaningTh: "ป้ายรอแท็กซี่", phoneticTh: "แท็ก-ซี่ สแตนด์" },
            { word: "Exit", meaningTh: "ทางออก", phoneticTh: "เอ็ก-ซิท" }
          ]
        },
        {
          id: "s1-airport-2",
          storyText: "Mike is relieved and smiles. He has another question.",
          storyTh: "ไมค์โล่งใจและยิ้ม แต่เขายังมีคำถามอีก",
          npcName: "Mike",
          npcLine: "Thank you! How much does a taxi to Sukhumvit cost?",
          npcLineTh: "ขอบคุณมากครับ! ค่าแท็กซี่ไปสุขุมวิทเท่าไรครับ?",
          task: "เลือกประโยคที่ให้ข้อมูลได้ดีที่สุด",
          choices: [
            { text: "About 300–400 baht, plus the expressway toll.", isCorrect: true, feedbackTh: "ให้ข้อมูลครบ บอกทั้งราคาและค่าทางด่วน" },
            { text: "Very expensive! No taxi, take BTS!", isCorrect: false, feedbackTh: "ไม่ตอบคำถามตรงๆ ครับ" },
            { text: "I don't know the price.", isCorrect: false, feedbackTh: "ไม่เป็นประโยชน์กับเขาเลย" }
          ],
          vocab: [
            { word: "Cost", meaningTh: "ราคา / ค่าใช้จ่าย", phoneticTh: "คอสท์" },
            { word: "About", meaningTh: "ประมาณ", phoneticTh: "อะ-เบาท์" },
            { word: "Expressway toll", meaningTh: "ค่าทางด่วน", phoneticTh: "เอ็กซ์-เพรส-เวย์ โทล" },
            { word: "Plus", meaningTh: "บวกเพิ่ม / นอกจากนั้น", phoneticTh: "พลัส" }
          ]
        },
        {
          id: "s1-airport-3",
          storyText: "Mike is about to leave but drops his passport! You need to tell him.",
          storyTh: "ไมค์กำลังจะเดินไป แต่เขาทำหนังสือเดินทางหล่น! คุณต้องบอกเขา",
          npcName: "คุณ (ตัวเลือก)",
          npcLine: "(Mike is walking away with his passport on the floor)",
          npcLineTh: "(ไมค์กำลังเดินไป โดยที่หนังสือเดินทางอยู่บนพื้น)",
          task: "คุณจะพูดอะไรเพื่อหยุดเขา?",
          choices: [
            { text: "Hey! You dropped your passport!", isCorrect: true, feedbackTh: "ถูกต้องและเร่งด่วน ได้ผลชัวร์!" },
            { text: "Goodbye! Have a nice trip!", isCorrect: false, feedbackTh: "ลืมบอกเรื่องพาสปอร์ต! เขาจะเดือดร้อนมาก" },
            { text: "Sir, your thing on the floor...", isCorrect: false, feedbackTh: "ไม่ชัดเจนพอ เขาอาจไม่เข้าใจ" }
          ],
          vocab: [
            { word: "Drop", meaningTh: "ทำหล่น", phoneticTh: "ดรอพ" },
            { word: "Passport", meaningTh: "หนังสือเดินทาง", phoneticTh: "พาส-พอร์ต" },
            { word: "Hey", meaningTh: "เฮ้ / เฮ้ย (เรียกความสนใจ)", phoneticTh: "เฮย์" },
            { word: "Floor", meaningTh: "พื้น", phoneticTh: "ฟลอร์" }
          ]
        }
      ],
      quiz: [
        { q: "คำว่า 'Excuse me' ใช้ในสถานการณ์ใด?", options: ["สั่งอาหาร", "ขอโทษหรือขอความสนใจ", "ร้องเพลง", "นอนหลับ"], answer: 1 },
        { q: "ถ้าเพื่อนทำของหล่น เราพูดว่า?", options: ["You lost it!", "You dropped it!", "You broke it!", "You left it!"], answer: 1 },
        { q: "คำว่า 'About' ในประโยค 'About 300 baht' แปลว่า?", options: ["เกือบ 300 บาท", "ประมาณ 300 บาท", "เกิน 300 บาท", "ต่ำกว่า 300 บาท"], answer: 1 },
        { q: "คำว่า 'Toll' หมายความว่า?", options: ["ค่าทางด่วน", "ระฆัง", "รถบัส", "สถานีรถไฟ"], answer: 0 }
      ]
    },

    // ==================== ตอนที่ 2 ====================
    {
      id: "story-restaurant",
      order: 2,
      title: "Dinner at a Thai Restaurant",
      titleTh: "ช่วยลูกค้าต่างชาติสั่งอาหาร",
      subtitle: "คุณทำงานเป็นพนักงานเสิร์ฟ ลูกค้าชาวอังกฤษมาสั่งอาหารและต้องการความช่วยเหลือ",
      setting: "ร้านอาหารไทยในกรุงเทพ",
      difficulty: "beginner",
      xpReward: 25,
      bgColor: "#E53935",
      bgDark: "#B71C1C",
      scenes: [
        {
          id: "s2-rest-1",
          storyText: "A British couple sits at your table. You approach to take their order.",
          storyTh: "คู่รักชาวอังกฤษนั่งที่โต๊ะของคุณ คุณเดินเข้าไปรับออร์เดอร์",
          npcName: "Emma (British tourist)",
          npcLine: "Hello! We'd like to try something local. What do you recommend?",
          npcLineTh: "สวัสดีค่ะ! อยากลองกินอาหารพื้นเมืองค่ะ มีอะไรแนะนำบ้าง?",
          task: "แนะนำอาหารไทยได้อย่างไรในภาษาอังกฤษ?",
          choices: [
            { text: "I recommend Pad Thai and Tom Yum soup. They're very popular!", isCorrect: true, feedbackTh: "แนะนำได้ดีมาก ระบุชื่อเมนูชัดเจน" },
            { text: "Everything is good. No problem.", isCorrect: false, feedbackTh: "ไม่เฉพาะเจาะจงพอ ลูกค้าไม่รู้จะเลือกอะไร" },
            { text: "I don't know. Ask the cook.", isCorrect: false, feedbackTh: "ไม่เป็นมืออาชีพและไม่เป็นประโยชน์" }
          ],
          vocab: [
            { word: "Recommend", meaningTh: "แนะนำ", phoneticTh: "เรค-คอม-เมนด์" },
            { word: "Local", meaningTh: "ท้องถิ่น / พื้นเมือง", phoneticTh: "โล-คัล" },
            { word: "Popular", meaningTh: "เป็นที่นิยม", phoneticTh: "พอพ-พิว-ล่า" },
            { word: "Menu", meaningTh: "เมนูอาหาร", phoneticTh: "เมน-นิว" }
          ]
        },
        {
          id: "s2-rest-2",
          storyText: "Emma looks at the menu nervously and has an allergy concern.",
          storyTh: "เอ็มม่าดูเมนูด้วยความกังวล เธอมีปัญหาเรื่องอาหารแพ้",
          npcName: "Emma",
          npcLine: "I'm allergic to peanuts. Does Pad Thai have peanuts in it?",
          npcLineTh: "ฉันแพ้ถั่วลิสงค่ะ ผัดไทยมีถั่วลิสงไหม?",
          task: "ตอบและช่วยเหลือลูกค้าที่แพ้อาหาร",
          choices: [
            { text: "Yes, it usually comes with peanuts, but we can leave them out for you.", isCorrect: true, feedbackTh: "ตอบซื่อสัตย์และแก้ปัญหาให้ได้ด้วย" },
            { text: "No peanuts! All safe!", isCorrect: false, feedbackTh: "ไม่จริง ผัดไทยมีถั่วลิสงโดยปกติ ระวังเรื่องแพ้อาหาร" },
            { text: "Peanuts? No understand.", isCorrect: false, feedbackTh: "ต้องพยายามสื่อสาร อย่าแกล้งทำเป็นไม่เข้าใจ" }
          ],
          vocab: [
            { word: "Allergic", meaningTh: "แพ้ (อาหาร/สิ่งของ)", phoneticTh: "อะ-เลอร์-จิค" },
            { word: "Peanuts", meaningTh: "ถั่วลิสง", phoneticTh: "พี-นัทส์" },
            { word: "Usually", meaningTh: "โดยปกติ", phoneticTh: "ยู-ชวล-ลี่" },
            { word: "Leave out", meaningTh: "ไม่ใส่ / เอาออก", phoneticTh: "ลีฟ เอาท์" }
          ]
        },
        {
          id: "s2-rest-3",
          storyText: "After a great meal, Emma wants to pay. She asks about payment.",
          storyTh: "หลังอาหารอร่อยแล้ว เอ็มม่าอยากจ่ายเงิน เธอถามเรื่องการชำระเงิน",
          npcName: "Emma",
          npcLine: "Can I pay by credit card, or is it cash only?",
          npcLineTh: "จ่ายด้วยบัตรเครดิตได้ไหมคะ หรือต้องเป็นเงินสดเท่านั้น?",
          task: "ตอบเรื่องวิธีชำระเงินของร้าน",
          choices: [
            { text: "We accept both credit cards and cash. No minimum charge.", isCorrect: true, feedbackTh: "ให้ข้อมูลครบสมบูรณ์มาก" },
            { text: "Cash only. No card.", isCorrect: false, feedbackTh: "ถ้าร้านรับบัตรด้วย การบอกแค่นี้ไม่ถูกต้อง" },
            { text: "Pay at counter, not here.", isCorrect: false, feedbackTh: "ไม่ตอบคำถามตรง และทำให้ลูกค้าสับสน" }
          ],
          vocab: [
            { word: "Credit card", meaningTh: "บัตรเครดิต", phoneticTh: "เครด-ดิท การ์ด" },
            { word: "Cash", meaningTh: "เงินสด", phoneticTh: "แคช" },
            { word: "Accept", meaningTh: "รับ / ยอมรับ", phoneticTh: "แอ็ก-เซ็พท์" },
            { word: "Minimum", meaningTh: "ขั้นต่ำ", phoneticTh: "มิน-นิ-มัม" }
          ]
        }
      ],
      quiz: [
        { q: "คำว่า 'Recommend' แปลว่า?", options: ["สั่งซื้อ", "แนะนำ", "ปฏิเสธ", "ถาม"], answer: 1 },
        { q: "เมื่อลูกค้าแพ้ถั่วลิสง เราบอกว่า 'We can leave them out' หมายความว่า?", options: ["เราสามารถใส่เพิ่มให้", "เราสามารถไม่ใส่ให้", "เราไม่มีถั่วลิสง", "ถั่วลิสงอยู่ที่นั่น"], answer: 1 },
        { q: "'Allergic to peanuts' หมายความว่า?", options: ["ชอบถั่วลิสงมาก", "แพ้ถั่วลิสง", "ต้องการถั่วลิสงเพิ่ม", "ถั่วลิสงหมด"], answer: 1 },
        { q: "คำว่า 'Cash only' หมายความว่า?", options: ["รับทุกวิธีจ่าย", "เงินสดเท่านั้น", "รับบัตรเท่านั้น", "จ่ายทีหลัง"], answer: 1 }
      ]
    },

    // ==================== ตอนที่ 3 ====================
    {
      id: "story-hospital",
      order: 3,
      title: "Emergency at the Hospital",
      titleTh: "ช่วยผู้ป่วยต่างชาติที่โรงพยาบาล",
      subtitle: "นักท่องเที่ยวเจ็บป่วยกะทันหัน คุณต้องช่วยเขาสื่อสารกับเจ้าหน้าที่โรงพยาบาล",
      setting: "โรงพยาบาลรัฐบาล กรุงเทพ",
      difficulty: "intermediate",
      xpReward: 35,
      bgColor: "#00897B",
      bgDark: "#00695C",
      scenes: [
        {
          id: "s3-hosp-1",
          storyText: "A tourist named David suddenly feels very sick outside the hospital. He approaches the reception desk and you happen to be nearby.",
          storyTh: "นักท่องเที่ยวชื่อเดวิดรู้สึกไม่สบายกะทันหันนอกโรงพยาบาล เขาเดินมาที่เคาน์เตอร์ต้อนรับ และคุณอยู่ใกล้ๆ",
          npcName: "David",
          npcLine: "Help! I have a terrible stomachache and I think I have a fever. I don't speak Thai!",
          npcLineTh: "ช่วยด้วย! ผมปวดท้องมากและคิดว่ามีไข้ ผมพูดภาษาไทยไม่ได้!",
          task: "คุณจะช่วยแปลให้เจ้าหน้าที่โรงพยาบาลอย่างไร?",
          choices: [
            { text: "He has a stomachache and a fever. He needs to see a doctor urgently.", isCorrect: true, feedbackTh: "สรุปอาการได้ครบถ้วนและเร่งด่วน" },
            { text: "He is sick. Very sick. Need help now!", isCorrect: false, feedbackTh: "ไม่ละเอียดพอ ระบุอาการให้ชัดเจนกว่านี้" },
            { text: "He wants to rest. Can he sit here?", isCorrect: false, feedbackTh: "ผิดมาก! เขาต้องการหมอ ไม่ใช่แค่นั่งพัก" }
          ],
          vocab: [
            { word: "Stomachache", meaningTh: "ปวดท้อง", phoneticTh: "สตัม-มัค-เอค" },
            { word: "Fever", meaningTh: "ไข้", phoneticTh: "ฟี-เวอะ" },
            { word: "Urgently", meaningTh: "อย่างเร่งด่วน", phoneticTh: "เออร์-เจนท์-ลี่" },
            { word: "Symptom", meaningTh: "อาการ", phoneticTh: "ซิมพ์-ทัม" }
          ]
        },
        {
          id: "s3-hosp-2",
          storyText: "The nurse asks David some questions about his health history. You need to translate.",
          storyTh: "พยาบาลถามเดวิดเกี่ยวกับประวัติสุขภาพ คุณต้องช่วยแปล",
          npcName: "Nurse",
          npcLine: "คุณแพ้ยาอะไรไหมครับ? มีโรคประจำตัวไหม?",
          npcLineTh: "คุณแพ้ยาอะไรไหมครับ? มีโรคประจำตัวไหม?",
          task: "แปลคำถามพยาบาลเป็นภาษาอังกฤษให้เดวิด",
          choices: [
            { text: "Are you allergic to any medicine? Do you have any chronic conditions?", isCorrect: true, feedbackTh: "แปลถูกต้องสมบูรณ์ สองคำถามครบ" },
            { text: "Do you have medicine? Are you a doctor?", isCorrect: false, feedbackTh: "แปลผิดความหมายไปมาก" },
            { text: "What medicine do you want?", isCorrect: false, feedbackTh: "ไม่ถูกต้อง นั่นไม่ใช่สิ่งที่พยาบาลถาม" }
          ],
          vocab: [
            { word: "Allergic to medicine", meaningTh: "แพ้ยา", phoneticTh: "อะ-เลอร์-จิค ทู เมด-ดิ-ซิน" },
            { word: "Chronic condition", meaningTh: "โรคประจำตัว", phoneticTh: "โครน-นิค คอน-ดิ-ชัน" },
            { word: "Medical history", meaningTh: "ประวัติสุขภาพ", phoneticTh: "เมด-ดิ-คัล ฮิส-โต-รี่" },
            { word: "Prescription", meaningTh: "ใบสั่งยา", phoneticTh: "พรี-สคริพ-ชัน" }
          ]
        },
        {
          id: "s3-hosp-3",
          storyText: "David is getting better. He wants to know the cost and thanks you for helping.",
          storyTh: "เดวิดดีขึ้นแล้ว เขาอยากรู้ค่าใช้จ่ายและขอบคุณคุณที่ช่วย",
          npcName: "David",
          npcLine: "Thank you so much for helping! You saved me. How do I pay for the treatment?",
          npcLineTh: "ขอบคุณมากที่ช่วย! คุณช่วยผมได้มาก จะจ่ายค่ารักษาพยาบาลได้อย่างไรครับ?",
          task: "แนะนำวิธีจ่ายค่ารักษาพยาบาล",
          choices: [
            { text: "You can pay at the cashier on the first floor. Keep your receipt for insurance.", isCorrect: true, feedbackTh: "ให้ข้อมูลครบ บอกสถานที่จ่ายและแนะนำเก็บใบเสร็จด้วย" },
            { text: "Pay the nurse directly.", isCorrect: false, feedbackTh: "ไม่ถูกต้อง โรงพยาบาลมักมีแคชเชียร์โดยเฉพาะ" },
            { text: "Don't worry about the money!", isCorrect: false, feedbackTh: "ไม่ตอบคำถามและอาจก่อปัญหาทีหลัง" }
          ],
          vocab: [
            { word: "Cashier", meaningTh: "แคชเชียร์ / จุดชำระเงิน", phoneticTh: "แคช-เชีย" },
            { word: "Receipt", meaningTh: "ใบเสร็จ", phoneticTh: "รี-ซีท" },
            { word: "Insurance", meaningTh: "ประกันภัย", phoneticTh: "อิน-ชัวะ-เรินส์" },
            { word: "Treatment", meaningTh: "การรักษา", phoneticTh: "ทรีท-เมนท์" }
          ]
        }
      ],
      quiz: [
        { q: "คำว่า 'Stomachache' แปลว่า?", options: ["ปวดหัว", "ปวดท้อง", "ปวดขา", "ปวดหลัง"], answer: 1 },
        { q: "คำว่า 'Chronic condition' หมายความว่า?", options: ["โรคติดต่อ", "โรคประจำตัว", "อาการเฉียบพลัน", "โรคหายได้เร็ว"], answer: 1 },
        { q: "คำว่า 'Receipt' แปลว่า?", options: ["ใบสั่งยา", "ใบเสร็จ", "นามบัตร", "ตั๋ว"], answer: 1 },
        { q: "เมื่อเพื่อนช่วยชีวิตเรา เราพูดว่า?", options: ["You saved me!", "You found me!", "You saw me!", "You left me!"], answer: 0 }
      ]
    },

    // ==================== ตอนที่ 4 ====================
    {
      id: "story-hotel",
      order: 4,
      title: "Hotel Check-in Mix-up",
      titleTh: "ช่วยแก้ปัญหาที่เช็คอินโรงแรม",
      subtitle: "นักท่องเที่ยวมีปัญหาการจองห้องโรงแรม คุณช่วยเป็นล่ามระหว่างเขากับพนักงาน",
      setting: "โรงแรม 4 ดาว กรุงเทพ",
      difficulty: "intermediate",
      xpReward: 35,
      bgColor: "#7B1FA2",
      bgDark: "#4A148C",
      scenes: [
        {
          id: "s4-hotel-1",
          storyText: "A Japanese tourist named Yuki arrives at the hotel front desk. She looks upset.",
          storyTh: "นักท่องเที่ยวชาวญี่ปุ่นชื่อยูกิมาถึงเคาน์เตอร์โรงแรม เธอดูไม่พอใจ",
          npcName: "Yuki",
          npcLine: "I booked a double room for 3 nights, but they're saying my reservation isn't in the system!",
          npcLineTh: "ฉันจองห้องดับเบิ้ลสำหรับ 3 คืนแล้ว แต่พวกเขาบอกว่าไม่มีการจองในระบบ!",
          task: "คุณจะช่วยพูดกับพนักงานโรงแรมอย่างไร?",
          choices: [
            { text: "She has a reservation for a double room, 3 nights. Could you check under the name Yuki?", isCorrect: true, feedbackTh: "สุภาพ ให้ข้อมูลครบ และระบุชื่อที่จะค้นหา" },
            { text: "She says you lost her booking! Fix it now!", isCorrect: false, feedbackTh: "ก้าวร้าวเกินไป อาจทำให้สถานการณ์แย่ลง" },
            { text: "She needs a room. Any room is fine.", isCorrect: false, feedbackTh: "ไม่ตรงกับที่ลูกค้าต้องการ เธอจองห้องไว้แล้ว" }
          ],
          vocab: [
            { word: "Reservation", meaningTh: "การจอง", phoneticTh: "เรส-เซอร์-เว-ชัน" },
            { word: "System", meaningTh: "ระบบ", phoneticTh: "ซิส-เทิม" },
            { word: "Double room", meaningTh: "ห้องดับเบิ้ล (เตียงคู่)", phoneticTh: "ดับ-เบิ้ล รูม" },
            { word: "Check-in", meaningTh: "เช็คอิน / ลงทะเบียนเข้าพัก", phoneticTh: "เช็ค อิน" }
          ]
        },
        {
          id: "s4-hotel-2",
          storyText: "The staff found the booking but in a different name. Yuki is confused.",
          storyTh: "พนักงานพบการจองแต่ภายใต้ชื่ออื่น ยูกิงงงวย",
          npcName: "Hotel staff",
          npcLine: "We found a booking under 'Y. Tanaka' for 2 nights, not 3. Is this you?",
          npcLineTh: "เราพบการจองภายใต้ชื่อ 'Y. Tanaka' สำหรับ 2 คืน ไม่ใช่ 3 คืน ใช่ท่านไหม?",
          task: "แปลข้อมูลให้ยูกิเข้าใจ",
          choices: [
            { text: "They found a booking for Y. Tanaka for 2 nights, not 3. Is that your name?", isCorrect: true, feedbackTh: "แปลถูกต้องครบถ้วน และถามยืนยันตัวตนด้วย" },
            { text: "They have your room! Go get it!", isCorrect: false, feedbackTh: "ไม่ครบถ้วน ไม่ได้บอกเรื่องจำนวนคืนและชื่อ" },
            { text: "They say your name is wrong.", isCorrect: false, feedbackTh: "ไม่ถูกต้องทั้งหมด พนักงานไม่ได้บอกว่าชื่อผิด" }
          ],
          vocab: [
            { word: "Under the name", meaningTh: "ภายใต้ชื่อ", phoneticTh: "อัน-เดอะ เนม" },
            { word: "Confirm", meaningTh: "ยืนยัน", phoneticTh: "คอน-เฟิร์ม" },
            { word: "Extend", meaningTh: "ต่อ (จำนวนคืน)", phoneticTh: "เอ็กซ์-เทนด์" },
            { word: "Available", meaningTh: "ว่าง / มีอยู่", phoneticTh: "อะ-เวย์-ล่า-เบิล" }
          ]
        },
        {
          id: "s4-hotel-3",
          storyText: "It was indeed Yuki's booking but only for 2 nights. She needs 3. You help negotiate.",
          storyTh: "เป็นการจองของยูกิจริง แต่แค่ 2 คืน เธอต้องการ 3 คืน คุณช่วยเจรจา",
          npcName: "Yuki",
          npcLine: "I need 3 nights. Can they add one more night to my booking?",
          npcLineTh: "ฉันต้องการ 3 คืนค่ะ พวกเขาสามารถเพิ่มอีกหนึ่งคืนให้การจองได้ไหม?",
          task: "ขอให้พนักงานเพิ่มจำนวนคืนอย่างสุภาพ",
          choices: [
            { text: "Could you please extend her stay by one more night? She'd like 3 nights total.", isCorrect: true, feedbackTh: "สุภาพและชัดเจน ระบุสิ่งที่ต้องการครบ" },
            { text: "She wants one more night. Add it.", isCorrect: false, feedbackTh: "ไม่สุภาพพอ และไม่มีคำขอร้อง" },
            { text: "Can you give her a free night?", isCorrect: false, feedbackTh: "ไม่ตรงกับที่เธอขอ เธอยินดีจ่าย ไม่ได้ขอฟรี" }
          ],
          vocab: [
            { word: "Extend the stay", meaningTh: "ต่อการเข้าพัก", phoneticTh: "เอ็กซ์-เทนด์ เดอะ สเตย์" },
            { word: "Total", meaningTh: "ทั้งหมด / รวม", phoneticTh: "โท-ทัล" },
            { word: "Rate", meaningTh: "อัตรา / ราคา", phoneticTh: "เรท" },
            { word: "Front desk", meaningTh: "เคาน์เตอร์ต้อนรับ", phoneticTh: "ฟรอนท์ เดสค์" }
          ]
        }
      ],
      quiz: [
        { q: "คำว่า 'Reservation' หมายความว่า?", options: ["การเช็คเอาท์", "การจอง", "การร้องเรียน", "การอัพเกรดห้อง"], answer: 1 },
        { q: "เมื่อต้องการต่อการเข้าพักโรงแรมอีก 1 คืน เราพูดว่า?", options: ["Extend my stay by one night", "Add more beds please", "Give me a new room", "Cancel my booking"], answer: 0 },
        { q: "'Available' แปลว่า?", options: ["เต็มแล้ว", "ว่าง / มีให้", "ราคาแพง", "จองไว้แล้ว"], answer: 1 },
        { q: "คำว่า 'Under the name' ใช้ในสถานการณ์ใด?", options: ["ค้นหาในใต้โต๊ะ", "ค้นหาชื่อในระบบจอง", "ชื่อใต้หมวก", "ชื่อที่ไม่มีใครรู้จัก"], answer: 1 }
      ]
    },

    // ==================== ตอนที่ 5 ====================
    {
      id: "story-job-interview",
      order: 5,
      title: "Your First English Job Interview",
      titleTh: "สัมภาษณ์งานกับบริษัทต่างชาติ",
      subtitle: "คุณได้รับโอกาสสัมภาษณ์งานกับบริษัทอเมริกัน ในตำแหน่ง Marketing Assistant",
      setting: "สำนักงานบริษัทต่างชาติ กรุงเทพ",
      difficulty: "advanced",
      xpReward: 50,
      bgColor: "#F57C00",
      bgDark: "#E65100",
      scenes: [
        {
          id: "s5-job-1",
          storyText: "You enter the interview room. The HR manager, Sarah, starts the interview.",
          storyTh: "คุณเดินเข้าห้องสัมภาษณ์ HR ชื่อซาราห์เริ่มสัมภาษณ์",
          npcName: "Sarah (HR Manager)",
          npcLine: "Tell me a little about yourself and why you're interested in this position.",
          npcLineTh: "เล่าให้ฟังหน่อยได้ไหมว่าคุณเป็นใคร และทำไมถึงสนใจตำแหน่งนี้?",
          task: "เลือกคำตอบที่ดีที่สุดสำหรับคำถามแนะนำตัว",
          choices: [
            { text: "I'm a marketing graduate with 2 years of experience in digital campaigns. I admire your company's innovative approach and believe I can contribute to your team.", isCorrect: true, feedbackTh: "ครบถ้วน ระบุประสบการณ์ เหตุผล และสิ่งที่จะมอบให้บริษัท" },
            { text: "I need a job and your company pays well.", isCorrect: false, feedbackTh: "ไม่ควรพูดแบบนี้ในสัมภาษณ์ ดูเห็นแก่ตัว" },
            { text: "I am good at marketing. I want to work here.", isCorrect: false, feedbackTh: "ไม่มีรายละเอียดพอ ทำไมถึงเหมาะกับตำแหน่งนี้?" }
          ],
          vocab: [
            { word: "Position", meaningTh: "ตำแหน่งงาน", phoneticTh: "โพ-ซิ-ชัน" },
            { word: "Experience", meaningTh: "ประสบการณ์", phoneticTh: "เอ็กซ์-เพีย-ริ-เอินส์" },
            { word: "Contribute", meaningTh: "มีส่วนร่วม / ให้คุณค่า", phoneticTh: "คอน-ทริ-บิวท์" },
            { word: "Innovative", meaningTh: "สร้างสรรค์ / ก้าวหน้า", phoneticTh: "อิน-โน-เว-ทิฟ" }
          ]
        },
        {
          id: "s5-job-2",
          storyText: "Sarah asks a classic interview question.",
          storyTh: "ซาราห์ถามคำถามสัมภาษณ์คลาสสิก",
          npcName: "Sarah",
          npcLine: "What would you say is your greatest weakness?",
          npcLineTh: "คิดว่าจุดอ่อนที่ใหญ่ที่สุดของคุณคืออะไร?",
          task: "ตอบคำถามจุดอ่อนอย่างชาญฉลาด",
          choices: [
            { text: "I tend to be a perfectionist, which sometimes slows me down, but I've been working on setting better time limits for myself.", isCorrect: true, feedbackTh: "ตอบได้ดีมาก: ระบุจุดอ่อนจริง แต่บอกว่ากำลังแก้ไข" },
            { text: "I don't have any weaknesses.", isCorrect: false, feedbackTh: "ไม่น่าเชื่อถือ ทุกคนมีจุดอ่อน" },
            { text: "I am lazy sometimes and I hate deadlines.", isCorrect: false, feedbackTh: "ห้ามพูดแบบนี้ในสัมภาษณ์งาน!" }
          ],
          vocab: [
            { word: "Weakness", meaningTh: "จุดอ่อน", phoneticTh: "วีค-เนส" },
            { word: "Perfectionist", meaningTh: "คนที่ต้องการความสมบูรณ์แบบ", phoneticTh: "เพอร์-เฟค-ชัน-นิสท์" },
            { word: "Improving", meaningTh: "กำลังพัฒนา", phoneticTh: "อิม-พรูฟ-วิ่ง" },
            { word: "Strength", meaningTh: "จุดแข็ง", phoneticTh: "สเทรงธ์" }
          ]
        },
        {
          id: "s5-job-3",
          storyText: "The interview goes well. Sarah asks if you have any questions.",
          storyTh: "สัมภาษณ์ไปได้ดี ซาราห์ถามว่าคุณมีคำถามไหม",
          npcName: "Sarah",
          npcLine: "That's great! Do you have any questions for us?",
          npcLineTh: "เยี่ยมมาก! คุณมีคำถามอะไรสำหรับเราบ้างไหม?",
          task: "เลือกคำถามที่เหมาะสมที่สุดสำหรับสถานการณ์นี้",
          choices: [
            { text: "Could you tell me more about the team culture and opportunities for professional growth?", isCorrect: true, feedbackTh: "คำถามที่ดีมาก แสดงให้เห็นว่าสนใจงานจริงๆ" },
            { text: "What is the salary? And how many vacation days do I get?", isCorrect: false, feedbackTh: "ถามได้ แต่ไม่ควรถามในรอบแรก อาจดูเห็นแก่ตัว" },
            { text: "No questions. Everything is clear.", isCorrect: false, feedbackTh: "ควรถามคำถามเสมอ แสดงว่าคุณสนใจงานนี้จริงๆ" }
          ],
          vocab: [
            { word: "Team culture", meaningTh: "วัฒนธรรมทีม / บรรยากาศการทำงาน", phoneticTh: "ทีม คัล-เชอะ" },
            { word: "Professional growth", meaningTh: "ความก้าวหน้าในสายงาน", phoneticTh: "โปร-เฟส-ชัน-นัล โกรธ" },
            { word: "Opportunity", meaningTh: "โอกาส", phoneticTh: "อ็อบ-พอร์-ทิว-นิ-ตี้" },
            { word: "Benefit", meaningTh: "สวัสดิการ / ผลประโยชน์", phoneticTh: "เบน-นิ-ฟิท" }
          ]
        }
      ],
      quiz: [
        { q: "ในการสัมภาษณ์งาน คำว่า 'Position' หมายความว่า?", options: ["ท่าทาง", "ตำแหน่งงาน", "สถานที่", "เวลา"], answer: 1 },
        { q: "คำว่า 'Weakness' ในการสัมภาษณ์งานหมายถึง?", options: ["จุดแข็ง", "จุดอ่อน", "ประสบการณ์", "เงินเดือน"], answer: 1 },
        { q: "เมื่อถูกถามว่า 'Do you have any questions?' ควรทำอะไร?", options: ["พูดว่า No ทุกครั้ง", "ถามคำถามที่แสดงความสนใจในงาน", "ถามเรื่องเงินเดือนทันที", "ออกจากห้องไป"], answer: 1 },
        { q: "คำว่า 'Contribute' แปลว่า?", options: ["ลาออก", "มีส่วนร่วม / สนับสนุน", "สัมภาษณ์", "จ้างงาน"], answer: 1 }
      ]
    },

    // ==================== ตอนที่ 6 ====================
    {
      id: "story-market",
      order: 6,
      title: "Night Market Adventure",
      titleTh: "ตลาดนัดคืนกับนักท่องเที่ยว",
      subtitle: "คุณพาเพื่อนใหม่ชาวฝรั่งเศสไปเที่ยวตลาดนัดกลางคืน และช่วยแนะนำทุกอย่าง",
      setting: "ตลาดนัดกลางคืน จังหวัดเชียงใหม่",
      difficulty: "beginner",
      xpReward: 20,
      bgColor: "#558B2F",
      bgDark: "#33691E",
      scenes: [
        {
          id: "s6-mkt-1",
          storyText: "You are at a night market with your new French friend, Pierre. He's amazed by everything.",
          storyTh: "คุณอยู่ที่ตลาดนัดกับเพื่อนใหม่ชาวฝรั่งเศสชื่อปีแยร์ เขาตื่นตาตื่นใจกับทุกอย่าง",
          npcName: "Pierre",
          npcLine: "Wow, everything looks amazing! What is that? The one on the skewer?",
          npcLineTh: "โอ้โห ทุกอย่างดูน่าทึ่งมาก! นั่นคืออะไร? อันที่เสียบไม้น่ะ?",
          task: "แนะนำอาหารไทยให้ปีแยร์",
          choices: [
            { text: "That's grilled pork skewer. It's very popular here. Want to try one?", isCorrect: true, feedbackTh: "อธิบายได้ชัดเจนและเชิญชวนให้ลอง" },
            { text: "It's meat. Thai food. Eat it.", isCorrect: false, feedbackTh: "สั้นเกินไป ไม่เป็นมิตรกับเพื่อนใหม่" },
            { text: "I don't know what it is.", isCorrect: false, feedbackTh: "ไม่เป็นประโยชน์ คุณรู้จักอาหารนี้ดีอยู่แล้ว" }
          ],
          vocab: [
            { word: "Skewer", meaningTh: "ไม้เสียบ", phoneticTh: "สคิว-เวอะ" },
            { word: "Grilled", meaningTh: "ย่าง", phoneticTh: "กริลด์" },
            { word: "Popular", meaningTh: "เป็นที่นิยม", phoneticTh: "พอพ-พิว-ล่า" },
            { word: "Try", meaningTh: "ลอง", phoneticTh: "ไทร" }
          ]
        },
        {
          id: "s6-mkt-2",
          storyText: "Pierre wants to buy a souvenir but doesn't know how to bargain in English.",
          storyTh: "ปีแยร์อยากซื้อของที่ระลึก แต่ไม่รู้ว่าจะต่อรองราคาเป็นภาษาอังกฤษอย่างไร",
          npcName: "Pierre",
          npcLine: "I love this bag! It says 500 baht. Can I try to negotiate?",
          npcLineTh: "ฉันชอบกระเป๋าใบนี้! ราคา 500 บาท ฉันลองต่อราคาได้ไหม?",
          task: "แนะนำวิธีต่อราคาในภาษาอังกฤษ",
          choices: [
            { text: "Sure! You can say: 'That's a bit expensive. Could you give me a better price?'", isCorrect: true, feedbackTh: "สุภาพและมีประสิทธิภาพในการต่อราคา" },
            { text: "Just say: 'TOO EXPENSIVE!' very loud.", isCorrect: false, feedbackTh: "ไม่สุภาพ และอาจทำให้แม่ค้าขุ่นเคือง" },
            { text: "Don't bargain. It's rude.", isCorrect: false, feedbackTh: "ในตลาดนัดไทย การต่อราคาเป็นเรื่องปกติ" }
          ],
          vocab: [
            { word: "Negotiate", meaningTh: "เจรจา / ต่อราคา", phoneticTh: "นิ-โก-ชิ-เอท" },
            { word: "Expensive", meaningTh: "แพง", phoneticTh: "เอ็กซ์-เพ็น-ซีฟ" },
            { word: "Better price", meaningTh: "ราคาที่ดีกว่า", phoneticTh: "เบ็ท-เทอะ ไพรส์" },
            { word: "Discount", meaningTh: "ส่วนลด", phoneticTh: "ดิส-เคาน์ท์" }
          ]
        },
        {
          id: "s6-mkt-3",
          storyText: "At the end of the night, Pierre thanks you warmly.",
          storyTh: "ตอนท้ายคืน ปีแยร์ขอบคุณคุณอย่างอบอุ่น",
          npcName: "Pierre",
          npcLine: "This was the best night of my trip! You're such a great guide. Can we do it again tomorrow?",
          npcLineTh: "นี่เป็นคืนที่ดีที่สุดของทริปฉันเลย! คุณเป็นไกด์ที่ยอดเยี่ยมมาก พรุ่งนี้ไปอีกได้ไหม?",
          task: "ตอบรับคำขอบคุณอย่างเป็นธรรมชาติ",
          choices: [
            { text: "Thank you! I had a great time too. Tomorrow we can visit the Sunday Walking Street!", isCorrect: true, feedbackTh: "ตอบรับอย่างอบอุ่นและแนะนำสถานที่ต่อด้วย" },
            { text: "You're welcome. It was nothing.", isCorrect: false, feedbackTh: "ค่อนข้างเย็นชาไป สามารถอบอุ่นกว่านี้ได้" },
            { text: "I'm tired. Good night.", isCorrect: false, feedbackTh: "ไม่เป็นมิตร และทำให้บรรยากาศเย็นลง" }
          ],
          vocab: [
            { word: "Great time", meaningTh: "เวลาที่สนุก / ช่วงเวลาดีๆ", phoneticTh: "เกรท ไทม์" },
            { word: "Guide", meaningTh: "ไกด์ / ผู้นำทาง", phoneticTh: "ไกด์" },
            { word: "Walking Street", meaningTh: "ถนนคนเดิน", phoneticTh: "วอค-กิ้ง สทรีท" },
            { word: "Tomorrow", meaningTh: "พรุ่งนี้", phoneticTh: "ทู-มอร์-โร" }
          ]
        }
      ],
      quiz: [
        { q: "คำว่า 'Skewer' หมายความว่า?", options: ["กระทะ", "ไม้เสียบ", "ถุงใส่อาหาร", "ตะเกียบ"], answer: 1 },
        { q: "เมื่อต้องการต่อราคา เราพูดว่า?", options: ["That's perfect!", "Could you give me a better price?", "I'll take 10 of these!", "No thank you."], answer: 1 },
        { q: "คำว่า 'Negotiate' แปลว่า?", options: ["ปฏิเสธ", "เจรจา / ต่อราคา", "สั่งอาหาร", "จ่ายเงิน"], answer: 1 },
        { q: "ประโยค 'I had a great time' แปลว่า?", options: ["ฉันมีเวลาน้อยมาก", "ฉันสนุกมาก / ฉันมีช่วงเวลาที่ดีมาก", "ฉันมีนาฬิกาดี", "ฉันมาถึงตรงเวลา"], answer: 1 }
      ]
    }
  ];

  window.LINGO_DATA.getStorySceneSvg = function (storyId, sceneIdx) {
    var uid = "sc_" + (storyId || "default").replace(/[^a-z0-9]/gi, "") + "_" + (sceneIdx || 0);
    var clouds =
      '<g class="story-anim-cloud" opacity="0.85">' +
      '<path d="M55 48 Q65 34 84 37 Q96 24 114 35 Q128 36 128 48 Z" fill="#FFFFFF"/>' +
      '<path d="M360 36 Q370 22 388 26 Q400 14 416 25 Q430 27 428 36 Z" fill="#FFFFFF" opacity="0.8"/>' +
      "</g>";

    if (storyId === "story-airport") {
      return (
        '<svg class="story-bg-svg" viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        "<defs>" +
        '<linearGradient id="' + uid + '_sky" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#60A5FA"/>' +
        '<stop offset="65%" stop-color="#BAE6FD"/>' +
        '<stop offset="100%" stop-color="#E0F2FE"/>' +
        "</linearGradient>" +
        "</defs>" +
        '<rect width="640" height="220" fill="url(#' + uid + '_sky)"/>' +
        clouds +
        '<g class="story-anim-plane">' +
        '<path d="M-40 62 L-8 62 L6 48 L14 48 L6 62 L24 62 L30 56 L35 56 L31 64 L35 70 L30 70 L24 65 L6 65 L14 78 L6 78 L-8 65 L-40 65 Z" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="1.2"/>' +
        "</g>" +
        '<path d="M0 150 L640 150 L640 220 L0 220 Z" fill="#E2E8F0"/>' +
        '<path d="M0 150 L640 150 L640 162 L0 162 Z" fill="#94A3B8"/>' +
        '<g stroke="#64748B" stroke-width="2" opacity="0.35">' +
        '<line x1="90" y1="0" x2="90" y2="150"/><line x1="210" y1="0" x2="210" y2="150"/>' +
        '<line x1="330" y1="0" x2="330" y2="150"/><line x1="450" y1="0" x2="450" y2="150"/><line x1="570" y1="0" x2="570" y2="150"/>' +
        "</g>" +
        '<rect x="245" y="18" width="150" height="32" rx="6" fill="#0F172A"/>' +
        '<text x="320" y="38" text-anchor="middle" fill="#38BDF8" font-size="12" font-weight="700" font-family="sans-serif">GATE A4 • TAXI ↗</text>' +
        '<g transform="translate(475 118)">' +
        '<rect x="0" y="14" width="66" height="20" rx="5" fill="#FACC15" stroke="#CA8A04" stroke-width="1.5"/>' +
        '<path d="M12 14 L20 3 L46 3 L54 14 Z" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.5"/>' +
        '<rect x="25" y="-2" width="16" height="5" rx="2" fill="#EF4444"/>' +
        '<circle cx="15" cy="34" r="6" fill="#1E293B"/><circle cx="51" cy="34" r="6" fill="#1E293B"/>' +
        "</g>" +
        "</svg>"
      );
    }

    if (storyId === "story-restaurant") {
      return (
        '<svg class="story-bg-svg" viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        "<defs>" +
        '<linearGradient id="' + uid + '_wall" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#451A03"/>' +
        '<stop offset="100%" stop-color="#78350F"/>' +
        "</linearGradient>" +
        "</defs>" +
        '<rect width="640" height="220" fill="url(#' + uid + '_wall)"/>' +
        '<rect x="220" y="28" width="200" height="106" rx="10" fill="#1E1B4B" stroke="#D97706" stroke-width="4"/>' +
        '<circle cx="265" cy="52" r="2" fill="#FEF08A" class="story-anim-twinkle"/>' +
        '<circle cx="355" cy="46" r="1.8" fill="#FEF08A" class="story-anim-twinkle"/>' +
        '<circle cx="388" cy="64" r="2.2" fill="#FEF08A" class="story-anim-twinkle"/>' +
        '<rect x="240" y="88" width="28" height="46" fill="#312E81"/>' +
        '<rect x="278" y="74" width="36" height="60" fill="#3730A3"/>' +
        '<rect x="325" y="82" width="32" height="52" fill="#312E81"/>' +
        '<rect x="366" y="92" width="34" height="42" fill="#3730A3"/>' +
        '<g class="story-anim-sway" style="transform-origin: 120px 0px;">' +
        '<line x1="120" y1="0" x2="120" y2="34" stroke="#FDE68A" stroke-width="2"/>' +
        '<ellipse cx="120" cy="48" rx="18" ry="15" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>' +
        '<ellipse cx="120" cy="48" rx="9" ry="15" fill="#FDE68A" opacity="0.5"/>' +
        "</g>" +
        '<g class="story-anim-sway" style="transform-origin: 520px 0px; animation-delay: -1.4s;">' +
        '<line x1="520" y1="0" x2="520" y2="34" stroke="#FDE68A" stroke-width="2"/>' +
        '<ellipse cx="520" cy="48" rx="18" ry="15" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>' +
        '<ellipse cx="520" cy="48" rx="9" ry="15" fill="#FCA5A5" opacity="0.45"/>' +
        "</g>" +
        '<rect x="0" y="156" width="640" height="64" fill="#B45309"/>' +
        '<rect x="0" y="152" width="640" height="8" fill="#D97706"/>' +
        '<g transform="translate(292 132)">' +
        '<path d="M0 10 Q28 32 56 10 Z" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>' +
        '<ellipse cx="28" cy="10" rx="28" ry="6" fill="#EA580C"/>' +
        '<path d="M16 0 Q12 -10 18 -18 M28 2 Q24 -10 30 -20 M40 0 Q36 -10 42 -18" stroke="#FFFBEB" stroke-width="2" fill="none" stroke-linecap="round" class="story-anim-steam"/>' +
        "</g>" +
        "</svg>"
      );
    }

    if (storyId === "story-hospital") {
      return (
        '<svg class="story-bg-svg" viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<rect width="640" height="220" fill="#ECFEFF"/>' +
        '<rect x="0" y="155" width="640" height="65" fill="#CCFBF1"/>' +
        '<rect x="0" y="151" width="640" height="5" fill="#5EEAD4"/>' +
        '<rect x="260" y="24" width="120" height="54" rx="10" fill="#0F172A" stroke="#0D9488" stroke-width="3"/>' +
        '<path d="M272 52 L292 52 L299 36 L308 66 L316 44 L323 52 L368 52" fill="none" stroke="#2DD4BF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="story-anim-pulse"/>' +
        '<g transform="translate(105 38)">' +
        '<circle cx="24" cy="24" r="22" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2.5"/>' +
        '<rect x="20" y="12" width="8" height="24" rx="2" fill="#EF4444"/>' +
        '<rect x="12" y="20" width="24" height="8" rx="2" fill="#EF4444"/>' +
        "</g>" +
        '<g transform="translate(500 102)" class="story-anim-sway" style="transform-origin: 515px 152px;">' +
        '<rect x="6" y="34" width="18" height="18" rx="3" fill="#D97706"/>' +
        '<ellipse cx="15" cy="20" rx="12" ry="18" fill="#10B981"/>' +
        '<ellipse cx="5" cy="24" rx="7" ry="12" fill="#34D399" transform="rotate(-20 5 24)"/>' +
        '<ellipse cx="25" cy="24" rx="7" ry="12" fill="#34D399" transform="rotate(20 25 24)"/>' +
        "</g>" +
        "</svg>"
      );
    }

    if (storyId === "story-hotel") {
      return (
        '<svg class="story-bg-svg" viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        "<defs>" +
        '<linearGradient id="' + uid + '_lobby" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#3B0764"/>' +
        '<stop offset="100%" stop-color="#6B21A8"/>' +
        "</linearGradient>" +
        "</defs>" +
        '<rect width="640" height="220" fill="url(#' + uid + '_lobby)"/>' +
        '<path d="M235 150 L235 64 A85 52 0 0 1 405 64 L405 150 Z" fill="#1E1B4B" stroke="#F59E0B" stroke-width="3"/>' +
        '<circle cx="275" cy="52" r="2" fill="#FDE68A" class="story-anim-twinkle"/>' +
        '<circle cx="360" cy="46" r="2.2" fill="#FDE68A" class="story-anim-twinkle"/>' +
        '<rect x="255" y="96" width="26" height="54" fill="#312E81"/>' +
        '<rect x="292" y="80" width="34" height="70" fill="#4338CA"/>' +
        '<rect x="336" y="92" width="38" height="58" fill="#312E81"/>' +
        '<g class="story-anim-sway" style="transform-origin: 320px 0px;">' +
        '<line x1="320" y1="0" x2="320" y2="20" stroke="#FBBF24" stroke-width="2"/>' +
        '<path d="M295 26 Q320 14 345 26" fill="none" stroke="#FBBF24" stroke-width="2"/>' +
        '<circle cx="300" cy="28" r="4" fill="#FEF08A"/><circle cx="320" cy="24" r="5" fill="#FEF08A"/><circle cx="340" cy="28" r="4" fill="#FEF08A"/>' +
        "</g>" +
        '<rect x="0" y="150" width="640" height="70" fill="#4C1D95"/>' +
        '<rect x="190" y="144" width="260" height="12" rx="4" fill="#F59E0B"/>' +
        '<path d="M308 144 A12 10 0 0 1 332 144 Z" fill="#FDE047"/>' +
        '<circle cx="320" cy="133" r="2.5" fill="#FEF08A"/>' +
        "</svg>"
      );
    }

    if (storyId === "story-job-interview") {
      return (
        '<svg class="story-bg-svg" viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        "<defs>" +
        '<linearGradient id="' + uid + '_off" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#7DD3FC"/>' +
        '<stop offset="100%" stop-color="#FFEDD5"/>' +
        "</linearGradient>" +
        "</defs>" +
        '<rect width="640" height="220" fill="url(#' + uid + '_off)"/>' +
        clouds +
        '<rect x="200" y="88" width="46" height="70" fill="#CBD5E1"/>' +
        '<rect x="260" y="64" width="54" height="94" fill="#94A3B8"/>' +
        '<rect x="328" y="76" width="50" height="82" fill="#CBD5E1"/>' +
        '<rect x="392" y="96" width="44" height="62" fill="#94A3B8"/>' +
        '<rect x="0" y="152" width="640" height="68" fill="#F8FAFC"/>' +
        '<rect x="160" y="146" width="320" height="14" rx="4" fill="#D97706"/>' +
        '<path d="M286 146 L294 114 L344 114 L336 146 Z" fill="#1E293B"/>' +
        '<rect x="280" y="143" width="60" height="4" rx="2" fill="#475569"/>' +
        '<g transform="translate(364 128)">' +
        '<rect x="0" y="6" width="16" height="14" rx="3" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.4"/>' +
        '<path d="M5 2 Q3 -6 7 -12 M11 2 Q9 -6 13 -12" stroke="#94A3B8" stroke-width="1.6" fill="none" stroke-linecap="round" class="story-anim-steam"/>' +
        "</g>" +
        "</svg>"
      );
    }

    // story-market (Chiang Mai Night Market)
    return (
      '<svg class="story-bg-svg" viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      "<defs>" +
      '<linearGradient id="' + uid + '_night" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#0F172A"/>' +
      '<stop offset="65%" stop-color="#1E293B"/>' +
      '<stop offset="100%" stop-color="#334155"/>' +
      "</linearGradient>" +
      "</defs>" +
      '<rect width="640" height="220" fill="url(#' + uid + '_night)"/>' +
      '<circle cx="95" cy="30" r="2" fill="#FEF08A" class="story-anim-twinkle"/>' +
      '<circle cx="220" cy="22" r="1.8" fill="#FFFFFF" class="story-anim-twinkle"/>' +
      '<circle cx="420" cy="26" r="2.2" fill="#FEF08A" class="story-anim-twinkle"/>' +
      '<circle cx="545" cy="34" r="1.8" fill="#FFFFFF" class="story-anim-twinkle"/>' +
      '<path d="M0 154 Q130 96 270 144 Q420 90 640 150 L640 220 L0 220 Z" fill="#1E3A2F"/>' +
      '<path d="M0 24 Q160 58 320 28 Q480 58 640 24" fill="none" stroke="#94A3B8" stroke-width="1.6"/>' +
      '<g class="story-anim-sway" style="transform-origin: 120px 38px;">' +
      '<ellipse cx="120" cy="54" rx="14" ry="12" fill="#EF4444"/>' +
      '<rect x="114" y="40" width="12" height="3" fill="#FACC15"/>' +
      "</g>" +
      '<g class="story-anim-sway" style="transform-origin: 250px 34px; animation-delay: -0.9s;">' +
      '<ellipse cx="250" cy="50" rx="14" ry="12" fill="#F59E0B"/>' +
      '<rect x="244" y="36" width="12" height="3" fill="#78350F"/>' +
      "</g>" +
      '<g class="story-anim-sway" style="transform-origin: 390px 34px; animation-delay: -1.7s;">' +
      '<ellipse cx="390" cy="50" rx="14" ry="12" fill="#10B981"/>' +
      '<rect x="384" y="36" width="12" height="3" fill="#FACC15"/>' +
      "</g>" +
      '<g class="story-anim-sway" style="transform-origin: 520px 38px; animation-delay: -0.4s;">' +
      '<ellipse cx="520" cy="54" rx="14" ry="12" fill="#EC4899"/>' +
      '<rect x="514" y="40" width="12" height="3" fill="#FACC15"/>' +
      "</g>" +
      '<rect x="0" y="156" width="640" height="64" fill="#27272A"/>' +
      '<path d="M210 108 L430 108 L448 134 L192 134 Z" fill="#EA580C"/>' +
      '<path d="M210 108 L250 134 L290 108 L330 134 L370 108 L410 134 L430 108" fill="none" stroke="#FEF08A" stroke-width="2" opacity="0.7"/>' +
      "</svg>"
    );
  };
})();
