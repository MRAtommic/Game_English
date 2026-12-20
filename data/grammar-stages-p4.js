(function () {
  window.LINGO_DATA = window.LINGO_DATA || {};
  window.LINGO_DATA.GRAMMAR_STAGES = (window.LINGO_DATA.GRAMMAR_STAGES || []).concat([
    // =========================================================================
    // TRACK 4: อนาคต กริยาช่วย เชื่อมประโยคยาว & ใช้งานจริง (order 18..21, 48 exercises)
    // =========================================================================
    {
      id: "grammar-WO9",
      order: 18,
      track: 4,
      title: "ด่านที่ 18: อนาคต (will/going to), กริยาช่วย & กริยา 2 ตัวติดกัน",
      subtitle: "ใช้ can/should/must ไม่ใส่ to และเชื่อม want to / like V-ing ให้ถูก",
      color: "#0284C7",
      teach: {
        title: "3 โครงสร้างแต่งประโยคที่ใช้พูดจริงมากที่สุดในชีวิตประจำวัน",
        formulaBlocks: [
          { role: "s", label: "ประธาน", example: "I / She" },
          { role: "aux", label: "กริยาช่วย / ตัวเชื่อม", example: "will / can / want to" },
          { role: "v", label: "กริยา V1 (หรือ V-ing)", example: "help / swim / eat" },
          { role: "o", label: "กรรม / เวลา", example: "you tomorrow" }
        ],
        rule: "• <strong>1) อนาคต:</strong><br>- <code>will + V1</code>: ตัดสินใจทันที / สัญญา เช่น <code>I will call you tonight.</code><br>- <code>be going to + V1</code>: วางแผนไว้แล้ว เช่น <code>We are going to travel next month.</code><br>• <strong>2) กริยาช่วย (<code>can, could, should, must</code>):</strong> ใช้กับประธานทุกตัว ตามด้วย <strong>V1 เสมอ ห้ามใส่ <code>to</code>!</strong> → <code>I can swim.</code>, <code>You should rest.</code><br>• <strong>3) กริยา 2 ตัวชนกัน:</strong> ภาษาไทยพูด <em>'ฉันอยากกิน'</em> ติดกันได้ แต่อังกฤษต้องมีตัวเชื่อม:<br>- ตามด้วย <strong><code>to + V1</code>:</strong> <code>want to, need to, plan to, would like to</code><br>- ตามด้วย <strong><code>V-ing</code>:</strong> <code>like, love, enjoy, finish</code>",
        thVsEn: [
          {
            thaiLiteral: "ฉันอยากกินข้าว (เอากริยาชนกัน)",
            wrongEn: "I want eat rice.",
            rightEn: "I want to eat rice.",
            why: "กริยา 2 ตัวชนกันหลัง want ต้องคั่นด้วย 'to' เสมอ!"
          },
          {
            thaiLiteral: "ฉันว่ายน้ำได้ (เผลอใส่ to หลัง can)",
            wrongEn: "I can to swim.",
            rightEn: "I can swim.",
            why: "หลัง can / should / must / will ห้ามใส่ to และห้ามเติม -s!"
          },
          {
            thaiLiteral: "เธอชอบทำอาหาร (finish/enjoy + V1)",
            wrongEn: "She enjoys cook.",
            rightEn: "She enjoys cooking.",
            why: "หลัง enjoy / finish ให้เปลี่ยนกริยาตัวที่สองเป็นรูป V-ing"
          }
        ],
        traps: [
          "ห้ามพูด 'I can to go' หรือ 'She cans swim' — กริยาช่วยไม่เติม -s และไม่ตามด้วย to",
          "ห้ามพูด 'I will going' — ใช้ 'I will go' หรือ 'I am going to go'",
          "อยากพูดอย่างสุภาพเวลาสั่งอาหาร/ขอของ ให้ใช้ 'I would like to...' แทน 'I want to...'"
        ],
        table: [
          ["กลุ่มกริยา", "ตามด้วย", "ตัวอย่าง"],
          ["will / can / should / must", "V1 (ไม่ใส่ to)", "I can help you."],
          ["be going to", "V1", "She is going to study."],
          ["want / need / plan / would like", "to + V1", "I want to sleep now."],
          ["enjoy / finish", "V-ing", "We enjoy learning English."]
        ],
        vocabList: [
          { word: "Will", phonetic: "วิล", meaning: "จะ (อนาคตทันที)" },
          { word: "Going to", phonetic: "โก-อิ้ง ทู", meaning: "กำลังจะ (วางแผนไว้)" },
          { word: "Should", phonetic: "ชูด", meaning: "ควรจะ" },
          { word: "Must", phonetic: "มัสท์", meaning: "ต้อง" },
          { word: "Want to", phonetic: "วอนท์ ทู", meaning: "อยากจะ" },
          { word: "Need to", phonetic: "นีด ทู", meaning: "จำเป็นต้อง" },
          { word: "Enjoy", phonetic: "เอน-จอย", meaning: "สนุก/เพลิดเพลิน (+ V-ing)" },
          { word: "Tomorrow", phonetic: "ทู-มอ-โรว์", meaning: "พรุ่งนี้" }
        ],
        examples: [
          { en: "I will call you tomorrow.", th: "พรุ่งนี้ฉันจะโทรหาคุณ", sit: "สัญญา/บอกอนาคต" },
          { en: "You should drink more water.", th: "คุณควรดื่มน้ำเพิ่มนะ", sit: "ให้คำแนะนำด้วย should" },
          { en: "I want to learn English.", th: "ฉันอยากเรียนภาษาอังกฤษ", sit: "want + to + V1" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "แก้กับดักกริยา 2 ตัวชนกัน",
          q: "ข้อใดพูดว่า 'ฉันอยากดื่มกาแฟ' ได้ถูกต้อง?",
          qTh: "หลัง want ต้องคั่นด้วย to",
          options: ["I want drink coffee.", "I want to drink coffee.", "I want drinking coffee.", "I am want drink coffee."],
          answer: 1,
          explain: "โครงสร้างที่ถูกคือ want + to + V1 → I want to drink coffee."
        },
        {
          type: "grammar-mc",
          sit: "ใช้กริยาช่วย can / should / must",
          q: "She ____ speak English and Chinese.",
          qTh: "หลัง can ไม่ใส่ to และไม่เติม -s",
          options: ["cans", "can to", "can", "is can"],
          answer: 2,
          explain: "กริยาช่วย 'can' ใช้รูปเดิมกับประธานทุกตัวและตามด้วย V1"
        },
        {
          type: "grammar-mc",
          sit: "ให้คำแนะนำอย่างสุภาพ",
          q: "You look tired. You ____ rest now.",
          qTh: "คุณดูเหนื่อยนะ คุณควรพักผ่อนตอนนี้",
          options: ["should", "should to", "shoulds", "must to"],
          answer: 0,
          explain: "should + V1 (ไม่ต้องมี to) แปลว่าควรจะ"
        },
        {
          type: "grammar-mc",
          sit: "บอกแผนที่วางไว้แล้วในอนาคต",
          q: "We ____ going to visit Japan next month.",
          qTh: "โครงสร้าง be going to",
          options: ["will", "are", "is", "do"],
          answer: 1,
          explain: "We ใช้คู่กับ 'are' → We are going to visit Japan."
        },
        {
          type: "grammar-mc",
          sit: "กริยาที่ตามด้วย V-ing",
          q: "My brother enjoys ____ football with his friends.",
          qTh: "หลัง enjoy ใช้รูป V-ing",
          options: ["play", "to play", "playing", "played"],
          answer: 2,
          explain: "หลัง enjoy ต้องใช้กริยาเติม -ing → enjoys playing"
        },
        {
          type: "grammar-mc",
          sit: "บอกสิ่งที่จะทำพรุ่งนี้",
          q: "I ____ send you the report tomorrow.",
          qTh: "will + V1 (ไม่ต้องใส่ to)",
          options: ["will to", "will", "going to", "am will"],
          answer: 1,
          explain: "will ตามด้วยกริยา V1 โดยไม่ใส่ to → I will send..."
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "want", "to", "buy", "a", "ticket"],
            distractors: ["buying", "wants"],
            th: "ฉันอยากซื้อตั๋วหนึ่งใบ",
            pattern: "I + want to + V1 (buy) + a ticket",
            explain: "หลัง want ต้องคั่นด้วย to แล้วตามด้วยกริยา V1"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["You", "should", "drink", "more", "water"],
            distractors: ["to", "drinks"],
            th: "คุณควรดื่มน้ำให้มากขึ้น",
            pattern: "You + should + V1 (drink) + more water",
            explain: "should ตามด้วย V1 เลย ไม่ต้องใส่ to"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "will", "call", "you", "tonight"],
            distractors: ["to", "calling"],
            th: "คืนนี้ฉันจะโทรหาคุณ",
            pattern: "I + will + V1 (call) + you + tonight",
            explain: "will + call (V1) แล้วปิดท้ายด้วยเวลา tonight"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "enjoys", "listening", "to", "music"],
            distractors: ["listen", "enjoy"],
            th: "เธอเพลิดเพลินกับการฟังเพลง",
            pattern: "She + enjoys + V-ing (listening) + to music",
            explain: "หลัง enjoy ต้องใช้รูป V-ing คือ listening"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "are", "going", "to", "travel", "next", "month"],
            distractors: ["will", "travels"],
            th: "เดือนหน้าพวกเราวางแผนจะไปเที่ยว",
            pattern: "We + are going to + V1 (travel) + next month",
            explain: "โครงสร้างวางแผนอนาคต: be going to + V1"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "need", "to", "finish", "this", "work", "today"],
            distractors: ["finishing", "must"],
            th: "วันนี้ฉันจำเป็นต้องทำงานนี้ให้เสร็จ",
            pattern: "I + need to + V1 (finish) + this work + today",
            explain: "need + to + V1 ตามด้วยกรรม this work และเวลา today"
          }
        }
      ]
    },
    {
      id: "grammar-S7",
      order: 19,
      track: 4,
      title: "ด่านที่ 19: เชื่อมประโยค 2 ท่อน (and, or, but & before/after/when)",
      subtitle: "ต่อประโยคสั้นๆ ให้ลื่นไหลเป็นธรรมชาติด้วยคำเชื่อมและลำดับเวลา",
      color: "#059669",
      teach: {
        title: "ต่อประโยคให้ยาวขึ้นแบบไม่สะดุดด้วย 6 คำเชื่อมยอดฮิต",
        formulaBlocks: [
          { role: "s", label: "ประโยคที่ 1", example: "I like coffee" },
          { role: "q", label: "คำเชื่อม", example: "and / or / but" },
          { role: "o", label: "ประโยคที่ 2", example: "I don't like tea" }
        ],
        rule: "• <strong>กลุ่ม 1 (เชื่อมกลางประโยค):</strong><br>- <code>and</code> = และ (เพิ่มข้อมูล/คล้อยตาม)<br>- <code>or</code> = หรือ (ให้เลือก 2 ทาง / ในประโยคปฏิเสธ)<br>- <code>but</code> = แต่ (ขัดแย้งกัน)<br>• <strong>กลุ่ม 2 (เชื่อมลำดับเวลา — วางต้นประโยคหรือกลางประโยคก็ได้!):</strong><br>- <code>before</code> = ก่อนที่ → <code>Wash your hands before you eat.</code><br>- <code>after</code> = หลังจาก → <code>After work, I go to the gym.</code><br>- <code>when</code> = เมื่อ / ตอนที่ → <code>Call me when you arrive.</code>",
        thVsEn: [
          {
            thaiLiteral: "ฉันไม่ชอบกาแฟและชา (ใช้ and ในปฏิเสธ)",
            wrongEn: "I don't like coffee and tea.",
            rightEn: "I don't like coffee or tea.",
            why: "ในประโยคปฏิเสธที่แปลว่า 'ไม่เอาทั้งคู่' นิยมใช้ 'or' แทน 'and'"
          },
          {
            thaiLiteral: "ร้านนี้เล็กแต่สะอาด (ลืมประธานท่อน 2)",
            wrongEn: "The shop is small, but clean.",
            rightEn: "The shop is small, but it is clean.",
            why: "ถ้าเป็นประโยคเต็มๆ สองท่อน การใส่ประธานท่อนสอง (it is) จะชัดเจนและเป็นทางการขึ้น"
          }
        ],
        traps: [
          "ใช้ 'but' เฉพาะตอนที่ความหมาย 2 ด้านขัดแย้งกัน (เช่น เหนื่อย แต่ มีความสุข)",
          "ถ้าวาง before / after / when ไว้ต้นประโยค ควรใส่ลูกน้ำ (,) คั่นกลางระหว่างสองท่อน",
          "อย่าใช้ will หลัง when / before / after เมื่อพูดถึงอนาคต → 'Call me when you arrive.' (ไม่ใช่ will arrive)"
        ],
        table: [
          ["คำเชื่อม", "ความหมาย", "ตัวอย่าง"],
          ["and", "และ", "rice and chicken"],
          ["or", "หรือ", "tea or coffee?"],
          ["but", "แต่", "small but comfortable"],
          ["before", "ก่อน", "Brush your teeth before you sleep."],
          ["after", "หลัง", "We ate after the movie."],
          ["when", "เมื่อ", "Text me when you get home."]
        ],
        vocabList: [
          { word: "And", phonetic: "แอนด์", meaning: "และ" },
          { word: "Or", phonetic: "ออร์", meaning: "หรือ" },
          { word: "But", phonetic: "บัท", meaning: "แต่" },
          { word: "Before", phonetic: "บี-ฟอร์", meaning: "ก่อน" },
          { word: "After", phonetic: "อาฟ-เทอร์", meaning: "หลัง" },
          { word: "When", phonetic: "เว็น", meaning: "เมื่อ / ตอนที่" },
          { word: "Arrive", phonetic: "อะ-ไรฟ์", meaning: "มาถึง" },
          { word: "Expensive", phonetic: "เอ็กซ์-เพน-ซิฟ", meaning: "แพง" }
        ],
        examples: [
          { en: "It is expensive, but it is very good.", th: "มันแพง แต่มันดีมาก", sit: "เชื่อมความหมายขัดแย้งด้วย but" },
          { en: "Before I sleep, I read a book.", th: "ก่อนนอน ฉันอ่านหนังสือ", sit: "วาง Before ไว้ต้นประโยค" },
          { en: "Please call me when you arrive.", th: "กรุณาโทรหาฉันเมื่อคุณมาถึงนะ", sit: "เชื่อมเวลาด้วย when" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "เสนอตัวเลือก 2 อย่างให้ลูกค้า",
          q: "Would you like hot tea ____ iced coffee?",
          qTh: "ต้องการคำว่า 'หรือ'",
          options: ["and", "or", "but", "when"],
          answer: 1,
          explain: "ใช้ 'or' เพื่อเสนอทางเลือก"
        },
        {
          type: "grammar-mc",
          sit: "เชื่อมข้อความ 2 ด้านที่ขัดแย้งกัน",
          q: "The bag is nice, ____ it is too expensive.",
          qTh: "กระเป๋าสวย 'แต่' แพงเกินไป",
          options: ["and", "or", "but", "after"],
          answer: 2,
          explain: "ความหมายขัดแย้งกัน (สวย vs แพง) ต้องใช้ 'but'"
        },
        {
          type: "grammar-mc",
          sit: "เชื่อมประโยคบอกลำดับเวลา",
          q: "Please wash your hands ____ you eat.",
          qTh: "ล้างมือก่อนกินข้าว",
          options: ["before", "after", "but", "or"],
          answer: 0,
          explain: "ล้างมือ 'ก่อน' กินข้าว ใช้ 'before'"
        },
        {
          type: "grammar-mc",
          sit: "บอกว่าหลังเลิกงานจะไปออกกำลังกาย",
          q: "____ work, I usually go to the gym.",
          qTh: "หลังจากเลิกงาน ฉันมักไปฟิตเนส",
          options: ["Before", "After", "But", "Or"],
          answer: 1,
          explain: "หลังจากทำงานเสร็จ ใช้ 'After'"
        },
        {
          type: "grammar-mc",
          sit: "ระวังอย่าใช้ will หลัง when",
          q: "Text me when you ____ home.",
          qTh: "ส่งข้อความหาฉันเมื่อคุณถึงบ้าน",
          options: ["will get", "get", "getting", "to get"],
          answer: 1,
          explain: "หลังคำเชื่อมเวลา when ในความหมายอนาคต ใช้รูปปัจจุบัน 'get' เท่านั้น"
        },
        {
          type: "grammar-mc",
          sit: "เชื่อมสิ่งที่ไม่ชอบทั้งคู่ในประโยคปฏิเสธ",
          q: "I don't drink coffee ____ alcohol.",
          qTh: "ไม่ดื่มทั้งกาแฟและแอลกอฮอล์",
          options: ["and", "or", "but", "after"],
          answer: 1,
          explain: "ในประโยคปฏิเสธ ใช้ 'or' เพื่อสื่อว่าไม่เอาทั้งสองอย่าง"
        },
        {
          type: "sentence",
          sentence: {
            words: ["Do", "you", "want", "tea", "or", "coffee"],
            distractors: ["and", "but"],
            th: "คุณต้องการชาหรือกาแฟ?",
            pattern: "Do you want + A + or + B?",
            explain: "ใช้ or เมื่อถามให้เลือก"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "am", "tired", "but", "I", "am", "happy"],
            distractors: ["and", "or"],
            th: "ฉันเหนื่อยแต่ฉันมีความสุข",
            pattern: "ประโยคที่ 1 + but + ประโยคที่ 2",
            explain: "เชื่อมความรู้สึกขัดแย้งด้วย but"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Call", "me", "when", "you", "arrive", "home"],
            distractors: ["will", "to"],
            th: "โทรหาฉันเมื่อคุณถึงบ้าน",
            pattern: "Call me + when + you arrive home",
            explain: "ไม่ใส่ will หลัง when และไม่ใส่ to หน้า home"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Before", "I", "sleep", "I", "read", "a", "book"],
            distractors: ["After", "reads"],
            th: "ก่อนฉันนอน ฉันอ่านหนังสือหนึ่งเล่ม",
            pattern: "Before + S + V, S + V + O",
            explain: "วาง Before ไว้ต้นประโยคเพื่อบอกเหตุการณ์ที่เกิดทีหลัง"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "had", "dinner", "after", "the", "movie", "ended"],
            distractors: ["before", "end"],
            th: "พวกเรากินข้าวเย็นหลังจากหนังจบ",
            pattern: "We had dinner + after + the movie ended",
            explain: "ใช้ after บอกสิ่งที่เกิดหลังจากหนังจบ และ both verbs เป็นอดีต"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["The", "room", "is", "small", "but", "it", "is", "clean"],
            distractors: ["and", "are"],
            th: "ห้องนี้เล็ก แต่มันสะอาด",
            pattern: "The room is small + but + it is clean",
            explain: "เชื่อม 2 ประโยคที่ขัดแย้งกันด้วย but"
          }
        }
      ]
    },
    {
      id: "grammar-S8",
      order: 20,
      track: 4,
      title: "ด่านที่ 20: เหตุ-ผล-เงื่อนไข (because/so/if) & ขยายด้วย who/which/that",
      subtitle: "ห้ามใช้ because คู่ so แบบไทย! และวิธีแต่งประโยคขยายคน/สิ่งของให้ดูโปรมากขึ้น",
      color: "#7C3AED",
      teach: {
        title: "เชื่อมเหตุผล เงื่อนไข และขยายคำนามยาวๆ แบบมืออาชีพ",
        formulaBlocks: [
          { role: "s", label: "คำนามหลัก", example: "The man" },
          { role: "q", label: "who / which / that", example: "who" },
          { role: "v", label: "ส่วนขยาย", example: "works here" },
          { role: "o", label: "กริยาหลัก", example: "is very kind" }
        ],
        rule: "• <strong>1) <code>because</code> (เพราะว่า) vs <code>so</code> (ดังนั้น):</strong><br>- <strong>กฎเหล็ก: ห้ามใช้ <code>because ... so ...</code> ในประโยคเดียว!</strong> เลือกใช้อย่างใดอย่างหนึ่ง<br>- <code>I stayed home because it rained.</code> (อยู่บ้านเพราะฝนตก)<br>- <code>It rained, so I stayed home.</code> (ฝนตก ดังนั้นฉันจึงอยู่บ้าน)<br>• <strong>2) เงื่อนไข <code>If</code>:</strong> <code>If + ปัจจุบัน (V1), S + will + V1</code> → <code>If it rains, I will stay home.</code><br>• <strong>3) ขยายคำนามด้วย <code>who / which / that</code>:</strong><br>- <code>who</code> = สำหรับ <strong>คน</strong> (<code>The man who works here is kind.</code>)<br>- <code>which / that</code> = สำหรับ <strong>สิ่งของ/สัตว์</strong> (<code>This is the book that I bought.</code>)",
        thVsEn: [
          {
            thaiLiteral: "เพราะว่าฝนตก ดังนั้นฉันจึงอยู่บ้าน",
            wrongEn: "Because it rained, so I stayed home.",
            rightEn: "Because it rained, I stayed home.",
            why: "ภาษาอังกฤษห้ามใส่ because และ so ซ้อนกันในประโยคเดียว ต้องตัดออกหนึ่งคำ!"
          },
          {
            thaiLiteral: "ผู้ชายซึ่งทำงานที่นี่ (ใช้ which กับคน)",
            wrongEn: "The man which works here is kind.",
            rightEn: "The man who works here is kind.",
            why: "ขยาย 'คน' ต้องใช้ 'who' (หรือ that) ห้ามใช้ 'which'"
          }
        ],
        traps: [
          "ห้ามพูด 'Because ... so ...' คู่กันเด็ดขาด! เลือกใช้ตัวเดียว",
          "หลัง 'If' ในเงื่อนไขอนาคต ใช้ V1 (ไม่ใช่ will) → 'If you study, you will pass.'",
          "who ใช้ขยายคน ส่วน which ใช้ขยายสิ่งของ/สัตว์ (that ใช้ได้ทั้งคู่)"
        ],
        table: [
          ["คำเชื่อม", "หน้าที่", "ตัวอย่าง"],
          ["because", "ตามด้วยสาเหตุ", "I am late because of traffic."],
          ["so", "ตามด้วยผลลัพธ์", "I was tired, so I slept early."],
          ["if", "เงื่อนไข (ถ้า...จะ...)", "If you hurry, you will be on time."],
          ["who", "ขยายคน", "The teacher who helps me is nice."],
          ["which / that", "ขยายสิ่งของ", "The cafe that we visited was great."]
        ],
        vocabList: [
          { word: "Because", phonetic: "บี-คอส", meaning: "เพราะว่า" },
          { word: "So", phonetic: "โซ", meaning: "ดังนั้น" },
          { word: "If", phonetic: "อิฟ", meaning: "ถ้า" },
          { word: "Who", phonetic: "ฮู", meaning: "ผู้ซึ่ง (ขยายคน)" },
          { word: "Which", phonetic: "วิช", meaning: "อันซึ่ง (ขยายสิ่งของ)" },
          { word: "Pass", phonetic: "พาส", meaning: "สอบผ่าน" },
          { word: "Traffic", phonetic: "แทรฟ-ฟิค", meaning: "การจราจร/รถติด" },
          { word: "Stay", phonetic: "สเตย์", meaning: "พัก/อยู่" }
        ],
        examples: [
          { en: "I stayed home because I was sick.", th: "ฉันอยู่บ้านเพราะฉันไม่สบาย", sit: "บอกสาเหตุด้วย because" },
          { en: "If you practice daily, you will improve.", th: "ถ้าคุณฝึกทุกวัน คุณจะเก่งขึ้น", sit: "If + V1, will + V1" },
          { en: "This is the book that I bought.", th: "นี่คือหนังสือเล่มที่ฉันซื้อ", sit: "ขยายคำนาม book ด้วย that" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "แก้กับดัก 'because ... so ...'",
          q: "ข้อใดพูดว่า 'เพราะฉันเหนื่อย ฉันเลยเข้านอนเร็ว' ได้ถูกต้อง?",
          qTh: "ห้ามใช้ because กับ so ซ้อนกัน",
          options: ["Because I was tired, so I slept early.", "I was tired, so I slept early.", "So I was tired, because I slept early.", "Because tired, so I sleep."],
          answer: 1,
          explain: "ใช้แค่ 'so' (หรือ 'because' ตัวเดียว) ห้ามใช้สองคำซ้อนกัน"
        },
        {
          type: "grammar-mc",
          sit: "เติมคำเชื่อมสาเหตุ",
          q: "I am late ____ the traffic was bad.",
          qTh: "ส่วนหลังคือสาเหตุที่มาสาย",
          options: ["so", "because", "if", "who"],
          answer: 1,
          explain: "ตามด้วยสาเหตุ (รถติด) ใช้ 'because'"
        },
        {
          type: "grammar-mc",
          sit: "แต่งประโยคเงื่อนไข If",
          q: "If it rains tomorrow, we ____ stay home.",
          qTh: "If + V1, ประธาน + will + V1",
          options: ["will", "are", "did", "was"],
          answer: 0,
          explain: "ประโยคผลลัพธ์ของเงื่อนไขอนาคตใช้ 'will' → we will stay home."
        },
        {
          type: "grammar-mc",
          sit: "เลือกคำขยายสำหรับ 'คน'",
          q: "The woman ____ works at that cafe is very kind.",
          qTh: "woman เป็นคน",
          options: ["which", "who", "so", "because"],
          answer: 1,
          explain: "ขยายคำนามที่เป็น 'คน' ต้องใช้ 'who'"
        },
        {
          type: "grammar-mc",
          sit: "เลือกคำขยายสำหรับ 'สิ่งของ'",
          q: "I lost the phone ____ I bought last week.",
          qTh: "phone เป็นสิ่งของ",
          options: ["who", "which", "so", "if"],
          answer: 1,
          explain: "ขยาย 'สิ่งของ' ใช้ 'which' หรือ 'that' (ห้ามใช้ who)"
        },
        {
          type: "grammar-mc",
          sit: "ระวังอย่าใส่ will หลัง If",
          q: "If you ____ hard, you will pass the test.",
          qTh: "ท่อนหลัง If ต้องเป็นรูป V1",
          options: ["will study", "study", "studied", "studying"],
          answer: 1,
          explain: "หลัง If ในเงื่อนไขอนาคต ใช้ V1 คือ 'study' (ไม่ใส่ will)"
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "was", "hungry", "so", "I", "ordered", "pizza"],
            distractors: ["because", "am"],
            th: "ฉันหิว ดังนั้นฉันจึงสั่งพิซซ่า",
            pattern: "สาเหตุ + so + ผลลัพธ์",
            explain: "ใช้ so ตัวเดียวเชื่อมสาเหตุไปยังผลลัพธ์"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "stayed", "home", "because", "it", "rained"],
            distractors: ["so", "stay"],
            th: "เธออยู่บ้านเพราะฝนตก",
            pattern: "ผลลัพธ์ + because + สาเหตุ",
            explain: "วาง because นำหน้าสาเหตุ it rained โดยไม่ใส่ so"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["If", "you", "study", "you", "will", "pass"],
            distractors: ["because", "passed"],
            th: "ถ้าคุณตั้งใจเรียน คุณจะสอบผ่าน",
            pattern: "If + S + V1, S + will + V1",
            explain: "หลัง If ใช้ study (V1) และผลลัพธ์ใช้ will pass"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["This", "is", "the", "book", "that", "I", "bought"],
            distractors: ["who", "buy"],
            th: "นี่คือหนังสือเล่มที่ฉันซื้อ",
            pattern: "This is the book + that I bought",
            explain: "ใช้ that ขยายคำนามสิ่งของ book"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["The", "man", "who", "works", "here", "is", "kind"],
            distractors: ["which", "work"],
            th: "ผู้ชายที่ทำงานที่นี่ใจดี",
            pattern: "The man (who works here) + is kind",
            explain: "ใช้ who ขยายคน แล้วตามด้วยกริยาหลัก is kind"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "like", "the", "cafe", "which", "is", "near", "my", "house"],
            distractors: ["who", "are"],
            th: "ฉันชอบคาเฟ่ที่อยู่ใกล้บ้านฉัน",
            pattern: "I like the cafe + which is near my house",
            explain: "ใช้ which ขยายสถานที่ cafe และใช้ is ให้ตรงเอกพจน์"
          }
        }
      ]
    },
    {
      id: "grammar-S12",
      order: 21,
      track: 4,
      title: "ด่านที่ 21: ตัวเลข ราคา เวลา และการเปรียบเทียบ (bigger / the biggest)",
      subtitle: "หลักนับ 10–1,000,000 บอกราคา/เวลา และสูตรเปรียบเทียบขั้นกว่า-ขั้นสุด",
      color: "#B45309",
      teach: {
        title: "นับเลขหลักล้าน + แต่งประโยคเปรียบเทียบซื้อของได้ครบจบ!",
        formulaBlocks: [
          { role: "s", label: "สิ่ง A", example: "This phone" },
          { role: "v", label: "is", example: "is" },
          { role: "adj", label: "ขั้นกว่า (-er / more)", example: "cheaper / more useful" },
          { role: "prep", label: "than + สิ่ง B", example: "than that one" }
        ],
        rule: "• <strong>1) นับเลขทีละ 3 หลัก (ไม่มีคำว่า หมื่น / แสน!):</strong><br>- <code>100</code> = one hundred · <code>1,000</code> = one thousand<br>- <code>10,000</code> = <strong>ten thousand</strong> · <code>100,000</code> = <strong>one hundred thousand</strong> · <code>1,000,000</code> = one million<br>• <strong>2) เปรียบเทียบขั้นกว่า (<code>...กว่า</code>):</strong><br>- คำสั้นเติม <code>-er + than</code> (<code>bigger than, cheaper than, faster than</code>)<br>- คำยาวใส่ <code>more + Adj + than</code> (<code>more expensive than</code>)<br>• <strong>3) เปรียบเทียบขั้นสุด (<code>...ที่สุด</code>):</strong><br>- คำสั้น: <code>the + Adj-est</code> (<code>the biggest, the cheapest</code>)<br>- คำยาว: <code>the most + Adj</code> (<code>the most popular</code>)<br>• ข้อยกเว้น: <code>good → better → the best</code>",
        thVsEn: [
          {
            thaiLiteral: "โทรศัพท์นี้แพงกว่าอันนั้น (ใส่ more ซ้อน -er)",
            wrongEn: "This phone is more cheaper than that one.",
            rightEn: "This phone is cheaper than that one.",
            why: "เลือกอย่างใดอย่างหนึ่ง! คำสั้นเติม -er แล้วห้ามใส่ more ซ้อน"
          },
          {
            thaiLiteral: "หนึ่งหมื่นบาท",
            wrongEn: "one muen baht",
            rightEn: "ten thousand baht",
            why: "ภาษาอังกฤษไม่มีคำว่า 'หมื่น' ต้องคิดเป็น 10 พัน (ten thousand)"
          }
        ],
        traps: [
          "ห้ามใช้ 'more bigger' หรือ 'most fastest' ซ้อนกัน",
          "อย่าลืมคำว่า 'the' หน้าขั้นสุดเสมอ เช่น 'the best', 'the biggest'",
          "อย่าลืมตัว 'than' เมื่อเทียบ 2 สิ่ง เช่น 'bigger than my house'"
        ],
        table: [
          ["ตัวเลข / ขั้น", "ภาษาอังกฤษ", "ตัวอย่างประโยค"],
          ["10,000", "ten thousand", "This bike is ten thousand baht."],
          ["100,000", "one hundred thousand", "The city has one hundred thousand people."],
          ["ขั้นกว่า", "-er than / more ... than", "This cafe is cheaper than that one."],
          ["ขั้นสุด", "the -est / the most ...", "This is the best coffee shop."]
        ],
        vocabList: [
          { word: "Thousand", phonetic: "เธา-แซนด์", meaning: "พัน (1,000)" },
          { word: "Million", phonetic: "มิล-เลี่ยน", meaning: "ล้าน (1,000,000)" },
          { word: "Cheaper", phonetic: "ชีพ-เพอร์", meaning: "ถูกกว่า" },
          { word: "Better", phonetic: "เบท-เทอร์", meaning: "ดีกว่า (good)" },
          { word: "Best", phonetic: "เบสต์", meaning: "ดีที่สุด (the best)" },
          { word: "Faster", phonetic: "ฟาส-เทอร์", meaning: "เร็วกว่า" },
          { word: "Than", phonetic: "แดน", meaning: "กว่า (ใช้เทียบ 2 สิ่ง)" },
          { word: "Baht", phonetic: "บาท", meaning: "บาท (สกุลเงินไทย)" }
        ],
        examples: [
          { en: "This watch is ten thousand baht.", th: "นาฬิกาเรือนนี้ราคาหนึ่งหมื่นบาท", sit: "10,000 = ten thousand" },
          { en: "The train is faster than the bus.", th: "รถไฟเร็วกว่ารถบัส", sit: "คำสั้น + -er than" },
          { en: "This is the best restaurant in town.", th: "นี่คือร้านอาหารที่ดีที่สุดในเมือง", sit: "the best (ขั้นสุดของ good)" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "บอกราคา 10,000 บาท เป็นภาษาอังกฤษ",
          q: "ตัวเลข 10,000 ภาษาอังกฤษอ่านว่าอย่างไร?",
          qTh: "คิดเป็นกี่ 'พัน' (thousand)",
          options: ["one thousand", "ten thousand", "one hundred thousand", "one million"],
          answer: 1,
          explain: "10,000 = 10 × 1,000 = ten thousand"
        },
        {
          type: "grammar-mc",
          sit: "บอกจำนวน 100,000",
          q: "100,000 (หนึ่งแสน) อ่านเป็นภาษาอังกฤษว่าอะไร?",
          qTh: "คิดเป็นกี่ร้อยพัน",
          options: ["ten thousand", "one hundred thousand", "ten million", "one hundred"],
          answer: 1,
          explain: "100,000 = 100 × 1,000 = one hundred thousand"
        },
        {
          type: "grammar-mc",
          sit: "เปรียบเทียบราคาของ 2 ชิ้น",
          q: "This coffee is ____ than that one.",
          qTh: "cheap เป็นคำสั้น (1 พยางค์)",
          options: ["more cheap", "cheaper", "more cheaper", "cheapest"],
          answer: 1,
          explain: "คำสั้นเติม -er ได้เลย → cheaper than (ห้ามใส่ more ซ้อน)"
        },
        {
          type: "grammar-mc",
          sit: "เปรียบเทียบด้วยคำคุณศัพท์ยาว (expensive)",
          q: "The red bag is ____ than the blue bag.",
          qTh: "expensive มี 3 พยางค์",
          options: ["expensiver", "more expensive", "most expensive", "more expensiver"],
          answer: 1,
          explain: "คำยาวใช้ 'more + Adj + than' → more expensive than"
        },
        {
          type: "grammar-mc",
          sit: "ข้อยกเว้นของคำว่า good",
          q: "This shop is ____ shop in Bangkok!",
          qTh: "ร้านที่ดีที่สุดในกรุงเทพฯ",
          options: ["the goodest", "the better", "the best", "most good"],
          answer: 2,
          explain: "good → better (ดีกว่า) → the best (ดีที่สุด)"
        },
        {
          type: "grammar-mc",
          sit: "แก้กับดักใช้ more ซ้อน -er",
          q: "ข้อใดพูดว่า 'ห้องนี้ใหญ่กว่าห้องนั้น' ถูกต้อง?",
          qTh: "big เป็นคำสั้น เบิ้ล g เป็น bigger",
          options: ["This room is more bigger than that room.", "This room is bigger than that room.", "This room is big than that room.", "This room is the bigger than that room."],
          answer: 1,
          explain: "ใช้ 'bigger than' คำเดียว ห้ามใส่ more ซ้อน"
        },
        {
          type: "sentence",
          sentence: {
            words: ["This", "shop", "is", "the", "best"],
            distractors: ["better", "goodest"],
            th: "ร้านนี้ดีที่สุด",
            pattern: "This shop is + the best",
            explain: "ขั้นสุดของ good ต้องมี the นำหน้า → the best"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["The", "train", "is", "faster", "than", "the", "bus"],
            distractors: ["more", "fastest"],
            th: "รถไฟเร็วกว่ารถบัส",
            pattern: "A + is + faster than + B",
            explain: "คำสั้นเติม -er แล้วตามด้วย than"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["It", "costs", "ten", "thousand", "baht"],
            distractors: ["hundred", "million"],
            th: "มันราคาหนึ่งหมื่นบาท",
            pattern: "It costs + ten thousand baht",
            explain: "10,000 อ่านว่า ten thousand"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["This", "blue", "shirt", "is", "cheaper", "than", "that", "one"],
            distractors: ["more", "cheap"],
            th: "เสื้อสีฟ้าตัวนี้ถูกกว่าตัวนั้น",
            pattern: "This blue shirt + is cheaper than + that one",
            explain: "วางสี blue หน้า shirt และใช้ cheaper than"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Gold", "is", "more", "expensive", "than", "silver"],
            distractors: ["expensiver", "most"],
            th: "ทองคำแพงกว่าเงิน",
            pattern: "Gold is + more expensive than + silver",
            explain: "expensive เป็นคำยาว จึงใช้ more expensive than"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["My", "new", "room", "is", "bigger", "than", "my", "old", "room"],
            distractors: ["more", "biggest"],
            th: "ห้องใหม่ของฉันใหญ่กว่าห้องเก่าของฉัน",
            pattern: "My new room + is bigger than + my old room",
            explain: "เทียบ 2 ห้องด้วย bigger than โดยไม่ใส่ more ซ้อน"
          }
        }
      ]
    }
  ]);
})();
