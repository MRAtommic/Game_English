(function () {
  window.LINGO_DATA = window.LINGO_DATA || {};

  // Adaptive CAT Placement Question Bank (4 CEFR tiers × 4 skill dimensions)
  // tier: 1 (Pre-A1/A1 Beginner), 2 (A2 Elementary), 3 (B1 Intermediate), 4 (B2 Upper-Intermediate)
  // skill: "vocab" | "grammar" | "tinglish" | "listening"
  window.LINGO_DATA.PLACEMENT_BANK = [
    // ==================== TIER 1 (A1 Beginner) ====================
    {
      id: "pl-1-v1",
      tier: 1,
      skill: "vocab",
      q: "คำว่า \"Water\" แปลว่าอะไร?",
      opts: ["น้ำดื่ม", "ขนมปัง", "กาแฟ", "กระเป๋า"],
      ans: 0,
      explainTh: "Water (วอ-เทอะ) = น้ำดื่มครับ"
    },
    {
      id: "pl-1-g1",
      tier: 1,
      skill: "grammar",
      q: "ข้อใดถูกไวยากรณ์?",
      opts: ["She are happy.", "She is happy.", "She am happy.", "She be happy."],
      ans: 1,
      explainTh: "ประธานคนเดียว (He / She / It) ใช้คู่กับ is เสมอครับ"
    },
    {
      id: "pl-1-l1",
      tier: 1,
      skill: "listening",
      speakEn: "Excuse me, where is the restroom?",
      q: "ฟังเสียงประโยคนี้แล้วเลือกความหมายที่ถูกต้อง:",
      qFallback: "ประโยค \"Excuse me, where is the restroom?\" หมายถึงอะไร?",
      opts: ["ขอโทษครับ ห้องน้ำอยู่ทางไหน?", "ขอโทษครับ รถไฟออกกี่โมง?", "ขอกาแฟเย็นหนึ่งแก้วครับ", "ช่วยเขียนชื่อตรงนี้หน่อย"],
      ans: 0,
      explainTh: "where is the restroom? = ห้องน้ำอยู่ที่ไหนครับ"
    },
    {
      id: "pl-1-t1",
      tier: 1,
      skill: "tinglish",
      q: "ต้องการขอบคุณชาวต่างชาติแบบสุภาพ ข้อใดเป็นธรรมชาติที่สุด?",
      opts: ["Thank you so much.", "Thank you very, thank you.", "Yes, I thank you happy.", "I am welcome you."],
      ans: 0,
      explainTh: "ใช้ 'Thank you very much.' หรือ 'Thank you so much.' ครับ"
    },
    {
      id: "pl-1-v2",
      tier: 1,
      skill: "vocab",
      q: "ประโยค \"How much is this?\" ใช้ถามเรื่องอะไร?",
      opts: ["ถามทางไปโรงแรม", "ถามราคาสินค้า", "ถามอายุ", "ถามเวลา"],
      ans: 1,
      explainTh: "How much = ราคาเท่าไร ใช้ถามราคาเวลาซื้อของครับ"
    },
    {
      id: "pl-1-g2",
      tier: 1,
      skill: "grammar",
      q: "เลือกคำสรรพนามที่ถูกต้อง: \"My friends and I are ready. ____ are going now.\"",
      opts: ["He", "It", "We", "She"],
      ans: 2,
      explainTh: "มี 'ฉัน' (I) รวมอยู่กับคนอื่น ใช้ 'We' (พวกเรา) ครับ"
    },

    // ==================== TIER 2 (A2 Elementary) ====================
    {
      id: "pl-2-v1",
      tier: 2,
      skill: "vocab",
      q: "ประโยค \"Can I see the menu, please?\" มักพูดที่ไหน?",
      opts: ["สถานีตำรวจ", "ร้านอาหารหรือคาเฟ่", "ห้องผ่าตัด", "ด่านตรวจคนเข้าเมือง"],
      ans: 1,
      explainTh: "menu (เมน-ยู) = รายการอาหาร ใช้ขอเมนูที่ร้านอาหารครับ"
    },
    {
      id: "pl-2-g1",
      tier: 2,
      skill: "grammar",
      q: "ข้อใดเล่าเหตุการณ์ในอดีต (เมื่อวาน) ได้ถูกต้อง?",
      opts: ["I go to the market yesterday.", "I went to the market yesterday.", "I going to the market yesterday.", "I am go yesterday."],
      ans: 1,
      explainTh: "yesterday เป็นอดีต คำกริยา go ต้องเปลี่ยนเป็น went ครับ"
    },
    {
      id: "pl-2-t1",
      tier: 2,
      skill: "tinglish",
      q: "อยากบอกว่า 'ฉันชอบอาหารไทยมากๆ' ฝรั่งพูดว่าอย่างไร?",
      opts: ["I very like Thai food.", "I like very Thai food.", "I really like Thai food.", "I very love Thai food."],
      ans: 2,
      explainTh: "ห้ามวาง very หน้ากริยา like/love ต้องใช้ really like หรือ like ... very much ครับ"
    },
    {
      id: "pl-2-l1",
      tier: 2,
      skill: "listening",
      speakEn: "Could I have an iced coffee, not too sweet?",
      q: "ฟังเสียงแล้วเลือกว่าผู้พูดกำลังสั่งอะไร:",
      qFallback: "ประโยค \"Could I have an iced coffee, not too sweet?\" แปลว่าอะไร?",
      opts: ["ขอกาแฟเย็นหวานน้อย", "ขอชาร้อนเพิ่มน้ำตาล", "ขอน้ำเปล่าไม่ใส่น้ำแข็ง", "ขอเก็บเงินค่ากาแฟ"],
      ans: 0,
      explainTh: "iced coffee = กาแฟเย็น, not too sweet = ไม่หวานเกินไป (หวานน้อย) ครับ"
    },
    {
      id: "pl-2-g2",
      tier: 2,
      skill: "grammar",
      q: "เติมคำให้ถูกหลัก: \"How ____ money do you have in your bag?\"",
      opts: ["many", "much", "few", "a"],
      ans: 1,
      explainTh: "money (เงิน) นับเป็นชิ้นไม่ได้ ต้องใช้ How much ครับ"
    },
    {
      id: "pl-2-v2",
      tier: 2,
      skill: "vocab",
      q: "คำว่า \"Deadline\" ในที่ทำงานหมายถึงอะไร?",
      opts: ["กำหนดส่งงานวันสุดท้าย", "วันหยุดประจำปี", "ห้องประชุมใหญ่", "เงินเดือนประจำ"],
      ans: 0,
      explainTh: "Deadline = กำหนดส่งงานวันสุดท้ายครับ"
    },

    // ==================== TIER 3 (B1 Intermediate) ====================
    {
      id: "pl-3-g1",
      tier: 3,
      skill: "grammar",
      q: "เลือกประโยค Present Perfect ที่ถูกต้องสำหรับประสบการณ์:",
      opts: ["Have you ever been to Chiang Mai?", "Did you ever been to Chiang Mai?", "Are you ever go to Chiang Mai?", "Have you ever went to Chiang Mai?"],
      ans: 0,
      explainTh: "ถามประสบการณ์เคยทำไหม ใช้ Have you ever + กริยาช่อง 3 (been) ครับ"
    },
    {
      id: "pl-3-t1",
      tier: 3,
      skill: "tinglish",
      q: "เพื่อนชวนคุยแต่เมื่อคืนคุณนอนดึก (ตี 2) จึงง่วงมาก ข้อใดใช้คำถูกต้อง?",
      opts: ["Last night I slept very late, so I'm exhausted.", "Last night I stayed up very late, so I'm exhausted.", "Yesterday I boring because no sleep.", "Last night I go bed late very much."],
      ans: 1,
      explainTh: "'sleep late' ฝรั่งแปลว่า 'ตื่นสาย' ส่วน 'นอนดึก' ต้องใช้ 'stay up late' ครับ"
    },
    {
      id: "pl-3-l1",
      tier: 3,
      skill: "listening",
      speakEn: "Let me double check the schedule and get back to you this afternoon.",
      q: "ฟังเสียงประโยคที่ทำงานนี้แล้วจับใจความให้ถูกต้อง:",
      qFallback: "\"Let me double check the schedule and get back to you this afternoon.\" หมายความว่าอะไร?",
      opts: [
        "ขอเช็กตารางให้ชัวร์ก่อน แล้วจะติดต่อกลับช่วงบ่ายนี้",
        "เราต้องยกเลิกการประชุมทั้งหมดในบ่ายวันนี้",
        "กรุณาส่งตารางงานใหม่ให้ฉันภายในเช้านี้",
        "ตารางเวลานี้ผิดพลาดทั้งหมดตั้งแต่เมื่อวาน"
      ],
      ans: 0,
      explainTh: "double check = ตรวจซ้ำให้ชัวร์, get back to you = ติดต่อแจ้งกลับครับ"
    },
    {
      id: "pl-3-t2",
      tier: 3,
      skill: "tinglish",
      q: "ในวันฝนตกที่ต้องอยู่แต่ในห้อง คุณรู้สึกเบื่อ ข้อใดสื่อสารได้ถูกต้อง?",
      opts: ["I am boring today.", "Today makes me very boring person.", "I am bored today.", "I feel boring myself."],
      ans: 2,
      explainTh: "รู้สึกรับอารมณ์เบื่อใช้ -ed (I am bored) ส่วน boring แปลว่าน่าเบื่อครับ"
    },
    {
      id: "pl-3-v1",
      tier: 3,
      skill: "vocab",
      q: "คำว่า \"Colleague\" หมายถึงใคร?",
      opts: ["เพื่อนร่วมงาน", "ลูกค้าประจำ", "ผู้ตรวจสอบบัญชี", "อาจารย์ที่ปรึกษา"],
      ans: 0,
      explainTh: "Colleague (คอล-ลีก) = เพื่อนร่วมงานในองค์กรเดียวกันครับ"
    },
    {
      id: "pl-3-g2",
      tier: 3,
      skill: "grammar",
      q: "เลือกประโยคที่วาง Preposition บอกเวลาและวันได้ถูกต้อง:",
      opts: ["The flight arrives on 8 AM in Monday.", "The flight arrives at 8 AM on Monday.", "The flight arrives in 8 AM at Monday.", "The flight arrives to 8 AM of Monday."],
      ans: 1,
      explainTh: "ใช้ 'at + เวลา' (at 8 AM) และ 'on + วัน' (on Monday) ครับ"
    },

    // ==================== TIER 4 (B2 Upper-Intermediate) ====================
    {
      id: "pl-4-g1",
      tier: 4,
      skill: "grammar",
      q: "ข้อใดใช้ Conditionals (สมมติในอดีตที่ไม่ได้เกิดขึ้นจริง) ได้ถูกต้อง?",
      opts: [
        "If I knew you were coming, I would bake a cake.",
        "If I had known you were coming, I would have baked a cake.",
        "If I have known you came, I will bake a cake.",
        "If I would know you were coming, I had baked a cake."
      ],
      ans: 1,
      explainTh: "Third Conditional (เรื่องสมมติตรงข้ามความจริงในอดีต): If + had + V3, ... would have + V3 ครับ"
    },
    {
      id: "pl-4-v1",
      tier: 4,
      skill: "vocab",
      q: "ในข่าวเศรษฐกิจและการเมือง คำว่า \"Accountability\" หมายถึงอะไร?",
      opts: ["การคำนวณภาษีมูลค่าเพิ่ม", "ความรับผิดชอบที่ตรวจสอบได้อย่างโปร่งใส", "การผูกขาดตลาดการค้า", "อัตราดอกเบี้ยลอยตัว"],
      ans: 1,
      explainTh: "Accountability = ความรับผิดชอบพร้อมให้ตรวจสอบชี้แจงได้ครับ"
    },
    {
      id: "pl-4-l1",
      tier: 4,
      skill: "listening",
      speakEn: "Rather than rushing into an agreement, we should weigh the long-term risks.",
      q: "ฟังเสียงแล้วเลือกสรุปใจความที่ตรงที่สุด:",
      qFallback: "\"Rather than rushing into an agreement, we should weigh the long-term risks.\" แปลว่าอะไร?",
      opts: [
        "แทนที่จะรีบตกลง เราควรชั่งน้ำหนักความเสี่ยงระยะยาวก่อน",
        "เราควรรีบเซ็นสัญญาวันนี้เพื่อหลีกเลี่ยงความเสี่ยงระยะยาว",
        "ข้อตกลงนี้ไม่มีความเสี่ยงระยะยาวใดๆ ที่ต้องกังวล",
        "คู่สัญญาปฏิเสธที่จะเจรจาเรื่องผลประโยชน์ระยะยาว"
      ],
      ans: 0,
      explainTh: "Rather than = แทนที่จะ..., weigh the risks = ชั่งน้ำหนักความเสี่ยงครับ"
    },
    {
      id: "pl-4-t1",
      tier: 4,
      skill: "tinglish",
      q: "ในอีเมลธุรกิจ ต้องการขอให้ลูกค้าตรวจสอบเอกสารแล้วแจ้งผลกลับอย่างสุภาพ ข้อใดเป็นธรรมชาติที่สุด?",
      opts: [
        "Please help to look the file and reply me fast.",
        "Could you kindly look into the file and revert to me ASAP?",
        "Could you please review the attached document and let me know your thoughts?",
        "I want you check this document and feedback me back."
      ],
      ans: 2,
      explainTh: "'review the attached document and let me know your thoughts' เป็นสำนวนธุรกิจสากลที่สุภาพและชัดเจนที่สุดครับ"
    },
    {
      id: "pl-4-g2",
      tier: 4,
      skill: "grammar",
      q: "เลือก Phrasal Verb ที่เหมาะสม: \"The meeting was ____ until next Friday due to a schedule conflict.\"",
      opts: ["put off", "turned down", "broken into", "looked up"],
      ans: 0,
      explainTh: "put off = เลื่อนออกไป (postpone); ส่วน turn down = ปฏิเสธครับ"
    },
    {
      id: "pl-4-v2",
      tier: 4,
      skill: "vocab",
      q: "คำว่า \"Mitigate\" มักใช้ในบริบทใด?",
      opts: ["บรรเทาหรือลดความรุนแรงของปัญหา/ความเสี่ยง", "เร่งขยายสาขาธุรกิจให้เติบโตเร็วขึ้น", "คัดลอกข้อมูลจากระบบเดิม", "ประกาศผลรางวัลประจำปี"],
      ans: 0,
      explainTh: "Mitigate (มิท-ทิ-เกท) = ลดผลกระทบ/บรรเทาความรุนแรงของปัญหาหรือความเสี่ยงครับ"
    }
  ];
})();
