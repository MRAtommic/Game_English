(function () {
  window.LINGO_DATA = window.LINGO_DATA || {};
  window.LINGO_DATA.GRAMMAR_STAGES = (window.LINGO_DATA.GRAMMAR_STAGES || []).concat([
    // =========================================================================
    // TRACK 5: พูดใช้งานจริงทุกวัน — ขอร้อง, ประสบการณ์, ปริมาณ & กริยาวลี (4 stages, 48 ex)
    // =========================================================================
    {
      id: "grammar-E1",
      order: 22,
      track: 5,
      title: "ด่านที่ 22: ประโยคคำสั่ง & ขอร้องแบบสุภาพ (Please / Could you / Let's)",
      subtitle: "สั่งอาหาร ขอความช่วยเหลือ และชวนเพื่อนแบบเป็นมิตรไม่ห้วน",
      color: "#0F766E",
      teach: {
        title: "เปลี่ยนประโยคห้วนๆ ให้สุภาพน่าฟังเหมือนเจ้าของภาษาใน 1 นาที!",
        formulaBlocks: [
          { role: "aux", label: "คำนำสุภาพ", example: "Could you / Please" },
          { role: "v", label: "กริยา V1", example: "help / open" },
          { role: "o", label: "กรรม", example: "me / the window" },
          { role: "prep", label: "ปิดท้าย", example: "please?" }
        ],
        rule: "• <strong>1) คำสั่งตรง (Imperative):</strong> ขึ้นต้นด้วย <strong>V1 เลย ไม่ต้องมีประธาน!</strong> เช่น <code>Open the door.</code> · ห้ามทำใช้ <code>Don't + V1</code> เช่น <code>Don't forget your key.</code><br>• <strong>2) ทำให้สุภาพ:</strong> เติม <code>Please</code> หน้าหรือท้ายประโยค เช่น <code>Please sit down.</code><br>• <strong>3) ขอร้อง / สั่งอาหารสุภาพมาก:</strong> ใช้ <code>Could you + V1...?</code> (ช่วย...หน่อยได้ไหม) หรือ <code>Can I have..., please?</code> (ขอ...หน่อยครับ)<br>• <strong>4) ชวนเพื่อนทำด้วยกัน:</strong> ใช้ <code>Let's + V1</code> เช่น <code>Let's take a break.</code>",
        thVsEn: [
          {
            thaiLiteral: "ฉันเอาอันนี้ (ตรงเกินไปในร้านอาหาร)",
            wrongEn: "Give me water.",
            rightEn: "Can I have some water, please?",
            why: "ในร้านอาหาร/คาเฟ่ใช้ Can I have / Could I get จะสุภาพกว่ามากครับ"
          },
          {
            thaiLiteral: "คุณช่วยฉันหน่อยได้ไหม (เผลอใส่ to)",
            wrongEn: "Could you to help me?",
            rightEn: "Could you help me, please?",
            why: "หลัง Could you / Can you ใช้ V1 เลย ห้ามใส่ to!"
          },
          {
            thaiLiteral: "อย่าลืมนะ (ใช้ not เฉยๆ)",
            wrongEn: "Not forget your bag.",
            rightEn: "Don't forget your bag.",
            why: "ประโยคห้ามต้องขึ้นต้นด้วย Don't + V1 เสมอ"
          }
        ],
        traps: [
          "ประโยคคำสั่งไม่ต้องมี 'You' นำหน้า (พูดว่า 'Sit down' ไม่ใช่ 'You sit down')",
          "หลัง Let's ต้องตามด้วย V1 เลย (Let's go ✅ ไม่ใช่ Let's going ❌)",
          "คำขอร้องที่สุภาพขึ้นอีกขั้นใช้ 'Would you like...?' เวลาเสนอของให้คนอื่น"
        ],
        table: [
          ["จุดประสงค์", "โครงสร้าง", "ตัวอย่าง"],
          ["บอก/สั่งสุภาพ", "Please + V1", "Please wait here."],
          ["ห้าม/เตือน", "Don't + V1", "Don't touch that."],
          ["ขอความช่วยเหลือ", "Could you + V1...?", "Could you repeat that?"],
          ["สั่งของ/อาหาร", "Can I have..., please?", "Can I have a menu, please?"],
          ["ชวนเพื่อน", "Let's + V1", "Let's eat lunch."]
        ],
        vocabList: [
          { word: "Please", phonetic: "พลีส", meaning: "กรุณา / หน่อยครับ" },
          { word: "Could you", phonetic: "คูด ยู", meaning: "ช่วย...หน่อยได้ไหม" },
          { word: "Can I have", phonetic: "แคน ไอ แฮฟ", meaning: "ขอ...หน่อยได้ไหม" },
          { word: "Would you like", phonetic: "วูด ยู ไลก์", meaning: "คุณรับ...ไหมครับ" },
          { word: "Let's", phonetic: "เลทส์", meaning: "ไป...กันเถอะ" },
          { word: "Don't forget", phonetic: "โดนท์ ฟอร์-เก็ท", meaning: "อย่าลืมนะ" },
          { word: "Repeat", phonetic: "รี-พีท", meaning: "พูดซ้ำอีกครั้ง" },
          { word: "Break", phonetic: "เบรก", meaning: "พักเบรก" }
        ],
        examples: [
          { en: "Could you speak slowly, please?", th: "ช่วยพูดช้าๆ หน่อยได้ไหมครับ?", sit: "ฟังไม่ทัน" },
          { en: "Don't worry about it.", th: "ไม่ต้องกังวลเรื่องนั้นนะ", sit: "ปลอบใจเพื่อน" },
          { en: "Let's meet at seven.", th: "เจอกันตอนหนึ่งทุ่มนะ", sit: "นัดเพื่อน" }
        ]
      },
      exercises: [
        { type: "grammar-mc", sit: "สั่งน้ำอย่างสุภาพ", q: "ข้อใดสุภาพและเป็นธรรมชาติที่สุดในร้านอาหาร?", qTh: "เลือกประโยคสั่งน้ำแบบเจ้าของภาษา", options: ["Give me water.", "I want water now.", "Can I have some water, please?", "Water to me."], answer: 2, explain: "Can I have / Could I get + ของ + please? เป็นประโยคทองที่ใช้ได้ทุกที่" },
        { type: "grammar-mc", sit: "ประโยคเตือนไม่ให้ลืม", q: "____ forget your passport at the hotel.", qTh: "อย่าลืมหนังสือเดินทางไว้ที่โรงแรมนะ", options: ["Not", "No", "Don't", "Doesn't"], answer: 2, explain: "ประโยคห้าม/เตือนขึ้นต้นด้วย Don't + V1 เสมอ" },
        { type: "grammar-mc", sit: "ขอความช่วยเหลือสุภาพ", q: "Could you ____ me open this bottle?", qTh: "หลัง Could you ใช้กริยารูปใด?", options: ["to help", "helping", "helps", "help"], answer: 3, explain: "หลัง Could you / Can you ใช้ V1 เลย ไม่ต้องใส่ to" },
        { type: "grammar-mc", sit: "ชวนเพื่อนพักกินกาแฟ", q: "We are tired. Let's ____ a short break.", qTh: "หลัง Let's ตามด้วย V1", options: ["take", "taking", "to take", "takes"], answer: 0, explain: "Let's + V1 → Let's take a short break." },
        { type: "grammar-mc", sit: "เสนอเครื่องดื่มให้แขก", q: "____ you like some iced tea?", qTh: "คุณรับชาเย็นไหมครับ?", options: ["Do", "Would", "Are", "Can"], answer: 1, explain: "Would you like...? เป็นรูปสุภาพมากสำหรับถาม/เสนอให้แขก" },
        { type: "grammar-mc", sit: "บอกให้พูดซ้ำ", q: "Sorry, could you ____ that again?", qTh: "ขอโทษครับ ช่วยพูดอีกครั้งได้ไหม?", options: ["say", "to say", "saying", "says"], answer: 0, explain: "could you + V1 (say) → could you say that again?" },
        { type: "sentence", sentence: { words: ["Please", "open", "the", "window"], distractors: ["you", "opening"], th: "กรุณาเปิดหน้าต่างหน่อยครับ", pattern: "Please + V1 (open) + the window", explain: "ประโยคคำสั่งสุภาพไม่ต้องมี you นำหน้า" } },
        { type: "sentence", sentence: { words: ["Could", "you", "help", "me", "please"], distractors: ["to", "helps"], th: "คุณช่วยฉันหน่อยได้ไหมครับ", pattern: "Could you + V1 (help) + me + please", explain: "หลัง Could you ใช้ help (V1) ไม่ใส่ to" } },
        { type: "sentence", sentence: { words: ["Can", "I", "have", "a", "menu"], distractors: ["am", "menus"], th: "ขอเมนูหน่อยได้ไหมครับ", pattern: "Can I have + a menu", explain: "ประโยคสุภาพยอดฮิตสำหรับร้านอาหาร" } },
        { type: "sentence", sentence: { words: ["Don't", "forget", "your", "umbrella"], distractors: ["not", "forgets"], th: "อย่าลืมร่มของคุณนะ", pattern: "Don't + V1 (forget) + your umbrella", explain: "ห้าม/เตือนใช้ Don't ขึ้นต้นเสมอ" } },
        { type: "sentence", sentence: { words: ["Let's", "take", "a", "taxi", "home"], distractors: ["taking", "to"], th: "เรานั่งแท็กซี่กลับบ้านกันเถอะ", pattern: "Let's + V1 (take) + a taxi + home", explain: "Let's ตามด้วย V1 เลย" } },
        { type: "sentence", sentence: { words: ["Would", "you", "like", "some", "coffee"], distractors: ["do", "liking"], th: "คุณรับกาแฟสักแก้วไหมครับ", pattern: "Would you like + some coffee", explain: "ใช้ some ในคำถามที่เป็นการเสนออย่างสุภาพ" } }
      ]
    },
    {
      id: "grammar-E2",
      order: 23,
      track: 5,
      title: "ด่านที่ 23: เล่าประสบการณ์ & ทำเสร็จแล้ว (Present Perfect: have/has + V3)",
      subtitle: "ถาม 'เคย...ไหม', บอก 'ทำเสร็จแล้ว/ยังไม่ได้ทำ' และ 'มานานแค่ไหน'",
      color: "#0284C7",
      teach: {
        title: "3 ประโยค Present Perfect ที่ฝรั่งพูดทุกวัน (ไม่ต้องท่องชื่อเทนส์ก็ใช้เป็น!)",
        formulaBlocks: [
          { role: "s", label: "ประธาน", example: "I / She" },
          { role: "aux", label: "have / has", example: "have / has" },
          { role: "v", label: "กริยา V3", example: "finished / been" },
          { role: "adv", label: "คำบอกใบ้", example: "already / yet / ever" }
        ],
        rule: "• <strong>สูตรหลัก:</strong> <code>I/You/We/They + have + V3</code> | <code>He/She/It + has + V3</code><br>• <strong>1) เคย / ไม่เคย (ประสบการณ์):</strong> <code>Have you ever been to Japan?</code> / <code>I have never tried it.</code><br>• <strong>2) เสร็จแล้ว / ยังไม่เสร็จ:</strong> <code>I have already eaten.</code> (already = แล้ว) / <code>I haven't finished yet.</code> (yet = ยัง — วางท้ายประโยค!)<br>• <strong>3) ทำมานานแค่ไหน:</strong> <code>for + ระยะเวลา</code> (for 2 years) | <code>since + จุดเริ่มต้น</code> (since 2022)",
        thVsEn: [
          {
            thaiLiteral: "ฉันกินข้าวแล้ว (เอา already วางผิด / ลืม have)",
            wrongEn: "I eat already.",
            rightEn: "I have already eaten.",
            why: "บอกสิ่งที่ทำเสร็จแล้วใช้ have/has + V3 + already"
          },
          {
            thaiLiteral: "ฉันอยู่ที่นี่มาตั้งแต่ 2 ปี (สับสน for / since)",
            wrongEn: "I have lived here since 2 years.",
            rightEn: "I have lived here for 2 years.",
            why: "2 years เป็น 'ระยะเวลา' ต้องใช้ for (since ใช้กับปี/วัน/จุดเริ่มต้น)"
          },
          {
            thaiLiteral: "คุณเคยไปญี่ปุ่นไหม (ใช้ go แทน been)",
            wrongEn: "Have you ever went to Japan?",
            rightEn: "Have you ever been to Japan?",
            why: "เคยไปมาแล้ว (และกลับมาแล้ว) ใช้ have been to เสมอ!"
          }
        ],
        traps: [
          "yet ใช้ในประโยคปฏิเสธ/คำถาม และวางท้ายประโยคเท่านั้น (haven't finished yet)",
          "ถ้าบอกเวลาอดีตชัดเจน เช่น yesterday / last year ให้ใช้ Past Simple (V2) ห้ามใช้ have + V3!",
          "He / She / It ต้องเปลี่ยนจาก have เป็น has ทุกครั้ง"
        ],
        table: [
          ["ความหมาย", "คำบอกใบ้", "ตัวอย่าง"],
          ["เคย...ไหม?", "ever", "Have you ever tried sushi?"],
          ["ไม่เคย", "never", "I have never seen snow."],
          ["ทำแล้ว", "already", "She has already left."],
          ["ยังไม่เสร็จ", "yet", "I haven't slept yet."],
          ["ระยะเวลา / ตั้งแต่", "for / since", "for 3 days / since Monday"]
        ],
        vocabList: [
          { word: "Have been to", phonetic: "แฮฟ บีน ทู", meaning: "เคยไป (แล้วกลับมา)" },
          { word: "Ever", phonetic: "เอฟ-เวอร์", meaning: "เคย (ในคำถาม)" },
          { word: "Never", phonetic: "เนฟ-เวอร์", meaning: "ไม่เคย" },
          { word: "Already", phonetic: "ออล-เรด-ดี้", meaning: "เรียบร้อยแล้ว" },
          { word: "Yet", phonetic: "เย็ท", meaning: "ยัง (ท้ายประโยค)" },
          { word: "Finished", phonetic: "ฟิน-นิชท์", meaning: "ทำเสร็จแล้ว (V3)" },
          { word: "For", phonetic: "ฟอร์", meaning: "เป็นเวลา (ระยะเวลา)" },
          { word: "Since", phonetic: "ซินส์", meaning: "ตั้งแต่ (จุดเริ่มต้น)" }
        ],
        examples: [
          { en: "Have you eaten yet?", th: "คุณกินข้าวหรือยัง?", sit: "ทักทายถามไถ่ประจำวัน" },
          { en: "I have already sent the file.", th: "ฉันส่งไฟล์ไปแล้วเรียบร้อยครับ", sit: "คุยงานในออฟฟิศ" },
          { en: "We have known each other for 5 years.", th: "เรารู้จักกันมา 5 ปีแล้ว", sit: "เล่าความสัมพันธ์" }
        ]
      },
      exercises: [
        { type: "grammar-mc", sit: "ถามว่าเคยไปญี่ปุ่นไหม", q: "Have you ever ____ to Japan?", qTh: "เคยไปมาแล้วใช้คำใด?", options: ["go", "went", "been", "going"], answer: 2, explain: "ถามประสบการณ์เคยไปที่ไหน ใช้ Have you ever been to...?" },
        { type: "grammar-mc", sit: "เลือก for หรือ since", q: "She has worked here ____ three years.", qTh: "three years เป็นระยะเวลา", options: ["since", "for", "from", "at"], answer: 1, explain: "ระยะเวลา (three years) ใช้ for · จุดเริ่มต้น (2023) ใช้ since" },
        { type: "grammar-mc", sit: "เลือกใช้ has กับประธานเอกพจน์", q: "He ____ already finished his lunch.", qTh: "ประธานคือ He", options: ["have", "is", "has", "did"], answer: 2, explain: "He/She/It ใช้คู่กับ has + V3" },
        { type: "grammar-mc", sit: "บอกยังไม่ได้ทำ", q: "I haven't replied to the email ____.", qTh: "ยังไม่ได้ตอบอีเมลเลย (วางท้ายประโยค)", options: ["already", "ever", "yet", "never"], answer: 2, explain: "ประโยคปฏิเสธวาง yet ไว้ท้ายประโยค" },
        { type: "grammar-mc", sit: "บอกไม่เคยเห็น", q: "I have ____ seen snow in my life.", qTh: "ฉันไม่เคยเห็นหิมะในชีวิตเลย", options: ["ever", "never", "yet", "did"], answer: 1, explain: "never แปลว่าไม่เคย ใช้คู่กับประโยคบอกเล่า have + never + V3" },
        { type: "grammar-mc", sit: "แยกกับดักอดีตชัด vs Present Perfect", q: "I ____ that movie yesterday.", qTh: "มีคำว่า yesterday ชัดเจน!", options: ["have seen", "saw", "has seen", "seen"], answer: 1, explain: "มีเวลาอดีตชัดเจน (yesterday) ต้องใช้ Past Simple (saw) เท่านั้น" },
        { type: "sentence", sentence: { words: ["I", "have", "already", "eaten", "lunch"], distractors: ["has", "eat"], th: "ฉันกินข้าวกลางวันเรียบร้อยแล้ว", pattern: "I + have + already + V3 (eaten) + lunch", explain: "already วางระหว่าง have และ V3" } },
        { type: "sentence", sentence: { words: ["Have", "you", "ever", "tried", "sushi"], distractors: ["did", "try"], th: "คุณเคยลองกินซูชิไหม", pattern: "Have you ever + V3 (tried) + sushi", explain: "ถามประสบการณ์ใช้ Have you ever + V3" } },
        { type: "sentence", sentence: { words: ["She", "has", "not", "called", "yet"], distractors: ["have", "already"], th: "เธอยังไม่ได้โทรมาเลย", pattern: "She + has not + V3 (called) + yet", explain: "ประธาน She ใช้ has และวาง yet ท้ายประโยค" } },
        { type: "sentence", sentence: { words: ["We", "have", "lived", "here", "for", "two", "years"], distractors: ["since", "lives"], th: "พวกเราอาศัยอยู่ที่นี่มา 2 ปีแล้ว", pattern: "We + have lived + here + for two years", explain: "two years เป็นระยะเวลา ใช้ for" } },
        { type: "sentence", sentence: { words: ["He", "has", "worked", "here", "since", "Monday"], distractors: ["for", "have"], th: "เขาทำงานที่นี่มาตั้งแต่วันจันทร์", pattern: "He + has worked + here + since Monday", explain: "Monday เป็นจุดเริ่มต้น ใช้ since" } },
        { type: "sentence", sentence: { words: ["I", "have", "never", "been", "to", "London"], distractors: ["went", "has"], th: "ฉันไม่เคยไปลอนดอนมาก่อน", pattern: "I + have never been + to + London", explain: "เคย/ไม่เคยไป ใช้ have (never) been to" } }
      ]
    },
    {
      id: "grammar-E3",
      order: 24,
      track: 5,
      title: "ด่านที่ 24: นับได้ vs นับไม่ได้ & คำบอกปริมาณ (some / any / much / many)",
      subtitle: "ซื้อของ สั่งอาหาร และถามราคาให้เป๊ะ ไม่เติม -s มั่วกับน้ำ/เงิน/เวลา",
      color: "#D97706",
      teach: {
        title: "แยกให้ออกระหว่าง 'นับเป็นชิ้นได้' กับ 'นับไม่ได้' พูดเป๊ะทันที!",
        formulaBlocks: [
          { role: "adj", label: "คำบอกปริมาณ", example: "some / any / much / many" },
          { role: "o", label: "คำนาม", example: "water / apples / money" }
        ],
        rule: "• <strong>1) นับได้พหูพจน์ (เติม -s):</strong> apples, friends, chairs → ใช้ <code>many / a few</code><br>• <strong>2) นับไม่ได้ (ห้ามเติม -s!):</strong> water, coffee, rice, money, time, information → ใช้ <code>much / a little</code><br>• <strong>3) ตัวช่วยสารพัดนึก <code>a lot of</code>:</strong> ใช้ได้กับ <strong>ทั้งนับได้และนับไม่ได้!</strong> (a lot of water / a lot of friends)<br>• <strong>4) <code>some</code> vs <code>any</code>:</strong><br>- <code>some</code>: ประโยคบอกเล่า & คำถามขอร้อง/เสนอ (<code>I have some cash.</code> / <code>Can I have some coffee?</code>)<br>- <code>any</code>: ประโยคปฏิเสธ & คำถามทั่วไป (<code>Do you have any questions?</code> / <code>I don't have any time.</code>)",
        thVsEn: [
          {
            thaiLiteral: "ฉันไม่มีเงินเลย (ใช้ no กับ have หรือ some ในปฏิเสธ)",
            wrongEn: "I don't have some money.",
            rightEn: "I don't have any money.",
            why: "ประโยคปฏิเสธต้องใช้ any แทน some เสมอครับ"
          },
          {
            thaiLiteral: "น้ำหลายๆ / เงินหลายๆ (เติม -s นามนับไม่ได้)",
            wrongEn: "How many moneys do you need?",
            rightEn: "How much money do you need?",
            why: "money / water / time เป็นนามนับไม่ได้ ห้ามเติม -s และต้องใช้ How much!"
          },
          {
            thaiLiteral: "ข้อมูลหลายอัน (เติม -s information)",
            wrongEn: "I need many informations.",
            rightEn: "I need a lot of information.",
            why: "information นับไม่ได้ ไม่มีรูปพหูพจน์ ใช้ a lot of หรือ much"
          }
        ],
        traps: [
          "How much...? ใช้ถาม 'ราคา' และ 'ปริมาณนามนับไม่ได้' เช่น How much is this? / How much water?",
          "How many...? ใช้ถาม 'จำนวนชิ้นที่นับได้' เช่น How many tickets do you want?",
          "a few (มีนิดหน่อย-นับได้) vs a little (มีนิดหน่อย-นับไม่ได้)"
        ],
        table: [
          ["คำบอกปริมาณ", "ใช้กับ", "ตัวอย่าง"],
          ["many / a few", "นับได้พหูพจน์ (-s)", "many people, a few days"],
          ["much / a little", "นับไม่ได้ (ไม่เติม -s)", "much time, a little sugar"],
          ["a lot of", "ได้ทั้งคู่ (ปลอดภัยสุด!)", "a lot of water / books"],
          ["some", "บอกเล่า / ขอร้องสุภาพ", "some rice, Can I have some...?"],
          ["any", "ปฏิเสธ / คำถามทั่วไป", "not any milk, any questions?"]
        ],
        vocabList: [
          { word: "Some", phonetic: "ซัม", meaning: "บ้าง/จำนวนหนึ่ง (บอกเล่า)" },
          { word: "Any", phonetic: "เอ-นี่", meaning: "บ้างไหม/เลย (คำถาม/ปฏิเสธ)" },
          { word: "How much", phonetic: "ฮาว มัช", meaning: "เท่าไร (ราคา/นับไม่ได้)" },
          { word: "How many", phonetic: "ฮาว เม-นี่", meaning: "กี่ชิ้น/กี่คน (นับได้)" },
          { word: "A lot of", phonetic: "อะ ลอท ออฟ", meaning: "เยอะมาก (ใช้ได้ทั้งคู่)" },
          { word: "A few", phonetic: "อะ ฟิว", meaning: "นิดหน่อย (นับได้)" },
          { word: "A little", phonetic: "อะ ลิท-เทิล", meaning: "นิดหน่อย (นับไม่ได้)" },
          { word: "Information", phonetic: "อิน-ฟอร์-เม-ชั่น", meaning: "ข้อมูล (นับไม่ได้)" }
        ],
        examples: [
          { en: "Do you have any questions?", th: "คุณมีคำถามอะไรไหมครับ?", sit: "จบพรีเซนต์/คุยงาน" },
          { en: "Just a little sugar, please.", th: "ขอน้ำตาลแค่นิดเดียวนะครับ", sit: "สั่งเครื่องดื่ม" },
          { en: "How many tickets do you need?", th: "คุณต้องการตั๋วกี่ใบครับ?", sit: "ซื้อตั๋ว" }
        ]
      },
      exercises: [
        { type: "grammar-mc", sit: "ถามจำนวนคนที่มา", q: "How ____ people are coming tonight?", qTh: "people นับจำนวนคนได้", options: ["much", "many", "little", "any"], answer: 1, explain: "people เป็นนามนับได้พหูพจน์ ใช้ How many" },
        { type: "grammar-mc", sit: "ถามราคาของ", q: "How ____ is this iced latte?", qTh: "ถามราคาสินค้า", options: ["many", "much", "few", "some"], answer: 1, explain: "ถามราคาใช้ How much is...? เสมอ" },
        { type: "grammar-mc", sit: "บอกไม่มีเวลาว่างเลย", q: "Sorry, I don't have ____ time today.", qTh: "ประโยคปฏิเสธ", options: ["some", "many", "any", "a few"], answer: 2, explain: "ประโยคปฏิเสธใช้ any → don't have any time" },
        { type: "grammar-mc", sit: "ขอน้ำตาลนิดหน่อย", q: "Please put a ____ sugar in my tea.", qTh: "sugar (น้ำตาล) นับไม่ได้", options: ["few", "many", "little", "any"], answer: 2, explain: "นามนับไม่ได้ (sugar) ใช้ a little แปลว่านิดหน่อย" },
        { type: "grammar-mc", sit: "แก้กับดักนามนับไม่ได้", q: "ข้อใดพูดถูกหลักที่สุด?", qTh: "information เป็นนามนับไม่ได้", options: ["many informations", "a lot of information", "a few information", "three informations"], answer: 1, explain: "information นับไม่ได้ ห้ามเติม -s ใช้ a lot of information" },
        { type: "grammar-mc", sit: "ถามคำถามปิดท้ายพรีเซนต์", q: "Do you have ____ questions for me?", qTh: "ประโยคคำถามทั่วไป", options: ["some", "any", "much", "a little"], answer: 1, explain: "คำถามทั่วไปใช้ any → Do you have any questions?" },
        { type: "sentence", sentence: { words: ["I", "don't", "have", "any", "cash"], distractors: ["some", "many"], th: "ฉันไม่มีเงินสดเลย", pattern: "I + don't have + any + cash", explain: "ปฏิเสธใช้ any แทน some" } },
        { type: "sentence", sentence: { words: ["How", "many", "apples", "do", "you", "want"], distractors: ["much", "apple"], th: "คุณต้องการแอปเปิ้ลกี่ลูก", pattern: "How many + apples + do you want", explain: "apples นับได้พหูพจน์ ใช้ How many" } },
        { type: "sentence", sentence: { words: ["There", "is", "a", "lot", "of", "water"], distractors: ["many", "waters"], th: "มีน้ำอยู่เยอะมาก", pattern: "There is + a lot of + water", explain: "water นับไม่ได้ ใช้ is และไม่เติม -s" } },
        { type: "sentence", sentence: { words: ["We", "need", "a", "few", "more", "minutes"], distractors: ["little", "minute"], th: "พวกเราต้องการเวลาเพิ่มอีกไม่กี่นาที", pattern: "We need + a few + more minutes", explain: "minutes นับได้พหูพจน์ ใช้ a few" } },
        { type: "sentence", sentence: { words: ["She", "drinks", "a", "little", "coffee", "every", "day"], distractors: ["few", "coffees"], th: "เธอดื่มกาแฟวันละนิดหน่อย", pattern: "She drinks + a little + coffee + every day", explain: "coffee (ของเหลว) ใช้ a little" } },
        { type: "sentence", sentence: { words: ["Do", "you", "have", "any", "questions"], distractors: ["some", "much"], th: "คุณมีคำถามอะไรไหม", pattern: "Do you have + any + questions", explain: "คำถามทั่วไปใช้ any + พหูพจน์" } }
      ]
    },
    {
      id: "grammar-E4",
      order: 25,
      track: 5,
      title: "ด่านที่ 25: กริยาวลีใช้ทุกวัน & การตอบสั้นธรรมชาติ (Phrasal Verbs & Short Answers)",
      subtitle: "12 กริยาวลีฮิตในชีวิตจริง + วิธีตอบรับ-ปฏิเสธสั้นๆ แบบเจ้าของภาษา",
      color: "#7C3AED",
      teach: {
        title: "พูดสั้น กระชับ เป็นธรรมชาติเหมือนคนใช้จริงทุกวัน!",
        formulaBlocks: [
          { role: "s", label: "ประธาน", example: "I" },
          { role: "v", label: "กริยา + บุพบท", example: "turn off / look for" },
          { role: "o", label: "กรรม", example: "the light / my phone" }
        ],
        rule: "• <strong>1) กริยาวลี (Phrasal Verbs) ใช้ทุกวัน:</strong><br>- <code>wake up</code> (ตื่นนอน/ลืมตา) · <code>get up</code> (ลุกจากเตียง)<br>- <code>turn on / turn off</code> (เปิด / ปิด ไฟหรืออุปกรณ์)<br>- <code>put on / take off</code> (สวมใส่ / ถอดออก)<br>- <code>look for</code> (ตามหา) · <code>pick up</code> (ไปรับ/หยิบ) · <code>hang out</code> (ไปเที่ยว/ชิลกับเพื่อน)<br>- <code>run out of</code> (ของหมด!) · <code>give up</code> (ยอมแพ้) · <code>find out</code> (รู้ความจริง/หาคำตอบ)<br>• <strong>2) ตอบสั้นแบบธรรมชาติ (ไม่ต้องพูดยาว!):</strong><br>- ถามด้วย <code>Do you...?</code> → ตอบ <code>Yes, I do. / No, I don't.</code><br>- ถามด้วย <code>Are you...?</code> → ตอบ <code>Yes, I am. / No, I'm not.</code><br>- เห็นด้วยกับบอกเล่า → <code>Me too!</code> | เห็นด้วยกับปฏิเสธ → <code>Me neither!</code>",
        thVsEn: [
          {
            thaiLiteral: "ฉันไม่ชอบเหมือนกัน (พูด Me too กับประโยคปฏิเสธ!)",
            wrongEn: "A: I don't like spicy food. B: Me too!",
            rightEn: "A: I don't like spicy food. B: Me neither!",
            why: "เห็นด้วยกับประโยคปฏิเสธ (don't/not) ต้องใช้ Me neither!"
          },
          {
            thaiLiteral: "กรุณาปิดแอร์ (ใช้ close กับไฟฟ้า)",
            wrongEn: "Please close the air-con.",
            rightEn: "Please turn off the air-con.",
            why: "เครื่องใช้ไฟฟ้าทุกชนิดใช้ turn on (เปิด) / turn off (ปิด)"
          },
          {
            thaiLiteral: "คุณว่างไหม? ใช่ฉันว่าง (ตอบ Yes, I do ผิดกริยา!)",
            wrongEn: "A: Are you free? B: Yes, I do.",
            rightEn: "A: Are you free? B: Yes, I am.",
            why: "ถามขึ้นต้นด้วยตัวไหน ให้ตอบกลับด้วยตัวนั้น (Are you → I am)"
          }
        ],
        traps: [
          "ห้ามตอบ 'Yes, I do' เมื่อคำถามขึ้นต้นด้วย Are / Is / Can / Did — ต้องจับคู่ตัวขึ้นต้นให้ตรง!",
          "ใส่กรรมที่เป็นคำสรรพนาม (it / them) ต้องวางไว้ 'ตรงกลาง' กริยาวลีแยกได้ เช่น Turn it off. ✅ (ไม่ใช่ Turn off it. ❌)",
          "run out of + ของ = ของหมด เช่น We ran out of milk."
        ],
        table: [
          ["คำถาม / ประโยค", "ตอบสั้นที่ถูก", "ความหมาย"],
          ["Do you like coffee?", "Yes, I do. / No, I don't.", "ชอบ / ไม่ชอบ"],
          ["Are you ready?", "Yes, I am. / No, I'm not.", "พร้อม / ยังไม่พร้อม"],
          ["Did you sleep well?", "Yes, I did. / No, I didn't.", "หลับดี / ไม่ดี"],
          ["I love Thai food.", "Me too!", "ฉันก็เหมือนกัน"],
          ["I'm not hungry.", "Me neither!", "ฉันก็เหมือนกัน (ปฏิเสธ)"]
        ],
        vocabList: [
          { word: "Turn on / off", phonetic: "เทิร์น ออน / ออฟ", meaning: "เปิด / ปิด (ไฟ/เครื่องใช้)" },
          { word: "Look for", phonetic: "ลุค ฟอร์", meaning: "ตามหา" },
          { word: "Put on", phonetic: "พุท ออน", meaning: "สวมใส่" },
          { word: "Take off", phonetic: "เทค ออฟ", meaning: "ถอดออก / เครื่องบินขึ้น" },
          { word: "Pick up", phonetic: "พิค อัพ", meaning: "ไปรับ / หยิบขึ้น" },
          { word: "Run out of", phonetic: "รัน เอาท์ ออฟ", meaning: "หมดแล้ว" },
          { word: "Hang out", phonetic: "แฮง เอาท์", meaning: "ไปเจอ/ชิลกับเพื่อน" },
          { word: "Me neither", phonetic: "มี นี-เธอร์", meaning: "ฉันก็เหมือนกัน (ปฏิเสธ)" }
        ],
        examples: [
          { en: "I'm looking for my keys.", th: "ฉันกำลังตามหากุญแจอยู่", sit: "ของหาย" },
          { en: "We ran out of coffee.", th: "กาแฟของเราหมดแล้ว", sit: "ในบ้าน/ออฟฟิศ" },
          { en: "Please turn it off before leaving.", th: "กรุณาปิดมันก่อนออกนะ", sit: "กรรม it อยู่ตรงกลาง" }
        ]
      },
      exercises: [
        { type: "grammar-mc", sit: "ตามหาโทรศัพท์", q: "I am ____ my phone. Have you seen it?", qTh: "กำลังตามหาใช้กริยาวลีใด?", options: ["looking at", "looking for", "turning on", "putting on"], answer: 1, explain: "look for แปลว่าตามหา (look at = มองดู)" },
        { type: "grammar-mc", sit: "เห็นด้วยกับประโยคปฏิเสธ", q: "A: I don't eat pork.  B: ____", qTh: "ฉันก็ไม่กินเหมือนกัน", options: ["Me too!", "Me neither!", "Yes, I do.", "Yes, I am."], answer: 1, explain: "เห็นด้วยกับประโยคปฏิเสธ (don't) ใช้ Me neither!" },
        { type: "grammar-mc", sit: "ตอบสั้นให้ตรงคำถาม", q: "A: Are you ready to order?  B: ____", qTh: "พร้อมแล้วครับ", options: ["Yes, I do.", "Yes, I did.", "Yes, I am.", "Yes, I can."], answer: 2, explain: "คำถามขึ้นต้นด้วย Are you ต้องตอบด้วย Yes, I am." },
        { type: "grammar-mc", sit: "วางตำแหน่งกรรม it ในกริยาวลี", q: "ข้อใดพูดว่า 'ช่วยปิดมันหน่อย' ได้ถูกต้อง?", qTh: "turn off + it", options: ["Turn off it.", "Turn it off.", "Close it off.", "Off turn it."], answer: 1, explain: "กรรมที่เป็น it / them ต้องวางไว้ตรงกลางระหว่าง turn และ off → Turn it off." },
        { type: "grammar-mc", sit: "บอกว่าของหมด", q: "Oh no, we ____ out of milk!", qTh: "นมหมดแล้ว!", options: ["went", "ran", "got", "took"], answer: 1, explain: "run/ran out of + สิ่งของ แปลว่าหมด" },
        { type: "grammar-mc", sit: "ถอดรองเท้าก่อนเข้าบ้าน", q: "Please ____ your shoes at the door.", qTh: "ถอดออกใช้กริยาวลีใด?", options: ["put on", "take off", "wake up", "give up"], answer: 1, explain: "take off = ถอดออก (put on = สวมใส่)" },
        { type: "sentence", sentence: { words: ["I", "am", "looking", "for", "my", "keys"], distractors: ["at", "look"], th: "ฉันกำลังตามหากุญแจของฉันอยู่", pattern: "I am + looking for + my keys", explain: "look for แปลว่าตามหา" } },
        { type: "sentence", sentence: { words: ["Please", "turn", "off", "the", "lights"], distractors: ["close", "turning"], th: "กรุณาปิดไฟหน่อยครับ", pattern: "Please + turn off + the lights", explain: "ปิดไฟ/อุปกรณ์ไฟฟ้าใช้ turn off" } },
        { type: "sentence", sentence: { words: ["We", "ran", "out", "of", "coffee"], distractors: ["went", "from"], th: "กาแฟของพวกเราหมดแล้ว", pattern: "We + ran out of + coffee", explain: "run out of แปลว่าของหมด" } },
        { type: "sentence", sentence: { words: ["Don't", "give", "up", "keep", "trying"], distractors: ["giving", "off"], th: "อย่ายอมแพ้นะ พยายามต่อไป", pattern: "Don't give up + keep trying", explain: "give up แปลว่ายอมแพ้" } },
        { type: "sentence", sentence: { words: ["Let's", "hang", "out", "this", "weekend"], distractors: ["hanging", "in"], th: "สุดสัปดาห์นี้ไปเจอกัน/เที่ยวกันเถอะ", pattern: "Let's + hang out + this weekend", explain: "hang out แปลว่าออกไปชิลกับเพื่อน" } },
        { type: "sentence", sentence: { words: ["Please", "turn", "it", "down", "a", "bit"], distractors: ["off", "turning"], th: "ช่วยเบาเสียงลงหน่อยนะครับ", pattern: "Please + turn + it + down + a bit", explain: "กรรม it วางตรงกลางระหว่าง turn และ down" } }
      ]
    }
  ]);
})();
