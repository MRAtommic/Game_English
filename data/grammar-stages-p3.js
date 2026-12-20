(function () {
  window.LINGO_DATA = window.LINGO_DATA || {};
  window.LINGO_DATA.GRAMMAR_STAGES = (window.LINGO_DATA.GRAMMAR_STAGES || []).concat([
    // =========================================================================
    // TRACK 3: กริยา เทนส์ ปฏิเสธ และคำถาม (order 12..17, 72 exercises)
    // =========================================================================
    {
      id: "grammar-WO7",
      order: 12,
      track: 3,
      title: "ด่านที่ 12: เล่าเรื่องปัจจุบัน & นิสัย (Present Simple: เติม -s/-es)",
      subtitle: "เมื่อประธานเป็น He / She / It ต้องผันกริยาเติม -s/-es และห้ามใส่ is นำหน้ากริยาแท้",
      color: "#0D9488",
      teach: {
        title: "กฎเติม -s / -es กับกิจวัตรประจำวันและเรื่องจริงทั่วไป",
        formulaBlocks: [
          { role: "s", label: "He / She / It", example: "She / My dad" },
          { role: "v", label: "กริยาเติม -s / -es", example: "works / goes / studies" },
          { role: "o", label: "กรรม / เวลา", example: "in Bangkok every day" }
        ],
        rule: "ใช้ <strong>Present Simple</strong> เล่ากิจวัตร นิสัย และความจริง:<br>• <strong>กลุ่ม <code>I / You / We / They</code>:</strong> ใช้กริยาเดิม (V1) ไม่เติมอะไรเลย เช่น <code>I work.</code>, <code>They go.</code>, <code>We have.</code><br>• <strong>กลุ่ม <code>He / She / It</code> (1 คน / 1 สิ่ง):</strong> ต้องเติม <code>-s/-es</code> ท้ายกริยา!<br>- ทั่วไปเติม <code>-s</code> (<code>works, drinks, plays</code>)<br>- ลงท้าย <code>o, s, sh, ch, x</code> เติม <code>-es</code> (<code>goes, watches, washes</code>)<br>- ลงท้าย <code>พยัญชนะ + y</code> เปลี่ยน y เป็น <code>-ies</code> (<code>study → studies</code>)<br>- ข้อยกเว้น: <code>have → has</code>",
        thVsEn: [
          {
            thaiLiteral: "เขาทำงานที่บ้าน (ใส่ is ปนกริยาแท้)",
            wrongEn: "He is work at home.",
            rightEn: "He works at home.",
            why: "มีกริยาแท้ 'work' อยู่แล้ว ห้ามใส่ is นำหน้า แค่เติม -s ที่ works!"
          },
          {
            thaiLiteral: "เธอมีแมว (ใช้ have กับ She)",
            wrongEn: "She have a cat.",
            rightEn: "She has a cat.",
            why: "เมื่อประธานเป็น He/She/It คำว่า have ต้องเปลี่ยนเป็น has เสมอ"
          }
        ],
        traps: [
          "ห้ามพูด 'He is go' หรือ 'She is like' — ตัด is ออกแล้วเติม -s ที่กริยาแท้แทน",
          "คำว่า plays (หน้า y เป็นสระ a) เติม -s เฉยๆ ไม่เปลี่ยนเป็น ies!",
          "I และ You ไม่ต้องเติม -s เสมอ (แม้จะหมายถึงคน 1 คน)"
        ],
        table: [
          ["ประธาน", "รูปกริยา", "ตัวอย่าง"],
          ["I / You / We / They", "V1 (ไม่เติม s)", "work, go, study, have"],
          ["He / She / It (ทั่วไป)", "V1 + s", "works, drinks, plays"],
          ["ลงท้าย o, ch, sh, x, s", "V1 + es", "goes, watches, washes"],
          ["พยัญชนะ + y / have", "ies / has", "studies, flies, has"]
        ],
        vocabList: [
          { word: "Work", phonetic: "เวิร์ก", meaning: "ทำงาน (works)" },
          { word: "Watch", phonetic: "วอทช์", meaning: "ดู (watches)" },
          { word: "Wash", phonetic: "วอช", meaning: "ล้าง/ซัก (washes)" },
          { word: "Study", phonetic: "สตัด-ดี้", meaning: "เรียน (studies)" },
          { word: "Go", phonetic: "โก", meaning: "ไป (goes)" },
          { word: "Has", phonetic: "แฮส", meaning: "มี (ใช้กับ He/She/It)" },
          { word: "Every day", phonetic: "เอฟ-วรี เดย์", meaning: "ทุกวัน" },
          { word: "Movie", phonetic: "มู-วี่", meaning: "ภาพยนตร์" }
        ],
        examples: [
          { en: "He works at a bank.", th: "เขาทำงานที่ธนาคาร", sit: "He + works เติม s" },
          { en: "She studies English every night.", th: "เธอเรียนภาษาอังกฤษทุกคืน", sit: "study → studies" },
          { en: "My dad watches TV after dinner.", th: "พ่อของฉันดูทีวีหลังอาหารเย็น", sit: "watch → watches" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "เล่ากิจวัตรของผู้หญิง 1 คน",
          q: "She ____ coffee every morning.",
          qTh: "She เป็นประธานเอกพจน์ (1 คน)",
          options: ["drink", "drinks", "is drink", "drinking"],
          answer: 1,
          explain: "She ต้องเติม -s ที่กริยาแท้ → drinks"
        },
        {
          type: "grammar-mc",
          sit: "คำกริยาลงท้ายด้วย -ch",
          q: "He ____ movies on weekends.",
          qTh: "watch ลงท้าย ch ต้องเติมอะไร?",
          options: ["watch", "watchs", "watches", "is watch"],
          answer: 2,
          explain: "คำลงท้าย o, s, sh, ch, x เติม -es → watches"
        },
        {
          type: "grammar-mc",
          sit: "แก้กับดักใส่ is ปนกริยาแท้",
          q: "ข้อใดพูดว่า 'เขาทำงานที่กรุงเทพฯ' ได้ถูกต้อง?",
          qTh: "ห้ามใส่ is หน้า work",
          options: ["He is work in Bangkok.", "He work in Bangkok.", "He works in Bangkok.", "He are works in Bangkok."],
          answer: 2,
          explain: "ใช้ works เติม -s โดยไม่ต้องมี is นำหน้า"
        },
        {
          type: "grammar-mc",
          sit: "รูปกริยา study กับประธาน 1 คน",
          q: "My sister ____ Chinese every evening.",
          qTh: "study ลงท้ายด้วย พยัญชนะ (d) + y",
          options: ["study", "studys", "studies", "is study"],
          answer: 2,
          explain: "เปลี่ยน y เป็น i แล้วเติม -es → studies"
        },
        {
          type: "grammar-mc",
          sit: "ใช้ have หรือ has กับประธาน",
          q: "They ____ a big house, and she ____ a small flat.",
          qTh: "ดูประธานทั้ง 2 ท่อน",
          options: ["have / has", "has / have", "have / have", "has / has"],
          answer: 0,
          explain: "They ใช้ have ส่วน she (1 คน) ใช้ has"
        },
        {
          type: "grammar-mc",
          sit: "ข้อยกเว้นของ play (หน้า y เป็นสระ a)",
          q: "Tom ____ football every Sunday.",
          qTh: "หน้า y เป็นสระ a ไม่ต้องเปลี่ยนเป็น ies",
          options: ["plaies", "plays", "is play", "playes"],
          answer: 1,
          explain: "หน้า y เป็นสระ a จึงเติม -s ได้เลย → plays"
        },
        {
          type: "sentence",
          sentence: {
            words: ["He", "works", "at", "a", "bank"],
            distractors: ["work", "is"],
            th: "เขาทำงานที่ธนาคาร",
            pattern: "He + works + at a bank",
            explain: "He ต้องเติม -s ที่ works และไม่ใส่ is"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "goes", "to", "school", "early"],
            distractors: ["go", "is"],
            th: "เธอไปโรงเรียนแต่เช้า",
            pattern: "She + goes + to school + early",
            explain: "go ลงท้าย o เมื่อใช้กับ She เติม -es เป็น goes"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["My", "brother", "studies", "English", "every", "night"],
            distractors: ["study", "studys"],
            th: "พี่ชายของฉันเรียนภาษาอังกฤษทุกคืน",
            pattern: "My brother + studies + English + every night",
            explain: "study เปลี่ยนเป็น studies เมื่อประธานคือ My brother (1 คน)"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "always", "drink", "tea", "in", "the", "morning"],
            distractors: ["drinks", "at"],
            th: "พวกเราดื่มชาตอนเช้าเสมอ",
            pattern: "We + always + drink tea + in the morning",
            explain: "ประธาน We ไม่ต้องเติม -s ที่ drink"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["My", "dad", "watches", "movies", "after", "dinner"],
            distractors: ["watch", "watchs"],
            th: "พ่อของฉันดูหนังหลังอาหารเย็น",
            pattern: "My dad + watches + movies + after dinner",
            explain: "watch ลงท้าย ch จึงเติม -es เป็น watches"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "has", "lunch", "at", "home", "every", "day"],
            distractors: ["have", "is", "in"],
            th: "เธอกินข้าวเที่ยงที่บ้านทุกวัน",
            pattern: "She + has lunch + at home + every day",
            explain: "She ใช้ has (ไม่ใช่ have) และวางสถานที่ก่อนเวลา"
          }
        }
      ]
    },
    {
      id: "grammar-S5",
      order: 13,
      track: 3,
      title: "ด่านที่ 13: วิธีพูด 'ไม่' ในปัจจุบัน (not vs don't / doesn't)",
      subtitle: "ห้ามพูด I not know! แยกให้ออกระหว่างประโยค Be กับประโยคมีกริยาแท้",
      color: "#DC2626",
      teach: {
        title: "แยก 2 สายให้ชัด: ใส่ not หลัง Be vs ใช้ don't / doesn't หน้ากริยาแท้",
        formulaBlocks: [
          { role: "s", label: "ประธาน", example: "She / I" },
          { role: "aux", label: "ตัวปฏิเสธ", example: "doesn't / don't" },
          { role: "v", label: "กริยาคืนร่าง V1!", example: "like / know" },
          { role: "o", label: "กรรม", example: "coffee / him" }
        ],
        rule: "ภาษาไทยวางคำว่า <em>'ไม่'</em> หน้าอะไรก็ได้ แต่ภาษาอังกฤษแยก <strong>2 กรณี</strong> เด็ดขาด:<br>• <strong>1) ไม่มีกริยาแท้ (มี <code>is / am / are</code>):</strong> เติม <code>not</code> ต่อท้ายได้เลย → <code>I am not busy.</code>, <code>She isn't tired.</code><br>• <strong>2) มีกริยาแท้ (<code>like, know, go, eat</code>):</strong> ต้องเรียก <code>don't</code> (<code>I/You/We/They</code>) หรือ <code>doesn't</code> (<code>He/She/It</code>) มาวางหน้ากริยา <strong>และกริยาแท้ต้องคืนร่าง V1 ไม่เติม -s!</strong>",
        thVsEn: [
          {
            thaiLiteral: "ฉันไม่รู้ (ใส่ not ตรงๆ)",
            wrongEn: "I not know.",
            rightEn: "I don't know.",
            why: "กริยาแท้ know ต้องใช้ don't มาช่วย ห้ามใส่ not โดดๆ"
          },
          {
            thaiLiteral: "เธอไม่ชอบกาแฟ (ลืมตัด s ออก)",
            wrongEn: "She doesn't likes coffee.",
            rightEn: "She doesn't like coffee.",
            why: "doesn't รับ -s ไปแล้ว กริยาหลัก like ต้องกลับเป็นรูปเดิมไม่เติม s!"
          }
        ],
        traps: [
          "ห้ามพูด 'I not know' หรือ 'He no work' เด็ดขาด",
          "หลัง doesn't กริยาต้องไม่เติม -s/-es และ has ต้องคืนเป็น have ('She doesn't have a car')",
          "ห้ามใช้ don't กับ is/am/are (เช่น 'I don't hungry' ผิด ต้องเป็น 'I am not hungry')"
        ],
        table: [
          ["ประเภทประโยค", "I / You / We / They", "He / She / It"],
          ["มี is/am/are", "am not / aren't", "isn't"],
          ["มีกริยาแท้", "don't + V1", "doesn't + V1 (ไม่เติม s)"],
          ["ปฏิเสธ 'มี'", "don't have", "doesn't have"]
        ],
        vocabList: [
          { word: "Don't", phonetic: "โดนท์", meaning: "ไม่ (I/You/We/They)" },
          { word: "Doesn't", phonetic: "ดัส-ซึนท์", meaning: "ไม่ (He/She/It)" },
          { word: "Busy", phonetic: "บิซ-ซี่", meaning: "ยุ่ง" },
          { word: "Know", phonetic: "โนว์", meaning: "รู้ / รู้จัก" },
          { word: "Spicy", phonetic: "สไป-ซี่", meaning: "เผ็ด" },
          { word: "Understand", phonetic: "อัน-เดอร์-สแตนด์", meaning: "เข้าใจ" },
          { word: "Smoke", phonetic: "สโมค", meaning: "สูบบุหรี่" },
          { word: "Time", phonetic: "ไทม์", meaning: "เวลา" }
        ],
        examples: [
          { en: "I am not busy today.", th: "วันนี้ฉันไม่ยุ่ง", sit: "busy ไม่มีกริยาแท้ ใช้ am not" },
          { en: "I don't eat spicy food.", th: "ฉันไม่กินอาหารเผ็ด", sit: "eat เป็นกริยาแท้ ใช้ don't" },
          { en: "She doesn't have time.", th: "เธอไม่มีเวลา (ไม่ใช้ doesn't has)", sit: "doesn't + V1 (have)" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "บอกว่า 'ฉันไม่เข้าใจ'",
          q: "I ____ understand this sentence.",
          qTh: "understand เป็นกริยาแท้",
          options: ["am not", "not", "don't", "doesn't"],
          answer: 2,
          explain: "I คู่กับกริยาแท้ ต้องใช้ 'don't'"
        },
        {
          type: "grammar-mc",
          sit: "ปฏิเสธประโยคของ He / She / It",
          q: "She ____ like spicy food.",
          qTh: "like เป็นกริยาแท้ และประธานคือ She",
          options: ["don't", "doesn't", "isn't", "not"],
          answer: 1,
          explain: "She + กริยาแท้ ใช้ 'doesn't' และ like ไม่เติม s"
        },
        {
          type: "grammar-mc",
          sit: "จับผิดการเติม -s ซ้อนหลัง doesn't",
          q: "ข้อใดปฏิเสธประโยค 'เขาไม่ทำงานวันเสาร์' ถูกต้อง?",
          qTh: "หลัง doesn't กริยาต้องคืนร่าง V1",
          options: ["He doesn't works on Saturday.", "He doesn't work on Saturday.", "He don't work on Saturday.", "He isn't work on Saturday."],
          answer: 1,
          explain: "doesn't รับรูป -s ไปแล้ว กริยาหลักต้องเป็น 'work' เฉยๆ"
        },
        {
          type: "grammar-mc",
          sit: "ปฏิเสธคำว่า 'มี' (have) กับ She",
          q: "My sister ____ a car.",
          qTh: "พี่สาวของฉันไม่มีรถ",
          options: ["doesn't has", "doesn't have", "don't have", "isn't have"],
          answer: 1,
          explain: "หลัง doesn't ต้องคืน has กลับเป็นรูปเดิมคือ 'have'"
        },
        {
          type: "grammar-mc",
          sit: "ปฏิเสธคำคุณศัพท์ 'ยุ่ง' (busy)",
          q: "I ____ busy right now.",
          qTh: "busy ไม่ใช่กริยาแท้",
          options: ["don't", "doesn't", "am not", "not"],
          answer: 2,
          explain: "busy เป็นคำคุณศัพท์ ต้องใช้ 'am not' (ห้ามใช้ don't)"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่า 'พวกเขาไม่ได้อยู่ที่นี่'",
          q: "They ____ here today.",
          qTh: "here บอกสถานที่ ไม่มีกริยาแท้",
          options: ["don't", "aren't", "doesn't", "not are"],
          answer: 1,
          explain: "They + สถานที่ ใช้ 'are not' หรือ 'aren't'"
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "don't", "know", "him"],
            distractors: ["not", "doesn't"],
            th: "ฉันไม่รู้จักเขา",
            pattern: "I + don't + V1 (know) + him",
            explain: "ใช้ don't หน้า know และใช้รูปกรรม him"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "is", "not", "tired", "today"],
            distractors: ["doesn't", "are"],
            th: "วันนี้เธอไม่เหนื่อย",
            pattern: "She + is not + tired + today",
            explain: "tired เป็นคุณศัพท์ ใช้ is not"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["He", "doesn't", "like", "cold", "tea"],
            distractors: ["likes", "don't"],
            th: "เขาไม่ชอบชาเย็น",
            pattern: "He + doesn't + V1 (like) + cold tea",
            explain: "หลัง doesn't กริยา like ไม่เติม s และวาง cold หน้า tea"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "don't", "work", "on", "Sunday"],
            distractors: ["doesn't", "works"],
            th: "พวกเราไม่ทำงานในวันอาทิตย์",
            pattern: "We + don't + work + on Sunday",
            explain: "We ใช้ don't และวันในสัปดาห์ใช้ on"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["My", "friend", "doesn't", "have", "enough", "time"],
            distractors: ["has", "don't"],
            th: "เพื่อนของฉันไม่มีเวลาเพียงพอ",
            pattern: "My friend + doesn't + have + enough time",
            explain: "หลัง doesn't ต้องคืนรูป has เป็น have เสมอ"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "don't", "eat", "spicy", "food", "at", "night"],
            distractors: ["am", "doesn't", "in"],
            th: "ฉันไม่กินอาหารเผ็ดตอนกลางคืน",
            pattern: "I + don't eat + spicy food + at night",
            explain: "don't หน้า eat, spicy หน้า food, และกลางคืนใช้ at night"
          }
        }
      ]
    },
    {
      id: "grammar-WO8",
      order: 14,
      track: 3,
      title: "ด่านที่ 14: กำลังทำอยู่ตอนนี้ (Present Continuous: is/am/are + V-ing)",
      subtitle: "แยกชัดระหว่างสิ่งที่ทำเป็นประจำ vs สิ่งที่กำลังทำอยู่ในวินาทีนี้",
      color: "#2563EB",
      teach: {
        title: "แต่งประโยคบอกสิ่งที่กำลังเกิดขึ้นเดี๋ยวนี้ด้วย Be + V-ing",
        formulaBlocks: [
          { role: "s", label: "ประธาน", example: "I / She / They" },
          { role: "aux", label: "is / am / are", example: "am / is / are" },
          { role: "v", label: "กริยาเติม -ing", example: "drinking / working" },
          { role: "o", label: "กรรม / ตอนนี้", example: "coffee now" }
        ],
        rule: "เมื่อต้องการพูดว่า <strong>'กำลัง...'</strong> (ตอนนี้ เดี๋ยวนี้ ขณะนี้):<br>• <strong>บอกเล่า:</strong> <code>S + is/am/are + V-ing</code> → <code>I am eating rice now.</code><br>• <strong>ปฏิเสธ:</strong> <code>S + is/am/are + not + V-ing</code> → <code>She is not sleeping.</code><br>• <strong>คำถาม:</strong> ดึง <code>Is/Am/Are</code> ขึ้นหน้า → <code>Are you listening?</code><br>• <strong>วิธีเติม -ing:</strong> ลงท้าย <code>e</code> ตัด e ทิ้ง (<code>make → making, write → writing</code>) / เสียงสั้นตัวเดียวเบิ้ลตัวสะกด (<code>run → running, sit → sitting</code>)",
        thVsEn: [
          {
            thaiLiteral: "ฉันกำลังกิน (ลืม am)",
            wrongEn: "I eating rice now.",
            rightEn: "I am eating rice now.",
            why: "Present Continuous ต้องมี is/am/are คู่กับ V-ing เสมอ ห้ามขาดตัวใดตัวหนึ่ง!"
          },
          {
            thaiLiteral: "ฉันดื่มกาแฟตอนนี้ (ใช้ V1 แทน V-ing)",
            wrongEn: "I drink coffee right now.",
            rightEn: "I am drinking coffee right now.",
            why: "right now บอกว่ากำลังทำอยู่เดี๋ยวนี้ ต้องใช้ am drinking"
          }
        ],
        traps: [
          "ห้ามพูด 'I working now' (ลืม am) และห้ามพูด 'I am work now' (ลืม -ing)",
          "คำบอกความรู้สึกบางคำไม่นิยมเติม -ing เช่น know, like, love, want → พูด 'I want water.'",
          "อย่าลืมตัด e ในคำอย่าง make→making, come→coming, write→writing"
        ],
        table: [
          ["เปรียบเทียบ", "ความหมาย", "ตัวอย่าง"],
          ["Present Simple", "ทำเป็นประจำ / นิสัย", "I drink coffee every day."],
          ["Present Continuous", "กำลังทำอยู่ในตอนนี้", "I am drinking coffee now."],
          ["คำถามกำลังทำ", "Is/Are + S + V-ing?", "Are you waiting for me?"]
        ],
        vocabList: [
          { word: "Working", phonetic: "เวิร์ก-กิ้ง", meaning: "กำลังทำงาน" },
          { word: "Studying", phonetic: "สตัด-ดี้-อิ้ง", meaning: "กำลังเรียน" },
          { word: "Making", phonetic: "เมก-กิ้ง", meaning: "กำลังทำ (ตัด e)" },
          { word: "Running", phonetic: "รัน-นิ่ง", meaning: "กำลังวิ่ง (เบิ้ล n)" },
          { word: "Waiting", phonetic: "เวท-ติ้ง", meaning: "กำลังรอ" },
          { word: "Listening", phonetic: "ลิส-ซึน-นิ่ง", meaning: "กำลังฟัง" },
          { word: "Right now", phonetic: "ไรท์ นาว", meaning: "เดี๋ยวนี้ / ตอนนี้" },
          { word: "Cooking", phonetic: "คุก-กิ้ง", meaning: "กำลังทำอาหาร" }
        ],
        examples: [
          { en: "I am working right now.", th: "ตอนนี้ฉันกำลังทำงานอยู่", sit: "บอกสิ่งที่กำลังทำ" },
          { en: "She is making dinner in the kitchen.", th: "เธอกำลังทำมื้อเย็นในครัว", sit: "make → making" },
          { en: "Are you listening to me?", th: "คุณกำลังฟังฉันอยู่ไหม?", sit: "ดึง Are ขึ้นหน้าถาม" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "บอกว่ากำลังทำอาหารอยู่เดี๋ยวนี้",
          q: "Mom ____ dinner in the kitchen right now.",
          qTh: "right now = กำลังเกิดขึ้นตอนนี้",
          options: ["cooks", "is cooking", "cooking", "is cook"],
          answer: 1,
          explain: "right now ใช้ Present Continuous: is + V-ing → is cooking"
        },
        {
          type: "grammar-mc",
          sit: "แก้กับดักขาด am หรือ -ing",
          q: "ข้อใดพูดว่า 'ตอนนี้ฉันกำลังรอรถบัส' ถูกต้อง?",
          qTh: "ต้องมีทั้ง am และ V-ing",
          options: ["I waiting for the bus.", "I am wait for the bus.", "I am waiting for the bus.", "I waits for the bus."],
          answer: 2,
          explain: "ต้องใช้ครบทั้ง am และ waiting → I am waiting for the bus."
        },
        {
          type: "grammar-mc",
          sit: "สะกดรูป -ing ของคำว่า make",
          q: "He is ____ a cup of coffee.",
          qTh: "make ลงท้ายด้วย e",
          options: ["makeing", "making", "makking", "makes"],
          answer: 1,
          explain: "คำลงท้าย e ให้ตัด e ทิ้งก่อนเติม -ing → making"
        },
        {
          type: "grammar-mc",
          sit: "สะกดรูป -ing ของคำว่า run",
          q: "The boys are ____ in the park.",
          qTh: "run เป็นคำพยางค์เดียว สระสั้นตัวเดียว",
          options: ["runing", "running", "runes", "runs"],
          answer: 1,
          explain: "คำสระสั้นตัวสะกดเดียวให้เบิ้ลตัวสะกดก่อนเติม -ing → running"
        },
        {
          type: "grammar-mc",
          sit: "ตั้งคำถามว่า 'กำลังฟังอยู่ไหม'",
          q: "____ you listening to the teacher?",
          qTh: "ดึงกริยาช่วยขึ้นหน้าประธาน you",
          options: ["Do", "Is", "Are", "Does"],
          answer: 2,
          explain: "ประโยคมี listening (V-ing) และประธาน you ต้องใช้ 'Are'"
        },
        {
          type: "grammar-mc",
          sit: "แยกกริยาที่ปกติไม่ใช้รูป -ing",
          q: "ข้อใดพูดว่า 'ฉันอยากได้น้ำตอนนี้' ได้ธรรมชาติ?",
          qTh: "want ไม่นิยมเติม -ing",
          options: ["I am wanting water now.", "I want water now.", "I wanting water now.", "I am want water now."],
          answer: 1,
          explain: "กริยาแสดงความต้องการอย่าง want / like / know ใช้รูปปกติได้เลย → I want water now."
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "am", "working", "right", "now"],
            distractors: ["is", "work"],
            th: "ตอนนี้ฉันกำลังทำงานอยู่",
            pattern: "I + am + working + right now",
            explain: "ต้องมีครบทั้ง am และ working"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Are", "you", "waiting", "for", "me"],
            distractors: ["Do", "I"],
            th: "คุณกำลังรอฉันอยู่ไหม?",
            pattern: "Are + you + waiting for + me",
            explain: "คำถามกำลังทำดึง Are ขึ้นต้นประโยค"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "is", "not", "sleeping", "yet"],
            distractors: ["doesn't", "sleep"],
            th: "เธอยังไม่ได้กำลังนอนหลับ",
            pattern: "She + is not + sleeping + yet",
            explain: "ปฏิเสธกำลังทำวาง not ไว้หลัง is"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "are", "learning", "English", "online", "now"],
            distractors: ["is", "learn"],
            th: "ตอนนี้พวกเรากำลังเรียนภาษาอังกฤษออนไลน์",
            pattern: "We + are learning + English + online + now",
            explain: "We ใช้ are + learning แล้วปิดท้ายด้วย now"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["My", "mom", "is", "making", "breakfast", "in", "the", "kitchen"],
            distractors: ["makeing", "are"],
            th: "แม่ของฉันกำลังทำอาหารเช้าในครัว",
            pattern: "My mom + is making + breakfast + in the kitchen",
            explain: "make ตัด e เติม -ing เป็น making"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["They", "are", "running", "happily", "in", "the", "park"],
            distractors: ["runing", "is", "happy"],
            th: "พวกเขากำลังวิ่งอย่างมีความสุขในสวนสาธารณะ",
            pattern: "They + are running + happily (M) + in the park (P)",
            explain: "running เบิ้ล n และวางอาการ happily ก่อนสถานที่ in the park"
          }
        }
      ]
    },
    {
      id: "grammar-S4",
      order: 15,
      track: 3,
      title: "ด่านที่ 15: เล่าอดีตด้วย was / were & กริยาช่อง 2 (Past Simple)",
      subtitle: "เปลี่ยน is/am/are เป็น was/were และรู้จักกริยาอดีตที่ต้องใช้ทุกวัน",
      color: "#7C3AED",
      teach: {
        title: "วิธีเล่าเรื่องเมื่อวาน / สัปดาห์ที่แล้ว (อดีต)",
        formulaBlocks: [
          { role: "s", label: "ประธาน", example: "I / We / She" },
          { role: "v", label: "was/were หรือ V2", example: "was / went / worked" },
          { role: "o", label: "กรรม / สถานที่", example: "at home / to Phuket" },
          { role: "adv", label: "เวลาอดีต", example: "yesterday / last night" }
        ],
        rule: "เมื่อมีคำบอกเวลาอดีต (<code>yesterday, last night, last week, two days ago</code>):<br>• <strong>1) ไม่มีกริยาแท้:</strong> <code>is/am → was</code> (<code>I/He/She/It</code>), <code>are → were</code> (<code>You/We/They</code>)<br>• <strong>2) มีกริยาแท้ (V2):</strong><br>- กริยาทั่วไปเติม <code>-ed</code> (<code>worked, played, visited</code>)<br>- กริยาเปลี่ยนรูปยอดฮิตที่ต้องจำ: <code>go → went</code>, <code>eat → ate</code>, <code>see → saw</code>, <code>buy → bought</code>, <code>have → had</code>, <code>come → came</code>",
        thVsEn: [
          {
            thaiLiteral: "เมื่อวานฉันไปตลาด (ลืมเปลี่ยน go)",
            wrongEn: "Yesterday I go to the market.",
            rightEn: "Yesterday I went to the market.",
            why: "เรื่องเมื่อวานต้องเปลี่ยน go เป็นกริยาช่อง 2 คือ 'went'!"
          },
          {
            thaiLiteral: "เมื่อคืนพวกเราเหนื่อยมาก (ใช้ was กับ we)",
            wrongEn: "We was tired last night.",
            rightEn: "We were tired last night.",
            why: "We / You / They ในอดีตต้องใช้ 'were' เสมอ"
          }
        ],
        traps: [
          "ห้ามพูด 'goed, eated, buyed' เพราะเป็นกริยาเปลี่ยนรูป ต้องใช้ went, ate, bought",
          "คำว่า yesterday / last night ไม่ต้องใส่ in / on / at นำหน้า!",
          "I ใช้คู่กับ was เสมอ (ไม่ใช่ were) ในประโยคบอกเล่าอดีตทั่วไป"
        ],
        table: [
          ["V1 (ปัจจุบัน)", "V2 (อดีต)", "ความหมาย"],
          ["is / am", "was", "เป็น / อยู่ / คือ (เอกพจน์)"],
          ["are", "were", "เป็น / อยู่ / คือ (พหูพจน์)"],
          ["go", "went", "ไป"],
          ["eat", "ate", "กิน"],
          ["see", "saw", "เห็น"],
          ["buy", "bought", "ซื้อ"],
          ["have", "had", "มี / กิน"]
        ],
        vocabList: [
          { word: "Was", phonetic: "วอส", meaning: "เป็น/อยู่/คือ (อดีต I/He/She/It)" },
          { word: "Were", phonetic: "เวอ", meaning: "เป็น/อยู่/คือ (อดีต You/We/They)" },
          { word: "Went", phonetic: "เวนท์", meaning: "ไปแล้ว (V2 ของ go)" },
          { word: "Ate", phonetic: "เอท", meaning: "กินแล้ว (V2 ของ eat)" },
          { word: "Saw", phonetic: "ซอว์", meaning: "เห็นแล้ว (V2 ของ see)" },
          { word: "Bought", phonetic: "บอท", meaning: "ซื้อแล้ว (V2 ของ buy)" },
          { word: "Last night", phonetic: "ลาสท์ ไนท์", meaning: "เมื่อคืน" },
          { word: "Market", phonetic: "มาร์-เก็ท", meaning: "ตลาด" }
        ],
        examples: [
          { en: "I was at home last night.", th: "เมื่อคืนฉันอยู่ที่บ้าน", sit: "I ใช้ was" },
          { en: "We went to Chiang Mai last week.", th: "สัปดาห์ที่แล้วพวกเราไปเชียงใหม่", sit: "go → went" },
          { en: "She bought a new dress yesterday.", th: "เมื่อวานเธอซื้อชุดใหม่", sit: "buy → bought" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "บอกว่าเมื่อคืน 'ฉัน' เหนื่อยมาก",
          q: "I ____ very tired last night.",
          qTh: "last night = อดีต, ประธานคือ I",
          options: ["am", "was", "were", "is"],
          answer: 1,
          explain: "I ในอดีตใช้คู่กับ 'was'"
        },
        {
          type: "grammar-mc",
          sit: "เล่าว่าเมื่อวาน 'พวกเรา' อยู่ที่ชายหาด",
          q: "We ____ at the beach yesterday.",
          qTh: "yesterday = อดีต, ประธานคือ We",
          options: ["was", "are", "were", "is"],
          answer: 2,
          explain: "We / You / They ในอดีตใช้ 'were'"
        },
        {
          type: "grammar-mc",
          sit: "ใช้กริยาช่อง 2 ของ go",
          q: "Yesterday I ____ to the night market.",
          qTh: "รูปอดีตของ go คืออะไร?",
          options: ["go", "goed", "went", "going"],
          answer: 2,
          explain: "go เป็นกริยาเปลี่ยนรูป ช่อง 2 คือ 'went'"
        },
        {
          type: "grammar-mc",
          sit: "ใช้กริยาช่อง 2 ของ buy",
          q: "She ____ two cups of coffee this morning.",
          qTh: "เมื่อเช้าเธอซื้อกาแฟ 2 แก้ว",
          options: ["buyed", "buy", "bought", "buys"],
          answer: 2,
          explain: "รูปอดีตของ buy คือ 'bought' (ไม่ใช่ buyed!)"
        },
        {
          type: "grammar-mc",
          sit: "ใช้กริยาช่อง 2 ของ eat",
          q: "We ____ Thai noodles for lunch yesterday.",
          qTh: "เมื่อวานพวกเรากินก๋วยเตี๋ยวไทย",
          options: ["eated", "eat", "ate", "eats"],
          answer: 2,
          explain: "รูปอดีตของ eat คือ 'ate' (ไม่ใช่ eated!)"
        },
        {
          type: "grammar-mc",
          sit: "ระวังอย่าใส่ on หน้า yesterday",
          q: "ข้อใดวางคำบอกเวลาอดีตถูกต้อง?",
          qTh: "ห้ามใส่ in/on/at หน้า yesterday",
          options: ["He came on yesterday.", "He came yesterday.", "He come yesterday.", "He comes on yesterday."],
          answer: 1,
          explain: "yesterday ไม่ต้องมี on นำหน้า และ come เปลี่ยนเป็น came"
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "was", "busy", "yesterday"],
            distractors: ["am", "were"],
            th: "เมื่อวานฉันยุ่งมาก",
            pattern: "I + was + busy + yesterday",
            explain: "I ในอดีตใช้ was และปิดท้ายด้วย yesterday"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "were", "at", "home", "last", "night"],
            distractors: ["was", "are"],
            th: "เมื่อคืนพวกเราอยู่ที่บ้าน",
            pattern: "We + were + at home + last night",
            explain: "We ในอดีตใช้ were"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "went", "to", "the", "market", "yesterday"],
            distractors: ["go", "on"],
            th: "เมื่อวานเธอไปตลาด",
            pattern: "She + went (V2) + to the market + yesterday",
            explain: "เมื่อวานเปลี่ยน go เป็น went"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "ate", "hot", "noodles", "for", "lunch"],
            distractors: ["eat", "eated"],
            th: "ฉันกินก๋วยเตี๋ยวร้อนๆ เป็นมื้อเที่ยง",
            pattern: "I + ate (V2) + hot noodles + for lunch",
            explain: "ate เป็นรูปอดีตของ eat และวาง hot หน้า noodles"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["They", "visited", "Bangkok", "two", "days", "ago"],
            distractors: ["visit", "in"],
            th: "พวกเขาไปเที่ยวกรุงเทพฯ สองวันที่แล้ว",
            pattern: "They + visited + Bangkok + two days ago",
            explain: "visit เติม -ed เป็น visited และ ago วางท้ายสุด"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["He", "bought", "a", "new", "phone", "last", "week"],
            distractors: ["buy", "buyed", "on"],
            th: "สัปดาห์ที่แล้วเขาซื้อโทรศัพท์เครื่องใหม่",
            pattern: "He + bought (V2) + a new phone + last week",
            explain: "bought คือ V2 ของ buy และ last week ไม่ต้องใส่ on"
          }
        }
      ]
    },
    {
      id: "grammar-S6",
      order: 16,
      track: 3,
      title: "ด่านที่ 16: ถาม & ปฏิเสธเรื่องอดีตด้วย Did / didn't (คืนร่าง V1!)",
      subtitle: "ใช้ Did / didn't ได้กับประธานทุกตัว แต่กริยาหลักต้องกลับเป็นรูปเดิมเสมอ",
      color: "#BE185D",
      teach: {
        title: "กฎทองของอดีต: มี Did / didn't เมื่อไร กริยาแท้คืนร่าง V1 ทันที!",
        formulaBlocks: [
          { role: "aux", label: "คำถาม: Did", example: "Did" },
          { role: "s", label: "ประธานทุกตัว", example: "you / she / they" },
          { role: "v", label: "กริยาคืนร่าง V1!", example: "go / eat / see" },
          { role: "o", label: "ส่วนที่เหลือ?", example: "home yesterday?" }
        ],
        rule: "พูดเรื่องอดีตง่ายมากเพราะ <code>Did / didn't</code> ใช้ได้กับ <strong>ประธานทุกตัว</strong> ไม่ต้องแยกเอกพจน์-พหูพจน์:<br>• <strong>ปฏิเสธ:</strong> <code>S + didn't + V1</code> → <code>I didn't go.</code> (ไม่ใช่ <code>didn't went</code>)<br>• <strong>คำถาม:</strong> <code>Did + S + V1?</code> → <code>Did you sleep well?</code> (ไม่ใช่ <code>Did you slept</code>)<br>• <strong>เทียบกับ Be:</strong> ถ้าไม่มีกริยาแท้ ให้ใช้ <code>Was / Were</code> แทน → <code>Were you tired?</code> (ห้ามพูด <code>Did you tired?</code>)",
        thVsEn: [
          {
            thaiLiteral: "เมื่อวานฉันไม่ได้ไป (ใช้ went ซ้อน)",
            wrongEn: "I didn't went yesterday.",
            rightEn: "I didn't go yesterday.",
            why: "didn't บอกอดีตให้แล้ว กริยาหลักต้องคืนร่างเป็น 'go' เสมอ!"
          },
          {
            thaiLiteral: "คุณเหนื่อยไหมเมื่อวาน (ใช้ Did กับคุณศัพท์)",
            wrongEn: "Did you tired yesterday?",
            rightEn: "Were you tired yesterday?",
            why: "tired เป็นคุณศัพท์ ไม่มีกริยาแท้ ต้องใช้ Were ไม่ใช่ Did"
          }
        ],
        traps: [
          "ห้ามใช้ didn't คู่กับ V2 (went/ate/saw/bought) เด็ดขาด — ต้องคืนเป็น go/eat/see/buy",
          "คำถามด้วย Did ต้องตอบสั้นด้วย did/didn't → 'Yes, I did.' / 'No, I didn't.'",
          "ห้ามพูด 'I not went' ให้ใช้ 'I didn't go'"
        ],
        table: [
          ["รูปแบบ", "โครงสร้าง", "ตัวอย่าง"],
          ["บอกเล่าอดีต", "S + V2", "I went home."],
          ["ปฏิเสธอดีต", "S + didn't + V1", "I didn't go home."],
          ["คำถามอดีต", "Did + S + V1?", "Did you go home?"],
          ["คำถามสภาพอดีต", "Was/Were + S + Adj?", "Were you busy?"]
        ],
        vocabList: [
          { word: "Did", phonetic: "ดิด", meaning: "คำถามอดีต (ทุกประธาน)" },
          { word: "Didn't", phonetic: "ดิด-ดึนท์", meaning: "ไม่ได้ทำในอดีต" },
          { word: "Sleep", phonetic: "สลีป", meaning: "นอน (V1)" },
          { word: "Finish", phonetic: "ฟิน-นิช", meaning: "ทำเสร็จ (V1)" },
          { word: "Call", phonetic: "คอล", meaning: "โทรหา (V1)" },
          { word: "See", phonetic: "ซี", meaning: "เห็น (V1)" },
          { word: "Enjoy", phonetic: "เอน-จอย", meaning: "สนุก/เพลิดเพลิน" },
          { word: "Trip", phonetic: "ทริป", meaning: "การเดินทาง/ทริป" }
        ],
        examples: [
          { en: "Did you sleep well last night?", th: "เมื่อคืนคุณหลับสบายไหม?", sit: "Did + you + V1" },
          { en: "I didn't see him yesterday.", th: "เมื่อวานฉันไม่เห็นเขา", sit: "didn't + V1 (see)" },
          { en: "Were you happy with the trip?", th: "คุณมีความสุขกับทริปนั้นไหม?", sit: "happy ไม่มีกริยาแท้ ใช้ Were" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "บอกว่าเมื่อวาน 'ฉันไม่ได้กินข้าวเช้า'",
          q: "I ____ breakfast yesterday.",
          qTh: "หลัง didn't ต้องใช้ V1",
          options: ["didn't ate", "didn't eat", "don't eat", "wasn't eat"],
          answer: 1,
          explain: "didn't รับอดีตไปแล้ว กริยาหลักต้องคืนเป็น 'eat'"
        },
        {
          type: "grammar-mc",
          sit: "ถามเพื่อนว่าเมื่อวานไปทำงานไหม",
          q: "____ you go to work yesterday?",
          qTh: "go เป็นกริยาแท้ในอดีต",
          options: ["Do", "Did", "Were", "Are"],
          answer: 1,
          explain: "ถามเรื่องอดีตที่มีกริยาแท้ใช้ 'Did' ขึ้นต้นประโยค"
        },
        {
          type: "grammar-mc",
          sit: "จับผิดคำถามที่มี Did คู่กับ V2",
          q: "ข้อใดถามว่า 'เธอซื้อกระเป๋าใบนั้นไหม?' ถูกต้อง?",
          qTh: "หลัง Did ต้องใช้ buy (V1) ไม่ใช่ bought",
          options: ["Did she bought that bag?", "Did she buy that bag?", "Does she bought that bag?", "Was she buy that bag?"],
          answer: 1,
          explain: "เมื่อมี Did แล้ว กริยาหลักต้องคืนร่างเป็น 'buy'"
        },
        {
          type: "grammar-mc",
          sit: "แยก Did กับ Were",
          q: "____ you tired after the meeting?",
          qTh: "tired เป็นคุณศัพท์ (ไม่มีกริยาแท้)",
          options: ["Did", "Were", "Was", "Do"],
          answer: 1,
          explain: "ไม่มีกริยาแท้ + ประธาน you ในอดีต ต้องใช้ 'Were'"
        },
        {
          type: "grammar-mc",
          sit: "ตอบสั้นคำถามที่ขึ้นต้นด้วย Did",
          q: "Did he call you last night? — No, ____.",
          qTh: "ถามด้วย Did ต้องตอบด้วย did/didn't",
          options: ["he wasn't", "he doesn't", "he didn't", "he not"],
          answer: 2,
          explain: "คำถามขึ้นต้นด้วย Did ตอบสั้นปฏิเสธว่า 'No, he didn't.'"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่า 'พวกเราไม่ได้ดูหนังเรื่องนั้น'",
          q: "We ____ that movie last weekend.",
          qTh: "didn't + V1",
          options: ["didn't watched", "didn't watch", "weren't watch", "not watched"],
          answer: 1,
          explain: "หลัง didn't ไม่เติม -ed ที่ watch → didn't watch"
        },
        {
          type: "sentence",
          sentence: {
            words: ["Did", "you", "sleep", "well"],
            distractors: ["slept", "Do"],
            th: "คุณหลับสบายไหม?",
            pattern: "Did + you + V1 (sleep) + well?",
            explain: "Did + ประธาน + กริยาช่อง 1 (sleep)"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "didn't", "go", "out", "yesterday"],
            distractors: ["went", "don't"],
            th: "เมื่อวานฉันไม่ได้ออกไปข้างนอก",
            pattern: "I + didn't + go out + yesterday",
            explain: "หลัง didn't คืนรูป went เป็น go"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "didn't", "call", "me", "last", "night"],
            distractors: ["called", "I"],
            th: "เมื่อคืนเธอไม่ได้โทรหาฉัน",
            pattern: "She + didn't + call + me + last night",
            explain: "didn't + call (V1) และใช้รูปกรรม me"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Were", "you", "busy", "at", "work", "yesterday"],
            distractors: ["Did", "Was"],
            th: "เมื่อวานคุณยุ่งที่ทำงานไหม?",
            pattern: "Were + you + busy + at work + yesterday?",
            explain: "busy เป็นคุณศัพท์ ใช้ Were ไม่ใช่ Did"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Did", "they", "enjoy", "the", "trip", "to", "Phuket"],
            distractors: ["enjoyed", "Were"],
            th: "พวกเขาสนุกกับทริปไปภูเก็ตไหม?",
            pattern: "Did + they + V1 (enjoy) + the trip to Phuket?",
            explain: "มี Did นำหน้าแล้ว enjoy ไม่ต้องเติม -ed"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "didn't", "finish", "our", "work", "in", "time"],
            distractors: ["finished", "don't", "on"],
            th: "พวกเราทำงานของเราไม่เสร็จทันเวลา",
            pattern: "We + didn't + V1 (finish) + our work + in time",
            explain: "didn't + finish (V1) และ in time แปลว่าทันเวลา"
          }
        }
      ]
    },
    {
      id: "grammar-S11",
      order: 17,
      track: 3,
      title: "ด่านที่ 17: โครงสร้างประโยคคำถามทุกแบบ (Yes/No & Wh-Questions)",
      subtitle: "ไทยเติม 'ไหม/อะไร' ท้ายประโยค แต่อังกฤษสลับคำถาม & กริยาช่วยมาขึ้นหน้า!",
      color: "#9333EA",
      teach: {
        title: "สูตรตั้งคำถามภาษาอังกฤษ (สลับหน้าไม่เหมือนไทย!)",
        formulaBlocks: [
          { role: "q", label: "คำถาม (ถ้ามี)", example: "Where / What / How much" },
          { role: "aux", label: "กริยาช่วย (ดึงมาหน้า!)", example: "do / does / did / is / can" },
          { role: "s", label: "ประธาน", example: "you / she / it" },
          { role: "v", label: "กริยา V1", example: "live / cost / go?" }
        ],
        rule: "นี่คือจุดที่คนไทยเรียงผิดมากที่สุดเวลาถาม:<br>• <strong>1) คำถาม ใช่/ไหม (Yes/No):</strong> ดึงกริยาช่วยมาขึ้นหน้าประธาน<br><code>Do you like coffee?</code> / <code>Is she here?</code> / <code>Can you help me?</code><br>• <strong>2) คำถาม Wh- (<code>What, Where, When, Why, Who, How</code>):</strong><br>วางคำ Wh- ไว้ <strong>หน้าสุด</strong> → ตามด้วย <strong>กริยาช่วย</strong> → <strong>ประธาน</strong> → <strong>V1</strong>!<br>• <strong>3) สูตรถามราคา & ถามทางยอดฮิต:</strong><br>- <code>How much is this?</code> (อันนี้ราคาเท่าไร?)<br>- <code>How do I get to...?</code> (ไป...ยังไง?)<br>- <code>Where is the restroom?</code> (ห้องน้ำอยู่ที่ไหน?)",
        thVsEn: [
          {
            thaiLiteral: "คุณอาศัยอยู่ที่ไหน (วาง Where หลังหรือลืม do)",
            wrongEn: "You live where? / Where you live?",
            rightEn: "Where do you live?",
            why: "ต้องเอา Where ขึ้นหน้าสุด แล้วดึง 'do' มาวางหน้าประธาน you!"
          },
          {
            thaiLiteral: "อันนี้ราคาเท่าไร (สลับลำดับ)",
            wrongEn: "This how much is?",
            rightEn: "How much is this?",
            why: "How much + is + this? และปิดท้ายด้วยเครื่องหมาย ?"
          }
        ],
        traps: [
          "ห้ามลืมกริยาช่วย do/does/did/is/are หลังคำ Wh- (เช่น 'What you do?' ผิด ต้องเป็น 'What do you do?')",
          "หลัง does / did กริยาหลักต้องคืนร่าง V1 ('Where does he live?' ไม่ใช่ 'lives')",
          "เวลาถามราคาสิ่งของหลายชิ้น ใช้ are: 'How much are these?' (ไม่ใช่ is these)"
        ],
        table: [
          ["คำถาม", "ความหมาย", "ตัวอย่าง"],
          ["What", "อะไร", "What do you want?"],
          ["Where", "ที่ไหน", "Where is the station?"],
          ["When", "เมื่อไร", "When does it open?"],
          ["Why", "ทำไม", "Why are you late?"],
          ["How much", "ราคาเท่าไร", "How much is this shirt?"],
          ["How do I get to...", "ไป...ยังไง", "How do I get to the airport?"]
        ],
        vocabList: [
          { word: "What", phonetic: "วอท", meaning: "อะไร" },
          { word: "Where", phonetic: "แวร์", meaning: "ที่ไหน" },
          { word: "When", phonetic: "เว็น", meaning: "เมื่อไร" },
          { word: "Why", phonetic: "วาย", meaning: "ทำไม" },
          { word: "How much", phonetic: "ฮาว มัช", meaning: "ราคาเท่าไร" },
          { word: "Open", phonetic: "โอ-เพิน", meaning: "เปิด" },
          { word: "Restroom", phonetic: "เรสท์-รูม", meaning: "ห้องน้ำ" },
          { word: "Shirt", phonetic: "เชิร์ท", meaning: "เสื้อเชิ้ต" }
        ],
        examples: [
          { en: "Where do you live?", th: "คุณอาศัยอยู่ที่ไหน?", sit: "Wh- + do + S + V1" },
          { en: "How much is this shirt?", th: "เสื้อเชิ้ตตัวนี้ราคาเท่าไร?", sit: "ถามราคาสิ่งของ 1 ชิ้น" },
          { en: "How do I get to the station?", th: "ฉันจะไปที่สถานีได้ยังไง?", sit: "สูตรถามทางใช้ได้ทุกที่" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "อยากถามว่า 'คุณอาศัยอยู่ที่ไหน?'",
          q: "ข้อใดเรียงประโยคคำถามถูกต้อง?",
          qTh: "Wh- + do + ประธาน + V1",
          options: ["Where you live?", "You live where?", "Where do you live?", "Do where you live?"],
          answer: 2,
          explain: "เอา Where ขึ้นหน้า แล้วใส่กริยาช่วย 'do' หน้าประธาน you"
        },
        {
          type: "grammar-mc",
          sit: "ถามว่า 'ร้านเปิดกี่โมง / เมื่อไร?'",
          q: "When ____ the shop open?",
          qTh: "the shop เป็นเอกพจน์ (It)",
          options: ["do", "does", "is", "are"],
          answer: 1,
          explain: "open เป็นกริยาแท้ + ประธาน the shop (It) ใช้ 'does'"
        },
        {
          type: "grammar-mc",
          sit: "ถามราคาเสื้อเชิ้ต 1 ตัว",
          q: "____ is this blue shirt?",
          qTh: "อยากถามว่าตัวนี้ราคาเท่าไร",
          options: ["How many", "How much", "Where", "When"],
          answer: 1,
          explain: "ถามราคาใช้ 'How much' → How much is this blue shirt?"
        },
        {
          type: "grammar-mc",
          sit: "ถามเหตุผลว่า 'ทำไมคุณมาสาย'",
          q: "____ are you late today?",
          qTh: "ต้องการคำว่า 'ทำไม'",
          options: ["What", "When", "Why", "Where"],
          answer: 2,
          explain: "ถามเหตุผลใช้ 'Why' → Why are you late today?"
        },
        {
          type: "grammar-mc",
          sit: "แก้กับดัก 'How much is these?'",
          q: "อยากถามราคา 'รองเท้าคู่นี้/หลายชิ้นนี้' ข้อใดถูก?",
          qTh: "these shoes เป็นพหูพจน์",
          options: ["How much is these shoes?", "How much are these shoes?", "How much do these shoes?", "How many are these shoes?"],
          answer: 1,
          explain: "ถามราคาสิ่งของหลายชิ้นใช้ 'are' → How much are these shoes?"
        },
        {
          type: "grammar-mc",
          sit: "ตอบสั้นให้ตรงกับกริยาช่วยที่ถาม",
          q: "Do you like Thai tea? — Yes, ____.",
          qTh: "ถามด้วย Do ต้องตอบด้วย do",
          options: ["I am", "I do", "I like", "I does"],
          answer: 1,
          explain: "คำถามขึ้นต้นด้วย Do ตอบสั้นว่า 'Yes, I do.'"
        },
        {
          type: "sentence",
          sentence: {
            words: ["Where", "do", "you", "live"],
            distractors: ["does", "are"],
            th: "คุณอาศัยอยู่ที่ไหน?",
            pattern: "Where + do + you + V1 (live)?",
            explain: "Wh- + กริยาช่วย (do) + ประธาน (you) + กริยา (live)"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["How", "much", "is", "this", "shirt"],
            distractors: ["are", "many"],
            th: "เสื้อเชิ้ตตัวนี้ราคาเท่าไร?",
            pattern: "How much + is + this shirt?",
            explain: "ถามราคา 1 ชิ้นใช้ How much is"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["What", "time", "does", "it", "open"],
            distractors: ["do", "opens"],
            th: "มันเปิดกี่โมง?",
            pattern: "What time + does + it + V1 (open)?",
            explain: "it ใช้ does และ open คืนร่างไม่เติม s"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Where", "is", "the", "nearest", "restroom"],
            distractors: ["do", "are"],
            th: "ห้องน้ำที่ใกล้ที่สุดอยู่ที่ไหน?",
            pattern: "Where + is + the nearest restroom?",
            explain: "ไม่มีกริยาแท้ ใช้ is หลัง Where"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["How", "do", "I", "get", "to", "the", "station"],
            distractors: ["am", "does"],
            th: "ฉันจะไปที่สถานีได้อย่างไร?",
            pattern: "How + do I + get to + the station?",
            explain: "สูตรถามทางมาตรฐาน: How do I get to + สถานที่"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["What", "did", "you", "buy", "at", "the", "market"],
            distractors: ["bought", "do", "on"],
            th: "คุณซื้ออะไรที่ตลาด?",
            pattern: "What + did + you + V1 (buy) + at the market?",
            explain: "คำถามอดีตใช้ did + V1 (buy) และจุดสถานที่ใช้ at"
          }
        }
      ]
    }
  ]);
})();
