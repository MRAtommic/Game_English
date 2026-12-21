(function () {
  "use strict";

  window.BAKLAE_GRAMMAR_CHEATSHEET = {
    tenses: [
      {
        id: "t-pres-simple",
        group: "Present (ปัจจุบัน)",
        name: "Present Simple",
        thaiName: "ปัจจุบันธรรมดา (ความจริง / กิจวัตร)",
        formula: "S + V1 (ประธานเอกพจน์เติม s/es)",
        timeline: "◄── ทำซ้ำเป็นประจำ ──●── ความจริงทั่วไป ──►",
        markers: ["every day", "usually", "always", "often", "on Mondays"],
        whenTh: "ใช้กับเรื่องที่ทำเป็นประจำ นิสัย ตารางเวลา หรือความจริงทั่วไป",
        examples: {
          pos: "She drinks coffee every morning.",
          neg: "She doesn't drink coffee at night.",
          q: "Does she drink coffee every morning?"
        },
        thaiTrapTh: "คนไทยมักลืมเติม -s ที่กริยาเมื่อประธานเป็น he/she/it เช่น 'He go' ที่ถูกคือ 'He goes'",
        drill: [
          { q: "My brother ___ to work by BTS every day.", opts: ["go", "goes", "going"], ans: 1, exp: "My brother เป็นเอกพจน์ (he) กริยาเติม es -> goes" },
          { q: "___ you like spicy Thai food?", opts: ["Do", "Does", "Are"], ans: 0, exp: "ประโยคคำถามกับกริยาแท้ like ใช้ Do + you" },
          { q: "Water ___ at 100 degrees Celsius.", opts: ["boil", "boils", "is boiling"], ans: 1, exp: "ความจริงทางวิทยาศาสตร์ใช้ Present Simple -> boils" }
        ]
      },
      {
        id: "t-pres-cont",
        group: "Present (ปัจจุบัน)",
        name: "Present Continuous",
        thaiName: "กำลังเกิดขึ้นตอนนี้ / นัดหมายใกล้ๆ",
        formula: "S + is / am / are + V-ing",
        timeline: "อดีต ────── [● กำลังทำอยู่ตอนนี้] ────── อนาคต",
        markers: ["now", "right now", "at the moment", "Look!", "tonight"],
        whenTh: "ใช้กับสิ่งที่กำลังทำอยู่ตรงหน้า หรือแผนที่นัดไว้แน่นอนเร็วๆ นี้",
        examples: {
          pos: "I'm working on the report right now.",
          neg: "I'm not watching TV at the moment.",
          q: "Are you meeting the client tonight?"
        },
        thaiTrapTh: "ห้ามลืม is/am/are หน้า V-ing เช่น 'I working' ผิด ต้องเป็น 'I am working' และกริยาความรู้สึกอย่าง know/like ไม่เติม -ing",
        drill: [
          { q: "Shh! The baby ___ right now.", opts: ["sleeps", "is sleeping", "slept"], ans: 1, exp: "มีคำว่า right now บอกว่ากำลังเกิดขึ้น -> is sleeping" },
          { q: "They ___ dinner with us tonight.", opts: ["are having", "have", "had"], ans: 0, exp: "นัดหมายแน่นอนคืนนี้ใช้ Present Continuous -> are having" },
          { q: "I ___ what you mean.", opts: ["am knowing", "know", "knowing"], ans: 1, exp: "know เป็นกริยาบอกความเข้าใจ ไม่ใช้รูป V-ing -> know" }
        ]
      },
      {
        id: "t-pres-perf",
        group: "Present (ปัจจุบัน)",
        name: "Present Perfect",
        thaiName: "ทำมาตั้งแต่ในอดีตถึงตอนนี้ / เคยทำ",
        formula: "S + have / has + V3",
        timeline: "อดีต ●══════════════► ● ปัจจุบัน",
        markers: ["since", "for", "already", "yet", "ever", "just"],
        whenTh: "ใช้เล่าประสบการณ์ (เคย/ไม่เคย), สิ่งที่ทำต่อเนื่องมาถึงปัจจุบัน หรือเพิ่งเสร็จแล้วมีผลถึงตอนนี้",
        examples: {
          pos: "I have lived in Bangkok for five years.",
          neg: "I haven't finished the slides yet.",
          q: "Have you ever been to Japan?"
        },
        thaiTrapTh: "ห้ามใช้คู่กับเวลาอดีตที่จบไปแล้วอย่าง 'yesterday' หรือ 'last year' (ถ้ามีเวลาชัดเจนให้ใช้ Past Simple แทน)",
        drill: [
          { q: "She ___ in this company since 2022.", opts: ["worked", "has worked", "is working"], ans: 1, exp: "มี since + จุดเวลา ใช้ Present Perfect -> has worked" },
          { q: "Have you ___ the email yet?", opts: ["send", "sent", "sending"], ans: 1, exp: "หลัง have/has ต้องตามด้วย V3 -> sent" },
          { q: "We ___ to Chiang Mai twice.", opts: ["have been", "were going", "has been"], ans: 0, exp: "เล่าประสบการณ์กับ We ใช้ have been" }
        ]
      },
      {
        id: "t-pres-perf-cont",
        group: "Present (ปัจจุบัน)",
        name: "Present Perfect Continuous",
        thaiName: "ทำต่อเนื่องมาจนถึงตอนนี้ (เน้นความยาวนาน)",
        formula: "S + have / has + been + V-ing",
        timeline: "อดีต ●~~~~~~~~~~~~~~► ● ยังทำต่ออยู่",
        markers: ["for 2 hours", "since morning", "all day", "lately"],
        whenTh: "เน้นระยะเวลาที่ทำต่อเนื่องไม่หยุดตั้งแต่อดีตจนถึงวินาทีนี้",
        examples: {
          pos: "I have been waiting for you for 30 minutes.",
          neg: "He hasn't been sleeping well lately.",
          q: "How long have you been studying English?"
        },
        thaiTrapTh: "ถ้าอยากเน้นว่า 'รอมาตั้งนานแล้ว' ใช้ have been waiting จะฟังเป็นธรรมชาติกว่า have waited",
        drill: [
          { q: "It ___ all morning!", opts: ["has been raining", "rained", "rains"], ans: 0, exp: "ฝนตกต่อเนื่องตลอดเช้าจนตอนนี้ -> has been raining" },
          { q: "How long ___ you been working here?", opts: ["do", "have", "are"], ans: 1, exp: "โครงสร้าง Present Perfect Continuous ใช้ have + been + V-ing" },
          { q: "She looks tired because she ___ for hours.", opts: ["has been running", "runs", "ran"], ans: 0, exp: "ทำต่อเนื่องจนส่งผลให้เหนื่อยตอนนี้ -> has been running" }
        ]
      },
      {
        id: "t-past-simple",
        group: "Past (อดีต)",
        name: "Past Simple",
        thaiName: "อดีตธรรมดา (จบไปแล้ว)",
        formula: "S + V2 (ปฏิเสธ/คำถามใช้ did + V1)",
        timeline: "◄── ● จบไปแล้ว ────── ปัจจุบัน ──►",
        markers: ["yesterday", "last week", "ago", "in 2020", "this morning"],
        whenTh: "ใช้เล่าเหตุการณ์ที่เกิดขึ้นและจบสมบูรณ์ไปแล้วในอดีต มีเวลาชัดเจน",
        examples: {
          pos: "We met the client yesterday.",
          neg: "I didn't go to the party last night.",
          q: "Did you finish the report?"
        },
        thaiTrapTh: "หลัง didn't หรือ Did ต้องกลับเป็น V1 เสมอ! ห้ามพูด 'I didn't went' ต้องเป็น 'I didn't go'",
        drill: [
          { q: "I ___ a great movie last night.", opts: ["watch", "watched", "watching"], ans: 1, exp: "มี last night ใช้ V2 -> watched" },
          { q: "She didn't ___ the message.", opts: ["saw", "see", "seen"], ans: 1, exp: "หลัง didn't ใช้ V1 เสมอ -> see" },
          { q: "___ you call him yesterday?", opts: ["Do", "Were", "Did"], ans: 2, exp: "คำถามอดีตกับกริยาแท้ call ใช้ Did" }
        ]
      },
      {
        id: "t-past-cont",
        group: "Past (อดีต)",
        name: "Past Continuous",
        thaiName: "กำลังทำอยู่ในอดีต (มักมีเหตุการณ์แทรก)",
        formula: "S + was / were + V-ing",
        timeline: "อดีต [~~~ กำลังทำ ~~~⚡แทรก] ── ปัจจุบัน",
        markers: ["while", "when", "at 8 PM last night"],
        whenTh: "ใช้เล่าฉากหลังที่กำลังทำอยู่ในอดีต แล้วมีเหตุการณ์สั้นๆ (Past Simple) เข้ามาแทรก",
        examples: {
          pos: "I was cooking when you called.",
          neg: "They weren't listening during the talk.",
          q: "What were you doing at 9 PM yesterday?"
        },
        thaiTrapTh: "จำง่ายๆ: เหตุการณ์ยาว = was/were + V-ing, เหตุการณ์สั้นที่แทรกเข้ามา = V2",
        drill: [
          { q: "I ___ home when it started to rain.", opts: ["walked", "was walking", "am walking"], ans: 1, exp: "กำลังเดิน (ยาว) ตอนฝนเริ่มตก (แทรก) -> was walking" },
          { q: "While they ___ dinner, the lights went out.", opts: ["were having", "had", "have"], ans: 0, exp: "หลัง While ตามด้วยเหตุการณ์ที่กำลังดำเนิน -> were having" },
          { q: "What ___ you doing at 10 PM last night?", opts: ["was", "were", "did"], ans: 1, exp: "you ใช้กับ were -> What were you doing" }
        ]
      },
      {
        id: "t-past-perf",
        group: "Past (อดีต)",
        name: "Past Perfect",
        thaiName: "เกิดก่อนอีกเหตุการณ์ในอดีต (อดีตซ้อนอดีต)",
        formula: "S + had + V3",
        timeline: "● เกิดก่อน (had V3) ──► ● เกิดทีหลัง (V2) ── ปัจจุบัน",
        markers: ["before", "after", "by the time", "already"],
        whenTh: "ใช้กับเหตุการณ์ที่เกิด 'ก่อนหน้า' อีกเหตุการณ์หนึ่งในอดีต",
        examples: {
          pos: "The train had already left when I arrived.",
          neg: "She hadn't eaten before the meeting.",
          q: "Had you finished before he called?"
        },
        thaiTrapTh: "ไม่ต้องใช้ had + V3 ทุกครั้งที่เล่าอดีต ใช้เฉพาะตอนอยากย้ำว่าอันไหนเกิดก่อนอันไหนชัดเจน",
        drill: [
          { q: "By the time we got there, the show ___.", opts: ["started", "had started", "has started"], ans: 1, exp: "การแสดงเริ่มไปก่อนที่เราจะไปถึง -> had started" },
          { q: "She realized she ___ her keys at home.", opts: ["had left", "leaves", "was leaving"], ans: 0, exp: "ลืมกุญแจเกิดก่อนเพิ่งนึกออก -> had left" },
          { q: "After he ___ lunch, he went back to work.", opts: ["eats", "had eaten", "is eating"], ans: 1, exp: "กินข้าวเสร็จก่อนกลับไปทำงาน -> had eaten" }
        ]
      },
      {
        id: "t-past-perf-cont",
        group: "Past (อดีต)",
        name: "Past Perfect Continuous",
        thaiName: "ทำต่อเนื่องมาก่อนอีกจุดหนึ่งในอดีต",
        formula: "S + had + been + V-ing",
        timeline: "●~~~~ ทำต่อเนื่อง ~~~~► ● จุดในอดีต ── ปัจจุบัน",
        markers: ["for ... before", "until then"],
        whenTh: "เน้นระยะเวลาที่ทำต่อเนื่องในอดีต ก่อนจะมีอีกเหตุการณ์หนึ่งเกิดขึ้น",
        examples: {
          pos: "They had been driving for four hours before stopping.",
          neg: "I hadn't been working there long when I got promoted.",
          q: "Had you been waiting long before the bus came?"
        },
        thaiTrapTh: "คล้าย Present Perfect Continuous แต่เลื่อนเส้นเวลาทั้งหมดไปจบอยู่ในอดีต",
        drill: [
          { q: "He was exhausted because he ___ all night.", opts: ["had been studying", "studied", "studies"], ans: 0, exp: "อ่านต่อเนื่องทั้งคืนก่อนที่จะรู้สึกหมดแรงในอดีต -> had been studying" },
          { q: "We ___ for an hour before the restaurant opened.", opts: ["wait", "had been waiting", "are waiting"], ans: 1, exp: "รอต่อเนื่อง 1 ชั่วโมงก่อนร้านเปิด -> had been waiting" },
          { q: "How long ___ she been living there before moving?", opts: ["has", "had", "was"], ans: 1, exp: "จุดอ้างอิงเป็นอดีต (before moving) ใช้ had" }
        ]
      },
      {
        id: "t-fut-simple",
        group: "Future (อนาคต)",
        name: "Future Simple (will / going to)",
        thaiName: "อนาคต (ตัดสินใจทันที / วางแผนไว้แล้ว)",
        formula: "S + will + V1  |  S + is/am/are + going to + V1",
        timeline: "อดีต ────── ปัจจุบัน ──────► ● อนาคต",
        markers: ["tomorrow", "next week", "soon", "I think"],
        whenTh: "ใช้ will เมื่อตัดสินใจตอนพูด/ให้สัญญา/คาดเดา และใช้ going to เมื่อวางแผนไว้แล้วล่วงหน้า",
        examples: {
          pos: "I'll send you the file right away.",
          neg: "It won't rain this afternoon.",
          q: "Are you going to join the workshop next week?"
        },
        thaiTrapTh: "หลัง will ต้องเป็น V1 เปล่าๆ ห้ามมี to ('I will to go' ผิด ต้องเป็น 'I will go')",
        drill: [
          { q: "Hold on, I ___ help you carry those bags.", opts: ["will", "going to", "am"], ans: 0, exp: "ตัดสินใจช่วยทันทีตอนพูดใช้ will" },
          { q: "We are going ___ Chiang Mai next month.", opts: ["visit", "to visit", "visiting"], ans: 1, exp: "โครงสร้าง be going to + V1 -> to visit" },
          { q: "She ___ be late; she already left.", opts: ["won't", "don't", "isn't"], ans: 0, exp: "ปฏิเสธของ will คือ won't" }
        ]
      },
      {
        id: "t-fut-cont",
        group: "Future (อนาคต)",
        name: "Future Continuous",
        thaiName: "กำลังทำอยู่ ณ เวลานั้นในอนาคต",
        formula: "S + will + be + V-ing",
        timeline: "ปัจจุบัน ──────► [~~~ กำลังทำ ณ เวลานั้น ~~~]",
        markers: ["this time tomorrow", "at 3 PM tomorrow"],
        whenTh: "บอกว่า ณ ช่วงเวลาเฉพาะในอนาคต เรากำลังทำอะไรอยู่ (เช่น พรุ่งนี้เวลานี้กำลังบินอยู่)",
        examples: {
          pos: "This time tomorrow, I'll be flying to Tokyo.",
          neg: "I won't be working this Sunday.",
          q: "Will you be using the meeting room at 2 PM?"
        },
        thaiTrapTh: "ใช้ถามแผนคนอื่นอย่างสุภาพได้ดีมาก เช่น 'Will you be joining us for dinner?'",
        drill: [
          { q: "Don't call at 8 PM; I ___ dinner with clients.", opts: ["will be having", "have", "had"], ans: 0, exp: "ระบุเวลาชัดเจนในอนาคตว่าจะกำลังทำอยู่ -> will be having" },
          { q: "This time next week, we ___ on the beach.", opts: ["will relax", "will be relaxing", "relaxed"], ans: 1, exp: "This time next week คู่กับ will be + V-ing" },
          { q: "Will you ___ working from home tomorrow?", opts: ["be", "been", "being"], ans: 0, exp: "โครงสร้าง will + be + V-ing -> be" }
        ]
      },
      {
        id: "t-fut-perf",
        group: "Future (อนาคต)",
        name: "Future Perfect",
        thaiName: "จะเสร็จสมบูรณ์ก่อนถึงจุดเวลาในอนาคต",
        formula: "S + will + have + V3",
        timeline: "ปัจจุบัน ──────► ● เสร็จแล้ว ──| เส้นตายในอนาคต",
        markers: ["by Friday", "by next year", "by the time"],
        whenTh: "ใช้ยืนยันว่างานหรือเหตุการณ์จะเสร็จสิ้นก่อนถึงเส้นตายในอนาคต",
        examples: {
          pos: "We will have finished the design by Friday.",
          neg: "He won't have arrived before noon.",
          q: "Will you have completed the course by June?"
        },
        thaiTrapTh: "จำคู่หู 'by + เวลาในอนาคต' (เช่น by Friday, by 5 PM) มักใช้กับ will have + V3",
        drill: [
          { q: "By 5 PM, I ___ all the emails.", opts: ["will have answered", "answer", "answered"], ans: 0, exp: "มี By 5 PM บอกเส้นตายในอนาคต -> will have answered" },
          { q: "She will have ___ 100 words by the end of the month.", opts: ["learn", "learned", "learning"], ans: 1, exp: "หลัง will have ตามด้วย V3 -> learned" },
          { q: "By next year, they ___ married for ten years.", opts: ["will have been", "are", "were"], ans: 0, exp: "ครบกำหนดเวลาในอนาคตใช้ will have been" }
        ]
      },
      {
        id: "t-fut-perf-cont",
        group: "Future (อนาคต)",
        name: "Future Perfect Continuous",
        thaiName: "จะทำต่อเนื่องมาครบระยะเวลาหนึ่งในอนาคต",
        formula: "S + will + have + been + V-ing",
        timeline: "อดีต/ปัจจุบัน ●~~~~~~~~~~► | ครบระยะเวลาในอนาคต",
        markers: ["by next month ... for 2 years"],
        whenTh: "เน้นระยะเวลาที่ทำต่อเนื่องมาจนถึงจุดหนึ่งในอนาคต (ใช้ไม่บ่อยแต่เจอในข้อสอบ B2/TOEIC)",
        examples: {
          pos: "By December, I will have been working here for three years.",
          neg: "They won't have been living there long.",
          q: "How long will you have been studying by next summer?"
        },
        thaiTrapTh: "จุดสังเกตง่ายๆ: มีทั้ง 'by + อนาคต' และ 'for + ระยะเวลา' อยู่ในประโยคเดียวกัน",
        drill: [
          { q: "By June, she ___ English for two years.", opts: ["will have been studying", "studies", "studied"], ans: 0, exp: "มีทั้ง By June และ for two years -> will have been studying" },
          { q: "At 6 PM, we will have been ___ for four hours.", opts: ["drive", "driving", "drove"], ans: 1, exp: "หลัง will have been ตามด้วย V-ing -> driving" },
          { q: "By next week, I will ___ been running daily for a month.", opts: ["has", "have", "had"], ans: 1, exp: "หลัง will ใช้ have เสมอ" }
        ]
      }
    ],
    traps: [
      {
        id: "trap-articles",
        name: "a / an / the",
        thaiName: "คำนำหน้านามที่คนไทยชอบลืมใส่",
        summaryTh: "a/an = หนึ่งอันแบบไม่เจาะจง (an หน้าเสียงสระ a,e,i,o,u) | the = รู้กันทั้งคนพูดและคนฟังว่าอันไหน",
        rules: [
          "นามนับได้เอกพจน์ห้ามอยู่เปล่าๆ เช่น 'I bought car' (ผิด) → 'I bought a car' (ถูก)",
          "ใช้ an ตาม 'เสียง' ไม่ใช่ตัวอักษร: an hour (ออกเสียง อาว-เออร์), a university (ออกเสียง ยู)",
          "ใช้ the เมื่อพูดซ้ำรอบสอง หรือมีอันเดียวในโลก/ในห้อง: the sun, the door"
        ],
        drill: [
          { q: "Please wait for ___ hour.", opts: ["a", "an", "the"], ans: 1, exp: "hour ออกเสียงสระ (อาว-เออร์) ใช้ an" },
          { q: "Could you close ___ window next to you?", opts: ["a", "an", "the"], ans: 2, exp: "เจาะจงชัดเจนว่าหน้าต่างบานข้างตัวคุณ ใช้ the" },
          { q: "She is ___ honest person.", opts: ["a", "an", "the"], ans: 1, exp: "honest ไม่ออกเสียง h (ออกเสียง ออ-เนสต์) ใช้ an" }
        ]
      },
      {
        id: "trap-prepositions",
        name: "in / on / at",
        thaiName: "คำบุพบทบอกเวลาและสถานที่ (สามเหลี่ยมจำง่าย)",
        summaryTh: "in = กว้างสุด (ปี/เดือน/เมือง/ในห้อง) → on = กลาง (วัน/วันที่/พื้นผิว/ถนน) → at = เจาะจงสุด (เวลาเป๊ะ/จุดนัดพบ)",
        rules: [
          "เวลา: in 2026 / in July / in the morning | on Monday / on May 10 | at 7:30 PM / at noon",
          "สถานที่: in Bangkok / in the bag | on the table / on Sukhumvit Road | at the station / at home"
        ],
        drill: [
          { q: "The meeting starts ___ 9:30 AM.", opts: ["in", "on", "at"], ans: 2, exp: "เวลาเป๊ะเป็นนาฬิกาใช้ at" },
          { q: "My birthday is ___ October 14.", opts: ["in", "on", "at"], ans: 1, exp: "ระบุวันที่ชัดเจนใช้ on" },
          { q: "We usually travel ___ December.", opts: ["in", "on", "at"], ans: 0, exp: "บอกแค่เดือนอย่างเดียวใช้ in" }
        ]
      },
      {
        id: "trap-makedo",
        name: "make vs do",
        thaiName: "คู่กริยาที่แปลว่า 'ทำ' เหมือนกันแต่ใช้คนละแบบ",
        summaryTh: "make = สร้างสิ่งใหม่/ผลลัพธ์ (make coffee, make a mistake, make a decision) | do = งาน/กิจกรรม/หน้าที่ (do homework, do laundry, do business)",
        rules: [
          "Make: make a plan, make money, make friends, make a call, make a reservation",
          "Do: do exercise, do the dishes, do your best, do research, do a favor"
        ],
        drill: [
          { q: "Don't worry, everyone ___ mistakes.", opts: ["does", "makes", "takes"], ans: 1, exp: "ใช้คู่กันเสมอว่า make a mistake" },
          { q: "Could you ___ me a quick favor?", opts: ["make", "do", "give"], ans: 1, exp: "ขอให้ช่วยเรื่องหนึ่งใช้ do someone a favor" },
          { q: "I need to ___ a reservation for tonight.", opts: ["make", "do", "have"], ans: 0, exp: "จองโต๊ะ/ห้องใช้ make a reservation" }
        ]
      },
      {
        id: "trap-passive",
        name: "Passive Voice",
        thaiName: "ประโยคถูกกระทำ (be + V3)",
        summaryTh: "ใช้เมื่อเน้น 'สิ่งที่ถูกทำ' มากกว่า 'ใครเป็นคนทำ' เช่น ข่าว ประกาศ และอีเมลงาน",
        rules: [
          "โครงสร้าง: S + (is/am/are/was/were/will be/has been) + V3",
          "ตัวอย่างจริง: This room is cleaned every day. / The package was delivered yesterday."
        ],
        drill: [
          { q: "The report ___ sent to the client yesterday.", opts: ["is", "was", "were"], ans: 1, exp: "รายงานเอกพจน์ + อดีต (yesterday) -> was sent" },
          { q: "English ___ spoken in many countries.", opts: ["is", "are", "be"], ans: 0, exp: "ข้อเท็จจริงปัจจุบัน -> is spoken" },
          { q: "Your order will ___ delivered tomorrow.", opts: ["is", "be", "been"], ans: 1, exp: "หลัง will ใช้ be + V3 -> will be delivered" }
        ]
      },
      {
        id: "trap-ifclause",
        name: "If-Clause (3 แบบใช้งานจริง)",
        thaiName: "ประโยคเงื่อนไข 'ถ้า... ก็จะ...'",
        summaryTh: "Type 1 (เป็นไปได้จริง): If V1, will V1 | Type 2 (สมมติตอนนี้): If V2, would V1 | Type 3 (เสียดายอดีต): If had V3, would have V3",
        rules: [
          "Type 1: If it rains, I will stay home. (มีโอกาสตกจริง)",
          "Type 2: If I were you, I would take the job. (สมมติว่าฉันเป็นคุณ)",
          "Type 3: If I had left earlier, I wouldn't have missed the train. (ย้อนแก้ไม่ได้แล้ว)"
        ],
        drill: [
          { q: "If you study regularly, you ___ improve fast.", opts: ["will", "would", "did"], ans: 0, exp: "เงื่อนไขที่เป็นไปได้จริง (Type 1) ใช้ will" },
          { q: "If I ___ you, I would accept the offer.", opts: ["am", "were", "have been"], ans: 1, exp: "สมมติขัดความจริงตอนนี้ (Type 2) ใช้ were" },
          { q: "If she had known, she ___ have come.", opts: ["will", "would", "can"], ans: 1, exp: "Type 3 (If had V3) คู่กับ would have V3" }
        ]
      },
      {
        id: "trap-phrasal",
        name: "Phrasal Verbs ชีวิตจริง",
        thaiName: "กริยาวลีที่ฝรั่งพูดทุกวัน (แปลตรงตัวไม่ได้)",
        summaryTh: "กริยา + คำบุพบท ที่ความหมายเปลี่ยนไปเลย เช่น figure out (หาคำตอบ), put off (เลื่อนออกไป), run out of (หมด)",
        rules: [
          "figure out = คิดออก/แก้ปัญหาได้ | look forward to + V-ing = ตั้งตารอ",
          "put off = เลื่อนออกไป | call off = ยกเลิก | catch up = อัปเดตชีวิต/ตามให้ทัน",
          "run out of = ใช้หมดเกลี้ยง | work out = ออกกำลังกาย / ลงเอยด้วยดี"
        ],
        drill: [
          { q: "We ___ of coffee, so I'll buy some more.", opts: ["ran out", "put off", "called off"], ans: 0, exp: "run out of = หมดเกลี้ยง (อดีตคือ ran out)" },
          { q: "They had to ___ the outdoor event due to heavy rain.", opts: ["catch up", "call off", "figure out"], ans: 1, exp: "call off = ยกเลิก" },
          { q: "I'm really looking forward to ___ you next week.", opts: ["see", "seeing", "saw"], ans: 1, exp: "หลัง look forward to ต้องตามด้วย V-ing -> seeing" }
        ]
      }
    ]
  };
})();
