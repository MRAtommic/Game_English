(function () {
  "use strict";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function withName(text, charName) {
    var name = (charName || "บักแหล่").trim() || "บักแหล่";
    return name === "บักแหล่" ? text : String(text || "").replace(/บักแหล่/g, name);
  }

  // =========================================================================
  // 1. CONTEXT-AWARE BAKLAE MASCOT (รู้เวลาจริง + หายไปกี่วัน + เตือนใกล้หมดวัน)
  // =========================================================================
  function getContextGreeting(opts) {
    var lang = (opts && opts.lang) || "th";
    var hour = typeof opts.hour === "number" ? opts.hour : new Date().getHours();
    var daysAbsent = Number((opts && opts.daysAbsent) || 0);
    var dailyXp = Number((opts && opts.dailyXp) || 0);
    var dailyGoal = Number((opts && opts.dailyGoal) || 20);
    var goalGap = Math.max(0, dailyGoal - dailyXp);
    var charName = (opts && opts.charName) || "บักแหล่";
    var courseLabel = (opts && opts.targetLang === "zh") ? "จีนกลาง" : "อังกฤษ";

    var pick = function (map) {
      return withName(map[lang] || map.th, charName);
    };

    // Priority 1: Returned after 3+ days away
    if (daysAbsent >= 3) {
      return {
        mood: "oops",
        text: pick({
          th: "หายไปตั้ง " + daysAbsent + " วัน บักแหล่คิดถึงแย่เลยครับ! กลับมาวอร์ม" + courseLabel + "เบาๆ สัก 2 นาทีกันเถอะ",
          isan: "หายไปตั้ง " + daysAbsent + " มื้อ บักแหล่เกือบจำหน้าบ่ได้แล้วเด้อ คิดฮอดหลาย! มาทวน" + courseLabel + "เบาๆ นำกันเด้อ",
          north: "หายไปตั้ง " + daysAbsent + " วัน บักแหล่กึ๊ดเติงหาขนาดเลยเน้อ! กลับมาฝึก" + courseLabel + "เบาๆ กั๋นเต๊อะ",
          south: "หายไปตั้ง " + daysAbsent + " วัน บักแหล่คิดถึงจังหู! กลับมาวอร์ม" + courseLabel + "เบาๆ สัก 2 นาทีกันเหอ"
        })
      };
    }

    // Priority 2: Late evening urgency (after 20:00 and daily goal not reached yet)
    if (hour >= 20 && goalGap > 0) {
      return {
        mood: "shock",
        text: pick({
          th: "ใกล้จะหมดวันแล้วครับ! เหลืออีกแค่ " + goalGap + " XP ก็ครบเป้าวันนี้แล้ว รีบเก็บไฟต่อเนื่องไว้นะ",
          isan: "สิเบิดมื้อแล้วเด้อพี่น้อง! เหลืออีกแค่ " + goalGap + " XP กะครบเป้าแล้ว รีบเก็บไฟไว้เด้ออย่าให้ดับ!",
          north: "จะหมดวันแล้วเน้อ! เหลือแหมแค่ " + goalGap + " XP กะครบเป้าแล้ว ฮีบเก็บไฟไว้ก่อนเน้อ",
          south: "ใกล้จะหมดวันแล้วนะ! เหลืออีกแค่ " + goalGap + " XP กะครบเป้าแล้ว รีบเก็บไฟต่อเนื่องไว้ก่อนเหอ"
        })
      };
    }

    // Priority 3: Daily goal already completed
    if (goalGap === 0 && dailyXp >= dailyGoal) {
      return {
        mood: "cheer",
        text: pick({
          th: "สุดยอดเลยครับ! วันนี้เก็บครบ " + dailyXp + " XP แล้ว อยากเล่นวลีเด็ด 30 วิ หรือลุยด่านต่อไหม?",
          isan: "คักอีหลีเด้อ! มื้อนี้เก็บครบ " + dailyXp + " XP แล้ว ไฟกำลังแรง ไปต่ออีกสักด่านบ่พี่น้อง?",
          north: "เก่งแต๊ๆ เลยเน้อ! วันนี้เก็บครบ " + dailyXp + " XP แล้ว ลองกดวลีเด็ด 30 วิ หรือลุยด่านต่อกั๋นก๋า?",
          south: "หรอยแรง! วันนี้เก็บครบ " + dailyXp + " XP แล้ว อยากลองวลีเด็ด 30 วิ หรือไปต่ออีกด่านหม้าย?"
        })
      };
    }

    // Priority 4: Time-of-day greetings
    if (hour >= 5 && hour <= 10) {
      return {
        mood: "happy",
        text: pick({
          th: "อรุณสวัสดิ์ครับ! สมองตอนเช้ากำลังสดใส มาเก็บศัพท์" + courseLabel + "สัก 3 นาทีก่อนเริ่มวันกันไหม?",
          isan: "สวัสดีตอนเซ้าเด้อ! ตื่นเซ้าคักพี่น้อง จิบกาแฟแล้วมาซัดศัพท์" + courseLabel + "นำบักแหล่สัก 3 คำบ่?",
          north: "สวัสดีตอนเจ๊าเน้อ! อากาศกำลังดี มาเก็บคำศัพท์" + courseLabel + "สัก 3 นาทีไปตวยกั๋นเต๊อะ",
          south: "หวัดดีตอนเช้าครับ! สมองกำลังโล่งเลย มาฝึก" + courseLabel + "สัก 3 นาทีก่อนลุยงานกันเหอ"
        })
      };
    }
    if (hour >= 22 || hour <= 4) {
      return {
        mood: "smug",
        text: pick({
          th: "ดึกป่านนี้ยังมาแอบฝึก" + courseLabel + "อยู่คนเดียว ขยันแบบนี้เก่งแซงเพื่อนแน่นอนครับ!",
          isan: "ดึกปานนี้ยังบ่นอน มาแอบเก่งอยู่ผู้เดียว บักแหล่ยอมใจความขยันเลยเด้อ!",
          north: "ดึกป่านนี้ยังมาซุ่มฝึก" + courseLabel + "คนเดียว ขยันแต๊ๆ เลยเน้อ บักแหล่เอาใจ๋จ้วย!",
          south: "ดึกขนาดนี้ยังมาแอบฝึก" + courseLabel + "อยู่เลย ขยันจังหู แบบนี้เก่งไวแน่นอน!"
        })
      };
    }
    if (hour >= 17 && hour <= 19) {
      return {
        mood: "happy",
        text: pick({
          th: "เลิกงานเลิกเรียนแล้ว พักสมองมาเล่นเกม" + courseLabel + "สนุกๆ กับบักแหล่วันละ 5 นาทีกันครับ",
          isan: "แลงแล้วเด้อ! พักเหนื่อยมาม่วนกับเกม" + courseLabel + "นำบักแหล่สัก 5 นาที รับรองหายเครียด",
          north: "เย็นแล้วเน้อ! พักผ่อนมาเล่นเกม" + courseLabel + "ม่วนๆ กั๋บบักแหล่สัก 5 นาทีกั๋นเต๊อะ",
          south: "เย็นแล้วนะ! พักเหนื่อยมาเล่นเกม" + courseLabel + "เพลินๆ กับบักแหล่สัก 5 นาทีกันเหอ"
        })
      };
    }
    return {
      mood: "happy",
      text: pick({
        th: "สวัสดีครับ! พร้อมฝึก" + courseLabel + "กับบักแหล่หรือยัง? เลือกกดฝึกด่วน 5 นาที หรือวลีเด็ดวันนี้ได้เลย",
        isan: "สบายดีเด้อ! พร้อมลุย" + courseLabel + "นำบักแหล่แล้วไป๊? กดฝึกด่วน 5 นาที หรือลองวลีเด็ดมื้อนี้โลด",
        north: "สวัสดีเน้อ! พร้อมฝึก" + courseLabel + "ตวยบักแหล่แล้วก๋า? กดฝึกด่วน 5 นาที หรือลองวลีเด็ดวันนี้ได้เลย",
        south: "หวัดดีครับ! พร้อมลุย" + courseLabel + "กับบักแหล่แล้วหม้าย? กดฝึกด่วน 5 นาที หรือลองวลีเด็ดวันนี้ได้เลยเหอ"
      })
    };
  }

  // =========================================================================
  // 2. DAILY EXPRESSION + 3-STEP REPEAT DRILL (Cake-style + 4 ภาคไทย)
  // =========================================================================
  var DAILY_EXPRESSIONS_EN = [
    {
      id: "expr-en-1",
      phrase: "No way!",
      phoneticTh: "โน เว!",
      meaningTh: "ไม่มีทาง! / จริงดิ!",
      contextTh: "ใช้ตอนตกใจหรือไม่อยากเชื่อสิ่งที่ได้ยิน",
      dialects: {
        th: "ไม่มีทาง! เอาจริงดิ!",
        isan: "บ่แม่นดอก! อีหลีติ๊!",
        north: "บ่ใจ้ก้า! แต้ก๋าเนี่ย!",
        south: "ไม่จริงหรอกเหอ! เอาจริงหม้าย!"
      }
    },
    {
      id: "expr-en-2",
      phrase: "Sounds good to me.",
      phoneticTh: "ซาวด์ส กู้ด ทู มี",
      meaningTh: "ฟังดูเข้าท่าเลย / โอเคเลย",
      contextTh: "ใช้ตอบตกลงแบบเป็นธรรมชาติเมื่อเพื่อนชวนหรือเสนอไอเดีย",
      dialects: {
        th: "ฟังดูดีเลย เอาตามนั้นครับ",
        isan: "เข้าท่าคัก จัดไปโลดเด้อ",
        north: "ฟังดูม่วนดี เอาตามนั้นเลยเน้อ",
        south: "เข้าท่าจังหู เอาตามนั้นเลยเหอ"
      }
    },
    {
      id: "expr-en-3",
      phrase: "I am on my way.",
      phoneticTh: "แอม ออน มาย เว",
      meaningTh: "กำลังไปอยู่แล้ว / อยู่ระหว่างทาง",
      contextTh: "ใช้บอกเพื่อนเวลานัดกันแล้วกำลังเดินทางไปหา",
      dialects: {
        th: "กำลังเดินทางไปครับ อีกแป๊บถึง",
        isan: "กำลังไปอยู่เด้อ ใกล้ฮอดแล้ว",
        north: "กำลังไปเน้อ แหมกำเดียวถึงแล้ว",
        south: "กำลังไปอยู่เหอ อีกแป๊บเดียวถึง"
      }
    },
    {
      id: "expr-en-4",
      phrase: "Take your time.",
      phoneticTh: "เทค ยัวร์ ไทม์",
      meaningTh: "ตามสบายเลย ไม่ต้องรีบ",
      contextTh: "ใช้พูดอย่างสุภาพเวลาอีกฝ่ายกำลังเลือกของหรือทำอะไรอยู่",
      dialects: {
        th: "ไม่ต้องรีบครับ ค่อยๆ ทำตามสบายเลย",
        isan: "บ่ต้องฟ้าวเด้อ ค่อยๆ เฮ็ดไปตามสบาย",
        north: "บ่ต้องฮีบเน้อ ก้อยๆ ยะไปตามสบาย",
        south: "ไม่ต้องรีบนะ ค่อยๆ ทำไปตามสบายเลย"
      }
    },
    {
      id: "expr-en-5",
      phrase: "You made my day!",
      phoneticTh: "ยู เมด มาย เดย์!",
      meaningTh: "คุณทำให้วันนี้ของฉันสดใสขึ้นเลย!",
      contextTh: "ใช้ขอบคุณเวลาใครทำเรื่องน่ารักหรือพูดให้กำลังใจเรา",
      dialects: {
        th: "ขอบคุณมากเลย ทำให้วันนี้ยิ้มออกเลยครับ",
        isan: "ขอบคุณหลายๆ เด้อ เฮ็ดให้มื้อนี้มีแฮงยิ้มออกเลย",
        north: "ขอบคุณนักๆ เน้อ ยะหื้อวันนี้ใจ๋ฟูเลย",
        south: "ขอบคุณจังหู ทำให้วันนี้ยิ้มออกเลยเหอ"
      }
    },
    {
      id: "expr-en-6",
      phrase: "It is up to you.",
      phoneticTh: "อิทส อัพ ทู ยู",
      meaningTh: "แล้วแต่คุณเลย",
      contextTh: "ใช้เวลาให้เพื่อนเป็นคนตัดสินใจ เช่น เลือกร้านอาหาร",
      dialects: {
        th: "แล้วแต่คุณเลยครับ ผมได้หมด",
        isan: "แล้วแต่เจ้าโลด ข่อยกินหยังกะได้",
        north: "แล้วแต่ตั๋วเลยเน้อ ข้าเจ้าได้หมด",
        south: "แล้วแต่แกเลยเหอ เราได้หมดแหละ"
      }
    },
    {
      id: "expr-en-7",
      phrase: "Long time no see!",
      phoneticTh: "ลอง ไทม์ โน ซี!",
      meaningTh: "ไม่ได้เจอกันนานเลย!",
      contextTh: "ใช้ทักทายเพื่อนเก่าที่ไม่ได้เจอกันนาน",
      dialects: {
        th: "ไม่ได้เจอกันตั้งนาน สบายดีไหมครับ!",
        isan: "บ่ได้พ้อกันโดนคัก ซำบายดีบ่พี่น้อง!",
        north: "บ่ได้ปะกั๋นเมินขนาด สบายดีก๋า!",
        south: "ไม่ได้เจอกันนานจังหู บายดีหม้าย!"
      }
    },
    {
      id: "expr-en-8",
      phrase: "Let me check.",
      phoneticTh: "เล็ท มี เช็ค",
      meaningTh: "เดี๋ยวขอเช็กดูแป๊บนะ",
      contextTh: "ใช้ซื้อเวลาตอนต้องดูข้อมูลหรือเช็กตารางเวลา",
      dialects: {
        th: "ขอเช็กดูสักครู่นะครับ",
        isan: "เดี๋ยวข่อยขอเบิ่งจักคราวเด้อ",
        north: "เดี๋ยวขอผ่อแหมกำเน้อ",
        south: "เดี๋ยวขอแลก่อนแป๊บนะ"
      }
    },
    {
      id: "expr-en-9",
      phrase: "That makes sense.",
      phoneticTh: "แดท เมคส เซนส์",
      meaningTh: "เข้าใจละ มีเหตุผลเลย",
      contextTh: "ใช้ตอบรับเวลาฟังคำอธิบายแล้วร้องอ๋อ",
      dialects: {
        th: "อ๋อ เข้าใจเลยครับ มีเหตุผลมาก",
        isan: "อ๋อ เข้าใจคักเลย มีเหตุผลอีหลี",
        north: "อ๋อ เข้าใจ๋เลยเน้อ มีเหตุผลแต๊ๆ",
        south: "อ๋อ เข้าใจแล้วเหอ มีเหตุผลจังหู"
      }
    },
    {
      id: "expr-en-10",
      phrase: "Keep up the good work!",
      phoneticTh: "คีพ อัพ เดอะ กู้ด เวิร์ค!",
      meaningTh: "ทำดีต่อไปนะ! สู้ต่อไป!",
      contextTh: "ใช้ชมและให้กำลังใจเพื่อนร่วมงานหรือคนที่กำลังตั้งใจทำอะไรอยู่",
      dialects: {
        th: "ทำดีมากครับ รักษามาตรฐานนี้ต่อไปนะ!",
        isan: "เฮ็ดดีคักแล้วเด้อ สู้ต่อไปอย่าเซา!",
        north: "ยะดีขนาดแล้วเน้อ สู้ต่อไปเน้อ!",
        south: "ทำดีจังหู สู้ต่อไปอย่าหยุดนะ!"
      }
    },
    {
      id: "expr-en-11",
      phrase: "I totally agree.",
      phoneticTh: "ไอ โท-ทัล-ลี อะ-กรี",
      meaningTh: "เห็นด้วยสุดๆ เลย",
      contextTh: "ใช้เห็นด้วยแบบเต็มร้อยในวงสนทนา",
      dialects: {
        th: "เห็นด้วยเต็มร้อยเลยครับ",
        isan: "เห็นนำเต็มร้อยเลยเด้อ แม่นคัก!",
        north: "เห็นตวยเต็มร้อยเลยเน้อ แต้ขนาด!",
        south: "เห็นด้วยสุดๆ เลยเหอ ใช่เลย!"
      }
    },
    {
      id: "expr-en-12",
      phrase: "Could you repeat that?",
      phoneticTh: "คุด ยู รี-พีท แดท?",
      meaningTh: "ช่วยพูดซ้ำอีกทีได้ไหมครับ?",
      contextTh: "ประโยคช่วยชีวิตเวลาฟังชาวต่างชาติไม่ทัน",
      dialects: {
        th: "รบกวนช่วยพูดอีกรอบได้ไหมครับ",
        isan: "ซ่อยเว่าอีกเทื่อแนได้บ่ครับ ฟังบ่ทัน",
        north: "จ้วยอู้แหมกำได้ก๋าครับ ฟังบ่ตัน",
        south: "ช่วยแหลงอีกทีได้หม้ายครับ ฟังไม่ทัน"
      }
    },
    {
      id: "expr-en-13",
      phrase: "Have a great day!",
      phoneticTh: "แฮฟ อะ เกรท เดย์!",
      meaningTh: "ขอให้เป็นวันที่ดีนะ!",
      contextTh: "ใช้กล่าวลาอย่างอบอุ่นกับเพื่อนหรือลูกค้า",
      dialects: {
        th: "ขอให้วันนี้มีแต่เรื่องดีๆ นะครับ",
        isan: "ขอให้มื้อนี้มีแต่แนวดีๆ ม่วนๆ เด้อ",
        north: "ขอหื้อวันนี้มีแต่เรื่องดีๆ ม่วนใจ๋เน้อ",
        south: "ขอให้วันนี้เจอแต่เรื่องดีๆ นะเหอ"
      }
    },
    {
      id: "expr-en-14",
      phrase: "No problem at all.",
      phoneticTh: "โน พรอบ-เบลิม แอท ออล",
      meaningTh: "ไม่มีปัญหาเลย / ยินดีมาก",
      contextTh: "ใช้ตอบรับคำขอบคุณหรือคำขอโทษอย่างเป็นกันเอง",
      dialects: {
        th: "ไม่มีปัญหาเลยครับ เรื่องเล็กน้อยมาก",
        isan: "บ่มีปัญหาเลยเด้อ เรื่องจิ๊บๆ",
        north: "บ่มีปัญหาเลยเน้อ เรื่องหน้อยเดียว",
        south: "ไม่พรือเลยเหอ เรื่องเล็กนิดเดียว"
      }
    },
    {
      id: "expr-en-15",
      phrase: "Hang on a second.",
      phoneticTh: "แฮง ออน อะ เซค-เคินด์",
      meaningTh: "รอแป๊บเดียวนะ",
      contextTh: "ใช้ขอเวลาสั้นๆ ระหว่างคุยโทรศัพท์หรือหาของ",
      dialects: {
        th: "รอสักครู่เดียวนะครับ แป๊บเดียว",
        isan: "ถ้าจักคราวเด้อ แป๊บเดียว",
        north: "รอแหมกำเน้อ แป๊บเดียว",
        south: "รอเดี๋ยวแป๊บนะ อย่าเพิ่งไป"
      }
    },
    {
      id: "expr-en-16",
      phrase: "It is on me!",
      phoneticTh: "อิทส ออน มี!",
      meaningTh: "มื้อนี้ฉันเลี้ยงเอง!",
      contextTh: "ใช้บอกเพื่อนอย่างใจป้ำตอนจ่ายค่าอาหารหรือกาแฟ",
      dialects: {
        th: "มื้อนี้ผมเลี้ยงเองครับ ไม่ต้องเกรงใจ",
        isan: "มื้อนี้ข่อยเลี้ยงเองเด้อ บ่ต้องย่านเปลือง",
        north: "มื้อนี้ข้าเจ้าเลี้ยงเองเน้อ บ่ต้องเกรงใจ๋",
        south: "มื้อนี้เราเลี้ยงเองเหอ กินให้หรอยเลย"
      }
    },
    {
      id: "expr-en-17",
      phrase: "Let us call it a day.",
      phoneticTh: "เล็ทส คอล อิท อะ เดย์",
      meaningTh: "วันนี้พอแค่นี้ก่อนเนอะ",
      contextTh: "ใช้ชวนเพื่อนร่วมงานปิดคอมพ์กลับบ้านหลังทำงานหนักมาทั้งวัน",
      dialects: {
        th: "วันนี้พักแค่นี้ก่อนนะครับ พรุ่งนี้ค่อยลุยต่อ",
        isan: "มื้อนี้เซาซ่ำนี้ก่อนเด้อ เมือบ้านพักผ่อน",
        north: "วันนี้ปอเต้าอี้ก่อนเน้อ ปิ๊กบ้านพักผ่อนกั๋น",
        south: "วันนี้พอแค่นี้ก่อนนะ หลบบ้านพักผ่อนเหอ"
      }
    },
    {
      id: "expr-en-18",
      phrase: "Good for you!",
      phoneticTh: "กู้ด ฟอร์ ยู!",
      meaningTh: "ยินดีด้วยนะ! เยี่ยมไปเลย!",
      contextTh: "ใช้แสดงความยินดีอย่างจริงใจเวลาเพื่อนเล่าข่าวดี",
      dialects: {
        th: "ดีใจด้วยมากๆ เลยครับ เก่งสุดยอด!",
        isan: "ดีใจนำหลายๆ เด้อ คักอีหลี!",
        north: "ยินดีตวยนักๆ เน้อ เก่งแต๊ๆ!",
        south: "ดีใจด้วยจังหู เก่งแรงเลยเหอ!"
      }
    },
    {
      id: "expr-en-19",
      phrase: "I will keep you posted.",
      phoneticTh: "ไอล์ คีพ ยู โพส-ทิด",
      meaningTh: "เดี๋ยวฉันคอยอัปเดตข่าวให้นะ",
      contextTh: "ใช้ปิดท้ายบทสนทนาเวลารอผลหรือความคืบหน้าเรื่องงาน",
      dialects: {
        th: "เดี๋ยวมีความคืบหน้ายังไงผมจะรีบแจ้งนะครับ",
        isan: "มีข่าวหยังคืบหน้าเดี๋ยวข่อยฟ้าวบอกเด้อ",
        north: "ถ้ามีข่าวหยังเดี๋ยวข้าเจ้าฮีบแจ้งเน้อ",
        south: "ถ้ามีข่าวคืบหน้าเดี๋ยวเรารีบบอกเลยนะ"
      }
    },
    {
      id: "expr-en-20",
      phrase: "Sorry, I did not catch that.",
      phoneticTh: "ซอ-รี่ ไอ ดิด-ดึนท์ แคทช์ แดท",
      meaningTh: "ขอโทษนะ เมื่อกี้ฉันฟังไม่ค่อยทัน",
      contextTh: "ใช้ขอให้ฝรั่งพูดซ้ำแบบสุภาพและเป็นธรรมชาติสุดๆ",
      dialects: {
        th: "ขอโทษครับ เมื่อกี้ฟังไม่ถนัด ช่วยพูดอีกรอบได้ไหม",
        isan: "ขอโทษเด้อ เมื่อกี้ฟังบ่คัก ซ่อยเว่าใหม่แน",
        north: "ขอสุมาเต๊อะ ตะกี้ฟังบ่ชัด จ้วยอู้แหมกำเน้อ",
        south: "ขอโทษนะ เมื่อกี้ฟังไม่ชัด ช่วยแหลงใหม่อีกทีเหอ"
      }
    },
    {
      id: "expr-en-21",
      phrase: "You nailed it!",
      phoneticTh: "ยู เนลด อิท!",
      meaningTh: "เธอทำได้เป๊ะสุดยอดเลย!",
      contextTh: "ใช้ชมเพื่อนหลังพรีเซนต์งาน สอบผ่าน หรือทำอะไรออกมาสมบูรณ์แบบ",
      dialects: {
        th: "สุดยอดมากครับ ทำได้เป๊ะไม่มีที่ติเลย!",
        isan: "สุดยอดคัก เฮ็ดได้เป๊ะปานจับวางเลยเด้อ!",
        north: "สุดยอดแต๊ๆ ยะได้เป๊ะขนาดเลยเน้อ!",
        south: "สุดยอดจังหู ทำได้เป๊ะแรงเลยเหอ!"
      }
    },
    {
      id: "expr-en-22",
      phrase: "Let us catch up soon!",
      phoneticTh: "เล็ทส แคทช์ อัพ ซูน!",
      meaningTh: "ไว้รีบมานัดเจอกันอัปเดตชีวิตนะ!",
      contextTh: "ใช้บอกลาเพื่อนสนิทหรือคนที่ไม่ได้เจอกันนาน",
      dialects: {
        th: "ไว้ว่างๆ เรารีบนัดเจอกันคุยอัปเดตชีวิตนะครับ",
        isan: "ว่างๆ ฟ้านัดพ้อกันเว่าพื้นชีวิตแนเด้อ",
        north: "ว่างๆ เฮานัดปะกั๋นอู้ม่วนๆ แหมเน้อ",
        south: "ว่างๆ นัดเจอกันนั่งแหลงเล่นบ้างนะเหอ"
      }
    },
    {
      id: "expr-en-23",
      phrase: "Fair enough.",
      phoneticTh: "แฟร์ อิ-นัฟ",
      meaningTh: "ก็จริงของเธอนะ / โอเค เข้าใจได้",
      contextTh: "ใช้ตอบรับเมื่ออีกฝ่ายอธิบายเหตุผลที่เรายอมรับได้",
      dialects: {
        th: "ก็จริงอย่างที่คุณว่าครับ โอเคเลย",
        isan: "เออ กะแม่นความเจ้าอยู่ โอเคเลยเด้อ",
        north: "เออ ก่อแต๊อย่างตั๋วว่าเน้อ โอเคเลย",
        south: "เออ ก็จริงของแกนะ โอเคเข้าใจเลยเหอ"
      }
    },
    {
      id: "expr-en-24",
      phrase: "Just give me a shout.",
      phoneticTh: "จัสท์ กิฟ มี อะ เชาท์",
      meaningTh: "มีอะไรให้ช่วยก็เรียกได้เลยนะ",
      contextTh: "ใช้แสดงความมีน้ำใจพร้อมช่วยเหลือเพื่อนร่วมงาน",
      dialects: {
        th: "ถ้ามีอะไรให้ช่วยทักมาบอกได้เลยนะครับ",
        isan: "มีหยังให้ซ่อยกะเอิ้นมาโลดเด้อ บ่ต้องเกรงใจ",
        north: "ถ้ามีอะหยังหื้อจ้วยก็ฮ้องบอกได้เลยเน้อ",
        south: "ถ้ามีไหรให้ช่วยก็ตะโกนเรียกมาเลยนะเหอ"
      }
    }
  ];

  var DAILY_EXPRESSIONS_ZH = [
    {
      id: "expr-zh-1",
      phrase: "没问题！",
      pinyin: "Méi wèntí!",
      phoneticTh: "เหมย เวิ่น-ถี!",
      meaningTh: "ไม่มีปัญหาเลย!",
      contextTh: "ใช้ตอบตกลงหรือตอบรับคำขอบคุณแบบคนจีนแท้ๆ",
      dialects: {
        th: "ไม่มีปัญหาเลยครับ จัดให้ได้",
        isan: "บ่มีปัญหาเลยเด้อ จัดให้โลด",
        north: "บ่มีปัญหาเลยเน้อ จัดหื้อได้",
        south: "ไม่พรือเลยเหอ จัดให้ได้"
      }
    },
    {
      id: "expr-zh-2",
      phrase: "太好吃了！",
      pinyin: "Tài hǎochī le!",
      phoneticTh: "ไท่ ห่าว-ชือ เลอะ!",
      meaningTh: "อร่อยมากเลย!",
      contextTh: "ใช้ชมอาหารเวลาไปกินร้านอาหารจีน",
      dialects: {
        th: "อร่อยมากเลยครับ ติดใจสุดๆ",
        isan: "แซ่บคักอีหลีเด้อ กินจนลืมอิ่ม!",
        north: "ลำแต๊ๆ เลยเน้อ อร่อยขนาด!",
        south: "หรอยจังหู! อร่อยแรงเลยเหอ!"
      }
    },
    {
      id: "expr-zh-3",
      phrase: "真的吗？",
      pinyin: "Zhēn de ma?",
      phoneticTh: "เจิน เตอะ มะ?",
      meaningTh: "จริงเหรอ?",
      contextTh: "ใช้เวลาประหลาดใจหรือถามย้ำด้วยความตื่นเต้น",
      dialects: {
        th: "จริงเหรอครับเนี่ย ไม่น่าเชื่อ!",
        isan: "อีหลีติ๊! เว่าเล่นหรือเว่าจริงเด้อ!",
        north: "แต้ก๋าเนี่ย! บ่เจื้อหูเลย!",
        south: "จริงหม้ายเหอ! เอาจริงดิ!"
      }
    },
    {
      id: "expr-zh-4",
      phrase: "慢慢来。",
      pinyin: "Mànman lái.",
      phoneticTh: "ม่าน-ม่าน ไหล",
      meaningTh: "ค่อยๆ ทำ ไม่ต้องรีบ",
      contextTh: "ใช้ให้กำลังใจหรือบอกอีกฝ่ายว่าไม่ต้องรีบร้อน",
      dialects: {
        th: "ค่อยๆ ไปครับ ไม่ต้องรีบนะ",
        isan: "ค่อยๆ เฮ็ดไปเด้อ บ่ต้องฟ้าว",
        north: "ก้อยๆ ยะไปเน้อ บ่ต้องฮีบ",
        south: "ค่อยๆ ทำไปนะ ไม่ต้องรีบเหอ"
      }
    },
    {
      id: "expr-zh-5",
      phrase: "好久不见！",
      pinyin: "Hǎojiǔ bùjiàn!",
      phoneticTh: "ห่าว-จิ่ว ปู๋-เจี้ยน!",
      meaningTh: "ไม่ได้เจอกันนานเลย!",
      contextTh: "คำทักทายสุดฮิตเวลาเจอเพื่อนเก่า",
      dialects: {
        th: "ไม่ได้เจอกันตั้งนาน สบายดีไหมครับ!",
        isan: "บ่ได้พ้อกันโดนคัก ซำบายดีบ่!",
        north: "บ่ได้ปะกั๋นเมินขนาด สบายดีก๋า!",
        south: "ไม่ได้เจอกันนานจังหู บายดีหม้าย!"
      }
    },
    {
      id: "expr-zh-6",
      phrase: "没关系。",
      pinyin: "Méi guānxi.",
      phoneticTh: "เหมย กวาน-ซิ",
      meaningTh: "ไม่เป็นไรเลย",
      contextTh: "ใช้ตอบเวลาอีกฝ่ายขอโทษเรา",
      dialects: {
        th: "ไม่เป็นไรเลยครับ สบายมาก",
        isan: "บ่เป็นหยังเลยเด้อ ซำบายมาก",
        north: "บ่เป๋นหยังเลยเน้อ สบายใจ๋ได้",
        south: "ไม่พรือเลยเหอ ไม่ต้องคิดมาก"
      }
    },
    {
      id: "expr-zh-7",
      phrase: "太贵了，便宜一点吧！",
      pinyin: "Tài guì le, piányi yīdiǎn ba!",
      phoneticTh: "ไท่ กุ้ย เลอะ, เผียน-อี้ อี-เตี่ยน ปะ!",
      meaningTh: "แพงจัง ลดหน่อยได้ไหม!",
      contextTh: "ประโยคทองเวลาช้อปปิ้งตลาดกลางคืนในจีน/ไต้หวัน",
      dialects: {
        th: "แพงไปนิดนะครับ ลดให้อีกหน่อยนะ",
        isan: "แพงโพดเด้อ ลดให้จักหน่อยแนครับ",
        north: "แปงขนาดเน้อ ลดหื้อแหมหน้อยเต๊อะ",
        south: "แพงจังหู ลดให้อีกหิดนะเหอ"
      }
    },
    {
      id: "expr-zh-8",
      phrase: "加油！",
      pinyin: "Jiāyóu!",
      phoneticTh: "เจีย-โหยว!",
      meaningTh: "สู้ๆ นะ!",
      contextTh: "ใช้เชียร์เพื่อนเวลาทำงาน สอบ หรือฝึกภาษา",
      dialects: {
        th: "สู้ๆ นะครับ เต็มที่เลย!",
        isan: "สู้ๆ เด้อพี่น้อง ลุยให้เต็มที่!",
        north: "สู้ๆ เน้อปี่น้อง เต็มตี้เลย!",
        south: "สู้ๆ นะเหอ ลุยให้เต็มที่เลย!"
      }
    },
    {
      id: "expr-zh-9",
      phrase: "请再说一遍。",
      pinyin: "Qǐng zài shuō yībiàn.",
      phoneticTh: "ฉิ่ง ไจ้ ซัว อี-เปี้ยน",
      meaningTh: "กรุณาพูดซ้ำอีกครั้งครับ",
      contextTh: "ใช้เวลาฟังคนจีนพูดเร็วเกินไป",
      dialects: {
        th: "รบกวนพูดซ้ำอีกทีได้ไหมครับ",
        isan: "ซ่อยเว่าอีกเทื่อแนเด้อ ฟังบ่ทัน",
        north: "จ้วยอู้แหมกำเน้อ ฟังบ่ตัน",
        south: "ช่วยแหลงอีกทีนะ ฟังไม่ทันเหอ"
      }
    },
    {
      id: "expr-zh-10",
      phrase: "我明白了！",
      pinyin: "Wǒ míngbai le!",
      phoneticTh: "หว่อ หมิง-ไป๋ เลอะ!",
      meaningTh: "ฉันเข้าใจแล้ว!",
      contextTh: "ใช้ตอนร้องอ๋อเข้าใจสิ่งที่อีกฝ่ายอธิบาย",
      dialects: {
        th: "อ๋อ เข้าใจแจ่มแจ้งเลยครับ!",
        isan: "อ๋อ เข้าใจคักแล้วเด้อ!",
        north: "อ๋อ เข้าใจ๋แจ่มเลยเน้อ!",
        south: "อ๋อ เข้าใจชัดแล้วเหอ!"
      }
    },
    {
      id: "expr-zh-11",
      phrase: "这也太香了吧！",
      pinyin: "Zhè yě tài xiāng le ba!",
      phoneticTh: "เจ้อ เหย่ ไท่ เซียง เลอะ ปะ!",
      meaningTh: "อันนี้หอมอร่อยสุดๆ ไปเลย!",
      contextTh: "คำชมอาหารระดับเจ้าของภาษาที่คนจีนใช้บ่อยกว่า 很好吃",
      dialects: {
        th: "โอ้โห จานนี้หอมน่ากินสุดๆ เลยครับ!",
        isan: "ป๊าดโธ่ แซ่บหอมคักอีหลีเด้อ!",
        north: "โอ้โห ลำแต๊ลำว่า หอมขนาดเลยเน้อ!",
        south: "อัยยะ หอมหรอยแรงจังหูเลยเหอ!"
      }
    },
    {
      id: "expr-zh-12",
      phrase: "包在我身上！",
      pinyin: "Bāo zài wǒ shēnshang!",
      phoneticTh: "เปา ไจ้ หว่อ เซิน-ซ่าง!",
      meaningTh: "ปล่อยให้เป็นหน้าที่ฉันเอง!",
      contextTh: "ใช้รับปากช่วยเพื่อนอย่างมั่นใจเต็มร้อย",
      dialects: {
        th: "ไว้ใจได้เลยครับ เดี๋ยวผมจัดการให้เอง!",
        isan: "ซำบายใจได้ ถิ่มไว้กับข่อยโลดเด้อ!",
        north: "บ่ต้องห่วงเน้อ ไว้ใจ๋ข้าเจ้าได้เลย!",
        south: "สบายใจได้ ปล่อยให้เราจัดการเองเหอ!"
      }
    },
    {
      id: "expr-zh-13",
      phrase: "老板，便宜点儿呗！",
      pinyin: "Lǎobǎn, piányi diǎnr bei!",
      phoneticTh: "เหล่า-ป่าน เผียน-อี้ เตี่ยนร์ เปย!",
      meaningTh: "เถ้าแก่ ลดราคาให้หน่อยสิ!",
      contextTh: "ประโยคต่อราคาสุดน่ารักเวลาเดินชอปปิงตลาดนัดที่จีน",
      dialects: {
        th: "เถ้าแก่ครับ ลดให้อีกนิดนึงนะค้าบ",
        isan: "เถ้าแก่เอ้ย หลุดราคาให้แนจักหน่อยเถาะ",
        north: "ป้อเลี้ยงครับ ลดหื้อแหมหน้อยเต๊อะเน้อ",
        south: "เถ้าแก่เหอ ลดราคาให้หิดนึงนะ"
      }
    },
    {
      id: "expr-zh-14",
      phrase: "麻烦少糖去冰。",
      pinyin: "Máfan shǎotáng qùbīng.",
      phoneticTh: "หมา-ฝาน เส่า-ถัง ชวี่-ปิง",
      meaningTh: "รบกวนขอหวานน้อย ไม่ใส่น้ำแข็งครับ",
      contextTh: "สูตรสั่งชานมไข่มุกและกาแฟในจีนที่พูดทีเดียวพนักงานเข้าใจทันที",
      dialects: {
        th: "รบกวนขอหวานน้อย ไม่ใส่น้ำแข็งนะครับ",
        isan: "ขอหวานหน่อยๆ บ่ใส่น้ำแข็งเด้อครับ",
        north: "ขอหวานหน้อย บ่ใส่น้ำแข็งเน้อครับ",
        south: "ขอหวานหิดเดียว ไม่ใส่น้ำแข็งนะเหอ"
      }
    },
    {
      id: "expr-zh-15",
      phrase: "可以扫码支付吗？",
      pinyin: "Kěyǐ sǎomǎ zhīfù ma?",
      phoneticTh: "เขอ-อี่ เส่า-หม่า จือ-ฟู่ มะ?",
      meaningTh: "สแกน QR จ่ายเงินได้ไหมครับ?",
      contextTh: "ประโยคต้องใช้ทุกร้านเวลาไปเที่ยวเมืองจีนยุคไร้เงินสด",
      dialects: {
        th: "สแกนจ่ายเงินตรงนี้ได้เลยไหมครับ?",
        isan: "สแกนจ่ายได้บ่ครับ?",
        north: "สแกนจ่ายเงินได้ก๋าครับ?",
        south: "สแกนจ่ายตังค์ได้หม้ายครับ?"
      }
    },
    {
      id: "expr-zh-16",
      phrase: "不好意思，能说慢一点儿吗？",
      pinyin: "Bù hǎoyìsi, néng shuō màn yìdiǎnr ma?",
      phoneticTh: "ปู้ ห่าว-อี้-ซือ เหนิง ซัว ม่าน อี้-เตี่ยนร์ มะ?",
      meaningTh: "ขอโทษนะ ช่วยพูดช้าลงหน่อยได้ไหม?",
      contextTh: "ประโยคช่วยชีวิตอันดับ 1 เวลาคุยกับคนจีนที่พูดรัวเร็ว",
      dialects: {
        th: "ขอโทษนะครับ รบกวนช่วยพูดช้าลงอีกนิดได้ไหม",
        isan: "ขอโทษเด้อ ซ่อยเว่าซ้าๆ แนจักหน่อยได้บ่",
        north: "ขอสุมาเต๊อะ จ้วยอู้จ้าๆ แหมหน้อยได้ก๋า",
        south: "ขอโทษนะ ช่วยแหลงช้าๆ หิดนึงได้หม้าย"
      }
    },
    {
      id: "expr-zh-17",
      phrase: "今天我请客！",
      pinyin: "Jīntiān wǒ qǐngkè!",
      phoneticTh: "จิน-เทียน หว่อ ฉิ่ง-เค่อ!",
      meaningTh: "วันนี้ฉันเลี้ยงเอง!",
      contextTh: "ใช้โชว์ความใจกว้างเวลาไปทานข้าวกับเพื่อนคนจีน",
      dialects: {
        th: "มื้อนี้ผมขอเป็นเจ้ามือเลี้ยงเองครับ!",
        isan: "มื้อนี้ข่อยเป็นเจ้ามือเลี้ยงเองเด้อ!",
        north: "มื้อนี้ข้าเจ้าเลี้ยงเองเน้อ กิ๋นหื้ออิ่มเลย!",
        south: "มื้อนี้เราเลี้ยงเองเหอ สั่งเต็มที่เลย!"
      }
    },
    {
      id: "expr-zh-18",
      phrase: "回头聊！",
      pinyin: "Huítóu liáo!",
      phoneticTh: "หุย-โถว เหลียว!",
      meaningTh: "ไว้ค่อยคุยกันนะ!",
      contextTh: "คำบอกลาสั้นๆ สไตล์คนจีนในแชต WeChat เวลากำลังจะไปทำธุระ",
      dialects: {
        th: "ไว้เดี๋ยวค่อยคุยกันต่อนะครับ!",
        isan: "เดี๋ยวค่อยเว่ากันใหม่เด้อ!",
        north: "เดี๋ยวค่อยอู้กั๋นแหมเน้อ!",
        south: "เดี๋ยวค่อยแหลงกันใหม่นะเหอ!"
      }
    },
    {
      id: "expr-zh-19",
      phrase: "辛苦了！",
      pinyin: "Xīnkǔ le!",
      phoneticTh: "ซิน-ขู่ เลอะ!",
      meaningTh: "เหนื่อยหน่อยนะ! ขอบคุณที่ทุ่มเท!",
      contextTh: "คำพูดทรงพลังที่คนจีนใช้ทักทายและขอบคุณเพื่อนร่วมงานหรือไรเดอร์",
      dialects: {
        th: "เหนื่อยหน่อยนะครับ ขอบคุณมากเลย!",
        isan: "เมื่อยบ่เด้อ ขอบคุณหลายๆ ที่ซ่อยกัน!",
        north: "อิดก่อเน้อ ขอบคุณนักๆ ที่จ้วยกั๋น!",
        south: "เหนื่อยหม้ายเหอ ขอบคุณจังหูเลยนะ!"
      }
    },
    {
      id: "expr-zh-20",
      phrase: "太给力了！",
      pinyin: "Tài gěilì le!",
      phoneticTh: "ไท่ เก่ย-ลี่ เลอะ!",
      meaningTh: "เจ๋งสุดๆ / ช่วยได้เยอะมาก!",
      contextTh: "คำชมสุดฮิตเวลาใครสักคนช่วยแก้ปัญหาให้เราได้แบบทันใจ",
      dialects: {
        th: "สุดยอดมากครับ ช่วยได้เยอะจริงๆ!",
        isan: "คักหลาย ซ่อยได้หลายอีหลีเด้อ!",
        north: "สุดยอดขนาด จ้วยได้นักแต๊ๆ เน้อ!",
        south: "หรอยแรง ช่วยได้เยอะจังหูเลยเหอ!"
      }
    },
    {
      id: "expr-zh-21",
      phrase: "不着急，慢慢来。",
      pinyin: "Bù zháojí, mànman lái.",
      phoneticTh: "ปู้ เจา-จี๋ ม่าน-ม่าน ไหล",
      meaningTh: "ไม่ต้องรีบนะ ค่อยๆ ทำไป",
      contextTh: "ใช้พูดปลอบใจให้คนรอบข้างไม่กดดัน",
      dialects: {
        th: "ไม่ต้องรีบนะครับ ค่อยๆ ทำไปทีละขั้น",
        isan: "บ่ต้องฟ้าวเด้อ ค่อยๆ เฮ็ดไป",
        north: "บ่ต้องฮีบเน้อ ก้อยๆ ยะไปเต๊อะ",
        south: "ไม่ต้องรีบนะ ค่อยๆ ทำไปเรื่อยๆ เหอ"
      }
    },
    {
      id: "expr-zh-22",
      phrase: "真巧啊！",
      pinyin: "Zhēn qiǎo a!",
      phoneticTh: "เจิน เฉี่ยว อะ!",
      meaningTh: "บังเอิญจังเลย!",
      contextTh: "ใช้ทักเวลาเดินชนหรือเจอคนรู้จักโดยบังเอิญข้างนอก",
      dialects: {
        th: "บังเอิญจังเลยครับ มาเจอกันตรงนี้ได้!",
        isan: "บังเอิญคัก มาพ้อกันอยู่หม่องนี้ได้จั่งได๋!",
        north: "บังเอิญแต๊ๆ มาปะกั๋นตางอี้ได้จะได!",
        south: "บังเอิญจังหู มาเจอกันตรงนี้ได้ไงเหอ!"
      }
    },
    {
      id: "expr-zh-23",
      phrase: "麻烦帮我打包一下。",
      pinyin: "Máfan bāng wǒ dǎbāo yíxià.",
      phoneticTh: "หมา-ฝาน ปัง หว่อ ต่า-เปา อี๋-เซี่ย",
      meaningTh: "รบกวนช่วยห่ออาหารกลับบ้านให้หน่อยครับ",
      contextTh: "ใช้ตอนกินอาหารที่ร้านไม่หมดแล้วอยากห่อกลับบ้าน",
      dialects: {
        th: "รบกวนช่วยห่อที่เหลือกลับบ้านให้หน่อยนะครับ",
        isan: "ซ่อยห่อเมือบ้านให้แนเด้อครับ",
        north: "จ้วยห่อปิ๊กบ้านหื้อแหมกำเน้อครับ",
        south: "ช่วยห่อหลบบ้านให้ทีนะเหอ"
      }
    },
    {
      id: "expr-zh-24",
      phrase: "咱们不见不散！",
      pinyin: "Zánmen bú jiàn bú sàn!",
      phoneticTh: "จ๋าน-เมิน ปู๋ เจี้ยน ปู๋ ซ่าน!",
      meaningTh: "เจอกันแน่นอน ห้ามเบี้ยวนะ!",
      contextTh: "ใช้คอนเฟิร์มนัดสำคัญกับเพื่อนสนิทแบบน่ารักเป็นกันเอง",
      dialects: {
        th: "แล้วเจอกันตามนัดแน่นอน ห้ามเทนะครับ!",
        isan: "พ้อกันแน่นอนเด้อ ห้ามเทกันเด็ดขาด!",
        north: "ปะกั๋นแน่นอนเน้อ บ่หื้อเบี้ยวกั๋นเน้อ!",
        south: "เจอกันแน่นอนเหอ อย่าเบี้ยวนะ!"
      }
    }
  ];

  function getDailyExpression(targetLang, offset) {
    var list = targetLang === "zh" ? DAILY_EXPRESSIONS_ZH : DAILY_EXPRESSIONS_EN;
    var dayIdx = Math.floor(Date.now() / 86400000);
    var idx = ((dayIdx + (offset || 0)) % list.length + list.length) % list.length;
    return list[idx];
  }

  // =========================================================================
  // 3. SPEAK TEMPLATES / CHUNKING (สูตรลัดสลับคำพูดจริงในหน้าเอาตัวรอด)
  // =========================================================================
  var SPEAK_TEMPLATES_EN = [
    {
      id: "tpl-en-order",
      title: "สั่งอาหาร / เครื่องดื่มแบบสุภาพ",
      prefix: "Can I get ",
      suffix: ", please?",
      prefixPh: "แคน ไอ เก็ท ",
      suffixPh: ", พลีส?",
      meaningPrefix: "ขอรับ ",
      meaningSuffix: " หน่อยครับ",
      slots: [
        { word: "an iced coffee", ph: "แอน ไอซ์ คอฟ-ฟี่", th: "กาแฟเย็น 1 แก้ว" },
        { word: "some water", ph: "ซัม วอ-เทอร์", th: "น้ำเปล่า" },
        { word: "the menu", ph: "เดอะ เม-นู", th: "เมนูอาหาร" },
        { word: "the bill", ph: "เดอะ บิล", th: "เช็กบิล" }
      ]
    },
    {
      id: "tpl-en-price",
      title: "ถามราคาเวลาช้อปปิ้ง",
      prefix: "How much is ",
      suffix: "?",
      prefixPh: "ฮาว มัช อิส ",
      suffixPh: "?",
      meaningPrefix: "",
      meaningSuffix: " ราคาเท่าไหร่ครับ?",
      slots: [
        { word: "this shirt", ph: "ดิส เชิร์ต", th: "เสื้อตัวนี้" },
        { word: "that bag", ph: "แดท แบ็ก", th: "กระเป๋าใบนั้น" },
        { word: "a ticket", ph: "อะ ทิค-เก็ท", th: "ตั๋ว 1 ใบ" },
        { word: "this one", ph: "ดิส วัน", th: "อันนี้" }
      ]
    },
    {
      id: "tpl-en-way",
      title: "ถามทางเวลาหลงทาง / ท่องเที่ยว",
      prefix: "Excuse me, where is ",
      suffix: "?",
      prefixPh: "เอ็กซ์-คิวส์ มี, แวร์ อิส ",
      suffixPh: "?",
      meaningPrefix: "ขอโทษครับ ",
      meaningSuffix: " อยู่ที่ไหนครับ?",
      slots: [
        { word: "the restroom", ph: "เดอะ เรสท์-รูม", th: "ห้องน้ำ" },
        { word: "the train station", ph: "เดอะ เทรน สเต-ชัน", th: "สถานีรถไฟ" },
        { word: "the exit", ph: "ดิ เอ็ก-ซิท", th: "ทางออก" },
        { word: "the hotel", ph: "เดอะ โฮ-เทล", th: "โรงแรม" }
      ]
    },
    {
      id: "tpl-en-need",
      title: "บอกความต้องการทันที",
      prefix: "I am looking for ",
      suffix: ".",
      prefixPh: "แอม ลุค-กิ้ง ฟอร์ ",
      suffixPh: "",
      meaningPrefix: "ฉันกำลังมองหา ",
      meaningSuffix: " อยู่ครับ",
      slots: [
        { word: "a pharmacy", ph: "อะ ฟาร์-มะ-ซี่", th: "ร้านขายยา" },
        { word: "a quiet cafe", ph: "อะ ไคว-เอ็ท คา-เฟ่", th: "คาเฟ่เงียบๆ" },
        { word: "size medium", ph: "ไซส์ มี-เดียม", th: "ไซส์ M" },
        { word: "a taxi", ph: "อะ แท็ก-ซี่", th: "รถแท็กซี่" }
      ]
    },
    {
      id: "tpl-en-polite",
      title: "ขอความช่วยเหลือแบบสุภาพสุดๆ",
      prefix: "Could you help me ",
      suffix: ", please?",
      prefixPh: "คุด ยู เฮลพ์ มี ",
      suffixPh: ", พลีส?",
      meaningPrefix: "รบกวนช่วยฉัน ",
      meaningSuffix: " หน่อยได้ไหมครับ?",
      slots: [
        { word: "take a photo", ph: "เทค อะ โฟ-โท", th: "ถ่ายรูปสักรูป" },
        { word: "find this address", ph: "ไฟนด์ ดิส แอด-เดรส", th: "หาที่อยู่นี้" },
        { word: "carry this bag", ph: "แค-รี่ ดิส แบ็ก", th: "ยกกระเป๋าใบนี้" },
        { word: "call a taxi", ph: "คอล อะ แท็ก-ซี่", th: "เรียกแท็กซี่" }
      ]
    },
    {
      id: "tpl-en-work",
      title: "คุยงาน & ประชุมออนไลน์แบบโปร",
      prefix: "Let me ",
      suffix: " and get back to you.",
      prefixPh: "เล็ท มี ",
      suffixPh: " แอนด์ เก็ท แบ็ก ทู ยู",
      meaningPrefix: "เดี๋ยวขอฉัน ",
      meaningSuffix: " แล้วจะรีบแจ้งกลับนะครับ",
      slots: [
        { word: "check with my team", ph: "เช็ค วิธ มาย ทีม", th: "เช็กกับทีมก่อน" },
        { word: "review the file", ph: "รี-วิว เดอะ ไฟล์", th: "ตรวจไฟล์เอกสารก่อน" },
        { word: "confirm the date", ph: "คอน-เฟิร์ม เดอะ เดท", th: "ยืนยันวันเวลาก่อน" },
        { word: "double check the price", ph: "ดับ-เบิล เช็ค เดอะ ไพรซ์", th: "เช็กราคาให้ชัวร์ก่อน" }
      ]
    },
    {
      id: "tpl-en-prefer",
      title: "บอกระดับความชอบ / สั่งปรับแต่ง",
      prefix: "I would prefer ",
      suffix: ", if possible.",
      prefixPh: "ไอ วูด พรี-เฟอร์ ",
      suffixPh: ", อิฟ พอซ-ซิ-เบิล",
      meaningPrefix: "ฉันขอแบบ ",
      meaningSuffix: " ถ้าเป็นไปได้นะครับ",
      slots: [
        { word: "a window seat", ph: "อะ วิน-โดว์ ซีท", th: "ที่นั่งริมหน้าต่าง" },
        { word: "less sugar", ph: "เลส ชู-การ์", th: "หวานน้อย" },
        { word: "a quiet room", ph: "อะ ไคว-เอ็ท รูม", th: "ห้องเงียบๆ" },
        { word: "no spicy sauce", ph: "โน สไป-ซี่ ซอส", th: "ไม่ใส่ซอสเผ็ด" }
      ]
    },
    {
      id: "tpl-en-sorry",
      title: "ขอโทษและขอให้พูดช้าลงอย่างมั่นใจ",
      prefix: "Sorry, could you ",
      suffix: "?",
      prefixPh: "ซอ-รี่, คุด ยู ",
      suffixPh: "?",
      meaningPrefix: "ขอโทษนะครับ ช่วย ",
      meaningSuffix: " ได้ไหมครับ?",
      slots: [
        { word: "say that again", ph: "เซย์ แดท อะ-เกน", th: "พูดอีกรอบ" },
        { word: "speak a bit slower", ph: "สพีค อะ บิท สโลว-เออร์", th: "พูดช้าลงหน่อย" },
        { word: "write it down", ph: "ไรท์ อิท ดาวน์", th: "เขียนให้ดูหน่อย" },
        { word: "spell your name", ph: "สเปล ยัวร์ เนม", th: "สะกดชื่อให้หน่อย" }
      ]
    }
  ];

  var SPEAK_TEMPLATES_ZH = [
    {
      id: "tpl-zh-order",
      title: "สั่งเครื่องดื่ม / อาหารภาษาจีน",
      prefix: "我要",
      suffix: "，谢谢。",
      prefixPy: "Wǒ yào ",
      suffixPy: ", xièxie.",
      prefixPh: "หว่อ เย่า ",
      suffixPh: ", เซี่ย-เซี่ย",
      meaningPrefix: "ฉันขอเอา ",
      meaningSuffix: " ขอบคุณครับ",
      slots: [
        { word: "一杯奶茶", py: "yī bēi nǎichá", ph: "อี เปย ไหน่-ฉา", th: "ชานม 1 แก้ว" },
        { word: "一杯冰咖啡", py: "yī bēi bīng kāfēi", ph: "อี เปย ปิง คา-เฟย", th: "กาแฟเย็น 1 แก้ว" },
        { word: "一瓶水", py: "yī píng shuǐ", ph: "อี ผิง สุ่ย", th: "น้ำดื่ม 1 ขวด" },
        { word: "菜单", py: "càidān", ph: "ไช่-ตาน", th: "เมนูอาหาร" }
      ]
    },
    {
      id: "tpl-zh-where",
      title: "ถามทางแบบสุภาพในจีน",
      prefix: "请问，",
      suffix: "在哪里？",
      prefixPy: "Qǐngwèn, ",
      suffixPy: " zài nǎlǐ?",
      prefixPh: "ฉิ่ง-เวิ่น, ",
      suffixPh: " ไจ้ หนา-หลี่?",
      meaningPrefix: "ขอถามหน่อยครับ ",
      meaningSuffix: " อยู่ที่ไหนครับ?",
      slots: [
        { word: "洗手间", py: "xǐshǒujiān", ph: "สี-โส่ว-เจียน", th: "ห้องน้ำ" },
        { word: "地铁站", py: "dìtiězhàn", ph: "ตี้-เถี่ย-จ้าน", th: "สถานีรถไฟใต้ดิน" },
        { word: "机场", py: "jīchǎng", ph: "จี-ฉ่าง", th: "สนามบิน" },
        { word: "酒店", py: "jiǔdiàn", ph: "จิ่ว-เตี้ยน", th: "โรงแรม" }
      ]
    },
    {
      id: "tpl-zh-price",
      title: "ถามราคาเวลาช้อปปิ้ง",
      prefix: "请问，",
      suffix: "多少钱？",
      prefixPy: "Qǐngwèn, ",
      suffixPy: " duōshao qián?",
      prefixPh: "ฉิ่ง-เวิ่น, ",
      suffixPh: " ตัว-เส่า เฉียน?",
      meaningPrefix: "ขอถามหน่อย ",
      meaningSuffix: " ราคาเท่าไหร่ครับ?",
      slots: [
        { word: "这个", py: "zhège", ph: "เจ้อ-เกอะ", th: "อันนี้" },
        { word: "这件衣服", py: "zhè jiàn yīfu", ph: "เจ้อ เจี้ยน อี-ฝุ", th: "เสื้อตัวนี้" },
        { word: "门票", py: "ménpiào", ph: "เหมิน-เพี่ยว", th: "ตั๋วเข้าชม" },
        { word: "一共", py: "yīgòng", ph: "อี-ก้ง", th: "ทั้งหมดรวมกัน" }
      ]
    },
    {
      id: "tpl-zh-want",
      title: "บอกสถานที่ที่อยากไป (ขึ้นแท็กซี่)",
      prefix: "我想去",
      suffix: "。",
      prefixPy: "Wǒ xiǎng qù ",
      suffixPy: ".",
      prefixPh: "หว่อ เสี่ยง ชวี่ ",
      suffixPh: "",
      meaningPrefix: "ฉันอยากไป ",
      meaningSuffix: "",
      slots: [
        { word: "夜市", py: "yèshì", ph: "เย่-ซื่อ", th: "ตลาดกลางคืน" },
        { word: "火车站", py: "huǒchēzhàn", ph: "หั่ว-เชอ-จ้าน", th: "สถานีรถไฟ" },
        { word: "药店", py: "yàodiàn", ph: "เย่า-เตี้ยน", th: "ร้านขายยา" },
        { word: "市中心", py: "shìzhōngxīn", ph: "ซื่อ-จง-ซิน", th: "ใจกลางเมือง" }
      ]
    },
    {
      id: "tpl-zh-help",
      title: "ขอให้คนจีนช่วยแบบน่ารักสุภาพ",
      prefix: "麻烦帮我",
      suffix: "，谢谢！",
      prefixPy: "Máfan bāng wǒ ",
      suffixPy: ", xièxie!",
      prefixPh: "หมา-ฝาน ปัง หว่อ ",
      suffixPh: ", เซี่ย-เซี่ย!",
      meaningPrefix: "รบกวนช่วยฉัน ",
      meaningSuffix: " ขอบคุณมากครับ!",
      slots: [
        { word: "拍张照片", py: "pāi zhāng zhàopiàn", ph: "ไพ จาง เจ้า-เพี่ยน", th: "ถ่ายรูปสักรูป" },
        { word: "打包一下", py: "dǎbāo yíxià", ph: "ต่า-เปา อี๋-เซี่ย", th: "ห่อกลับบ้านหน่อย" },
        { word: "叫辆出租车", py: "jiào liàng chūzūchē", ph: "เจี้ยว เลี่ยง ชู-จู-เชอ", th: "เรียกแท็กซี่ให้หน่อย" },
        { word: "加热一下", py: "jiārè yíxià", ph: "เจีย-เย่อ อี๋-เซี่ย", th: "อุ่นอาหารให้หน่อย" }
      ]
    },
    {
      id: "tpl-zh-can",
      title: "ถามขออนุญาต / เช็กว่าทำได้ไหม",
      prefix: "请问，可以",
      suffix: "吗？",
      prefixPy: "Qǐngwèn, kěyǐ ",
      suffixPy: " ma?",
      prefixPh: "ฉิ่ง-เวิ่น, เข่อ-อี่ ",
      suffixPh: " มะ?",
      meaningPrefix: "ขอโทษนะครับ สามารถ ",
      meaningSuffix: " ได้ไหมครับ?",
      slots: [
        { word: "扫码支付", py: "sǎomǎ zhīfù", ph: "เส่า-หม่า จือ-ฟู่", th: "สแกนจ่ายเงิน" },
        { word: "试穿一下", py: "shìchuān yíxià", ph: "ซื่อ-ชวน อี๋-เซี่ย", th: "ลองสวมดูหน่อย" },
        { word: "在这里拍照", py: "zài zhèlǐ pāizhào", ph: "ไจ้ เจ้อ-หลี่ ไพ-เจ้า", th: "ถ่ายรูปตรงนี้" },
        { word: "寄存行李", py: "jìcún xíngli", ph: "จี้-ฉุน สิง-หลี่", th: "ฝากกระเป๋าเดินทาง" }
      ]
    },
    {
      id: "tpl-zh-adjust",
      title: "สั่งปรับรสชาติอาหาร / เครื่องดื่ม",
      prefix: "不好意思，麻烦",
      suffix: "。",
      prefixPy: "Bù hǎoyìsi, máfan ",
      suffixPy: ".",
      prefixPh: "ปู้ ห่าว-อี้-ซือ, หมา-ฝาน ",
      suffixPh: "",
      meaningPrefix: "ขอโทษนะครับ รบกวนขอแบบ ",
      meaningSuffix: "",
      slots: [
        { word: "少糖去冰", py: "shǎotáng qùbīng", ph: "เส่า-ถัง ชวี่-ปิง", th: "หวานน้อยไม่ใส่น้ำแข็ง" },
        { word: "不要辣", py: "búyào là", ph: "ปู๋-เย่า ล่า", th: "ไม่ใส่พริกเลย" },
        { word: "微辣就好", py: "wēilà jiù hǎo", ph: "เวย-ล่า จิ้ว ห่าว", th: "เผ็ดน้อยก็พอ" },
        { word: "不要香菜", py: "búyào xiāngcài", ph: "ปู๋-เย่า เซียง-ไช่", th: "ไม่ใส่ผักชี" }
      ]
    },
    {
      id: "tpl-zh-hotel",
      title: "สื่อสารกับโรงแรมในจีน",
      prefix: "你好，我想",
      suffix: "。",
      prefixPy: "Nǐ hǎo, wǒ xiǎng ",
      suffixPy: ".",
      prefixPh: "หนี ห่าว, หว่อ เสี่ยง ",
      suffixPh: "",
      meaningPrefix: "สวัสดีครับ ฉันต้องการ ",
      meaningSuffix: "",
      slots: [
        { word: "办理入住", py: "bànlǐ rùzhù", ph: "ปั้น-หลี่ ยู่-จู้", th: "เช็กอินเข้าพัก" },
        { word: "延迟退房", py: "yánchí tuìfáng", ph: "เหยียน-ฉือ ทุ่ย-ฝาง", th: "ขอเช็กเอาต์เลท" },
        { word: "问一下Wi-Fi密码", py: "wèn yíxià Wi-Fi mìmǎ", ph: "เวิ่น อี๋-เซี่ย ไวไฟ มี่-หม่า", th: "ถามรหัส Wi-Fi" },
        { word: "再要一张房卡", py: "zài yào yì zhāng fángkǎ", ph: "ไจ้ เย่า อี้ จาง ฝาง-ข่า", th: "ขอคีย์การ์ดเพิ่ม 1 ใบ" }
      ]
    }
  ];

  function renderSpeakTemplates(containerEl, opts) {
    if (!containerEl) return;
    var isZh = Boolean(opts && opts.isZh);
    var hidePhonetics = Boolean(opts && opts.hidePhonetics);
    var onSpeak = opts && opts.onSpeak;
    var list = isZh ? SPEAK_TEMPLATES_ZH : SPEAK_TEMPLATES_EN;

    containerEl.innerHTML = "";
    list.forEach(function (tpl) {
      var activeIdx = 0;
      var card = document.createElement("div");
      card.className = "speak-tpl-card";

      var head = document.createElement("div");
      head.className = "speak-tpl-head";
      head.innerHTML =
        '<span class="speak-tpl-badge">สูตรลัดสลับคำ</span>' +
        "<strong>" + escapeHtml(tpl.title) + "</strong>";

      var preview = document.createElement("div");
      preview.className = "speak-tpl-preview";

      var chipsRow = document.createElement("div");
      chipsRow.className = "speak-tpl-chips";

      var actions = document.createElement("div");
      actions.className = "speak-tpl-actions";

      var btnNormal = document.createElement("button");
      btnNormal.type = "button";
      btnNormal.className = "btn btn-secondary btn-xs";
      btnNormal.textContent = "ฟังเสียง";

      var btnSlow = document.createElement("button");
      btnSlow.type = "button";
      btnSlow.className = "btn btn-outline btn-xs";
      btnSlow.textContent = "ฟังช้าๆ";

      var getFullSentence = function () {
        var s = tpl.slots[activeIdx] || tpl.slots[0];
        return tpl.prefix + s.word + tpl.suffix;
      };

      var updatePreview = function () {
        var s = tpl.slots[activeIdx] || tpl.slots[0];
        var fullPy = tpl.prefixPy ? (tpl.prefixPy + (s.py || "") + (tpl.suffixPy || "")) : "";
        var fullPh = (tpl.prefixPh || "") + (s.ph || "") + (tpl.suffixPh || "");
        var fullTh = (tpl.meaningPrefix || "") + (s.th || "") + (tpl.meaningSuffix || "");
        preview.innerHTML =
          '<div class="speak-tpl-sentence">' +
          escapeHtml(tpl.prefix) +
          '<span class="speak-tpl-slot">' + escapeHtml(s.word) + "</span>" +
          escapeHtml(tpl.suffix) +
          "</div>" +
          (fullPy ? '<div class="speak-tpl-pinyin">' + escapeHtml(fullPy) + "</div>" : "") +
          (hidePhonetics ? "" : '<div class="speak-tpl-ph">คำอ่าน: ' + escapeHtml(fullPh) + "</div>") +
          '<div class="speak-tpl-th">' + escapeHtml(fullTh) + "</div>";
      };

      tpl.slots.forEach(function (slot, idx) {
        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "speak-tpl-chip" + (idx === 0 ? " is-active" : "");
        chip.textContent = slot.th;
        chip.addEventListener("click", function () {
          activeIdx = idx;
          chipsRow.querySelectorAll(".speak-tpl-chip").forEach(function (c, ci) {
            c.classList.toggle("is-active", ci === idx);
          });
          updatePreview();
          if (typeof onSpeak === "function") onSpeak(getFullSentence(), false);
        });
        chipsRow.appendChild(chip);
      });

      btnNormal.addEventListener("click", function () {
        if (typeof onSpeak === "function") onSpeak(getFullSentence(), false);
      });
      btnSlow.addEventListener("click", function () {
        if (typeof onSpeak === "function") onSpeak(getFullSentence(), true);
      });

      actions.appendChild(btnNormal);
      actions.appendChild(btnSlow);
      card.appendChild(head);
      card.appendChild(preview);
      card.appendChild(chipsRow);
      card.appendChild(actions);
      updatePreview();
      containerEl.appendChild(card);
    });
  }

  // =========================================================================
  // 4. BAKLAE SCORE (0–100) + SHAREABLE PNG RESULT CARD
  // =========================================================================
  function computeBaklaeScore(opts) {
    var mastered = Math.max(0, Number((opts && opts.masteredCount) || 0));
    var totalWords = Math.max(1, Number((opts && opts.totalWords) || 100));
    var completedCount = Math.max(0, Number((opts && opts.completedCourseLessons) || 0));
    var totalLessons = Math.max(1, Number((opts && opts.totalCourseLessons) || 30));
    var storiesDone = Math.max(0, Number((opts && opts.storiesDone) || 0));
    var totalStories = Math.max(1, Number((opts && opts.totalStories) || 5));
    var placementLevel = (opts && opts.placementLevel) || "";
    var isZh = Boolean(opts && opts.isZh);

    // Weighted curve (gentle early ramp so beginners see motivating growth)
    var vocabRatio = Math.min(1, mastered / Math.min(totalWords, isZh ? 200 : 400));
    var lessonRatio = Math.min(1, completedCount / Math.min(totalLessons, isZh ? 45 : 80));
    var storyRatio = Math.min(1, storiesDone / totalStories);
    var placementBonus = placementLevel === "advanced" ? 12 : placementLevel === "intermediate" ? 6 : 0;

    var raw = Math.round(vocabRatio * 45 + lessonRatio * 35 + storyRatio * 15 + placementBonus);
    var score = Math.max(0, Math.min(100, raw));
    if (!isZh && opts && opts.unifiedCefr && typeof opts.unifiedCefr.score === "number") {
      score = Math.max(0, Math.min(100, Math.round(opts.unifiedCefr.score)));
    }

    var tier;
    if (!isZh && opts && opts.unifiedCefr && opts.unifiedCefr.cefr) {
      var uCefr = opts.unifiedCefr.cefr;
      var uCanDo = uCefr === "B2"
        ? "สื่อสารอังกฤษได้อย่างมั่นใจทั้งท่องเที่ยว ทำงาน และแสดงความเห็น"
        : uCefr === "B1"
          ? "คุยโต้ตอบเรื่องทั่วไป ท่องเที่ยว สัมภาษณ์เบื้องต้นได้แล้ว"
          : uCefr === "A2"
            ? "ทักทาย สั่งอาหาร ถามทาง และแต่งประโยคพื้นฐานได้แล้ว"
            : uCefr === "A1"
              ? "ทักทาย แนะนำตัว และเข้าใจคำศัพท์พื้นฐานในชีวิตประจำวันแล้ว"
              : "เก็บคำศัพท์ชุดแรกและผ่านด่านเริ่มต้นเพื่ออัปคะแนนบักแหล่ได้เลย!";
      tier = { cefr: uCefr, label: opts.unifiedCefr.label || "มือใหม่พร้อมลุย", canDo: uCanDo };
    } else if (score >= 85) {
      tier = {
        cefr: isZh ? "HSK 3+" : "B2",
        label: "ระดับโปร คล่องแคล่ว",
        canDo: isZh
          ? "สื่อสารจีนกลางในชีวิตประจำวัน ทำงาน และท่องเที่ยวได้คล่อง"
          : "สื่อสารอังกฤษได้อย่างมั่นใจทั้งท่องเที่ยว ทำงาน และแสดงความเห็น"
      };
    } else if (score >= 60) {
      tier = {
        cefr: isZh ? "HSK 2–3" : "B1",
        label: "สื่อสารได้จริง",
        canDo: isZh
          ? "โต้ตอบร้านอาหาร โรงแรม ต่อราคา และเล่าเรื่องสั้นๆ ได้แล้ว"
          : "คุยโต้ตอบเรื่องทั่วไป ท่องเที่ยว สัมภาษณ์เบื้องต้นได้แล้ว"
      };
    } else if (score >= 35) {
      tier = {
        cefr: isZh ? "HSK 2" : "A2",
        label: "คล่องตัวพื้นฐาน",
        canDo: isZh
          ? "สั่งอาหาร ถามทาง ซื้อของ และอ่านพินอินพื้นฐานได้คล่อง"
          : "ทักทาย สั่งอาหาร ถามทาง และแต่งประโยคพื้นฐานได้แล้ว"
      };
    } else if (score >= 12) {
      tier = {
        cefr: isZh ? "HSK 1" : "A1",
        label: "เริ่มต้นใช้งานได้",
        canDo: isZh
          ? "ทักทาย ขอบคุณ นับเลข และแนะนำตัวภาษาจีนได้แล้ว"
          : "ทักทาย แนะนำตัว และเข้าใจคำศัพท์พื้นฐานในชีวิตประจำวันแล้ว"
      };
    } else {
      tier = {
        cefr: isZh ? "เริ่มต้น" : "A0",
        label: "มือใหม่พร้อมลุย",
        canDo: "เก็บคำศัพท์ชุดแรกและผ่านด่านเริ่มต้นเพื่ออัปคะแนนบักแหล่ได้เลย!"
      };
    }

    return {
      score: score,
      cefr: tier.cefr,
      label: tier.label,
      canDo: tier.canDo,
      mastered: mastered,
      completedCount: completedCount,
      storiesDone: storiesDone
    };
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function shareOrDownloadCanvas(canvas, filename, shareTitle, shareText) {
    return new Promise(function (resolve) {
      function fallbackDownload() {
        var dataUrl = canvas.toDataURL("image/png");
        var a = document.createElement("a");
        a.href = dataUrl;
        a.download = filename;
        a.click();
        resolve({ method: "download", dataUrl: dataUrl });
      }
      if (typeof canvas.toBlob === "function" && typeof navigator !== "undefined" && typeof navigator.share === "function" && typeof File === "function") {
        canvas.toBlob(function (blob) {
          if (!blob) { fallbackDownload(); return; }
          var file = new File([blob], filename, { type: "image/png" });
          if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
            navigator.share({
              files: [file],
              title: shareTitle || "Baklae English",
              text: shareText || ""
            }).then(function () {
              resolve({ method: "share" });
            }).catch(function (err) {
              if (err && err.name === "AbortError") resolve({ method: "cancel" });
              else fallbackDownload();
            });
          } else {
            fallbackDownload();
          }
        }, "image/png");
      } else {
        fallbackDownload();
      }
    });
  }

  function exportScoreCardPng(opts) {
    var isStory = Boolean(opts && opts.format === "story");
    return new Promise(function (resolve, reject) {
      try {
        var canvas = document.createElement("canvas");
        if (isStory) {
          canvas.width = 1080;
          canvas.height = 1920;
        } else {
          canvas.width = 840;
          canvas.height = 460;
        }
        var ctx = canvas.getContext("2d");

        if (isStory) {
          // Vertical IG Story 9:16 design (1080x1920)
          var sGrad = ctx.createLinearGradient(0, 0, 1080, 1920);
          sGrad.addColorStop(0, "#0D1117");
          sGrad.addColorStop(0.42, "#0F4C4A");
          sGrad.addColorStop(1, "#0D1117");
          ctx.fillStyle = sGrad;
          ctx.fillRect(0, 0, 1080, 1920);

          ctx.fillStyle = "rgba(45, 212, 191, 0.12)";
          ctx.beginPath();
          ctx.arc(920, 260, 280, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(140, 1660, 320, 0, Math.PI * 2);
          ctx.fill();

          // Top brand
          ctx.textAlign = "center";
          ctx.fillStyle = "#5EEAD4";
          ctx.font = '800 34px "Noto Sans Thai", sans-serif';
          ctx.fillText(opts.isZh ? "ครูสอนภาษาบักแหล่ • จีนกลาง" : "ครูสอนภาษาบักแหล่ • อังกฤษ", 540, 210);

          ctx.fillStyle = "#F1F5F9";
          ctx.font = '900 54px "Noto Sans Thai", sans-serif';
          ctx.fillText(String(opts.lessonTitle || "สรุปความก้าวหน้า"), 540, 290);

          // Center glass card
          roundRect(ctx, 84, 380, 912, 1180, 48);
          ctx.fillStyle = "rgba(22, 27, 34, 0.88)";
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = "rgba(45, 212, 191, 0.32)";
          ctx.stroke();

          // Avatar circle
          roundRect(ctx, 370, 460, 340, 340, 170);
          ctx.fillStyle = "#122926";
          ctx.fill();
          ctx.lineWidth = 8;
          ctx.strokeStyle = "#2DD4BF";
          ctx.stroke();

          // Player name & CEFR
          ctx.fillStyle = "#F1F5F9";
          ctx.font = '800 48px "Noto Sans Thai", sans-serif';
          ctx.fillText(String(opts.playerName || "ผู้เรียนบักแหล่").slice(0, 22), 540, 886);

          roundRect(ctx, 320, 922, 440, 68, 34);
          ctx.fillStyle = "rgba(45, 212, 191, 0.16)";
          ctx.fill();
          ctx.fillStyle = "#5EEAD4";
          ctx.font = '800 30px "Noto Sans Thai", sans-serif';
          ctx.fillText(opts.scoreInfo.cefr + " • " + opts.scoreInfo.label, 540, 967);

          // Big score
          ctx.fillStyle = "#2DD4BF";
          ctx.font = '900 148px "Nunito", "Noto Sans Thai", sans-serif';
          ctx.fillText(String(opts.scoreInfo.score), 540, 1152);
          ctx.fillStyle = "#94A3B8";
          ctx.font = '700 32px "Noto Sans Thai", sans-serif';
          ctx.fillText("คะแนนความเก่ง / 100", 540, 1206);

          // 3 stat tiles
          var sTiles = [
            { label: "เรียนต่อเนื่อง", val: String(opts.streak || 1) + " วัน", fg: "#FBBF24", bg: "rgba(245, 158, 11, 0.14)" },
            { label: "คำที่จำได้", val: String(opts.scoreInfo.mastered || 0) + " คำ", fg: "#5EEAD4", bg: "rgba(45, 212, 191, 0.14)" },
            { label: "คะแนนสะสม", val: String(opts.xp || 0) + " XP", fg: "#A5B4FC", bg: "rgba(129, 140, 248, 0.16)" }
          ];
          sTiles.forEach(function (st, idx) {
            var tx = 132 + idx * 282;
            roundRect(ctx, tx, 1272, 252, 178, 28);
            ctx.fillStyle = st.bg;
            ctx.fill();
            ctx.fillStyle = st.fg;
            ctx.font = '900 44px "Noto Sans Thai", sans-serif';
            ctx.fillText(st.val, tx + 126, 1356);
            ctx.fillStyle = "#CBD5E1";
            ctx.font = '600 24px "Noto Sans Thai", sans-serif';
            ctx.fillText(st.label, tx + 126, 1408);
          });

          // Footer link watermark
          ctx.fillStyle = "#94A3B8";
          ctx.font = '700 28px "Noto Sans Thai", sans-serif';
          ctx.fillText("ฝึกฟรีทุกวันได้ที่", 540, 1690);
          ctx.fillStyle = "#FFFFFF";
          ctx.font = '800 34px "Nunito", "Noto Sans Thai", sans-serif';
          ctx.fillText("mratommic.github.io/Game_English", 540, 1744);
          ctx.textAlign = "left";

          var finalizeStory = function () {
            shareOrDownloadCanvas(
              canvas,
              "baklae-story-" + opts.scoreInfo.score + ".png",
              "ความก้าวหน้าฝึกภาษา • บักแหล่",
              "คะแนนความเก่ง " + opts.scoreInfo.score + "/100 (" + opts.scoreInfo.cefr + ") ฝึกฟรีที่ mratommic.github.io/Game_English"
            ).then(resolve).catch(reject);
          };

          if (opts.avatarSvg) {
            var sBlob = new Blob([opts.avatarSvg], { type: "image/svg+xml;charset=utf-8" });
            var sUrl = URL.createObjectURL(sBlob);
            var sImg = new Image();
            sImg.onload = function () {
              ctx.save();
              ctx.beginPath();
              ctx.arc(540, 630, 158, 0, Math.PI * 2);
              ctx.clip();
              ctx.drawImage(sImg, 382, 472, 316, 316);
              ctx.restore();
              URL.revokeObjectURL(sUrl);
              finalizeStory();
            };
            sImg.onerror = function () { URL.revokeObjectURL(sUrl); finalizeStory(); };
            sImg.src = sUrl;
          } else {
            finalizeStory();
          }
          return;
        }

        // Studio gradient background (landscape 840x460)
        var grad = ctx.createLinearGradient(0, 0, 840, 460);
        grad.addColorStop(0, "#0F766E");
        grad.addColorStop(0.55, "#115E59");
        grad.addColorStop(1, "#1E293B");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 840, 460);

        // Soft decorative rings
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.beginPath();
        ctx.arc(760, 70, 140, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(100, 420, 120, 0, Math.PI * 2);
        ctx.fill();

        // Main inner card
        roundRect(ctx, 28, 28, 784, 404, 26);
        ctx.fillStyle = "rgba(255,255,255,0.96)";
        ctx.fill();

        // Header pill
        roundRect(ctx, 56, 54, 240, 34, 17);
        ctx.fillStyle = "#E6F4F1";
        ctx.fill();
        ctx.fillStyle = "#0F766E";
        ctx.font = '700 15px "Noto Sans Thai", sans-serif';
        ctx.fillText(opts.isZh ? "บักแหล่ • คอร์สภาษาจีนกลาง" : "บักแหล่ • คอร์สภาษาอังกฤษ", 74, 76);

        // Player name & score
        ctx.fillStyle = "#1E293B";
        ctx.font = '800 30px "Noto Sans Thai", sans-serif';
        ctx.fillText(String(opts.playerName || "ผู้เรียนบักแหล่").slice(0, 24), 56, 132);

        ctx.fillStyle = "#64748B";
        ctx.font = '600 17px "Noto Sans Thai", sans-serif';
        ctx.fillText("ระดับ: " + opts.scoreInfo.cefr + " • " + opts.scoreInfo.label, 56, 162);

        // Big score box
        roundRect(ctx, 56, 186, 470, 118, 18);
        ctx.fillStyle = "#F6F4EF";
        ctx.fill();

        ctx.fillStyle = "#0F766E";
        ctx.font = '900 54px "Nunito", "Noto Sans Thai", sans-serif';
        ctx.fillText(String(opts.scoreInfo.score), 80, 256);
        ctx.fillStyle = "#64748B";
        ctx.font = '700 20px "Nunito", "Noto Sans Thai", sans-serif';
        ctx.fillText("/ 100", 164, 254);

        ctx.fillStyle = "#1E293B";
        ctx.font = '700 16px "Noto Sans Thai", sans-serif';
        ctx.fillText("คะแนนความเก่งบักแหล่ (Baklae Score)", 80, 286);

        // 3 mini stat chips
        var stats = [
          { label: "เรียนต่อเนื่อง", val: String(opts.streak || 1) + " วัน", bg: "#FEF3C7", fg: "#B45309" },
          { label: "คำที่จำแม่น", val: String(opts.scoreInfo.mastered || 0) + " คำ", bg: "#E6F4F1", fg: "#0F766E" },
          { label: "คะแนนสะสม", val: String(opts.xp || 0) + " XP", bg: "#EEF2FF", fg: "#3730A3" }
        ];
        stats.forEach(function (st, idx) {
          var sx = 56 + idx * 162;
          roundRect(ctx, sx, 322, 150, 74, 14);
          ctx.fillStyle = st.bg;
          ctx.fill();
          ctx.fillStyle = st.fg;
          ctx.font = '800 22px "Noto Sans Thai", sans-serif';
          ctx.fillText(st.val, sx + 16, 358);
          ctx.fillStyle = "#475569";
          ctx.font = '600 13px "Noto Sans Thai", sans-serif';
          ctx.fillText(st.label, sx + 16, 382);
        });

        // Avatar circle frame on right
        roundRect(ctx, 560, 76, 220, 220, 110);
        ctx.fillStyle = "#E6F4F1";
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.strokeStyle = "#0F766E";
        ctx.stroke();

        ctx.fillStyle = "#0F766E";
        ctx.font = '800 18px "Noto Sans Thai", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(String(opts.charName || "บักแหล่"), 670, 330);
        ctx.fillStyle = "#64748B";
        ctx.font = '600 14px "Noto Sans Thai", sans-serif';
        ctx.fillText("คู่หูฝึกภาษา 4 ภาค", 670, 354);
        ctx.textAlign = "left";

        var finalize = function () {
          var dataUrl = canvas.toDataURL("image/png");
          var a = document.createElement("a");
          a.href = dataUrl;
          a.download = "baklae-score-" + opts.scoreInfo.score + ".png";
          a.click();
          resolve(dataUrl);
        };

        if (opts.avatarSvg) {
          var svgBlob = new Blob([opts.avatarSvg], { type: "image/svg+xml;charset=utf-8" });
          var url = URL.createObjectURL(svgBlob);
          var img = new Image();
          img.onload = function () {
            ctx.save();
            ctx.beginPath();
            ctx.arc(670, 186, 102, 0, Math.PI * 2);
            ctx.clip();
            ctx.drawImage(img, 568, 84, 204, 204);
            ctx.restore();
            URL.revokeObjectURL(url);
            finalize();
          };
          img.onerror = function () {
            URL.revokeObjectURL(url);
            finalize();
          };
          img.src = url;
        } else {
          finalize();
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  // =========================================================================
  // 5. PLAY-FIRST 30-SECOND MICRO-WIN (มินิด่านเปิดหัว 30 วิสำหรับมือใหม่)
  // =========================================================================
  function buildQuickWinWords(isZh) {
    if (isZh) {
      return [
        { id: "qw-zh-1", word: "你好", pinyin: "nǐ hǎo", phoneticTh: "หนี ห่าว", meaningTh: "สวัสดี", pos: "คำทักทาย", exampleEn: "你好！", examplePinyin: "Nǐ hǎo!", exampleTh: "สวัสดี!", tip: "ใช้ทักทายได้ทั้งวัน ทั้งกับเพื่อนและคนไม่รู้จัก" },
        { id: "qw-zh-2", word: "谢谢", pinyin: "xièxie", phoneticTh: "เซี่ย-เซี่ย", meaningTh: "ขอบคุณ", pos: "คำสุภาพ", exampleEn: "谢谢你！", examplePinyin: "Xièxie nǐ!", exampleTh: "ขอบคุณนะ!", tip: "พยางค์ที่สองออกเสียงเบาและสั้นกว่าพยางค์แรก" },
        { id: "qw-zh-3", word: "水", pinyin: "shuǐ", phoneticTh: "สุ่ย", meaningTh: "น้ำดื่ม", pos: "คำนาม", exampleEn: "我要水。", examplePinyin: "Wǒ yào shuǐ.", exampleTh: "ฉันขอน้ำดื่ม", tip: "จำง่ายๆ อยากได้น้ำเปล่าพูดว่า 我要水 (หว่อ เย่า สุ่ย)" }
      ];
    }
    return [
      { id: "qw-en-1", word: "Hello", phoneticTh: "เฮล-โล่", meaningTh: "สวัสดี", pos: "คำทักทาย", exampleEn: "Hello! Nice to meet you.", exampleTh: "สวัสดี! ยินดีที่ได้รู้จัก", tip: "ใช้ทักทายได้ทุกเวลา ทุกสถานการณ์ ไม่ต้องกังวลเรื่องมารยาท" },
      { id: "qw-en-2", word: "Thank you", phoneticTh: "แธงก์ ยู", meaningTh: "ขอบคุณ", pos: "คำสุภาพ", exampleEn: "Thank you very much!", exampleTh: "ขอบคุณมากครับ!", tip: "แตะปลายลิ้นระหว่างฟันเบาๆ ตอนออกเสียง Th แล้วค่อยพูด แองก์" },
      { id: "qw-en-3", word: "Water", phoneticTh: "วอ-เทอร์", meaningTh: "น้ำดื่ม", pos: "คำนาม", exampleEn: "Water, please.", exampleTh: "ขอน้ำดื่มหน่อยครับ", tip: "เติมคำว่า please ท้ายคำก็สั่งน้ำดื่มอย่างสุภาพได้ทันที" }
    ];
  }

  window.BAKLAE_ENGAGEMENT = {
    getContextGreeting: getContextGreeting,
    getDailyExpression: getDailyExpression,
    renderSpeakTemplates: renderSpeakTemplates,
    computeBaklaeScore: computeBaklaeScore,
    exportScoreCardPng: exportScoreCardPng,
    buildQuickWinWords: buildQuickWinWords
  };
})();
