(function () {
  "use strict";

  window.BAKLAE_WRITING_PROMPTS = [
    // ===== A1 - A2: ชีวิตประจำวัน (6 โจทย์) =====
    {
      id: "w-a1-intro",
      level: "A1",
      category: "ชีวิตประจำวัน",
      title: "แนะนำตัวให้เพื่อนต่างชาติ",
      situationTh: "คุณเพิ่งเข้ากลุ่มเรียนภาษาออนไลน์ ลองพิมพ์แนะนำตัวสั้นๆ ให้เพื่อนรู้จัก 3–4 ประโยค",
      checklistTh: ["บอกชื่อและว่ามาจากประเทศไทย", "บอกงานอดิเรกที่ชอบ 1 อย่าง", "ถามกลับเพื่อชวนคุย 1 ประโยค"],
      usefulPhrases: ["Hi! My name is...", "I'm from Thailand.", "In my free time, I like...", "Nice to meet you! Where are you from?"],
      keywords: ["name", "thailand", "like", "enjoy", "free time", "meet", "nice"],
      minWords: 15,
      sampleNatural: "Hi! My name is Mint, and I'm from Thailand. In my free time, I enjoy cooking and watching movies. Nice to meet you! Where are you from?"
    },
    {
      id: "w-a1-dinner",
      level: "A1",
      category: "ชีวิตประจำวัน",
      title: "แชทชวนเพื่อนไปกินข้าวเย็น",
      situationTh: "เย็นนี้วันศุกร์ คุณอยากชวนเพื่อนต่างชาติไปกินอาหารไทยใกล้ๆ ที่ทำงาน",
      checklistTh: ["ถามว่าเย็นนี้ว่างไหม", "ชวนไปกินอาหารไทย", "นัดเวลาหรือสถานที่คร่าวๆ"],
      usefulPhrases: ["Are you free tonight?", "Would you like to have dinner?", "Let's meet at 6 PM.", "There's a great Thai restaurant nearby."],
      keywords: ["free", "tonight", "dinner", "thai", "restaurant", "meet"],
      minWords: 15,
      sampleNatural: "Hey! Are you free tonight? Would you like to try a great Thai restaurant near our office? We could meet at 6:30 PM if that works for you."
    },
    {
      id: "w-a2-cafe",
      level: "A2",
      category: "ชีวิตประจำวัน",
      title: "รีวิวร้านกาแฟที่เพิ่งไป",
      situationTh: "คุณเพิ่งไปคาเฟ่ใหม่ที่กาแฟอร่อยและบรรยากาศดี ลองเขียนรีวิวสั้นๆ บน Google Maps",
      checklistTh: ["บอกว่าสั่งเมนูอะไร", "ชมรสชาติหรือบรรยากาศร้าน", "แนะนำให้คนอื่นลองมา"],
      usefulPhrases: ["I ordered an iced latte.", "The atmosphere is cozy.", "The staff were very friendly.", "I highly recommend this place."],
      keywords: ["cafe", "coffee", "latte", "delicious", "cozy", "atmosphere", "nice", "recommend"],
      minWords: 18,
      sampleNatural: "I visited this cafe today and ordered an iced latte with a croissant. Both were delicious, and the atmosphere is super cozy. The staff were really friendly too—I definitely recommend stopping by!"
    },
    {
      id: "w-a2-hotel",
      level: "A2",
      category: "ท่องเที่ยว",
      title: "แจ้งโรงแรมขอเช็กอินช้า",
      situationTh: "เที่ยวบินของคุณดีเลย์ จะไปถึงโรงแรมประมาณ 4 ทุ่ม พิมพ์ข้อความแจ้งโรงแรมไว้ก่อน",
      checklistTh: ["บอกชื่อการจองหรือคืนที่เข้าพัก", "แจ้งว่าเครื่องดีเลย์และจะถึงกี่โมง", "ขอบคุณทางโรงแรม"],
      usefulPhrases: ["I have a reservation for tonight.", "My flight is delayed.", "I will arrive around 10 PM.", "Thank you for your help."],
      keywords: ["reservation", "flight", "arrive", "thank"],
      minWords: 18,
      sampleNatural: "Hello, I have a reservation under Somchai for tonight. Unfortunately, my flight has been delayed, so I will arrive around 10 PM. Could you please hold my room? Thank you so much!"
    },
    {
      id: "w-a2-shop",
      level: "A2",
      category: "ชีวิตประจำวัน",
      title: "แชทถามข้อมูลสินค้าออนไลน์",
      situationTh: "คุณเห็นกระเป๋าที่อยากซื้อในเพจร้านต่างประเทศ ลองทักไปถามสี ขนาด และค่าส่งมาไทย",
      checklistTh: ["ถามว่าสินค้ายังมีของไหม", "ถามว่ามีสีอื่นหรือส่งมาไทยได้ไหม", "ถามราคาค่าจัดส่ง"],
      usefulPhrases: ["Is this item still available?", "Do you ship to Thailand?", "How much is the shipping fee?", "Thank you in advance."],
      keywords: ["available", "ship", "thailand", "much"],
      minWords: 16,
      sampleNatural: "Hi! Is the black backpack still available? Also, do you ship to Thailand, and how much would the shipping fee be? Thanks in advance!"
    },
    {
      id: "w-a2-thanks",
      level: "A2",
      category: "ชีวิตประจำวัน",
      title: "ขอบคุณเพื่อนที่ช่วยเรื่องงาน",
      situationTh: "เพื่อนร่วมงานต่างชาติช่วยตรวจสไลด์พรีเซนต์ให้คุณจนผ่านไปด้วยดี พิมพ์ข้อความขอบคุณ",
      checklistTh: ["ขอบคุณที่ช่วยตรวจสไลด์", "บอกว่าพรีเซนต์ผ่านไปได้ด้วยดี", "ชวนเลี้ยงกาแฟตอบแทน"],
      usefulPhrases: ["Thank you so much for helping me.", "The presentation went really well.", "Let me buy you a coffee sometime.", "I really appreciate it."],
      keywords: ["thank", "help", "presentation", "coffee"],
      minWords: 16,
      sampleNatural: "Hey Alex, thank you so much for helping me review my slides yesterday! The presentation went really well today. Let me treat you to coffee sometime this week!"
    },

    // ===== B1: การทำงาน & อีเมล (6 โจทย์) =====
    {
      id: "w-b1-leave",
      level: "B1",
      category: "การทำงาน",
      title: "อีเมลขอลางาน 1 วัน",
      situationTh: "คุณมีธุระส่วนตัวจำเป็นวันศุกร์นี้ เขียนอีเมลสั้นๆ ถึงหัวหน้าเพื่อขอลาพักร้อน 1 วัน",
      checklistTh: ["ระบุวันที่ต้องการลาชัดเจน", "บอกว่าเคลียร์งานด่วนไว้เรียบร้อยแล้ว", "ลงท้ายแบบสุภาพ"],
      usefulPhrases: ["I would like to request a day off on Friday.", "I have completed my urgent tasks.", "I will be reachable for emergencies.", "Best regards,"],
      keywords: ["leave", "day off", "personal", "friday", "urgent", "regards"],
      minWords: 25,
      sampleNatural: "Hi Manager,\n\nI would like to request a day of personal leave this Friday, May 15. I have already wrapped up my urgent tasks and briefed Pim in case anything comes up. Thank you for your understanding.\n\nBest regards,"
    },
    {
      id: "w-b1-apology",
      level: "B1",
      category: "การทำงาน",
      title: "ตอบลูกค้าขอโทษเรื่องส่งของช้า",
      situationTh: "พัสดุของลูกค้าล่าช้าไป 2 วันเพราะสภาพอากาศ เขียนข้อความขอโทษอย่างมืออาชีพและแจ้งวันส่งใหม่",
      checklistTh: ["ขอโทษในความไม่สะดวก", "แจ้งสาเหตุสั้นๆ และวันที่คาดว่าจะได้รับ", "เปิดทางให้ลูกค้าติดต่อกลับได้"],
      usefulPhrases: ["We sincerely apologize for the delay.", "Due to unexpected weather conditions,", "Your order is expected to arrive by Thursday.", "Please let us know if you have any questions."],
      keywords: ["apologize", "delay", "order", "arrive", "reach out", "assist", "questions"],
      minWords: 25,
      sampleNatural: "Dear Customer,\n\nWe sincerely apologize for the delay with your order. Due to severe weather, delivery has been pushed back by two days, and your package is now expected to arrive by Thursday. Please reach out if there is anything else we can assist you with."
    },
    {
      id: "w-b1-meeting",
      level: "B1",
      category: "การทำงาน",
      title: "นัดประชุมทีมออนไลน์",
      situationTh: "คุณต้องนัดประชุมทีมเพื่ออัปเดตโปรเจกต์ใหม่สัปดาห์หน้า ส่งข้อความสั้นๆ ในแชททีม",
      checklistTh: ["ระบุหัวข้อประชุม", "เสนอวันและเวลา", "ถามว่าทุกคนสะดวกไหม"],
      usefulPhrases: ["I'd like to schedule a quick meeting.", "We'll discuss the project timeline.", "Does Tuesday at 10 AM work for everyone?", "Let me know if you need to reschedule."],
      keywords: ["meeting", "project", "tuesday", "work"],
      minWords: 22,
      sampleNatural: "Hi team, I'd like to schedule a 30-minute meeting to align on the Q3 project timeline. Does Tuesday at 10 AM work for everyone? Please let me know if you prefer another time."
    },
    {
      id: "w-b1-apply",
      level: "B1",
      category: "สมัครงาน",
      title: "แนะนำตัวสั้นๆ ในอีเมลสมัครงาน",
      situationTh: "คุณกำลังส่งเรซูเม่สมัครตำแหน่ง Marketing Coordinator เขียนย่อหน้าแนะนำตัวสั้นๆ",
      checklistTh: ["ระบุตำแหน่งที่สมัคร", "บอกประสบการณ์หรือจุดแข็ง 1–2 ข้อ", "แสดงความตั้งใจและขอบคุณ"],
      usefulPhrases: ["I am writing to apply for the position of...", "I have three years of experience in...", "I am excited about the opportunity to...", "Thank you for considering my application."],
      keywords: ["apply", "position", "experience", "contribute", "opportunity", "thank"],
      minWords: 28,
      sampleNatural: "Dear Hiring Manager,\n\nI am writing to apply for the Marketing Coordinator position. With three years of experience in social media campaigns and content planning, I am confident I can contribute to your team's growth. Thank you for considering my application."
    },
    {
      id: "w-b1-reschedule",
      level: "B1",
      category: "การทำงาน",
      title: "ขอเลื่อนนัดแบบสุภาพ",
      situationTh: "คุณติดประชุมด่วนกับลูกค้า จึงต้องขอเลื่อนนัดคุยกับพาร์ตเนอร์จากบ่ายวันนี้เป็นพรุ่งนี้เช้า",
      checklistTh: ["ขอโทษที่ต้องแจ้งกะทันหัน", "ขอเลื่อนนัดพร้อมเสนอเวลาใหม่", "ขอบคุณที่เข้าใจ"],
      usefulPhrases: ["Apologies for the short notice.", "Could we reschedule our call to tomorrow morning?", "Something urgent came up.", "Thank you for your flexibility."],
      keywords: ["reschedule", "tomorrow", "apologies", "sorry", "urgent", "flexibility", "thank"],
      minWords: 22,
      sampleNatural: "Hi David, apologies for the short notice, but an urgent client issue just came up. Would it be possible to reschedule our call to tomorrow morning at 10 AM instead? Thank you so much for your flexibility."
    },
    {
      id: "w-b1-submit",
      level: "B1",
      category: "การทำงาน",
      title: "ส่งงานให้หัวหน้าตรวจสอบ",
      situationTh: "คุณทำรายงานประจำเดือนเสร็จแล้ว ส่งไฟล์แนบให้หัวหน้าตรวจพร้อมเปิดรับฟีดแบ็ก",
      checklistTh: ["แจ้งว่าแนบรายงานมาให้แล้ว", "สรุปจุดสำคัญ 1 ประโยค", "ขอความเห็นหากต้องแก้ไข"],
      usefulPhrases: ["Please find attached the monthly report.", "Sales grew by 12% compared to last month.", "Please let me know if any revisions are needed.", "Looking forward to your feedback."],
      keywords: ["attached", "report", "feedback", "let me know"],
      minWords: 22,
      sampleNatural: "Hi Sarah, please find attached the monthly sales report for April. Overall revenue grew by 12% compared to last month. Please let me know if you'd like me to adjust anything—looking forward to your feedback!"
    },

    // ===== B2: แสดงความคิดเห็น & สื่อสารเชิงลึก (6 โจทย์) =====
    {
      id: "w-b2-wfh",
      level: "B2",
      category: "แสดงความเห็น",
      title: "มุมมองเรื่อง Work from Home",
      situationTh: "เขียนย่อหน้าสั้นๆ แสดงความเห็นเรื่องข้อดีและข้อท้าทายของการทำงานจากที่บ้าน",
      checklistTh: ["ระบุข้อดีอย่างน้อย 1 ข้อ", "ระบุข้อท้าทายอย่างน้อย 1 ข้อ", "สรุปจุดยืนของคุณ (เช่น Hybrid ดีที่สุด)"],
      usefulPhrases: ["On the one hand,", "However, one major challenge is...", "In my opinion, a hybrid model works best because..."],
      keywords: ["home", "remote", "hybrid", "however", "believe", "opinion", "balance", "collaboration"],
      minWords: 35,
      sampleNatural: "Working from home saves hours of commuting and helps many employees focus better. However, it can also make team collaboration slower and blur the line between work and rest. Overall, I believe a hybrid schedule offers the best balance of flexibility and connection."
    },
    {
      id: "w-b2-movie",
      level: "B2",
      category: "เล่าเรื่อง",
      title: "รีวิวหนังหรือซีรีส์ที่ประทับใจ",
      situationTh: "แนะนำหนังหรือซีรีส์ 1 เรื่องที่คุณชอบมากให้เพื่อนต่างชาติฟัง โดยไม่สปอยล์ตอนจบ",
      checklistTh: ["เกริ่นเรื่องย่อสั้นๆ 1–2 ประโยค", "บอกว่าประทับใจอะไร (การแสดง/เพลง/บท)", "สรุปว่าเหมาะกับคนแนวไหน"],
      usefulPhrases: ["One movie that really stood out to me is...", "What impressed me most was...", "Without spoiling the ending,", "If you enjoy..., you'll love this."],
      keywords: ["film", "movie", "story", "journey", "impressed", "cinematography", "must-watch", "recommend", "character"],
      minWords: 35,
      sampleNatural: "One film that really stayed with me is 'The Secret Life of Walter Mitty.' It follows an ordinary office worker who sets off on an unexpected journey around the world. What impressed me most was the breathtaking cinematography and uplifting message—it's a must-watch if you need a fresh burst of inspiration."
    },
    {
      id: "w-b2-problem",
      level: "B2",
      category: "การทำงาน",
      title: "อธิบายปัญหาและวิธีแก้ให้ลูกค้า",
      situationTh: "ระบบเว็บไซต์ล่มไป 1 ชั่วโมงเมื่อเช้า เขียนอัปเดตสั้นๆ ให้ลูกค้ามั่นใจว่าแก้แล้วและจะไม่เกิดซ้ำ",
      checklistTh: ["ยอมรับปัญหาและบอกเวลาที่กู้คืนเสร็จ", "อธิบายวิธีป้องกันในอนาคตสั้นๆ", "ขอบคุณลูกค้าที่อดทนรอ"],
      usefulPhrases: ["Earlier today, we experienced a brief service outage.", "Our engineering team has resolved the issue.", "To prevent this from happening again, we have...", "We appreciate your patience."],
      keywords: ["issue", "resolved", "prevent", "patience"],
      minWords: 35,
      sampleNatural: "Earlier today, our platform experienced a one-hour outage due to a server configuration error. Our engineering team quickly resolved the issue, and all services are now back to normal. To prevent this in the future, we have added automated monitoring alerts. Thank you for your patience and trust."
    },
    {
      id: "w-b2-linkedin",
      level: "B2",
      category: "การทำงาน",
      title: "โพสต์แชร์บทเรียนจากการทำงาน",
      situationTh: "เขียนโพสต์สั้นๆ สไตล์ LinkedIn แชร์ 1 บทเรียนสำคัญที่คุณได้เรียนรู้จากการทำงานในปีนี้",
      checklistTh: ["เปิดด้วยประโยคดึงความสนใจ", "เล่าบทเรียนสั้นๆ 2–3 ประโยค", "ปิดด้วยคำถามชวนคนอ่านคอมเมนต์"],
      usefulPhrases: ["One of the biggest lessons I learned this year is...", "At first, I used to think...", "Over time, I realized that...", "What's a lesson that changed how you work?"],
      keywords: ["learned", "lesson", "realized", "career", "questions", "confidence", "improved", "what"],
      minWords: 35,
      sampleNatural: "One of the biggest lessons I learned this year is that asking clear questions saves more time than pretending to know everything. Early in my career, I hesitated to speak up out of fear of looking inexperienced. Once I started clarifying expectations early, both my confidence and output improved. What lesson helped you grow most this year?"
    },
    {
      id: "w-b2-ai",
      level: "B2",
      category: "แสดงความเห็น",
      title: "ความเห็นเรื่องการใช้ AI ช่วยทำงาน",
      situationTh: "แสดงความเห็นสั้นๆ ว่า AI ช่วยให้ทำงานเร็วขึ้นยังไง และทำไมทักษะมนุษย์ยังสำคัญ",
      checklistTh: ["ยกตัวอย่างงานที่ AI ช่วยได้ดี", "ระบุข้อจำกัดที่ต้องใช้คนตัดสินใจ", "สรุปมุมมองของคุณ"],
      usefulPhrases: ["AI tools have significantly boosted productivity in...", "Nevertheless, human judgment remains essential for...", "Rather than replacing people, AI works best when..."],
      keywords: ["ai", "human", "tasks", "judgment", "partner", "work", "best"],
      minWords: 35,
      sampleNatural: "AI tools have dramatically sped up routine tasks like drafting emails, summarizing notes, and brainstorming ideas. Nevertheless, human judgment and empathy remain essential for making nuanced decisions and building real relationships. Rather than replacing us, AI delivers the best results when used as a thoughtful partner."
    },
    {
      id: "w-b2-followup",
      level: "B2",
      category: "สมัครงาน",
      title: "อีเมลขอบคุณหลังสัมภาษณ์งาน",
      situationTh: "คุณเพิ่งสัมภาษณ์งานเสร็จเมื่อเช้า เขียนอีเมลสั้นๆ ขอบคุณผู้สัมภาษณ์และย้ำความสนใจในตำแหน่งนี้",
      checklistTh: ["ขอบคุณที่สละเวลาสัมภาษณ์", "อ้างถึงสิ่งที่คุยกันแล้วรู้สึกตื่นเต้น", "ย้ำความพร้อมและรอฟังผล"],
      usefulPhrases: ["Thank you for taking the time to speak with me today.", "I really enjoyed learning more about...", "Our conversation reinforced my enthusiasm for this role.", "Please let me know if you need any additional information."],
      keywords: ["thank", "speak", "interview", "role", "excited", "look forward", "looking forward", "hearing"],
      minWords: 32,
      sampleNatural: "Dear Ms. Anna,\n\nThank you for taking the time to speak with me today about the Product Specialist role. I really enjoyed learning more about your upcoming international launch, and our conversation made me even more excited to contribute my experience to the team. Please let me know if you need any additional details, and I look forward to hearing from you."
    }
  ];
})();
