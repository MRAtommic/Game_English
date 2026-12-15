(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  DATA.TOEIC_BOOTCAMP = {
    title: "เส้นทางปูพื้นฐานพิชิต TOEIC (650–850+)",
    subtitle: "8 ด่านยาวแบบครบวงจร ตั้งแต่รู้จักโครงสร้างข้อสอบ ETS 200 ข้อ → เจาะครบ Part 1–7 ศัพท์ธุรกิจออกสอบจริง กับดักการฟัง และสูตรทำทันเวลา 120 นาที",
    overviewTable: [
      { part: "Part 1", name: "Photographs (ฟังบรรยายภาพ)", count: "6 ข้อ", skill: "Listening", tip: "แยก Active (is V-ing) vs Passive (is being V3)" },
      { part: "Part 2", name: "Question–Response (ถาม–ตอบ)", count: "25 ข้อ", skill: "Listening", tip: "จับคำถาม 3 คำแรก + ระวังคำพ้องเสียง" },
      { part: "Part 3", name: "Conversations (บทสนทนา)", count: "39 ข้อ", skill: "Listening", tip: "อ่านคำถาม 3 ข้อล่วงหน้าก่อนเทปเริ่ม" },
      { part: "Part 4", name: "Short Talks (ประกาศ/Voicemail)", count: "30 ข้อ", skill: "Listening", tip: "จับบริบทสถานที่ + คำแปลงความหมาย (Paraphrase)" },
      { part: "Part 5", name: "Incomplete Sentences", count: "30 ข้อ", skill: "Reading", tip: "คุมเวลาไม่เกิน 12 นาที ใช้สูตร Suffix ไม่ต้องแปลทุกคำ" },
      { part: "Part 6", name: "Text Completion (เติมอีเมล)", count: "16 ข้อ", skill: "Reading", tip: "คุมเวลา 8 นาที อ่านประโยคหน้า–หลังจุดเติม" },
      { part: "Part 7", name: "Reading Comprehension", count: "54 ข้อ", skill: "Reading", tip: "คุมเวลา 55 นาที อ่าน Subject + คำถามก่อนสแกน" }
    ],
    stages: [
      // =====================================================================
      // STAGE 1: TOEIC BLUEPRINT & 120-MIN TIME STRATEGY
      // =====================================================================
      {
        id: "toeic-bc-1",
        order: 1,
        badge: "ด่าน 1 • ปฐมนิเทศ TOEIC",
        levelTag: "ปูพื้น → 550+",
        color: "#1D4ED8",
        title: "รู้จักข้อสอบ TOEIC 200 ข้อ & สูตรแบ่งเวลา 120 นาที",
        subtitle: "เข้าใจโครงสร้าง 7 พาร์ต คะแนนเต็ม 990 เกณฑ์สมัครงานไทย และวิธีบริหารเวลา 75 นาทีพาร์ตอ่านให้ทำทันทุกข้อ",
        estMin: "8 นาที",
        xpReward: 20,
        showOverviewTable: true,
        briefings: [
          {
            heading: "TOEIC คืออะไร และต้องได้กี่คะแนนเพื่อสมัครงาน?",
            points: [
              "TOEIC (Test of English for International Communication) ออกข้อสอบโดย ETS วัดภาษาอังกฤษเพื่อการทำงานจริงทั่วโลก คะแนนเต็ม 990 (Listening 495 + Reading 495)",
              "เกณฑ์สมัครงานยอดนิยมในไทย: 550+ (พนักงานทั่วไป/บริษัทใหญ่), 650–750+ (สายการบิน โรงแรม 5 ดาว การเงิน บริษัทข้ามชาติ), 800+ (ผู้บริหาร/ทุน/วิศวกรนานาชาติ)",
              "ข้อสอบจริงมี 200 ข้อ ใช้เวลา 120 นาทีรวดไม่มีพัก: พาร์ตฟัง 100 ข้อ (45 นาที เทปเปิดรอบเดียว!) และพาร์ตอ่าน 100 ข้อ (75 นาที บริหารเวลาเอง)"
            ]
          },
          {
            heading: "สูตรแบ่งเวลา Reading 75 นาที (ทำครบ 100 ข้อไม่ลน!)",
            points: [
              "Part 5 (30 ข้อ) → ใช้เวลาไม่เกิน 12 นาที (เฉลี่ยข้อละ 24 วินาที — ข้อ Word Form ต้องจบใน 10 วิ!)",
              "Part 6 (16 ข้อ / 4 บทความ) → ใช้เวลาไม่เกิน 8 นาที (บทความละ 2 นาที)",
              "Part 7 (54 ข้อ) → เหลือเวลาเต็มๆ 55 นาทีสำหรับบทความเดี่ยว บทความคู่ และบทความ 3 ฉบับ (เฉลี่ยข้อละ 1 นาที)"
            ]
          }
        ],
        vocab: [
          { word: "schedule", phoneticTh: "สเก็ด-จูล", meaningTh: "ตารางเวลา / กำหนดการ", example: "The meeting is on schedule for Tuesday.", exampleTh: "การประชุมเป็นไปตามกำหนดการในวันอังคาร" },
          { word: "receipt", phoneticTh: "ริ-ซีท (ไม่ออกเสียง p!)", meaningTh: "ใบเสร็จรับเงิน", example: "Please keep your receipt for reimbursement.", exampleTh: "กรุณาเก็บใบเสร็จไว้สำหรับเบิกเงินคืน" },
          { word: "invoice", phoneticTh: "อิน-วอยซ์", meaningTh: "ใบแจ้งหนี้ / ใบกำกับสินค้า", example: "We sent the invoice to the client yesterday.", exampleTh: "เราส่งใบแจ้งหนี้ให้ลูกค้าเมื่อวานนี้" },
          { word: "itinerary", phoneticTh: "ไอ-ทิน-เนอ-แร-รี่", meaningTh: "กำหนดการเดินทาง", example: "Check your flight itinerary before leaving.", exampleTh: "เช็กกำหนดการบินก่อนออกเดินทาง" },
          { word: "brochure", phoneticTh: "โบร-ชัวร์", meaningTh: "แผ่นพับประชาสัมพันธ์", example: "Pick up a free brochure at the front desk.", exampleTh: "หยิบแผ่นพับฟรีได้ที่เคาน์เตอร์ต้อนรับ" },
          { word: "reservation", phoneticTh: "เรซ-เซอ-เว-ชั่น", meaningTh: "การจอง (ห้องพัก/โต๊ะ/ตั๋ว)", example: "I would like to confirm my hotel reservation.", exampleTh: "ฉันต้องการยืนยันการจองห้องพักโรงแรม" }
        ],
        hacks: [
          { title: "ห้ามคิดนานเกิน 30 วิใน Part 5!", detail: "คะแนนทุกข้อใน TOEIC มีน้ำหนักเท่ากัน อย่าเสียเวลา 3 นาทีติดอยู่กับข้อ Part 5 ยากๆ จนทำ Part 7 ง่ายๆ 5 ข้อสุดท้ายไม่ทัน!" },
          { title: "TOEIC ไม่หักคะแนนเมื่อตอบผิด!", detail: "หากเหลือ 2 นาทีสุดท้ายแล้วทำไม่ทันจริงๆ ห้ามเว้นว่างกระดาษคำตอบ ให้ดิ่งข้อเดียวที่ยังตอบน้อย (เช่น B หรือ C) ให้ครบทุกข้อที่เหลือ!" }
        ],
        drills: [
          {
            type: "mc",
            prompt: "ข้อสอบ TOEIC Listening & Reading มาตรฐานมีจำนวนข้อทั้งหมดกี่ข้อ และคะแนนเต็มเท่าไร?",
            options: ["100 ข้อ เต็ม 500", "150 ข้อ เต็ม 750", "200 ข้อ เต็ม 990", "250 ข้อ เต็ม 1,000"],
            answer: 2,
            explainTh: "TOEIC มาตรฐานมี 200 ข้อ (Listening 100 + Reading 100) คะแนนเต็ม 990 (495 + 495) ใช้เวลารวม 120 นาทีครับ"
          },
          {
            type: "mc",
            prompt: "ข้อสอบ TOEIC พาร์ตการฟัง (Listening) แตกต่างจาก HSK 1–2 อย่างไร?",
            options: [
              "TOEIC เปิดเสียงให้ฟัง 3 รอบ",
              "TOEIC เปิดเสียงให้ฟังเพียง 1 รอบเท่านั้น (ไม่มีรอบซ้ำ!)",
              "TOEIC มีสคริปต์ภาษาอังกฤษให้ดูขณะฟัง",
              "TOEIC ไม่มีพาร์ตการฟัง"
            ],
            answer: 1,
            explainTh: "TOEIC เปิดเทปเพียง 1 รอบเดียว! จึงต้องฝึกสมาธิและทักษะอ่านคำถามล่วงหน้าให้คล่องครับ"
          },
          {
            type: "mc",
            prompt: "ตามสูตรบริหารเวลา Reading 75 นาที ควรคุมเวลาทำ Part 5 (30 ข้อ) ให้เสร็จภายในกี่นาที?",
            options: ["ไม่เกิน 12 นาที", "ไม่เกิน 30 นาที", "ไม่เกิน 45 นาที", "ไม่เกิน 60 นาที"],
            answer: 0,
            explainTh: "Part 5 ควรจบใน 10–12 นาที และ Part 6 ใน 8 นาที เพื่อเหลือเวลา 55 นาทีเต็มให้ Part 7 (54 ข้อ) ครับ"
          },
          {
            type: "listen",
            audioLines: [{ speaker: "Office Staff", gender: "female", text: "Please attach your original hotel receipt to the travel expense form before Friday." }],
            transcript: "Please attach your original hotel receipt to the travel expense form before Friday.",
            prompt: "ฟังประโยคแล้วตอบ: พนักงานขอให้แนบเอกสารใดไปกับแบบฟอร์มเบิกค่าเดินทาง?",
            options: ["แผ่นพับโรงแรม (brochure)", "ใบเสร็จโรงแรมตัวจริง (receipt)", "กำหนดการบิน (itinerary)", "นามบัตรลูกค้า (business card)"],
            answer: 1,
            explainTh: "จับคำว่า 'original hotel receipt' (ริ-ซีท = ใบเสร็จตัวจริง) อย่าลืมว่าตัว p ใน receipt ไม่ออกเสียงครับ!"
          },
          {
            type: "mc",
            prompt: "ถ้าใกล้หมดเวลา 1 นาทีสุดท้ายแต่ยังเหลือ 5 ข้อที่อ่านไม่ทัน ควรทำอย่างไร?",
            options: [
              "ปล่อยว่างไว้เพราะกลัวติดลบ",
              "ฝนคำตอบให้ครบทุกข้อเพราะ TOEIC ไม่หักคะแนนเมื่อตอบผิด",
              "ย้อนกลับไปลบข้อที่ไม่มั่นใจ",
              "วางดินสอรอหมดเวลา"
            ],
            answer: 1,
            explainTh: "TOEIC ไม่มีการหักคะแนนติดลบ ฝนให้ครบมีโอกาสได้คะแนนเพิ่มฟรีทันทีครับ!"
          }
        ]
      },

      // =====================================================================
      // STAGE 2: PART 1 PHOTOGRAPHS — ACTIVE vs PASSIVE & TRAPS
      // =====================================================================
      {
        id: "toeic-bc-2",
        order: 2,
        badge: "ด่าน 2 • Part 1 บรรยายภาพ",
        levelTag: "Part 1 • เก็บเต็ม 6/6",
        color: "#0F766E",
        title: "พิชิต Part 1 Photographs: แยก Active vs Passive",
        subtitle: "เทคนิคเก็บ 6 คะแนนเต็มใน Part 1 แยกกริยากำลังทำ (is V-ing) ออกจากกำลังถูกทำ (is being V3) และจับกับดักคำพ้อง",
        estMin: "9 นาที",
        xpReward: 22,
        briefings: [
          {
            heading: "3 กฎเหล็กของ Part 1 ที่ทำให้เก็บเต็ม 6/6 ข้อ",
            points: [
              "กฎ 'being' (สำคัญสุด!): ถ้าภาพนั้น 'ไม่มีคนอยู่ในภาพเลย' แต่ช้อยส์พูดว่า 'is being + V3' (กำลังถูกทำอยู่) → ตัดทิ้งทันที 99% ผิด! (เพราะไม่มีคนทำอยู่ตอนนี้!)",
              "แยก 'กำลังสวมใส่ (putting on)' vs 'สวมอยู่แล้ว (wearing)': ถ้าคนในภาพใส่หมวก/แว่นอยู่แล้ว ใช้ wearing ไม่ใช่ putting on!",
              "ระวังคำพ้องเสียง (Sound-alike Traps): เช่น ในภาพมีเรือ (boat) แต่ช้อยส์พูดว่าเสื้อโค้ต (coat) หรือ พนักงานกำลังเดิน (walking) แต่พูดว่ากำลังทำงาน (working)!"
            ]
          }
        ],
        vocab: [
          { word: "inspecting", phoneticTh: "อิน-สเป็ค-ติง", meaningTh: "กำลังตรวจสอบอย่างละเอียด", example: "A technician is inspecting a machine.", exampleTh: "ช่างเทคนิคกำลังตรวจสอบเครื่องจักร" },
          { word: "stacked", phoneticTh: "สแต็คท์", meaningTh: "ถูกวางซ้อนกันเป็นตั้ง", example: "Several boxes are stacked against the wall.", exampleTh: "กล่องหลายใบถูกวางซ้อนพิงกำแพง" },
          { word: "displayed", phoneticTh: "ดิส-เพลย์ด", meaningTh: "ถูกจัดแสดง / วางโชว์", example: "Merchandise is displayed on the shelves.", exampleTh: "สินค้าถูกวางโชว์อยู่บนชั้น" },
          { word: "leaning", phoneticTh: "ลี-นิ่ง", meaningTh: "กำลังพิง / เอนตัว", example: "A man is leaning against a railing.", exampleTh: "ผู้ชายกำลังยืนพิงราวระเบียง" },
          { word: "strolling", phoneticTh: "สโตรล-ลิ่ง", meaningTh: "กำลังเดินเล่นช้าๆ", example: "Pedestrians are strolling along the path.", exampleTh: "คนเดินเท้ากำลังเดินเล่นไปตามทาง" },
          { word: "occupied", phoneticTh: "ออค-คิว-ไพด์", meaningTh: "มีคนนั่งอยู่ / ไม่ว่าง (ตรงข้าม unoccupied)", example: "All the chairs around the table are unoccupied.", exampleTh: "เก้าอี้รอบโต๊ะทุกตัวว่างอยู่ (ไม่มีคนนั่ง)" }
        ],
        hacks: [
          { title: "ใช้สายตากวาด 'ประธาน → การกระทำ → ฉากหลัง' ใน 3 วิ", detail: "ก่อนเสียง A จะดังขึ้น ให้ตั้งชื่อในใจเป็นภาษาอังกฤษว่า ในภาพมีใคร (a presenter / a worker), มือทำอะไร (pointing / holding a clipboard), และรอบๆ มีอะไร (chart / boxes)!" },
          { title: "ใช้นิ้วชี้ตัดช้อยส์ (Finger Elimination)", detail: "เวลาฟัง A–B–C–D ห้ามท่องจำในหัว ให้วางดินสอไว้ที่ข้อที่ดูใช่ ถ้าข้อต่อไปใช่กว่าค่อยย้ายดินสอ!" }
        ],
        drills: [
          {
            type: "mc",
            sceneKey: "conference_empty",
            prompt: "ดูภาพห้องประชุมนี้ให้ดี (ไม่มีคนอยู่เลย) ข้อใดคือคำอธิบายที่ถูกต้องตามหลัก Part 1?",
            options: [
              "Chairs are being arranged around a table.",
              "Chairs have been arranged around a table.",
              "People are clearing papers off the table.",
              "A woman is putting on her jacket."
            ],
            answer: 1,
            explainTh: "ไม่มีคนในภาพ → ตัดข้อ A ('being arranged' แปลว่ากำลังมีคนจัดอยู่) ทิ้งทันที! ตอบข้อ B ('have been arranged' = ถูกจัดวางเรียบร้อยแล้ว) ครับ!"
          },
          {
            type: "listen",
            sceneKey: "meeting",
            audioLines: [
              { speaker: "Narrator", gender: "female", text: "A. A presenter is pointing toward a chart on the board." },
              { speaker: "Narrator", gender: "female", text: "B. People are sweeping the floor of a conference room." },
              { speaker: "Narrator", gender: "female", text: "C. A monitor is being mounted on the ceiling." },
              { speaker: "Narrator", gender: "female", text: "D. Everyone is standing near a window." }
            ],
            transcript: "A. A presenter is pointing toward a chart on the board. / B. People are sweeping... / C. A monitor is being mounted... / D. Everyone is standing...",
            prompt: "ดูภาพและฟังคำบรรยายทั้ง 4 ข้อ แล้วเลือกข้อที่ตรงกับภาพมากที่สุด:",
            options: ["(A)", "(B)", "(C)", "(D)"],
            answer: 0,
            explainTh: "ตอบ (A) ผู้นำเสนอกำลังชี้ที่กราฟบนกระดาน (pointing toward a chart) ตรงกับภาพชัดเจนครับ!"
          },
          {
            type: "listen",
            sceneKey: "warehouse",
            audioLines: [
              { speaker: "Narrator", gender: "male", text: "A. Boxes are being loaded onto a ship." },
              { speaker: "Narrator", gender: "male", text: "B. A worker is wearing a hard hat while checking a clipboard." },
              { speaker: "Narrator", gender: "male", text: "C. Shelves are completely empty." },
              { speaker: "Narrator", gender: "male", text: "D. A man is putting on a pair of boots." }
            ],
            transcript: "A. Boxes are being loaded onto a ship. / B. A worker is wearing a hard hat while checking a clipboard. / C. Shelves are completely empty. / D. A man is putting on a pair of boots.",
            prompt: "ดูภาพคลังสินค้าและฟังคำบรรยาย (A)–(D) ข้อใดถูกต้อง?",
            options: ["(A)", "(B)", "(C)", "(D)"],
            answer: 1,
            explainTh: "ตอบ (B) พนักงานสวมหมวกนิรภัย (wearing a hard hat) ขณะตรวจคลิปบอร์ด ตรงเป๊ะทุกจุดครับ!"
          },
          {
            type: "mc",
            prompt: "ถ้าผู้ชายในภาพ 'ใส่แว่นตาอยู่บนหน้าเรียบร้อยแล้ว' คำอธิบายใดถูกต้องตามหลัก Part 1?",
            options: ["He is putting on glasses.", "He is wearing glasses.", "He is taking off glasses.", "He is wiping his glasses."],
            answer: 1,
            explainTh: "putting on = กำลังยกขึ้นมาสวม (ท่าทางเคลื่อนไหว) | wearing = สวมใส่อยู่เรียบร้อยแล้ว (สภาพนิ่ง) → ตอบ wearing ครับ!"
          },
          {
            type: "mc",
            prompt: "คำว่า 'unoccupied' ในประโยค 'The benches in the park are unoccupied.' แปลว่าอะไร?",
            options: ["ม้านั่งหักพัง", "ม้านั่งว่าง ไม่มีคนนั่ง", "ม้านั่งกำลังถูกทาสี", "ม้านั่งเต็มทุกที่"],
            answer: 1,
            explainTh: "occupied = มีคนนั่ง/ไม่ว่าง → unoccupied = ว่าง ไม่มีคนนั่ง ออกสอบ Part 1 บ่อยมากครับ!"
          }
        ]
      },

      // =====================================================================
      // STAGE 3: PART 2 QUESTION–RESPONSE TRAPS & INDIRECT ANSWERS
      // =====================================================================
      {
        id: "toeic-bc-3",
        order: 3,
        badge: "ด่าน 3 • Part 2 ถาม–ตอบ",
        levelTag: "Part 2 • 25 ข้อเก็บไว",
        color: "#2563EB",
        title: "พิชิต Part 2 Question–Response: จับกับดักคำพ้อง & คำตอบอ้อม",
        subtitle: "รู้ทัน 4 กับดัก Part 2 ที่หลอกคนสอบ 90% และฝึกคุ้นเคยกับ 'คำตอบแบบอ้อม' ที่ ETS ชอบออกในข้อหลังๆ",
        estMin: "10 นาที",
        xpReward: 24,
        briefings: [
          {
            heading: "4 กฎพิชิต Part 2 (25 ข้อรวด ไม่มีโจทย์ให้อ่าน!)",
            points: [
              "กฎ 1 — 'ฟังคำแรกให้ขาด!': Who (คน/ตำแหน่ง), When (เวลา), Where (สถานที่), Why (เหตุผล), How long (ระยะเวลา), How often (ความถี่) — แค่ฟังคำแรกถูกก็ตัดช้อยส์ผิดได้ทันที!",
              "กฎ 2 — 'Wh-Question ห้ามตอบ Yes / No!': ถ้าโจทย์ขึ้นต้นด้วย Who/What/Where/When/Why/How แล้วช้อยส์ขึ้นต้นด้วย Yes/No → ตัดทิ้ง 100%!",
              "กฎ 3 — 'กับดักคำพ้อง (Same-Word Trap)': ถ้าช้อยส์พูดคำซ้ำกับโจทย์เป๊ะๆ เช่น โจทย์ถาม 'office supplies' ช้อยส์ตอบ 'She applies for a job' → ระวังเป็นตัวหลอก 85%!",
              "กฎ 4 — 'คำตอบอ้อม (Indirect Answers)': ข้อ 18–31 มักไม่ออกคำตอบตรงๆ แต่จะตอบว่า 'I'm not sure yet', 'Ask the manager', 'Check the website' — พวกนี้มักเป็นคำตอบที่ถูก!"
            ]
          }
        ],
        vocab: [
          { word: "in charge of", phoneticTh: "อิน ชาร์จ ออฟ", meaningTh: "รับผิดชอบ / ดูแลเรื่อง...", example: "Ms. Kim is in charge of the hiring process.", exampleTh: "คุณคิมรับผิดชอบกระบวนการรับสมัครงาน" },
          { word: "either one", phoneticTh: "อี-เธอะ วัน", meaningTh: "อันไหนก็ได้ (ใช้ตอบคำถามเลือก A or B)", example: "Would you like tea or coffee? — Either one is fine.", exampleTh: "รับชาหรือกาแฟดี? — อันไหนก็ได้ครับ" },
          { word: "postpone", phoneticTh: "โพสท์-โพน", meaningTh: "เลื่อนออกไป (เหมือน put off / delay)", example: "We had to postpone the launch until May.", exampleTh: "เราต้องเลื่อนการเปิดตัวไปเป็นเดือนพฤษภาคม" },
          { word: "out of stock", phoneticTh: "เอาท์ ออฟ สต็อก", meaningTh: "สินค้าหมดชั่วคราว", example: "Sorry, that printer model is out of stock.", exampleTh: "ขออภัย เครื่องพิมพ์รุ่นนั้นสินค้าหมดครับ" },
          { word: "extension", phoneticTh: "เอ็กซ์-เทน-ชั่น", meaningTh: "เบอร์โทรภายใน / การขยายเวลา", example: "You can reach Accounting at extension 204.", exampleTh: "ติดต่อฝ่ายบัญชีได้ที่เบอร์ภายใน 204" },
          { word: "confirm", phoneticTh: "คอน-เฟิร์ม", meaningTh: "ยืนยัน", example: "Please call the hotel to confirm your booking.", exampleTh: "กรุณาโทรหาโรงแรมเพื่อยืนยันการจอง" }
        ],
        hacks: [
          { title: "คำถามเลือก (A or B) ก็ห้ามตอบ Yes/No!", detail: "เช่น 'Should we meet on Monday or Tuesday?' ถ้าช้อยส์ตอบ 'Yes, we should.' ผิดทันที! คำตอบที่ถูกมักเป็น A, B, 'Either day works', หรือ 'Neither, how about Wednesday?'" },
          { title: "คำตอบ 'ไม่รู้ / ไปถามคนอื่น' มักชนะในข้อท้ายๆ!", detail: "ETS ชอบเช็กความเข้าใจจริง คำตอบอย่าง 'I haven't received the email yet.' หรือ 'Let me check with HR.' เป็นคำตอบที่ถูกต้องบ่อยมากในข้อ 20–31 ครับ!" }
        ],
        drills: [
          {
            type: "listen",
            audioLines: [
              { speaker: "Question", gender: "female", text: "Where should I store these extra training manuals?" },
              { speaker: "A", gender: "male", text: "A. At the bookstore down the street." },
              { speaker: "B", gender: "male", text: "B. Put them on the top shelf in Room 204." },
              { speaker: "C", gender: "male", text: "C. Yes, the train arrives at four." }
            ],
            transcript: "Q: Where should I store these extra training manuals? / A. At the bookstore... / B. Put them on the top shelf in Room 204. / C. Yes, the train arrives at four.",
            prompt: "ฟังคำถามและตัวเลือก (A)–(C) แล้วเลือกคำตอบที่ถูกต้อง:",
            options: ["(A)", "(B)", "(C)"],
            answer: 1,
            explainTh: "จับกับดักครบสูตร! ข้อ A เล่นคำพ้อง 'store/bookstore', ข้อ C เล่นคำพ้อง 'training/train' + ตอบ Yes! คำตอบที่ถูกต้องคือ (B) วางไว้บนชั้นบนสุดห้อง 204 ครับ!"
          },
          {
            type: "listen",
            audioLines: [
              { speaker: "Question", gender: "male", text: "Would you rather take the morning flight or the evening one?" },
              { speaker: "A", gender: "female", text: "A. Yes, I flew there last summer." },
              { speaker: "B", gender: "female", text: "B. Whichever is less expensive." },
              { speaker: "C", gender: "female", text: "C. About three hours by plane." }
            ],
            transcript: "Q: Would you rather take the morning flight or the evening one? / A. Yes, I flew... / B. Whichever is less expensive. / C. About three hours by plane.",
            prompt: "ฟังคำถามแบบเลือก (A or B) แล้วเลือกคำตอบที่ถูกต้อง:",
            options: ["(A)", "(B)", "(C)"],
            answer: 1,
            explainTh: "คำถามเลือกห้ามตอบ Yes (ตัด A)! คำตอบอ้อมสไตล์ TOEIC คือ (B) 'Whichever is less expensive.' (เที่ยวไหนถูกกว่าก็เอาเที่ยวนั้นแหละ)!"
          },
          {
            type: "listen",
            audioLines: [
              { speaker: "Question", gender: "female", text: "When does the quarterly budget need to be submitted?" },
              { speaker: "A", gender: "male", text: "A. Ask David — he manages the finance timeline." },
              { speaker: "B", gender: "male", text: "B. Two quarters make fifty cents." },
              { speaker: "C", gender: "male", text: "C. Yes, we submitted it online." }
            ],
            transcript: "Q: When does the quarterly budget need to be submitted? / A. Ask David — he manages the finance timeline. / B. Two quarters... / C. Yes, we submitted...",
            prompt: "ฟังคำถามแนวคำตอบอ้อม แล้วเลือกข้อที่เหมาะสมที่สุด:",
            options: ["(A)", "(B)", "(C)"],
            answer: 0,
            explainTh: "ข้อ B เล่นคำพ้อง 'quarterly/quarters', ข้อ C ตอบ Yes กับคำถาม When → คำตอบอ้อมที่ถูกต้องคือ (A) 'ไปถามเดวิดสิ เขาดูแลตารางการเงิน'!"
          },
          {
            type: "mc",
            prompt: "โจทย์ถามว่า 'How often do you back up the company servers?' ข้อใดคือคำตอบที่ตรงประเภทคำถามที่สุด?",
            options: ["For two hours.", "Twice a week.", "In the server room.", "Mr. Somchai does."],
            answer: 1,
            explainTh: "How often = บ่อยแค่ไหน → ต้องตอบความถี่ ('Twice a week' สัปดาห์ละ 2 ครั้ง) ส่วน 'For two hours' ใช้กับ How long ครับ!"
          },
          {
            type: "listen",
            audioLines: [
              { speaker: "Question", gender: "male", text: "Why is the lobby elevator out of service today?" },
              { speaker: "A", gender: "female", text: "A. Great customer service." },
              { speaker: "B", gender: "female", text: "B. Mechanics are inspecting the cables." },
              { speaker: "C", gender: "female", text: "C. On the fifth floor." }
            ],
            transcript: "Q: Why is the lobby elevator out of service today? / A. Great customer service. / B. Mechanics are inspecting the cables. / C. On the fifth floor.",
            prompt: "ฟังคำถามและเลือกคำตอบที่ถูกต้อง:",
            options: ["(A)", "(B)", "(C)"],
            answer: 1,
            explainTh: "ถาม Why (ทำไมลิฟต์เสีย) → ตอบเหตุผลโดยไม่ต้องมีคำว่า Because นำหน้าก็ได้! (B) 'ช่างกำลังตรวจเช็กสายเคเบิลอยู่' ส่วนข้อ A หลอกด้วยคำซ้ำ 'service' ครับ"
          }
        ]
      },

      // =====================================================================
      // STAGE 4: PART 3 & 4 — PREVIEW 3 QUESTIONS & PARAPHRASE HACK
      // =====================================================================
      {
        id: "toeic-bc-4",
        order: 4,
        badge: "ด่าน 4 • Part 3 & 4 จับใจความ",
        levelTag: "Part 3–4 • 69 ข้อใหญ่",
        color: "#7C3AED",
        title: "พิชิต Part 3 & 4: อ่านโจทย์ล่วงหน้า & จับ Paraphrase",
        subtitle: "69 ข้อนี้คือหัวใจของคะแนนฟัง 400+ เรียนรู้จังหวะอ่านคำถามล่วงหน้า 3 ข้อ และการแปลงคำ (Paraphrase) ของ ETS",
        estMin: "11 นาที",
        xpReward: 25,
        briefings: [
          {
            heading: "จังหวะทอง 3 ขั้นใน Part 3 & 4 (ไม่มีวันหลุดขบวน!)",
            points: [
              "ขั้นที่ 1 (ก่อนเทปเริ่ม): อ่าน 'คำถาม 3 ข้อ' ของชุดนั้นให้จบ (ยังไม่ต้องอ่านช้อยส์ยาวๆ แค่จับว่าถาม Who / Problem / Next action)",
              "ขั้นที่ 2 (ระหว่างเทปเล่น): คำตอบมักเรียงตามลำดับในบทพูด 90%! ข้อ 1 อยู่ในช่วงต้น ข้อ 2 ช่วงกลาง ข้อ 3 ช่วงท้าย",
              "ขั้นที่ 3 (หลังเทปจบ): รีบฝน 3 ข้อให้เสร็จใน 8 วินาที แล้วรีบพลิกไปอ่านคำถาม 3 ข้อของชุดถัดไปทันที ห้ามรอเทปอ่านคำถามจนจบ!"
            ]
          },
          {
            heading: "จับทาง Paraphrase (เสียงพูดคำหนึ่ง แต่ช้อยส์เขียนอีกคำหนึ่ง!)",
            points: [
              "เสียงพูด 'buy' → ช้อยส์เขียน 'purchase' | เสียงพูด 'car / truck' → ช้อยส์เขียน 'vehicle'",
              "เสียงพูด 'free of charge' → ช้อยส์เขียน 'complimentary' | เสียงพูด 'fix' → ช้อยส์เขียน 'repair'",
              "เสียงพูด 'move to next week' → ช้อยส์เขียน 'reschedule / postpone'"
            ]
          }
        ],
        vocab: [
          { word: "purchase", phoneticTh: "เพอร์-เชส", meaningTh: "ซื้อ (= buy)", example: "Customers can purchase tickets online.", exampleTh: "ลูกค้าสามารถซื้อตั๋วออนไลน์ได้" },
          { word: "vehicle", phoneticTh: "วี-อิ-เคิล", meaningTh: "ยานพาหนะ (= car / van / truck)", example: "Please move your vehicle from the loading zone.", exampleTh: "กรุณาย้ายรถออกจากเขตขนถ่ายสินค้า" },
          { word: "complimentary", phoneticTh: "คอม-พลิ-เมน-ทะ-รี่", meaningTh: "ฟรี / สมนาคุณ (= free of charge)", example: "Guests receive complimentary breakfast daily.", exampleTh: "แขกได้รับอาหารเช้าฟรีทุกวัน" },
          { word: "renovate", phoneticTh: "เรน-โน-เวท", meaningTh: "ปรับปรุงซ่อมแซมอาคาร (= remodel)", example: "The branch will close next week to renovate.", exampleTh: "สาขาจะปิดสัปดาห์หน้าเพื่อปรับปรุงพื้นที่" },
          { word: "reschedule", phoneticTh: "รี-สเก็ด-จูล", meaningTh: "เปลี่ยน/เลื่อนกำหนดนัดหมาย", example: "Could we reschedule our call to Thursday?", exampleTh: "เราขอเลื่อนการโทรไปวันพฤหัสบดีได้ไหม?" },
          { word: "quarterly", phoneticTh: "ควอ-เทอ-ลี่", meaningTh: "ทุกไตรมาส (ทุก 3 เดือน)", example: "The quarterly sales report is due tomorrow.", exampleTh: "รายงานยอดขายประจำไตรมาสครบกำหนดส่งพรุ่งนี้" }
        ],
        hacks: [
          { title: "ระวังข้อ 'What does the speaker imply when he says...'!", detail: "ข้อสอบ TOEIC ยุคใหม่จะยกคำพูดสั้นๆ ในบทสนทนามาถามว่า 'หมายความว่าอะไรโดยนัย?' ให้ดูประโยคก่อนหน้าและหลังคำพูดนั้น 1 ประโยคเพื่อจับความหมายจริง!" },
          { title: "ถ้าฟังหลุด 1 ข้อ ห้ามเหม่อ!", detail: "ถ้าพลาดข้อ 41 ไปแล้ว ปล่อยผ่านไปเลยแล้วรีบโฟกัสข้อ 42–43 มิฉะนั้นจะพังล้มโดมิโนทั้ง 3 ข้อครับ!" }
        ],
        drills: [
          {
            type: "listen",
            audioLines: [
              { speaker: "Woman", gender: "female", text: "Hi Tom, the air conditioner in Conference Room B stopped working, and the investors arrive at two P.M." },
              { speaker: "Man", gender: "male", text: "Oh no! Let's move the presentation to Room D on the fourth floor. I'll call maintenance right now to fix the AC." }
            ],
            transcript: "W: Hi Tom, the AC in Room B stopped working, and the investors arrive at 2 P.M. / M: Let's move the presentation to Room D on the 4th floor. I'll call maintenance right now to fix the AC.",
            prompt: "What problem does the woman report?",
            options: [
              "The investors canceled their visit.",
              "Some cooling equipment is malfunctioning.",
              "Room D is already occupied.",
              "The presentation slides were deleted."
            ],
            answer: 1,
            explainTh: "ตัวอย่าง Paraphrase ชั้นครู! เสียงพูดว่า 'air conditioner stopped working' → ช้อยส์แปลงเป็น 'cooling equipment is malfunctioning' (อุปกรณ์ทำความเย็นขัดข้อง)!"
          },
          {
            type: "listen",
            audioLines: [
              { speaker: "Woman", gender: "female", text: "Hi Tom, the air conditioner in Conference Room B stopped working, and the investors arrive at two P.M." },
              { speaker: "Man", gender: "male", text: "Oh no! Let's move the presentation to Room D on the fourth floor. I'll call maintenance right now to fix the AC." }
            ],
            transcript: "M: Let's move the presentation to Room D on the 4th floor. I'll call maintenance right now to fix the AC.",
            prompt: "What will the man do next?",
            options: [
              "Drive the investors to the airport",
              "Contact the repair department",
              "Buy a new projector",
              "Cancel the two P.M. meeting"
            ],
            answer: 1,
            explainTh: "Paraphrase อีกจุด: 'call maintenance to fix' → 'contact the repair department' (ติดต่อฝ่ายซ่อมบำรุง) ครับ!"
          },
          {
            type: "listen",
            audioLines: [
              { speaker: "Announcer", gender: "male", text: "Welcome to Riverside Museum! Today's guided tour of the ancient ceramics gallery begins in ten minutes at the west entrance." },
              { speaker: "Announcer", gender: "male", text: "Please remember that flash photography is prohibited inside the gallery, and free audio headsets are available at the information desk." }
            ],
            transcript: "Welcome to Riverside Museum! Guided tour begins in 10 min at the west entrance. Flash photography is prohibited, and free audio headsets are available at the info desk.",
            prompt: "What are visitors offered at no cost?",
            options: ["A museum guidebook", "Audio headsets", "Guided boat rides", "Souvenir postcards"],
            answer: 1,
            explainTh: "เสียงพูด 'free audio headsets' → โจทย์แปลงเป็น 'offered at no cost' (ฟรีไม่มีค่าใช้จ่าย) → ตอบ Audio headsets ครับ!"
          },
          {
            type: "mc",
            prompt: "ในบทสนทนา: A: 'Should we order lunch from Bella Pizza?' / B: 'Didn't we just have pizza yesterday?' → B หมายความว่าอะไรโดยนัย (Implied Meaning)?",
            options: [
              "B อยากกินพิซซ่าอีกวันนี้",
              "B อยากเปลี่ยนไปสั่งร้านอาหารอย่างอื่นแทน",
              "B ลืมจ่ายเงินค่าพิซซ่าเมื่อวาน",
              "ร้านพิซซ่าปิดวันอาทิตย์"
            ],
            answer: 1,
            explainTh: "การย้อนถามว่า 'เมื่อวานเราก็เพิ่งกินพิซซ่าไม่ใช่เหรอ?' เป็นการปฏิเสธอ้อมๆ เพื่อขอเปลี่ยนเมนูอาหารครับ!"
          },
          {
            type: "mc",
            prompt: "คำว่า 'renovate' ในพาร์ตฟังมักถูก Paraphrase ในช้อยส์ว่าอะไร?",
            options: ["sell at a discount", "remodel / repair a building", "hire new staff", "cancel a contract"],
            answer: 1,
            explainTh: "renovate = ปรับปรุง/รีโนเวทอาคาร ตรงกับ remodel หรือ repair a building ครับ!"
          }
        ]
      },

      // =====================================================================
      // STAGE 5: PART 5 WORD FORMS & SUFFIX SPEED FORMULA (10-SEC SOLVE)
      // =====================================================================
      {
        id: "toeic-bc-5",
        order: 5,
        badge: "ด่าน 5 • Part 5 สูตร Suffix 10 วิ",
        levelTag: "Part 5 • เก็บไว 10 วิ/ข้อ",
        color: "#059669",
        title: "พิชิต Part 5 Word Forms: ดูหน้า–หลังช่องว่าง ตอบใน 10 วิ!",
        subtitle: "ข้อสอบ Part 5 กว่า 40% เป็นเรื่องชนิดของคำ (Noun/Adj/Adv/Verb) ใช้สูตร Suffix ทำถูก 100% โดยไม่ต้องแปลทั้งประโยค!",
        estMin: "10 นาที",
        xpReward: 24,
        briefings: [
          {
            heading: "ตาราง Suffix แยกชนิดคำใน 2 วินาที",
            points: [
              "Noun (คำนาม): ลงท้าย -tion / -sion / -ment / -ance / -ence / -ity / -ness / -er / -or (วางหลัง a/an/the, my/our, preposition, adjective)",
              "Adjective (คำคุณศัพท์): ลงท้าย -ive / -al / -ous / -able / -ible / -ful / -ic (วางหน้าคำนาม หรือหลัง is/am/are/was/were/become/seem)",
              "Adverb (คำกริยาวิเศษณ์): ลงท้าย -ly (วางหน้า Verb / ระหว่าง has ___ V3 / หน้า Adjective เช่น 'extremely useful')",
              "Verb (คำกริยา): ลงท้าย -ize / -ate / -ify / -en หรือรูปผัน -s / -ed (วางหลังประธาน หรือหลัง to / will / can / must)"
            ]
          }
        ],
        vocab: [
          { word: "significantly", phoneticTh: "ซิก-นิฟ-ฟิ-แคนท์-ลี่", meaningTh: "อย่างมีนัยสำคัญ (Adv)", example: "Sales increased significantly this quarter.", exampleTh: "ยอดขายเพิ่มขึ้นอย่างมากในไตรมาสนี้" },
          { word: "persuasive", phoneticTh: "เพอ-สเว-ซีฟ", meaningTh: "โน้มน้าวใจได้ดี (Adj)", example: "She delivered a persuasive presentation.", exampleTh: "เธอนำเสนองานได้อย่างน่าเชื่อถือมาก" },
          { word: "reliable", phoneticTh: "ริ-ไล-อะ-เบิล", meaningTh: "เชื่อถือได้ / ไว้ใจได้ (Adj)", example: "We need a reliable logistics partner.", exampleTh: "เราต้องการพาร์ตเนอร์ขนส่งที่ไว้ใจได้" },
          { word: "productivity", phoneticTh: "โพร-ดัค-ทิฟ-วิ-ตี้", meaningTh: "ประสิทธิภาพการผลิต (Noun)", example: "Flexible hours boosted team productivity.", exampleTh: "ชั่วโมงทำงานยืดหยุ่นช่วยเพิ่มประสิทธิภาพทีม" },
          { word: "efficiently", phoneticTh: "อิ-ฟิช-เชินท์-ลี่", meaningTh: "อย่างมีประสิทธิภาพ (Adv)", example: "The new system runs very efficiently.", exampleTh: "ระบบใหม่ทำงานได้อย่างมีประสิทธิภาพมาก" },
          { word: "competitive", phoneticTh: "คอม-เพท-ทิ-ทีฟ", meaningTh: "แข่งขันได้ / สูสี (Adj)", example: "Our firm offers competitive salaries.", exampleTh: "บริษัทเรามอบเงินเดือนที่แข่งขันได้ในตลาด" }
        ],
        hacks: [
          { title: "สูตรสแกนช้อยส์ก่อนอ่านโจทย์!", detail: "ถ้าเห็น 4 ช้อยส์รากคำเดียวกัน (เช่น predict / prediction / predictable / predictably) → รู้ทันทีว่าเป็นข้อ Word Form! มองแค่ 2 คำหน้าและหลังช่องว่างแล้วกาใน 10 วิ ไม่ต้องเสียเวลาแปล!" },
          { title: "กับดักตัวลงท้าย -ly ที่เป็น Adjective (ไม่ใช่ Adverb)!", detail: "จำ 4 คำนี้ไว้ให้แม่น: friendly, costly, timely, likely — ลงท้าย -ly แต่เป็น Adjective นะครับ! (เช่น a timely response = การตอบกลับที่ทันเวลา)" }
        ],
        drills: [
          {
            type: "mc",
            prompt: "The company achieved _______ growth in online sales during the holiday season.",
            options: ["remark", "remarkable", "remarkably", "remarked"],
            answer: 1,
            explainTh: "หลังช่องว่างเป็นคำนาม 'growth' (การเติบโต) → ต้องใช้ Adjective (-able) ขยายคำนาม → ตอบ 'remarkable' ใน 5 วิ!"
          },
          {
            type: "mc",
            prompt: "All delivery drivers must check the tire pressure _______ before departing.",
            options: ["care", "careful", "carefully", "carefulness"],
            answer: 2,
            explainTh: "ขยายกริยา 'check' (ตรวจเช็กอย่างระมัดระวัง) → ต้องใช้ Adverb (-ly) → ตอบ 'carefully' ครับ!"
          },
          {
            type: "mc",
            prompt: "We appreciate your _______ in completing the customer satisfaction survey.",
            options: ["cooperate", "cooperative", "cooperation", "cooperatively"],
            answer: 2,
            explainTh: "หลังคำแสดงความเป็นเจ้าของ 'your' ต้องตามด้วยคำนาม (-tion) → ตอบ 'cooperation' (ความร่วมมือ) ครับ!"
          },
          {
            type: "mc",
            prompt: "The new automated workflow has _______ reduced processing errors.",
            options: ["dramatic", "dramatically", "drama", "dramatize"],
            answer: 1,
            explainTh: "โครงสร้าง 'has + [Adverb] + V3 (reduced)' → ต้องใส่ Adverb (-ly) คั่นกลาง → ตอบ 'dramatically' ครับ!"
          },
          {
            type: "mc",
            prompt: "Thank you for your _______ response to our urgent inquiry.",
            options: ["time", "timely", "timing", "timed"],
            answer: 1,
            explainTh: "กับดักคำ -ly ที่เป็น Adjective! 'timely' (ทันเวลา) วางหน้าคำนาม 'response' เป็นสำนวนอีเมล TOEIC ยอดฮิตครับ!"
          }
        ]
      },

      // =====================================================================
      // STAGE 6: PART 5 HIGH-FREQUENCY GRAMMAR TRAPS (700+ LEVEL)
      // =====================================================================
      {
        id: "toeic-bc-6",
        order: 6,
        badge: "ด่าน 6 • Part 5 ไวยากรณ์จุดตาย",
        levelTag: "Part 5 • ระดับ 700+",
        color: "#D97706",
        title: "พิชิต Part 5 ไวยากรณ์ 700+: คำเชื่อม บุพบท & Tense",
        subtitle: "เคลียร์ขาด 5 จุดไวยากรณ์ที่แยกคนได้ 550 ออกจาก 750+: Despite vs Although, by vs until, Passive, และ Collocations",
        estMin: "11 นาที",
        xpReward: 25,
        briefings: [
          {
            heading: "5 คู่ไวยากรณ์ออกสอบ TOEIC แทบทุกรอบ",
            points: [
              "คำเชื่อม (+ S+V ประโยค): Although / Even though / Because / While / Unless | บุพบท (+ คำนาม/V-ing): Despite / In spite of / Because of / Due to / During",
              "by + เวลา (ภายในไม่เกิน deadline เช่น submit by Friday) vs until + เวลา (ทำต่อเนื่องไปจนถึง เช่น open until 9 P.M.)",
              "Passive Voice: ถ้าประธานเป็น 'สิ่งของ/รายงาน/สินค้า' ทำเองไม่ได้ → ต้องใช้ be + V3 (เช่น will be shipped / was approved)",
              "กริยาคู่กับ Preposition ตายตัว: comply with, eligible for, responsible for, participate in, subscribe to, in accordance with"
            ]
          }
        ],
        vocab: [
          { word: "despite", phoneticTh: "ดิส-ไพท์", meaningTh: "ทั้งๆ ที่ (+ คำนาม/V-ing เท่านั้น!)", example: "Despite the rain, the outdoor concert continued.", exampleTh: "ทั้งๆ ที่ฝนตก คอนเสิร์ตกลางแจ้งก็ยังดำเนินต่อ" },
          { word: "whereas", phoneticTh: "แวร์-แอส", meaningTh: "ในขณะที่ (เชื่อมประโยคเปรียบเทียบขัดแย้ง)", example: "Branch A grew 10%, whereas Branch B stayed flat.", exampleTh: "สาขา A โต 10% ในขณะที่สาขา B คงที่" },
          { word: "eligible", phoneticTh: "เอล-ลิ-จิ-เบิล", meaningTh: "มีสิทธิ์ได้รับ (ใช้คู่กับ for)", example: "Full-time staff are eligible for health benefits.", exampleTh: "พนักงานประจำมีสิทธิ์ได้รับสวัสดิการสุขภาพ" },
          { word: "comply with", phoneticTh: "คอม-พลาย วิธ", meaningTh: "ปฏิบัติตาม (กฎ/มาตรฐาน)", example: "All vendors must comply with safety rules.", exampleTh: "ผู้ขายทุกรายต้องปฏิบัติตามกฎความปลอดภัย" },
          { word: "unless", phoneticTh: "อัน-เลส", meaningTh: "เว้นเสียแต่ว่า (= if ... not)", example: "Orders ship today unless noted otherwise.", exampleTh: "ออเดอร์จะจัดส่งวันนี้ เว้นแต่ระบุไว้เป็นอย่างอื่น" },
          { word: "in accordance with", phoneticTh: "อิน อะ-คอร์-แดนซ์ วิธ", meaningTh: "ตาม / สอดคล้องกับ (นโยบาย)", example: "Refunds are processed in accordance with store policy.", exampleTh: "การคืนเงินดำเนินการตามนโยบายร้านค้า" }
        ],
        hacks: [
          { title: "เช็กง่ายๆ ระหว่าง Despite กับ Although ใน 3 วิ!", detail: "ดูหลังช่องว่างจนถึงเครื่องหมายคอมม่า (,): ถ้า 'มีคำกริยาแท้ (Verb)' → ใช้ Although/Because | ถ้า 'ไม่มี Verb (มีแต่นาม)' → ใช้ Despite/Due to!" },
          { title: "จำเซตคำตอบ 'by + วัน/เวลา' กับกริยา submit / complete / return", detail: "ถ้าเจอกริยาพวกส่งงาน/ทำให้เสร็จ (submit, finalize, register, return) 95% คู่กับ 'by' (ภายใน) ไม่ใช่ 'until' ครับ!" }
        ],
        drills: [
          {
            type: "mc",
            prompt: "_______ the tight deadline, the design team delivered all mockups on time.",
            options: ["Although", "Despite", "Because", "While"],
            answer: 1,
            explainTh: "หลังช่องว่างคือ 'the tight deadline' (คำนามวลี ไม่มี Verb แท้) + ความหมายขัดแย้ง → ตอบ 'Despite' ทันที!"
          },
          {
            type: "mc",
            prompt: "The exhibition hall will remain open _______ 8:00 P.M. this Saturday.",
            options: ["by", "until", "during", "within"],
            answer: 1,
            explainTh: "'remain open' (เปิดให้บริการต่อเนื่องไปจนถึง 2 ทุ่ม) → ใช้ 'until' ครับ!"
          },
          {
            type: "mc",
            prompt: "All safety inspection reports must be submitted _______ 5:00 P.M. on Friday.",
            options: ["until", "by", "since", "among"],
            answer: 1,
            explainTh: "'be submitted' (ต้องส่งภายในกำหนด deadline) → ใช้ 'by' ครับ!"
          },
          {
            type: "mc",
            prompt: "Every food supplier is required to comply _______ strict hygiene standards.",
            options: ["to", "for", "with", "about"],
            answer: 2,
            explainTh: "Collocation ออกสอบประจำ: 'comply with' (ปฏิบัติตามมาตรฐาน) ใช้กับ with เสมอครับ!"
          },
          {
            type: "mc",
            prompt: "Once the final contract _______ by both parties, construction will begin immediately.",
            options: ["signs", "is signed", "signing", "will sign"],
            answer: 1,
            explainTh: "ประธาน 'the final contract' (สัญญา) เซ็นตัวเองไม่ได้ ต้อง 'ถูกเซ็น' + หลัง Once (clause เวลา) ใช้ Present ไม่ใช้ will → ตอบ 'is signed' ครับ!"
          }
        ]
      },

      // =====================================================================
      // STAGE 7: PART 6 & PART 7 — EMAIL, NOTICE & SCANNING MASTERY
      // =====================================================================
      {
        id: "toeic-bc-7",
        order: 7,
        badge: "ด่าน 7 • Part 6 & 7 สแกนอ่านไว",
        levelTag: "Part 6–7 • 70 ข้อพาร์ตอ่าน",
        color: "#0284C7",
        title: "พิชิต Part 6 & Part 7: สแกนอีเมล ตาราง และโจทย์ NOT",
        subtitle: "เทคนิคอ่านไวไม่แปลทุกบรรทัด จับจุดหัวอีเมล วิธีทำข้อ 'เติมทั้งประโยค' ใน Part 6 และวิธีปราบข้อ NOT / Inference ใน Part 7",
        estMin: "11 นาที",
        xpReward: 25,
        briefings: [
          {
            heading: "สูตรพิชิต Part 7 (54 ข้อ) ให้ทันเวลาแบบชิลๆ",
            points: [
              "1. ดูหัวกระดาษก่อน (Header Scan): อ่าน To / From / Date / Subject แค่ 5 วินาที ก็ตอบข้อ 'What is the purpose of this email?' ได้ทันที!",
              "2. อ่านคำถามก่อนอ่านเนื้อหา: จับคีย์เวิร์ดตัวเลข ชื่อคน วัน-เวลา หรือคำพิมพ์ใหญ่ แล้ววิ่งสายตาไปหาจุดนั้นในบทความ",
              "3. ข้อ 'Which is NOT mentioned?': ทำเป็นข้อสุดท้ายของบทความนั้น เพราะตอนทำข้ออื่นคุณอ่านเนื้อหาผ่านตามาหมดแล้ว!",
              "4. บทความคู่/สาม (Double/Triple Passages): คำถาม 1–2 ข้อสุดท้ายมักต้อง 'เชื่อมข้อมูล 2 ตารางเข้าด้วยกัน' (เช่น ดูชื่อคอร์สในอีเมล แล้วเอาไปเทียบราคาในตาราง!)"
            ]
          }
        ],
        vocab: [
          { word: "enclosed", phoneticTh: "เอ็น-โคลสด์", meaningTh: "ที่แนบมาพร้อมจดหมาย (อีเมลใช้ attached)", example: "Please find the signed invoice enclosed.", exampleTh: "กรุณาดูใบแจ้งหนี้ที่ลงนามแล้วซึ่งแนบมาพร้อมนี้" },
          { word: "reimburse", phoneticTh: "รี-อิม-เบิร์ส", meaningTh: "ชดเชย / คืนเงินที่สำรองจ่าย", example: "The company will reimburse all taxi fares.", exampleTh: "บริษัทจะคืนเงินค่าแท็กซี่ทั้งหมดให้" },
          { word: "mandatory", phoneticTh: "แมน-ดะ-ทอ-รี่", meaningTh: "บังคับ / จำเป็นต้องเข้าร่วม (= required)", example: "Attendance at the safety briefing is mandatory.", exampleTh: "การเข้าร่วมฟังบรรยายความปลอดภัยเป็นข้อบังคับ" },
          { word: "notify", phoneticTh: "โน-ทิ-ไฟ", meaningTh: "แจ้งให้ทราบ (= inform)", example: "Please notify HR if your address changes.", exampleTh: "กรุณาแจ้งฝ่ายบุคคลหากที่อยู่ของคุณเปลี่ยน" },
          { word: "courtesy", phoneticTh: "เคอ-ทะ-ซี่", meaningTh: "ความมีน้ำใจ / ฟรีเพื่ออำนวยความสะดวก", example: "A courtesy shuttle runs every 20 minutes.", exampleTh: "มีรถรับส่งฟรีวิ่งให้บริการทุก 20 นาที" },
          { word: "deadline", phoneticTh: "เดด-ไลน์", meaningTh: "กำหนดส่งวันสุดท้าย", example: "The registration deadline has been extended.", exampleTh: "กำหนดวันปิดรับสมัครถูกขยายเวลาออกไปแล้ว" }
        ],
        hacks: [
          { title: "Part 6 ข้อเติมทั้งประโยค (Sentence Insertion)", detail: "ให้สังเกตคำสรรพนาม (this, it, they, such) และคำเชื่อม (However, Therefore, For example) ในประโยคก่อนหน้าและหลังช่องว่าง จะล็อกคำตอบได้แม่นยำ!" },
          { title: "เจอคำว่า 'attached' หรือ 'enclosed' ในอีเมล", detail: "90% ของข้อสอบจะถามว่า 'What is included with the email?' ให้สแกนหาคำรอบๆ attached / enclosed ทันที!" }
        ],
        drills: [
          {
            type: "mc",
            passage: "MEMO — To: All Marketing Staff | From: Director of Operations\nSubject: Mandatory Training on New CRM Tool\n\nNext Thursday, June 18, all marketing staff are required to attend a 90-minute training session on our upgraded CRM platform. Sessions are offered at 10:00 A.M. and 2:00 P.M. in Training Room 3. Please bring your company laptop. Lunch vouchers will be provided to afternoon attendees. Notify Ms. Ploy by Tuesday if you are traveling for client business.",
            prompt: "What is the main purpose of this memo?",
            options: [
              "To announce a new lunch menu",
              "To inform staff about a required software training",
              "To replace broken company laptops",
              "To cancel Thursday's client visits"
            ],
            answer: 1,
            explainTh: "อ่านแค่บรรทัด Subject: 'Mandatory Training on New CRM Tool' → 'required software training' ตอบได้ใน 5 วินาทีครับ!"
          },
          {
            type: "mc",
            passage: "MEMO — To: All Marketing Staff | From: Director of Operations\nSubject: Mandatory Training on New CRM Tool\n\nNext Thursday, June 18, all marketing staff are required to attend a 90-minute training session on our upgraded CRM platform. Sessions are offered at 10:00 A.M. and 2:00 P.M. in Training Room 3. Please bring your company laptop. Lunch vouchers will be provided to afternoon attendees. Notify Ms. Ploy by Tuesday if you are traveling for client business.",
            prompt: "What are employees asked to bring to the session?",
            options: ["A printed manual", "Their company laptop", "A lunch box", "Their passport"],
            answer: 1,
            explainTh: "สแกนหาคำว่า bring → 'Please bring your company laptop.' ชัดเจนครับ!"
          },
          {
            type: "mc",
            passage: "MEMO — To: All Marketing Staff | From: Director of Operations\nSubject: Mandatory Training on New CRM Tool\n\nNext Thursday, June 18, all marketing staff are required to attend a 90-minute training session on our upgraded CRM platform. Sessions are offered at 10:00 A.M. and 2:00 P.M. in Training Room 3. Please bring your company laptop. Lunch vouchers will be provided to afternoon attendees. Notify Ms. Ploy by Tuesday if you are traveling for client business.",
            prompt: "Who should contact Ms. Ploy by Tuesday?",
            options: [
              "Staff who prefer the morning session",
              "Staff who need a lunch voucher",
              "Staff who will be away on a business trip",
              "All new interns"
            ],
            answer: 2,
            explainTh: "บรรทัดสุดท้าย: 'Notify Ms. Ploy by Tuesday if you are traveling for client business.' (Paraphrase: away on a business trip)!"
          },
          {
            type: "mc",
            prompt: "Part 6 เติมประโยค: 'Our warehouse experienced an unexpected power outage this morning. [_______] We apologize for any delay in dispatching your order.' ข้อใดเชื่อมได้เนียนที่สุด?",
            options: [
              "As a result, several morning shipments were temporarily halted.",
              "The annual staff picnic will take place at the beach.",
              "Thank you for applying for the receptionist position.",
              "Free parking is available behind the café."
            ],
            answer: 0,
            explainTh: "ประโยคหน้า 'ไฟดับที่คลังสินค้า' + ประโยคหลัง 'ขออภัยที่ส่งออเดอร์ช้า' → ต้องเชื่อมด้วยเหตุผล 'As a result, several morning shipments were temporarily halted.' ครับ!"
          },
          {
            type: "mc",
            prompt: "คำว่า 'reimburse' ในอีเมลฝ่ายบัญชีของ TOEIC มีความหมายตรงกับข้อใด?",
            options: ["เก็บค่าปรับล่าช้า", "คืนเงินที่พนักงานสำรองจ่ายไปก่อน", "ยกเลิกบัตรเครดิต", "อนุมัติวันลาพักร้อน"],
            answer: 1,
            explainTh: "reimburse = ชดเชย/เบิกคืนเงินค่าเดินทางหรือค่าใช้จ่ายที่ออกแทนบริษัทไปก่อนครับ!"
          }
        ]
      },

      // =====================================================================
      // STAGE 8: FINAL BOSS & 120-MIN EXAM DAY PLAYBOOK
      // =====================================================================
      {
        id: "toeic-bc-8",
        order: 8,
        badge: "ด่าน 8 • ซ้อมใหญ่ Final Boss",
        levelTag: "Final Boss • 750–850+",
        color: "#0F172A",
        title: "ซ้อมใหญ่ TOEIC ครบเครื่อง & คู่มือเอาตัวรอดวันสอบจริง",
        subtitle: "รวมศัพท์ระดับ 800+ กลยุทธ์ฝนกระดาษคำตอบประหยัดเวลา และซ้อมใหญ่ 5 ข้อรวมทุกสกิลก่อนลงสนามสอบจำลอง!",
        estMin: "12 นาที",
        xpReward: 30,
        isFinalStage: true,
        briefings: [
          {
            heading: "คู่มือวันสอบ TOEIC จริง (ศูนย์สอบ CPA ไทย / นานาชาติ)",
            points: [
              "สิ่งที่ต้องพก: บัตรประชาชนตัวจริง (หรือพาสปอร์ต) เท่านั้น! ดินสอ 2B และยางลบศูนย์สอบมีเตรียมให้ (ห้ามนำนาฬิกาอัจฉริยะ มือถือ หรือปากกาเข้าห้องสอบ)",
              "เทคนิคฝนกระดาษคำตอบแบบประหยัดเวลา: ใน Part 7 ให้ทำครบทั้ง 1 บทความ (3–5 ข้อ) ติ๊กเบาๆ ในโจทย์ก่อน แล้วค่อยฝนรวดเดียว 5 ข้อ จะประหยัดเวลาเปลี่ยนมือได้เกือบ 5 นาที!",
              "การดูแลพลังสมอง 120 นาที: นอนให้พอ 7 ชม. และไม่ทานมื้อหนักจัดก่อนสอบ เพราะช่วง Part 7 นาทีที่ 90 เป็นช่วงที่คนสอบง่วงและเสียคะแนนมากที่สุด!"
            ]
          }
        ],
        vocab: [
          { word: "substantial", phoneticTh: "ซับ-สแตน-เชิล", meaningTh: "จำนวนมาก / มหาศาล (= significant)", example: "The upgrade brought substantial cost savings.", exampleTh: "การอัปเกรดช่วยประหยัดต้นทุนได้อย่างมหาศาล" },
          { word: "implement", phoneticTh: "อิม-พลิ-เมนท์", meaningTh: "นำไปปฏิบัติจริง / เริ่มใช้ (นโยบาย/ระบบ)", example: "Management will implement the new policy in July.", exampleTh: "ผู้บริหารจะเริ่มใช้นโยบายใหม่ในเดือนกรกฎาคม" },
          { word: "accommodate", phoneticTh: "อะ-คอม-โม-เดท", meaningTh: "รองรับ (จำนวนคน) / อำนวยความสะดวก", example: "The ballroom can accommodate 400 guests.", exampleTh: "ห้องจัดเลี้ยงรองรับแขกได้ 400 คน" },
          { word: "streamline", phoneticTh: "สตรีม-ไลน์", meaningTh: "ปรับขั้นตอนให้กระชับรวดเร็วขึ้น", example: "The app helps streamline online checkout.", exampleTh: "แอปช่วยปรับขั้นตอนชำระเงินให้รวดเร็วยิ่งขึ้น" },
          { word: "discrepancy", phoneticTh: "ดิส-เครพ-เพิน-ซี่", meaningTh: "ความคลาดเคลื่อน / ตัวเลขไม่ตรงกัน", example: "Please report any billing discrepancy immediately.", exampleTh: "กรุณาแจ้งทันทีหากพบตัวเลขในบิลคลาดเคลื่อน" },
          { word: "tentative", phoneticTh: "เทน-ทะ-ทีฟ", meaningTh: "ชั่วคราว / ยังไม่สรุปแน่นอน", example: "Here is the tentative schedule for next month.", exampleTh: "นี่คือกำหนดการฉบับร่างสำหรับเดือนหน้า" }
        ],
        hacks: [
          { title: "อย่าเปลี่ยนคำตอบถ้าไม่มีเหตุผลใหม่!", detail: "งานวิจัยพบว่าเมื่อผู้สอบ TOEIC ย้อนกลับมาแก้คำตอบด้วยความลังเล มีโอกาสเปลี่ยนจาก 'ถูกเป็นผิด' มากกว่า 'ผิดเป็นถูก'!" },
          { title: "จบด่านนี้แล้วลุย 'ศูนย์ฝึกข้อสอบ TOEIC (Part 1–7)' ได้เลย!", detail: "ลองจับเวลาจริงใน TOEIC Full Mini Mock เพื่อดูคะแนนเทียบ 10–990 ของคุณทันทีหลังจบด่านนี้ครับ!" }
        ],
        drills: [
          {
            type: "listen",
            audioLines: [
              { speaker: "Question", gender: "female", text: "Haven't we already sent the revised contract to the client?" },
              { speaker: "A", gender: "male", text: "A. The legal team is still reviewing page three." },
              { speaker: "B", gender: "male", text: "B. Yes, she is a very polite client." },
              { speaker: "C", gender: "male", text: "C. Send it by express mail yesterday." }
            ],
            transcript: "Q: Haven't we already sent the revised contract to the client? / A. The legal team is still reviewing page three. / B. Yes, she is polite. / C. Send it yesterday.",
            prompt: "Final Boss (Part 2): ฟังคำถามปฏิเสธและเลือกคำตอบอ้อมที่ถูกต้อง:",
            options: ["(A)", "(B)", "(C)"],
            answer: 0,
            explainTh: "ตอบ (A) 'ทีมกฎหมายยังตรวจหน้า 3 อยู่เลย' (สื่อโดยนัยว่ายังไม่ได้ส่ง) แม่นสไตล์ TOEIC 800+ เป๊ะครับ!"
          },
          {
            type: "listen",
            audioLines: [
              { speaker: "Man", gender: "male", text: "Suda, I noticed a discrepancy on this month's catering invoice — they billed us for eighty guests instead of fifty." },
              { speaker: "Woman", gender: "female", text: "Good catch! Let me call the vendor right away and ask them to issue a corrected invoice before we process payment." }
            ],
            transcript: "M: I noticed a discrepancy on the catering invoice — they billed us for 80 guests instead of 50. / W: I'll call the vendor right away to issue a corrected invoice before payment.",
            prompt: "Final Boss (Part 3): Why does the woman plan to call the vendor?",
            options: [
              "To order food for thirty more guests",
              "To request a corrected bill",
              "To cancel next month's conference",
              "To complain about cold food"
            ],
            answer: 1,
            explainTh: "Paraphrase: 'issue a corrected invoice' = 'request a corrected bill' (ขอใบแจ้งหนี้ฉบับแก้ไข) ครับ!"
          },
          {
            type: "mc",
            prompt: "Final Boss (Part 5 Word Form): The newly renovated auditorium can comfortably _______ up to 500 conference attendees.",
            options: ["accommodate", "accommodation", "accommodating", "accommodated"],
            answer: 0,
            explainTh: "หลัง Modal Verb 'can + (adverb) + [V.inf]' → ใช้กริยาช่อง 1 ไม่ผัน 'accommodate' (รองรับผู้เข้าร่วมงานได้ถึง 500 คน)!"
          },
          {
            type: "mc",
            prompt: "Final Boss (Part 5 Grammar): _______ the warehouse upgraded its barcode scanners, order accuracy has risen to 99.8%.",
            options: ["During", "Since", "Despite", "Until"],
            answer: 1,
            explainTh: "โครงสร้าง 'Since + Past Simple (upgraded), Present Perfect (has risen)' = นับตั้งแต่คลังสินค้าอัปเกรดเครื่องสแกน ความแม่นยำก็เพิ่มขึ้นเป็น 99.8%!"
          },
          {
            type: "mc",
            passage: "EMAIL — Subject: Tentative Schedule for Bangkok Tech Summit\nDear Speakers,\nAttached is our tentative schedule for October 12. Please note that room assignments may change depending on final registration numbers. If you require special audio equipment or need to adjust your time slot, please notify the event coordinator no later than September 25.",
            prompt: "Final Boss (Part 7): What is indicated about the schedule?",
            options: [
              "It has already been finalized and cannot be changed.",
              "It is subject to modification before the event.",
              "It will be held on September 25.",
              "Audio equipment is not available."
            ],
            answer: 1,
            explainTh: "'tentative schedule' + 'room assignments may change' → Paraphrase เป็น 'subject to modification' (อาจมีการเปลี่ยนแปลงได้) ระดับ 800+ ครับ!"
          }
        ]
      }
    ]
  };
})();
