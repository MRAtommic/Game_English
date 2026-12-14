(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  var SCENE_SVGS = {
    meeting: '<svg viewBox="0 0 280 150" width="280" height="150" aria-hidden="true"><rect width="280" height="150" rx="14" fill="#EFF6FF"/><rect x="18" y="16" width="118" height="62" rx="6" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2"/><polyline points="30,62 56,42 82,50 116,28" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="44" y="102" width="192" height="14" rx="4" fill="#94A3B8"/><rect x="64" y="116" width="10" height="22" fill="#64748B"/><rect x="206" y="116" width="10" height="22" fill="#64748B"/><circle cx="176" cy="54" r="14" fill="#FDBA74"/><path d="M156 102 C156 76 196 76 196 102" fill="#1D4ED8"/><line x1="164" y1="74" x2="132" y2="52" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/><circle cx="222" cy="64" r="12" fill="#FED7AA"/><path d="M204 102 C204 80 240 80 240 102" fill="#0F766E"/><rect x="198" y="92" width="24" height="10" rx="2" fill="#334155"/></svg>',
    warehouse: '<svg viewBox="0 0 280 150" width="280" height="150" aria-hidden="true"><rect width="280" height="150" rx="14" fill="#FEF3C7"/><rect x="24" y="34" width="66" height="96" rx="4" fill="#FDE68A" stroke="#D97706" stroke-width="2"/><rect x="32" y="46" width="24" height="20" rx="2" fill="#B45309"/><rect x="60" y="46" width="22" height="20" rx="2" fill="#D97706"/><rect x="32" y="74" width="50" height="20" rx="2" fill="#92400E"/><rect x="188" y="54" width="66" height="76" rx="4" fill="#FDE68A" stroke="#D97706" stroke-width="2"/><rect x="196" y="66" width="24" height="22" rx="2" fill="#B45309"/><rect x="224" y="66" width="22" height="22" rx="2" fill="#D97706"/><circle cx="136" cy="56" r="14" fill="#FDBA74"/><path d="M122 50 C124 38 148 38 150 50 Z" fill="#F59E0B"/><path d="M116 116 C116 78 156 78 156 116" fill="#0369A1"/><rect x="148" y="76" width="20" height="24" rx="3" fill="#FFFFFF" stroke="#475569" stroke-width="2"/><line x1="152" y1="84" x2="164" y2="84" stroke="#64748B" stroke-width="2"/><line x1="152" y1="91" x2="162" y2="91" stroke="#64748B" stroke-width="2"/></svg>'
  };

  DATA.TOEIC_EXAMS = {
    sceneSvgs: SCENE_SVGS,
    sets: [
      {
        id: "toeic-full-mini",
        badge: "TOEIC Part 1–7",
        title: "TOEIC Full Mini Mock (ครบทั้ง 7 พาร์ต)",
        subtitle: "จำลองข้อสอบ Listening & Reading ครบทุกพาร์ต ประเมินคะแนนเทียบ 10–990 พร้อมเฉลยละเอียด",
        color: "#1D4ED8",
        durationMin: 18,
        targetBand: "เป้า 550–800+",
        sections: [
          { id: "listening", name: "Listening (Part 1–4)", maxScore: 495 },
          { id: "reading", name: "Reading (Part 5–7)", maxScore: 495 }
        ],
        questions: [
          // PART 1: Photographs (2 Qs)
          {
            id: "t1-p1-1",
            section: "listening",
            partLabel: "Part 1: Photographs (ฟังประโยคที่ตรงกับภาพ)",
            sceneKey: "meeting",
            audioLines: [
              { speaker: "Narrator", gender: "female", text: "A. A presenter is pointing at a chart on the board." },
              { speaker: "Narrator", gender: "female", text: "B. People are clearing papers off a dining table." },
              { speaker: "Narrator", gender: "female", text: "C. A woman is erasing notes from a glass window." },
              { speaker: "Narrator", gender: "female", text: "D. Chairs are being stacked against a wall." }
            ],
            prompt: "ฟังคำบรรยายทั้ง 4 ข้อ (A–D) แล้วเลือกข้อที่ตรงกับภาพมากที่สุด",
            options: ["(A)", "(B)", "(C)", "(D)"],
            optionTranscripts: [
              "A. A presenter is pointing at a chart on the board.",
              "B. People are clearing papers off a dining table.",
              "C. A woman is erasing notes from a glass window.",
              "D. Chairs are being stacked against a wall."
            ],
            answer: 0,
            explainTh: "ตอบ (A) ในภาพมีผู้นำเสนอกำลังชี้ที่กราฟบนกระดาน (pointing at a chart on the board) ส่วนข้ออื่นไม่ตรงกับสิ่งที่เกิดขึ้นในภาพครับ"
          },
          {
            id: "t1-p1-2",
            section: "listening",
            partLabel: "Part 1: Photographs (ฟังประโยคที่ตรงกับภาพ)",
            sceneKey: "warehouse",
            audioLines: [
              { speaker: "Narrator", gender: "male", text: "A. A worker is driving a delivery truck outdoors." },
              { speaker: "Narrator", gender: "male", text: "B. Boxes are scattered across an empty sidewalk." },
              { speaker: "Narrator", gender: "male", text: "C. A worker wearing a helmet is checking a clipboard in a storage area." },
              { speaker: "Narrator", gender: "male", text: "D. Customers are paying at a grocery counter." }
            ],
            prompt: "ฟังคำบรรยายทั้ง 4 ข้อ (A–D) แล้วเลือกข้อที่ตรงกับภาพมากที่สุด",
            options: ["(A)", "(B)", "(C)", "(D)"],
            optionTranscripts: [
              "A. A worker is driving a delivery truck outdoors.",
              "B. Boxes are scattered across an empty sidewalk.",
              "C. A worker wearing a helmet is checking a clipboard in a storage area.",
              "D. Customers are paying at a grocery counter."
            ],
            answer: 2,
            explainTh: "ตอบ (C) พนักงานสวมหมวกนิรภัย (wearing a helmet) กำลังตรวจเช็กคลิปบอร์ดในคลังสินค้า (storage area) ตรงกับภาพพอดีครับ"
          },

          // PART 2: Question-Response (3 Qs)
          {
            id: "t1-p2-1",
            section: "listening",
            partLabel: "Part 2: Question–Response (ฟังคำถามและเลือกคำตอบ)",
            audioLines: [
              { speaker: "Question", gender: "female", text: "When will the quarterly sales report be finalized?" },
              { speaker: "A", gender: "male", text: "A. By Friday afternoon at the latest." },
              { speaker: "B", gender: "male", text: "B. In the third-floor conference room." },
              { speaker: "C", gender: "male", text: "C. Yes, the sales team is very friendly." }
            ],
            prompt: "ฟังคำถามและตัวเลือก (A)–(C) แล้วเลือกคำตอบที่เหมาะสมที่สุด",
            options: ["(A)", "(B)", "(C)"],
            optionTranscripts: [
              "A. By Friday afternoon at the latest.",
              "B. In the third-floor conference room.",
              "C. Yes, the sales team is very friendly."
            ],
            answer: 0,
            explainTh: "คำถามขึ้นต้นด้วย 'When' (เมื่อไหร่) → ต้องตอบเวลา ตอบ (A) 'ภายในบ่ายวันศุกร์อย่างช้าที่สุด' ข้อ B เป็นสถานที่ และข้อ C เป็น Yes/No ซึ่งผิดกับคำถาม Wh-question ครับ"
          },
          {
            id: "t1-p2-2",
            section: "listening",
            partLabel: "Part 2: Question–Response (ฟังคำถามและเลือกคำตอบ)",
            audioLines: [
              { speaker: "Question", gender: "male", text: "Why was the client workshop postponed?" },
              { speaker: "A", gender: "female", text: "A. At the downtown convention center." },
              { speaker: "B", gender: "female", text: "B. Because the keynote speaker missed her flight." },
              { speaker: "C", gender: "female", text: "C. About forty attendees signed up." }
            ],
            prompt: "ฟังคำถามและตัวเลือก (A)–(C) แล้วเลือกคำตอบที่เหมาะสมที่สุด",
            options: ["(A)", "(B)", "(C)"],
            optionTranscripts: [
              "A. At the downtown convention center.",
              "B. Because the keynote speaker missed her flight.",
              "C. About forty attendees signed up."
            ],
            answer: 1,
            explainTh: "คำถาม 'Why was ... postponed?' (ทำไมถึงเลื่อน) → ตอบเหตุผล (B) 'เพราะวิทยากรหลักตกเครื่องบิน'"
          },
          {
            id: "t1-p2-3",
            section: "listening",
            partLabel: "Part 2: Question–Response (ฟังคำถามและเลือกคำตอบ)",
            audioLines: [
              { speaker: "Question", gender: "female", text: "Could you show me how to reset the office printer?" },
              { speaker: "A", gender: "male", text: "A. The art show opens next month." },
              { speaker: "B", gender: "male", text: "B. I printed twenty copies yesterday." },
              { speaker: "C", gender: "male", text: "C. Sure, let me finish this email first." }
            ],
            prompt: "ฟังคำถามและตัวเลือก (A)–(C) แล้วเลือกคำตอบที่เหมาะสมที่สุด",
            options: ["(A)", "(B)", "(C)"],
            optionTranscripts: [
              "A. The art show opens next month.",
              "B. I printed twenty copies yesterday.",
              "C. Sure, let me finish this email first."
            ],
            answer: 2,
            explainTh: "กับดัก TOEIC คลาสสิก! ข้อ A เล่นคำพ้อง 'show' และข้อ B เล่นคำพ้อง 'printed' แต่คำถามคือการขอความช่วยเหลือ → ตอบรับ (C) 'ได้สิ ขอฉันพิมพ์อีเมลนี้ให้เสร็จก่อนนะ'"
          },

          // PART 3: Conversations (3 Qs sharing 1 dialogue)
          {
            id: "t1-p3-1",
            section: "listening",
            partLabel: "Part 3: Conversations (ฟังบทสนทนาที่ทำงาน)",
            audioLines: [
              { speaker: "Woman", gender: "female", text: "Hi Mark, did the catering company confirm the lunch order for tomorrow's board meeting?" },
              { speaker: "Man", gender: "male", text: "Yes, they did. However, they said the delivery van might arrive thirty minutes later than planned because of road construction." },
              { speaker: "Woman", gender: "female", text: "Oh, that's tight. Let's push the lunch break back to twelve-thirty and notify everyone by email right away." }
            ],
            prompt: "What problem does the man mention?",
            options: [
              "The caterer canceled the lunch order.",
              "The food delivery may be delayed.",
              "The conference room is double-booked.",
              "Several board members cannot attend."
            ],
            answer: 1,
            explainTh: "ผู้ชายบอกว่า 'the delivery van might arrive thirty minutes later than planned' = รถส่งอาหารอาจมาช้ากว่ากำหนด 30 นาที → ตอบข้อ B (may be delayed) ครับ"
          },
          {
            id: "t1-p3-2",
            section: "listening",
            partLabel: "Part 3: Conversations (ฟังบทสนทนาที่ทำงาน)",
            audioLines: [
              { speaker: "Woman", gender: "female", text: "Hi Mark, did the catering company confirm the lunch order for tomorrow's board meeting?" },
              { speaker: "Man", gender: "male", text: "Yes, they did. However, they said the delivery van might arrive thirty minutes later than planned because of road construction." },
              { speaker: "Woman", gender: "female", text: "Oh, that's tight. Let's push the lunch break back to twelve-thirty and notify everyone by email right away." }
            ],
            prompt: "What is the cause of the delay?",
            options: [
              "A broken kitchen oven",
              "Heavy rain",
              "Road construction",
              "A staffing shortage"
            ],
            answer: 2,
            explainTh: "ผู้ชายระบุสาเหตุชัดเจนว่า 'because of road construction' (เพราะมีการซ่อมถนน) ครับ"
          },
          {
            id: "t1-p3-3",
            section: "listening",
            partLabel: "Part 3: Conversations (ฟังบทสนทนาที่ทำงาน)",
            audioLines: [
              { speaker: "Woman", gender: "female", text: "Hi Mark, did the catering company confirm the lunch order for tomorrow's board meeting?" },
              { speaker: "Man", gender: "male", text: "Yes, they did. However, they said the delivery van might arrive thirty minutes later than planned because of road construction." },
              { speaker: "Woman", gender: "female", text: "Oh, that's tight. Let's push the lunch break back to twelve-thirty and notify everyone by email right away." }
            ],
            prompt: "What will the woman probably do next?",
            options: [
              "Find a new catering company",
              "Send an email about the new lunch time",
              "Drive to pick up the food herself",
              "Cancel tomorrow's board meeting"
            ],
            answer: 1,
            explainTh: "ผู้หญิงพูดปิดท้ายว่า 'Let's push the lunch break back to 12:30 and notify everyone by email right away' → ส่งอีเมลแจ้งเวลาพักเที่ยงใหม่ครับ"
          },

          // PART 4: Short Talks (3 Qs)
          {
            id: "t1-p4-1",
            section: "listening",
            partLabel: "Part 4: Short Talks (ฟังประกาศสั้น)",
            audioLines: [
              { speaker: "Announcer", gender: "male", text: "Attention all passengers waiting for Flight TG 602 to Tokyo. Due to a routine safety inspection, boarding has been moved from Gate 14 to Gate 22." },
              { speaker: "Announcer", gender: "male", text: "Boarding will begin at nine-fifteen. Please have your boarding pass and passport ready. Thank you for your patience." }
            ],
            prompt: "Where is this announcement most likely being made?",
            options: [
              "At a train station",
              "At an airport",
              "Inside a hotel lobby",
              "On a cruise ship"
            ],
            answer: 1,
            explainTh: "มีคำสำคัญ 'Flight TG 602', 'Gate 14', 'boarding pass and passport' → เป็นประกาศในสนามบิน (At an airport) แน่นอนครับ"
          },
          {
            id: "t1-p4-2",
            section: "listening",
            partLabel: "Part 4: Short Talks (ฟังประกาศสั้น)",
            audioLines: [
              { speaker: "Announcer", gender: "male", text: "Attention all passengers waiting for Flight TG 602 to Tokyo. Due to a routine safety inspection, boarding has been moved from Gate 14 to Gate 22." },
              { speaker: "Announcer", gender: "male", text: "Boarding will begin at nine-fifteen. Please have your boarding pass and passport ready. Thank you for your patience." }
            ],
            prompt: "What change is announced to the passengers?",
            options: [
              "The flight has been canceled.",
              "The boarding gate has been changed to Gate 22.",
              "Passengers must check in their luggage again.",
              "The destination was changed to Osaka."
            ],
            answer: 1,
            explainTh: "ประกาศแจ้งว่า 'boarding has been moved from Gate 14 to Gate 22' = ย้ายประตูขึ้นเครื่องไปที่ Gate 22 ครับ"
          },
          {
            id: "t1-p4-3",
            section: "listening",
            partLabel: "Part 4: Short Talks (ฟังประกาศสั้น)",
            audioLines: [
              { speaker: "Announcer", gender: "male", text: "Attention all passengers waiting for Flight TG 602 to Tokyo. Due to a routine safety inspection, boarding has been moved from Gate 14 to Gate 22." },
              { speaker: "Announcer", gender: "male", text: "Boarding will begin at nine-fifteen. Please have your boarding pass and passport ready. Thank you for your patience." }
            ],
            prompt: "When will boarding start?",
            options: ["At 8:15", "At 9:15", "At 9:50", "At 10:15"],
            answer: 1,
            explainTh: "ระวังกับดักตัวเลข! เสียงพูดว่า 'nine-fifteen' = 9:15 ไม่ใช่ 9:50 (nine-fifty) ครับ"
          },

          // PART 5: Incomplete Sentences (4 Qs)
          {
            id: "t1-p5-1",
            section: "reading",
            partLabel: "Part 5: Incomplete Sentences (เติมคำในประโยค)",
            prompt: "All employees must submit their travel expense receipts _______ the end of the month.",
            options: ["by", "during", "until", "since"],
            answer: 0,
            explainTh: "ใช้ 'by + กำหนดส่ง (deadline)' แปลว่า 'ภายในไม่เกิน...' (submit ... by the end of the month) ครับ ส่วน 'until' ใช้กับการกระทำที่ทำต่อเนื่องไปจนถึงเวลานั้น"
          },
          {
            id: "t1-p5-2",
            section: "reading",
            partLabel: "Part 5: Incomplete Sentences (เติมคำในประโยค)",
            prompt: "The new software update has _______ improved the speed of our customer database.",
            options: ["significant", "significantly", "significance", "signify"],
            answer: 1,
            explainTh: "โครงสร้าง 'has + [adverb] + V3 (improved)' → ต้องใช้ Adverb ลงท้ายด้วย -ly คือ 'significantly' เพื่อขยายกริยา improved ครับ"
          },
          {
            id: "t1-p5-3",
            section: "reading",
            partLabel: "Part 5: Incomplete Sentences (เติมคำในประโยค)",
            prompt: "_______ the heavy traffic downtown, Ms. Tanaka arrived ten minutes early for the interview.",
            options: ["Although", "Because", "Despite", "Unless"],
            answer: 2,
            explainTh: "หลังช่องว่างเป็นคำนามวลี 'the heavy traffic downtown' (ไม่มีประธาน+กริยา) และความหมายขัดแย้ง → ต้องใช้ 'Despite' (ทั้งๆ ที่) ส่วน Although ต้องตามด้วยประโยค (S+V) ครับ"
          },
          {
            id: "t1-p5-4",
            section: "reading",
            partLabel: "Part 5: Incomplete Sentences (เติมคำในประโยค)",
            prompt: "Customers who spend more than 1,500 baht are _______ for complimentary home delivery.",
            options: ["eligible", "capable", "familiar", "similar"],
            answer: 0,
            explainTh: "สำนวนออกสอบ TOEIC บ่อยมาก: 'be eligible for + นาม' = มีสิทธิ์ได้รับ... (มีสิทธิ์รับบริการส่งฟรีถึงบ้าน) ครับ"
          },

          // PART 6: Text Completion (3 Qs)
          {
            id: "t1-p6-1",
            section: "reading",
            partLabel: "Part 6: Text Completion (เติมคำในอีเมลธุรกิจ)",
            passage: "To: All Staff\nFrom: IT Support Team\nSubject: Scheduled Server Maintenance\n\nPlease be advised that our company email server will undergo routine maintenance this Saturday from 10:00 P.M. to 2:00 A.M. During this period, employees will not be able to [1] _______ their work emails or shared cloud folders. We recommend saving all important files beforehand. [2] _______, the accounting portal will remain available offline. We apologize for any [3] _______ this may cause.",
            prompt: "เลือกคำที่เหมาะสมที่สุดสำหรับช่องว่าง [1]:",
            options: ["access", "accessing", "accessible", "accessed"],
            answer: 0,
            explainTh: "หลัง 'be able to' ต้องตามด้วยกริยาช่อง 1 ไม่ผัน (V.inf) → ตอบ 'access' (เข้าถึงอีเมลงาน) ครับ"
          },
          {
            id: "t1-p6-2",
            section: "reading",
            partLabel: "Part 6: Text Completion (เติมคำในอีเมลธุรกิจ)",
            passage: "To: All Staff\nFrom: IT Support Team\nSubject: Scheduled Server Maintenance\n\nPlease be advised that our company email server will undergo routine maintenance this Saturday from 10:00 P.M. to 2:00 A.M. During this period, employees will not be able to [1] _______ their work emails or shared cloud folders. We recommend saving all important files beforehand. [2] _______, the accounting portal will remain available offline. We apologize for any [3] _______ this may cause.",
            prompt: "เลือกคำเชื่อมที่เหมาะสมที่สุดสำหรับช่องว่าง [2]:",
            options: ["Therefore", "However", "Instead of", "Because"],
            answer: 1,
            explainTh: "ประโยคก่อนหน้าบอกว่า 'เข้าอีเมล/คลาวด์ไม่ได้' แต่ประโยคหลังบอกว่า 'ระบบบัญชียังใช้งานแบบออฟไลน์ได้' (ความหมายขัดแย้ง + มีคอมม่าตามหลัง) → ตอบ 'However' (อย่างไรก็ตาม) ครับ"
          },
          {
            id: "t1-p6-3",
            section: "reading",
            partLabel: "Part 6: Text Completion (เติมคำในอีเมลธุรกิจ)",
            passage: "To: All Staff\nFrom: IT Support Team\nSubject: Scheduled Server Maintenance\n\nPlease be advised that our company email server will undergo routine maintenance this Saturday from 10:00 P.M. to 2:00 A.M. During this period, employees will not be able to [1] _______ their work emails or shared cloud folders. We recommend saving all important files beforehand. [2] _______, the accounting portal will remain available offline. We apologize for any [3] _______ this may cause.",
            prompt: "เลือกคำนามที่เหมาะสมที่สุดสำหรับช่องว่าง [3]:",
            options: ["convenient", "inconvenience", "inconveniently", "conveniently"],
            answer: 1,
            explainTh: "สำนวนธุรกิจมาตรฐาน: 'We apologize for any inconvenience this may cause.' (ขออภัยในความไม่สะดวกที่อาจเกิดขึ้น) หลัง 'any' ต้องเป็นคำนามครับ"
          },

          // PART 7: Reading Comprehension (3 Qs)
          {
            id: "t1-p7-1",
            section: "reading",
            partLabel: "Part 7: Reading Comprehension (อ่านประกาศบริษัท)",
            passage: "NOTICE: Annual Wellness Fair\nDate: Friday, May 15 | Time: 11:00 A.M. – 3:00 P.M.\nLocation: Main Lobby & Garden Terrace\n\nGreenLeaf Corp. invites all full-time and part-time employees to our Annual Wellness Fair! Enjoy free health screenings, healthy lunch samples, and a 20-minute posture workshop led by Dr. Somchai.\n\n• Registration is NOT required for lunch samples.\n• To reserve a seat for Dr. Somchai's workshop (limited to 30 seats), sign up on the HR intranet by Wednesday, May 13.\n• Attendees who visit at least three booths will receive a reusable water bottle.",
            prompt: "What is the main purpose of this notice?",
            options: [
              "To announce a change in office hours",
              "To invite staff to a company health event",
              "To recruit a new company doctor",
              "To sell reusable water bottles"
            ],
            answer: 1,
            explainTh: "หัวข้อและประโยคแรกบอกชัดเจนว่า 'GreenLeaf Corp. invites all full-time and part-time employees to our Annual Wellness Fair' = เชิญพนักงานร่วมงานสุขภาพประจำปีครับ"
          },
          {
            id: "t1-p7-2",
            section: "reading",
            partLabel: "Part 7: Reading Comprehension (อ่านประกาศบริษัท)",
            passage: "NOTICE: Annual Wellness Fair\nDate: Friday, May 15 | Time: 11:00 A.M. – 3:00 P.M.\nLocation: Main Lobby & Garden Terrace\n\nGreenLeaf Corp. invites all full-time and part-time employees to our Annual Wellness Fair! Enjoy free health screenings, healthy lunch samples, and a 20-minute posture workshop led by Dr. Somchai.\n\n• Registration is NOT required for lunch samples.\n• To reserve a seat for Dr. Somchai's workshop (limited to 30 seats), sign up on the HR intranet by Wednesday, May 13.\n• Attendees who visit at least three booths will receive a reusable water bottle.",
            prompt: "By when should employees sign up for the posture workshop?",
            options: [
              "Wednesday, May 13",
              "Thursday, May 14",
              "Friday, May 15 at 11:00 A.M.",
              "No registration is needed"
            ],
            answer: 0,
            explainTh: "ดูข้อที่ 2: 'To reserve a seat for Dr. Somchai's workshop ..., sign up on the HR intranet by Wednesday, May 13.' → ภายในวันพุธที่ 13 พ.ค. ครับ"
          },
          {
            id: "t1-p7-3",
            section: "reading",
            partLabel: "Part 7: Reading Comprehension (อ่านประกาศบริษัท)",
            passage: "NOTICE: Annual Wellness Fair\nDate: Friday, May 15 | Time: 11:00 A.M. – 3:00 P.M.\nLocation: Main Lobby & Garden Terrace\n\nGreenLeaf Corp. invites all full-time and part-time employees to our Annual Wellness Fair! Enjoy free health screenings, healthy lunch samples, and a 20-minute posture workshop led by Dr. Somchai.\n\n• Registration is NOT required for lunch samples.\n• To reserve a seat for Dr. Somchai's workshop (limited to 30 seats), sign up on the HR intranet by Wednesday, May 13.\n• Attendees who visit at least three booths will receive a reusable water bottle.",
            prompt: "How can an employee receive a free reusable water bottle?",
            options: [
              "By working full-time for one year",
              "By bringing a friend to the lobby",
              "By visiting at least three booths",
              "By paying a small registration fee"
            ],
            answer: 2,
            explainTh: "บรรทัดสุดท้ายระบุว่า 'Attendees who visit at least three booths will receive a reusable water bottle.' → แวะเยี่ยมชมอย่างน้อย 3 บูธครับ"
          }
        ]
      },
      {
        id: "toeic-grammar-56",
        badge: "TOEIC Reading Part 5–6",
        title: "ตะลุยไวยากรณ์ & คำศัพท์ธุรกิจ TOEIC",
        subtitle: "รวมจุดออกสอบบ่อย Part 5–6 (Word Forms, Tense, Preposition, Conjunction) เป้า 650–800+",
        color: "#0F766E",
        durationMin: 10,
        targetBand: "เป้า 650–800+",
        sections: [
          { id: "reading", name: "Reading (Part 5–6)", maxScore: 495 }
        ],
        questions: [
          {
            id: "t2-1",
            section: "reading",
            partLabel: "Part 5: Word Forms",
            prompt: "The marketing team presented a very _______ proposal to the board of directors.",
            options: ["persuade", "persuasive", "persuasively", "persuasion"],
            answer: 1,
            explainTh: "โครงสร้าง 'a + very + [adjective] + noun (proposal)' → ต้องใช้คำคุณศัพท์ 'persuasive' (น่าเชื่อถือ/โน้มน้าวใจได้ดี) ครับ"
          },
          {
            id: "t2-2",
            section: "reading",
            partLabel: "Part 5: Conjunctions",
            prompt: "Please keep your receipt _______ you need to exchange the item within 14 days.",
            options: ["in case", "despite", "due to", "instead of"],
            answer: 0,
            explainTh: "'in case + ประโยค (S+V)' แปลว่า 'เผื่อว่า / ในกรณีที่' (เก็บใบเสร็จไว้เผื่อว่าต้องเปลี่ยนสินค้า) ส่วนตัวเลือกอื่นต้องตามด้วยคำนามครับ"
          },
          {
            id: "t2-3",
            section: "reading",
            partLabel: "Part 5: Subject-Verb Agreement",
            prompt: "Neither the manager nor the sales representatives _______ available for a meeting today.",
            options: ["is", "was", "are", "has been"],
            answer: 2,
            explainTh: "กฎ Neither A nor B: กริยาผันตามประธานตัวหลังสุด (the sales representatives = พหูพจน์) → ใช้ 'are' ครับ"
          },
          {
            id: "t2-4",
            section: "reading",
            partLabel: "Part 5: Business Collocations",
            prompt: "All factories must strictly comply _______ the updated environmental safety regulations.",
            options: ["to", "with", "for", "at"],
            answer: 1,
            explainTh: "คำศัพท์ออกสอบ TOEIC แทบทุกรอบ: 'comply with' = ปฏิบัติตาม (กฎระเบียบ) ใช้คู่กับ with เสมอครับ!"
          },
          {
            id: "t2-5",
            section: "reading",
            partLabel: "Part 5: Passive Voice",
            prompt: "The revised employee handbook _______ to all departments next Monday.",
            options: ["will distribute", "will be distributed", "distributing", "has distributed"],
            answer: 1,
            explainTh: "ประธานคือ 'handbook' (คู่มือ) แจกเองไม่ได้ ต้อง 'ถูกแจกจ่าย' + มีคำบอกอนาคต 'next Monday' → Passive Future: 'will be distributed' ครับ"
          },
          {
            id: "t2-6",
            section: "reading",
            partLabel: "Part 5: Participles (-ed / -ing)",
            prompt: "The hotel guests were extremely _______ with the quick response from the front desk.",
            options: ["satisfy", "satisfying", "satisfied", "satisfaction"],
            answer: 2,
            explainTh: "บอกความรู้สึกของคน (guests รู้สึกพึงพอใจ) ใช้รูป -ed → 'be satisfied with' ครับ"
          },
          {
            id: "t2-7",
            section: "reading",
            partLabel: "Part 5: Pronouns",
            prompt: "Mr. Chen prefers to review all financial contracts _______ before signing them.",
            options: ["he", "him", "his", "himself"],
            answer: 3,
            explainTh: "ใช้ Reflexive Pronoun 'himself' เพื่อเน้นว่า 'ด้วยตัวเอง' (ตรวจสัญญาทั้งหมดด้วยตัวเอง) ครับ"
          },
          {
            id: "t2-8",
            section: "reading",
            partLabel: "Part 5: Vocabulary",
            prompt: "Because of strong demand, the airline decided to _______ its direct flights to Seoul.",
            options: ["expand", "expire", "excuse", "extract"],
            answer: 0,
            explainTh: "ความต้องการสูง (strong demand) → สายการบินจึงตัดสินใจ 'expand' (ขยาย/เพิ่ม) เที่ยวบินตรงครับ"
          },
          {
            id: "t2-9",
            section: "reading",
            partLabel: "Part 5: Prepositions",
            prompt: "In _______ with company policy, visitors must wear a security badge at all times.",
            options: ["accordance", "addition", "advance", "average"],
            answer: 0,
            explainTh: "สำนวนออกสอบระดับ 700+: 'In accordance with' = ตาม / สอดคล้องกับ (นโยบายบริษัท) ครับ"
          },
          {
            id: "t2-10",
            section: "reading",
            partLabel: "Part 5: Verb Tense",
            prompt: "By the time the client arrived at the office, the team _______ the presentation slides.",
            options: ["prepares", "is preparing", "had already prepared", "will prepare"],
            answer: 2,
            explainTh: "โครงสร้าง 'By the time + Past Simple (arrived), S + had + V3' = เหตุการณ์หนึ่งเสร็จก่อนอีกเหตุการณ์ในอดีต → 'had already prepared' ครับ"
          }
        ]
      },
      {
        id: "toeic-listening-24",
        badge: "TOEIC Listening Part 2–4",
        title: "ตะลุยข้อสอบฟัง TOEIC (Part 2–4)",
        subtitle: "ฝึกจับใจความไวจากคำถามสั้น บทสนทนาชาย–หญิง และข้อความเสียงออฟฟิศ (Voicemail)",
        color: "#7C3AED",
        durationMin: 12,
        targetBand: "เป้า 600–850+",
        sections: [
          { id: "listening", name: "Listening (Part 2–4)", maxScore: 495 }
        ],
        questions: [
          {
            id: "t3-1",
            section: "listening",
            partLabel: "Part 2: Question–Response",
            audioLines: [
              { speaker: "Question", gender: "male", text: "Who is in charge of ordering new office supplies?" },
              { speaker: "A", gender: "female", text: "A. No, there is no extra charge." },
              { speaker: "B", gender: "female", text: "B. Nina from the administration office." },
              { speaker: "C", gender: "female", text: "C. Every Tuesday morning." }
            ],
            prompt: "ฟังคำถามและเลือกคำตอบ (A)–(C) ที่ถูกต้องที่สุด",
            options: ["(A)", "(B)", "(C)"],
            optionTranscripts: [
              "A. No, there is no extra charge.",
              "B. Nina from the administration office.",
              "C. Every Tuesday morning."
            ],
            answer: 1,
            explainTh: "ถาม 'Who' (ใครดูแลการสั่งอุปกรณ์สำนักงาน) → ต้องตอบชื่อคน/ตำแหน่ง (B) ข้อ A เป็นกับดักคำพ้อง 'charge' ครับ"
          },
          {
            id: "t3-2",
            section: "listening",
            partLabel: "Part 2: Question–Response",
            audioLines: [
              { speaker: "Question", gender: "female", text: "Would you prefer to sit near the window or by the aisle?" },
              { speaker: "A", gender: "male", text: "A. Either one is fine with me." },
              { speaker: "B", gender: "male", text: "B. Yes, I closed the window." },
              { speaker: "C", gender: "male", text: "C. The flight takes two hours." }
            ],
            prompt: "ฟังคำถามและเลือกคำตอบ (A)–(C) ที่ถูกต้องที่สุด",
            options: ["(A)", "(B)", "(C)"],
            optionTranscripts: [
              "A. Either one is fine with me.",
              "B. Yes, I closed the window.",
              "C. The flight takes two hours."
            ],
            answer: 0,
            explainTh: "คำถามแบบเลือก A หรือ B (Alternative Question) ห้ามตอบ Yes/No! คำตอบที่ธรรมชาติและออกสอบบ่อยคือ 'Either one is fine with me.' (อันไหนก็ได้ครับ)"
          },
          {
            id: "t3-3",
            section: "listening",
            partLabel: "Part 3: Hotel Conversation",
            audioLines: [
              { speaker: "Man", gender: "male", text: "Good evening. I booked a deluxe room for two nights under the name David Park." },
              { speaker: "Woman", gender: "female", text: "Welcome, Mr. Park. I see your reservation here. Since you're a gold member, we've upgraded you to a river-view suite at no extra charge." },
              { speaker: "Man", gender: "male", text: "That's wonderful! Also, could I request a late check-out at two P.M. on Sunday?" },
              { speaker: "Woman", gender: "female", text: "Certainly, I'll add that note to your room right now." }
            ],
            prompt: "Why did the man receive a room upgrade?",
            options: [
              "His original room was under repair.",
              "He is a loyalty program gold member.",
              "He paid an extra fee online.",
              "He booked for more than a week."
            ],
            answer: 1,
            explainTh: "พนักงานพูดว่า 'Since you're a gold member, we've upgraded you to a river-view suite at no extra charge.' → เพราะเป็นสมาชิก Gold ครับ"
          },
          {
            id: "t3-4",
            section: "listening",
            partLabel: "Part 3: Hotel Conversation",
            audioLines: [
              { speaker: "Man", gender: "male", text: "Good evening. I booked a deluxe room for two nights under the name David Park." },
              { speaker: "Woman", gender: "female", text: "Welcome, Mr. Park. I see your reservation here. Since you're a gold member, we've upgraded you to a river-view suite at no extra charge." },
              { speaker: "Man", gender: "male", text: "That's wonderful! Also, could I request a late check-out at two P.M. on Sunday?" },
              { speaker: "Woman", gender: "female", text: "Certainly, I'll add that note to your room right now." }
            ],
            prompt: "What does the man ask for?",
            options: [
              "An airport shuttle",
              "Free breakfast coupons",
              "A late check-out on Sunday",
              "An extra key card"
            ],
            answer: 2,
            explainTh: "ผู้ชายขอว่า 'could I request a late check-out at two P.M. on Sunday?' → ขอเช็กเอาต์เลทวันอาทิตย์ครับ"
          },
          {
            id: "t3-5",
            section: "listening",
            partLabel: "Part 4: Voicemail Message",
            audioLines: [
              { speaker: "Caller", gender: "female", text: "Hello, this is Linda from BrightSmile Dental Clinic calling for Mr. Somsak." },
              { speaker: "Caller", gender: "female", text: "We're calling to confirm your dental cleaning appointment tomorrow, Thursday, at ten-thirty A.M. Please arrive ten minutes early to update your insurance form." },
              { speaker: "Caller", gender: "female", text: "If you need to reschedule, please call us back before five P.M. today at 555-0194. Thank you!" }
            ],
            prompt: "Why is Linda calling Mr. Somsak?",
            options: [
              "To cancel his insurance policy",
              "To confirm a dental appointment",
              "To offer a job at the clinic",
              "To ask about a missing payment"
            ],
            answer: 1,
            explainTh: "ประโยคสำคัญ: 'calling to confirm your dental cleaning appointment tomorrow' → โทรยืนยันนัดขูดหินปูนวันพรุ่งนี้ครับ"
          },
          {
            id: "t3-6",
            section: "listening",
            partLabel: "Part 4: Voicemail Message",
            audioLines: [
              { speaker: "Caller", gender: "female", text: "Hello, this is Linda from BrightSmile Dental Clinic calling for Mr. Somsak." },
              { speaker: "Caller", gender: "female", text: "We're calling to confirm your dental cleaning appointment tomorrow, Thursday, at ten-thirty A.M. Please arrive ten minutes early to update your insurance form." },
              { speaker: "Caller", gender: "female", text: "If you need to reschedule, please call us back before five P.M. today at 555-0194. Thank you!" }
            ],
            prompt: "Why should Mr. Somsak arrive ten minutes early?",
            options: [
              "To pay for parking",
              "To meet a new dentist",
              "To update his insurance form",
              "To pick up free toothpaste"
            ],
            answer: 2,
            explainTh: "คลินิกแจ้งว่า 'Please arrive ten minutes early to update your insurance form.' → เพื่ออัปเดตแบบฟอร์มประกันครับ"
          }
        ]
      }
    ]
  };
})();
