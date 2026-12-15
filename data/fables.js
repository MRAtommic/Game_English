(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  // Illustrated Storybooks / Fables (ด่านนิทานภาพพร้อมเสียงเล่าเรื่อง + ไฮไลต์คำศัพท์)
  // Color categories for highlighted vocabulary:
  //   verb -> teal highlight | adj -> amber highlight | noun -> indigo highlight
  DATA.FABLES = [
    // =========================================================================
    // FABLE 1 (EN): The Tortoise and the Hare
    // =========================================================================
    {
      id: "fable-tortoise-hare",
      lang: "en",
      level: "A1–A2 • มือใหม่",
      duration: "3 นาที",
      accent: "#0F766E",
      cover: "assets/fables/hare-1.jpg?v=105",
      titleEn: "The Tortoise and the Hare",
      titleTh: "กระต่ายกับเต่า",
      subtitle: "นิทานคลาสสิกฝึกศัพท์กริยาและคำบรรยายนิสัย — ช้าแต่มั่นคงย่อมชนะความประมาท",
      moralEn: "Slow and steady wins the race.",
      moralTh: "ความพยายามอย่างสม่ำเสมอ ย่อมนำมาซึ่งชัยชนะ",
      pages: [
        {
          pageNum: 1,
          heading: "หน้า 1 • จุดเริ่มต้นของการแข่งขัน",
          image: "assets/fables/hare-1.jpg?v=105",
          imageAlt: "กระต่ายอวดดีและเต่าที่จุดเริ่มต้นการวิ่งแข่งกลางป่า",
          lines: [
            {
              text: "One bright morning, a [[proud]] hare [[laughed]] at a slow tortoise in the forest.",
              th: "เช้าอันสดใสวันหนึ่ง กระต่ายที่หยิ่งผยองตัวหนึ่งหัวเราะเยาะเต่าที่เดินช้ากลางป่า"
            },
            {
              text: "He [[boasted]] that nobody could ever run faster than him.",
              th: "เขาโอ้อวดว่าไม่มีใครสามารถวิ่งเร็วไปกว่าเขาได้แน่นอน"
            },
            {
              text: "The calm tortoise smiled and [[challenged]] the hare to a friendly [[race]].",
              th: "เต่าผู้ใจเย็นยิ้มแล้วท้ากระต่ายให้มาวิ่งแข่งกันแบบมิตรภาพ"
            }
          ],
          vocab: [
            { word: "proud", pos: "adj", phoneticTh: "พราวด์", meaningTh: "หยิ่งผยอง / ภูมิใจเกินไป", tip: "ในนิทานมักใช้หมายถึง อวดดี หรือหลงตัวเอง" },
            { word: "laughed", pos: "verb", phoneticTh: "ลาฟท์", meaningTh: "หัวเราะ (ช่อง 2 ของ laugh)", tip: "laugh at someone = หัวเราะเยาะใครสักคน" },
            { word: "boasted", pos: "verb", phoneticTh: "โบส-ทิด", meaningTh: "โอ้อวด / คุยโว", tip: "ออกเสียงท้าย -ed เป็น 'ทิด' เพราะลงท้ายด้วย t" },
            { word: "challenged", pos: "verb", phoneticTh: "แชล-เลินจด์", meaningTh: "ท้าทาย / ท้าแข่ง", tip: "challenge someone to a race = ท้าใครสักคนวิ่งแข่ง" },
            { word: "race", pos: "noun", phoneticTh: "เรซ", meaningTh: "การแข่งขันความเร็ว", tip: "ใช้ได้ทั้งการวิ่งแข่งและการแข่งรถ" }
          ]
        },
        {
          pageNum: 2,
          heading: "หน้า 2 • ความประมาทของกระต่าย",
          image: "assets/fables/hare-2.jpg?v=105",
          imageAlt: "กระต่ายนอนหลับใต้ต้นไม้ใหญ่ขณะที่เต่าเดินผ่านไปอย่างมุ่งมั่น",
          lines: [
            {
              text: "The hare ran far [[ahead]] and soon could not even see the tortoise behind him.",
              th: "กระต่ายวิ่งนำหน้าไปไกลมาก จนไม่นานก็มองไม่เห็นเต่าที่อยู่ข้างหลังเลย"
            },
            {
              text: "Feeling too [[confident]], he lay down under a shady tree to take a [[nap]].",
              th: "ด้วยความมั่นใจเกินไป เขานอนลงใต้ต้นไม้ร่มรื่นเพื่อแอบงีบหลับสักครู่"
            },
            {
              text: "Meanwhile, the [[steady]] tortoise never stopped and walked quietly past him.",
              th: "ในขณะเดียวกัน เต่าผู้แน่วแน่ไม่เคยหยุดพักและค่อยๆ เดินผ่านเขาไปอย่างเงียบๆ"
            }
          ],
          vocab: [
            { word: "ahead", pos: "adj", phoneticTh: "อะ-เฮด", meaningTh: "ข้างหน้า / นำหน้า", tip: "far ahead = นำหน้าไปไกลมาก" },
            { word: "confident", pos: "adj", phoneticTh: "คอน-ฟิ-เดินท์", meaningTh: "มั่นใจในตัวเอง", tip: "too confident = มั่นใจเกินไปจนประมาท" },
            { word: "nap", pos: "noun", phoneticTh: "แนพ", meaningTh: "การงีบหลับช่วงสั้นๆ", tip: "take a nap = งีบหลับพักสายตา" },
            { word: "steady", pos: "adj", phoneticTh: "สเต็ด-ดี", meaningTh: "สม่ำเสมอ / มั่นคงไม่หวั่นไหว", tip: "คีย์เวิร์ดหลักของสำนวน Slow and steady!" }
          ]
        },
        {
          pageNum: 3,
          heading: "หน้า 3 • เส้นชัยของผู้ไม่ยอมแพ้",
          image: "assets/fables/hare-3.jpg?v=105",
          imageAlt: "เต่าเข้าเส้นชัยท่ามกลางเสียงเชียร์ ส่วนกระต่ายวิ่งตามมาไม่ทัน",
          lines: [
            {
              text: "Hours later, the hare suddenly [[woke up]] and saw the sun going down.",
              th: "หลายชั่วโมงต่อมา กระต่ายสะดุ้งตื่นขึ้นมาแล้วเห็นพระอาทิตย์กำลังจะตกดิน"
            },
            {
              text: "He [[sprinted]] as fast as he could, but the tortoise was already crossing the [[finish line]].",
              th: "เขาออกตัววิ่งสุดฝีเท้า แต่เต่ากำลังก้าวข้ามเส้นชัยไปเรียบร้อยแล้ว"
            },
            {
              text: "All the forest friends [[cheered]] loudly because slow and steady had won the race.",
              th: "เพื่อนๆ สัตว์ป่าทุกคนส่งเสียงเชียร์ดังลั่น เพราะความช้าแต่มั่นคงเอาชนะการแข่งนี้ได้"
            }
          ],
          vocab: [
            { word: "woke up", pos: "verb", phoneticTh: "โวค-อัพ", meaningTh: "ตื่นนอน (ช่อง 2 ของ wake up)", tip: "กริยาวลีใช้บ่อยที่สุดในชีวิตประจำวัน" },
            { word: "sprinted", pos: "verb", phoneticTh: "สปริน-ทิด", meaningTh: "วิ่งพุ่งเต็มกำลัง / สปีดสุดแรง", tip: "เร็วกว่า run ธรรมดา คือวิ่งเต็มฝีเท้า" },
            { word: "finish line", pos: "noun", phoneticTh: "ฟิน-นิช ไลน์", meaningTh: "เส้นชัย", tip: "cross the finish line = เข้าเส้นชัย" },
            { word: "cheered", pos: "verb", phoneticTh: "เชียร์ด", meaningTh: "ส่งเสียงเชียร์ / โห่ร้องยินดี", tip: "cheer loudly = ส่งเสียงเชียร์อย่างดัง" }
          ]
        }
      ],
      quiz: [
        {
          prompt: "Why did the hare lose the race?",
          options: [
            "He hurt his foot on a rock.",
            "He felt too confident and took a nap.",
            "He forgot where the finish line was.",
            "He stopped to eat grapes."
          ],
          answer: 1,
          explainTh: "กระต่ายแพ้เพราะประมาท (too confident) และแอบไปงีบหลับใต้ต้นไม้ (took a nap) ครับ!"
        },
        {
          prompt: "คำศัพท์ไฮไลต์ 'boasted' ในเรื่องแปลว่าอะไร?",
          options: ["เดินอย่างเงียบๆ", "โอ้อวด / คุยโว", "งีบหลับ", "ส่งเสียงเชียร์"],
          answer: 1,
          explainTh: "boasted = โอ้อวด / คุยโว (He boasted that nobody could run faster than him.)"
        },
        {
          prompt: "ข้อคิด 'Slow and steady wins the race.' คำว่า steady หมายถึงอะไร?",
          options: ["รีบร้อน", "มั่นคงสม่ำเสมอ", "ประมาท", "ง่วงนอน"],
          answer: 1,
          explainTh: "steady = มั่นคง สม่ำเสมอ ไม่หยุดกลางคันครับ!"
        }
      ]
    },

    // =========================================================================
    // FABLE 2 (EN): The Fox and the Grapes
    // =========================================================================
    {
      id: "fable-fox-grapes",
      lang: "en",
      level: "A2 • พื้นฐานต่อยอด",
      duration: "3 นาที",
      accent: "#7C3AED",
      cover: "assets/fables/fox-1.jpg?v=105",
      titleEn: "The Fox and the Grapes",
      titleTh: "สุนัขจิ้งจอกกับองุ่นเปรี้ยว",
      subtitle: "นิทานต้นกำเนิดสำนวน 'องุ่นเปรี้ยว' (Sour Grapes) ฝึกศัพท์บอกความรู้สึกและการพยายาม",
      moralEn: "It is easy to despise what you cannot get.",
      moralTh: "คนเรามักหาข้ออ้างดูถูกสิ่งที่ตัวเองไขว่คว้ามาไม่ได้",
      pages: [
        {
          pageNum: 1,
          heading: "หน้า 1 • พวงองุ่นสุดน่ากินในไร่",
          image: "assets/fables/fox-1.jpg?v=105",
          imageAlt: "สุนัขจิ้งจอกสีส้มมองขึ้นไปที่พวงองุ่นสีม่วงสดบนซุ้มไม้สูง",
          lines: [
            {
              text: "On a hot summer afternoon, a [[hungry]] fox wandered beside a sunny [[vineyard]].",
              th: "ในบ่ายฤดูร้อนที่อากาศอบอ้าว สุนัขจิ้งจอกผู้หิวโหยเดินเตร่ไปข้างไร่องุ่นแดดจ้า"
            },
            {
              text: "High above his head hung a bunch of [[ripe]], [[juicy]] purple grapes.",
              th: "เหนือศีรษะขึ้นไปสูงมีพวงองุ่นสีม่วงสุกปลั่งฉ่ำน้ำห้อยอยู่"
            },
            {
              text: "His mouth watered as he [[stared]] at them and thought, 'Those will refresh me!'",
              th: "เขาน้ำลายสอขณะจ้องมองพวกมันแล้วคิดว่า 'องุ่นพวกนั้นต้องช่วยให้ฉันสดชื่นแน่ๆ!'"
            }
          ],
          vocab: [
            { word: "hungry", pos: "adj", phoneticTh: "ฮัง-กรี", meaningTh: "หิวโหย", tip: "ถ้าหิวน้ำใช้ thirsty ถ้าหิวข้าวใช้ hungry" },
            { word: "vineyard", pos: "noun", phoneticTh: "วิน-เยิร์ด", meaningTh: "ไร่องุ่น", tip: "ออกเสียง 'วิน-เยิร์ด' ไม่ใช่ไวน์-ยาร์ดนะครับ!" },
            { word: "ripe", pos: "adj", phoneticTh: "ไรพ์", meaningTh: "สุกงอม (พร้อมกิน)", tip: "ใช้กับผลไม้ เช่น ripe mango = มะม่วงสุก" },
            { word: "juicy", pos: "adj", phoneticTh: "จูซ-ซี", meaningTh: "ฉ่ำน้ำ / น่ากิน", tip: "มาจากคำว่า juice (น้ำผลไม้) + y" },
            { word: "stared", pos: "verb", phoneticTh: "สแตร์ด", meaningTh: "จ้องมองเขม็ง", tip: "stare at = จ้องมองไม่วางตา" }
          ]
        },
        {
          pageNum: 2,
          heading: "หน้า 2 • กระโดดสุดแรงแต่ไม่ถึง",
          image: "assets/fables/fox-2.jpg?v=105",
          imageAlt: "สุนัขจิ้งจอกกระโดดสุดตัวเพื่อคว้าพวงองุ่นบนซุ้มไม้แต่เอื้อมไม่ถึง",
          lines: [
            {
              text: "The fox stepped back, ran forward, and [[leaped]] high into the air.",
              th: "สุนัขจิ้งจอกถอยหลัง วิ่งพุ่งไปข้างหน้า แล้วกระโดดลอยตัวขึ้นสูงกลางอากาศ"
            },
            {
              text: "He [[stretched]] his paws, yet the grapes were still out of [[reach]].",
              th: "เขายืดอุ้งเท้าจนสุดแขน แต่พวงองุ่นก็ยังอยู่สูงเกินเอื้อม"
            },
            {
              text: "He tried again and again until he became completely [[exhausted]].",
              th: "เขาพยายามกระโดดซ้ำแล้วซ้ำเล่าจนกระทั่งหมดแรงเหนื่อยล้าไปทั้งตัว"
            }
          ],
          vocab: [
            { word: "leaped", pos: "verb", phoneticTh: "ลีพท์", meaningTh: "กระโดดพุ่งขึ้นสูง", tip: "ภาพชัดกว่า jump เพราะหมายถึงกระโจนอย่างแรง" },
            { word: "stretched", pos: "verb", phoneticTh: "สเตร็ตชท์", meaningTh: "ยืดเหยียด / เอื้อมจนสุด", tip: "ใช้ตอนยืดเส้นยืดสายออกกำลังกายได้ด้วย" },
            { word: "reach", pos: "noun", phoneticTh: "รีช", meaningTh: "ระยะเอื้อมถึง", tip: "out of reach = เกินเอื้อม / เอื้อมไม่ถึง" },
            { word: "exhausted", pos: "adj", phoneticTh: "อิก-ซอส-ทิด", meaningTh: "เหนื่อยล้าหมดแรงสุดๆ", tip: "แรงกว่า tired มาก ใช้ตอนหมดสภาพจริงๆ!" }
          ]
        },
        {
          pageNum: 3,
          heading: "หน้า 3 • ข้ออ้าง 'องุ่นเปรี้ยว'",
          image: "assets/fables/fox-3.jpg?v=105",
          imageAlt: "สุนัขจิ้งจอกเชิดหน้าเดินจากไปอย่างหงุดหงิดโดยไม่เหลียวหลังมองพวงองุ่น",
          lines: [
            {
              text: "Finally, the fox [[gave up]] and walked away with his nose in the air.",
              th: "ในที่สุด สุนัขจิ้งจอกก็ยอมแพ้และเชิดหน้าเดินจากไป"
            },
            {
              text: "'I do not even want those grapes,' he [[muttered]] to himself.",
              th: "'ฉันไม่ได้อยากกินองุ่นพวกนั้นสักหน่อย' เขาพึมพำกับตัวเอง"
            },
            {
              text: "'I am sure they are [[sour]] anyway!' That is how people [[pretend]] not to care.",
              th: "'ฉันมั่นใจว่ามันต้องเปรี้ยวแน่ๆ!' นั่นคือวิธีที่คนเรามักแกล้งทำเป็นไม่สนใจ"
            }
          ],
          vocab: [
            { word: "gave up", pos: "verb", phoneticTh: "เกฟ-อัพ", meaningTh: "ยอมแพ้ / ล้มเลิก", tip: "ช่อง 2 ของ give up — สำนวนยอดฮิตตลอดกาล" },
            { word: "muttered", pos: "verb", phoneticTh: "มัท-เทิร์ด", meaningTh: "บ่นพึมพำเบาๆ", tip: "mutter to oneself = บ่นงึมงำกับตัวเอง" },
            { word: "sour", pos: "adj", phoneticTh: "ซาว-เออร์", meaningTh: "เปรี้ยว", tip: "sour grapes = สำนวน 'องุ่นเปรี้ยว' (ไม่ได้ก็ติว่าไม่ดี)" },
            { word: "pretend", pos: "verb", phoneticTh: "พรี-เทนด์", meaningTh: "แกล้งทำเป็น / เสแสร้ง", tip: "pretend not to care = แกล้งทำเป็นไม่แคร์" }
          ]
        }
      ],
      quiz: [
        {
          prompt: "Why did the fox say the grapes were 'sour'?",
          options: [
            "He tasted one and did not like it.",
            "He could not reach them, so he made an excuse.",
            "A farmer told him they were unripe.",
            "He preferred eating apples."
          ],
          answer: 1,
          explainTh: "เขาเอื้อมไม่ถึง (out of reach) ก็เลยหาข้ออ้างปลอบใจตัวเองว่าองุ่นมันเปรี้ยว (sour) ครับ!"
        },
        {
          prompt: "คำว่า 'exhausted' ในหน้า 2 มีความหมายตรงกับข้อใด?",
          options: ["ตื่นเต้นดีใจ", "เหนื่อยล้าจนหมดแรง", "อิ่มมาก", "โกรธจัด"],
          answer: 1,
          explainTh: "exhausted = เหนื่อยล้าหมดแรงสุดๆ (แรงกว่า tired)"
        },
        {
          prompt: "สำนวน 'out of reach' แปลว่าอะไร?",
          options: ["อยู่ใกล้แค่เอื้อม", "เกินเอื้อม / เอื้อมไม่ถึง", "ราคาถูกมาก", "หมดเวลาแล้ว"],
          answer: 1,
          explainTh: "out of reach = อยู่นอกระยะเอื้อมถึง หรือเอื้อมไม่ถึงครับ!"
        }
      ]
    },

    // =========================================================================
    // FABLE 3 (EN): The Ant and the Grasshopper
    // =========================================================================
    {
      id: "fable-ant-grasshopper",
      lang: "en",
      level: "A2–B1 • ระดับกลาง",
      duration: "3 นาที",
      accent: "#D97706",
      cover: "assets/fables/ant-1.jpg?v=105",
      titleEn: "The Ant and the Grasshopper",
      titleTh: "มดกับตั๊กแตน",
      subtitle: "นิทานสอนการวางแผนล่วงหน้า ฝึกศัพท์ฤดูกาล การทำงาน และความมีน้ำใจ",
      moralEn: "Prepare today for the needs of tomorrow.",
      moralTh: "จงเตรียมพร้อมตั้งแต่วันนี้ เพื่อรับมือกับวันข้างหน้า",
      pages: [
        {
          pageNum: 1,
          heading: "หน้า 1 • ฤดูร้อนแสนสบายกับมดผู้ขยัน",
          image: "assets/fables/ant-1.jpg?v=105",
          imageAlt: "มดแบกเมล็ดข้าวอย่างขยันขันแข็ง ขณะที่ตั๊กแตนสีไวโอลินเล่นกลางทุ่งฤดูร้อน",
          lines: [
            {
              text: "All summer long, a [[hardworking]] ant [[gathered]] heavy grains of wheat.",
              th: "ตลอดช่วงฤดูร้อน มดผู้ขยันขันแข็งตัวหนึ่งเก็บสะสมเมล็ดข้าวสาลีอันหนักอึ้ง"
            },
            {
              text: "Nearby, a [[carefree]] grasshopper played music and relaxed in the warm sun.",
              th: "ใกล้ๆ กันนั้น ตั๊กแตนผู้ไม่ทุกข์ไม่ร้อนกำลังเล่นดนตรีและพักผ่อนท่ามกลางแดดอุ่น"
            },
            {
              text: "'Why work so hard?' he asked. The ant replied, 'I am [[preparing]] for winter.'",
              th: "'จะทำงานหนักไปทำไม?' เขาถาม มดจึงตอบว่า 'ฉันกำลังเตรียมพร้อมสำหรับฤดูหนาว'"
            }
          ],
          vocab: [
            { word: "hardworking", pos: "adj", phoneticTh: "ฮาร์ด-เวิร์ค-กิง", meaningTh: "ขยันขันแข็ง", tip: "คำชมยอดนิยมในภาษาอังกฤษ (ตรงข้ามกับ lazy)" },
            { word: "gathered", pos: "verb", phoneticTh: "แก๊ด-เดิร์ด", meaningTh: "รวบรวม / เก็บสะสม", tip: "ใช้ได้ทั้งเก็บอาหาร เก็บข้อมูล หรือรวมตัวกัน" },
            { word: "carefree", pos: "adj", phoneticTh: "แคร์-ฟรี", meaningTh: "ไร้กังวล / ชิลไม่คิดมาก", tip: "care (ความกังวล) + free (ปราศจาก)" },
            { word: "preparing", pos: "verb", phoneticTh: "พรี-แพ-ริง", meaningTh: "กำลังเตรียมพร้อม", tip: "prepare for + คำนาม = เตรียมตัวสำหรับ..." }
          ]
        },
        {
          pageNum: 2,
          heading: "หน้า 2 • เมื่อฤดูหนาวอันโหดร้ายมาเยือน",
          image: "assets/fables/ant-2.jpg?v=105",
          imageAlt: "ตั๊กแตนยืนหนาวสั่นท่ามกลางหิมะมองไปยังประตูบ้านมดที่มีแสงไฟอบอุ่น",
          lines: [
            {
              text: "Soon, [[freezing]] snow covered the meadow and all the food disappeared.",
              th: "ไม่นาน หิมะอันหนาวเหน็บก็ปกคลุมทั่วทุ่งหญ้าและอาหารทั้งหมดก็หายไป"
            },
            {
              text: "The grasshopper stood outside [[shivering]] with nothing left to eat.",
              th: "ตั๊กแตนยืนตัวสั่นงันงกอยู่ข้างนอกโดยไม่มีอะไรเหลือให้กินเลย"
            },
            {
              text: "He [[regretted]] wasting the summer and knocked gently on the ant's warm door.",
              th: "เขารู้สึกเสียใจที่ปล่อยเวลาฤดูร้อนให้สูญเปล่า จึงเคาะประตูบ้านอันอบอุ่นของมดเบาๆ"
            }
          ],
          vocab: [
            { word: "freezing", pos: "adj", phoneticTh: "ฟรีซ-ซิง", meaningTh: "หนาวจัดจนแทบแข็ง", tip: "แรงกว่า cold — เช่น It's freezing today!" },
            { word: "shivering", pos: "verb", phoneticTh: "ชิฟ-เวอ-ริง", meaningTh: "กำลังตัวสั่น (เพราะหนาว)", tip: "shiver with cold = ตัวสั่นเพราะความหนาว" },
            { word: "regretted", pos: "verb", phoneticTh: "รี-เกร็ท-ทิด", meaningTh: "รู้สึกเสียใจภายหลัง / เสียดาย", tip: "regret + V-ing = เสียใจที่เคยทำสิ่งนั้น" }
          ]
        },
        {
          pageNum: 3,
          heading: "หน้า 3 • ความมีน้ำใจและบทเรียนชีวิต",
          image: "assets/fables/ant-3.jpg?v=105",
          imageAlt: "มดยื่นชามซุปร้อนๆ ให้ตั๊กแตนในบ้านใต้ดินที่อบอุ่นและมีอาหารเก็บไว้อย่างดี",
          lines: [
            {
              text: "The [[generous]] ant opened the door and shared a steaming bowl of soup.",
              th: "มดผู้มีน้ำใจเปิดประตูต้อนรับและแบ่งปันซุปร้อนๆ ให้หนึ่งชาม"
            },
            {
              text: "The [[grateful]] grasshopper thanked his friend and promised to plan ahead next year.",
              th: "ตั๊กแตนผู้ซาบซึ้งขอบคุณเพื่อนรักและสัญญาว่าจะวางแผนล่วงหน้าในปีหน้า"
            },
            {
              text: "He finally learned that there is a time for [[effort]] and a time for play.",
              th: "ในที่สุดเขาก็ได้เรียนรู้ว่ามีเวลาสำหรับความพยายาม และมีเวลาสำหรับความสนุกสนาน"
            }
          ],
          vocab: [
            { word: "generous", pos: "adj", phoneticTh: "เจน-เนอ-รัส", meaningTh: "ใจกว้าง / มีน้ำใจเอื้อเฟื้อ", tip: "ตรงข้ามกับ selfish (เห็นแก่ตัว)" },
            { word: "grateful", pos: "adj", phoneticTh: "เกรท-ฟูล", meaningTh: "รู้สึกขอบคุณ / ซาบซึ้งใจ", tip: "I'm so grateful = ฉันซาบซึ้งใจมาก" },
            { word: "effort", pos: "noun", phoneticTh: "เอฟ-เฟิร์ท", meaningTh: "ความพยายาม / ความทุ่มเท", tip: "make an effort = ลงมือพยายาม" }
          ]
        }
      ],
      quiz: [
        {
          prompt: "What was the ant doing all summer?",
          options: [
            "Playing the violin in the meadow",
            "Gathering food to prepare for winter",
            "Sleeping under a big tree",
            "Visiting a sunny vineyard"
          ],
          answer: 1,
          explainTh: "มดเก็บสะสมเมล็ดข้าว (gathered grains) เพื่อเตรียมตัวรับมือฤดูหนาว (preparing for winter) ครับ!"
        },
        {
          prompt: "คำว่า 'regretted' ในหน้า 2 แปลว่าอะไร?",
          options: ["รู้สึกภูมิใจ", "รู้สึกเสียใจภายหลัง / เสียดาย", "รู้สึกตื่นเต้น", "รู้สึกหิวน้ำ"],
          answer: 1,
          explainTh: "regretted = เสียใจภายหลังที่ทำหรือไม่ทำบางสิ่ง (regretted wasting the summer)"
        },
        {
          prompt: "คำว่า 'generous' ที่ใช้อธิบายมดในหน้า 3 หมายถึงอะไร?",
          options: ["ขี้เหนียว", "ใจกว้าง มีน้ำใจ", "ง่วงนอน", "หยิ่งผยอง"],
          answer: 1,
          explainTh: "generous = ใจกว้าง มีน้ำใจเอื้อเฟื้อ (แบ่งปันซุปให้ตั๊กแตน) ครับ!"
        }
      ]
    },

    // =========================================================================
    // FABLE 4 (ZH): 龟兔赛跑 (กระต่ายกับเต่า ภาษาจีนกลาง + พินอิน)
    // =========================================================================
    {
      id: "fable-zh-tortoise-hare",
      lang: "zh",
      level: "HSK 1–2 • จีนกลาง",
      duration: "3 นาที",
      accent: "#DC2626",
      cover: "assets/fables/hare-1.jpg?v=105",
      titleEn: "龟兔赛跑 (Guī Tù Sàipǎo)",
      titleTh: "กระต่ายกับเต่า (ฉบับภาษาจีนกลาง)",
      subtitle: "นิทานจีนยอดฮิตพร้อมพินอิน 4 วรรณยุกต์ และไฮไลต์คำศัพท์ HSK 1–2 ที่ออกสอบจริง",
      moralEn: "骄傲使人落后，坚持才能胜利。",
      moralTh: "ความประมาททำให้ล้าหลัง ความเพียรพยายามจึงจะนำมาซึ่งชัยชนะ",
      pages: [
        {
          pageNum: 1,
          heading: "หน้า 1 • จุดเริ่มต้นการแข่งขัน (开始比赛)",
          image: "assets/fables/hare-1.jpg?v=105",
          imageAlt: "กระต่ายกับเต่าที่เส้นเริ่มต้นกลางป่า",
          lines: [
            {
              text: "森林里有一只[[骄傲]]的[[兔子]]，他觉得自己跑得最快。",
              pinyin: "Sēnlín lǐ yǒu yì zhī jiāo'ào de tùzi, tā juéde zìjǐ pǎo de zuì kuài.",
              th: "ในป่ามีกระต่ายขี้อวดตัวหนึ่ง เขาคิดว่าตัวเองวิ่งเร็วที่สุด"
            },
            {
              text: "有一天，一只[[乌龟]]微笑着提出要和他[[比赛]]跑步。",
              pinyin: "Yǒu yì tiān, yì zhī wūguī wēixiàozhe tíchū yào hé tā bǐsài pǎobù.",
              th: "วันหนึ่ง เต่าตัวหนึ่งยิ้มแล้วเสนอขอวิ่งแข่งกับเขา"
            }
          ],
          vocab: [
            { word: "骄傲", pos: "adj", pinyin: "jiāo'ào", phoneticTh: "เจียว-เอ้า", meaningTh: "หยิ่งผยอง / ประมาท", tip: "คำศัพท์สำคัญระดับ HSK 3 ใช้พูดถึงความอวดดีหรือภูมิใจ" },
            { word: "兔子", pos: "noun", pinyin: "tùzi", phoneticTh: "ทู่-จึ", meaningTh: "กระต่าย", tip: "ลักษณนามใช้ 只 (zhī)" },
            { word: "乌龟", pos: "noun", pinyin: "wūguī", phoneticTh: "อู-กุย", meaningTh: "เต่า", tip: "ที่มาของชื่อเรื่อง 龟兔赛跑 (กุย-ทู่ ไส้-เผ่า)" },
            { word: "比赛", pos: "noun", pinyin: "bǐsài", phoneticTh: "ปี่-ไส้", meaningTh: "การแข่งขัน", tip: "คำออกสอบบ่อยใน HSK 2–3!" }
          ]
        },
        {
          pageNum: 2,
          heading: "หน้า 2 • กระต่ายแอบหลับ (兔子睡觉了)",
          image: "assets/fables/hare-2.jpg?v=105",
          imageAlt: "กระต่ายนอนหลับใต้ต้นไม้ใหญ่ขณะที่เต่าเดินผ่านไปอย่างตั้งใจ",
          lines: [
            {
              text: "兔子跑得很远，决定在大树下[[休息]]一会儿，结果[[睡着]]了。",
              pinyin: "Tùzi pǎo de hěn yuǎn, juédìng zài dàshù xià xiūxi yíhuìr, jiéguǒ shuìzháo le.",
              th: "กระต่ายวิ่งไปไกลมาก จึงตัดสินใจพักใต้ต้นไม้ใหญ่สักครู่ ผลคือหลับสนิทไปเลย"
            },
            {
              text: "乌龟虽然走得慢，但他一直[[坚持]]往前走，没有停下来。",
              pinyin: "Wūguī suīrán zǒu de màn, dàn tā yìzhí jiānchí wǎng qián zǒu, méiyǒu tíng xiàlái.",
              th: "แม้เต่าจะเดินช้า แต่เขาก็ยังคงยืนหยัดเดินต่อไปข้างหน้าไม่หยุดเลย"
            }
          ],
          vocab: [
            { word: "休息", pos: "verb", pinyin: "xiūxi", phoneticTh: "ซิว-สิ", meaningTh: "พักผ่อน", tip: "คำหลัก HSK 2: 休息一会儿 = พักสักครู่" },
            { word: "睡着", pos: "verb", pinyin: "shuìzháo", phoneticTh: "ซุ่ย-จ๋าว", meaningTh: "เผลอหลับไป", tip: "ต่างจาก 睡觉 (นอน) ตรงที่ 睡着 = หลับสนิทไปแล้ว" },
            { word: "坚持", pos: "verb", pinyin: "jiānchí", phoneticTh: "เจียน-ฉือ", meaningTh: "ยืนหยัด / พยายามไม่ยอมแพ้", tip: "ใช้พูดให้กำลังใจได้ดีมาก: 坚持下去!" }
          ]
        },
        {
          pageNum: 3,
          heading: "หน้า 3 • เต่าเข้าเส้นชัย (乌龟赢了)",
          image: "assets/fables/hare-3.jpg?v=105",
          imageAlt: "เต่าเข้าเส้นชัยท่ามกลางเสียงเชียร์ ส่วนกระต่ายวิ่งตามมาไม่ทัน",
          lines: [
            {
              text: "太阳快落山时，兔子醒来发现乌龟已经到达[[终点]]了。",
              pinyin: "Tàiyáng kuài luòshān shí, tùzi xǐnglái fāxiàn wūguī yǐjīng dàodá zhōngdiǎn le.",
              th: "ตอนพระอาทิตย์ใกล้ตกดิน กระต่ายตื่นขึ้นมาพบว่าเต่าไปถึงเส้นชัยเรียบร้อยแล้ว"
            },
            {
              text: "大家热烈鼓掌，祝贺乌龟获得了[[胜利]]！",
              pinyin: "Dàjiā rèliè gǔzhǎng, zhùhè wūguī huòdé le shènglì!",
              th: "ทุกคนปรบมือดังกึกก้อง แสดงความยินดีที่เต่าคว้าชัยชนะมาได้!"
            }
          ],
          vocab: [
            { word: "终点", pos: "noun", pinyin: "zhōngdiǎn", phoneticTh: "จง-เตี่ยน", meaningTh: "เส้นชัย / จุดหมายปลายทาง", tip: "ตรงข้ามกับ 起点 (qǐdiǎn) = จุดเริ่มต้น" },
            { word: "胜利", pos: "noun", pinyin: "shènglì", phoneticTh: "เซิ่ง-ลี่", meaningTh: "ชัยชนะ", tip: "获得胜利 = ได้รับชัยชนะ" }
          ]
        }
      ],
      quiz: [
        {
          prompt: "ในเรื่องภาษาจีน กระต่ายทำอะไรใต้ต้นไม้ใหญ่ (大树下)?",
          options: ["吃苹果 (กินแอปเปิล)", "休息并睡着了 (พักแล้วเผลอหลับ)", "看书 (อ่านหนังสือ)", "唱歌 (ร้องเพลง)"],
          answer: 1,
          explainTh: "กระต่าย 休息 (พักผ่อน) แล้วก็ 睡着了 (เผลอหลับไป) ครับ!"
        },
        {
          prompt: "คำศัพท์ไฮไลต์ '坚持 (jiānchí)' แปลว่าอะไร?",
          options: ["ยอมแพ้", "ยืนหยัดไม่ยอมแพ้", "นอนหลับ", "หัวเราะ"],
          answer: 1,
          explainTh: "坚持 (jiānchí) = ยืนหยัด พยายามอย่างต่อเนื่องครับ!"
        },
        {
          prompt: "คำว่า '终点 (zhōngdiǎn)' หมายถึงอะไร?",
          options: ["จุดเริ่มต้น", "เส้นชัย / ปลายทาง", "ป่าไม้", "ดวงอาทิตย์"],
          answer: 1,
          explainTh: "终点 (zhōngdiǎn) = เส้นชัย / ปลายทางครับ!"
        }
      ]
    }
  ];
})();
