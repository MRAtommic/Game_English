(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  // Mode 2: Shadowing & A-B Repeat Studio (v122 — 24 Full Packs x 6 Lines = 144 Studio Neural Clips)
  // Strictly separated by course: 12 EN + 12 ZH
  // Audio: assets/shadowing/audio/{id}-s{1..6}.mp3 + WordBoundary timings in data/shadowing-timings.js
  DATA.SHADOWING_PACKS = [
    // ======================== EN 1 (6 lines) ========================
    {
      id: "sh-en-fast",
      lang: "en",
      level: "A2 • เอาตัวรอดจริง",
      accent: "#0F766E",
      titleEn: "When Natives Speak Too Fast",
      titleTh: "ขอให้ฝรั่งพูดช้าลงแบบมืออาชีพ",
      voice: "female",
      subtitle: "6 ประโยคทองเวลาฟังไม่ทัน ใช้จริงได้ทั้งประชุมงานและท่องเที่ยว",
      lines: [
        { text: "Sorry, I didn't quite catch that. Could you say it one more time?", th: "ขอโทษนะครับ เมื่อกี้ผมฟังไม่ทัน ช่วยพูดอีกครั้งได้ไหมครับ?", focus: "เชื่อมเสียง 'didn't quite' และเน้นเสียงคำว่า 'catch'" },
        { text: "Would you mind slowing down just a little bit for me?", th: "รบกวนช่วยพูดช้าลงอีกนิดนึงได้ไหมครับ?", focus: "ฝึกเชื่อมเสียง 'Would you' เป็น 'วูด-จู' และ 'just a little bit'" },
        { text: "So if I understand correctly, we are meeting at three today.", th: "ถ้าผมเข้าใจไม่ผิด วันนี้เรานัดเจอกันตอนบ่ายสามใช่ไหมครับ?", focus: "ใช้ทวนความเข้าใจก่อนจบเรื่อง ป้องกันพลาดนัด 100%" },
        { text: "Got it, that makes total sense now. Thanks for explaining!", th: "เข้าใจแล้วครับ ชัดเจนเลยตอนนี้ ขอบคุณที่อธิบายให้นะครับ!", focus: "เชื่อม 'Got it' (ก๊อท-ดิท) และเน้นเสียง 'total sense'" },
        { text: "Could you spell that name for me so I write it down right?", th: "ช่วยสะกดชื่อนั้นให้หน่อยได้ไหมครับ ผมจะได้จดให้ถูกต้อง?", focus: "เชื่อม 'write it down' เป็น 'ไรท์-ทิท-ดาวน์'" },
        { text: "Bear with me a second — English isn't my first language, so I want to be sure.", th: "รอผมแป๊บนึงนะครับ อังกฤษไม่ใช่ภาษาแม่ของผม เลยอยากเช็กให้ชัวร์", focus: "'Bear with me' = อดใจรอฉันหน่อยนะ สุภาพและโปรสุดๆ" }
      ]
    },

    // ======================== EN 2 (6 lines) ========================
    {
      id: "sh-en-office",
      lang: "en",
      level: "A2–B1 • ออฟฟิศอินเตอร์",
      accent: "#4F46E5",
      titleEn: "Natural Office Small Talk",
      titleTh: "ทักทายคุยเล่นกับเพื่อนร่วมงานฝรั่ง",
      voice: "male",
      subtitle: "6 ประโยคเปิดบทสนทนาตอนเช้า ประชุม และก่อนเลิกงานให้ดูเป็นกันเอง",
      lines: [
        { text: "Morning! How was your weekend? Did you do anything fun?", th: "มอร์นิ่ง! วันหยุดเป็นไงบ้าง? ไปทำอะไรสนุกๆ มาไหม?", focus: "ลากเสียงขึ้นท้ายคำถาม 'anything fun?' ให้ดูเป็นมิตร" },
        { text: "I'm grabbing a quick coffee. Can I bring you anything?", th: "กำลังจะลงไปซื้อกาแฟแป๊บเดียว ฝากซื้ออะไรไหม?", focus: "เชื่อมเสียง 'grabbing a' และ 'bring you'" },
        { text: "Sorry I'm running a few minutes behind. Thanks for waiting!", th: "ขอโทษที่ช้าไปสองสามนาทีนะ ขอบคุณที่รอครับ!", focus: "'running behind' = มาช้ากว่ากำหนด ธรรมชาติกว่า 'I am late'" },
        { text: "Let's call it a day. Have a relaxing evening, everyone!", th: "วันนี้พอแค่นี้ก่อนเนอะ พักผ่อนให้เต็มที่ตอนเย็นนะทุกคน!", focus: "เชื่อม 'call it a' เป็น 'คอล-ลิท-ดะ'" },
        { text: "I'll send over the updated slides right after lunch today.", th: "เดี๋ยวผมส่งสไลด์เวอร์ชันอัปเดตให้ทันทีหลังพักเที่ยงนะครับ", focus: "'send over' = ส่งไปให้, เน้นเสียง 'updated slides'" },
        { text: "Just wanted to check in and see how the project is coming along.", th: "แวะมาถามอัปเดตหน่อยว่าโปรเจกต์คืบหน้าไปถึงไหนแล้วครับ", focus: "'check in' + 'coming along' สำนวนออฟฟิศอเมริกันแท้" }
      ]
    },

    // ======================== EN 3 (6 lines) ========================
    {
      id: "sh-en-dining",
      lang: "en",
      level: "A1–A2 • ร้านอาหาร",
      accent: "#D97706",
      titleEn: "Ordering Food Like a Local",
      titleTh: "สั่งอาหารและเช็คบิลแบบเจ้าของภาษา",
      voice: "female",
      subtitle: "6 ประโยคเด็ดใช้ได้ทุกร้านอาหารต่างประเทศ ฟังแล้วลื่นหูทันที",
      lines: [
        { text: "Hi, could we get a table for two near the window, please?", th: "สวัสดีครับ ขอโต๊ะสำหรับ 2 ที่ใกล้หน้าต่างหน่อยได้ไหมครับ?", focus: "เชื่อม 'could we' และ 'table for two'" },
        { text: "What would you recommend for someone trying this for the first time?", th: "ถ้าเพิ่งมากินที่นี่ครั้งแรก คุณแนะนำเมนูไหนดีครับ?", focus: "เน้นเสียงคำว่า 'recommend' (เรค-เคอ-เมนด์)" },
        { text: "Everything tastes amazing! Could we also get some extra water?", th: "อาหารอร่อยมากทุกอย่างเลยครับ ขอน้ำเปล่าเพิ่มหน่อยได้ไหมครับ?", focus: "ออกเสียงท้าย 'tastes' และเชื่อม 'get some'" },
        { text: "Whenever you're ready, we'd love to take the check, please.", th: "ถ้าสะดวกเมื่อไหร่ รบกวนช่วยเก็บเงินด้วยนะครับ", focus: "'Whenever you're ready' ทำให้การเรียกเช็คบิลสุภาพสุดๆ" },
        { text: "Could I get the sauce on the side? I'm not great with super spicy food.", th: "ขอแยกซอสไว้ข้างๆ ได้ไหมครับ? ผมกินเผ็ดจัดไม่ค่อยเก่ง", focus: "'on the side' = ขอแยกซอส/น้ำจิ้มไว้ต่างหาก" },
        { text: "Could we split the bill on two separate cards, please?", th: "รบกวนแยกบิลจ่ายด้วยบัตรสองใบได้ไหมครับ?", focus: "'split the bill' = หารบิลแยกจ่าย ใช้บ่อยมากเวลาไปกับเพื่อน" }
      ]
    },

    // ======================== EN 4 (6 lines) ========================
    {
      id: "sh-en-travel",
      lang: "en",
      level: "B1 • ท่องเที่ยวฉุกเฉิน",
      accent: "#DC2626",
      titleEn: "Handling Flight Delays Calmly",
      titleTh: "รับมือไฟลต์ดีเลย์ & ขอความช่วยเหลือที่สนามบิน",
      voice: "male",
      subtitle: "6 ประโยคสำคัญเวลาเที่ยวบินล่าช้า ต่อเครื่อง หรือกระเป๋าเดินทางมีปัญหา",
      lines: [
        { text: "Excuse me, it looks like my flight has been delayed. Any updates?", th: "ขอโทษนะครับ ดูเหมือนไฟลต์ของผมจะดีเลย์ พอมีอัปเดตไหมครับ?", focus: "เชื่อม 'looks like' และออกเสียง 'delayed' (ดิ-เลด)" },
        { text: "I have a tight connection in Tokyo. Could you rebook me on an earlier flight?", th: "ผมมีต่อเครื่องกระชั้นชิดที่โตเกียว ช่วยเปลี่ยนเป็นไฟลต์ที่เร็วขึ้นได้ไหมครับ?", focus: "เน้นคำว่า 'tight connection' และ 'rebook'" },
        { text: "Could you point me in the direction of gate twenty-four?", th: "รบกวนช่วยชี้ทางไปเกต 24 ให้หน่อยได้ไหมครับ?", focus: "'point me in the direction of...' สุภาพและเจ้าของภาษาใช้บ่อยมาก" },
        { text: "Thank you so much for sorting that out for me. Really appreciate it!", th: "ขอบคุณมากที่ช่วยจัดการเรื่องนั้นให้ครับ ซาบซึ้งมากจริงๆ!", focus: "'sort out' = จัดการแก้ปัญหาให้เรียบร้อย" },
        { text: "My checked suitcase didn't show up on the carousel. Where do I file a report?", th: "กระเป๋าโหลดของผมไม่ออกมาบนสายพาน ต้องไปแจ้งเรื่องที่ไหนครับ?", focus: "'carousel' (แคร์-ระ-เซล) = สายพานรับกระเป๋า" },
        { text: "Is there an airport lounge or a quiet spot with power outlets nearby?", th: "แถวนี้มีเลานจ์สนามบินหรือมุมเงียบๆ ที่มีปลั๊กไฟไหมครับ?", focus: "'power outlets' = ปลั๊กเสียบชาร์จไฟ" }
      ]
    },

    // ======================== EN 5 (NEW — 6 lines) ========================
    {
      id: "sh-en-opinions",
      lang: "en",
      level: "B1 • ประชุม & ออกความเห็น",
      accent: "#0284C7",
      titleEn: "Sharing Opinions & Polite Disagreement",
      titleTh: "ออกความเห็นและแย้งอย่างสุภาพในที่ประชุม",
      voice: "female",
      subtitle: "6 ประโยคระดับโปรสำหรับแสดงความคิดเห็นและปฏิเสธแบบไม่เสียน้ำใจ",
      lines: [
        { text: "That's a really solid point, and I'd love to build on that idea.", th: "เป็นประเด็นที่เฉียบมากครับ และผมอยากต่อยอดไอเดียนั้นอีกนิด", focus: "'solid point' + 'build on' ภาษาประชุมระดับอินเตอร์" },
        { text: "I see where you're coming from, though I look at it a bit differently.", th: "ผมเข้าใจมุมมองของคุณนะ แต่ผมมองต่างออกไปอีกนิดนึง", focus: "วิธีแย้งแบบมืออาชีพที่ไม่ทำให้คนฟังเสียหน้า" },
        { text: "Honestly, I'd love to help, but my plate is completely full this week.", th: "พูดตรงๆ เลยผมอยากช่วยมาก แต่สัปดาห์นี้งานผมล้นมือจริงๆ ครับ", focus: "'my plate is full' = งานล้นมือแล้ว ปฏิเสธได้นุ่มนวลสุดๆ" },
        { text: "What if we test this on a smaller scale before rolling it out?", th: "จะดีไหมถ้าเราลองเทสต์สเกลเล็กๆ ก่อนปล่อยจริงทั้งหมด?", focus: "'roll it out' = ปล่อยใช้งานจริง" },
        { text: "Let's sleep on it tonight and make a final call tomorrow morning.", th: "เก็บไปนอนคิดคืนนี้ก่อน แล้วค่อยตัดสินใจขั้นสุดท้ายพรุ่งนี้เช้ากัน", focus: "'sleep on it' = เก็บไปคิดข้ามคืน, 'make a final call' = ฟันธง" },
        { text: "Thanks for bringing that up — it's definitely worth keeping in mind.", th: "ขอบคุณที่หยิบประเด็นนี้ขึ้นมาพูดครับ คุ้มค่าที่จะจำไว้พิจารณาเลย", focus: "'bring that up' + 'keep in mind'" }
      ]
    },

    // ======================== EN 6 (NEW — 6 lines) ========================
    {
      id: "sh-en-friends",
      lang: "en",
      level: "A2–B1 • มิตรภาพ & เข้าสังคม",
      accent: "#9333EA",
      titleEn: "Making Friends & Hanging Out",
      titleTh: "ชวนเพื่อนต่างชาติคุยและนัดเที่ยวแบบเป็นธรรมชาติ",
      voice: "male",
      subtitle: "6 ประโยคผูกมิตรกับเพื่อนใหม่ต่างชาติ คุยไหลลื่นไม่เดดแอร์",
      lines: [
        { text: "Hey! How long have you been living in this city? Do you love it here?", th: "เฮ้! คุณมาอยู่ที่เมืองนี้นานแค่ไหนแล้ว? ชอบที่นี่ไหม?", focus: "เชื่อม 'How long have you' และยกเสียงขึ้นท้ายคำถาม" },
        { text: "No way! I'm huge into street photography too — small world!", th: "จริงดิ! ฉันก็อินกับการถ่ายภาพสตรีทเหมือนกัน โลกกลมชะมัด!", focus: "'No way!' (จริงเหรอ!) + 'small world!' (โลกกลมมาก)" },
        { text: "Are you free sometime this weekend to grab dinner and catch up?", th: "สุดสัปดาห์นี้ว่างแวะไปกินข้าวอัปเดตชีวิตกันไหม?", focus: "'catch up' = เจอกันคุยอัปเดตเรื่องราวชีวิต" },
        { text: "Count me in! Just text me the address and I'll meet you there.", th: "นับฉันไปด้วยเลย! ส่งที่อยู่มาในแชตแล้วเดี๋ยวไปเจอกันที่นั่น", focus: "'Count me in!' = ไปด้วยคน! สั้นและกระตือรือร้นมาก" },
        { text: "Sorry I have to head out early — it was awesome hanging out with you!", th: "ขอโทษนะต้องขอตัวกลับก่อน สนุกมากเลยที่ได้มาเจอกันวันนี้!", focus: "'head out' = ออกเดินทางกลับ, 'hanging out' = ใช้เวลาด้วยกัน" },
        { text: "Let's definitely stay in touch! Here, let me add you on Instagram.", th: "ติดต่อกันไว้เรื่อยๆ นะ! มาเดี๋ยวฉันแอดไอจีไว้เลย", focus: "'stay in touch' = ติดต่อกันเรื่อยๆ นะ" }
      ]
    },

    // ======================== EN 7 (6 lines) ========================
    {
      id: "sh-en-hotel",
      lang: "en",
      level: "A2 • โรงแรม & ที่พัก",
      accent: "#0284C7",
      titleEn: "Smooth Hotel Check-in & Requests",
      titleTh: "เช็กอินโรงแรม & ขอความช่วยเหลือแบบมือโปร",
      voice: "female",
      subtitle: "6 ประโยคที่ใช้จริงทุกทริป ตั้งแต่ฝากกระเป๋า ขอห้องเงียบ จนถึงเช็กเอาต์เลท",
      lines: [
        { text: "Hi, I have a reservation under Alex Lee for three nights.", th: "สวัสดีครับ ผมจองห้องพักไว้ในชื่ออเล็กซ์ ลี 3 คืนครับ", focus: "เชื่อม 'under Alex' และออกเสียง 'reservation' (เรซ-เซอ-เว-ชัน)" },
        { text: "Would it be possible to get a quiet room on a higher floor?", th: "พอจะเป็นไปได้ไหมครับที่จะขอห้องเงียบๆ ชั้นสูงหน่อย?", focus: "'Would it be possible to...' ประโยคขอร้องที่สุภาพที่สุด!" },
        { text: "We arrived a bit early — could we leave our luggage here until check-in?", th: "เรามาถึงเร็วไปหน่อย ขอฝากกระเป๋าไว้ก่อนถึงเวลาเช็กอินได้ไหมครับ?", focus: "เชื่อม 'leave our' และเน้นเสียง 'luggage'" },
        { text: "Excuse me, the air conditioner in Room 804 isn't cooling properly.", th: "ขอโทษนะครับ แอร์ในห้อง 804 มันไม่ค่อยเย็นเลยครับ", focus: "'cooling properly' = เย็นปกติ บอกปัญหาได้นุ่มนวลและชัดเจน" },
        { text: "What time is breakfast served, and is it included in our booking?", th: "อาหารเช้าเปิดกี่โมงครับ แล้วรวมอยู่ในราคาที่จองแล้วหรือเปล่า?", focus: "เชื่อม 'is it included' ให้ลื่นเป็นจังหวะเดียว" },
        { text: "Could we possibly request a late check-out at one P.M. tomorrow?", th: "พอจะขอเช็กเอาต์เลทเป็นบ่ายโมงพรุ่งนี้ได้ไหมครับ?", focus: "'late check-out' = เช็กเอาต์ช้ากว่ากำหนด" }
      ]
    },

    // ======================== EN 8 (6 lines) ========================
    {
      id: "sh-en-interview",
      lang: "en",
      level: "B1–B2 • สัมภาษณ์งาน",
      accent: "#7C3AED",
      titleEn: "Job Interview Power Answers",
      titleTh: "ประโยคทองตอบสัมภาษณ์งานภาษาอังกฤษ",
      voice: "male",
      subtitle: "6 ประโยคเปิดเกม ปิดจุดแข็ง และถามกลับกรรมการให้ดูมั่นใจน่าจ้าง",
      lines: [
        { text: "Thank you so much for inviting me today — I'm really excited to be here.", th: "ขอบคุณมากที่เชิญผมมาสัมภาษณ์วันนี้ครับ ผมตื่นเต้นมากที่ได้มาที่นี่", focus: "เปิดด้วยน้ำเสียงสดใส เน้นคำว่า 'really excited'" },
        { text: "In my previous role, I led a small team and boosted sales by thirty percent.", th: "ในงานก่อนหน้า ผมดูแลทีมเล็กๆ และช่วยเพิ่มยอดขายได้ถึง 30%", focus: "ใช้ตัวเลขจริง + กริยา 'led' และ 'boosted' ให้ฟังดูมีพลัง" },
        { text: "One of my biggest strengths is staying calm and solving problems under pressure.", th: "จุดแข็งสำคัญอย่างหนึ่งของผมคือใจเย็นและแก้ปัญหาภายใต้ความกดดันได้ดี", focus: "'under pressure' = ภายใต้ความกดดัน เน้นจังหวะหยุดหลัง 'strengths'" },
        { text: "I love learning new tools quickly and collaborating with people from different backgrounds.", th: "ผมชอบเรียนรู้เครื่องมือใหม่ๆ อย่างรวดเร็วและทำงานร่วมกับคนหลากหลายสายงาน", focus: "ออกเสียง 'collaborating' (เคอ-แลบ-เบอ-เร-ทิง) ให้ชัด" },
        { text: "What does success look like in the first ninety days for this position?", th: "สำหรับตำแหน่งนี้ ความสำเร็จในช่วง 90 วันแรกหน้าตาเป็นแบบไหนครับ?", focus: "คำถามย้อนกลับระดับผู้บริหารที่กรรมการประทับใจ 100%" },
        { text: "Thanks again for your time — I look forward to hearing about the next steps.", th: "ขอบคุณอีกครั้งสำหรับเวลาครับ ผมรอฟังข่าวขั้นตอนถัดไปนะครับ", focus: "'look forward to + V-ing (hearing)' ห้ามลืมเติม -ing!" }
      ]
    },

    // ======================== EN 9 (6 lines) ========================
    {
      id: "sh-en-shopping",
      lang: "en",
      level: "A1–A2 • ชอปปิง & ลองชุด",
      accent: "#E11D48",
      titleEn: "Shopping, Sizing & Tax Refund",
      titleTh: "ชอปปิง ลองชุด ถามไซส์ และขอ Tax Refund",
      voice: "female",
      subtitle: "6 ประโยคชอปปิงเมืองนอกแบบชิลๆ ตั้งแต่ขอดูเฉยๆ จนถึงขอคืนภาษี",
      lines: [
        { text: "I'm just browsing for now, thanks — I'll let you know if I need help.", th: "ขอดูไปเรื่อยๆ ก่อนนะครับ ขอบคุณ เดี๋ยวถ้าต้องการอะไรจะเรียกครับ", focus: "'just browsing' ธรรมชาติกว่า 'just looking' มากครับ!" },
        { text: "Do you happen to have this jacket in a medium or a darker color?", th: "พอจะมีแจ็กเก็ตตัวนี้ไซส์ M หรือสีเข้มกว่านี้ไหมครับ?", focus: "'Do you happen to have...' = พอจะมี...ไหมครับ สุภาพสุดๆ" },
        { text: "Where are the fitting rooms? I'd love to try these two on.", th: "ห้องลองชุดอยู่ตรงไหนครับ? ขอลองสวมสองตัวนี้หน่อย", focus: "'fitting rooms' = ห้องลองเสื้อ, 'try ... on' = ลองสวม" },
        { text: "It's a bit snug around the shoulders — could I go one size up?", th: "ช่วงไหล่คับไปนิดนึง ขอขยับขึ้นอีกหนึ่งไซส์ได้ไหมครับ?", focus: "'snug' = คับ/ฟิตไปนิด, 'one size up' = ใหญ่ขึ้น 1 ไซส์" },
        { text: "Does this store offer tax-free shopping for international visitors?", th: "ร้านนี้มีบริการคืนภาษี Tax Free สำหรับนักท่องเที่ยวต่างชาติไหมครับ?", focus: "เน้นคำว่า 'tax-free shopping' และ 'international visitors'" },
        { text: "Could I get a gift receipt just in case I need to exchange it later?", th: "ขอใบเสร็จแบบของขวัญเผื่อต้องนำมาเปลี่ยนทีหลังได้ไหมครับ?", focus: "'gift receipt' = ใบเสร็จไม่โชว์ราคาสำหรับเปลี่ยนสินค้า" }
      ]
    },

    // ======================== EN 10 (6 lines) ========================
    {
      id: "sh-en-presentation",
      lang: "en",
      level: "B1–B2 • พรีเซนต์งาน",
      accent: "#0D9488",
      titleEn: "Confident English Presentations",
      titleTh: "พรีเซนต์งาน & นำเสนอไอเดียอย่างมั่นใจ",
      voice: "male",
      subtitle: "6 ประโยคเปลี่ยนสไลด์ ยกตัวอย่าง และเปิดช่วงถาม-ตอบ (Q&A) แบบมืออาชีพ",
      lines: [
        { text: "Thanks everyone for joining — today I'll walk you through our Q3 results.", th: "ขอบคุณทุกคนที่เข้าร่วมครับ วันนี้ผมจะพาไปดูผลลัพธ์ไตรมาส 3 ของเรากัน", focus: "'walk you through' = พาไล่ดูทีละขั้น ภาษาพรีเซนต์ระดับอินเตอร์" },
        { text: "As you can see on this chart, customer retention jumped by twenty-five percent.", th: "อย่างที่เห็นในกราฟนี้ อัตราการรักษาลูกค้าพุ่งขึ้นถึง 25%", focus: "เว้นจังหวะหลัง 'chart,' แล้วเน้นคำว่า 'jumped'" },
        { text: "Let's move on to the next slide to look at our key takeaways.", th: "ไปต่อกันที่สไลด์ถัดไปเพื่อดูประเด็นสำคัญที่ได้กันครับ", focus: "'key takeaways' = ประเด็นสำคัญที่ต้องจำกลับไป" },
        { text: "To put it simply, this change will save the team five hours every week.", th: "พูดง่ายๆ คือการปรับเปลี่ยนนี้จะช่วยประหยัดเวลาทีมได้ 5 ชั่วโมงต่อสัปดาห์", focus: "'To put it simply' = พูดให้เข้าใจง่ายๆ ก็คือ..." },
        { text: "That wraps up my presentation — I'd be happy to take any questions now.", th: "ทั้งหมดนี้เป็นการนำเสนอของผมครับ ยินดีรับคำถามจากทุกคนตอนนี้เลยครับ", focus: "'wraps up' = ปิดท้ายจบการนำเสนอ" },
        { text: "That's a fantastic question! Let me break it down into two quick points.", th: "เป็นคำถามที่ยอดเยี่ยมมากครับ! ขอผมแบ่งตอบเป็น 2 ประเด็นสั้นๆ นะครับ", focus: "ซื้อเวลาคิดคำตอบอย่างสง่างามด้วย 'That's a fantastic question!'" }
      ]
    },

    // ======================== EN 11 (6 lines) ========================
    {
      id: "sh-en-phone",
      lang: "en",
      level: "A2–B1 • โทรศัพท์ & เดลิเวอรี",
      accent: "#D97706",
      titleEn: "Phone Calls & Delivery Drops",
      titleTh: "รับสายโทรศัพท์ นัดหมาย และรับพัสดุ",
      voice: "female",
      subtitle: "6 ประโยคคุยโทรศัพท์เมื่อสัญญาณไม่ชัด ติดประชุม หรือสั่งฝากพัสดุ",
      lines: [
        { text: "Hi, you're breaking up a little bit — could you repeat that last part?", th: "ฮัลโหล เสียงขาดๆ หายๆ นิดนึง ช่วยพูดท่อนสุดท้ายอีกรอบได้ไหมครับ?", focus: "'breaking up' = เสียงสายโทรศัพท์ขาดๆ หายๆ" },
        { text: "Sorry, I'm tied up in a meeting right now — can I call you back in ten?", th: "ขอโทษนะ ตอนนี้ติดประชุมอยู่ เดี๋ยวโทรกลับในอีก 10 นาทีได้ไหม?", focus: "'tied up' = ติดพัน/ไม่ว่าง, 'in ten' = ในอีกสิบนาที" },
        { text: "I'm not home at the moment — please leave the parcel at the front desk.", th: "ตอนนี้ผมไม่อยู่บ้านครับ รบกวนฝากพัสดุไว้ที่เคาน์เตอร์ด้านล่างนะครับ", focus: "'parcel / package' = พัสดุ, 'front desk' = เคาน์เตอร์นิติฯ" },
        { text: "Could you text me the confirmation code once you've dropped it off?", th: "วางของเสร็จแล้วช่วยส่งข้อความยืนยันมาให้หน่อยได้ไหมครับ?", focus: "'dropped it off' = เอาของมาวางส่งเรียบร้อย" },
        { text: "I'm calling to follow up on the order I placed last Wednesday.", th: "ผมโทรมาติดตามสถานะออเดอร์ที่สั่งไปเมื่อวันพุธที่แล้วครับ", focus: "'follow up on' = โทรติดตามเรื่อง, 'placed an order' = สั่งซื้อ" },
        { text: "Thanks for getting back to me so fast — really appreciate your help!", th: "ขอบคุณที่ติดต่อกลับไวมากเลยครับ ขอบคุณที่ช่วยนะครับ!", focus: "'getting back to me' = ติดต่อกลับมาหาฉัน" }
      ]
    },

    // ======================== EN 12 (6 lines) ========================
    {
      id: "sh-en-health",
      lang: "en",
      level: "A2 • สุขภาพ & ฉุกเฉิน",
      accent: "#059669",
      titleEn: "Pharmacy & Feeling Under the Weather",
      titleTh: "บอกอาการป่วย ซื้อยา และขอความช่วยเหลือ",
      voice: "male",
      subtitle: "6 ประโยคช่วยชีวิตเมื่อไม่สบายระหว่างอยู่ต่างประเทศ พูดชัดเป๊ะได้ยาตรงอาการ",
      lines: [
        { text: "I've been feeling a bit under the weather since yesterday evening.", th: "ผมรู้สึกไม่ค่อยสบายตัวนิดหน่อยตั้งแต่เย็นเมื่อวานครับ", focus: "'under the weather' = รู้สึกครั่นเนื้อครั่นตัว/ไม่สบาย สำนวนฝรั่งแท้!" },
        { text: "I have a sore throat and a runny nose, so I need something non-drowsy.", th: "ผมเจ็บคอแล้วก็น้ำมูกไหล เลยอยากได้ยาแบบไม่ง่วงครับ", focus: "เน้นคำว่า 'non-drowsy' (นอน-เดรา-ซี่ = แบบไม่ง่วง)" },
        { text: "Should I take these tablets before or after meals, and how many times a day?", th: "ยาเม็ดพวกนี้ควรกินก่อนหรือหลังอาหาร และวันละกี่ครั้งครับ?", focus: "เชื่อมจังหวะ 'before or after' และ 'times a day'" },
        { text: "I'm allergic to shellfish, so please make sure there's none in the dish.", th: "ผมแพ้อาหารทะเลที่มีเปลือก รบกวนเช็กให้ชัวร์ว่าไม่มีในจานนี้นะครับ", focus: "'allergic to' (อะ-เลอ-จิค ทู) = แพ้..." },
        { text: "Could you point me to the nearest pharmacy or walk-in clinic?", th: "ช่วยบอกทางไปร้านขายยาหรือคลินิกที่ใกล้ที่สุดหน่อยได้ไหมครับ?", focus: "'walk-in clinic' = คลินิกที่เดินเข้าไปตรวจได้เลยไม่ต้องนัด" },
        { text: "Thanks so much for your help — I'll get plenty of rest tonight.", th: "ขอบคุณมากที่ช่วยครับ คืนนี้ผมจะพักผ่อนให้เต็มที่เลย", focus: "'plenty of rest' = พักผ่อนให้มากๆ" }
      ]
    },

    // ======================== ZH 1 (6 lines) ========================
    {
      id: "sh-zh-daily",
      lang: "zh",
      level: "HSK 1–2 • ชีวิตประจำวัน",
      accent: "#0F766E",
      titleEn: "地道日常口语 (Dìdào rìcháng kǒuyǔ)",
      titleTh: "ประโยคทักทายสไตล์คนจีนแท้",
      voice: "female",
      subtitle: "6 ประโยคที่คนจีนพูดจริงทุกวัน ฝึกออกเสียงวรรณยุกต์ให้เป๊ะ",
      lines: [
        { text: "好久不见！最近忙什么呢，过得怎么样？", pinyin: "Hǎojiǔ bújiàn! Zuìjìn máng shénme ne, guò de zěnmeyàng?", th: "ไม่ได้เจอกันนานเลย! ช่วงนี้ยุ่งอะไรอยู่ เป็นยังไงบ้าง?", focus: "เน้นจังหวะวรรณยุกต์ 'hǎojiǔ bújiàn' (เห่าจิ่ว ปู๋เจี้ยน)" },
        { text: "不好意思，刚才没听清楚，能再说一遍吗？", pinyin: "Bùhǎoyìsi, gāngcái méi tīng qīngchu, néng zài shuō yíbiàn ma?", th: "ขอโทษนะครับ เมื่อกี้ฟังไม่ชัด ช่วยพูดอีกรอบได้ไหมครับ?", focus: "พูด '不好意思' (ปู้เห่าอี้สึ) ให้ลื่นไหลเป็นธรรมชาติ" },
        { text: "没关系，小意思，不用这么客气！", pinyin: "Méi guānxi, xiǎoyìsi, búyòng zhème kèqi!", th: "ไม่เป็นไรเลย เรื่องเล็กน้อย ไม่ต้องเกรงใจขนาดนี้!", focus: "小意思 (เสี่ยวอี้สึ) = เรื่องเล็กน้อย คนจีนพูดบ่อยมาก" },
        { text: "太感谢你了，改天我请你喝咖啡！", pinyin: "Tài gǎnxiè nǐ le, gǎitiān wǒ qǐng nǐ hē kāfēi!", th: "ขอบคุณนายมากเลย วันหลังฉันเลี้ยงกาแฟนะ!", focus: "改天 (ไก่เทียน = วันหลัง) ใช้จบการสนทนาแบบเป็นกันเองสุดๆ" },
        { text: "今天的天气真舒服，非常适合出去散步！", pinyin: "Jīntiān de tiānqì zhēn shūfu, fēicháng shìhé chūqù sànbù!", th: "อากาศวันนี้สบายจังเลย เหมาะกับการออกไปเดินเล่นมาก!", focus: "เน้นเสียง '舒服 (shūfu)' และ '散步 (sànbù)'" },
        { text: "不早了，我先回去了，有空再联系啊！", pinyin: "Bù zǎo le, wǒ xiān huíqù le, yǒukòng zài liánxì a!", th: "ดึกแล้ว ฉันขอตัวกลับก่อนนะ ว่างๆ ค่อยติดต่อกัน!", focus: "'不早了' (ไม่เช้าแล้ว = ดึกแล้ว) วิธีขอตัวกลับที่ธรรมชาติมาก" }
      ]
    },

    // ======================== ZH 2 (6 lines) ========================
    {
      id: "sh-zh-food",
      lang: "zh",
      level: "HSK 2 • ร้านอาหารจีน",
      accent: "#D97706",
      titleEn: "餐厅点菜实战 (Cāntīng diǎncài)",
      titleTh: "สั่งอาหารที่ร้านอาหารจีนแบบคล่องปรื๋อ",
      voice: "male",
      subtitle: "6 ประโยคสำคัญตั้งแต่เลือกเมนู ขอไม่เผ็ด ไปจนถึงเรียกเก็บเงิน",
      lines: [
        { text: "服务员，请问你们这里有什么招牌菜推荐吗？", pinyin: "Fúwùyuán, qǐngwèn nǐmen zhèlǐ yǒu shénme zhāopáicài tuījiàn ma?", th: "พนักงานครับ ที่นี่มีเมนูซิกเนเจอร์อะไรแนะนำบ้างไหมครับ?", focus: "招牌菜 (เจาไผไช่ = เมนูเด็ดประจำร้าน) พูดแล้วดูโปรทันที!" },
        { text: "麻烦这道菜不要放香菜，微微辣就可以了。", pinyin: "Máfan zhè dào cài búyào fàng xiāngcài, wēiwēi là jiù kěyǐ le.", th: "รบกวนจานนี้ไม่ใส่ผักชี เผ็ดนิดเดียวพอนะครับ", focus: "อย่าลืมคำว่า 不要放... (ไม่ใส่...) กับ 微微辣 (เผ็ดน้อยมาก)" },
        { text: "这道菜味道太香了，真是色香味俱全！", pinyin: "Zhè dào cài wèidào tài xiāng le, zhēnshì sèxiāngwèi jùquán!", th: "จานนี้หอมอร่อยมากเลย สีสันกลิ่นรสครบเครื่องจริงๆ!", focus: "太香了 (ไท่เซียงเลอ = หอมน่ากินมาก) คำชมอาหารอันดับ 1 ของคนจีน" },
        { text: "服务员，麻烦买单，剩下这些帮我打包一下。", pinyin: "Fúwùyuán, máfan mǎidān, shèngxià zhèxiē bāng wǒ dǎbāo yíxià.", th: "พนักงานครับ รบกวนเก็บเงิน และช่วยห่อที่เหลือกลับบ้านหน่อยครับ", focus: "买单 (ใหม่ตัน = เช็คบิล) + 打包 (ต่าเปา = ห่อกลับบ้าน)" },
        { text: "请问我们点的宫保鸡丁大概还要等多久？", pinyin: "Qǐngwèn wǒmen diǎn de gōngbǎo jīdīng dàgài hái yào děng duōjiǔ?", th: "ขอถามหน่อยครับ ไก่ผัดเม็ดมะม่วงที่เราสั่งต้องรออีกนานไหมครับ?", focus: "大概还要等多久 (ต้องรออีกประมาณนานแค่ไหน)" },
        { text: "麻烦再帮我们加一点儿热水和两双筷子，谢谢！", pinyin: "Máfan zài bāng wǒmen jiā yìdiǎnr rèshuǐ hé liǎng shuāng kuàizi, xièxie!", th: "รบกวนช่วยเติมน้ำร้อนกับขอตะเกียบเพิ่มสองคู่ครับ ขอบคุณ!", focus: "两双筷子 (เหลี่ยง ซวง ไคว่จึ = ตะเกียบสองคู่)" }
      ]
    },

    // ======================== ZH 3 (6 lines) ========================
    {
      id: "sh-zh-work",
      lang: "zh",
      level: "HSK 3 • ออฟฟิศและธุรกิจ",
      accent: "#4F46E5",
      titleEn: "职场礼貌表达 (Zhíchǎng lǐmào)",
      titleTh: "พูดภาษาจีนสุภาพในที่ทำงาน",
      voice: "female",
      subtitle: "6 ประโยคมืออาชีพสำหรับประสานงาน ประชุม และส่งงานกับเพื่อนร่วมงานจีน",
      lines: [
        { text: "收到！这个方案我下午三点前发给您确认。", pinyin: "Shōudào! Zhège fāng'àn wǒ xiàwǔ sāndiǎn qián fā gěi nín quèrèn.", th: "รับทราบครับ! แผนงานนี้ผมจะส่งให้คุณยืนยันก่อนบ่ายสามนะครับ", focus: "ขึ้นต้นด้วย '收到!' (โซวเต้า = รับทราบ!) คือมาตรฐานออฟฟิศจีน" },
        { text: "不好意思打扰您一下，这件事方便现在聊两分钟吗？", pinyin: "Bùhǎoyìsi dǎrǎo nín yíxià, zhè jiàn shì fāngbiàn xiànzài liáo liǎng fēnzhōng ma?", th: "ขอโทษที่รบกวนสักครู่นะครับ เรื่องนี้สะดวกคุยสองนาทีตอนนี้ไหมครับ?", focus: "方便...吗 (สะดวก...ไหม) ทำให้คำขอสุภาพนุ่มนวลมาก" },
        { text: "大家这段时间都辛苦了，这个项目完成得非常出色！", pinyin: "Dàjiā zhè duàn shíjiān dōu xīnkǔ le, zhège xiàngmù wánchéng de fēicháng chūsè!", th: "ช่วงนี้ทุกคนเหนื่อยกันมาก โปรเจกต์นี้ทำออกมาได้ยอดเยี่ยมมากครับ!", focus: "出色 (ชูเซ่อ = โดดเด่น/ยอดเยี่ยม) คำชมระดับมืออาชีพ" },
        { text: "如果有任何问题，随时在微信上联系我就行。", pinyin: "Rúguǒ yǒu rènhé wèntí, suíshí zài Wēixìn shàng liánxì wǒ jiù xíng.", th: "ถ้ามีปัญหาอะไร ติดต่อผมทาง WeChat ได้ตลอดเวลาเลยนะครับ", focus: "随时 (สุยสือ = ตลอดเวลา) + 联系 (เหลียนซี่ = ติดต่อ)" },
        { text: "关于这个细节，我有一点小建议想和大家讨论一下。", pinyin: "Guānyú zhège xìjié, wǒ yǒu yìdiǎn xiǎo jiànyì xiǎng hé dàjiā tǎolùn yíxià.", th: "เกี่ยวกับรายละเอียดจุดนี้ ผมมีข้อเสนอแนะเล็กน้อยอยากคุยกับทุกคนครับ", focus: "小建议 (ข้อเสนอแนะเล็กน้อย) พูดแล้วดูถ่อมตัวและมืออาชีพ" },
        { text: "感谢各位的配合，今天的会议就先到这里吧！", pinyin: "Gǎnxiè gèwèi de pèihé, jīntiān de huìyì jiù xiān dào zhèlǐ ba!", th: "ขอบคุณความร่วมมือของทุกท่าน การประชุมวันนี้ขอจบเพียงเท่านี้ครับ!", focus: "配合 (เพ่ยเหอ = ความร่วมมือ) ปิดประชุมอย่างสง่างาม" }
      ]
    },

    // ======================== ZH 4 (6 lines) ========================
    {
      id: "sh-zh-travel",
      lang: "zh",
      level: "HSK 2–3 • เที่ยวจีนด้วยตัวเอง",
      accent: "#2563EB",
      titleEn: "中国自由行必备 (Zìyóuxíng bìbèi)",
      titleTh: "ประโยคเอาตัวรอดตอนเที่ยวจีนด้วยตัวเอง",
      voice: "male",
      subtitle: "6 ประโยคใช้จริงตั้งแต่ขึ้นรถไฟความเร็วสูง เรียกรถ จนถึงเช่าพาวเวอร์แบงก์",
      lines: [
        { text: "请问去上海的高铁在哪个检票口候车？", pinyin: "Qǐngwèn qù Shànghǎi de gāotiě zài nǎge jiǎnpiàokǒu hòuchē?", th: "ขอถามหน่อยครับ รถไฟความเร็วสูงไปเซี่ยงไฮ้ต้องรอที่ช่องตรวจตั๋วไหนครับ?", focus: "高铁 (เกาเถี่ย = รถไฟความเร็วสูง) + 检票口 (ช่องตรวจตั๋ว)" },
        { text: "师傅您好，麻烦送我去机场一号航站楼。", pinyin: "Shīfu nín hǎo, máfan sòng wǒ qù jīchǎng yīhào hángzhànlóu.", th: "สวัสดีครับคุณพี่คนขับ รบกวนไปส่งที่สนามบินเทอร์มินอล 1 นะครับ", focus: "เรียกคนขับแท็กซี่ว่า 师傅 (ซือฝุ) สุภาพและถูกใจคนขับจีนมาก!" },
        { text: "你好，可以麻烦帮我们拍一张合影吗？谢谢！", pinyin: "Nǐ hǎo, kěyǐ máfan bāng wǒmen pāi yì zhāng héyǐng ma? Xièxie!", th: "สวัสดีครับ รบกวนช่วยถ่ายรูปหมู่ให้พวกเราสักใบได้ไหมครับ? ขอบคุณครับ!", focus: "拍合影 (ไพ เหออิ๋ง = ถ่ายรูปรวมกัน)" },
        { text: "我的手机快没电了，请问附近可以借充电宝吗？", pinyin: "Wǒ de shǒujī kuài méidiàn le, qǐngwèn fùjìn kěyǐ jiè chōngdiànbǎo ma?", th: "มือถือผมใกล้แบตหมดแล้ว แถวนี้เช่าพาวเวอร์แบงก์ได้ที่ไหนไหมครับ?", focus: "充电宝 (ชงเตี้ยนเป่า = พาวเวอร์แบงก์) ศัพท์เอาตัวรอดสุดจำเป็นในจีน!" },
        { text: "请问这个景点的门票可以在手机上预约吗？", pinyin: "Qǐngwèn zhège jǐngdiǎn de ménpiào kěyǐ zài shǒujī shàng yùyuē ma?", th: "ขอถามหน่อยครับ ตั๋วเข้าสถานที่ท่องเที่ยวนี้จองผ่านมือถือได้ไหมครับ?", focus: "景点 (สถานที่เที่ยว) + 预约 (จองล่วงหน้า)" },
        { text: "麻烦请问一下，附近哪儿有可以换现金的银行？", pinyin: "Máfan qǐngwèn yíxià, fùjìn nǎr yǒu kěyǐ huàn xiànjīn de yínháng?", th: "ขอรบกวนถามหน่อย แถวนี้มีธนาคารที่แลกเงินสดได้ตรงไหนไหมครับ?", focus: "换现金 (ห้วน เสี้ยนจิน = แลกเงินสด)" }
      ]
    },

    // ======================== ZH 5 (NEW — 6 lines) ========================
    {
      id: "sh-zh-wechat",
      lang: "zh",
      level: "HSK 2–3 • แชต WeChat",
      accent: "#059669",
      titleEn: "微信聊天高频句 (Wēixìn liáotiān)",
      titleTh: "ประโยคฮิตแชต WeChat กับเพื่อนจีน",
      voice: "female",
      subtitle: "6 ประโยคส่งเสียงและแชตกับเพื่อนจีนให้ดูสนิทและทันสมัย",
      lines: [
        { text: "在吗？刚才在开会，没来得及回你消息！", pinyin: "Zài ma? Gāngcái zài kāihuì, méi láidejí huí nǐ xiāoxi!", th: "อยู่ไหม? เมื่อกี้ติดประชุมอยู่ เลยตอบข้อความไม่ทัน!", focus: "没来得及 (เหมย ไหลเต๋อจี๋ = ทำไม่ทัน) คำฮิต HSK 3–4!" },
        { text: "哈哈笑死我了，你发来的这个视频太有趣了！", pinyin: "Hāhā xiàosǐ wǒ le, nǐ fālái de zhège shìpín tài yǒuqù le!", th: "ฮ่าๆ ขำจะตายอยู่แล้ว คลิปที่นายส่งมาตลกมาก!", focus: "笑死我了 (เซี่ยวสือหวั่วเลอ = ขำตายเลย) วัยรุ่นจีนพูดทุกวัน!" },
        { text: "我已经到门口啦，你慢慢来不用着急。", pinyin: "Wǒ yǐjīng dào ménkǒu la, nǐ mànmàn lái búyòng zháojí.", th: "ฉันถึงหน้าประตูแล้วนะ นายค่อยๆ มาไม่ต้องรีบ", focus: "ถึงแล้วทักเพื่อนแบบอบอุ่นไม่กดดัน" },
        { text: "等你安全到家了，记得给我发个消息报平安哦。", pinyin: "Děng nǐ ānquán dàojiā le, jìde gěi wǒ fā gè xiāoxi bào píng'ān o.", th: "ถึงบ้านปลอดภัยแล้วอย่าลืมทักมาบอกกันด้วยนะ", focus: "报平安 (เป้า ผิงอัน = ส่งข่าวว่าถึงปลอดภัยแล้ว) น่ารักมาก!" },
        { text: "周末我想去看新上映的电影，你要不要一起去？", pinyin: "Zhōumò wǒ xiǎng qù kàn xīn shàngyìng de diànyǐng, nǐ yào bu yào yìqǐ qù?", th: "เสาร์อาทิตย์นี้ฉันอยากไปดูหนังเข้าใหม่ ไปด้วยกันไหม?", focus: "新上映 (ซิน ซั่งอิ้ง = เพิ่งเข้าฉายใหม่)" },
        { text: "一言为定，回头把定位发你，晚安早点睡！", pinyin: "Yìyánwéidìng, huítóu bǎ dìngwèi fā nǐ, wǎn'ān zǎodiǎn shuì!", th: "ตกลงตามนั้น เดี๋ยวส่งปักหมุดให้ ฝันดีรีบนอนนะ!", focus: "定位 (ติ้งเว่ย = ปักหมุดโลเคชัน) + 晚安 (ฝันดี)" }
      ]
    },

    // ======================== ZH 6 (NEW — 6 lines) ========================
    {
      id: "sh-zh-feelings",
      lang: "zh",
      level: "HSK 3 • อารมณ์ & ปฏิเสธสุภาพ",
      accent: "#9333EA",
      titleEn: "表达情绪与礼貌拒绝 (Biǎodá qíngxù)",
      titleTh: "บอกความรู้สึก & ปฏิเสธคนจีนอย่างนุ่มนวล",
      voice: "male",
      subtitle: "6 ประโยคช่วยสื่อสารความรู้สึกจริงใจและปฏิเสธแบบรักษาน้ำใจ",
      lines: [
        { text: "真不好意思，我那天刚好有别的安排，下次一定去！", pinyin: "Zhēn bùhǎoyìsi, wǒ nà tiān gānghǎo yǒu biéde ānpái, xià cì yídìng qù!", th: "ขอโทษจริงๆ นะ วันนั้นฉันติดธุระอื่นพอดี รอบหน้าไปแน่นอน!", focus: "刚好有安排 (ติดนัดพอดี) วิธีปฏิเสธที่ถนอมน้ำใจที่สุดในจีน!" },
        { text: "听你这么说我放心多了，之前一直挺担心的。", pinyin: "Tīng nǐ zhème shuō wǒ fàngxīn duō le, zhīqián yìzhí tǐng dānxīn de.", th: "ฟังนายพูดแบบนี้ฉันก็โล่งใจขึ้นเยอะ เมื่อก่อนกังวลอยู่ตลอดเลย", focus: "放心多了 (โล่งใจขึ้นเยอะเลย) คู่กับ 担心 (กังวล)" },
        { text: "别给自己太大压力，慢慢调整心态，一切都会变好的。", pinyin: "Bié gěi zìjǐ tài dà yālì, mànmàn tiáozhěng xīntài, yíqiè dōu huì biànhǎo de.", th: "อย่ากดดันตัวเองมากไป ค่อยๆ ปรับใจนะ ทุกอย่างจะดีขึ้นเอง", focus: "压力 (ความกดดัน) + 心态 (สภาพจิตใจ) ใช้ปลอบเพื่อนได้ซึ้งมาก!" },
        { text: "你今天穿这件衣服特别显精神，非常适合你！", pinyin: "Nǐ jīntiān chuān zhè jiàn yīfu tèbié xiǎn jīngshen, fēicháng shìhé nǐ!", th: "วันนี้เธอใส่เสื้อตัวนี้แล้วดูสดใสมีออร่ามาก เข้ากับเธอสุดๆ!", focus: "显精神 (เสี่ยน จิงเสิน = ดูสดใสกระปรี้กระเปร่า)" },
        { text: "能认识你这么靠谱的朋友，我真的觉得很幸运！", pinyin: "Néng rènshi nǐ zhème kàopǔ de péngyou, wǒ zhēnde juéde hěn xìngyùn!", th: "ที่ได้รู้จักเพื่อนที่พึ่งพาได้อย่างนาย ฉันรู้สึกโชคดีจริงๆ!", focus: "靠谱 (เข่าผู่ = ไว้ใจได้/พึ่งพาได้) คำชมระดับท็อปของคนจีน!" },
        { text: "不管遇到什么困难，只要需要帮忙，随时告诉我！", pinyin: "Bùguǎn yùdào shénme kùnnan, zhǐyào xūyào bāngmáng, suíshí gàosu wǒ!", th: "ไม่ว่าจะเจอปัญหาอะไร ขอแค่ต้องการความช่วยเหลือ บอกฉันได้ตลอดเลยนะ!", focus: "不管...只要... (ไม่ว่า...ขอแค่...) โครงสร้าง HSK 3–4 ตัวท็อป!" }
      ]
    },

    // ======================== ZH 7 (6 lines) ========================
    {
      id: "sh-zh-hotel",
      lang: "zh",
      level: "HSK 2 • โรงแรม & ที่พัก",
      accent: "#0284C7",
      titleEn: "酒店住宿实用句 (Jiǔdiàn zhùsù)",
      titleTh: "เช็กอินโรงแรม & ถามบริการที่พักในจีน",
      voice: "female",
      subtitle: "6 ประโยคที่ใช้จริงทุกโรงแรมในจีน ตั้งแต่เช็กอิน ฝากกระเป๋า ยันแจ้งแอร์เสีย",
      lines: [
        { text: "你好，我提前预订了两晚双人房，麻烦帮我办理入住。", pinyin: "Nǐ hǎo, wǒ tíqián yùdìng le liǎng wǎn shuāngrénfáng, máfan bāng wǒ bànlǐ rùzhù.", th: "สวัสดีครับ ผมจองห้องเตียงคู่ไว้ 2 คืน รบกวนช่วยเช็กอินให้หน่อยครับ", focus: "ฝึกออกเสียง '办理入住 (bànlǐ rùzhù)' ให้ชัดทุกพยางค์" },
        { text: "请问可以帮我安排一间高楼层、安静的无烟房吗？", pinyin: "Qǐngwèn kěyǐ bāng wǒ ānpái yì jiān gāolóucéng, ānjìng de wúyānfáng ma?", th: "รบกวนช่วยจัดห้องชั้นสูง เงียบๆ และปลอดบุหรี่ให้หน่อยได้ไหมครับ?", focus: "无烟房 (ห้องปลอดบุหรี่) + 高楼层 (ชั้นสูง)" },
        { text: "请问早餐是几点到几点，在哪里吃？", pinyin: "Qǐngwèn zǎocān shì jǐ diǎn dào jǐ diǎn, zài nǎlǐ chī?", th: "ขอถามหน่อย อาหารเช้าเปิดกี่โมงถึงกี่โมง และทานที่ไหนครับ?", focus: "จังหวะคำถาม '几点到几点' ออกเสียงให้ลื่นเป็นกลุ่มเดียว" },
        { text: "不好意思，房间的空调不太制冷，能派人来看看吗？", pinyin: "Bùhǎoyìsi, fángjiān de kōngtiáo bú tài zhìlěng, néng pài rén lái kànkan ma?", th: "ขอโทษนะครับ แอร์ในห้องไม่ค่อยเย็น ช่วยส่งช่างมาดูหน่อยได้ไหมครับ?", focus: "不太制冷 (ไม่ค่อยทำความเย็น) + 派人来看看 (ส่งคนมาดู)" },
        { text: "明天中午退房以后，行李可以免费寄存在前台吗？", pinyin: "Míngtiān zhōngwǔ tuìfáng yǐhòu, xíngli kěyǐ miǎnfèi jìcún zài qiántái ma?", th: "พรุ่งนี้เที่ยงหลังเช็กเอาต์ ฝากกระเป๋าไว้ที่ฟรอนต์ฟรีได้ไหมครับ?", focus: "寄存行李 (ฝากกระเป๋า) + 前台 (เคาน์เตอร์ฟรอนต์)" },
        { text: "请问酒店的Wi-Fi密码是多少，需要用房号登录吗？", pinyin: "Qǐngwèn jiǔdiàn de Wi-Fi mìmǎ shì duōshao, xūyào yòng fánghào dēnglù ma?", th: "รหัส Wi-Fi โรงแรมคืออะไรครับ ต้องใช้เลขห้องล็อกอินไหม?", focus: "登录 (เติงลู่ = ล็อกอิน) + 房号 (เลขห้อง)" }
      ]
    },

    // ======================== ZH 8 (6 lines) ========================
    {
      id: "sh-zh-hotpot",
      lang: "zh",
      level: "HSK 2 • หม่าล่า & อาหารจีน",
      accent: "#DC2626",
      titleEn: "火锅与美食攻略 (Huǒguō měishí)",
      titleTh: "สั่งหม่าล่าหม้อไฟ & รีวิวของอร่อยสไตล์จีน",
      voice: "male",
      subtitle: "6 ประโยคสายกินเมืองจีน เลือกซุป เผ็ดน้อย ชมอาหาร และขอห่อกลับบ้าน",
      lines: [
        { text: "服务员，我们要一个鸳鸯锅，一边微辣一边番茄锅！", pinyin: "Fúwùyuán, wǒmen yào yí gè yuānyangguō, yìbiān wēilà yìbiān fānqiéguō!", th: "พนักงานครับ เอาหม้อสองช่องครับ ข้างนึงเผ็ดน้อย อีกข้างซุปมะเขือเทศ!", focus: "鸳鸯锅 (หม้อ 2 ช่อง) + 番茄锅 (ซุปมะเขือเทศยอดฮิต!)" },
        { text: "老板，请问你们店最受欢迎的招牌菜是哪几道？", pinyin: "Lǎobǎn, qǐngwèn nǐmen diàn zuì shòuhuānyíng de zhāopáicài shì nǎ jǐ dào?", th: "เถ้าแก่ครับ เมนูซิกเนเจอร์ที่ขายดีที่สุดของร้านมีจานไหนบ้างครับ?", focus: "招牌菜 (เจาไผไช่ = เมนูเด็ดประจำร้าน)" },
        { text: "麻烦这道菜不要放香菜，也不要太油，谢谢！", pinyin: "Máfan zhè dào cài búyào fàng xiāngcài, yě búyào tài yóu, xièxie!", th: "รบกวนจานนี้ไม่ใส่ผักชี และไม่ต้องมันมากนะครับ ขอบคุณ!", focus: "不要放香菜 (ไม่ใส่ผักชี) — ประโยคช่วยชีวิตคนไม่กินผักชี!" },
        { text: "天哪，这个虾滑也太Q弹太香了吧，根本停不下来！", pinyin: "Tiān na, zhège xiāhuá yě tài Q-tán tài xiāng le ba, gēnběn tíng bù xiàlái!", th: "โอ้โห ลูกชิ้นกุ้งอันนี้มันเด้งและหอมสุดๆ กินจนหยุดไม่ได้เลย!", focus: "太香了吧 + 根本停不下来 วลีรีวิวของอร่อยยอดฮิต!" },
        { text: "不好意思，我们吃不完了，麻烦帮我打包带走。", pinyin: "Bùhǎoyìsi, wǒmen chī bù wán le, máfan bāng wǒ dǎbāo dàizǒu.", th: "ขอโทษนะครับ เรากินไม่หมด รบกวนช่วยห่อกลับบ้านให้หน่อยนะ", focus: "吃不完 (กินไม่หมด) + 打包带走 (ห่อกลับบ้าน)" },
        { text: "这顿饭性价比超高，下次来中国我一定还来吃！", pinyin: "Zhè dùn fàn xìngjiàbǐ chāogāo, xiàcì lái Zhōngguó wǒ yídìng hái lái chī!", th: "มื้อนี้คุ้มค่าคุ้มราคาสุดๆ รอบหน้ามาจีนฉันต้องมากินอีกแน่นอน!", focus: "性价比 (ซิ่งเจี้ยปี่ = ความคุ้มค่าต่อราคา)" }
      ]
    },

    // ======================== ZH 9 (6 lines) ========================
    {
      id: "sh-zh-didi",
      lang: "zh",
      level: "HSK 2 • แท็กซี่ & รถไฟ",
      accent: "#EA580C",
      titleEn: "打车与高铁出行 (Dǎchē gāotiě)",
      titleTh: "นั่งแท็กซี่ DiDi และขึ้นรถไฟความเร็วสูง",
      voice: "female",
      subtitle: "6 ประโยคเดินทางในจีน ใช้คุยกับคนขับ DiDi และเจ้าหน้าที่สถานีรถไฟ",
      lines: [
        { text: "师傅您好，手机尾号是五六七八，我们去外滩对吧？", pinyin: "Shīfu nínhǎo, shǒujī wěihào shì wǔ-liù-qī-bā, wǒmen qù Wàitān duì ba?", th: "สวัสดีครับพี่คนขับ เลขท้ายเบอร์ 5678 นะครับ เราไปเดอะบันด์ใช่ไหม?", focus: "手机尾号 (เลขท้าย 4 ตัวเบอร์โทร — คนขับ DiDi ถามทุกคัน!)" },
        { text: "师傅，如果前面堵车的话，就在路口停一下就行。", pinyin: "Shīfu, rúguǒ qiánmiàn dǔchē dehuà, jiù zài lùkǒu tíng yíxià jiù xíng.", th: "พี่ครับ ถ้าข้างหน้ารถติด จอดส่งตรงหัวมุมทางแยกข้างหน้านี้ได้เลยครับ", focus: "路口 (หัวมุมถนน/ทางแยก) + 停一下就行 (จอดแป๊บเดียวได้เลย)" },
        { text: "请问去上海虹桥火车站，坐几号线地铁最快？", pinyin: "Qǐngwèn qù Shànghǎi Hóngqiáo Huǒchēzhàn, zuò jǐ hào xiàn dìtiě zuì kuài?", th: "ขอถามหน่อย ไปสถานีรถไฟหงเฉียว นั่งรถไฟใต้ดินสายไหนเร็วสุดครับ?", focus: "几号线 (สายที่เท่าไหร่) + 最快 (เร็วที่สุด)" },
        { text: "请问外国人刷护照是不是走旁边的人工通道？", pinyin: "Qǐngwèn wàiguórén shuā hùzhào shì bú shì zǒu pángbiān de réngōng tōngdào?", th: "ชาวต่างชาติสแกนพาสปอร์ตต้องเดินเข้าช่องเจ้าหน้าที่ด้านข้างใช่ไหมครับ?", focus: "人工通道 (เหรินกง ทงเต้า = ช่องตรวจที่มีเจ้าหน้าที่)!" },
        { text: "请问这班高铁的检票口在二楼还是三楼？", pinyin: "Qǐngwèn zhè bān gāotiě de jiǎnpiàokǒu zài èr lóu háishì sān lóu?", th: "ช่องตรวจตั๋วของรถไฟความเร็วสูงขบวนนี้อยู่ชั้น 2 หรือชั้น 3 ครับ?", focus: "检票口 (ประตูตรวจตั๋วขึ้นรถไฟ)" },
        { text: "谢谢师傅提醒，我差点把背包落在车上了！", pinyin: "Xièxie shīfu tíxǐng, wǒ chàdiǎn bǎ bēibāo là zài chēshang le!", th: "ขอบคุณพี่คนขับที่เตือนครับ เกือบลืมกระเป๋าเป้ไว้บนรถแล้ว!", focus: "差点... (เกือบจะ...) + 落在 (ลืมทิ้งไว้ที่...)" }
      ]
    },

    // ======================== ZH 10 (6 lines) ========================
    {
      id: "sh-zh-shopping",
      lang: "zh",
      level: "HSK 2 • ชอปปิง & ต่อราคา",
      accent: "#E11D48",
      titleEn: "逛街砍价与退税 (Guàngjiē kǎnjià)",
      titleTh: "ชอปปิง ลองชุด ต่อราคา และขอ Tax Refund จีน",
      voice: "female",
      subtitle: "6 ประโยคเดินชอปปิงเมืองจีนแบบมือโปร ทั้งร้านแฟชั่นและตลาดนัด",
      lines: [
        { text: "老板，这件衣服款式挺好看的，我可以试穿一下吗？", pinyin: "Lǎobǎn, zhè jiàn yīfu kuǎnshì tǐng hǎokàn de, wǒ kěyǐ shìchuān yíxià ma?", th: "เถ้าแก่ เสื้อตัวนี้ทรงสวยดีเลย ขอลองสวมดูหน่อยได้ไหมครับ?", focus: "款式 (ทรง/แบบเสื้อ) + 试穿 (ลองสวม)" },
        { text: "这件穿着有点紧，请问还有再大一号的吗？", pinyin: "Zhè jiàn chuānzhe yǒudiǎn jǐn, qǐngwèn hái yǒu zài dà yí hào de ma?", th: "ตัวนี้ใส่แล้วคับไปนิดนึง มีไซส์ใหญ่ขึ้นอีก 1 เบอร์ไหมครับ?", focus: "有点紧 (คับไปนิด) + 大一号 (ใหญ่ขึ้น 1 เบอร์)" },
        { text: "老板，我一次买三件送朋友，能不能再便宜点儿？", pinyin: "Lǎobǎn, wǒ yícì mǎi sān jiàn sòng péngyou, néng bù néng zài piányi diǎnr?", th: "เถ้าแก่ ซื้อทีเดียว 3 ตัวไปฝากเพื่อน ลดราคาให้อีกหน่อยได้ไหมครับ?", focus: "การต่อราคาที่ได้ผลสุดในจีนคือซื้อหลายชิ้นแล้วขอส่วนลด!" },
        { text: "行，看您这么爽快，就按这个价成交吧！", pinyin: "Xíng, kàn nín zhème shuǎngkuài, jiù àn zhège jià chéngjiāo ba!", th: "ได้เลย เห็นคุณใจดีคุยง่าย ตกลงซื้อราคานี้เลยครับ!", focus: "爽快 (คุยง่ายใจกว้าง) + 成交 (ปิดดีล!)" },
        { text: "请问外国游客在这里消费满额可以办退税吗？", pinyin: "Qǐngwèn wàiguó yóukè zài zhèlǐ xiāofèi mǎn'é kěyǐ bàn tuìshuì ma?", th: "นักท่องเที่ยวต่างชาติซื้อครบยอดที่นี่ทำ Tax Refund คืนภาษีได้ไหมครับ?", focus: "办退税 (ทำเรื่องขอคืนภาษี)" },
        { text: "我用支付宝扫码付款，麻烦给我开一张小票吧。", pinyin: "Wǒ yòng Zhīfùbǎo sǎomǎ fùkuǎn, máfan gěi wǒ kāi yì zhāng xiǎopiào ba.", th: "ผมสแกนจ่าย Alipay นะครับ รบกวนขอใบเสร็จสักใบนะครับ", focus: "小票 (เสี่ยวเพี่ยว = สลิปใบเสร็จรับเงิน)" }
      ]
    },

    // ======================== ZH 11 (6 lines) ========================
    {
      id: "sh-zh-airport",
      lang: "zh",
      level: "HSK 2–3 • สนามบิน & ตม.",
      accent: "#4F46E5",
      titleEn: "机场过关与登机 (Jīchǎng guòguān)",
      titleTh: "ผ่านด่าน ตม. จีน โหลดกระเป๋า & ขึ้นเครื่อง",
      voice: "male",
      subtitle: "6 ประโยคใช้จริงที่สนามบินจีน ตอบ ตม. ฉะฉาน ไม่มีสะดุด",
      lines: [
        { text: "您好，我是从泰国来旅游的，计划在上海和杭州玩六天。", pinyin: "Nínhǎo, wǒ shì cóng Tàiguó lái lǚyóu de, jìhuà zài Shànghǎi hé Hángzhōu wán liù tiān.", th: "สวัสดีครับ ผมมาจากไทยเพื่อมาท่องเที่ยว วางแผนเที่ยวเซี่ยงไฮ้กับหางโจว 6 วันครับ", focus: "ประโยคตอบ ตม. จีนที่ครบทั้งที่มา จุดประสงค์ และจำนวนวัน!" },
        { text: "这是我的护照、返程机票和酒店预订确认单。", pinyin: "Zhè shì wǒ de hùzhào, fǎnchéng jīpiào hé jiǔdiàn yùdìng quèrèndān.", th: "นี่พาสปอร์ต ตั๋วเครื่องบินขากลับ และใบยืนยันการจองโรงแรมของผมครับ", focus: "返程机票 (ตั๋วขากลับ) + 确认单 (ใบคอนเฟิร์ม)" },
        { text: "请问我的行李可以直接托运到曼谷吗？", pinyin: "Qǐngwèn wǒ de xíngli kěyǐ zhíjiē tuōyùn dào Màngǔ ma?", th: "กระเป๋าของผมโหลดตรงไปรับที่กรุงเทพฯ เลยได้ไหมครับ?", focus: "托运 (ทัวอวิ้น = โหลดกระเป๋าใต้ท้องเครื่อง)" },
        { text: "请问能不能帮我安排一个靠窗的座位？", pinyin: "Qǐngwèn néng bù néng bāng wǒ ānpái yí gè kàochuāng de zuòwèi?", th: "รบกวนช่วยจัดที่นั่งริมหน้าต่างให้สักที่ได้ไหมครับ?", focus: "靠窗的座位 (ที่นั่งริมหน้าต่าง)" },
        { text: "不好意思，请问登机口改到几号了，几点开始登机？", pinyin: "Bùhǎoyìsi, qǐngwèn dēngjīkǒu gǎidào jǐ hào le, jǐ diǎn kāishǐ dēngjī?", th: "ขอโทษนะครับ ประตูขึ้นเครื่องเปลี่ยนไปเกตไหนแล้ว และเริ่มขึ้นเครื่องกี่โมงครับ?", focus: "登机口 (เกตขึ้นเครื่อง) + 改到 (เปลี่ยนไปเป็น)" },
        { text: "请问充电宝是不是必须随身携带，不能托运？", pinyin: "Qǐngwèn chōngdiànbǎo shì bú shì bìxū suíshēn xiédài, bù néng tuōyùn?", th: "พาวเวอร์แบงก์ต้องพกติดตัวขึ้นเครื่อง ห้ามโหลดใช่ไหมครับ?", focus: "随身携带 (พกติดตัวขึ้นเครื่อง — กฎเข้มมากในสนามบินจีน!)" }
      ]
    },

    // ======================== ZH 12 (6 lines) ========================
    {
      id: "sh-zh-health",
      lang: "zh",
      level: "HSK 2–3 • สุขภาพ & ฉุกเฉิน",
      accent: "#059669",
      titleEn: "看病与紧急求助 (Kànbìng qiúzhù)",
      titleTh: "หาหมอ ซื้อยา และขอความช่วยเหลือฉุกเฉิน",
      voice: "female",
      subtitle: "6 ประโยคช่วยชีวิตภาษาจีน อุ่นใจทุกทริปเวลาไม่สบายหรือของหาย",
      lines: [
        { text: "医生你好，我从昨晚开始发烧头疼，嗓子也很痛。", pinyin: "Yīshēng nǐ hǎo, wǒ cóng zuówǎn kāishǐ fāshāo tóuténg, sǎngzi yě hěn tòng.", th: "สวัสดีครับหมอ ผมเริ่มมีไข้ปวดหัวตั้งแต่เมื่อคืน แล้วก็เจ็บคอมากครับ", focus: "发烧 (มีไข้) + 嗓子痛 (เจ็บคอ)" },
        { text: "请问有没有吃了不会犯困的白天感冒药？", pinyin: "Qǐngwèn yǒu méiyǒu chī le búhuì fànkùn de báitiān gǎnmàoyào?", th: "มียาแก้หวัดสูตรกลางวันที่กินแล้วไม่ง่วงนอนไหมครับ?", focus: "不会犯困 (ไม่ทำให้ง่วงนอน)" },
        { text: "请问这个药一天吃几次，是饭前吃还是饭后吃？", pinyin: "Qǐngwèn zhège yào yìtiān chī jǐ cì, shì fànqián chī háishì fànhòu chī?", th: "ยานี้กินวันละกี่ครั้ง กินก่อนอาหารหรือหลังอาหารครับ?", focus: "饭前 (ก่อนอาหาร) vs 饭后 (หลังอาหาร)" },
        { text: "我对海鲜和花生过敏，麻烦帮我确认一下成分。", pinyin: "Wǒ duì hǎixiān hé huāshēng guòmǐn, máfan bāng wǒ quèrèn yíxià chéngfèn.", th: "ฉันแพ้อาหารทะเลและถั่วลิสง รบกวนช่วยเช็กส่วนผสมให้หน่อยนะคะ", focus: "过敏 (กั้วหมิ่น = แพ้) + 成分 (ส่วนผสม)" },
        { text: "警察同志您好，我的钱包不小心丢在地铁上了！", pinyin: "Jǐngchá tóngzhì nínhǎo, wǒ de qiánbāo bù xiǎoxīn diū zài dìtiě shàng le!", th: "คุณตำรวจครับ กระเป๋าสตางค์ผมเผลอทำหายบนรถไฟใต้ดินครับ!", focus: "不小心 (ไม่ทันระวัง/เผลอ) + 丢了 (หายแล้ว)" },
        { text: "太感谢大家的帮忙了，现在感觉踏实多了！", pinyin: "Tài gǎnxiè dàjiā de bāngmáng le, xiànzài gǎnjué tāshi duō le!", th: "ขอบคุณความช่วยเหลือของทุกคนมากๆ เลย ตอนนี้รู้สึกอุ่นใจขึ้นเยอะเลยครับ!", focus: "踏实 (ทาสือ = อุ่นใจ/สบายใจหายห่วง)" }
      ]
    }
  ];
})();
