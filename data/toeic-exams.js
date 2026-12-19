(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  var SCENE_SVGS = {
    meeting: '<img class="toeic-scene-photo" src="assets/toeic/part1-meeting.jpg?v=103" alt="ภาพข้อสอบ TOEIC Part 1 ห้องประชุม" width="960" height="540" loading="eager" decoding="async" />',
    warehouse: '<img class="toeic-scene-photo" src="assets/toeic/part1-warehouse.jpg?v=103" alt="ภาพข้อสอบ TOEIC Part 1 คลังสินค้า" width="960" height="540" loading="eager" decoding="async" />',
    conference_empty: '<img class="toeic-scene-photo" src="assets/toeic/part1-conference-empty.jpg?v=103" alt="ภาพข้อสอบ TOEIC Part 1 ห้องประชุมว่าง" width="960" height="540" loading="eager" decoding="async" />'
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
          },
          {
            id: "t2-11",
            section: "reading",
            partLabel: "Part 5: Word Form",
            prompt: "The marketing director praised the team for their _______ campaign launch.",
            options: ["succeed", "success", "successful", "successfully"],
            answer: 2,
            explainTh: "หน้าคำนาม (campaign launch) ต้องวางคำคุณศัพท์ (Adjective) → 'successful' (ที่ประสบความสำเร็จ) ครับ"
          },
          {
            id: "t2-12",
            section: "reading",
            partLabel: "Part 5: Conjunctions",
            prompt: "_______ the heavy rain, all outdoor booths remained open until 8 P.M.",
            options: ["Although", "Despite", "Because", "Unless"],
            answer: 1,
            explainTh: "'the heavy rain' เป็นคำนาม (ไม่ใช่ประโยคมีกริยา) จึงต้องใช้บุพบท 'Despite' (ทั้งๆ ที่) ห้ามใช้ Although ครับ"
          },
          {
            id: "t2-13",
            section: "reading",
            partLabel: "Part 5: Pronouns",
            prompt: "Ms. Tanaka designed the entire quarterly brochure by _______.",
            options: ["her", "hers", "herself", "she"],
            answer: 2,
            explainTh: "สำนวน 'by + Reflexive Pronoun (herself)' = ทำด้วยตัวเองคนเดียวครับ"
          },
          {
            id: "t2-14",
            section: "reading",
            partLabel: "Part 5: Vocabulary",
            prompt: "Passengers are reminded to keep their boarding passes _______ during security checks.",
            options: ["accessible", "accidental", "affordable", "optional"],
            answer: 0,
            explainTh: "'keep ... accessible' = เก็บไว้ในที่ที่หยิบใช้งานได้สะดวก เป็นคำศัพท์สนามบินที่ออกสอบ TOEIC บ่อยมากครับ"
          },
          {
            id: "t2-15",
            section: "reading",
            partLabel: "Part 6: Business Email",
            prompt: "Please notify the HR department at least two weeks in advance _______ you plan to take annual leave.",
            options: ["if", "during", "despite", "among"],
            answer: 0,
            explainTh: "ตามหลังด้วยประโยคเงื่อนไข (you plan to take...) → ใช้คำเชื่อม 'if' (หาก/ถ้า) ครับ"
          },
          {
            id: "t2-16",
            section: "reading",
            partLabel: "Part 6: Passive Voice",
            prompt: "The updated employee handbook will be _______ to all new hires on Monday morning.",
            options: ["distribute", "distributing", "distributed", "distribution"],
            answer: 2,
            explainTh: "โครงสร้าง Passive Voice 'will be + V.3' (จะถูกแจกจ่ายให้พนักงานใหม่) → 'distributed' ครับ"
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
          },
          {
            id: "t3-7",
            section: "listening",
            partLabel: "Part 2: Question–Response",
            audioLines: [
              { speaker: "Question", gender: "male", text: "Where should I store the extra boxes of printer paper?" },
              { speaker: "A", gender: "female", text: "A. In the supply closet next to Room 204." },
              { speaker: "B", gender: "female", text: "B. Yes, the store opens at nine." },
              { speaker: "C", gender: "female", text: "C. About twenty dollars per box." }
            ],
            prompt: "ฟังคำถามและเลือกคำตอบ (A)–(C) ที่ถูกต้องที่สุด",
            options: ["(A)", "(B)", "(C)"],
            optionTranscripts: [
              "A. In the supply closet next to Room 204.",
              "B. Yes, the store opens at nine.",
              "C. About twenty dollars per box."
            ],
            answer: 0,
            explainTh: "ถาม 'Where' (ควรเก็บกล่องกระดาษไว้ที่ไหน) → ตอบสถานที่ (A) ข้อ B เป็นกับดักคำพ้องเสียง 'store' (เก็บ vs ร้านค้า) ครับ"
          },
          {
            id: "t3-8",
            section: "listening",
            partLabel: "Part 2: Question–Response",
            audioLines: [
              { speaker: "Question", gender: "female", text: "Why was the product launch postponed until next month?" },
              { speaker: "A", gender: "male", text: "A. At the downtown convention center." },
              { speaker: "B", gender: "male", text: "B. We're still waiting for final safety approval." },
              { speaker: "C", gender: "male", text: "C. No, I already had lunch." }
            ],
            prompt: "ฟังคำถามและเลือกคำตอบ (A)–(C) ที่ถูกต้องที่สุด",
            options: ["(A)", "(B)", "(C)"],
            optionTranscripts: [
              "A. At the downtown convention center.",
              "B. We're still waiting for final safety approval.",
              "C. No, I already had lunch."
            ],
            answer: 1,
            explainTh: "ถาม 'Why' (ทำไมงานเปิดตัวสินค้าถึงถูกเลื่อน) → ตอบเหตุผล (B) ข้อ C เป็นกับดักเสียงคล้าย 'launch' กับ 'lunch' ครับ!"
          },
          {
            id: "t3-9",
            section: "listening",
            partLabel: "Part 2: Question–Response",
            audioLines: [
              { speaker: "Question", gender: "male", text: "Has the IT department fixed the projector in Conference Room B yet?" },
              { speaker: "A", gender: "female", text: "A. I'm heading to the conference tomorrow." },
              { speaker: "B", gender: "female", text: "B. Let me check with Mark; he was just in there." },
              { speaker: "C", gender: "female", text: "C. It's a three-year project." }
            ],
            prompt: "ฟังคำถามและเลือกคำตอบ (A)–(C) ที่ถูกต้องที่สุด",
            options: ["(A)", "(B)", "(C)"],
            optionTranscripts: [
              "A. I'm heading to the conference tomorrow.",
              "B. Let me check with Mark; he was just in there.",
              "C. It's a three-year project."
            ],
            answer: 1,
            explainTh: "แนวคำตอบทางอ้อม (Indirect Answer) ที่ออกสอบ TOEIC บ่อยมาก! ไม่ตอบ Yes/No ตรงๆ แต่บอกว่า 'เดี๋ยวถาม Mark ให้ เขาเพิ่งเข้าไปเมื่อกี้' → (B) ครับ"
          },
          {
            id: "t3-10",
            section: "listening",
            partLabel: "Part 2: Question–Response",
            audioLines: [
              { speaker: "Question", gender: "female", text: "How often do you back up the customer database?" },
              { speaker: "A", gender: "male", text: "A. Automatically every night at midnight." },
              { speaker: "B", gender: "male", text: "B. Please step back from the line." },
              { speaker: "C", gender: "male", text: "C. For about three hours." }
            ],
            prompt: "ฟังคำถามและเลือกคำตอบ (A)–(C) ที่ถูกต้องที่สุด",
            options: ["(A)", "(B)", "(C)"],
            optionTranscripts: [
              "A. Automatically every night at midnight.",
              "B. Please step back from the line.",
              "C. For about three hours."
            ],
            answer: 0,
            explainTh: "ถาม 'How often' (บ่อยแค่ไหน) → ตอบความถี่ 'every night at midnight' (ทุกคืนตอนเที่ยงคืน) → (A) ครับ"
          },
          {
            id: "t3-11",
            section: "listening",
            partLabel: "Part 3: Office Conversation",
            audioLines: [
              { speaker: "Woman", gender: "female", text: "Hi Tom, did you receive the revised budget spreadsheet I emailed this morning?" },
              { speaker: "Man", gender: "male", text: "Yes, I just finished reviewing it. The travel expenses look much more realistic now, but we still need to cut ten percent from the printing budget." },
              { speaker: "Woman", gender: "female", text: "Good point. If we share the brochures digitally instead of printing five hundred copies, we'll easily save more than that." },
              { speaker: "Man", gender: "male", text: "Brilliant idea! Go ahead and update the file before our three P.M. review with the director." }
            ],
            prompt: "What cost-saving solution does the woman suggest?",
            options: [
              "Canceling the business trip",
              "Sharing brochures in digital format",
              "Postponing the three P.M. meeting",
              "Hiring a cheaper printing shop"
            ],
            answer: 1,
            explainTh: "ผู้หญิงเสนอว่า 'share the brochures digitally instead of printing five hundred copies' → ส่งโบรชัวร์แบบดิจิทัลแทนการพิมพ์ครับ"
          },
          {
            id: "t3-12",
            section: "listening",
            partLabel: "Part 3: Office Conversation",
            audioLines: [
              { speaker: "Woman", gender: "female", text: "Hi Tom, did you receive the revised budget spreadsheet I emailed this morning?" },
              { speaker: "Man", gender: "male", text: "Yes, I just finished reviewing it. The travel expenses look much more realistic now, but we still need to cut ten percent from the printing budget." },
              { speaker: "Woman", gender: "female", text: "Good point. If we share the brochures digitally instead of printing five hundred copies, we'll easily save more than that." },
              { speaker: "Man", gender: "male", text: "Brilliant idea! Go ahead and update the file before our three P.M. review with the director." }
            ],
            prompt: "When will the speakers meet with the director?",
            options: [
              "At 10:00 A.M.",
              "At noon",
              "At 3:00 P.M.",
              "Tomorrow morning"
            ],
            answer: 2,
            explainTh: "ผู้ชายพูดท้ายประโยคว่า 'before our three P.M. review with the director.' → บ่าย 3 โมงครับ"
          },
          {
            id: "t3-13",
            section: "listening",
            partLabel: "Part 4: Airport Announcement",
            audioLines: [
              { speaker: "Announcer", gender: "male", text: "Attention passengers on Flight TG 640 to Tokyo Narita. Due to a minor technical check, boarding has been delayed by thirty minutes." },
              { speaker: "Announcer", gender: "male", text: "The new boarding time is nine-fifteen P.M. at Gate E6. Complimentary refreshments are now available at the gate counter." },
              { speaker: "Announcer", gender: "male", text: "We apologize for the inconvenience and appreciate your patience." }
            ],
            prompt: "Why is Flight TG 640 delayed?",
            options: [
              "Because of severe weather in Tokyo",
              "Due to a minor technical check",
              "Because the crew arrived late",
              "Due to a runway closure"
            ],
            answer: 1,
            explainTh: "ประกาศแจ้งว่า 'Due to a minor technical check' → เนื่องจากการตรวจเช็กทางเทคนิคเล็กน้อยครับ"
          },
          {
            id: "t3-14",
            section: "listening",
            partLabel: "Part 4: Airport Announcement",
            audioLines: [
              { speaker: "Announcer", gender: "male", text: "Attention passengers on Flight TG 640 to Tokyo Narita. Due to a minor technical check, boarding has been delayed by thirty minutes." },
              { speaker: "Announcer", gender: "male", text: "The new boarding time is nine-fifteen P.M. at Gate E6. Complimentary refreshments are now available at the gate counter." },
              { speaker: "Announcer", gender: "male", text: "We apologize for the inconvenience and appreciate your patience." }
            ],
            prompt: "What is being offered to waiting passengers at Gate E6?",
            options: [
              "Free seat upgrades",
              "Hotel vouchers",
              "Complimentary refreshments",
              "Duty-free discount coupons"
            ],
            answer: 2,
            explainTh: "'Complimentary refreshments are now available at the gate counter.' (Complimentary = ฟรี!) → เครื่องดื่ม/ของว่างฟรีครับ"
          }
        ]
      }
    ]
  };
})();
