(function () {
  window.LINGO_DATA = window.LINGO_DATA || {};

  // Story Mode: จำลองสถานการณ์ภาษาอังกฤษในชีวิตจริง
  // Each story has: id, title, titleTh, subtitle, setting, difficulty, xpReward, bgColor, bgDark,
  //   scenes: [ { id, storyText, storyTh, npcName, npcLine, npcLineTh, task, choices } ]
  //   After all scenes: a quiz [ { q, options, answer } ]

  window.LINGO_DATA.stories = [

    // ==================== ตอนที่ 0 (ก้าวแรกสำหรับมือใหม่ศูนย์สนิท) ====================
    {
      id: "story-first-steps",
      order: 0,
      title: "First Words at the Cafe",
      titleTh: "ก้าวแรก: ทักทายและสั่งน้ำแบบสั้น 3 คำ",
      subtitle: "สำหรับคนเริ่มจากศูนย์! ลองทักทาย สั่งน้ำ และขอบคุณด้วยประโยคสั้นๆ แค่ 2–4 คำ",
      setting: "ร้านกาแฟใกล้บ้าน",
      difficulty: "beginner",
      xpReward: 15,
      bgColor: "#0F766E",
      bgDark: "#115E59",
      scenes: [
        {
          id: "s0-cafe-1",
          storyText: "A friendly barista greets you at the counter.",
          storyTh: "พนักงานร้านกาแฟยิ้มและทักทายคุณที่หน้าเคาน์เตอร์",
          npcName: "Barista",
          npcLine: "Hello! Welcome.",
          npcLineTh: "สวัสดีครับ ยินดีต้อนรับครับ!",
          task: "ทักทายกลับและขอน้ำดื่มสั้นๆ",
          choices: [
            { text: "Hello! Water, please.", textTh: "สวัสดีครับ ขอน้ำเปล่าหน่อยครับ", isCorrect: true, feedbackTh: "เยี่ยมมาก! สั้น กระชับ และสุภาพด้วยคำว่า please ครับ" },
            { text: "Sorry, goodbye.", textTh: "ขอโทษ ลาก่อนครับ", isCorrect: false, feedbackTh: "อันนี้คือบอกลาครับ ถ้าเพิ่งทักและขอสั่ง ให้ใช้ Hello! + Please" },
            { text: "Thank you, airport.", textTh: "ขอบคุณ สนามบินครับ", isCorrect: false, feedbackTh: "airport แปลว่า สนามบิน ไม่เกี่ยวกันครับ ลองสั่ง Water, please นะ" }
          ],
          vocab: [
            { word: "Hello", meaningTh: "สวัสดี", phoneticTh: "เฮล-โล่" },
            { word: "Water", meaningTh: "น้ำ", phoneticTh: "วอ-เทอะ" },
            { word: "Please", meaningTh: "ขอหน่อย / กรุณา", phoneticTh: "พลีส" }
          ]
        },
        {
          id: "s0-cafe-2",
          storyText: "You hand over the money and get your cold water.",
          storyTh: "คุณจ่ายเงินและรับน้ำเย็นเรียบร้อย",
          npcName: "Barista",
          npcLine: "Here you go. 20 baht.",
          npcLineTh: "นี่ครับน้ำ 20 บาทครับ",
          task: "พูดขอบคุณพนักงานอย่างเป็นธรรมชาติ",
          choices: [
            { text: "Thank you very much!", textTh: "ขอบคุณมากครับ!", isCorrect: true, feedbackTh: "สมบูรณ์แบบครับ! ใช้ขอบคุณได้ทุกสถานการณ์เลย" },
            { text: "How much is the train?", textTh: "รถไฟราคาเท่าไหร่?", isCorrect: false, feedbackTh: "เราจ่ายเงินรับน้ำแล้วครับ ไม่ได้ถามค่ารถไฟ" },
            { text: "Time to sleep.", textTh: "ได้เวลานอนแล้ว", isCorrect: false, feedbackTh: "อันนี้แปลว่าได้เวลานอนครับ ลองกด Thank you นะ" }
          ],
          vocab: [
            { word: "Thank you", meaningTh: "ขอบคุณ", phoneticTh: "แธงค์-คิว" },
            { word: "Very much", meaningTh: "มากๆ", phoneticTh: "เว-รี่ มัช" }
          ]
        }
      ],
      quiz: [
        { q: "ถ้าจะขอน้ำดื่มอย่างสุภาพ พูดสั้นๆ ว่าอะไร?", options: ["Water, please.", "Sleep, please.", "Hello, sorry."], answer: 0 },
        { q: "คำว่า 'Thank you' แปลว่าอะไร?", options: ["ขอโทษ", "ขอบคุณ", "สวัสดี"], answer: 1 }
      ]
    },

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
            { text: "It's on Level 1, Exit 4. Follow the signs for 'Public Taxi'.", textTh: "อยู่ที่ชั้น 1 ประตู 4 ครับ เดินตามป้าย 'Public Taxi' (แท็กซี่สาธารณะ) ไปได้เลย", isCorrect: true, feedbackTh: "ตอบชัดเจนและเป็นประโยชน์มากครับ" },
            { text: "You can go to Level 4, Departure Hall, and ask the airline counter.", textTh: "คุณสามารถไปที่ชั้น 4 โถงผู้โดยสารขาออก แล้วถามที่เคาน์เตอร์สายการบินได้ครับ", isCorrect: false, feedbackTh: "ชั้น 4 เป็นผู้โดยสารขาออก แท็กซี่สาธารณะอยู่ที่ชั้น 1 ครับ" },
            { text: "Please take the Airport Rail Link on the top floor to get a taxi.", textTh: "กรุณานั่งรถไฟฟ้าแอร์พอร์ตเรลลิงก์ที่ชั้นบนสุดเพื่อไปขึ้นแท็กซี่ครับ", isCorrect: false, feedbackTh: "Airport Rail Link อยู่ชั้นใต้ดิน B1 และไม่ใช่จุดจอดแท็กซี่ครับ" }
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
            { text: "About 300–400 baht, plus the expressway toll.", textTh: "ประมาณ 300–400 บาท บวกค่าทางด่วนเพิ่มครับ", isCorrect: true, feedbackTh: "ให้ข้อมูลครบ บอกทั้งราคาและค่าทางด่วน" },
            { text: "It's usually free if you show your international boarding pass.", textTh: "ปกติจะฟรีครับ ถ้าคุณแสดงบัตรขึ้นเครื่องระหว่างประเทศให้ดู", isCorrect: false, feedbackTh: "แท็กซี่ไม่ฟรีนะครับ ต้องจ่ายตามมิเตอร์และค่าทางด่วน" },
            { text: "The driver will charge a flat rate of 2,000 baht for every trip.", textTh: "คนขับจะคิดราคาเหมาจ่าย 2,000 บาทสำหรับทุกเที่ยวครับ", isCorrect: false, feedbackTh: "ค่าแท็กซี่ไปสุขุมวิทไม่ได้เหมาจ่าย 2,000 บาทครับ" }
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
            { text: "Excuse me, sir! You just dropped your passport on the floor!", textTh: "ขอโทษครับคุณ! คุณเพิ่งทำหนังสือเดินทางหล่นบนพื้นครับ!", isCorrect: true, feedbackTh: "สุภาพและเร่งด่วน ได้ผลชัวร์!" },
            { text: "Excuse me, sir! I think you forgot to pay for your taxi ticket!", textTh: "ขอโทษครับคุณ! ผมคิดว่าคุณลืมจ่ายค่าตั๋วแท็กซี่นะครับ!", isCorrect: false, feedbackTh: "ไม่ตรงสถานการณ์! เขาทำพาสปอร์ตหล่น ไม่ใช่ลืมจ่ายค่าตั๋ว" },
            { text: "Have a wonderful trip to Thailand, and enjoy your stay here!", textTh: "ขอให้เที่ยวเมืองไทยให้สนุก และมีความสุขกับการพักผ่อนที่นี่นะครับ!", isCorrect: false, feedbackTh: "ลืมบอกเรื่องพาสปอร์ต! เขาจะเดือดร้อนมาก" }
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
        { q: "ถ้าเพื่อนทำของหล่น เราพูดว่า?", options: ["You lost it!", "You dropped it!", "You broke it!", "You left it!"], optionsTh: ["คุณทำมันหาย!", "คุณทำมันหล่น!", "คุณทำมันพัง!", "คุณลืมมันทิ้งไว้!"], answer: 1 },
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
            { text: "I recommend Pad Thai and Tom Yum soup. They're very popular!", textTh: "ผมขอแนะนำผัดไทยกับต้มยำครับ สองอย่างนี้ยอดนิยมมากเลย!", isCorrect: true, feedbackTh: "แนะนำได้ดีมาก ระบุชื่อเมนูชัดเจน" },
            { text: "We only serve Italian pasta and pizza here, not Thai dishes.", textTh: "ที่นี่เราเสิร์ฟแค่พาสต้ากับพิซซ่าอิตาเลียนครับ ไม่มีอาหารไทย", isCorrect: false, feedbackTh: "ไม่ตรงกับร้านอาหารไทยและไม่ได้แนะนำอาหารพื้นเมืองเลย" },
            { text: "Everything on the menu is spicy, so you should just order rice.", textTh: "ทุกอย่างในเมนูเผ็ดหมดเลยครับ เพราะฉะนั้นสั่งแค่ข้าวเปล่าดีกว่า", isCorrect: false, feedbackTh: "ไม่ใช่ทุกเมนูจะเผ็ดนะครับ ลองแนะนำเมนูขึ้นชื่อดีกว่า" }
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
            { text: "Yes, it usually comes with peanuts, but we can leave them out for you.", textTh: "ใช่ครับ ปกติจะใส่ถั่วลิสงด้วย แต่เราสามารถไม่ใส่ให้คุณได้ครับ", isCorrect: true, feedbackTh: "ตอบซื่อสัตย์และแก้ปัญหาให้ได้ด้วย" },
            { text: "No, Pad Thai never uses peanuts, so you can eat it without worry.", textTh: "ไม่ครับ ผัดไทยไม่เคยใส่ถั่วลิสงเลย เพราะฉะนั้นทานได้ไม่ต้องห่วง", isCorrect: false, feedbackTh: "ไม่จริง! ผัดไทยมีถั่วลิสงโดยปกติ อันตรายมากสำหรับคนแพ้อาหาร" },
            { text: "Yes, it has peanuts, and our chef cannot remove them from the dish.", textTh: "ใช่ครับ มีถั่วลิสง และเชฟของเราไม่สามารถเอาออกจากจานได้ครับ", isCorrect: false, feedbackTh: "จริงๆ สามารถแจ้งครัวไม่ใส่ถั่วลิสงได้ เพื่อช่วยลูกค้าที่แพ้อาหาร" }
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
            { text: "We accept both credit cards and cash, with no minimum charge.", textTh: "เรารับทั้งบัตรเครดิตและเงินสดครับ ไม่มีขั้นต่ำในการรูดบัตร", isCorrect: true, feedbackTh: "ให้ข้อมูลครบสมบูรณ์มาก" },
            { text: "Sorry, you have to exchange your money at the airport first.", textTh: "ขอโทษครับ คุณต้องไปแลกเงินที่สนามบินมาก่อน", isCorrect: false, feedbackTh: "ไม่สะดวกเลยและไม่ได้ตอบเรื่องการรับบัตรเครดิตหรือเงินสด" },
            { text: "We only accept bank transfers from local accounts, no cards or cash.", textTh: "เรารับเฉพาะโอนเงินจากบัญชีธนาคารในไทยครับ ไม่รับบัตรและเงินสด", isCorrect: false, feedbackTh: "นักท่องเที่ยวต่างชาติมักไม่มีบัญชีธนาคารไทย จึงไม่สมเหตุสมผล" }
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
            { text: "He has a stomachache and a fever. He needs to see a doctor urgently.", textTh: "เขามีอาการปวดท้องและมีไข้ครับ จำเป็นต้องพบแพทย์โดยด่วน", isCorrect: true, feedbackTh: "สรุปอาการได้ครบถ้วนและเร่งด่วน" },
            { text: "He has a slight headache from the sun and only needs a bottle of water.", textTh: "เขาแค่ปวดหัวนิดหน่อยจากแดด และต้องการแค่น้ำเปล่าหนึ่งขวดครับ", isCorrect: false, feedbackTh: "ไม่ตรงกับอาการ! เขาปวดท้องรุนแรงและมีไข้ ไม่ใช่แค่ปวดหัวเล็กน้อย" },
            { text: "He hurt his ankle outside and would like to borrow a wheelchair for a moment.", textTh: "เขาข้อเท้าแพลงข้างนอก และอยากขอยืมรถเข็นสักครู่ครับ", isCorrect: false, feedbackTh: "ไม่ตรงกับอาการ! เขาไม่ได้เจ็บข้อเท้า แต่ปวดท้องและมีไข้" }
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
            { text: "Are you allergic to any medicine? Do you have any chronic conditions?", textTh: "คุณแพ้ยาอะไรไหมครับ? แล้วมีโรคประจำตัวอะไรบ้างไหม?", isCorrect: true, feedbackTh: "แปลถูกต้องสมบูรณ์ สองคำถามครบ" },
            { text: "Did you bring your own medicine? Do you work as a doctor?", textTh: "คุณพกยามาเองไหมครับ? แล้วคุณทำงานเป็นหมอหรือเปล่า?", isCorrect: false, feedbackTh: "แปลความหมายผิด! พยาบาลถามเรื่องแพ้ยากับโรคประจำตัว" },
            { text: "Which medicine do you prefer, and how long will you stay in Bangkok?", textTh: "คุณชอบยาตัวไหนมากกว่าครับ แล้วจะพักอยู่ในกรุงเทพนานแค่ไหน?", isCorrect: false, feedbackTh: "ไม่ตรงกับคำถามของพยาบาลเลยครับ" }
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
            { text: "You can pay at the cashier on the first floor. Keep your receipt for insurance.", textTh: "คุณสามารถจ่ายเงินที่แคชเชียร์ชั้น 1 ได้ครับ เก็บใบเสร็จไว้เบิกประกันด้วยนะ", isCorrect: true, feedbackTh: "ให้ข้อมูลครบ บอกสถานที่จ่ายและแนะนำเก็บใบเสร็จด้วย" },
            { text: "You can pay the nurse directly here, and throw away the paper slip afterward.", textTh: "คุณจ่ายให้พยาบาลตรงนี้ได้เลย แล้วค่อยทิ้งใบเสร็จทีหลังครับ", isCorrect: false, feedbackTh: "โรงพยาบาลต้องจ่ายที่แคชเชียร์และควรเก็บใบเสร็จไว้เคลมประกันครับ" },
            { text: "All hospital treatments in Thailand are free for tourists, so you can leave now.", textTh: "การรักษาพยาบาลทั้งหมดในไทยฟรีสำหรับนักท่องเที่ยว คุณกลับได้เลยครับ", isCorrect: false, feedbackTh: "ไม่จริงครับ นักท่องเที่ยวต้องชำระค่ารักษาพยาบาลตามปกติ" }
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
        { q: "เมื่อเพื่อนช่วยชีวิตเรา เราพูดว่า?", options: ["You saved me!", "You found me!", "You saw me!", "You left me!"], optionsTh: ["คุณช่วยชีวิตผมไว้เลย!", "คุณหาผมเจอแล้ว!", "คุณเห็นผมแล้ว!", "คุณทิ้งผมไปแล้ว!"], answer: 0 }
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
            { text: "She has a reservation for a double room, 3 nights. Could you check under the name Yuki?", textTh: "เธอจองห้องเตียงคู่ไว้ 3 คืนครับ ช่วยเช็กภายใต้ชื่อ Yuki ให้หน่อยได้ไหม?", isCorrect: true, feedbackTh: "สุภาพ ให้ข้อมูลครบ และระบุชื่อที่จะค้นหา" },
            { text: "She wants to cancel her single room and book a conference hall for three days instead.", textTh: "เธอต้องการยกเลิกห้องเตียงเดี่ยว แล้วจองห้องประชุม 3 วันแทนครับ", isCorrect: false, feedbackTh: "ไม่ตรงกับที่ลูกค้าบอก! เธอจองห้องดับเบิ้ล 3 คืนและต้องการเช็คอิน" },
            { text: "She says the hotel is too noisy and would like to move to another hotel nearby.", textTh: "เธอบอกว่าโรงแรมนี้เสียงดังเกินไป และอยากย้ายไปโรงแรมอื่นใกล้ๆ ครับ", isCorrect: false, feedbackTh: "ไม่ใช่ครับ เธอแค่มีปัญหาหาชื่อจองในระบบไม่เจอ" }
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
          storyText: "The Thai staff found a booking under another name and explains it to you in Thai.",
          storyTh: "พนักงานโรงแรมพบการจองแต่เป็นชื่ออื่น จึงบอกคุณเป็นภาษาไทย",
          npcName: "พนักงานโรงแรม (คนไทย)",
          npcLine: "เจอชื่อจอง 'Y. Tanaka' พัก 2 คืนนะครับ ไม่ใช่ 3 คืน ใช่ของคุณลูกค้าไหมครับ?",
          npcLineTh: "ช่วยแปลสิ่งที่พนักงานบอกให้ยูกิเข้าใจเป็นภาษาอังกฤษ",
          task: "แปลข้อมูลจากพนักงานไทยให้ยูกิเข้าใจเป็นภาษาอังกฤษ",
          choices: [
            { text: "They found a booking for Y. Tanaka for 2 nights, not 3. Is that your name?", textTh: "พวกเขาเจอชื่อจอง Y. Tanaka สำหรับ 2 คืน ไม่ใช่ 3 คืน นั่นชื่อคุณหรือเปล่าครับ?", isCorrect: true, feedbackTh: "แปลถูกต้องครบถ้วน และถามยืนยันตัวตนด้วย" },
            { text: "They confirmed your 3-night booking under Yuki, and your room key is ready.", textTh: "พวกเขายืนยันการจอง 3 คืนในชื่อ Yuki แล้ว และกุญแจห้องพร้อมแล้วครับ", isCorrect: false, feedbackTh: "แปลผิด! พนักงานเจอแค่ 2 คืนภายใต้ชื่อ Y. Tanaka" },
            { text: "They said the hotel is completely full tonight and cannot accept any guests.", textTh: "พวกเขาบอกว่าคืนนี้โรงแรมเต็มหมดแล้ว รับแขกเพิ่มไม่ได้ครับ", isCorrect: false, feedbackTh: "ไม่ตรงกับที่พนักงานพูดเลยครับ" }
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
            { text: "Could you please extend her stay by one more night? She'd like 3 nights total.", textTh: "ช่วยขยายเวลาเข้าพักให้เธอเพิ่มอีก 1 คืนได้ไหมครับ? เธอต้องการพักรวม 3 คืน", isCorrect: true, feedbackTh: "สุภาพและชัดเจน ระบุสิ่งที่ต้องการครบ" },
            { text: "Could you please shorten her stay to just one night and refund the rest?", textTh: "ช่วยลดวันเข้าพักของเธอเหลือแค่ 1 คืน แล้วคืนเงินส่วนที่เหลือได้ไหมครับ?", isCorrect: false, feedbackTh: "ตรงข้ามเลย! เธอต้องการเพิ่มอีก 1 คืนเป็น 3 คืน ไม่ใช่ลดวันพัก" },
            { text: "Could you please give her an extra night for free as a hotel apology gift?", textTh: "ช่วยแถมห้องพักฟรีให้เธออีก 1 คืนเป็นของขอโทษจากทางโรงแรมได้ไหมครับ?", isCorrect: false, feedbackTh: "เธอไม่ได้ขอพักฟรี แค่ขอเพิ่มจำนวนคืนในระบบการจอง" }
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
        { q: "เมื่อต้องการต่อการเข้าพักโรงแรมอีก 1 คืน เราพูดว่า?", options: ["Extend my stay by one night", "Add more beds please", "Give me a new room", "Cancel my booking"], optionsTh: ["ขอต่อการเข้าพักอีก 1 คืน", "ขอเพิ่มเตียงหน่อยครับ", "ขอเปลี่ยนห้องใหม่", "ขอยกเลิกการจอง"], answer: 0 },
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
            { text: "I'm a marketing graduate with 2 years of experience in digital campaigns. I admire your company's innovative approach and believe I can contribute to your team.", textTh: "ผมจบด้านการตลาดและมีประสบการณ์ 2 ปีในแคมเปญดิจิทัลครับ ผมชื่นชมแนวทางที่สร้างสรรค์ของบริษัทคุณ และเชื่อว่าจะช่วยสร้างคุณค่าให้ทีมได้", isCorrect: true, feedbackTh: "ครบถ้วน ระบุประสบการณ์ เหตุผล และสิ่งที่จะมอบให้บริษัท" },
            { text: "I actually prefer working in finance, but my friend told me your office has free coffee and a nice view of Bangkok.", textTh: "จริงๆ ผมชอบงานการเงินมากกว่า แต่เพื่อนบอกว่าออฟฟิศคุณมีกาแฟฟรีและวิวกรุงเทพสวยดีครับ", isCorrect: false, feedbackTh: "ไม่ควรตอบแบบนี้! ไม่ได้แสดงความสนใจในตำแหน่ง Marketing เลย" },
            { text: "I haven't worked in marketing before and I'm not sure what your company does, so I'm just trying my luck today.", textTh: "ผมไม่เคยทำงานการตลาดมาก่อน และไม่แน่ใจว่าบริษัทคุณทำอะไร วันนี้แค่มาลองเสี่ยงดวงดูครับ", isCorrect: false, feedbackTh: "ขาดการเตรียมตัวและความมั่นใจ ไม่เหมาะกับการสัมภาษณ์งาน" }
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
            { text: "I tend to be a perfectionist, which sometimes slows me down, but I've been working on setting better time limits for myself.", textTh: "ผมมักจะติดความสมบูรณ์แบบซึ่งบางครั้งทำให้งานช้าลง แต่ผมกำลังฝึกกำหนดกรอบเวลาให้ตัวเองได้ดีขึ้นครับ", isCorrect: true, feedbackTh: "ตอบได้ดีมาก: ระบุจุดอ่อนจริง แต่บอกว่ากำลังแก้ไข" },
            { text: "I honestly don't have any weaknesses at all because every project I touch is always completed without any mistakes.", textTh: "พูดตรงๆ ผมไม่มีจุดอ่อนเลยครับ เพราะทุกโปรเจกต์ที่ผมทำเสร็จสมบูรณ์แบบไร้ที่ติเสมอ", isCorrect: false, feedbackTh: "ไม่น่าเชื่อถือ ทุกคนย่อมมีจุดอ่อนและสิ่งที่พัฒนาได้" },
            { text: "I usually miss deadlines and dislike working with teammates, so I prefer doing everything slowly on my own.", textTh: "ปกติผมมักส่งงานเลยกำหนดและไม่ชอบทำงานร่วมกับเพื่อนร่วมทีม เลยชอบทำทุกอย่างช้าๆ คนเดียวครับ", isCorrect: false, feedbackTh: "เป็นสัญญาณเตือนร้ายแรงสำหรับการทำงานเป็นทีม" }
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
            { text: "Could you tell me more about the team culture and opportunities for professional growth?", textTh: "ช่วยเล่าเพิ่มเติมเกี่ยวกับวัฒนธรรมของทีมและโอกาสในการเติบโตในสายงานได้ไหมครับ?", isCorrect: true, feedbackTh: "คำถามที่ดีมาก แสดงให้เห็นว่าสนใจงานจริงๆ" },
            { text: "Could you tell me how many days of paid vacation I can take during my very first month?", textTh: "ช่วยบอกได้ไหมครับว่าเดือนแรกที่เข้าทำงานผมสามารถลาพักร้อนแบบได้เงินเดือนกี่วัน?", isCorrect: false, feedbackTh: "ไม่ควรถามเรื่องวันลาพักร้อนตั้งแต่วันสัมภาษณ์รอบแรก" },
            { text: "No, I don't have any questions because I already read the job title on your website.", textTh: "ไม่ครับ ผมไม่มีคำถามอะไร เพราะอ่านชื่อตำแหน่งจากเว็บไซต์ของคุณมาแล้ว", isCorrect: false, feedbackTh: "ควรถามคำถามเสมอ เพื่อแสดงว่าคุณสนใจงานนี้จริงๆ" }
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
            { text: "That's grilled pork skewer. It's very popular here. Want to try one?", textTh: "นั่นคือหมูปิ้งเสียบไม้ครับ เป็นที่นิยมมากที่นี่ อยากลองชิมสักไม้ไหม?", isCorrect: true, feedbackTh: "อธิบายได้ชัดเจนและเชิญชวนให้ลอง" },
            { text: "That's steamed fish soup in a coconut shell. It's usually served cold.", textTh: "นั่นคือแกงปลานึ่งในกะลามะพร้าวครับ ปกติจะเสิร์ฟแบบเย็น", isCorrect: false, feedbackTh: "ไม่ตรงกับอาหารที่ปิ้งอยู่บนไม้เสียบเลยครับ (grilled pork skewer = หมูปิ้ง)" },
            { text: "That's raw beef salad with mint leaves, which is too spicy for most tourists.", textTh: "นั่นคือลาบเนื้อดิบใส่ใบสะระแหน่ครับ เผ็ดเกินไปสำหรับนักท่องเที่ยวส่วนใหญ่", isCorrect: false, feedbackTh: "ไม่ใช่ลาบดิบครับ อันนี้คือหมูปิ้งเสียบไม้" }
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
            { text: "Sure! You can say: 'That's a bit expensive. Could you give me a better price?'", textTh: "ได้เลย! คุณพูดได้ว่า: 'อันนี้แพงไปนิดนึง ช่วยลดราคาให้หน่อยได้ไหมครับ?'", isCorrect: true, feedbackTh: "สุภาพและมีประสิทธิภาพในการต่อราคา" },
            { text: "Sure! You can say: 'This bag is terrible quality, so I will only pay 50 baht.'", textTh: "ได้เลย! คุณพูดได้ว่า: 'กระเป๋าใบนี้คุณภาพแย่มาก เพราะฉะนั้นผมจะจ่ายแค่ 50 บาท'", isCorrect: false, feedbackTh: "การตำหนิสินค้าและกดราคาเกินไปไม่สุภาพและอาจทำให้แม่ค้าไม่ขายให้" },
            { text: "Actually, bargaining is illegal at Chiang Mai markets, so you must pay 500 baht.", textTh: "จริงๆ การต่อราคาผิดกฎหมายที่ตลาดเชียงใหม่ครับ เพราะฉะนั้นคุณต้องจ่าย 500 บาท", isCorrect: false, feedbackTh: "ไม่จริงครับ ในตลาดนัดไทยสามารถต่อรองราคาอย่างสุภาพได้" }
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
            { text: "Thank you! I had a great time too. Tomorrow we can visit the Sunday Walking Street!", textTh: "ขอบคุณครับ! ผมก็สนุกมากเหมือนกัน พรุ่งนี้เราไปเดินถนนคนเดินวันอาทิตย์กันได้นะ!", isCorrect: true, feedbackTh: "ตอบรับอย่างอบอุ่นและแนะนำสถานที่ต่อด้วย" },
            { text: "Thank you, but the Sunday Walking Street is closed all month for road repairs.", textTh: "ขอบคุณครับ แต่ถนนคนเดินวันอาทิตย์ปิดทั้งเดือนเพื่อซ่อมถนน", isCorrect: false, feedbackTh: "ข้อมูลไม่ถูกต้อง และไม่ช่วยชวนเพื่อนไปเที่ยวต่อ" },
            { text: "You're welcome, though I think this market was pretty boring compared to malls.", textTh: "ยินดีครับ แต่ผมว่าตลาดนี้น่าเบื่อพอสมควรเมื่อเทียบกับห้างสรรพสินค้า", isCorrect: false, feedbackTh: "ตอบไม่เข้ากับบรรยากาศที่เพื่อนกำลังประทับใจเลย" }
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
        { q: "เมื่อต้องการต่อราคา เราพูดว่า?", options: ["That's perfect!", "Could you give me a better price?", "I'll take 10 of these!", "No thank you."], optionsTh: ["ยอดเยี่ยมเลย!", "ช่วยลดราคาให้หน่อยได้ไหมครับ?", "ผมขอเอาอันนี้ 10 ชิ้น!", "ไม่เป็นไร ขอบคุณครับ"], answer: 1 },
        { q: "คำว่า 'Negotiate' แปลว่า?", options: ["ปฏิเสธ", "เจรจา / ต่อราคา", "สั่งอาหาร", "จ่ายเงิน"], answer: 1 },
        { q: "ประโยค 'I had a great time' แปลว่า?", options: ["ฉันมีเวลาน้อยมาก", "ฉันสนุกมาก / ฉันมีช่วงเวลาที่ดีมาก", "ฉันมีนาฬิกาดี", "ฉันมาถึงตรงเวลา"], answer: 1 }
      ]
    },

    // ==================== ตอนที่ 7 ====================
    {
      id: "story-cafe",
      order: 7,
      title: "Specialty Coffee Order",
      titleTh: "สั่งกาแฟคาเฟ่ชิคๆ",
      subtitle: "ช่วยนักท่องเที่ยวสั่งกาแฟและเลือกระดับความหวานที่คาเฟ่สุดฮิตในกรุงเทพ",
      setting: "คาเฟ่ย่านอารีย์ กรุงเทพ",
      difficulty: "beginner",
      xpReward: 25,
      bgColor: "#8D6E63",
      bgDark: "#5D4037",
      scenes: [
        {
          id: "s7-cafe-1",
          storyText: "You are working at a cozy cafe in Ari. A tourist walks up to the counter looking at the menu.",
          storyTh: "คุณทำงานอยู่ที่คาเฟ่ย่านอารีย์ นักท่องเที่ยวเดินมาที่เคาน์เตอร์และกำลังดูเมนู",
          npcName: "Emma (Australian tourist)",
          npcLine: "Hi there! Could I get an iced latte, please? Do you have oat milk?",
          npcLineTh: "สวัสดีค่ะ! ขอไอซ์ลาเต้แก้วนึงได้ไหมคะ ที่นี่มีนมข้าวโอ๊ตไหม?",
          task: "ตอบรับออเดอร์และแจ้งเรื่องนมข้าวโอ๊ต",
          choices: [
            { text: "Sure! We do have oat milk. Would you like it less sweet or normal sweet?", textTh: "ได้เลยครับ! เรามีนมข้าวโอ๊ตครับ ไม่ทราบว่าจะรับหวานน้อยหรือหวานปกติ?", isCorrect: true, feedbackTh: "ตอบรับสุภาพและถามระดับความหวานต่อทันที" },
            { text: "Sorry, we ran out of all milk today, so we only serve black herbal tea now.", textTh: "ขอโทษครับ วันนี้นมหมดทุกชนิดเลย ตอนนี้เรามีเสิร์ฟแค่ชาสมุนไพรดำครับ", isCorrect: false, feedbackTh: "ไม่ตรงกับบริการคาเฟ่และไม่ได้ตอบเรื่องไอซ์ลาเต้กับนมข้าวโอ๊ต" },
            { text: "Sure, we can make a hot espresso for you, because we never serve iced drinks.", textTh: "ได้ครับ เดี๋ยวทำเอสเพรสโซ่ร้อนให้นะ เพราะเราไม่เคยเสิร์ฟเครื่องดื่มเย็นเลย", isCorrect: false, feedbackTh: "ลูกค้าสั่งไอซ์ลาเต้ (iced latte) ไม่ใช่เอสเพรสโซ่ร้อนครับ" }
          ],
          vocab: [
            { word: "Iced latte", meaningTh: "ลาเต้เย็น", phoneticTh: "ไอซ์ ลา-เต้" },
            { word: "Oat milk", meaningTh: "นมข้าวโอ๊ต", phoneticTh: "โอ๊ต มิลค์" },
            { word: "Less sweet", meaningTh: "หวานน้อย", phoneticTh: "เลส สวีท" }
          ]
        },
        {
          id: "s7-cafe-2",
          storyText: "Emma chooses less sweet and asks if she can pay by card or QR code.",
          storyTh: "เอ็มม่าเลือกหวานน้อย แล้วถามว่าจะจ่ายด้วยบัตรหรือสแกน QR ได้ไหม",
          npcName: "Emma",
          npcLine: "Less sweet, please! Also, can I pay by credit card or is it cash only?",
          npcLineTh: "ขอหวานน้อยค่ะ! แล้วจ่ายด้วยบัตรเครดิตได้ไหมคะ หรือรับเฉพาะเงินสด?",
          task: "แจ้งวิธีชำระเงินและบอกเวลาที่จะได้เครื่องดื่ม",
          choices: [
            { text: "We accept credit cards! That's 120 baht. Your drink will be ready in 3 minutes.", textTh: "เรารับบัตรเครดิตครับ! ทั้งหมด 120 บาท เครื่องดื่มของคุณจะเสร็จในอีก 3 นาทีครับ", isCorrect: true, feedbackTh: "แจ้งชัดเจนทั้งการรับบัตร ราคา และเวลารอ" },
            { text: "We only accept US dollars in cash, and your drink will take about 45 minutes.", textTh: "เรารับเฉพาะเงินสดดอลลาร์สหรัฐ และเครื่องดื่มจะใช้เวลารอประมาณ 45 นาทีครับ", isCorrect: false, feedbackTh: "ร้านในไทยรับเงินบาท/บัตร ไม่ใช่ดอลลาร์ และกาแฟไม่รอนาน 45 นาที" },
            { text: "Credit cards have a 500-baht extra fee here, so you should leave the drink.", textTh: "บัตรเครดิตที่นี่มีค่าธรรมเนียมเพิ่ม 500 บาท เพราะฉะนั้นไม่ต้องเอาเครื่องดื่มดีกว่าครับ", isCorrect: false, feedbackTh: "ข้อมูลไม่สมเหตุสมผลและไล่ลูกค้าเลยครับ" }
          ],
          vocab: [
            { word: "Credit card", meaningTh: "บัตรเครดิต", phoneticTh: "เคร-ดิต คาร์ด" },
            { word: "Cash only", meaningTh: "เงินสดเท่านั้น", phoneticTh: "แคช โอน-ลี่" },
            { word: "Ready in...", meaningTh: "พร้อมในอีก...", phoneticTh: "เรด-ดี้ อิน" }
          ]
        }
      ],
      quiz: [
        { q: "ถ้าอยากสั่งกาแฟ 'หวานน้อย' ภาษาอังกฤษพูดว่า?", options: ["More sugar", "Less sweet", "Very sour", "No ice"], optionsTh: ["เพิ่มน้ำตาล", "หวานน้อย", "เปรี้ยวมาก", "ไม่ใส่น้ำแข็ง"], answer: 1 },
        { q: "คำว่า 'Oat milk' แปลว่า?", options: ["นมถั่วเหลือง", "นมอัลมอนด์", "นมข้าวโอ๊ต", "นมข้นหวาน"], answer: 2 },
        { q: "ประโยค 'We accept credit cards' แปลว่า?", options: ["เราไม่รับบัตร", "เรารับบัตรเครดิต", "บัตรเสีย", "จ่ายเงินสดเท่านั้น"], answer: 1 }
      ]
    },

    // ==================== ตอนที่ 8 ====================
    {
      id: "story-bts",
      order: 8,
      title: "Taking the BTS Skytrain",
      titleTh: "ช่วยนักท่องเที่ยวขึ้น BTS",
      subtitle: "ช่วยนักท่องเที่ยวซื้อตั๋วและเปลี่ยนขบวนรถไฟฟ้า BTS ที่สถานีสยาม",
      setting: "สถานีรถไฟฟ้า BTS สยาม",
      difficulty: "beginner",
      xpReward: 30,
      bgColor: "#0284C7",
      bgDark: "#0369A1",
      scenes: [
        {
          id: "s8-bts-1",
          storyText: "At Siam BTS Station, a tourist is looking confused in front of the ticket machine.",
          storyTh: "ที่สถานี BTS สยาม นักท่องเที่ยวดูงงๆ อยู่หน้าตู้ขายตั๋วอัตโนมัติ",
          npcName: "Lucas (German tourist)",
          npcLine: "Excuse me! How do I buy a ticket to Asok? And which platform should I go to?",
          npcLineTh: "ขอโทษครับ! ผมต้องซื้อตั๋วไปอโศกยังไงครับ แล้วต้องไปชานชาลาไหน?",
          task: "แนะนำวิธีซื้อตั๋วและบอกสายรถไฟฟ้า",
          choices: [
            { text: "Tap 'Asok' on the screen and insert coins or bills. Then go to the Sukhumvit Line platform toward Kheha.", textTh: "แตะคำว่า 'Asok' บนหน้าจอแล้วหยอดเหรียญหรือธนบัตร จากนั้นเดินไปชานชาลาสายสุขุมวิท มุ่งหน้าไปเคหะฯ ครับ", isCorrect: true, feedbackTh: "อธิบายครบทั้งวิธีซื้อตั๋วและทิศทางชานชาลา!" },
            { text: "Tap 'Bang Wa' on the screen, pay at the exit gate, and take the Silom Line platform toward National Stadium.", textTh: "แตะ 'Bang Wa' บนหน้าจอ จ่ายเงินที่ประตูทางออก แล้วขึ้นชานชาลาสายสีลมไปสนามกีฬาแห่งชาติครับ", isCorrect: false, feedbackTh: "สายสีลมไป National Stadium / Bang Wa ไม่ได้ผ่านอโศกครับ!" },
            { text: "You don't need a ticket for BTS today; just walk onto the Silom Line platform and ask the train driver.", textTh: "วันนี้ขึ้น BTS ไม่ต้องใช้ตั๋วครับ แค่เดินขึ้นชานชาลาสายสีลมแล้วถามคนขับรถไฟได้เลย", isCorrect: false, feedbackTh: "ต้องซื้อตั๋วก่อนเข้าประตูและต้องขึ้นสายสุขุมวิทครับ" }
          ],
          vocab: [
            { word: "Ticket machine", meaningTh: "ตู้ขายตั๋ว", phoneticTh: "ทิค-เก็ต มะ-ชีน" },
            { word: "Platform", meaningTh: "ชานชาลา", phoneticTh: "แพลท-ฟอร์ม" },
            { word: "Toward", meaningTh: "มุ่งหน้าไปทาง", phoneticTh: "ทู-เวิร์ด" }
          ]
        },
        {
          id: "s8-bts-2",
          storyText: "Lucas gets his ticket and asks how many stops it takes to reach Asok.",
          storyTh: "ลูคัสได้ตั๋วแล้ว และถามว่าอีกกี่สถานีถึงจะถึงอโศก",
          npcName: "Lucas",
          npcLine: "Got it! Thank you! How many stops is it from Siam to Asok?",
          npcLineTh: "ได้เลย ขอบคุณครับ! จากสยามไปอโศกต้องนั่งกี่สถานีครับ?",
          task: "บอกจำนวนสถานีและแนะนำทางออก",
          choices: [
            { text: "It's only 4 stops! Get off at Asok Station and take Exit 3 for Terminal 21.", textTh: "แค่ 4 สถานีเองครับ! ลงที่สถานีอโศกแล้วออกทางออกที่ 3 เพื่อไปเทอร์มินอล 21", isCorrect: true, feedbackTh: "ข้อมูลแม่นยำและบอกทางออกให้ด้วย ยอดเยี่ยม!" },
            { text: "It's about 25 stops past Mo Chit, so you should take a nap for an hour first.", textTh: "ประมาณ 25 สถานีเลยหมอชิตไปอีกครับ งีบหลับสักชั่วโมงก่อนได้เลย", isCorrect: false, feedbackTh: "Mo Chit อยู่คนละทิศกับอโศก และจากสยามไปอโศกแค่ 4 สถานีเองครับ" },
            { text: "You have to change trains three times at Chatuchak before reaching Asok.", textTh: "คุณต้องเปลี่ยนขบวน 3 ครั้งที่จตุจักรก่อนจะถึงอโศกครับ", isCorrect: false, feedbackTh: "จากสยามไปอโศกนั่งตรงได้เลยไม่ต้องเปลี่ยนขบวนครับ" }
          ],
          vocab: [
            { word: "Stops", meaningTh: "จำนวนสถานี / ป้าย", phoneticTh: "สต็อปส์" },
            { word: "Get off", meaningTh: "ลงจากรถ", phoneticTh: "เก็ต ออฟ" },
            { word: "Exit", meaningTh: "ทางออก", phoneticTh: "เอ็ก-ซิท" }
          ]
        }
      ],
      quiz: [
        { q: "คำว่า 'Platform' ในสถานีรถไฟฟ้าหมายถึง?", options: ["บันไดเลื่อน", "ชานชาลา", "ห้องน้ำ", "ร้านกาแฟ"], answer: 1 },
        { q: "คำว่า 'Get off' แปลว่า?", options: ["ขึ้นรถ", "ลงจากรถ", "ซื้อตั๋ว", "รอรถ"], answer: 1 },
        { q: "ถ้าต้องการบอกทางออกที่ 3 พูดว่า?", options: ["Take Exit 3", "Go to Platform 3", "Buy 3 tickets", "Wait 3 minutes"], optionsTh: ["ออกทางออกที่ 3", "ไปที่ชานชาลาที่ 3", "ซื้อตั๋ว 3 ใบ", "รอ 3 นาที"], answer: 0 }
      ]
    },

    // ==================== ตอนที่ 9 ====================
    {
      id: "story-convenience",
      order: 9,
      title: "Midnight 7-Eleven Run",
      titleTh: "ช้อปปิ้งใน 7-Eleven",
      subtitle: "ช่วยนักท่องเที่ยวอุ่นอาหารและจ่ายเงินที่ร้านสะดวกซื้อในไทย",
      setting: "ร้านสะดวกซื้อ 7-Eleven กรุงเทพ",
      difficulty: "beginner",
      xpReward: 20,
      bgColor: "#16A34A",
      bgDark: "#15803D",
      scenes: [
        {
          id: "s9-conv-1",
          storyText: "At a 7-Eleven late at night, a tourist holds a toasted sandwich and looks at the cashier.",
          storyTh: "ในเซเว่นตอนดึก นักท่องเที่ยวถือแซนด์วิชอบร้อนและกำลังจะจ่ายเงินที่แคชเชียร์",
          npcName: "Mia (Korean tourist)",
          npcLine: "Excuse me, can the staff heat this sandwich up for me?",
          npcLineTh: "ขอโทษค่ะ พนักงานช่วยอุ่นแซนด์วิชอันนี้ให้ได้ไหมคะ?",
          task: "ช่วยบอกนักท่องเที่ยวเรื่องการอุ่นอาหาร",
          choices: [
            { text: "Yes, of course! Just hand it to the cashier and say 'Heat it up, please.'", textTh: "ได้แน่นอนครับ! แค่ยื่นให้พนักงานคิดเงินแล้วพูดว่า 'Heat it up, please.' (ช่วยอุ่นให้หน่อยครับ)", isCorrect: true, feedbackTh: "ชัดเจนและสอนประโยคสั้นๆ ที่ใช้ได้จริงด้วย!" },
            { text: "No, customers are not allowed to heat food here; you have to take it home raw.", textTh: "ไม่ได้ครับ ลูกค้าไม่ได้รับอนุญาตให้อุ่นอาหารที่นี่ คุณต้องเอากลับไปกินดิบๆ ที่บ้าน", isCorrect: false, feedbackTh: "ไม่จริงครับ พนักงานเซเว่นอุ่นแซนด์วิชให้ลูกค้าได้" },
            { text: "Yes, just put the wrapped sandwich directly into the coffee machine yourself.", textTh: "ได้ครับ แค่เอาแซนด์วิชที่ห่ออยู่ใส่เข้าไปในเครื่องชงกาแฟด้วยตัวเองเลย", isCorrect: false, feedbackTh: "ผิดเครื่องแล้วครับ! ต้องให้พนักงานอุ่นที่เคาน์เตอร์" }
          ],
          vocab: [
            { word: "Heat it up", meaningTh: "อุ่นให้ร้อน", phoneticTh: "ฮีท อิท อัพ" },
            { word: "Cashier", meaningTh: "พนักงานคิดเงิน", phoneticTh: "แคช-เชียร์" },
            { word: "Receipt", meaningTh: "ใบเสร็จ", phoneticTh: "ริ-ซีท" }
          ]
        },
        {
          id: "s9-conv-2",
          storyText: "The cashier asks if Mia wants a plastic bag or a receipt.",
          storyTh: "พนักงานถามมีอาว่าจะรับถุงพลาสติกหรือใบเสร็จไหม",
          npcName: "Mia",
          npcLine: "The cashier asked me something in Thai. What did she mean?",
          npcLineTh: "พนักงานถามอะไรเป็นภาษาไทยเมื่อกี้คะ เธอหมายความว่ายังไง?",
          task: "แปลความหมายให้มีอาเข้าใจ",
          choices: [
            { text: "She asked if you need a bag and a receipt. You can say 'No bag, thank you.'", textTh: "เธอถามว่าคุณต้องการถุงกับใบเสร็จไหมครับ คุณตอบได้ว่า 'No bag, thank you.' (ไม่รับถุง ขอบคุณครับ)", isCorrect: true, feedbackTh: "ช่วยแปลได้อย่างถูกต้องและสุภาพ!" },
            { text: "She asked if you want to buy ten extra sandwiches for half price tonight.", textTh: "เธอถามว่าคืนนี้คุณอยากซื้อแซนด์วิชเพิ่มอีก 10 ชิ้นในราคาลดครึ่งหนึ่งไหมครับ", isCorrect: false, feedbackTh: "แปลผิดครับ พนักงานถามเรื่องรับถุงกับใบเสร็จ" },
            { text: "She told you the store is closing in two minutes, so you have to leave now.", textTh: "เธอบอกคุณว่าร้านกำลังจะปิดในอีก 2 นาที เพราะฉะนั้นคุณต้องออกเดี๋ยวนี้ครับ", isCorrect: false, feedbackTh: "7-Eleven เปิด 24 ชั่วโมงและพนักงานไม่ได้ไล่ลูกค้าครับ" }
          ],
          vocab: [
            { word: "Plastic bag", meaningTh: "ถุงพลาสติก", phoneticTh: "พลาส-ทิค แบ็ก" },
            { word: "No bag, thank you", meaningTh: "ไม่รับถุง ขอบคุณ", phoneticTh: "โน แบ็ก แธงค์ ยู" },
            { word: "Total", meaningTh: "ยอดรวมทั้งหมด", phoneticTh: "โท-ทัล" }
          ]
        }
      ],
      quiz: [
        { q: "ถ้าอยากให้พนักงาน 'อุ่นอาหาร' พูดว่า?", options: ["Freeze it, please", "Heat it up, please", "Throw it away", "Pack it cold"], optionsTh: ["ช่วยแช่แข็งให้หน่อย", "ช่วยอุ่นให้ร้อนหน่อย", "ทิ้งมันไปเลย", "ห่อแบบเย็นๆ เลย"], answer: 1 },
        { q: "คำว่า 'Receipt' แปลว่า?", options: ["ถุงผ้า", "ใบเสร็จรับเงิน", "เงินทอน", "คูปอง"], answer: 1 },
        { q: "คำว่า 'Cashier' หมายถึง?", options: ["ลูกค้า", "พนักงานคิดเงิน", "คนส่งของ", "ผู้จัดการ"], answer: 1 }
      ]
    }
  ];

  window.LINGO_DATA.STORY_SCENES_META = {
    "story-first-steps": {
      img: "assets/stories/cafe.jpg",
      tint: "linear-gradient(135deg, rgba(15,118,110,0.22) 0%, rgba(16,185,129,0.08) 55%, rgba(15,23,42,0.42) 100%)",
      shirt: "#0F766E",
      pants: "#1E293B",
      hair: "#4A3222",
      skin: "#F6CBA8",
      prop: "menu"
    },
    "story-airport": {
      img: "assets/stories/airport.jpg",
      tint: "linear-gradient(125deg, rgba(253,224,71,0.22) 0%, rgba(56,189,248,0.08) 55%, rgba(15,23,42,0.45) 100%)",
      shirt: "#0284C7",
      pants: "#1E3A8A",
      hair: "#7C2D12",
      skin: "#F4C29F",
      prop: "camera"
    },
    "story-restaurant": {
      img: "assets/stories/restaurant.jpg",
      tint: "linear-gradient(135deg, rgba(245,158,11,0.22) 0%, rgba(220,38,38,0.10) 50%, rgba(24,14,10,0.52) 100%)",
      shirt: "#DC2626",
      pants: "#27272A",
      hair: "#4A3222",
      skin: "#F6CBA8",
      prop: "menu"
    },
    "story-hospital": {
      img: "assets/stories/hospital.jpg",
      tint: "linear-gradient(135deg, rgba(45,212,191,0.16) 0%, rgba(255,255,255,0.1) 50%, rgba(15,23,42,0.38) 100%)",
      shirt: "#F8FAFC",
      pants: "#0F766E",
      hair: "#92400E",
      skin: "#F5C6A5",
      prop: "badge"
    },
    "story-hotel": {
      img: "assets/stories/hotel.jpg",
      tint: "linear-gradient(135deg, rgba(251,191,36,0.22) 0%, rgba(126,34,206,0.14) 55%, rgba(15,23,42,0.52) 100%)",
      shirt: "#581C87",
      pants: "#1E1B4B",
      hair: "#1F1918",
      skin: "#EAB696",
      prop: "suitcase"
    },
    "story-job-interview": {
      img: "assets/stories/office.jpg",
      tint: "linear-gradient(125deg, rgba(251,146,60,0.24) 0%, rgba(253,186,116,0.08) 50%, rgba(15,23,42,0.46) 100%)",
      shirt: "#1E293B",
      pants: "#0F172A",
      hair: "#5C3A21",
      skin: "#F5C6A5",
      prop: "folder"
    },
    "story-market": {
      img: "assets/stories/market.jpg",
      tint: "linear-gradient(135deg, rgba(245,158,11,0.22) 0%, rgba(236,72,153,0.12) 50%, rgba(15,23,42,0.55) 100%)",
      shirt: "#FDE68A",
      pants: "#3F6212",
      hair: "#78350F",
      skin: "#F4C29F",
      prop: "camera"
    },
    "story-cafe": {
      img: "assets/stories/cafe.jpg",
      tint: "linear-gradient(135deg, rgba(251,191,36,0.20) 0%, rgba(120,53,15,0.08) 55%, rgba(15,23,42,0.42) 100%)",
      shirt: "#D97706",
      pants: "#44403C",
      hair: "#92400E",
      skin: "#F6CBA8",
      prop: "camera"
    },
    "story-bts": {
      img: "assets/stories/bts.jpg",
      tint: "linear-gradient(125deg, rgba(56,189,248,0.18) 0%, rgba(251,191,36,0.12) 55%, rgba(15,23,42,0.40) 100%)",
      shirt: "#0284C7",
      pants: "#1E293B",
      hair: "#78350F",
      skin: "#F4C29F",
      prop: "folder"
    },
    "story-convenience": {
      img: "assets/stories/convenience.jpg",
      tint: "linear-gradient(135deg, rgba(34,197,94,0.14) 0%, rgba(56,189,248,0.10) 55%, rgba(15,23,42,0.44) 100%)",
      shirt: "#EC4899",
      pants: "#1E293B",
      hair: "#1F1918",
      skin: "#F6CBA8",
      prop: "menu"
    }
  };

  window.LINGO_DATA.getStoryNpcFullBodySvg = function (storyId) {
    var metaMap = window.LINGO_DATA.STORY_SCENES_META || {};
    var raw = metaMap[storyId] || metaMap["story-airport"] || {};
    var cfg = {
      shirt: raw.shirt || "#0F766E",
      pants: raw.pants || "#1E293B",
      hair: raw.hair || "#2D1E17",
      skin: raw.skin || "#F6CBA8",
      prop: raw.prop || "menu"
    };
    var propSvg = "";
    if (cfg.prop === "camera") {
      propSvg = '<rect x="50" y="92" width="20" height="13" rx="3" fill="#1E293B" stroke="#94A3B8" stroke-width="1.2"/><circle cx="60" cy="98.5" r="3.6" fill="#38BDF8"/>';
    } else if (cfg.prop === "folder") {
      propSvg = '<rect x="24" y="94" width="16" height="22" rx="2" fill="#D97706" stroke="#FEF3C7" stroke-width="1"/>';
    } else if (cfg.prop === "menu") {
      propSvg = '<rect x="24" y="92" width="16" height="22" rx="2" fill="#78350F" stroke="#FDE68A" stroke-width="1"/>';
    } else if (cfg.prop === "badge") {
      propSvg = '<rect x="64" y="88" width="9" height="12" rx="2" fill="#14B8A6" stroke="#FFF" stroke-width="1"/>';
    } else if (cfg.prop === "suitcase") {
      propSvg = '<rect x="86" y="122" width="22" height="32" rx="4" fill="#92400E" stroke="#F59E0B" stroke-width="1.3"/><line x1="97" y1="104" x2="97" y2="122" stroke="#CBD5E1" stroke-width="2.5"/>';
    }

    return (
      '<svg class="fullbody-svg" viewBox="0 0 120 172" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="161" rx="28" ry="6" fill="rgba(0,0,0,0.36)"/>' +
      '<g class="walk-leg-l">' +
        '<rect x="46" y="122" width="11" height="34" rx="5" fill="' + cfg.pants + '"/>' +
        '<ellipse cx="52" cy="157" rx="8" ry="4.5" fill="#1E293B"/>' +
      "</g>" +
      '<g class="walk-leg-r">' +
        '<rect x="63" y="122" width="11" height="34" rx="5" fill="' + cfg.pants + '"/>' +
        '<ellipse cx="69" cy="157" rx="8" ry="4.5" fill="#0F172A"/>' +
      "</g>" +
      '<path d="M40 100 L80 100 L78 128 L62 128 L60 114 L58 128 L42 128 Z" fill="' + cfg.pants + '"/>' +
      '<g class="walk-arm-l">' +
        '<path d="M40 82 L30 112" stroke="' + cfg.shirt + '" stroke-width="8" stroke-linecap="round"/>' +
        '<circle cx="29" cy="114" r="4.5" fill="' + cfg.skin + '"/>' +
      "</g>" +
      '<path d="M33 98 C35 80 46 76 60 76 C74 76 85 80 87 98 Z" fill="' + cfg.shirt + '"/>' +
      '<path d="M52 76 L60 85 L68 76" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="2"/>' +
      '<g class="walk-arm-r">' +
        '<path d="M80 82 L90 112" stroke="' + cfg.shirt + '" stroke-width="8" stroke-linecap="round"/>' +
        '<circle cx="91" cy="114" r="4.5" fill="' + cfg.skin + '"/>' +
      "</g>" +
      propSvg +
      '<path d="M54 66 L54 78 Q60 81 66 78 L66 66 Z" fill="' + cfg.skin + '"/>' +
      '<ellipse cx="41" cy="52" rx="3.2" ry="5" fill="' + cfg.skin + '"/>' +
      '<ellipse cx="79" cy="52" rx="3.2" ry="5" fill="' + cfg.skin + '"/>' +
      '<path d="M42 40 C42 28 50 23 60 23 C70 23 78 28 78 40 L76.8 54 C75.8 62.5 67 69 60 70 C53 69 44.2 62.5 43.2 54 Z" fill="' + cfg.skin + '"/>' +
      '<path d="M41 44 C40 27 49 18 60 18 C71 18 80 27 79 44 C76 34 70 29 60 29 C50 29 44 34 41 44 Z" fill="' + cfg.hair + '"/>' +
      '<circle cx="51" cy="50" r="2.6" fill="#1E1815"/><circle cx="69" cy="50" r="2.6" fill="#1E1815"/>' +
      '<circle cx="51.8" cy="49" r="0.9" fill="#FFF"/><circle cx="69.8" cy="49" r="0.9" fill="#FFF"/>' +
      '<path d="M54 60 Q60 64.5 66 60" stroke="#9C5248" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      "</svg>"
    );
  };
})();
