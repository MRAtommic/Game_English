(function () {
  window.LINGO_DATA = window.LINGO_DATA || {};

  window.LINGO_DATA.GRAMMAR_STAGES = [
    {
      id: "grammar-S0",
      order: 0,
      title: "ด่านที่ 0: ปูพื้นจากศูนย์ (A E I O U & วิธีอ่านคำง่ายๆ)",
      subtitle: "สำหรับคนเริ่มจากศูนย์: ทำไมอักษรแต่ละตัวถึงออกเสียงต่างจากไทย และหลักเทียบเสียงเบื้องต้น",
      color: "#0F766E",
      teach: {
        title: "ความลับ 3 ข้อที่ทำให้อ่านคำศัพท์อังกฤษออกเร็วขึ้น 3 เท่า",
        rule: "ไม่ต้องท่อง 26 ตัวให้เครียด แค่รู้หลัก 3 ข้อนี้ก่อน:<br>• <strong>1) สระมีแค่ 5 ตัว (A E I O U):</strong><br><code>A</code> = แอ/เอ (เช่น <code>Cat</code> แคท), <code>E</code> = เอ/อี (เช่น <code>Pen</code> เพ็น), <code>I</code> = อิ/ไอ (เช่น <code>Sit</code> ซิท), <code>O</code> = ออ/โอ (เช่น <code>Hot</code> ฮ็อท), <code>U</code> = อะ/อุ (เช่น <code>Sun</code> ซัน)<br>• <strong>2) เหมือนผสมคำไทย:</strong> พยัญชนะต้น + สระ + ตัวสะกด เช่น <code>M-A-P</code> = ม + แอ + พ = <strong>แม็พ</strong> (แผนที่)<br>• <strong>3) ตัวใบ้ท้ายคำ & เสียงคู่ฮิต:</strong> ถ้ามีตัว <code>e</code> ปิดท้ายมักไม่ออกเสียงแต่ดึงสระให้ยาวขึ้น เช่น <code>Rice</code> (ไรซ์ = ข้าว) และคู่เสียง <code>Th</code> (แลบลิ้นแตะฟัน), <code>Sh</code> (พ่นลม 'ช~')",
        vocabList: [
          { word: "Map", phonetic: "แม็พ", meaning: "แผนที่ (M+A+P)" },
          { word: "Pen", phonetic: "เพ็น", meaning: "ปากกา (P+E+N)" },
          { word: "Sun", phonetic: "ซัน", meaning: "พระอาทิตย์ (S+U+N)" },
          { word: "Rice", phonetic: "ไรซ์", meaning: "ข้าว (e ท้ายคำไม่ออกเสียง)" },
          { word: "Write", phonetic: "ไรท์", meaning: "เขียน (W ข้างหน้าไม่ออกเสียง)" },
          { word: "Thank", phonetic: "แต๊งค์", meaning: "ขอบคุณ (Th แตะฟัน)" }
        ],
        examples: [
          { en: "Look at the map.", th: "ดูแผนที่สิ (M-A-P = แม็พ)", sit: "หัดอ่านคำพยางค์เดียวจากตัวสะกด" },
          { en: "Write your name with a pen.", th: "เขียนชื่อด้วยปากกา (P-E-N = เพ็น)", sit: "สังเกตตัว W ใน Write ที่ไม่ออกเสียง" },
          { en: "Thank you for the rice.", th: "ขอบคุณสำหรับข้าวครับ", sit: "ฝึกออกเสียง Th และคำที่ลงท้ายด้วย e" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "สังเกตเสียงสระ A E I O U ในคำสั้นๆ",
          q: "คำว่า 'Pen' (P + E + N) อ่านเทียบเสียงไทยว่าอะไร?",
          qTh: "นึกถึงสระ E (เอ) + N (น หนูสะกด)",
          options: ["พัน", "เพ็น", "พิน", "พอน"],
          answer: 1,
          explain: "P (พ) + E (เอ) + N (น) อ่านว่า 'เพ็น' (ปากกา) ครับ!"
        },
        {
          type: "grammar-mc",
          sit: "รู้ทันตัวอักษรใบ้ในภาษาอังกฤษ",
          q: "คำว่า 'Write' (เขียน) มีตัวไหนที่ไม่ออกเสียงเลย?",
          qTh: "ลองกดฟังเสียงโจทย์แล้วจับเสียงพยัญชนะตัวแรกดูนะ",
          options: ["ตัว R", "ตัว I", "ตัว W (ข้างหน้า)", "ตัว T"],
          answer: 2,
          explain: "กลุ่ม 'Wr-' ใน Write ตัว W จะไม่ออกเสียง อ่านเริ่มที่ R เลยว่า 'ไรท์' ครับ!"
        },
        {
          type: "grammar-mc",
          sit: "เลือกเสียงอ่านให้ตรงความหมาย",
          q: "คำว่า 'Sun' (พระอาทิตย์) ใช้สระตัวไหนตรงกลาง?",
          qTh: "ออกเสียง 'ซัน' (เสียงสระ อะ)",
          options: ["A", "E", "I", "U"],
          answer: 3,
          explain: "ในคำพยางค์เดียวปิดท้ายด้วยตัวสะกด ตัว U มักออกเสียงสระ 'อะ' เช่น Sun (ซัน), Bus (บัส) ครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["Look", "at", "the", "map"], distractors: ["pen", "sun"], th: "ดูแผนที่สิ" }
        }
      ]
    },
    {
      id: "grammar-S1",
      order: 1,
      title: "ด่านที่ 1: คำสรรพนามเรียกคน (I, You, We, They, He, She, It)",
      subtitle: "ปูพื้นฐานจากศูนย์: รู้จักคำเรียก 'ฉัน คุณ เรา เขา เธอ มัน' ก่อนแต่งประโยค",
      color: "#6366F1",
      teach: {
        title: "7 คำเรียกคนและสิ่งของที่ต้องรู้ก่อนแต่งประโยค",
        rule: "ก่อนจะแต่งประโยคได้ เราต้องรู้คำเรียก <strong>\"ใคร\" (ประธาน)</strong> ก่อนครับ มีแค่ 7 คำหลักที่ใช้ตลอดชีวิต:<br>• <code>I</code> (ไอ) = ฉัน / ผม (เขียนตัวใหญ่เสมอ)<br>• <code>You</code> (ยู) = คุณ / พวกคุณ<br>• <code>We</code> (วี) = พวกเรา (มีฉันรวมอยู่ด้วย)<br>• <code>They</code> (เดย์) = พวกเขา / พวกมัน (2 คน/2 สิ่งขึ้นไป)<br>• <code>He</code> (ฮี) = เขาผู้ชาย (1 คน)<br>• <code>She</code> (ชี) = เธอผู้หญิง (1 คน)<br>• <code>It</code> (อิท) = มัน (สิ่งของ / สัตว์ 1 ตัว / อากาศ)",
        vocabList: [
          { word: "I", phonetic: "ไอ", meaning: "ฉัน / ผม" },
          { word: "You", phonetic: "ยู", meaning: "คุณ / พวกคุณ" },
          { word: "We", phonetic: "วี", meaning: "พวกเรา" },
          { word: "They", phonetic: "เดย์", meaning: "พวกเขา / พวกมัน" },
          { word: "He", phonetic: "ฮี", meaning: "เขา (ผู้ชาย 1 คน)" },
          { word: "She", phonetic: "ชี", meaning: "เธอ (ผู้หญิง 1 คน)" },
          { word: "It", phonetic: "อิท", meaning: "มัน (สิ่งของ/สัตว์/อากาศ)" },
          { word: "Friend", phonetic: "เฟรนด์", meaning: "เพื่อน" }
        ],
        examples: [
          { en: "I have a friend.", th: "ฉันมีเพื่อน 1 คน", sit: "แนะนำว่าเรามีเพื่อน" },
          { en: "She is my sister.", th: "เธอคือพี่สาว/น้องสาวของฉัน", sit: "แนะนำผู้หญิง 1 คนให้คนอื่นรู้จัก" },
          { en: "They live in Bangkok.", th: "พวกเขาอยู่ที่กรุงเทพฯ", sit: "พูดถึงคนหลายคน (2 คนขึ้นไป)" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "พูดถึง 'ผู้หญิง 1 คน' ที่เดินผ่านมา",
          q: "____ is my English teacher.",
          qTh: "คำแปล: เธอคือครูสอนภาษาอังกฤษของฉัน (teacher = ครู)",
          options: ["He", "She", "It", "We"],
          answer: 1,
          explain: "ผู้หญิง 1 คน ใช้ 'She' (ชี = เธอ) ครับ"
        },
        {
          type: "grammar-mc",
          sit: "พูดถึง 'แมว 1 ตัว' ที่น่ารักมาก",
          q: "Look at the cat! ____ is very cute.",
          qTh: "คำแปล: ดูแมวตัวนั้นสิ! มันน่ารักมาก (cat = แมว, cute = น่ารัก)",
          options: ["He", "They", "It", "I"],
          answer: 2,
          explain: "สัตว์ 1 ตัวหรือสิ่งของ 1 ชิ้น ใช้ 'It' (อิท = มัน) ครับ"
        },
        {
          type: "grammar-mc",
          sit: "พูดถึง 'ฉันและเพื่อนๆ' รวมกันหลายคน",
          q: "My friends and I are ready. ____ are going now.",
          qTh: "คำแปล: เพื่อนๆ กับฉันพร้อมแล้ว พวกเรากำลังจะไปแล้ว (ready = พร้อม)",
          options: ["They", "We", "He", "You"],
          answer: 1,
          explain: "มี 'ฉัน' รวมอยู่กับคนอื่นด้วย ใช้ 'We' (วี = พวกเรา) ครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["They", "live", "in", "Bangkok"], distractors: ["She", "It"], th: "พวกเขาอาศัยอยู่ในกรุงเทพฯ" }
        }
      ]
    },
    {
      id: "grammar-S2",
      order: 2,
      title: "ด่านที่ 2: คนทำ vs คนถูกทำ (I/Me, He/Him, She/Her)",
      subtitle: "วางตำแหน่งคำสรรพนามหน้ากริยาและหลังกริยาให้ถูกต้อง",
      color: "#4F46E5",
      teach: {
        title: "ทำไมบางทีใช้ I แต่บางทีใช้ Me? (และ He vs Him)",
        rule: "ประโยคภาษาอังกฤษเรียงเหมือนไทย: <strong>[คนทำ (หน้ากริยา)] + [กริยา] + [คนถูกทำ (หลังกริยา)]</strong><br>• ถ้าอยู่ <strong>หน้ากริยา (เป็นคนทำ)</strong> ใช้รูปประธาน: <code>I, He, She, We, They</code><br>• ถ้าอยู่ <strong>หลังกริยา</strong> (เช่น <code>love, help, see, call</code>) หรือ <strong>หลังคำบุพบท</strong> (<code>to, with, for, at</code>) ต้องเปลี่ยนเป็นรูปกรรม: <code>Me, Him, Her, Us, Them</code>",
        vocabList: [
          { word: "Me", phonetic: "มี", meaning: "ฉัน (ถูกกระทำ/หลังกริยา)" },
          { word: "Him", phonetic: "ฮิม", meaning: "เขาชาย (ถูกกระทำ)" },
          { word: "Her", phonetic: "เฮอร์", meaning: "เธอหญิง (ถูกกระทำ)" },
          { word: "Us", phonetic: "อัส", meaning: "พวกเรา (ถูกกระทำ)" },
          { word: "Them", phonetic: "เด็ม", meaning: "พวกเขา (ถูกกระทำ)" },
          { word: "Help", phonetic: "เฮลพ์", meaning: "ช่วย / ช่วยเหลือ" },
          { word: "Call", phonetic: "คอล", meaning: "โทรหา / เรียก" },
          { word: "Love", phonetic: "เลิฟ", meaning: "รัก" }
        ],
        table: [
          ["คนทำ (หน้ากริยา)", "คนถูกทำ (หลังกริยา)", "ตัวอย่างประโยค"],
          ["I (ฉัน)", "Me (ฉัน)", "He helps me. (เขาช่วยฉัน)"],
          ["He (เขาชาย)", "Him (เขาชาย)", "I see him. (ฉันเห็นเขา)"],
          ["She (เธอหญิง)", "Her (เธอหญิง)", "Call her. (โทรหาเธอ)"],
          ["We (พวกเรา)", "Us (พวกเรา)", "Come with us. (มากับเรา)"],
          ["They (พวกเขา)", "Them (พวกเขา)", "I know them. (ฉันรู้จักพวกเขา)"]
        ],
        examples: [
          { en: "I love you.", th: "ฉันรักคุณ (I ทำ, you ถูกทำ)", sit: "บอกความรู้สึกกับคนรัก/ครอบครัว" },
          { en: "He called me yesterday.", th: "เขาโทรหาฉันเมื่อวาน (He ทำ, me ถูกโทร)", sit: "เล่าเรื่องคนอื่นติดต่อมาหาเรา" },
          { en: "Did you see him?", th: "คุณเห็นเขาไหม? (you ทำ, him ถูกเห็น)", sit: "ถามเพื่อนว่าเห็นผู้ชายคนนั้นไหม" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "เล่าว่าเมื่อวาน 'ฉัน' เป็นคนเห็น 'เขา' ที่สถานี",
          q: "____ saw ____ at the station yesterday.",
          qTh: "คำแปล: ฉันเห็นเขาที่สถานีเมื่อวาน (saw = เห็น [อดีต], station = สถานี, yesterday = เมื่อวาน)",
          options: ["I / him", "Me / he", "Me / him", "I / he"],
          answer: 0,
          explain: "'I' อยู่หน้ากริยา (คนทำ) ส่วน 'him' อยู่หลังกริยา saw (คนถูกเห็น)"
        },
        {
          type: "grammar-mc",
          sit: "ชวนเพื่อนไปคาเฟ่กับ 'ฉัน'",
          q: "Please come with ____ to the cafe.",
          qTh: "คำแปล: กรุณามากับฉันที่คาเฟ่นะ (come = มา, with = กับ)",
          options: ["I", "we", "me", "he"],
          answer: 2,
          explain: "อยู่หลังคำว่า with (กับ) ต้องใช้รูปกรรมคือ 'me' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่า 'เขา' ช่วย 'พวกเรา' เสมอ",
          q: "He always helps ____.",
          qTh: "คำแปล: เขาช่วยพวกเราเสมอ (always = เสมอ, helps = ช่วย)",
          options: ["we", "us", "they", "I"],
          answer: 1,
          explain: "หลังกริยา helps ต้องใช้รูปกรรม 'us' (พวกเรา) ครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["He", "called", "me", "yesterday"], distractors: ["I", "him"], th: "เขาโทรหาฉันเมื่อวาน" }
        }
      ]
    },
    {
      id: "grammar-S3",
      order: 3,
      title: "ด่านที่ 3: การใช้ is / am / are (เป็น / อยู่ / คือ)",
      subtitle: "เมื่อประโยคไม่มีคำกริยา (หิว, เหนื่อย, อยู่ที่บ้าน) ต้องใส่ตัวไหน?",
      color: "#0EA5E9",
      teach: {
        title: "กฎเหล็ก: ประโยคไม่มีการกระทำ ต้องมี is / am / are เสมอ!",
        rule: "ภาษาไทยพูด <em>\"ฉันหิว\"</em> หรือ <em>\"คุณใจดี\"</em> ได้เลย แต่ภาษาอังกฤษ <strong>ห้ามพูดว่า I hungry เด็ดขาด!</strong> เพราะ hungry (หิว) ไม่ใช่คำกริยา ต้องใส่ <code>is / am / are</code> มาเชื่อม:<br>• <code>I</code> คู่กับ <code>am</code> (แอม) → <code>I am...</code> (ย่อว่า <code>I'm</code>)<br>• <code>You / We / They</code> คู่กับ <code>are</code> (อาร์) → <code>You are...</code><br>• <code>He / She / It</code> คู่กับ <code>is</code> (อิส) → <code>She is...</code>",
        vocabList: [
          { word: "Am", phonetic: "แอม", meaning: "เป็น/อยู่/คือ (ใช้กับ I)" },
          { word: "Is", phonetic: "อิส", meaning: "เป็น/อยู่/คือ (ใช้กับ He/She/It)" },
          { word: "Are", phonetic: "อาร์", meaning: "เป็น/อยู่/คือ (ใช้กับ You/We/They)" },
          { word: "Hungry", phonetic: "ฮัง-กรี้", meaning: "หิว" },
          { word: "Tired", phonetic: "ไท-เอิร์ด", meaning: "เหนื่อย" },
          { word: "Happy", phonetic: "แฮพ-ปี้", meaning: "มีความสุข" },
          { word: "Kind", phonetic: "ไคนด์", meaning: "ใจดี" },
          { word: "Today", phonetic: "ทู-เดย์", meaning: "วันนี้" }
        ],
        examples: [
          { en: "I am hungry.", th: "ฉันหิว (ห้ามพูด I hungry)", sit: "บอกความรู้สึกหิวข้าวตอนนี้" },
          { en: "You are very kind.", th: "คุณใจดีมาก (very = มาก)", sit: "พูดชมคนอื่นเวลาเขาช่วยเรา" },
          { en: "She is happy today.", th: "วันนี้เธอมีความสุข", sit: "เล่าความรู้สึกของเพื่อนผู้หญิง" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "บอกว่า 'เธอ' เหนื่อยมากวันนี้",
          q: "She ____ very tired today.",
          qTh: "คำแปล: วันนี้เธอเหนื่อยมาก (tired = เหนื่อย, very = มาก, today = วันนี้)",
          options: ["are", "am", "is", "do"],
          answer: 2,
          explain: "She (เธอ 1 คน) ใช้คู่กับ 'is' เสมอครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกเพื่อนว่า 'ฉัน' หิวแล้ว",
          q: "____ hungry! Let's eat lunch.",
          qTh: "คำแปล: ฉันหิวแล้ว! ไปกินมื้อเที่ยงกันเถอะ (hungry = หิว, eat lunch = กินมื้อเที่ยง)",
          options: ["I", "I am", "I are", "Me is"],
          answer: 1,
          explain: "I ต้องคู่กับ am (I am hungry) ห้ามละทิ้ง am ครับ"
        },
        {
          type: "grammar-mc",
          sit: "ทักทายว่า 'คุณ' ใจดีจัง",
          q: "You ____ so kind! Thank you.",
          qTh: "คำแปล: คุณใจดีมากเลย! ขอบคุณนะ (so = มาก, kind = ใจดี)",
          options: ["is", "am", "are", "was"],
          answer: 2,
          explain: "You ใช้คู่กับ 'are' เสมอครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["You", "are", "very", "kind"], distractors: ["is", "am"], th: "คุณใจดีมาก" }
        }
      ]
    },
    {
      id: "grammar-S4",
      order: 4,
      title: "ด่านที่ 4: เล่าเรื่องอดีตด้วย was / were (เมื่อวาน)",
      subtitle: "เปลี่ยน is / am / are เป็นอดีตเพื่อเล่าว่าเมื่อวานใครอยู่ที่ไหน/เป็นยังไง",
      color: "#0284C7",
      teach: {
        title: "เล่าอดีต (เมื่อวาน / สัปดาห์ที่แล้ว) เปลี่ยนเป็น was / were",
        rule: "เมื่อไรที่พูดถึง <strong>อดีต</strong> (เช่น มีคำว่า <code>yesterday</code> เมื่อวาน, <code>last night</code> เมื่อคืน):<br>• <code>I / He / She / It</code> เปลี่ยนจาก am/is เป็น <code>was</code> (วอส)<br>• <code>You / We / They</code> เปลี่ยนจาก are เป็น <code>were</code> (เวอร์)",
        vocabList: [
          { word: "Was", phonetic: "วอส", meaning: "เคยเป็น/เคยอยู่ (I/He/She/It)" },
          { word: "Were", phonetic: "เวอร์", meaning: "เคยเป็น/เคยอยู่ (You/We/They)" },
          { word: "Yesterday", phonetic: "เยส-เทอะ-เดย์", meaning: "เมื่อวานนี้" },
          { word: "Last night", phonetic: "ลาสท์ ไนท์", meaning: "เมื่อคืนนี้" },
          { word: "At home", phonetic: "แอ็ท โฮม", meaning: "อยู่ที่บ้าน" },
          { word: "Busy", phonetic: "บิ-ซี่", meaning: "ยุ่ง (ไม่มีเวลา)" },
          { word: "Late", phonetic: "เลท", meaning: "สาย / ดึก" }
        ],
        examples: [
          { en: "I was busy yesterday.", th: "เมื่อวานฉันยุ่งมาก", sit: "อธิบายว่าทำไมเมื่อวานไม่ว่าง" },
          { en: "She was at home last night.", th: "เมื่อคืนเธออยู่ที่บ้าน", sit: "เล่าว่าเมื่อคืนเพื่อนอยู่ที่ไหน" },
          { en: "We were late for the bus.", th: "พวกเรามาสายไม่ทันรถบัส", sit: "เล่าเรื่องในอดีตของกลุ่มเรา" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "เล่าว่าเมื่อวาน 'พวกเรา' อยู่ที่ตลาดนัด",
          q: "We ____ at the night market yesterday.",
          qTh: "คำแปล: เมื่อวานพวกเราอยู่ที่ตลาดนัดกลางคืน (night market = ตลาดนัด, yesterday = เมื่อวาน)",
          options: ["are", "was", "were", "is"],
          answer: 2,
          explain: "yesterday เป็นอดีต และ We (พวกเรา) ใช้คู่กับ 'were' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่าเมื่อวาน 'ฉัน' ยุ่งทั้งวัน",
          q: "I ____ very busy yesterday.",
          qTh: "คำแปล: เมื่อวานฉันยุ่งมาก (busy = ยุ่ง, yesterday = เมื่อวาน)",
          options: ["am", "was", "were", "are"],
          answer: 1,
          explain: "I ในอดีตใช้คู่กับ 'was' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่าเมื่อคืน 'เขา' อยู่ที่บ้าน",
          q: "He ____ at home last night.",
          qTh: "คำแปล: เมื่อคืนเขาอยู่ที่บ้าน (at home = ที่บ้าน, last night = เมื่อคืน)",
          options: ["is", "were", "was", "are"],
          answer: 2,
          explain: "He (1 คน) ในอดีต (last night) ใช้ 'was' ครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["I", "was", "at", "home", "yesterday"], distractors: ["am", "were"], th: "เมื่อวานฉันอยู่ที่บ้าน" }
        }
      ]
    },
    {
      id: "grammar-S5",
      order: 5,
      title: "ด่านที่ 5: วิธีพูด 'ไม่' ในปัจจุบัน (not / don't / doesn't)",
      subtitle: "แยกให้ออกระหว่าง 'am not' กับ 'don't / doesn't' ไม่ให้พูดผิด",
      color: "#EC4899",
      teach: {
        title: "ห้ามพูด I not know! ดูวิธีพูด 'ไม่' ให้ถูกประเภท",
        rule: "วิธีพูด <strong>\"ไม่\"</strong> แบ่งเป็น 2 แบบตามคำที่ตามหลัง:<br>1) ถ้ามี <code>is / am / are</code> อยู่แล้ว → เติม <code>not</code> หลังได้เลย เช่น <code>I am not hungry.</code><br>2) ถ้าตามด้วย <strong>คำกริยาทั่วไป</strong> (<code>know, like, eat, want, go</code>) → ต้องเอา <code>don't</code> หรือ <code>doesn't</code> มาช่วย!<br>   • <code>I / You / We / They</code> ใช้ <code>don't</code> (โดนท์)<br>   • <code>He / She / It</code> ใช้ <code>doesn't</code> (ดัส-เซินท์)",
        vocabList: [
          { word: "Not", phonetic: "น็อท", meaning: "ไม่ (วางหลัง is/am/are)" },
          { word: "Don't", phonetic: "โดนท์", meaning: "ไม่ (do not ใช้กับ I/You/We/They)" },
          { word: "Doesn't", phonetic: "ดัส-เซินท์", meaning: "ไม่ (does not ใช้กับ He/She/It)" },
          { word: "Know", phonetic: "โนว์", meaning: "รู้ / ทราบ" },
          { word: "Like", phonetic: "ไลค์", meaning: "ชอบ" },
          { word: "Want", phonetic: "ว้อนท์", meaning: "ต้องการ / อยากได้" },
          { word: "Spicy", phonetic: "สไป-ซี่", meaning: "เผ็ด" }
        ],
        examples: [
          { en: "I am not tired.", th: "ฉันไม่เหนื่อย (มี am เติม not เลย)", sit: "บอกว่าตัวเองยังไหว ไม่เหนื่อย" },
          { en: "I don't know.", th: "ฉันไม่รู้ (know เป็นกริยา ใช้ don't)", sit: "ตอบเวลาคนถามแล้วเราไม่ทราบ" },
          { en: "He doesn't like spicy food.", th: "เขาไม่ชอบอาหารเผ็ด (He ใช้ doesn't)", sit: "บอกร้านอาหารว่าเพื่อนกินเผ็ดไม่ได้" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "บอกว่า 'ฉัน' ไม่ชอบอาหารเผ็ด",
          q: "I ____ like spicy food.",
          qTh: "คำแปล: ฉันไม่ชอบอาหารเผ็ด (like = ชอบ, spicy food = อาหารเผ็ด)",
          options: ["not", "am not", "don't", "doesn't"],
          answer: 2,
          explain: "like เป็นคำกริยา และประธานคือ I จึงใช้ 'don't' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่า 'เธอ' ไม่ดื่มกาแฟ",
          q: "She ____ drink coffee.",
          qTh: "คำแปล: เธอไม่ดื่มกาแฟ (drink = ดื่ม, coffee = กาแฟ)",
          options: ["don't", "doesn't", "isn't", "not"],
          answer: 1,
          explain: "drink เป็นคำกริยา และประธานคือ She (1 คน) จึงใช้ 'doesn't' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่าตอนนี้ 'ฉัน' ยังไม่หิว",
          q: "I ____ hungry right now.",
          qTh: "คำแปล: ตอนนี้ฉันยังไม่หิว (hungry = หิว, right now = ตอนนี้)",
          options: ["don't", "am not", "doesn't", "not"],
          answer: 1,
          explain: "hungry เป็นคำคุณศัพท์ (ไม่ใช่กริยา) จึงใช้กับ 'am not' ครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["I", "don't", "like", "spicy", "food"], distractors: ["not", "doesn't"], th: "ฉันไม่ชอบอาหารเผ็ด" }
        }
      ]
    },
    {
      id: "grammar-S6",
      order: 6,
      title: "ด่านที่ 6: อดีตและคำถามด้วย Did / didn't",
      subtitle: "วิธีถามว่า 'ทำหรือยัง?' และตอบว่า 'ไม่ได้ทำ' สำหรับเรื่องที่ผ่านมาแล้ว",
      color: "#D946EF",
      teach: {
        title: "พูดเรื่องอดีตง่ายมาก! ใช้ Did / didn't ได้กับทุกตัว",
        rule: "ถ้าพูดถึงอดีตที่มีการกระทำ (เช่น เห็น, ไป, กิน, ซื้อ):<br>• <strong>ตั้งคำถาม:</strong> เอา <code>Did</code> ขึ้นต้นประโยคได้เลย → <code>Did + ประธาน + กริยาช่อง 1?</code><br>• <strong>ปฏิเสธ:</strong> ใช้ <code>didn't</code> (ดิด-ดึ้นท์) → <code>ประธาน + didn't + กริยาช่อง 1</code><br>• <em>ข้อดี: ใช้ <code>Did / didn't</code> ได้เหมือนกันหมดทั้ง I, You, He, She, We, They!</em>",
        vocabList: [
          { word: "Did", phonetic: "ดิด", meaning: "ได้...ไหม (ขึ้นต้นคำถามอดีต)" },
          { word: "Didn't", phonetic: "ดิด-ดึ้นท์", meaning: "ไม่ได้... (ปฏิเสธในอดีต)" },
          { word: "See", phonetic: "ซี", meaning: "เห็น / เจอ" },
          { word: "Go", phonetic: "โก", meaning: "ไป" },
          { word: "Buy", phonetic: "บาย", meaning: "ซื้อ" },
          { word: "Sleep", phonetic: "สลีพ", meaning: "นอนหลับ" },
          { word: "This morning", phonetic: "ดิส มอร์-นิ่ง", meaning: "เมื่อเช้านี้" }
        ],
        examples: [
          { en: "Did you see him?", th: "คุณเห็นเขาไหม?", sit: "ถามเพื่อนว่าเห็นผู้ชายคนนั้นไหม" },
          { en: "I didn't go yesterday.", th: "เมื่อวานฉันไม่ได้ไป", sit: "บอกว่าเมื่อวานไม่ได้ไปที่นั่น" },
          { en: "Did she buy a ticket?", th: "เธอซื้อตั๋วแล้วหรือยัง?", sit: "ถามเรื่องที่เพิ่งผ่านมาเมื่อกี้" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "ถามเพื่อนว่าเมื่อเช้าเห็นเพื่อนของเราไหม",
          q: "____ you see my friend this morning?",
          qTh: "คำแปล: เมื่อเช้าคุณเห็นเพื่อนของฉันไหม? (see = เห็น, this morning = เมื่อเช้านี้)",
          options: ["Are", "Did", "Does", "Was"],
          answer: 1,
          explain: "ถามเรื่องอดีต (this morning) โดยมีคำกริยา see จึงใช้ 'Did' นำหน้าครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่าเมื่อวานเธอไม่ได้ไปทำงานที่ออฟฟิศ",
          q: "She ____ go to the office yesterday.",
          qTh: "คำแปล: เมื่อวานเธอไม่ได้ไปออฟฟิศ (go = ไป, office = ออฟฟิศ, yesterday = เมื่อวาน)",
          options: ["doesn't", "didn't", "isn't", "not"],
          answer: 1,
          explain: "yesterday เป็นอดีต ใช้ 'didn't' + กริยาช่อง 1 (go) ครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่าเมื่อคืนฉันไม่ได้นอนเลย",
          q: "I ____ sleep well last night.",
          qTh: "คำแปล: เมื่อคืนฉันนอนหลับไม่ค่อยสนิท (sleep well = หลับสนิท, last night = เมื่อคืน)",
          options: ["don't", "didn't", "wasn't", "am not"],
          answer: 1,
          explain: "last night เป็นอดีต และ sleep เป็นคำกริยา จึงใช้ 'didn't' ครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["Did", "you", "see", "him"], distractors: ["Are", "he"], th: "คุณเห็นเขาไหม?" }
        }
      ]
    },
    {
      id: "grammar-S7",
      order: 7,
      title: "ด่านที่ 7: คำเชื่อมพื้นฐาน (and, or, but)",
      subtitle: "เชื่อมคำและประโยค 2 ท่อนเข้าด้วยกันด้วย 'และ / หรือ / แต่'",
      color: "#10B981",
      teach: {
        title: "ต่อประโยคให้ยาวขึ้นด้วย 3 คำเชื่อมยอดฮิต",
        rule: "เอา <strong>[ส่วนที่ 1] + [คำเชื่อม] + [ส่วนที่ 2]</strong> มาต่อกันตรงๆ เลย:<br>• <code>and</code> (แอนด์) = <strong>และ</strong> → ใช้เชื่อมสิ่งที่ไปด้วยกัน (ชอบทั้งคู่ / ทำทั้งคู่)<br>• <code>or</code> (ออร์) = <strong>หรือ</strong> → ใช้เชื่อมตัวเลือก 2 อย่าง (เลือกอันใดอันหนึ่ง)<br>• <code>but</code> (บัท) = <strong>แต่</strong> → ใช้เชื่อมความหมายที่ขัดแย้งกัน (เช่น ถูกแต่ดี, อยากไปแต่ไม่ว่าง)",
        vocabList: [
          { word: "And", phonetic: "แอนด์", meaning: "และ" },
          { word: "Or", phonetic: "ออร์", meaning: "หรือ" },
          { word: "But", phonetic: "บัท", meaning: "แต่" },
          { word: "Cheap", phonetic: "ชีพ", meaning: "ราคาถูก" },
          { word: "Good", phonetic: "กู๊ด", meaning: "ดี" },
          { word: "Hot", phonetic: "ฮ็อท", meaning: "ร้อน" },
          { word: "Iced", phonetic: "ไอซ์ด", meaning: "เย็น (ใส่น้ำแข็ง)" }
        ],
        examples: [
          { en: "I like tea and coffee.", th: "ฉันชอบชาและกาแฟ", sit: "บอกสิ่งที่ชอบ 2 อย่างพร้อมกัน" },
          { en: "Hot or iced coffee?", th: "กาแฟร้อนหรือเย็นดีครับ?", sit: "ถามลูกค้าให้เลือกอย่างใดอย่างหนึ่ง" },
          { en: "It is cheap, but good.", th: "มันถูก แต่มันดีนะ", sit: "ชมของที่ราคาไม่แพงแต่คุณภาพดี" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "ถามลูกค้าให้เลือกว่าจะรับกาแฟร้อนหรือชาเย็น",
          q: "Would you like hot coffee ____ iced tea?",
          qTh: "คำแปล: คุณอยากรับกาแฟร้อนหรือชาเย็นดีครับ? (would like = อยากรับ, tea = ชา)",
          options: ["or", "and", "but", "did"],
          answer: 0,
          explain: "'or' แปลว่า 'หรือ' ใช้เมื่อให้เลือกอย่างใดอย่างหนึ่งครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่าชอบทั้งอาหารไทยและอาหารญี่ปุ่น",
          q: "I love Thai food ____ Japanese food.",
          qTh: "คำแปล: ฉันชอบทั้งอาหารไทยและอาหารญี่ปุ่น (love = ชอบมาก, food = อาหาร)",
          options: ["but", "or", "and", "not"],
          answer: 2,
          explain: "ชอบทั้ง 2 อย่างไปด้วยกัน ใช้ 'and' (และ) ครับ"
        },
        {
          type: "grammar-mc",
          sit: "อยากไปเที่ยว แต่ไม่มีเวลา (ขัดแย้งกัน)",
          q: "I want to go, ____ I am very busy.",
          qTh: "คำแปล: ฉันอยากไปนะ แต่ฉันยุ่งมาก (want to go = อยากไป, busy = ยุ่ง)",
          options: ["and", "or", "but", "am"],
          answer: 2,
          explain: "ความหมายขัดแย้งกัน (อยากไป vs ยุ่ง) ใช้ 'but' (แต่) ครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["It", "is", "cheap", "but", "good"], distractors: ["or", "and"], th: "มันถูกแต่มันดี" }
        }
      ]
    },
    {
      id: "grammar-S8",
      order: 8,
      title: "ด่านที่ 8: เชื่อมเหตุผลและเงื่อนไข (because, so, if)",
      subtitle: "บอกสาเหตุว่า 'เพราะว่า', ผลลัพธ์ 'ดังนั้น', และเงื่อนไข 'ถ้า'",
      color: "#14B8A6",
      teach: {
        title: "พูดอธิบายเหตุและผลให้ดูเป็นมืออาชีพ",
        rule: "• <code>because</code> (บิ-คอส) = <strong>เพราะว่า</strong> → วางหน้าเหตุผล (ทำไม?)<br>• <code>so</code> (โซ) = <strong>ดังนั้น / เลย</strong> → วางหน้าผลลัพธ์ที่ตามมา<br>• <code>if</code> (อิฟ) = <strong>ถ้า / หาก</strong> → วางหน้าเงื่อนไข",
        vocabList: [
          { word: "Because", phonetic: "บิ-คอส", meaning: "เพราะว่า" },
          { word: "So", phonetic: "โซ", meaning: "ดังนั้น / จึง" },
          { word: "If", phonetic: "อิฟ", meaning: "ถ้า / หาก" },
          { word: "Rain", phonetic: "เรน", meaning: "ฝน / ฝนตก" },
          { word: "Free", phonetic: "ฟรี", meaning: "ว่าง / ฟรี" },
          { word: "Stay", phonetic: "สเทย์", meaning: "อยู่ / พัก" },
          { word: "Arrive", phonetic: "อะ-ไรฟ์", meaning: "มาถึง" }
        ],
        examples: [
          { en: "I stay home because it rains.", th: "ฉันอยู่บ้านเพราะว่าฝนตก", sit: "บอกเหตุผลว่าทำไมไม่ออกไปข้างนอก" },
          { en: "It rained, so I took a taxi.", th: "ฝนตก ดังนั้นฉันเลยนั่งแท็กซี่", sit: "บอกผลลัพธ์ที่ตัดสินใจทำ" },
          { en: "Call me if you are free.", th: "โทรหาฉันนะ ถ้าคุณว่าง", sit: "นัดเพื่อนแบบมีเงื่อนไข" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "อธิบายเหตุผลที่อยู่บ้านว่าเพราะฝนตกหนัก",
          q: "I stayed home ____ it rained heavily.",
          qTh: "คำแปล: ฉันอยู่บ้านเพราะว่าฝนตกหนัก (stayed home = อยู่บ้าน, heavily = หนัก)",
          options: ["but", "or", "because", "if"],
          answer: 2,
          explain: "บอกเหตุผล ใช้ 'because' (เพราะว่า) ครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกเงื่อนไขว่า 'ถ้า' ถึงสนามบินแล้วให้ส่งข้อความมา",
          q: "Send me a message ____ you arrive at the airport.",
          qTh: "คำแปล: ส่งข้อความหาฉันนะถ้าคุณมาถึงสนามบิน (message = ข้อความ, arrive = มาถึง)",
          options: ["because", "so", "if", "but"],
          answer: 2,
          explain: "เงื่อนไข (ถ้ามาถึงแล้ว) ใช้ 'if' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "หิวข้าว เลย (ดังนั้น) สั่งผัดไทย",
          q: "I was hungry, ____ I ordered Pad Thai.",
          qTh: "คำแปล: ฉันหิว ดังนั้นฉันเลยสั่งผัดไทย (hungry = หิว, ordered = สั่ง)",
          options: ["because", "so", "if", "or"],
          answer: 1,
          explain: "เชื่อมผลลัพธ์ที่ตามมา ใช้ 'so' (ดังนั้น/เลย) ครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["Call", "me", "if", "you", "are", "free"], distractors: ["because", "so"], th: "โทรหาฉันนะถ้าคุณว่าง" }
        }
      ]
    },
    {
      id: "grammar-S9",
      order: 9,
      title: "ด่านที่ 9: คำนำหน้านาม (a, an, the)",
      subtitle: "รู้ความหมายและวิธีวาง a / an / the หน้าคำนาม 1 ชิ้น",
      color: "#F59E0B",
      teach: {
        title: "คำนามนับได้ 1 ชิ้น ห้ามอยู่ลอยๆ ต้องมี a / an / the นำหน้า!",
        rule: "• <code>a</code> (อะ) = <strong>1 อันแบบไหนก็ได้</strong> (ใช้นำหน้าคำที่ขึ้นต้นด้วยเสียงพยัญชนะ เช่น <code>a pen, a cat</code>)<br>• <code>an</code> (แอน) = <strong>1 อันแบบไหนก็ได้</strong> (ใช้นำหน้าคำที่ขึ้นต้นด้วยเสียงสระ <code>a, e, i, o, u</code> เช่น <code>an apple, an egg</code>)<br>• <code>the</code> (เดอะ / ดิ) = <strong>อันนั้นแหละที่ชี้เฉพาะ</strong> รู้ตรงกันทั้งคนพูดและคนฟัง เช่น <code>the door</code> (ประตูห้องนี้)",
        vocabList: [
          { word: "A", phonetic: "อะ", meaning: "หนึ่ง (ทั่วไป หน้าพยัญชนะ)" },
          { word: "An", phonetic: "แอน", meaning: "หนึ่ง (ทั่วไป หน้าสระ a,e,i,o,u)" },
          { word: "The", phonetic: "เดอะ / ดิ", meaning: "อันนั้น (ชี้เฉพาะเจาะจง)" },
          { word: "Apple", phonetic: "แอพ-เพิล", meaning: "แอปเปิ้ล" },
          { word: "Egg", phonetic: "เอ็ก", meaning: "ไข่" },
          { word: "Pen", phonetic: "เพ็น", meaning: "ปากกา" },
          { word: "Door", phonetic: "ดอร์", meaning: "ประตู" }
        ],
        examples: [
          { en: "I have a pen and an egg.", th: "ฉันมีปากกา 1 ด้ามและไข่ 1 ฟอง", sit: "พูดถึงของทั่วไปอย่างละ 1 ชิ้น" },
          { en: "Close the door, please.", th: "กรุณาปิดประตูด้วย (ประตูบานนั้น)", sit: "ขอให้ช่วยปิดประตูห้องที่อยู่ด้วยกัน" },
          { en: "May I have an iced coffee?", th: "ขอไอซ์กาแฟ 1 แก้วได้ไหม?", sit: "สั่งเครื่องดื่มที่คาเฟ่ (iced ขึ้นต้นเสียงสระ)" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "สั่งอาหารเช้าเป็นไข่ 1 ฟอง",
          q: "I would like ____ egg and a coffee, please.",
          qTh: "คำแปล: ฉันขอไข่ 1 ฟองและกาแฟ 1 แก้วครับ (egg = ไข่, coffee = กาแฟ)",
          options: ["a", "an", "the", "to"],
          answer: 1,
          explain: "egg ขึ้นต้นด้วยเสียงสระ (เอ็ก) จึงใช้ 'an' นำหน้าครับ"
        },
        {
          type: "grammar-mc",
          sit: "ขอยืมปากกาทั่วไป 1 ด้าม",
          q: "Do you have ____ pen I can borrow?",
          qTh: "คำแปล: คุณมีปากกาให้ฉันยืมสักด้ามไหม? (pen = ปากกา, borrow = ยืม)",
          options: ["an", "a", "the", "are"],
          answer: 1,
          explain: "pen ขึ้นต้นด้วยเสียงพยัญชนะ (พ) และไม่ได้เจาะจงด้าม จึงใช้ 'a' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกให้เพื่อนปิดประตูห้องที่เรานั่งอยู่ด้วยกัน",
          q: "It's cold in here. Please close ____ door.",
          qTh: "คำแปล: ในนี้หนาว กรุณาปิดประตูด้วยนะ (cold = หนาว, close = ปิด, door = ประตู)",
          options: ["a", "an", "the", "in"],
          answer: 2,
          explain: "รู้ตรงกันว่าหมายถึงประตูบานไหน ใช้ 'the' ครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["I", "have", "an", "apple"], distractors: ["a", "are"], th: "ฉันมีแอปเปิ้ล 1 ลูก" }
        }
      ]
    },
    {
      id: "grammar-S10",
      order: 10,
      title: "ด่านที่ 10: คำบุพบทบอกที่ตั้งและทิศทาง (in, on, at, to, with)",
      subtitle: "วางคำบอกตำแหน่ง/เวลา/ปลายทางให้เป๊ะ ไม่ใช้สลับกัน",
      color: "#EAB308",
      teach: {
        title: "จำภาพ 5 คำบุพบทที่ใช้บ่อยที่สุด",
        rule: "• <code>in</code> (อิน) = <strong>ข้างใน</strong> (เช่น <code>in the bag</code> ในกระเป๋า, <code>in Bangkok</code> ในกรุงเทพฯ, หรือเดือน <code>in April</code>)<br>• <code>on</code> (ออน) = <strong>ข้างบนพื้นผิว</strong> (เช่น <code>on the table</code> บนโต๊ะ) หรือวันในสัปดาห์ (<code>on Monday</code>)<br>• <code>at</code> (แอ็ท) = <strong>จุดเฉพาะ / เวลาเป๊ะๆ</strong> (เช่น <code>at Siam Station</code>, <code>at 7 o'clock</code>, <code>look at</code>)<br>• <code>to</code> (ทู) = <strong>ไปยัง / ถึง</strong> (ใช้กับทิศทาง เช่น <code>go to the market</code>)<br>• <code>with</code> (วิธ) = <strong>กับ / ด้วยกัน</strong> (เช่น <code>come with me</code>)",
        vocabList: [
          { word: "In", phonetic: "อิน", meaning: "ใน / ข้างใน / เดือน" },
          { word: "On", phonetic: "ออน", meaning: "บน / วันในสัปดาห์" },
          { word: "At", phonetic: "แอ็ท", meaning: "ที่ (จุดเฉพาะ / โมงเวลา)" },
          { word: "To", phonetic: "ทู", meaning: "ไปยัง / ถึง" },
          { word: "With", phonetic: "วิธ", meaning: "กับ / ด้วย" },
          { word: "Table", phonetic: "เท-เบิล", meaning: "โต๊ะ" },
          { word: "Market", phonetic: "มาร์-เก็ต", meaning: "ตลาด" }
        ],
        examples: [
          { en: "The key is in the bag.", th: "กุญแจอยู่ในกระเป๋า (อยู่ข้างใน)", sit: "บอกตำแหน่งของที่เก็บไว้" },
          { en: "The menu is on the table.", th: "เมนูอยู่บนโต๊ะ (อยู่ข้างบน)", sit: "บอกตำแหน่งของที่วางอยู่" },
          { en: "Meet me at the station.", th: "เจอกันที่สถานีนะ (จุดนัดพบ)", sit: "นัดเพื่อนตามสถานที่" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "เรียกเพื่อนให้ดูรูปในมือถือ",
          q: "Look ____ this picture! Isn't it beautiful?",
          qTh: "คำแปล: ดูรูปนี้สิ! สวยใช่ไหมล่ะ? (look = มองดู, picture = รูปภาพ)",
          options: ["to", "at", "in", "on"],
          answer: 1,
          explain: "กริยา Look (มองดู) ใช้คู่กับ 'at' เสมอ (Look at = มองดูที่...)"
        },
        {
          type: "grammar-mc",
          sit: "นัดเจอเพื่อนที่สถานี BTS สยาม",
          q: "Let's meet ____ Siam Station at 5 p.m.",
          qTh: "คำแปล: มาเจอกันที่สถานีสยามตอน 5 โมงเย็นนะ (meet = เจอกัน, station = สถานี)",
          options: ["on", "at", "to", "in"],
          answer: 1,
          explain: "ระบุจุดนัดพบเฉพาะ (Siam Station) ใช้ 'at' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่ากุญแจอยู่ในกระเป๋า",
          q: "My room key is ____ my bag.",
          qTh: "คำแปล: กุญแจห้องของฉันอยู่ในกระเป๋า (key = กุญแจ, bag = กระเป๋า)",
          options: ["on", "to", "in", "at"],
          answer: 2,
          explain: "อยู่ข้างในกระเป๋า ใช้ 'in' ครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["Let's", "go", "to", "the", "market"], distractors: ["at", "in"], th: "ไปตลาดกันเถอะ" }
        }
      ]
    },
    {
      id: "grammar-S11",
      order: 11,
      title: "ด่านที่ 11: คำถามและสูตรฮิต (How much / How do I / Where / No)",
      subtitle: "รวมประโยคถามราคา ถามทาง และตอบปฏิเสธที่ใช้จริงทุกวัน",
      color: "#8B5CF6",
      teach: {
        title: "สูตรตั้งคำถามและคำตอบใช้จริงในชีวิตประจำวัน",
        rule: "• <code>Where is ...?</code> = <strong>...อยู่ที่ไหน?</strong> (ใช้ถามทาง/สถานที่)<br>• <code>How much is this?</code> = <strong>อันนี้ราคาเท่าไร?</strong> (ใช้ตอนซื้อของ)<br>• <code>How do I ...?</code> = <strong>ฉันจะ...ได้ยังไง?</strong> (เช่น <code>How do I get to Asok?</code> — ไม่พูดลอยๆ ว่า How to get...)<br>• <code>No</code> vs <code>Not</code> = <code>No</code> วางหน้าคำนามแปลว่า \"ไม่มี\" (<code>No cash</code>) หรือตอบสั้นๆ \"ไม่\" ส่วน <code>Not</code> ใช้คู่กับกริยาช่วย (<code>I am not</code>)",
        vocabList: [
          { word: "Where", phonetic: "แวร์", meaning: "ที่ไหน" },
          { word: "How much", phonetic: "ฮาว มัช", meaning: "ราคาเท่าไร / มากแค่ไหน" },
          { word: "How do I", phonetic: "ฮาว ดู ไอ", meaning: "ฉันจะ...ได้ยังไง" },
          { word: "No", phonetic: "โน", meaning: "ไม่ / ไม่มี (วางหน้านาม)" },
          { word: "Cash", phonetic: "แคช", meaning: "เงินสด" },
          { word: "Shirt", phonetic: "เชิร์ต", meaning: "เสื้อเชิ้ต" },
          { word: "Restroom", phonetic: "เรสท์-รูม", meaning: "ห้องน้ำ" }
        ],
        examples: [
          { en: "How much is this?", th: "อันนี้ราคาเท่าไร?", sit: "ซื้อของที่ร้านค้า / ตลาดนัด" },
          { en: "How do I get to Asok?", th: "ฉันจะไปอโศกได้ยังไง?", sit: "ถามทางไปสถานีหรือสถานที่" },
          { en: "Where is the restroom?", th: "ห้องน้ำอยู่ที่ไหน?", sit: "ถามทางไปห้องน้ำในห้าง/ร้าน" },
          { en: "No problem! I have no cash.", th: "ไม่มีปัญหา! ฉันไม่มีเงินสดเลย", sit: "ตอบรับสบายๆ / บอกว่าไม่มีเงินสด" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "หยิบเสื้อที่ตลาดนัดขึ้นมาถามราคาแม่ค้า",
          q: "Excuse me, ____ is this shirt?",
          qTh: "คำแปล: ขอโทษครับ เสื้อตัวนี้ราคาเท่าไรครับ? (excuse me = ขอโทษ, shirt = เสื้อ)",
          options: ["how to", "how much", "where", "no"],
          answer: 1,
          explain: "ถามราคาสิ่งของใช้ 'How much' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "ถามพนักงานว่าห้องน้ำอยู่ที่ไหน",
          q: "Excuse me, ____ is the restroom?",
          qTh: "คำแปล: ขอโทษค่ะ ห้องน้ำอยู่ที่ไหนคะ? (restroom = ห้องน้ำ)",
          options: ["How much", "How to", "Where", "Did"],
          answer: 2,
          explain: "ถามสถานที่/ตำแหน่งว่าอยู่ที่ไหน ใช้ 'Where' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกพนักงานว่าไม่มีเงินสดติดตัวเลย",
          q: "Can I pay by card? I have ____ cash.",
          qTh: "คำแปล: จ่ายด้วยบัตรได้ไหม? ฉันไม่มีเงินสด (pay by card = จ่ายด้วยบัตร, cash = เงินสด)",
          options: ["not", "no", "didn't", "don't"],
          answer: 1,
          explain: "วางหน้าคำนาม (cash) เพื่อบอกว่า 'ไม่มี' ใช้ 'no' (I have no cash) ครับ"
        },
        {
          type: "sentence",
          sentence: { words: ["How", "much", "is", "this"], distractors: ["to", "where"], th: "อันนี้ราคาเท่าไร?" }
        }
      ]
    },
    {
      id: "grammar-S12",
      order: 12,
      title: "ด่านที่ 12: วิธีอ่านและนับเลข 10 ถึง 1,000,000",
      subtitle: "เข้าใจหลักนับเลข 10, 100, 1,000, 10,000 (หมื่น), 100,000 (แสน) และ 1,000,000",
      color: "#06B6D4",
      teach: {
        title: "จำง่ายๆ: ภาษาอังกฤษนับทีละ 3 หลัก (ไม่มีคำว่า หมื่น / แสน)",
        rule: "• <strong>10–99:</strong> เอาหลักสิบ + หลักหน่วย เช่น <code>25 = Twenty-five</code>, <code>40 = Forty</code> (ไม่มี u)<br>• <strong>100 (ร้อย):</strong> ใช้ <code>Hundred</code> เช่น <code>100 = One hundred</code>, <code>350 = Three hundred fifty</code><br>• <strong>1,000 (พัน):</strong> ใช้ <code>Thousand</code> เช่น <code>1,000 = One thousand</code><br>• <strong>10,000 (หมื่น) = สิบพัน:</strong> <code>Ten thousand</code> (10 × 1,000)<br>• <strong>100,000 (แสน) = หนึ่งร้อยพัน:</strong> <code>One hundred thousand</code> (100 × 1,000)<br>• <strong>1,000,000 (ล้าน):</strong> <code>One million</code>",
        vocabList: [
          { word: "Ten", phonetic: "เท็น", meaning: "สิบ (10)" },
          { word: "Hundred", phonetic: "ฮัน-เดรด", meaning: "ร้อย (100)" },
          { word: "Thousand", phonetic: "เทา-ซันด์", meaning: "พัน (1,000)" },
          { word: "Ten thousand", phonetic: "เท็น เทา-ซันด์", meaning: "หนึ่งหมื่น (10,000)" },
          { word: "Hundred thousand", phonetic: "ฮัน-เดรด เทา-ซันด์", meaning: "หนึ่งแสน (100,000)" },
          { word: "Million", phonetic: "มิล-เลียน", meaning: "ล้าน (1,000,000)" },
          { word: "Cost", phonetic: "คอสท์", meaning: "มีราคา" },
          { word: "Baht", phonetic: "บาท", meaning: "บาท (สกุลเงินไทย)" }
        ],
        table: [
          ["ตัวเลข", "ภาษาอังกฤษ", "หลักคิดแบบไทย"],
          ["10", "Ten", "สิบ"],
          ["100", "One hundred", "หนึ่งร้อย"],
          ["1,000", "One thousand", "หนึ่งพัน"],
          ["10,000", "Ten thousand", "สิบพัน = หนึ่งหมื่น"],
          ["100,000", "One hundred thousand", "ร้อยพัน = หนึ่งแสน"],
          ["1,000,000", "One million", "หนึ่งล้าน"]
        ],
        examples: [
          { en: "Ten thousand baht.", th: "หนึ่งหมื่นบาท (10,000)", sit: "บอกราคาของ/ค่าใช้จ่ายหลักหมื่น" },
          { en: "One hundred thousand.", th: "หนึ่งแสน (100,000)", sit: "บอกจำนวนคน/ยอดเงินหลักแสน" },
          { en: "Two thousand five hundred.", th: "สองพันห้าร้อย (2,500)", sit: "บอกราคาโรงแรม/ตั๋วเครื่องบิน" },
          { en: "One million people.", th: "หนึ่งล้านคน (1,000,000)", sit: "บอกจำนวนประชากร/ยอดวิว" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "บอกราคาโทรศัพท์ 10,000 บาทให้นักท่องเที่ยวฟัง",
          q: "10,000 ภาษาอังกฤษอ่านว่าอะไร?",
          qTh: "คำแปล: หนึ่งหมื่น (10 × 1,000)",
          options: ["Ten hundred", "Ten thousand", "One hundred thousand", "Ten million"],
          answer: 1,
          explain: "10,000 คือ 10 × พัน อ่านว่า 'Ten thousand' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "อ่านยอดเงิน 100,000 บาทในเอกสาร",
          q: "100,000 ภาษาอังกฤษอ่านว่าอะไร?",
          qTh: "คำแปล: หนึ่งแสน (100 × 1,000)",
          options: ["One hundred thousand", "Ten thousand", "One thousand hundred", "One million"],
          answer: 0,
          explain: "100,000 คือ 100 × พัน อ่านว่า 'One hundred thousand' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "บอกราคาห้องพัก 2,500 บาท",
          q: "2,500 ภาษาอังกฤษอ่านว่าอะไร?",
          qTh: "คำแปล: สองพันห้าร้อย (2,000 + 500)",
          options: ["Two hundred fifty", "Twenty-five thousand", "Two thousand five hundred", "Two million five hundred"],
          answer: 2,
          explain: "2,000 (Two thousand) + 500 (five hundred) = Two thousand five hundred"
        },
        {
          type: "sentence",
          sentence: { words: ["It", "costs", "ten", "thousand", "baht"], distractors: ["hundred", "million"], th: "มันราคาหนึ่งหมื่นบาท" }
        }
      ]
    }
  ];
})();
