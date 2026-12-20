(function () {
  window.LINGO_DATA = window.LINGO_DATA || {};

  window.LINGO_DATA.GRAMMAR_STAGES = [
    // =========================================================================
    // TRACK 1: ปูพื้นเสียง & โครงสร้างหลักของประโยค (order 0..5, 72 exercises)
    // =========================================================================
    {
      id: "grammar-S0",
      order: 0,
      track: 1,
      title: "ด่านที่ 0: ปูพื้นจากศูนย์ (A E I O U & อ่านคำง่ายๆ)",
      subtitle: "หลักผสมสระ 5 ตัว ตัวใบ้ท้ายคำ และคู่เสียงฮิตก่อนเริ่มแต่งประโยค",
      color: "#0F766E",
      teach: {
        title: "ความลับ 3 ข้อที่ทำให้อ่านคำศัพท์อังกฤษออกเร็วขึ้น",
        formulaBlocks: [
          { role: "s", label: "พยัญชนะต้น", example: "M / P / S" },
          { role: "v", label: "สระ A E I O U", example: "a / e / i / o / u" },
          { role: "o", label: "ตัวสะกด", example: "p / n / t" }
        ],
        rule: "ไม่ต้องท่องทั้ง 26 ตัวให้เครียด แค่รู้หลัก 3 ข้อนี้ก่อน:<br>• <strong>1) สระหลักมี 5 ตัว (A E I O U):</strong> <code>A</code> = แอ/เอ (<code>cat</code> แคท), <code>E</code> = เอ/อี (<code>pen</code> เพ็น), <code>I</code> = อิ/ไอ (<code>sit</code> ซิท), <code>O</code> = ออ/โอ (<code>hot</code> ฮ็อท), <code>U</code> = อะ/อุ (<code>sun</code> ซัน)<br>• <strong>2) อ่านเหมือนผสมคำไทย:</strong> พยัญชนะต้น + สระ + ตัวสะกด เช่น <code>M-A-P</code> = ม + แอ + พ = <strong>แม็พ</strong> (แผนที่)<br>• <strong>3) ตัวใบ้ & เสียงคู่ยอดฮิต:</strong> ตัว <code>e</code> ท้ายคำมักไม่ออกเสียงแต่ช่วยยืดสระหน้า เช่น <code>rice</code> (ไรซ์ = ข้าว), <code>Wr-</code>/<code>Kn-</code> ไม่ออกเสียงตัวหน้า เช่น <code>write</code> (ไรท์), <code>know</code> (โนว์) และคู่เสียง <code>th</code> (แตะลิ้นที่ฟัน), <code>sh</code> (พ่นลม 'ช'), <code>ch</code> (ช ชัดๆ)",
        thVsEn: [
          {
            thaiLiteral: "เขียน 'แม็พ' ตรงเสียง",
            wrongEn: "mep / mip",
            rightEn: "map",
            why: "สระเสียง 'แอ' ในคำพยางค์เดียวใช้ตัว A ไม่ใช่ E หรือ I"
          },
          {
            thaiLiteral: "อ่านตามตัวอักษรทุกตัว (วอ-ไร-เตะ)",
            wrongEn: "w-ri-te",
            rightEn: "write (ไรท์)",
            why: "ตัว W หน้า r และตัว e ท้ายคำเป็นตัวใบ้ ไม่ออกเสียง"
          }
        ],
        traps: [
          "ห้ามอ่านตัว e ท้ายคำในคำอย่าง cake, rice, like, home เป็นพยางค์เพิ่ม",
          "คำขึ้นต้นด้วย kn- (know, knife) และ wr- (write, wrong) ไม่ออกเสียงตัวแรก",
          "เสียง ch (chair) กับ sh (shop) ต่างกัน อย่าอ่านสลับกันเพราะความหมายเปลี่ยน"
        ],
        vocabList: [
          { word: "Map", phonetic: "แม็พ", meaning: "แผนที่ (M+A+P)" },
          { word: "Pen", phonetic: "เพ็น", meaning: "ปากกา (P+E+N)" },
          { word: "Sit", phonetic: "ซิท", meaning: "นั่ง (S+I+T)" },
          { word: "Hot", phonetic: "ฮ็อท", meaning: "ร้อน (H+O+T)" },
          { word: "Sun", phonetic: "ซัน", meaning: "พระอาทิตย์ (S+U+N)" },
          { word: "Rice", phonetic: "ไรซ์", meaning: "ข้าว (e ท้ายไม่ออกเสียง)" },
          { word: "Write", phonetic: "ไรท์", meaning: "เขียน (W ไม่ออกเสียง)" },
          { word: "Know", phonetic: "โนว์", meaning: "รู้ (K ไม่ออกเสียง)" }
        ],
        examples: [
          { en: "Look at the map.", th: "ดูแผนที่สิ (M-A-P = แม็พ)", sit: "ฝึกอ่านคำพยางค์เดียว" },
          { en: "Write your name with a pen.", th: "เขียนชื่อด้วยปากกา (P-E-N = เพ็น)", sit: "สังเกตตัว W ที่ไม่ออกเสียง" },
          { en: "I like hot rice.", th: "ฉันชอบข้าวร้อนๆ", sit: "ฝึกอ่านสระผสมและตัว e ท้ายคำ" }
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
          explain: "P (พ) + E (เอ) + N (น) อ่านว่า 'เพ็น' แปลว่าปากกาครับ"
        },
        {
          type: "grammar-mc",
          sit: "เลือกสระกลางให้ตรงกับเสียงอ่าน 'ซัน'",
          q: "คำว่า 'Sun' (พระอาทิตย์) ใช้สระตัวไหนตรงกลาง?",
          qTh: "ในคำสั้นๆ เสียงสระ 'อะ' มักใช้ตัวไหน?",
          options: ["A", "E", "I", "U"],
          answer: 3,
          explain: "ตัว U ในคำพยางค์เดียวที่มีตัวสะกดมักออกเสียง 'อะ' เช่น Sun (ซัน), Bus (บัส), Cup (คัพ)"
        },
        {
          type: "grammar-mc",
          sit: "รู้ทันตัวอักษรใบ้ในภาษาอังกฤษ",
          q: "คำว่า 'Write' (เขียน) มีตัวไหนที่ไม่ออกเสียงเลย?",
          qTh: "ลองกดฟังเสียงแล้วสังเกตเสียงแรก",
          options: ["ตัว R", "ตัว I", "ตัว W (ข้างหน้า)", "ตัว T"],
          answer: 2,
          explain: "กลุ่ม 'wr-' เช่น write, wrong ตัว W จะไม่ออกเสียง เริ่มอ่านที่ R ว่า 'ไรท์'"
        },
        {
          type: "grammar-mc",
          sit: "เจอคำว่า 'Know' (รู้/รู้จัก) ขึ้นต้นด้วย kn-",
          q: "คำว่า 'Know' อ่านออกเสียงว่าอย่างไร?",
          qTh: "ตัว K ด้านหน้าเป็นตัวใบ้",
          options: ["คะ-โนว์", "โนว์", "คาว", "นอท"],
          answer: 1,
          explain: "กลุ่ม 'kn-' เช่น know, knife ไม่ออกเสียงตัว K อ่านเริ่มที่ N ว่า 'โนว์'"
        },
        {
          type: "grammar-mc",
          sit: "แยกเสียงสระ A / E / I / O",
          q: "คำว่า 'Hot' (ร้อน) และ 'Map' (แผนที่) ใช้สระตัวไหนตามลำดับ?",
          qTh: "Hot = ฮ็อท (ออ), Map = แม็พ (แอ)",
          options: ["O และ A", "A และ O", "U และ E", "I และ A"],
          answer: 0,
          explain: "Hot ใช้ตัว O (เสียงออ) ส่วน Map ใช้ตัว A (เสียงแอ)"
        },
        {
          type: "grammar-mc",
          sit: "อ่านคำที่ลงท้ายด้วยตัว e",
          q: "คำว่า 'Rice' (ข้าว) อ่านออกเสียงกี่พยางค์?",
          qTh: "ตัว e ปิดท้ายไม่ออกเสียงเพิ่ม",
          options: ["1 พยางค์ (ไรซ์)", "2 พยางค์ (ไร-เซะ)", "2 พยางค์ (รี-เค)", "3 พยางค์ (รี-อิ-เซะ)"],
          answer: 0,
          explain: "ตัว e ท้ายคำใน Rice เป็นตัวใบ้ช่วยยืดเสียง I เป็น 'ไอ' จึงอ่าน 1 พยางค์ว่า 'ไรซ์'"
        },
        {
          type: "sentence",
          sentence: {
            words: ["Look", "at", "the", "map"],
            distractors: ["pen", "sun"],
            th: "ดูแผนที่สิ",
            pattern: "กริยาคำสั่ง (Look at) + คำนำหน้านาม (the) + คำนาม (map)",
            explain: "คำสั่งเริ่มด้วยกริยาได้ทันที Look at the map = ดูที่แผนที่"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "have", "a", "pen"],
            distractors: ["hot", "map"],
            th: "ฉันมีปากกาหนึ่งด้าม",
            pattern: "ประธาน (I) + กริยา (have) + a + คำนาม (pen)",
            explain: "เรียงตรงๆ แบบ I + have + a + pen โดยต้องมี a หน้าคำนาม 1 ชิ้น"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "like", "hot", "rice"],
            distractors: ["cold", "pen"],
            th: "ฉันชอบข้าวร้อนๆ",
            pattern: "ประธาน (I) + กริยา (like) + ขยาย (hot) + กรรม (rice)",
            explain: "เอาคำขยาย 'hot' (ร้อน) วางไว้หน้า 'rice' (ข้าว) เสมอ"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Please", "sit", "near", "the", "sun"],
            distractors: ["write", "hot"],
            th: "กรุณานั่งใกล้แสงแดด",
            pattern: "Please + กริยา (sit) + ตำแหน่ง (near the sun)",
            explain: "วาง Please ไว้ต้นประโยคเพื่อความสุภาพ แล้วตามด้วยกริยา sit"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "know", "this", "short", "word"],
            distractors: ["map", "hot"],
            th: "ฉันรู้คำสั้นคำนี้",
            pattern: "ประธาน (I) + กริยา (know) + คำชี้เฉพาะ (this) + ขยาย (short) + นาม (word)",
            explain: "this มาก่อนคำขยาย short แล้วค่อยตามด้วยคำนาม word"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Write", "your", "name", "with", "a", "pen"],
            distractors: ["rice", "the", "sit"],
            th: "เขียนชื่อของคุณด้วยปากกา",
            pattern: "กริยา (Write) + กรรม (your name) + เครื่องมือ (with a pen)",
            explain: "ใส่กริยาและกรรมให้จบก่อน แล้วค่อยต่อส่วนเครื่องมือ 'with a pen' ท้ายประโยค"
          }
        }
      ]
    },
    {
      id: "grammar-WO1",
      order: 1,
      track: 1,
      title: "ด่านที่ 1: โครงสร้างหลัก S + V + O (ขึ้นต้น-จบยังไง)",
      subtitle: "หัวใจการแต่งประโยค: ประธานวางไหน กริยาวางไหน กรรมวางไหน ห้ามละประธานแบบไทย",
      color: "#0284C7",
      teach: {
        title: "ประโยคภาษาอังกฤษต้องขึ้นต้นด้วยอะไร และจบด้วยอะไร?",
        formulaBlocks: [
          { role: "s", label: "1. ประธาน (S: ใคร)", example: "I / She / The cat" },
          { role: "v", label: "2. กริยา (V: ทำอะไร)", example: "eat / drinks / sleep" },
          { role: "o", label: "3. กรรม (O: อะไร/ใคร)", example: "rice / tea / me" }
        ],
        rule: "นี่คือกฎข้อสำคัญที่สุดของคนไทยเริ่มเรียนแต่งประโยค:<br>• <strong>1) ประโยคบอกเล่าเริ่มด้วย 'ใคร' (ประธาน) เสมอ:</strong> ภาษาไทยชอบตัดประธานทิ้ง เช่น <em>'หิว'</em>, <em>'กินแล้ว'</em>, <em>'ฝนตก'</em> แต่ภาษาอังกฤษ <strong>ห้ามละประธาน!</strong> ต้องมี S + V ครบคู่เสมอ<br>• <strong>2) ลำดับตายตัว S + V + O:</strong> <code>[ใคร]</code> + <code>[ทำอะไร]</code> + <code>[กับอะไร/ใคร]</code> เช่น <code>I</code> (ฉัน) + <code>drink</code> (ดื่ม) + <code>water</code> (น้ำ)<br>• <strong>3) กริยาบางตัวไม่ต้องมีกรรม:</strong> จบแค่ S + V ได้ เช่น <code>I sleep.</code> (ฉันนอน), <code>She smiled.</code> (เธอยิ้ม)<br>• <strong>4) กฎเปิด-ปิดประโยค:</strong> ตัวอักษรแรกต้องเป็น <strong>ตัวพิมพ์ใหญ่</strong> และต้องปิดท้ายด้วยจุด <code>.</code> (บอกเล่า) หรือ <code>?</code> (คำถาม)",
        thVsEn: [
          {
            thaiLiteral: "หิว (ไม่มีประธาน ไม่มีกริยา)",
            wrongEn: "Hungry.",
            rightEn: "I am hungry.",
            why: "ภาษาอังกฤษต้องมีประธาน (I) และกริยาเชื่อม (am) เสมอ ห้ามพูดคำคุณศัพท์ลอยๆ"
          },
          {
            thaiLiteral: "ฝนตกแล้ว (ไม่มีประธาน)",
            wrongEn: "Is raining.",
            rightEn: "It is raining.",
            why: "เรื่องอากาศ/เวลาต้องใช้ 'It' เป็นประธานเสมอ"
          },
          {
            thaiLiteral: "ฉันข้าว กิน (เรียงสลับ)",
            wrongEn: "I rice eat.",
            rightEn: "I eat rice.",
            why: "กริยา (eat) ต้องอยู่ระหว่างประธาน (I) กับกรรม (rice) เสมอ"
          }
        ],
        traps: [
          "ห้ามละประธานในประโยคบอกเล่า แม้คนฟังจะรู้อยู่แล้วว่าหมายถึงใคร (ยกเว้นประโยคคำสั่งเช่น 'Sit down.')",
          "อย่าลืมจุดปิดท้ายประโยค (.) และขึ้นต้นตัวพิมพ์ใหญ่เสมอ",
          "ประโยคต้องมี 'กริยา' อย่างน้อย 1 ตัวทุกครั้ง (ถ้าไม่มีการกระทำ ให้ใช้ is/am/are)"
        ],
        table: [
          ["รูปแบบประโยค", "โครงสร้าง", "ตัวอย่าง"],
          ["ไม่มีกรรม (จบได้เลย)", "S + V", "I sleep. (ฉันนอน)"],
          ["มีกรรมรับการกระทำ", "S + V + O", "She eats noodles. (เธอกินก๋วยเตี๋ยว)"],
          ["บอกสภาพ/ความรู้สึก", "S + is/am/are + Adj", "We are ready. (พวกเราพร้อมแล้ว)"]
        ],
        vocabList: [
          { word: "Eat", phonetic: "อีท", meaning: "กิน (กริยา)" },
          { word: "Drink", phonetic: "ดริงก์", meaning: "ดื่ม (กริยา)" },
          { word: "Sleep", phonetic: "สลีป", meaning: "นอน (ไม่ต้องมีกรรม)" },
          { word: "Read", phonetic: "รีด", meaning: "อ่าน (กริยา)" },
          { word: "Book", phonetic: "บุ๊ก", meaning: "หนังสือ (กรรม/คำนาม)" },
          { word: "Rain", phonetic: "เรน", meaning: "ฝน / ฝนตก" },
          { word: "Ready", phonetic: "เรด-ดี้", meaning: "พร้อม (คำคุณศัพท์)" },
          { word: "Smile", phonetic: "สไมล์", meaning: "ยิ้ม (กริยา)" }
        ],
        examples: [
          { en: "I drink water.", th: "ฉัน (S) ดื่ม (V) น้ำ (O)", sit: "ประโยค 3 ส่วนมาตรฐาน" },
          { en: "The baby sleeps.", th: "ทารก (S) นอนหลับ (V)", sit: "ประโยคที่ไม่ต้องมีกรรม" },
          { en: "She reads a book.", th: "เธอ (S) อ่าน (V) หนังสือ (O)", sit: "ประธาน 1 คน + กริยา + กรรม" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "ตรวจความเข้าใจโครงสร้างประโยคหลัก",
          q: "ตำแหน่งใดในประโยคบอกเล่า 'I eat rice.' คือกรรม (Object)?",
          qTh: "จำสูตร S (ประธาน) + V (กริยา) + O (กรรม)",
          options: ["I", "eat", "rice", "ไม่มีกรรม"],
          answer: 2,
          explain: "I = ประธาน (ผู้ทำ), eat = กริยา (การกระทำ), rice = กรรม (สิ่งที่ถูกกิน)"
        },
        {
          type: "grammar-mc",
          sit: "เลือกโครงสร้างที่ครบส่วนสำหรับประโยคบอกเล่า",
          q: "ประโยคภาษาอังกฤษที่สมบูรณ์ต้องมีอย่างน้อย 2 ส่วนใด?",
          qTh: "แม้จะไม่มีกรรมก็ยังเป็นประโยคได้",
          options: ["ประธาน (S) + กริยา (V)", "กรรม (O) + คำขยาย (Adj)", "คำขยาย (Adj) + เวลา (Time)", "บุพบท + กรรม (O)"],
          answer: 0,
          explain: "ทุกประโยคอังกฤษต้องมีอย่างน้อย ประธาน (S) + กริยา (V) เช่น 'I sleep.' หรือ 'It rains.'"
        },
        {
          type: "grammar-mc",
          sit: "แก้กับดักละประธานแบบภาษาไทย",
          q: "อยากพูดว่า 'ฝนตก' ข้อใดเขียนเป็นประโยคภาษาอังกฤษที่ถูกต้อง?",
          qTh: "เรื่องอากาศต้องหาประธานมาวางข้างหน้า",
          options: ["Rains.", "Is raining.", "It is raining.", "Rain is."],
          answer: 2,
          explain: "ภาษาอังกฤษห้ามละประธาน เรื่องอากาศต้องใช้ 'It' นำหน้า → It is raining."
        },
        {
          type: "grammar-mc",
          sit: "สังเกตการเรียง S + V + O ให้ถูกต้อง",
          q: "ข้อใดเรียงประโยค 'ฉันอ่านหนังสือ' ได้ถูกต้อง?",
          qTh: "ระวังอย่าเอากรรมไปวางหน้ากริยา",
          options: ["I a book read.", "Read I a book.", "I read a book.", "A book read I."],
          answer: 2,
          explain: "เรียงตามลำดับ S (I) + V (read) + O (a book) → I read a book."
        },
        {
          type: "grammar-mc",
          sit: "ปิดท้ายประโยคและขึ้นต้นให้ถูกหลัก",
          q: "ประโยค 'we drink coffee' เขียนแบบถูกต้องตามหลักได้อย่างไร?",
          qTh: "ดูตัวพิมพ์ใหญ่หน้าประโยคและเครื่องหมายท้ายประโยค",
          options: ["We drink coffee.", "we drink coffee?", "We Coffee drink.", "Drink we coffee."],
          answer: 0,
          explain: "ประโยคบอกเล่าต้องขึ้นต้นตัวพิมพ์ใหญ่ (We) และจบด้วยจุด (.)"
        },
        {
          type: "grammar-mc",
          sit: "แยกกริยาที่ต้องมีกรรม vs ไม่ต้องมีกรรม",
          q: "ประโยคใดสมบูรณ์แล้วแม้จะจบแค่ 2 คำ (S + V)?",
          qTh: "เลือกประโยคที่กริยาจบในตัวเองได้",
          options: ["I want.", "She sleeps.", "He likes.", "They buy."],
          answer: 1,
          explain: "'sleeps' (นอน) จบความหมายได้เอง ส่วน want/likes/buy ต้องบอกเพิ่มว่าต้องการ/ชอบ/ซื้ออะไร"
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "drink", "water"],
            distractors: ["sleep", "eat"],
            th: "ฉันดื่มน้ำ",
            pattern: "ประธาน (I) + กริยา (drink) + กรรม (water)",
            explain: "เรียงตรงตัว S + V + O → I drink water"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "are", "ready"],
            distractors: ["is", "read"],
            th: "พวกเราพร้อมแล้ว",
            pattern: "ประธาน (We) + กริยาเชื่อม (are) + สภาพ (ready)",
            explain: "ready เป็นคำคุณศัพท์ ต้องมี are เชื่อมหลัง We"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "reads", "a", "book"],
            distractors: ["read", "sleeps"],
            th: "เธออ่านหนังสือหนึ่งเล่ม",
            pattern: "ประธาน (She) + กริยา (reads) + กรรม (a book)",
            explain: "วางกริยา reads ไว้ระหว่างประธาน She และกรรม a book"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["The", "cat", "eats", "fish"],
            distractors: ["water", "drinks"],
            th: "แมวกินปลา",
            pattern: "ประธาน (The cat) + กริยา (eats) + กรรม (fish)",
            explain: "ประธานคือ The cat (2 คำรวมเป็นก้อนเดียว) ตามด้วยกริยา eats และกรรม fish"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["My", "brother", "cooks", "rice", "every", "day"],
            distractors: ["cook", "water"],
            th: "พี่ชายของฉันทำข้าวทุกวัน",
            pattern: "ประธาน (My brother) + กริยา (cooks) + กรรม (rice) + เวลา (every day)",
            explain: "วางส่วน S + V + O ให้ครบก่อน แล้วปิดท้ายด้วยเวลา 'every day'"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "am", "learning", "English", "with", "my", "friend"],
            distractors: ["is", "rice", "eat"],
            th: "ฉันกำลังเรียนภาษาอังกฤษกับเพื่อนของฉัน",
            pattern: "ประธาน (I) + กริยา (am learning) + กรรม (English) + ส่วนขยาย (with my friend)",
            explain: "ขึ้นต้นด้วยประธานและกริยา ตามด้วยกรรม English แล้วปิดท้ายด้วยกับใคร"
          }
        }
      ]
    },
    {
      id: "grammar-S1",
      order: 2,
      track: 1,
      title: "ด่านที่ 2: ประธาน 7 ตัวหลัก (I, You, We, They, He, She, It)",
      subtitle: "แทนชื่อคน สัตว์ และสิ่งของเป็นคำสรรพนามประธานให้เป๊ะก่อนผันกริยา",
      color: "#6366F1",
      teach: {
        title: "7 คำเรียก 'ใคร' ที่ต้องขึ้นต้นประโยคเป็นประจำ",
        formulaBlocks: [
          { role: "s", label: "ประธาน 7 ตัว", example: "I / You / We / They / He / She / It" },
          { role: "v", label: "กริยา", example: "is / live / likes" },
          { role: "o", label: "ส่วนที่ตามมา", example: "my teacher / Bangkok" }
        ],
        rule: "ก่อนผันกริยาได้ ต้องรู้ว่าประธานในประโยคแทนสรรพนามตัวไหน:<br>• <code>I</code> = ฉัน / ผม (เขียนตัวพิมพ์ใหญ่เสมอ)<br>• <code>You</code> = คุณ / พวกคุณ<br>• <code>We</code> = พวกเรา (มี <code>I</code> รวมอยู่ด้วย เช่น <code>Tom and I</code> = <code>We</code>)<br>• <code>They</code> = พวกเขา / พวกมัน (2 คน หรือ 2 สิ่งขึ้นไป ไม่มีฉัน)<br>• <code>He</code> = เขาผู้ชาย 1 คน (เช่น <code>My dad</code>, <code>John</code>)<br>• <code>She</code> = เธอผู้หญิง 1 คน (เช่น <code>My mom</code>, <code>Lisa</code>)<br>• <code>It</code> = มัน (สิ่งของ 1 ชิ้น, สัตว์ 1 ตัว, อากาศ, เวลา)",
        thVsEn: [
          {
            thaiLiteral: "ฉันตัวเล็กเขียน i ได้",
            wrongEn: "i live in Thailand.",
            rightEn: "I live in Thailand.",
            why: "คำว่า 'I' (ฉัน) ต้องเขียนตัวพิมพ์ใหญ่เสมอไม่ว่าจะอยู่ตรงไหนของประโยค"
          },
          {
            thaiLiteral: "แมว 2 ตัวใช้ it (เพราะเป็นสัตว์)",
            wrongEn: "Two cats? It is cute.",
            rightEn: "Two cats? They are cute.",
            why: "สัตว์/สิ่งของที่มีตั้งแต่ 2 ขึ้นไป ต้องใช้ 'They' ไม่ใช่ 'It'!"
          }
        ],
        traps: [
          "ใช้ 'It' กับสัตว์/สิ่งของ 1 ตัวเท่านั้น ถ้ามี 2 ขึ้นไปต้องใช้ 'They'",
          "ถ้ามีคำว่า 'and I' (เช่น 'Anna and I') แทนด้วย 'We' เสมอ ไม่ใช่ 'They'",
          "ห้ามเขียน 'My sister she is nice.' ซ้ำประธาน 2 ตัวในประโยคเดียวกัน"
        ],
        table: [
          ["กลุ่มคำนาม", "แทนด้วย", "ตัวอย่าง"],
          ["Lisa / My mom", "She", "She is kind."],
          ["Somchai / My dad", "He", "He works hard."],
          ["A phone / The dog", "It", "It is new."],
          ["My friend and I", "We", "We are happy."],
          ["Two dogs / Tom & Ann", "They", "They live here."]
        ],
        vocabList: [
          { word: "I", phonetic: "ไอ", meaning: "ฉัน / ผม" },
          { word: "You", phonetic: "ยู", meaning: "คุณ / พวกคุณ" },
          { word: "We", phonetic: "วี", meaning: "พวกเรา" },
          { word: "They", phonetic: "เดย์", meaning: "พวกเขา / พวกมัน" },
          { word: "He", phonetic: "ฮี", meaning: "เขา (ชาย 1 คน)" },
          { word: "She", phonetic: "ชี", meaning: "เธอ (หญิง 1 คน)" },
          { word: "It", phonetic: "อิท", meaning: "มัน (1 สิ่ง/สัตว์/อากาศ)" },
          { word: "Teacher", phonetic: "ทีช-เชอร์", meaning: "ครู" }
        ],
        examples: [
          { en: "She is my sister.", th: "เธอคือพี่/น้องสาวของฉัน", sit: "แนะนำผู้หญิง 1 คน" },
          { en: "We live in Bangkok.", th: "พวกเราอาศัยอยู่ในกรุงเทพฯ", sit: "พูดถึงตัวเรากับคนอื่น" },
          { en: "They are my books.", th: "พวกมันคือหนังสือของฉัน (หลายเล่ม)", sit: "สิ่งของ 2 ชิ้นขึ้นไปใช้ They" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "พูดถึง 'ผู้หญิง 1 คน' ที่เดินผ่านมา",
          q: "____ is my English teacher.",
          qTh: "เธอคือครูสอนภาษาอังกฤษของฉัน",
          options: ["He", "She", "It", "We"],
          answer: 1,
          explain: "ผู้หญิง 1 คน ใช้ประธาน 'She'"
        },
        {
          type: "grammar-mc",
          sit: "พูดถึง 'แมว 1 ตัว' ที่น่ารักมาก",
          q: "Look at the cat! ____ is very cute.",
          qTh: "ดูแมวตัวนั้นสิ! มันน่ารักมาก",
          options: ["He", "They", "It", "I"],
          answer: 2,
          explain: "สัตว์ 1 ตัวใช้ 'It' ครับ"
        },
        {
          type: "grammar-mc",
          sit: "พูดถึง 'ฉันและเพื่อนๆ'",
          q: "My friends and I are ready. ____ are going now.",
          qTh: "เพื่อนๆ กับฉันพร้อมแล้ว พวกเรากำลังจะไป",
          options: ["They", "We", "He", "You"],
          answer: 1,
          explain: "มี 'I' รวมอยู่ด้วย ต้องแทนด้วย 'We' (พวกเรา)"
        },
        {
          type: "grammar-mc",
          sit: "ระวังกับดักสัตว์/สิ่งของหลายตัว",
          q: "I bought three apples. ____ are very sweet.",
          qTh: "ฉันซื้อแอปเปิล 3 ลูก พวกมันหวานมาก",
          options: ["It", "She", "He", "They"],
          answer: 3,
          explain: "แอปเปิล 3 ลูก (พหูพจน์) ต้องใช้ 'They' ไม่ใช่ 'It'"
        },
        {
          type: "grammar-mc",
          sit: "จับประโยคที่มีประธานซ้ำซ้อน",
          q: "ข้อใดใช้ประธานได้ถูกต้องไม่ซ้ำซ้อน?",
          qTh: "ห้ามใส่ทั้งชื่อคนและสรรพนามติดกันเป็นประธาน",
          options: ["My dad he is tall.", "My dad is tall.", "Dad he tall.", "Tall is my dad he."],
          answer: 1,
          explain: "เลือกใช้ 'My dad' หรือ 'He' อย่างใดอย่างหนึ่งเท่านั้น → My dad is tall."
        },
        {
          type: "grammar-mc",
          sit: "พูดถึง 'ทอมและแอน' (ไม่มีฉัน)",
          q: "Tom and Ann are doctors. ____ work at a hospital.",
          qTh: "ทอมกับแอนเป็นหมอ พวกเขาทำงานที่โรงพยาบาล",
          options: ["We", "She", "They", "It"],
          answer: 2,
          explain: "คน 2 คนที่ไม่มีฉันรวมอยู่ด้วย แทนด้วย 'They'"
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "is", "my", "sister"],
            distractors: ["He", "are"],
            th: "เธอคือพี่สาวของฉัน",
            pattern: "ประธาน (She) + is + คำแสดงเจ้าของ (my) + นาม (sister)",
            explain: "ผู้หญิง 1 คนใช้ She คู่กับ is"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["They", "live", "in", "Bangkok"],
            distractors: ["She", "It"],
            th: "พวกเขาอาศัยอยู่ในกรุงเทพฯ",
            pattern: "ประธาน (They) + กริยา (live) + สถานที่ (in Bangkok)",
            explain: "พวกเขาหลายคนใช้ They ตามด้วยกริยา live ไม่เติม s"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["It", "is", "very", "cold", "today"],
            distractors: ["They", "am"],
            th: "วันนี้อากาศหนาวมาก",
            pattern: "ประธานอากาศ (It) + is + very + Adj (cold) + เวลา (today)",
            explain: "พูดเรื่องอากาศต้องขึ้นต้นด้วย It เสมอ"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "study", "together", "every", "night"],
            distractors: ["He", "is"],
            th: "พวกเราเรียนด้วยกันทุกคืน",
            pattern: "ประธาน (We) + กริยา (study) + อาการ (together) + เวลา (every night)",
            explain: "ขึ้นต้นด้วย We แล้วปิดท้ายด้วยเวลา every night"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["He", "is", "a", "good", "English", "teacher"],
            distractors: ["She", "are"],
            th: "เขาเป็นครูสอนภาษาอังกฤษที่ดี",
            pattern: "ประธาน (He) + is + a + good + English + teacher",
            explain: "วางคำขยาย good และ English ไว้หน้าคำนาม teacher"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["My", "friends", "and", "I", "love", "Thai", "food"],
            distractors: ["It", "loves", "am"],
            th: "เพื่อนๆ กับฉันชอบอาหารไทย",
            pattern: "ประธานรวม (My friends and I) + กริยา (love) + ขยาย (Thai) + กรรม (food)",
            explain: "กลุ่มประธานมีหลายคนเทียบเท่า We กริยา love จึงไม่เติม s"
          }
        }
      ]
    },
    {
      id: "grammar-S2",
      order: 3,
      track: 1,
      title: "ด่านที่ 3: คนทำ (I/He/She) vs คนถูกทำ (Me/Him/Her/Us/Them)",
      subtitle: "วางรูปประธานหน้ากริยา และเปลี่ยนเป็นรูปกรรมหลังกริยาหรือคำบุพบท",
      color: "#4F46E5",
      teach: {
        title: "ทำไมบางทีใช้ I แต่บางทีใช้ Me? (และ He vs Him)",
        formulaBlocks: [
          { role: "s", label: "คนทำ (หน้ากริยา)", example: "I / He / She / We / They" },
          { role: "v", label: "กริยา", example: "help / see / call" },
          { role: "o", label: "คนถูกทำ (หลังกริยา/บุพบท)", example: "me / him / her / us / them" }
        ],
        rule: "ภาษาไทยพูด <em>'ฉัน/เขา/เธอ'</em> เหมือนกันไม่ว่าจะอยู่หน้าหรือหลัง แต่ภาษาอังกฤษต้องเปลี่ยนรูปตามตำแหน่ง:<br>• <strong>หน้ากริยา (คนทำ):</strong> ใช้รูปประธาน <code>I, He, She, We, They</code><br>• <strong>หลังกริยาแท้</strong> (<code>love, help, see, call, know</code>) หรือ <strong>หลังคำบุพบท</strong> (<code>to, with, for, at, from</code>): ต้องเปลี่ยนเป็นรูปกรรม <code>me, him, her, us, them</code>",
        thVsEn: [
          {
            thaiLiteral: "เขารักฉัน / ฉันรักเขา (คำเหมือนกัน)",
            wrongEn: "He loves I. / Me love he.",
            rightEn: "He loves me. / I love him.",
            why: "สลับตำแหน่งเมื่อไร ต้องเปลี่ยนรูปประธานเป็นรูปกรรมทันที!"
          },
          {
            thaiLiteral: "มากับพวกเรา",
            wrongEn: "Come with we.",
            rightEn: "Come with us.",
            why: "หลังคำบุพบท 'with' ต้องใช้รูปกรรมคือ 'us' เสมอ"
          }
        ],
        traps: [
          "ห้ามใช้ 'Me' เป็นประธานขึ้นต้นประโยค (เช่น 'Me like coffee' ผิด ต้องเป็น 'I like coffee')",
          "หลังคำว่า with, to, for, from, about ต้องใช้รูปกรรมเสมอ เช่น 'for her', 'to them'",
          "คำว่า 'you' และ 'it' รูปประธานและรูปกรรมเหมือนกัน ไม่ต้องเปลี่ยน"
        ],
        table: [
          ["คนทำ (หน้ากริยา)", "คนถูกทำ (หลังกริยา/บุพบท)", "ตัวอย่าง"],
          ["I (ฉัน)", "me (ฉัน)", "He helps me."],
          ["He (เขาชาย)", "him (เขาชาย)", "I see him."],
          ["She (เธอหญิง)", "her (เธอหญิง)", "Please call her."],
          ["We (พวกเรา)", "us (พวกเรา)", "Come with us."],
          ["They (พวกเขา)", "them (พวกเขา)", "I know them."]
        ],
        vocabList: [
          { word: "Me", phonetic: "มี", meaning: "ฉัน (รูปกรรม)" },
          { word: "Him", phonetic: "ฮิม", meaning: "เขาชาย (รูปกรรม)" },
          { word: "Her", phonetic: "เฮอร์", meaning: "เธอหญิง (รูปกรรม)" },
          { word: "Us", phonetic: "อัส", meaning: "พวกเรา (รูปกรรม)" },
          { word: "Them", phonetic: "เด็ม", meaning: "พวกเขา (รูปกรรม)" },
          { word: "Help", phonetic: "เฮลพ์", meaning: "ช่วยเหลือ" },
          { word: "Call", phonetic: "คอล", meaning: "โทรหา" },
          { word: "With", phonetic: "วิธ", meaning: "กับ / ด้วย" }
        ],
        examples: [
          { en: "He called me yesterday.", th: "เขาโทรหาฉันเมื่อวาน", sit: "He ทำ, me ถูกโทร" },
          { en: "This gift is for her.", th: "ของขวัญชิ้นนี้สำหรับเธอ", sit: "หลัง for ใช้รูปกรรม her" },
          { en: "They always help us.", th: "พวกเขาช่วยพวกเราเสมอ", sit: "They ทำ, us ถูกช่วย" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "เล่าว่าเมื่อวาน 'ฉัน' เห็น 'เขา' ที่สถานี",
          q: "____ saw ____ at the station yesterday.",
          qTh: "ตำแหน่งหน้ากริยา = ประธาน, หลังกริยา = กรรม",
          options: ["I / him", "Me / he", "Me / him", "I / he"],
          answer: 0,
          explain: "'I' อยู่หน้ากริยา saw (คนทำ) ส่วน 'him' อยู่หลัง saw (คนถูกเห็น)"
        },
        {
          type: "grammar-mc",
          sit: "ชวนเพื่อนไปคาเฟ่กับ 'ฉัน'",
          q: "Please come with ____ to the cafe.",
          qTh: "อยู่หลังคำว่า with (กับ)",
          options: ["I", "we", "me", "he"],
          answer: 2,
          explain: "หลังคำบุพบท 'with' ต้องใช้รูปกรรม 'me'"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่า 'เขา' ช่วย 'พวกเรา' เสมอ",
          q: "He always helps ____.",
          qTh: "อยู่หลังกริยา helps",
          options: ["we", "us", "they", "I"],
          answer: 1,
          explain: "หลังกริยา helps ต้องใช้รูปกรรม 'us' (พวกเรา)"
        },
        {
          type: "grammar-mc",
          sit: "พูดถึงของขวัญที่ซื้อให้ 'เธอ'",
          q: "I bought these flowers for ____.",
          qTh: "อยู่หลังคำว่า for (สำหรับ)",
          options: ["she", "her", "he", "we"],
          answer: 1,
          explain: "หลังบุพบท for ต้องใช้รูปกรรมของ she คือ 'her'"
        },
        {
          type: "grammar-mc",
          sit: "จับผิดประโยคที่ใช้รูปประธาน/กรรมสลับที่",
          q: "ข้อใดพูดถูกต้อง?",
          qTh: "ดูทั้งหน้าและหลังคำกริยา",
          options: ["Her knows I.", "She knows I.", "She knows me.", "Her knows me."],
          answer: 2,
          explain: "She เป็นประธานหน้ากริยา knows และ me เป็นกรรมหลังกริยา"
        },
        {
          type: "grammar-mc",
          sit: "โทรหา 'พวกเขา' คืนนี้",
          q: "I will call ____ tonight.",
          qTh: "อยู่หลังกริยา call (โทรหา)",
          options: ["they", "them", "we", "he"],
          answer: 1,
          explain: "พวกเขาในตำแหน่งกรรมหลังกริยาใช้ 'them'"
        },
        {
          type: "sentence",
          sentence: {
            words: ["He", "called", "me", "yesterday"],
            distractors: ["I", "him"],
            th: "เขาโทรหาฉันเมื่อวาน",
            pattern: "ประธาน (He) + กริยา (called) + กรรม (me) + เวลา (yesterday)",
            explain: "He เป็นคนโทร (หน้า) me เป็นคนถูกโทร (หลัง)"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Please", "come", "with", "us"],
            distractors: ["we", "I"],
            th: "กรุณามากับพวกเรา",
            pattern: "Please + กริยา (come) + บุพบท (with) + กรรม (us)",
            explain: "หลัง with ต้องใช้รูปกรรม us เสมอ"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "likes", "to", "talk", "to", "him"],
            distractors: ["her", "he"],
            th: "เธอชอบคุยกับเขา",
            pattern: "ประธาน (She) + likes to talk + to + กรรม (him)",
            explain: "หลัง talk to ต้องใช้รูปกรรม him ไม่ใช่ he"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "wait", "for", "them", "outside"],
            distractors: ["they", "us"],
            th: "พวกเรารอพวกเขาอยู่ข้างนอก",
            pattern: "ประธาน (We) + wait for + กรรม (them) + สถานที่ (outside)",
            explain: "หลัง wait for ใช้รูปกรรม them แล้วตามด้วยสถานที่ outside"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["This", "warm", "gift", "is", "for", "her"],
            distractors: ["she", "him"],
            th: "ของขวัญแสนอบอุ่นชิ้นนี้สำหรับเธอ",
            pattern: "ประธาน (This warm gift) + is + for + กรรม (her)",
            explain: "วาง warm หน้า gift และใช้ her หลังบุพบท for"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["They", "always", "help", "me", "at", "work"],
            distractors: ["them", "I", "us"],
            th: "พวกเขาช่วยฉันเสมอที่ทำงาน",
            pattern: "ประธาน (They) + always + กริยา (help) + กรรม (me) + สถานที่ (at work)",
            explain: "They อยู่หน้าสุด, me อยู่หลัง help, และสถานที่อยู่ท้ายประโยค"
          }
        }
      ]
    },
    {
      id: "grammar-S3",
      order: 4,
      track: 1,
      title: "ด่านที่ 4: กริยา is / am / are (เป็น / อยู่ / คือ)",
      subtitle: "3 กรณีบังคับใช้ Be เมื่อประโยคไม่มีคำกริยาแท้ ห้ามพูด I hungry!",
      color: "#0EA5E9",
      teach: {
        title: "กฎเหล็ก: ประโยคไม่มีการกระทำ ต้องมี is / am / are เสมอ!",
        formulaBlocks: [
          { role: "s", label: "ประธาน", example: "I / She / They" },
          { role: "aux", label: "Be (เชื่อม)", example: "am / is / are" },
          { role: "adj", label: "คุณศัพท์ / คำนาม / สถานที่", example: "hungry / a doctor / at home" }
        ],
        rule: "ภาษาไทยพูด <em>'ฉันหิว'</em>, <em>'เขาหมอ'</em>, <em>'ฉันอยู่บ้าน'</em> ได้เลย แต่ภาษาอังกฤษ <strong>ห้ามทิ้ง is / am / are!</strong> ใช้เชื่อมใน 3 กรณี:<br>• <strong>1) Be + คุณศัพท์ (บอกความรู้สึก/สภาพ):</strong> <code>I am hungry.</code> (รูปย่อ <code>I'm</code>)<br>• <strong>2) Be + คำนาม (บอกอาชีพ/สถานะ):</strong> <code>She is a doctor.</code> (รูปย่อ <code>She's</code>)<br>• <strong>3) Be + สถานที่ (บอกที่อยู่):</strong> <code>We are at home.</code> (รูปย่อ <code>We're</code>)",
        thVsEn: [
          {
            thaiLiteral: "ฉันหิว (ไม่มีกริยาเชื่อม)",
            wrongEn: "I hungry.",
            rightEn: "I am hungry.",
            why: "hungry เป็นคำคุณศัพท์ ไม่ใช่กริยา ต้องมี am มาเชื่อมหลัง I"
          },
          {
            thaiLiteral: "เขาอยู่ที่บ้าน (ใช้กริยาผิด)",
            wrongEn: "He stay home is.",
            rightEn: "He is at home.",
            why: "บอกตำแหน่งที่อยู่ ใช้ is/am/are + สถานที่ได้เลย"
          }
        ],
        traps: [
          "ห้ามใช้ is/am/are ปนกับกริยาแท้รูปปกติ (เช่น 'I am like coffee' ผิด ต้องเป็น 'I like coffee')",
          "คู่ประธานต้องจำให้ขึ้นใจ: I→am, He/She/It→is, You/We/They→are",
          "คำนามเอกพจน์บอกอาชีพต้องมี a/an นำหน้า เช่น 'He is a teacher.' ไม่ใช่ 'He is teacher.'"
        ],
        table: [
          ["ประธาน", "Be ที่คู่กัน", "รูปย่อ", "ตัวอย่าง"],
          ["I", "am", "I'm", "I'm tired."],
          ["He / She / It", "is", "He's / She's / It's", "She's a nurse."],
          ["You / We / They", "are", "You're / We're / They're", "We're at home."]
        ],
        vocabList: [
          { word: "Am", phonetic: "แอม", meaning: "เป็น/อยู่/คือ (I)" },
          { word: "Is", phonetic: "อิส", meaning: "เป็น/อยู่/คือ (He/She/It)" },
          { word: "Are", phonetic: "อาร์", meaning: "เป็น/อยู่/คือ (You/We/They)" },
          { word: "Hungry", phonetic: "ฮัง-กรี้", meaning: "หิว" },
          { word: "Tired", phonetic: "ไท-เอิร์ด", meaning: "เหนื่อย" },
          { word: "Doctor", phonetic: "ดอก-เทอร์", meaning: "หมอ" },
          { word: "Home", phonetic: "โฮม", meaning: "บ้าน" },
          { word: "Kind", phonetic: "ไคนด์", meaning: "ใจดี" }
        ],
        examples: [
          { en: "I am hungry now.", th: "ตอนนี้ฉันหิวแล้ว", sit: "Be + คำคุณศัพท์" },
          { en: "She is a nurse.", th: "เธอเป็นพยาบาล", sit: "Be + คำนามบอกอาชีพ" },
          { en: "They are at the office.", th: "พวกเขาอยู่ที่ออฟฟิศ", sit: "Be + สถานที่" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "บอกว่า 'เธอ' เหนื่อยมากวันนี้",
          q: "She ____ very tired today.",
          qTh: "She คู่กับ is, am หรือ are?",
          options: ["are", "am", "is", "do"],
          answer: 2,
          explain: "She (เธอ 1 คน) ใช้คู่กับ 'is' เสมอ"
        },
        {
          type: "grammar-mc",
          sit: "แก้กับดักละ is/am/are หน้าคุณศัพท์",
          q: "ข้อใดพูดว่า 'ฉันหิว' ได้ถูกต้อง?",
          qTh: "ห้ามละ am เด็ดขาด",
          options: ["I hungry.", "I am hungry.", "I is hungry.", "I are hungry."],
          answer: 1,
          explain: "I ต้องคู่กับ am เสมอ → I am hungry."
        },
        {
          type: "grammar-mc",
          sit: "บอกอาชีพของเขา",
          q: "My uncle ____ a doctor.",
          qTh: "My uncle = ลุง (ผู้ชาย 1 คน)",
          options: ["is", "am", "are", "be"],
          answer: 0,
          explain: "My uncle เทียบเท่า He จึงใช้ 'is'"
        },
        {
          type: "grammar-mc",
          sit: "ระวังอย่าใส่ is/am/are ปนกับกริยาแท้",
          q: "ข้อใดเขียนถูกต้อง?",
          qTh: "like เป็นกริยาแท้อยู่แล้ว ไม่ต้องมี am",
          options: ["I am like tea.", "I like tea.", "I is like tea.", "I are like tea."],
          answer: 1,
          explain: "เมื่อมีกริยาแท้อย่าง like ห้ามใส่ am นำหน้า พูด 'I like tea.' ได้เลย"
        },
        {
          type: "grammar-mc",
          sit: "บอกตำแหน่งที่อยู่",
          q: "We ____ at the airport right now.",
          qTh: "พวกเราอยู่ที่สนามบินตอนนี้",
          options: ["is", "am", "are", "was"],
          answer: 2,
          explain: "We ใช้คู่กับ 'are' ในปัจจุบัน"
        },
        {
          type: "grammar-mc",
          sit: "เลือกรูปย่อที่ถูกต้อง",
          q: "คำย่อของ 'You are' คือข้อใด?",
          qTh: "นิยมใช้มากเวลาพูดจริง",
          options: ["You's", "You'm", "You're", "Your"],
          answer: 2,
          explain: "You are ย่อว่า You're (ส่วน Your แปลว่า 'ของคุณ')"
        },
        {
          type: "sentence",
          sentence: {
            words: ["You", "are", "very", "kind"],
            distractors: ["is", "am"],
            th: "คุณใจดีมาก",
            pattern: "ประธาน (You) + are + very + คุณศัพท์ (kind)",
            explain: "You ใช้คู่กับ are และวาง very หน้า kind"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "am", "hungry", "now"],
            distractors: ["is", "are"],
            th: "ตอนนี้ฉันหิวแล้ว",
            pattern: "ประธาน (I) + am + คุณศัพท์ (hungry) + เวลา (now)",
            explain: "I คู่กับ am และวางเวลา now ท้ายประโยค"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "is", "a", "good", "doctor"],
            distractors: ["are", "am"],
            th: "เธอเป็นหมอที่ดี",
            pattern: "ประธาน (She) + is + a + good + doctor",
            explain: "บอกอาชีพ 1 คนต้องมี is และ a นำหน้า"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["They", "are", "at", "home", "today"],
            distractors: ["is", "am"],
            th: "วันนี้พวกเขาอยู่ที่บ้าน",
            pattern: "ประธาน (They) + are + สถานที่ (at home) + เวลา (today)",
            explain: "บอกที่อยู่ใช้ are + at home แล้วปิดท้ายด้วย today"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["The", "weather", "is", "hot", "and", "sunny"],
            distractors: ["are", "am"],
            th: "อากาศร้อนและแดดจ้า",
            pattern: "ประธาน (The weather) + is + hot and sunny",
            explain: "weather นับไม่ได้ใช้ is เสมอ"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "are", "so", "happy", "to", "see", "you"],
            distractors: ["is", "am", "him"],
            th: "พวกเรามีความสุขมากที่ได้เจอคุณ",
            pattern: "We + are + so happy + to see you",
            explain: "เชื่อมความรู้สึกด้วย are แล้วตามด้วยเหตุผล to see you"
          }
        }
      ]
    },
    {
      id: "grammar-WO2",
      order: 5,
      track: 1,
      title: "ด่านที่ 5: ขยายคำนาม & ขยายกรรม (Adjective วางหน้าสลับกับไทย!)",
      subtitle: "ไทยพูด 'กาแฟร้อน' แต่อังกฤษต้องพูด 'hot coffee' พร้อมลำดับหลายคำขยาย",
      color: "#D97706",
      teach: {
        title: "วางคำขยาย (Adjective) ไว้ไหนไม่ให้เรียงกลับด้านกับไทย",
        formulaBlocks: [
          { role: "s", label: "ประธาน", example: "I" },
          { role: "v", label: "กริยา", example: "buy" },
          { role: "aux", label: "a/จำนวน", example: "a / two" },
          { role: "adj", label: "ขยาย (ก่อนนาม!)", example: "cute small white" },
          { role: "o", label: "คำนาม/กรรม", example: "bag / dogs" }
        ],
        rule: "นี่คือจุดที่คนไทยเรียงผิดบ่อยที่สุด:<br>• <strong>1) วาง 'หน้า' คำนามหรือกรรม (สลับกับไทย!):</strong> ไทยพูด <em>'กระเป๋าสีแดง'</em> แต่อังกฤษพูด <strong><code>a red bag</code></strong> (แดง กระเป๋า)<br>• <strong>2) วาง 'หลัง' is / am / are:</strong> เช่น <code>The bag is red.</code> (กระเป๋าใบนั้นสีแดง)<br>• <strong>3) เมื่อมีหลายคำขยายติดกัน ให้เรียงตามสูตรจำง่าย:</strong><br><strong>จำนวน → ความเห็น → ขนาด → สี → คำนาม</strong> เช่น <code>two cute small white dogs</code> (หมาสีขาวตัวเล็กน่ารัก 2 ตัว)",
        thVsEn: [
          {
            thaiLiteral: "ฉันดื่มกาแฟร้อน (นาม + ขยาย)",
            wrongEn: "I drink coffee hot.",
            rightEn: "I drink hot coffee.",
            why: "Adjective (hot) ต้องวางไว้ 'หน้า' คำนาม (coffee) เสมอ"
          },
          {
            thaiLiteral: "แมวอ้วนสีดำ (นาม + ขนาด + สี)",
            wrongEn: "a cat fat black",
            rightEn: "a fat black cat",
            why: "ขนาด (fat) มาก่อนสี (black) และคำนาม (cat) อยู่ท้ายสุด"
          },
          {
            thaiLiteral: "กระเป๋าใบใหญ่สีแดงสวย",
            wrongEn: "a red big nice bag",
            rightEn: "a nice big red bag",
            why: "เรียงจากความเห็น (nice) → ขนาด (big) → สี (red) → นาม (bag)"
          }
        ],
        traps: [
          "ห้ามเติม -s ที่คำคุณศัพท์ แม้คำนามจะหลายชิ้น เช่น 'two red bags' (ไม่ใช่ 'two reds bags')",
          "ต้องวาง a / an / the ไว้หน้าสุดก่อนคำขยาย เช่น 'a big car' (ไม่ใช่ 'big a car')",
          "เมื่อพูด 'The car is red.' จะไม่มีคำนามตามหลัง red อีก"
        ],
        table: [
          ["ลำดับ", "ประเภทคำขยาย", "ตัวอย่าง"],
          ["1", "จำนวน (Number)", "one, two, three"],
          ["2", "ความเห็น (Opinion)", "nice, cute, good, delicious"],
          ["3", "ขนาด/รูปทรง (Size)", "big, small, tall, fat"],
          ["4", "สี (Color)", "red, black, white, blue"],
          ["5", "คำนามหลัก (Noun)", "bag, cat, car, house"]
        ],
        vocabList: [
          { word: "Hot", phonetic: "ฮ็อท", meaning: "ร้อน" },
          { word: "Cold", phonetic: "โคลด์", meaning: "เย็น" },
          { word: "Big", phonetic: "บิ๊ก", meaning: "ใหญ่" },
          { word: "Small", phonetic: "สมอลล์", meaning: "เล็ก" },
          { word: "Cute", phonetic: "คิวท์", meaning: "น่ารัก" },
          { word: "Nice", phonetic: "ไนซ์", meaning: "ดี / สวย" },
          { word: "Black", phonetic: "แบล็ก", meaning: "สีดำ" },
          { word: "Bag", phonetic: "แบ็ก", meaning: "กระเป๋า" }
        ],
        examples: [
          { en: "I want a cold drink.", th: "ฉันอยากได้เครื่องดื่มเย็น", sit: "ขยายกรรม: cold อยู่หน้า drink" },
          { en: "She has a cute white cat.", th: "เธอมีแมวสีขาวน่ารัก 1 ตัว", sit: "ความเห็น → สี → นาม" },
          { en: "This new phone is expensive.", th: "โทรศัพท์ใหม่เครื่องนี้แพง", sit: "new อยู่หน้านาม, expensive อยู่หลัง is" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "อยากบอกว่า 'กาแฟร้อน'",
          q: "ข้อใดเรียงคำขยายกับคำนามถูกต้อง?",
          qTh: "สลับข้างกับภาษาไทย (ขยายมาก่อนนาม)",
          options: ["coffee hot", "hot coffee", "a coffee hot", "coffee is hot a"],
          answer: 1,
          explain: "ภาษาอังกฤษเอาคำคุณศัพท์ 'hot' วางหน้าคำนาม 'coffee' → hot coffee"
        },
        {
          type: "grammar-mc",
          sit: "จำลำดับหลายคำขยาย",
          q: "ถ้าจะพูดว่า 'สุนัขตัวเล็กสีดำ' ต้องเรียงลำดับอย่างไร?",
          qTh: "สูตร: ขนาด → สี → คำนาม",
          options: ["a black small dog", "a dog small black", "a small black dog", "small a black dog"],
          answer: 2,
          explain: "ขนาด (small) มาก่อนสี (black) และคำนาม (dog) อยู่ท้ายสุด"
        },
        {
          type: "grammar-mc",
          sit: "วาง a / an / the ร่วมกับคำขยาย",
          q: "ข้อใดวางคำว่า 'a' ได้ถูกตำแหน่ง?",
          qTh: "a ต้องอยู่หน้าสุดของก้อนคำนาม",
          options: ["big a house", "house a big", "a big house", "big house a"],
          answer: 2,
          explain: "a / an / the ต้องอยู่หน้าคำขยายเสมอ → a big house"
        },
        {
          type: "grammar-mc",
          sit: "คำขยายเมื่อตามหลัง is / am / are",
          q: "The movie ____ very ____.",
          qTh: "หนังเรื่องนั้นน่าสนใจมาก",
          options: ["is / interesting", "are / interesting", "interesting / is", "a / interesting"],
          answer: 0,
          explain: "วาง is หลังประธาน The movie แล้วตามด้วยคำขยาย very interesting"
        },
        {
          type: "grammar-mc",
          sit: "จับผิดการเติม -s ที่คำขยาย",
          q: "ข้อใดพูดว่า 'กระเป๋าสีแดง 2 ใบ' ถูกต้อง?",
          qTh: "คำขยาย (Adjective) ห้ามเติม -s",
          options: ["two reds bags", "two red bags", "two bags red", "two red bag"],
          answer: 1,
          explain: "เติม -s ที่คำนาม (bags) เท่านั้น ห้ามเติมที่คำขยาย (red)"
        },
        {
          type: "grammar-mc",
          sit: "เรียงลำดับ ความเห็น → ขนาด → สี → นาม",
          q: "ข้อใดแปลว่า 'เสื้อเชิ้ตสีน้ำเงินตัวใหญ่ที่สวย' ได้ถูกหลัก?",
          qTh: "ความเห็นมาก่อนขนาด ขนาดมาก่อนสี",
          options: ["a blue big nice shirt", "a nice big blue shirt", "a big blue nice shirt", "a shirt nice big blue"],
          answer: 1,
          explain: "เรียงจาก nice (ความเห็น) → big (ขนาด) → blue (สี) → shirt (คำนาม)"
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "drink", "hot", "coffee"],
            distractors: ["cold", "drinks"],
            th: "ฉันดื่มกาแฟร้อน",
            pattern: "S (I) + V (drink) + ขยาย (hot) + O (coffee)",
            explain: "วางคำขยาย hot ไว้หน้ากรรม coffee เสมอ"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "bought", "a", "red", "bag"],
            distractors: ["buy", "bags"],
            th: "เธอซื้อกระเป๋าสีแดง 1 ใบ",
            pattern: "S (She) + V (bought) + a + สี (red) + O (bag)",
            explain: "a มาก่อนสี red แล้วค่อยปิดด้วยกรรม bag"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["He", "has", "a", "small", "black", "cat"],
            distractors: ["have", "cats"],
            th: "เขามีแมวสีดำตัวเล็ก 1 ตัว",
            pattern: "S (He) + V (has) + a + ขนาด (small) + สี (black) + นาม (cat)",
            explain: "ขนาด (small) วางก่อนสี (black) และนาม (cat) อยู่ท้ายสุด"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["That", "new", "restaurant", "is", "very", "good"],
            distractors: ["are", "bad"],
            th: "ร้านอาหารใหม่ร้านนั้นดีมาก",
            pattern: "That + ขยาย (new) + นาม (restaurant) + is + very good",
            explain: "new อยู่หน้า restaurant ส่วน good อยู่หลัง is"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "saw", "two", "cute", "white", "dogs"],
            distractors: ["dog", "see"],
            th: "พวกเราเห็นสุนัขสีขาวน่ารัก 2 ตัว",
            pattern: "We + saw + จำนวน (two) + ความเห็น (cute) + สี (white) + นาม (dogs)",
            explain: "จำนวน → ความเห็น → สี → นามพหูพจน์ (dogs)"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "want", "to", "buy", "a", "nice", "big", "house"],
            distractors: ["houses", "small", "wants"],
            th: "ฉันอยากซื้อบ้านหลังใหญ่ที่สวย 1 หลัง",
            pattern: "I want to buy + a + ความเห็น (nice) + ขนาด (big) + นาม (house)",
            explain: "a นำหน้าก้อนขยาย ตามด้วย nice (ความเห็น) → big (ขนาด) → house (นาม)"
          }
        }
      ]
    }
  ];
})();
