(function () {
  "use strict";

  window.BAKLAE_CONNECTED_SPEECH = [
    {
      id: "cs-reductions",
      title: "รวบคำยอดฮิต (Reductions)",
      desc: "คำที่ฝรั่งแทบไม่เคยพูดเต็มคำในชีวิตจริง",
      items: [
        { full: "going to", fast: "gonna", ph: "กอน-นะ", ex: "I am going to call you tonight.", th: "คืนนี้ฉันจะโทรหาคุณ", tip: "ใช้ได้เฉพาะตอนพูดถึงแผนอนาคต (ไม่ใช้กับ go to school)" },
        { full: "want to", fast: "wanna", ph: "วอน-นะ", ex: "Do you want to grab some coffee?", th: "ไปดื่มกาแฟกันไหม", tip: "ใช้ในบทสนทนาทั่วไป ไม่ใช้ในอีเมลทางการ" },
        { full: "got to", fast: "gotta", ph: "กอต-ทะ", ex: "I have got to leave right now.", th: "ฉันต้องไปแล้วเดี๋ยวนี้", tip: "หมายถึงต้องทำ เหมือน have to" },
        { full: "kind of", fast: "kinda", ph: "ไคน์-ดะ", ex: "It is kind of cold in here.", th: "ในนี้ค่อนข้างหนาวนะ", tip: "ใช้ลดความแรงของคำคุณศัพท์ (ค่อนข้าง...)" },
        { full: "out of", fast: "outta", ph: "เอาท์-ทะ", ex: "We are out of coffee beans.", th: "เมล็ดกาแฟเราหมดแล้ว", tip: "พูดเร็วๆ จาก out of เป็น outta" },
        { full: "let me", fast: "lemme", ph: "เล็ม-มี", ex: "Let me check that for you.", th: "ให้ฉันเช็กให้หน่อยนะ", tip: "ได้ยินบ่อยมากเวลาคนขออาสาช่วย" },
        { full: "give me", fast: "gimme", ph: "กิม-มี", ex: "Give me five minutes please.", th: "ขอเวลาฉัน 5 นาทีนะ", tip: "ใช้กับเพื่อนหรือคนสนิท" },
        { full: "do not know", fast: "dunno", ph: "ดัน-โน", ex: "I do not know what happened.", th: "ฉันไม่รู้ว่าเกิดอะไรขึ้น", tip: "เวลาพูดเร็ว t ใน don't จะหายไปเลย" }
      ]
    },
    {
      id: "cs-questions",
      title: "คำถามเร็วรวบเสียง (Fast Questions)",
      desc: "ฝึกจับประโยคคำถามที่ฝรั่งพูดรวบติดกันเป็นคำเดียว",
      items: [
        { full: "what are you", fast: "whatcha", ph: "วอท-ชะ", ex: "What are you doing this weekend?", th: "สุดสัปดาห์นี้ทำอะไร", tip: "t + are + you รวบเป็นเสียงเดียวว่า whatcha" },
        { full: "did you", fast: "didja", ph: "ดิด-จะ", ex: "Did you get my message?", th: "ได้รับข้อความฉันไหม", tip: "เสียง d + y รวมกันกลายเป็นเสียง จ (j)" },
        { full: "would you", fast: "wouldja", ph: "วูด-จะ", ex: "Would you like some water?", th: "รับน้ำเปล่าไหมครับ", tip: "d ท้าย would + y ต้น you = จ (j)" },
        { full: "could you", fast: "couldja", ph: "คูด-จะ", ex: "Could you repeat that please?", th: "ช่วยพูดซ้ำอีกทีได้ไหมครับ", tip: "ใช้ขอร้องสุภาพได้ทุกที่" },
        { full: "what do you", fast: "whaddaya", ph: "วอด-ดะ-ยะ", ex: "What do you think about it?", th: "คุณคิดยังไงกับเรื่องนี้", tip: "คนอเมริกันพูดคำนี้แทบทุกบทสนทนา" },
        { full: "how is it going", fast: "howzit goin'", ph: "เฮา-ซิท โก-อิน", ex: "Hey, how is it going today?", th: "เฮ้ วันนี้เป็นไงบ้าง", tip: "ประโยคทักทายที่เจอบ่อยกว่า how are you" },
        { full: "do you want to", fast: "d'ya wanna", ph: "ดะ-ยะ วอน-นะ", ex: "Do you want to watch a movie?", th: "อยากดูหนังไหม", tip: "รวบถึง 4 คำเหลือแค่ 3 พยางค์สั้นๆ" },
        { full: "got any", fast: "goddeny", ph: "กอด-เด-นี", ex: "Have you got any questions?", th: "มีคำถามอะไรไหมครับ", tip: "t ระหว่างสระเปลี่ยนเป็นเสียง ด เบาๆ" }
      ]
    },
    {
      id: "cs-linking",
      title: "เชื่อมเสียงพยัญชนะ-สระ (Linking)",
      desc: "เสียงท้ายคำหน้าไหลไปเกาะสระคำหลังจนฟังเหมือนคำใหม่",
      items: [
        { full: "check it out", fast: "check-i-dout", ph: "เช็ก-กิ-เดาท์", ex: "Check it out, this cafe is nice!", th: "ดูนี่สิ คาเฟ่นี้น่ารักมาก!", tip: "k ไหลไป it แล้ว t ไหลไป out" },
        { full: "pick it up", fast: "pick-i-dup", ph: "พิก-กิ-ดัพ", ex: "I will pick it up at five.", th: "ฉันจะไปรับของตอน 5 โมง", tip: "ฟังเป็น 3 พยางค์ติดกัน" },
        { full: "an apple", fast: "a-napple", ph: "อะ-แนป-เพิล", ex: "She ate an apple for lunch.", th: "เธอกินแอปเปิลเป็นมื้อเที่ยง", tip: "n ย้ายไปเกาะกับ apple" },
        { full: "turn it off", fast: "tur-ni-doff", ph: "เทอร์-นิ-ดอฟ", ex: "Please turn it off before leaving.", th: "กรุณาปิดก่อนออกไปนะครับ", tip: "t เปลี่ยนเป็นเสียง ด นุ่มๆ หน้า off" },
        { full: "hold on", fast: "hol-don", ph: "โฮล-ดอน", ex: "Hold on a second please.", th: "รอสักครู่นะครับ", tip: "d ท้าย hold เชื่อมกับ on ทันที" },
        { full: "not at all", fast: "no-ta-tall", ph: "นอ-ทะ-ทอล", ex: "Not at all, happy to help!", th: "ไม่เป็นไรเลย ยินดีช่วยครับ!", tip: "เสียง t ย้ายไปต้นพยางค์ถัดไปหมด" },
        { full: "first of all", fast: "firs-ta-vall", ph: "เฟิร์ส-ทะ-วอล", ex: "First of all, thank you for coming.", th: "อย่างแรกเลย ขอบคุณที่มานะครับ", tip: "นิยมใช้เปิดประโยคพรีเซนต์มาก" },
        { full: "a lot of", fast: "a-lo-da", ph: "อะ-ลอ-ดะ", ex: "We have a lot of work today.", th: "วันนี้เรามีงานเยอะมาก", tip: "f ใน of มักออกเสียงเบามากหรือหายไป" }
      ]
    },
    {
      id: "cs-flap",
      title: "Flap T & เสียงที่ถูกกลืนหาย",
      desc: "ทำไมอเมริกันพูด water เป็น วอเดอร์ และ next day หาย t",
      items: [
        { full: "water", fast: "wader", ph: "วอ-เดอร์", ex: "Can I get a glass of water?", th: "ขอน้ำเปล่าแก้วหนึ่งครับ", tip: "เสียง t ระหว่างสระออกเสียงเหมือน ด เบาๆ" },
        { full: "better", fast: "bedder", ph: "เบด-เดอร์", ex: "This plan sounds much better.", th: "แผนนี้ฟังดูดีกว่าเยอะเลย", tip: "สำเนียงอเมริกันแทบไม่ลงเสียง ท แข็งๆ" },
        { full: "internet", fast: "innernet", ph: "อิน-เนอร์-เนต", ex: "The internet is really slow today.", th: "วันนี้อินเทอร์เน็ตช้ามาก", tip: "หลังตัว n ตัว t มักหายไปในภาษาพูด" },
        { full: "next day", fast: "nex' day", ph: "เนกซ์ เดย์", ex: "It arrived the next day.", th: "ของมาถึงในวันถัดไป", tip: "t ท้ายคำติดพยัญชนะ d มักละไว้ไม่พ่นลม" },
        { full: "most people", fast: "mos' people", ph: "โมส พี-เพิล", ex: "Most people prefer iced coffee.", th: "คนส่วนใหญ่ชอบกาแฟเย็น", tip: "ละ t ท้าย most เพื่อไม่ให้สะดุด" },
        { full: "tell him", fast: "tell'im", ph: "เทล-ลิม", ex: "I will tell him tomorrow morning.", th: "ฉันจะบอกเขาพรุ่งนี้เช้า", tip: "เสียง h ใน him / her มักหายเวลาพูดเร็ว" },
        { full: "ask her", fast: "ask'er", ph: "แอส-เคอร์", ex: "Let us ask her about the budget.", th: "ลองถามเธอเรื่องงบกันเถอะ", tip: "k ท้าย ask ไหลเข้า er เลย" },
        { full: "cup of coffee", fast: "cuppa coffee", ph: "คัพ-พะ คอฟ-ฟี", ex: "I need a cup of coffee now.", th: "ฉันต้องการกาแฟสักแก้วตอนนี้", tip: "ใช้บ่อยมากทั้งอังกฤษและอเมริกัน" }
      ]
    }
  ];
})();
