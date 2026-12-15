(function () {
  "use strict";
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  // Full-Length Illustrated Cinema Storybooks / Fables (v107)
  // Each story is a continuous multi-scene video episode (14–18 narrated sentences with character voices!)
  // Color categories for highlighted vocabulary:
  //   verb -> teal | adj -> amber | noun -> indigo
  // Voice roles for multi-voice neural casting:
  //   "narrator" (warm female) | "male" (expressive male character) | "female" (warm female character)
  DATA.FABLES = [
    // =========================================================================
    // FABLE 1 (EN): The Tortoise and the Hare (18 lines, ~2 min full episode)
    // =========================================================================
    {
      id: "fable-tortoise-hare",
      lang: "en",
      level: "A1–A2 • มือใหม่",
      duration: "~2 นาที • 18 ประโยค",
      accent: "#0F766E",
      cover: "assets/fables/hare-1.jpg?v=105",
      titleEn: "The Tortoise and the Hare",
      titleTh: "กระต่ายกับเต่า",
      subtitle: "ตอนเต็ม 18 ประโยคพร้อมเสียงพากย์แยกตัวละคร — ฝึกศัพท์กริยา นิสัย และสำนวนความพยายาม",
      moralEn: "Slow and steady wins the race.",
      moralTh: "ความพยายามอย่างสม่ำเสมอ ย่อมนำมาซึ่งชัยชนะ",
      scenes: [
        {
          sceneNum: 1,
          title: "ฉากที่ 1 • คำท้ากลางป่าใหญ่",
          image: "assets/fables/hare-1.jpg?v=105",
          motion: "pan-right",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "Deep inside a sunny green forest lived a very [[proud]] hare who loved to show off his speed.", th: "ลึกเข้าไปในป่าสีเขียวอันสดใส มีกระต่ายขี้อวดตัวหนึ่งที่ชอบโชว์ความเร็วของตัวเองมาก" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Every morning, he [[boasted]] in front of all the woodland animals.", th: "ทุกๆ เช้า เขาจะคุยโวโอ้อวดต่อหน้าสัตว์ป่าทุกตัว" },
            { speaker: "กระต่าย", voice: "male", text: "'Nobody in this entire forest is faster than me! Just look at that [[clumsy]] tortoise crawling along!'", th: "'ไม่มีใครในป่านี้เร็วไปกว่าฉันหรอก! ดูเจ้าเต่าอุ้ยอ้ายตัวนั้นที่กำลังคลานต้วมเตี้ยมสิ!'" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "The hare [[laughed]] loudly, expecting everyone else to laugh with him.", th: "กระต่ายหัวเราะเยาะเสียงดัง พลางหวังว่าสัตว์ตัวอื่นจะหัวเราะตามเขา" },
            { speaker: "เต่า", voice: "female", text: "'You may be quick, my friend, but I [[challenge]] you to a friendly [[race]] to the great oak hill.'", th: "'นายอาจจะวิ่งเร็วก็จริงเพื่อนรัก แต่ฉันขอท้านายวิ่งแข่งกันแบบมิตรภาพไปถึงเนินต้นโอ๊กใหญ่'" },
            { speaker: "กระต่าย", voice: "male", text: "'A race against you? That is [[hilarious]]! Get ready to eat my dust!'", th: "'วิ่งแข่งกับนายเนี่ยนะ? ตลกสิ้นดี! เตรียมตัวดมฝุ่นฉันได้เลย!'" }
          ]
        },
        {
          sceneNum: 2,
          title: "ฉากที่ 2 • ความประมาทใต้ร่มไม้",
          image: "assets/fables/hare-2.jpg?v=105",
          motion: "zoom-in",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "As soon as the squirrel dropped the starting flag, the hare [[dashed]] forward like lightning.", th: "ทันทีที่กระรอกโบกธงปล่อยตัว กระต่ายก็พุ่งทะยานไปข้างหน้าราวกับสายฟ้า" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Within minutes, he was so far [[ahead]] that he could not even see the tortoise behind him.", th: "ไม่กี่นาทีต่อมา เขาก็วิ่งนำหน้าไปไกลจนมองไม่เห็นแม้แต่เงาของเต่าข้างหลังเลย" },
            { speaker: "กระต่าย", voice: "male", text: "'I have plenty of time. Why not relax under this shady tree and take a quick [[nap]]?'", th: "'ฉันมีเวลาเหลือเฟือ ทำไมไม่พักผ่อนใต้ต้นไม้ร่มๆ ต้นนี้แล้วแอบงีบสักหน่อยล่ะ?'" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Feeling far too [[confident]], the hare closed his eyes and soon fell into a deep sleep.", th: "ด้วยความมั่นใจเกินไป กระต่ายหลับตาลงและไม่นานก็ผล็อยหลับสนิทไปเลย" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Meanwhile, the [[steady]] tortoise never complained and never stopped walking.", th: "ในขณะเดียวกัน เต่าผู้แน่วแน่ไม่เคยบ่นและไม่เคยหยุดก้าวเดินเลยสักวินาที" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Step by step, he [[quietly]] walked right past the sleeping hare without waking him.", th: "ทีละก้าว ทีละก้าว เขาค่อยๆ เดินผ่านกระต่ายที่กำลังหลับสนิทไปอย่างเงียบเชียบโดยไม่ปลุกเขา" }
          ]
        },
        {
          sceneNum: 3,
          title: "ฉากที่ 3 • เส้นชัยของผู้ไม่ยอมแพ้",
          image: "assets/fables/hare-3.jpg?v=105",
          motion: "pan-left",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "Hours later, the warm afternoon sun began to set, and the hare suddenly [[woke up]] in panic.", th: "หลายชั่วโมงต่อมา ดวงอาทิตย์ยามบ่ายเริ่มคล้อยต่ำลง และกระต่ายก็สะดุ้งตื่นขึ้นมาอย่างตื่นตระหนก" },
            { speaker: "กระต่าย", voice: "male", text: "'Oh no! How long was I asleep? Where is that tortoise?!'", th: "'แย่แล้ว! ฉันหลับไปนานแค่ไหนเนี่ย? เจ้าเต่านั่นอยู่ไหนแล้ว?!'" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "He [[sprinted]] down the trail as fast as his legs could carry him, kicking up clouds of dust.", th: "เขาสปีดวิ่งสุดชีวิตลงไปตามทางจนฝุ่นตลบฟุ้งไปทั่ว" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "But it was too late — the smiling tortoise was already stepping across the [[finish line]]!", th: "แต่มันสายเกินไปแล้ว — เต่าผู้ยิ้มแย้มกำลังก้าวเท้าข้ามเส้นชัยไปเรียบร้อยแล้ว!" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "All the forest friends [[cheered]] with joy and tossed flower petals into the air.", th: "เพื่อนๆ สัตว์ป่าทุกคนต่างส่งเสียงเชียร์ด้วยความดีใจและโปรยกลีบดอกไม้ขึ้นเต็มฟ้า" },
            { speaker: "เต่า", voice: "female", text: "'Remember this lesson, friend: slow and steady always [[wins]] the race.'", th: "'จำบทเรียนนี้ไว้นะเพื่อนรัก: ความช้าแต่มั่นคงย่อมชนะการแข่งขันเสมอ'" }
          ]
        }
      ],
      vocab: [
        { word: "proud", pos: "adj", phoneticTh: "พราวด์", meaningTh: "หยิ่งผยอง / อวดดี", tip: "ในนิทานมักสื่อถึงการหลงตัวเองหรืออวดเก่ง" },
        { word: "boasted", pos: "verb", phoneticTh: "โบส-ทิด", meaningTh: "โอ้อวด / คุยโว", tip: "ออกเสียงท้าย -ed เป็น 'ทิด'" },
        { word: "clumsy", pos: "adj", phoneticTh: "คลัม-ซี", meaningTh: "อุ้ยอ้าย / ซุ่มซ่าม", tip: "ใช้บรรยายท่าทางที่ไม่คล่องแคล่ว" },
        { word: "laughed", pos: "verb", phoneticTh: "ลาฟท์", meaningTh: "หัวเราะ (ช่อง 2)", tip: "laugh at = หัวเราะเยาะ" },
        { word: "challenge", pos: "verb", phoneticTh: "แชล-เลินจ์", meaningTh: "ท้าทาย / ท้าแข่ง", tip: "challenge someone to a race = ท้าใครสักคนแข่ง" },
        { word: "race", pos: "noun", phoneticTh: "เรซ", meaningTh: "การแข่งขันความเร็ว", tip: "win the race = ชนะการแข่งขัน" },
        { word: "hilarious", pos: "adj", phoneticTh: "ฮิ-แล-เรียส", meaningTh: "ตลกขบขันมาก", tip: "แรงกว่า funny มาก แปลว่าฮาสุดๆ" },
        { word: "dashed", pos: "verb", phoneticTh: "แดชท์", meaningTh: "พุ่งทะยานออกไปอย่างเร็ว", tip: "dash forward = พุ่งตัวไปข้างหน้าทันที" },
        { word: "ahead", pos: "adj", phoneticTh: "อะ-เฮด", meaningTh: "ข้างหน้า / นำหน้า", tip: "far ahead = นำหน้าไปไกลมาก" },
        { word: "nap", pos: "noun", phoneticTh: "แนพ", meaningTh: "การงีบหลับสั้นๆ", tip: "take a quick nap = แอบงีบแป๊บหนึ่ง" },
        { word: "confident", pos: "adj", phoneticTh: "คอน-ฟิ-เดินท์", meaningTh: "มั่นใจในตัวเอง", tip: "too confident = มั่นใจเกินไปจนประมาท" },
        { word: "steady", pos: "adj", phoneticTh: "สเต็ด-ดี", meaningTh: "มั่นคง / สม่ำเสมอ", tip: "หัวใจของสำนวน Slow and steady wins the race" },
        { word: "quietly", pos: "adj", phoneticTh: "ไคว-เอ็ท-ลี", meaningTh: "อย่างเงียบเชียบ", tip: "รูป adverb จาก quiet + ly" },
        { word: "woke up", pos: "verb", phoneticTh: "โวค-อัพ", meaningTh: "ตื่นนอน (ช่อง 2)", tip: "ช่อง 2 ของ wake up" },
        { word: "sprinted", pos: "verb", phoneticTh: "สปริน-ทิด", meaningTh: "วิ่งเต็มฝีเท้า / สปีดสุดแรง", tip: "เร็วกว่า run ปกติคือวิ่งพุ่งสุดแรง" },
        { word: "finish line", pos: "noun", phoneticTh: "ฟิน-นิช ไลน์", meaningTh: "เส้นชัย", tip: "cross the finish line = เข้าเส้นชัย" },
        { word: "cheered", pos: "verb", phoneticTh: "เชียร์ด", meaningTh: "ส่งเสียงเชียร์ยินดี", tip: "cheer with joy = โห่ร้องอย่างมีความสุข" },
        { word: "wins", pos: "verb", phoneticTh: "วินส์", meaningTh: "ชนะ (เอกพจน์)", tip: "เติม s เพราะประธาน Slow and steady นับเป็นแนวคิดเดียว" }
      ],
      quiz: [
        {
          prompt: "Why did the hare lose the race?",
          options: ["He forgot the trail.", "He was too confident and took a nap.", "He stopped to talk to a squirrel.", "He injured his paw."],
          answer: 1,
          explainTh: "กระต่ายมั่นใจเกินไป (too confident) แล้วแอบไปงีบหลับใต้ต้นไม้ (take a nap) ครับ!"
        },
        {
          prompt: "คำว่า 'dashed' ในฉากที่ 2 แปลว่าอะไร?",
          options: ["คลานช้าๆ", "พุ่งทะยานออกไปอย่างรวดเร็ว", "นอนหลับ", "ส่งเสียงเชียร์"],
          answer: 1,
          explainTh: "dashed forward = พุ่งทะยานไปข้างหน้าราวกับสายฟ้า!"
        },
        {
          prompt: "คำว่า 'hilarious' ที่กระต่ายพูด แปลว่าอะไร?",
          options: ["น่ากลัวมาก", "ตลกขบขันสุดๆ", "เงียบสงบ", "ยุติธรรม"],
          answer: 1,
          explainTh: "hilarious = ตลกมาก / ฮาสุดๆ (แรงกว่า funny)"
        }
      ]
    },

    // =========================================================================
    // FABLE 2 (EN): The Fox and the Grapes (18 lines, ~2 min full episode)
    // =========================================================================
    {
      id: "fable-fox-grapes",
      lang: "en",
      level: "A2 • พื้นฐานต่อยอด",
      duration: "~2 นาที • 18 ประโยค",
      accent: "#7C3AED",
      cover: "assets/fables/fox-1.jpg?v=105",
      titleEn: "The Fox and the Grapes",
      titleTh: "สุนัขจิ้งจอกกับองุ่นเปรี้ยว",
      subtitle: "ตอนเต็ม 18 ประโยคพร้อมเสียงพากย์ตัวละคร — ที่มาของสำนวน Sour Grapes และศัพท์บรรยายอารมณ์",
      moralEn: "It is easy to despise what you cannot get.",
      moralTh: "คนเรามักหาข้ออ้างดูถูกสิ่งที่ตัวเองไขว่คว้ามาไม่ได้",
      scenes: [
        {
          sceneNum: 1,
          title: "ฉากที่ 1 • พวงองุ่นสุดยั่วยวนใจ",
          image: "assets/fables/fox-1.jpg?v=105",
          motion: "zoom-in",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "On a scorching hot summer afternoon, a [[hungry]] fox wandered slowly along a stone wall.", th: "ในบ่ายฤดูร้อนที่แดดแผดเผา สุนัขจิ้งจอกผู้หิวโหยเดินเตร่อย่างช้าๆ เลียบกำแพงหิน" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "He had walked for miles without finding a single drop of water or bite of food.", th: "เขาเดินมาไกลหลายไมล์โดยไม่พบแม้แต่น้ำสักหยดหรืออาหารสักคำ" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Suddenly, he smelled something sweet coming from a sunny [[vineyard]] right beside the road.", th: "ทันใดนั้น เขาก็ได้กลิ่นหอมหวานลอยมาจากไร่องุ่นแดดจ้าที่อยู่ติดริมทาง" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Looking up, he [[spotted]] a huge bunch of [[ripe]], [[juicy]] purple grapes on a high wooden trellis.", th: "พอเงยหน้าขึ้น เขาก็เห็นพวงองุ่นสีม่วงสุกปลั่งฉ่ำน้ำพวงใหญ่ห้อยอยู่บนซุ้มไม้สูง" },
            { speaker: "จิ้งจอก", voice: "male", text: "'What a [[treasure]]! Just one bite of those sweet grapes will completely [[refresh]] me!'", th: "'ช่างเป็นขุมทรัพย์อะไรอย่างนี้! แค่ได้กัดองุ่นหวานๆ พวกนั้นสักคำ ฉันต้องสดชื่นขึ้นมาทันทีแน่!'" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "His mouth watered as he [[stared]] greedily at the sparkling fruit overhead.", th: "เขาน้ำลายสอขณะจ้องมองผลองุ่นเป็นประกายด้านบนด้วยความอยากกินสุดขีด" }
          ]
        },
        {
          sceneNum: 2,
          title: "ฉากที่ 2 • กระโดดสุดแรงแต่ไม่ถึง",
          image: "assets/fables/fox-2.jpg?v=105",
          motion: "pan-right",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "The fox stepped back a few paces, took a deep breath, and [[leaped]] high into the air.", th: "สุนัขจิ้งจอกถอยหลังไปสองสามก้าว สูดหายใจลึก แล้วกระโดดพุ่งตัวขึ้นสูงกลางอากาศ" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "He [[stretched]] his front paws as far as he could, yet his claws only brushed a green leaf.", th: "เขายืดอุ้งเท้าหน้าจนสุดกำลัง แต่กรงเล็บก็เฉียดโดนแค่ใบองุ่นสีเขียวเท่านั้น" },
            { speaker: "จิ้งจอก", voice: "male", text: "'Almost had it! Let me try again from a better [[angle]]!'", th: "'เกือบถึงแล้ว! ขอฉันลองใหม่อีกทีจากมุมที่ดีกว่านี้ดีกว่า!'" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "He ran faster and jumped even higher, but the grapes remained stubbornly out of [[reach]].", th: "เขาวิ่งเร็วขึ้นและกระโดดสูงกว่าเดิม แต่พวงองุ่นก็ยังคงอยู่สูงเกินเอื้อมเหมือนเดิม" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Again and again he tried — five times, ten times — crashing into the dusty ground each time.", th: "เขาพยายามซ้ำแล้วซ้ำเล่า ห้าครั้ง สิบครั้ง แล้วก็ตกลงมากระแทกพื้นฝุ่นทุกครั้ง" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "At last, panting heavily in the heat, the fox became completely [[exhausted]] and [[frustrated]].", th: "ในที่สุด ขณะหอบหายใจแฮ่กท่ามกลางอากาศร้อน จิ้งจอกก็หมดแรงและหงุดหงิดสุดขีด" }
          ]
        },
        {
          sceneNum: 3,
          title: "ฉากที่ 3 • ข้ออ้าง 'องุ่นเปรี้ยว'",
          image: "assets/fables/fox-3.jpg?v=105",
          motion: "pan-left",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "Realizing he could never reach the trellis, the fox finally [[gave up]].", th: "เมื่อรู้ตัวว่าไม่มีทางกระโดดถึงซุ้มไม้ได้ จิ้งจอกจึงยอมแพ้ในที่สุด" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "To hide his embarrassment, he lifted his nose high and strutted away down the path.", th: "เพื่อกลบเกลื่อนความอับอาย เขาเชิดหน้าขึ้นสูงแล้วเดินวางมาดจากไปตามทาง" },
            { speaker: "จิ้งจอก", voice: "male", text: "'Hmph! I did not even want those grapes anyway. I am certain they are [[sour]] and awful!'", th: "'เหอะ! ฉันไม่ได้อยากกินองุ่นพวกนั้นสักหน่อย มั่นใจเลยว่ามันต้องเปรี้ยวและรสชาติแย่แน่ๆ!'" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "He [[muttered]] loudly to himself while two little sparrows on the fence giggled at his excuse.", th: "เขาบ่นพึมพำเสียงดังกับตัวเอง ขณะที่นกกระจอกสองตัวบนรั้วแอบขำข้ออ้างของเขา" },
            { speaker: "นกกระจอก", voice: "female", text: "'Funny how sweet grapes suddenly turn sour the moment someone cannot reach them!'", th: "'ตลกดีนะ ที่องุ่นหวานๆ กลายเป็นองุ่นเปรี้ยวทันทีที่ใครบางคนเอื้อมไม่ถึง!'" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "And ever since that day, we call it 'sour grapes' when people [[pretend]] not to want what they fail to get.", th: "และตั้งแต่วันนั้นเป็นต้นมา เราก็เรียกอาการแกล้งทำเป็นไม่อยากได้ในสิ่งที่ตัวเองคว้าไม่ถึงว่า 'องุ่นเปรี้ยว'" }
          ]
        }
      ],
      vocab: [
        { word: "hungry", pos: "adj", phoneticTh: "ฮัง-กรี", meaningTh: "หิวโหย", tip: "หิวข้าว = hungry | หิวน้ำ = thirsty" },
        { word: "vineyard", pos: "noun", phoneticTh: "วิน-เยิร์ด", meaningTh: "ไร่องุ่น", tip: "ออกเสียง 'วิน-เยิร์ด' ไม่ใช่ไวน์-ยาร์ด" },
        { word: "spotted", pos: "verb", phoneticTh: "สป็อท-ทิด", meaningTh: "สังเกตเห็น / เหลือบไปเห็น", tip: "เป็นคำที่เป็นธรรมชาติกว่า saw เวลาเพิ่งมองเจอ" },
        { word: "ripe", pos: "adj", phoneticTh: "ไรพ์", meaningTh: "สุกงอมพร้อมกิน", tip: "ripe fruit = ผลไม้สุก" },
        { word: "juicy", pos: "adj", phoneticTh: "จูซ-ซี", meaningTh: "ฉ่ำน้ำ / น่ากิน", tip: "มาจาก juice + y" },
        { word: "treasure", pos: "noun", phoneticTh: "เทร็ช-เชอร์", meaningTh: "สมบัติล้ำค่า", tip: "ใช้เปรียบเปรยของที่ถูกใจมากได้ด้วย" },
        { word: "refresh", pos: "verb", phoneticTh: "รี-เฟร็ช", meaningTh: "ทำให้สดชื่นกระปรี้กระเปร่า", tip: "คำเดียวกับปุ่ม Refresh หน้าเว็บเลย!" },
        { word: "stared", pos: "verb", phoneticTh: "สแตร์ด", meaningTh: "จ้องมองไม่วางตา", tip: "stare at = จ้องเขม็ง" },
        { word: "leaped", pos: "verb", phoneticTh: "ลีพท์", meaningTh: "กระโดดพุ่งขึ้นสูง", tip: "เน้นแรงกระโจนสูงกว่า jump" },
        { word: "stretched", pos: "verb", phoneticTh: "สเตร็ตชท์", meaningTh: "ยืดเหยียด / เอื้อมสุดแขน", tip: "stretch out = ยืดออก" },
        { word: "angle", pos: "noun", phoneticTh: "แอง-เกิล", meaningTh: "มุม / ทิศทาง", tip: "from a better angle = จากมุมที่ดีกว่า" },
        { word: "reach", pos: "noun", phoneticTh: "รีช", meaningTh: "ระยะเอื้อมถึง", tip: "out of reach = เกินเอื้อม" },
        { word: "exhausted", pos: "adj", phoneticTh: "อิก-ซอส-ทิด", meaningTh: "เหนื่อยล้าหมดแรงสุดๆ", tip: "แรงกว่า tired หลายเท่า" },
        { word: "frustrated", pos: "adj", phoneticTh: "ฟรัส-เทร-ทิด", meaningTh: "หงุดหงิดคับข้องใจ", tip: "ใช้ตอนพยายามแล้วไม่ได้ดั่งใจ" },
        { word: "gave up", pos: "verb", phoneticTh: "เกฟ-อัพ", meaningTh: "ยอมแพ้ / ล้มเลิก", tip: "ช่อง 2 ของ give up" },
        { word: "sour", pos: "adj", phoneticTh: "ซาว-เออร์", meaningTh: "เปรี้ยว", tip: "sour grapes = สำนวนองุ่นเปรี้ยว" },
        { word: "muttered", pos: "verb", phoneticTh: "มัท-เทิร์ด", meaningTh: "บ่นพึมพำงึมงำ", tip: "mutter to oneself = บ่นกับตัวเอง" },
        { word: "pretend", pos: "verb", phoneticTh: "พรี-เทนด์", meaningTh: "แกล้งทำเป็น / เสแสร้ง", tip: "pretend not to want = แกล้งทำเป็นไม่อยากได้" }
      ],
      quiz: [
        {
          prompt: "Why did the fox call the grapes 'sour'?",
          options: ["He tasted one and hated it.", "He could not reach them and made an excuse.", "The sparrows warned him.", "The grapes were green and unripe."],
          answer: 1,
          explainTh: "เขาเอื้อมไม่ถึง (out of reach) ก็เลยหาข้ออ้างปลอบใจตัวเองว่าองุ่นมันเปรี้ยว (sour) ครับ!"
        },
        {
          prompt: "คำว่า 'frustrated' ในฉากที่ 2 สื่อถึงความรู้สึกใด?",
          options: ["ภูมิใจมาก", "หงุดหงิดคับข้องใจที่ทำไม่ได้", "ง่วงนอน", "โล่งใจ"],
          answer: 1,
          explainTh: "frustrated = หงุดหงิดคับข้องใจเวลาพยายามแล้วไม่สำเร็จครับ!"
        },
        {
          prompt: "คำว่า 'spotted' ในประโยค 'he spotted a huge bunch of grapes' แปลว่าอะไร?",
          options: ["ทำหล่นหาย", "สังเกตเห็น / มองไปเจอ", "เก็บใส่ตะกร้า", "โยนทิ้ง"],
          answer: 1,
          explainTh: "spotted = สังเกตเห็น / เหลือบไปเห็น (เป็นธรรมชาติมากในภาษาอังกฤษ)"
        }
      ]
    },

    // =========================================================================
    // FABLE 3 (EN): The Ant and the Grasshopper (18 lines, ~2 min full episode)
    // =========================================================================
    {
      id: "fable-ant-grasshopper",
      lang: "en",
      level: "A2–B1 • ระดับกลาง",
      duration: "~2 นาที • 18 ประโยค",
      accent: "#D97706",
      cover: "assets/fables/ant-1.jpg?v=105",
      titleEn: "The Ant and the Grasshopper",
      titleTh: "มดกับตั๊กแตน",
      subtitle: "ตอนเต็ม 18 ประโยคพร้อมเสียงพากย์ตัวละคร — ฝึกศัพท์การทำงาน การวางแผน และความมีน้ำใจ",
      moralEn: "Prepare today for the needs of tomorrow.",
      moralTh: "จงเตรียมพร้อมตั้งแต่วันนี้ เพื่อรับมือกับวันข้างหน้า",
      scenes: [
        {
          sceneNum: 1,
          title: "ฉากที่ 1 • ฤดูร้อนแสนสบายกับมดผู้ขยัน",
          image: "assets/fables/ant-1.jpg?v=105",
          motion: "pan-right",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "In a golden summer meadow, a [[hardworking]] ant spent every bright day carrying heavy grains of wheat.", th: "กลางทุ่งหญ้าสีทองในฤดูร้อน มดผู้ขยันขันแข็งใช้เวลาทุกวันแบกเมล็ดข้าวสาลีอันหนักอึ้ง" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Drop by drop of sweat, he [[gathered]] food and stored it neatly inside his underground nest.", th: "ทีละหยาดเหงื่อ เขาเก็บสะสมอาหารและจัดเก็บไว้อย่างเป็นระเบียบในรังใต้ดิน" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Nearby, a [[carefree]] grasshopper lounged on a soft leaf, happily playing his tiny wooden violin.", th: "ใกล้ๆ กันนั้น ตั๊กแตนผู้ไม่ทุกข์ไม่ร้อนนอนเอกเขนกอยู่บนใบไม้นุ่มๆ พลางสีไวโอลินไม้อย่างเพลิดเพลิน" },
            { speaker: "ตั๊กแตน", voice: "male", text: "'Hey Ant! Why are you working so hard on such a [[gorgeous]] day? Come sing and relax with me!'", th: "'เฮ้เจ้ามด! จะทำงานหนักไปทำไมในวันที่อากาศสวยขนาดนี้? มาร้องเพลงพักผ่อนกับฉันดีกว่า!'" },
            { speaker: "มด", voice: "female", text: "'I am [[preparing]] for the long winter ahead. You should store some food too before the cold arrives.'", th: "'ฉันกำลังเตรียมพร้อมสำหรับฤดูหนาวอันยาวนาน นายเองก็ควรเก็บอาหารไว้บ้างก่อนความหนาวจะมาถึงนะ'" },
            { speaker: "ตั๊กแตน", voice: "male", text: "'Winter is months away! Stop worrying so much and enjoy the [[sunshine]]!'", th: "'ฤดูหนาวอีกตั้งหลายเดือน! เลิกกังวลเกินเหตุแล้วมาสนุกกับแดดอุ่นๆ เถอะน่า!'" }
          ]
        },
        {
          sceneNum: 2,
          title: "ฉากที่ 2 • เมื่อพายุหิมะมาเยือน",
          image: "assets/fables/ant-2.jpg?v=105",
          motion: "zoom-in",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "The warm summer passed quickly, and soon [[freezing]] winter winds swept across the valley.", th: "ฤดูร้อนอันอบอุ่นผ่านไปอย่างรวดเร็ว และไม่นานลมหนาวจัดก็พัดกระหน่ำทั่วหุบเขา" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Thick white snow buried every blade of grass, and not a single grain of food could be found.", th: "หิมะสีขาวหนาทึบกลบใบหญ้าทุกต้นจนไม่เหลืออาหารให้หาแม้แต่เมล็ดเดียว" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "The grasshopper stood outside [[shivering]] in the dark twilight, hugging his violin tightly.", th: "ตั๊กแตนยืนตัวสั่นงันงกอยู่ท่ามกลางหิมะยามค่ำคืน พลางกอดไวโอลินไว้แน่น" },
            { speaker: "ตั๊กแตน", voice: "male", text: "'I am starving and so cold... I deeply [[regret]] wasting the entire summer.'", th: "'ฉันหิวจะแย่และหนาวเหลือเกิน... ฉันเสียใจจริงๆ ที่ปล่อยเวลาฤดูร้อนให้สูญเปล่า'" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Then he saw a gentle golden glow shining through the tiny round window of the ant's cozy home.", th: "แล้วเขาก็มองเห็นแสงไฟสีทองอุ่นๆ ส่องลอดออกมาจากหน้าต่างกลมบานเล็กของบ้านมด" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "With trembling hands, he walked through the deep snow and knocked [[softly]] on the wooden door.", th: "ด้วยมือที่สั่นเทา เขาเดินลุยหิมะหนาเข้าไปแล้วเคาะประตูไม้นั้นเบาๆ" }
          ]
        },
        {
          sceneNum: 3,
          title: "ฉากที่ 3 • น้ำใจและบทเรียนชีวิต",
          image: "assets/fables/ant-3.jpg?v=105",
          motion: "pan-left",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "The [[generous]] ant opened the door right away and invited his freezing friend inside by the warm fire.", th: "มดผู้มีน้ำใจรีบเปิดประตูต้อนรับทันทีและชวนเพื่อนที่กำลังหนาวสั่นเข้ามานั่งผิงไฟอุ่นๆ" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "Shelves lined with jars of grains and berries glowed in the lantern light as the ant poured steaming soup.", th: "ชั้นวางของที่เรียงรายไปด้วยโหลธัญพืชและเบอร์รีส่องประกายใต้แสงตะเกียง ขณะที่มดตักซุปร้อนๆ มาให้" },
            { speaker: "มด", voice: "female", text: "'Here, warm up with this hot soup. Friends help each other in tough times.'", th: "'เอ้า ดื่มซุปร้อนๆ ถ้วยนี้ให้อุ่นขึ้นก่อนนะ เพื่อนกันต้องช่วยกันในยามยากลำบาก'" },
            { speaker: "ตั๊กแตน", voice: "male", text: "'Thank you so much! I am truly [[grateful]]. Next summer, I [[promise]] to work beside you before I play.'", th: "'ขอบคุณมากจริงๆ! ฉันซาบซึ้งใจเหลือเกิน ฤดูร้อนหน้าฉันสัญญาว่าจะช่วยนายทำงานก่อนค่อยเล่นดนตรี'" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "That night, the grasshopper played a gentle melody to thank his kind friend.", th: "คืนนั้น ตั๊กแตนบรรเลงเพลงอันไพเราะอ่อนโยนเพื่อตอบแทนน้ำใจของเพื่อนรัก" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "He had finally learned that smart [[effort]] today brings peace and comfort tomorrow.", th: "ในที่สุดเขาก็ได้เรียนรู้ว่า ความพยายามอย่างชาญฉลาดในวันนี้จะนำมาซึ่งความอุ่นใจในวันข้างหน้า" }
          ]
        }
      ],
      vocab: [
        { word: "hardworking", pos: "adj", phoneticTh: "ฮาร์ด-เวิร์ค-กิง", meaningTh: "ขยันขันแข็ง", tip: "ตรงข้ามกับ lazy (ขี้เกียจ)" },
        { word: "gathered", pos: "verb", phoneticTh: "แก๊ด-เดิร์ด", meaningTh: "เก็บสะสม / รวบรวม", tip: "ใช้เก็บอาหาร ข้อมูล หรือรวมกลุ่มคนได้" },
        { word: "carefree", pos: "adj", phoneticTh: "แคร์-ฟรี", meaningTh: "ไร้กังวล / ชิลสบายใจ", tip: "care + free = ปราศจากความกังวล" },
        { word: "gorgeous", pos: "adj", phoneticTh: "กอร์-จัส", meaningTh: "งดงามมาก / สวยสุดๆ", tip: "ใช้ชมทั้งอากาศ วิว และคนได้!" },
        { word: "preparing", pos: "verb", phoneticTh: "พรี-แพ-ริง", meaningTh: "กำลังเตรียมพร้อม", tip: "prepare for + คำนาม" },
        { word: "sunshine", pos: "noun", phoneticTh: "ซัน-ไชน์", meaningTh: "แสงแดดอันอบอุ่น", tip: "enjoy the sunshine = รับแดดอุ่นๆ" },
        { word: "freezing", pos: "adj", phoneticTh: "ฟรีซ-ซิง", meaningTh: "หนาวจัดจนแทบแข็ง", tip: "แรงกว่า cold มาก" },
        { word: "shivering", pos: "verb", phoneticTh: "ชิฟ-เวอ-ริง", meaningTh: "กำลังตัวสั่นเพราะหนาว", tip: "shiver in the cold = ตัวสั่นท่ามกลางความหนาว" },
        { word: "regret", pos: "verb", phoneticTh: "รี-เกร็ท", meaningTh: "เสียใจภายหลัง / เสียดาย", tip: "regret + V-ing = เสียใจที่เคยทำ..." },
        { word: "softly", pos: "adj", phoneticTh: "ซอฟท์-ลี", meaningTh: "อย่างเบาๆ / นุ่มนวล", tip: "knock softly = เคาะประตูเบาๆ" },
        { word: "generous", pos: "adj", phoneticTh: "เจน-เนอ-รัส", meaningTh: "ใจกว้าง / มีน้ำใจเอื้อเฟื้อ", tip: "ตรงข้ามกับ selfish (เห็นแก่ตัว)" },
        { word: "grateful", pos: "adj", phoneticTh: "เกรท-ฟูล", meaningTh: "ซาบซึ้งใจ / รู้สึกขอบคุณ", tip: "truly grateful = ซาบซึ้งใจอย่างแท้จริง" },
        { word: "promise", pos: "verb", phoneticTh: "พรอม-มิส", meaningTh: "ให้คำสัญญา", tip: "promise to + V1 = สัญญาว่าจะ..." },
        { word: "effort", pos: "noun", phoneticTh: "เอฟ-เฟิร์ท", meaningTh: "ความพยายาม / ความทุ่มเท", tip: "make an effort = ลงมือพยายาม" }
      ],
      quiz: [
        {
          prompt: "What did the grasshopper promise the ant at the end?",
          options: ["To never play the violin again.", "To work beside the ant next summer before playing.", "To move to a warmer forest.", "To race the tortoise."],
          answer: 1,
          explainTh: "ตั๊กแตนสัญญาว่าจะช่วยมดทำงานในฤดูร้อนหน้าก่อนค่อยเล่นดนตรีครับ!"
        },
        {
          prompt: "คำว่า 'gorgeous' ในประโยค 'such a gorgeous day' แปลว่าอะไร?",
          options: ["วันที่พายุเข้า", "วันที่อากาศงดงามสุดๆ", "วันที่น่าเบื่อ", "วันที่มืดมิด"],
          answer: 1,
          explainTh: "gorgeous = งดงามมาก สวยสุดๆ ใช้ชมอากาศ วิว หรือคนได้หมดเลยครับ!"
        },
        {
          prompt: "คำว่า 'generous' ที่ใช้อธิบายมดแปลว่าอะไร?",
          options: ["ใจแคบ", "ใจกว้าง มีน้ำใจเอื้อเฟื้อ", "เร่งรีบ", "ขี้อวด"],
          answer: 1,
          explainTh: "generous = ใจกว้าง มีน้ำใจเอื้อเฟื้อครับ!"
        }
      ]
    },

    // =========================================================================
    // FABLE 4 (ZH): 龟兔赛跑 (14 lines, ~1.5 min full Chinese episode + Pinyin)
    // =========================================================================
    {
      id: "fable-zh-tortoise-hare",
      lang: "zh",
      level: "HSK 1–3 • จีนกลาง",
      duration: "~1.5 นาที • 14 ประโยค",
      accent: "#DC2626",
      cover: "assets/fables/hare-1.jpg?v=105",
      titleEn: "龟兔赛跑 (Guī Tù Sàipǎo)",
      titleTh: "กระต่ายกับเต่า (ตอนเต็มภาษาจีนกลาง + พินอิน)",
      subtitle: "ตอนเต็ม 14 ประโยคพร้อมเสียงพากย์จีนแยกตัวละคร พินอินครบ และไฮไลต์คำศัพท์ HSK 1–3",
      moralEn: "骄傲使人落后，坚持才能胜利。",
      moralTh: "ความประมาททำให้ล้าหลัง ความเพียรพยายามจึงจะนำมาซึ่งชัยชนะ",
      scenes: [
        {
          sceneNum: 1,
          title: "ฉากที่ 1 • เริ่มการแข่งขัน (开始比赛)",
          image: "assets/fables/hare-1.jpg?v=105",
          motion: "pan-right",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "从前，森林里有一只非常[[骄傲]]的小[[兔子]]。", pinyin: "Cóngqián, sēnlín lǐ yǒu yì zhī fēicháng jiāo'ào de xiǎo tùzi.", th: "กาลครั้งหนึ่ง ในป่ามีกระต่ายน้อยที่หยิ่งผยองมากอยู่ตัวหนึ่ง" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "他每天都在朋友面前[[炫耀]]自己跑得最快。", pinyin: "Tā měitiān dōu zài péngyou miànqián xuànyào zìjǐ pǎo de zuì kuài.", th: "ทุกวันเขาจะโอ้อวดต่อหน้าเพื่อนๆ ว่าตัวเองวิ่งเร็วที่สุด" },
            { speaker: "กระต่าย", voice: "male", text: "“哈哈，[[乌龟]]走得太慢了，谁都跑不过我！”", pinyin: "“Hāhā, wūguī zǒu de tài màn le, shéi dōu pǎo bú guò wǒ!”", th: "“ฮ่าๆ เจ้าเต่าเดินช้าเหลือเกิน ไม่มีใครวิ่งชนะฉันได้หรอก!”" },
            { speaker: "เต่า", voice: "female", text: "“兔子，我们明天一起[[比赛]]跑步吧，好不好？”", pinyin: "“Tùzi, wǒmen míngtiān yìqǐ bǐsài pǎobù ba, hǎo bù hǎo?”", th: "“กระต่าย พรุ่งนี้เรามาวิ่งแข่งกันเถอะ ดีไหม?”" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "森林里的小动物都来当观众，比赛正式开始了！", pinyin: "Sēnlín lǐ de xiǎo dòngwù dōu lái dāng guānzhòng, bǐsài zhèngshì kāishǐ le!", th: "สัตว์ตัวน้อยในป่าต่างพากันมาเป็นผู้ชม และการแข่งขันก็เริ่มต้นขึ้นอย่างเป็นทางการ!" }
          ]
        },
        {
          sceneNum: 2,
          title: "ฉากที่ 2 • กระต่ายแอบงีบ (兔子睡着了)",
          image: "assets/fables/hare-2.jpg?v=105",
          motion: "zoom-in",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "兔子像风一样跑得很远，回头根本看不见乌龟。", pinyin: "Tùzi xiàng fēng yíyàng pǎo de hěn yuǎn, huítóu gēnběn kàn bú jiàn wūguī.", th: "กระต่ายวิ่งเร็วราวกับสายลมไปไกลมาก หันกลับไปมองไม่เห็นเต่าเลย" },
            { speaker: "กระต่าย", voice: "male", text: "“时间还早呢，我先在大树下[[休息]]一会儿吧。”", pinyin: "“Shíjiān hái zǎo ne, wǒ xiān zài dàshù xià xiūxi yíhuìr ba.”", th: "“เวลายังอีกตั้งเยอะ ฉันขอพักใต้ต้นไม้ใหญ่สักครู่ก่อนดีกว่า”" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "微风吹过，兔子太[[自信]]了，很快就在草地上[[睡着]]了。", pinyin: "Wēifēng chuīguò, tùzi tài zìxìn le, hěn kuài jiù zài cǎodì shàng shuìzháo le.", th: "สายลมอ่อนๆ พัดผ่าน กระต่ายมั่นใจเกินไปจนไม่นานก็หลับสนิทบนพื้นหญ้า" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "乌龟虽然走得很慢，但是他一直[[坚持]]往前走，一步也不停。", pinyin: "Wūguī suīrán zǒu de hěn màn, dànshì tā yìzhí jiānchí wǎng qián zǒu, yí bù yě bù tíng.", th: "แม้เต่าจะเดินช้ามาก แต่เขาก็ยังคงยืนหยัดเดินต่อไปข้างหน้าไม่หยุดเลยแม้แต่ก้าวเดียว" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "慢慢地，乌龟悄悄走过了熟睡的兔子身边。", pinyin: "Mànmàn de, wūguī qiāoqiāo zǒuguò le shúshuì de tùzi shēnbiān.", th: "อย่างช้าๆ เต่าค่อยๆ เดินผ่านข้างตัวกระต่ายที่หลับสนิทไปอย่างเงียบๆ" }
          ]
        },
        {
          sceneNum: 3,
          title: "ฉากที่ 3 • ชัยชนะของเต่า (乌龟赢得胜利)",
          image: "assets/fables/hare-3.jpg?v=105",
          motion: "pan-left",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "太阳快落山时，兔子突然醒来，吓了一大跳！", pinyin: "Tàiyáng kuài luòshān shí, tùzi tūrán xǐnglái, xià le yí dà tiào!", th: "ตอนพระอาทิตย์ใกล้ตกดิน กระต่ายสะดุ้งตื่นขึ้นมาอย่างตกใจสุดขีด!" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "他拼命往前跑，可是乌龟已经先一步到达[[终点]]了。", pinyin: "Tā pīnmìng wǎng qián pǎo, kěshì wūguī yǐjīng xiān yí bù dàodá zhōngdiǎn le.", th: "เขาวิ่งสุดชีวิตไปข้างหน้า แต่เต่าได้ก้าวไปถึงเส้นชัยก่อนหน้าแล้ว" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "大家热烈鼓掌，大声祝贺乌龟获得了[[胜利]]！", pinyin: "Dàjiā rèliè gǔzhǎng, dàshēng zhùhè wūguī huòdé le shènglì!", th: "ทุกคนปรบมือดังกึกก้องและส่งเสียงยินดีที่เต่าคว้าชัยชนะมาได้!" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "从那天起，兔子明白了：不能因为聪明就偷懒，[[努力]]和坚持才最重要。", pinyin: "Cóng nèitiān qǐ, tùzi míngbai le: bù néng yīnwèi cōngming jiù tōulǎn, nǔlì hé jiānchí cái zuì zhòngyào.", th: "ตั้งแต่วันนั้น กระต่ายก็เข้าใจว่า อย่าขี้เกียจเพราะคิดว่าตัวเองเก่ง ความขยันและความเพียรต่างหากที่สำคัญที่สุด" }
          ]
        }
      ],
      vocab: [
        { word: "骄傲", pos: "adj", pinyin: "jiāo'ào", phoneticTh: "เจียว-เอ้า", meaningTh: "หยิ่งผยอง / ประมาท", tip: "คำหลัก HSK 3" },
        { word: "兔子", pos: "noun", pinyin: "tùzi", phoneticTh: "ทู่-จึ", meaningTh: "กระต่าย", tip: "ลักษณนามใช้ 只 (zhī)" },
        { word: "炫耀", pos: "verb", pinyin: "xuànyào", phoneticTh: "เซวี่ยน-เหย้า", meaningTh: "โอ้อวด / โชว์ออฟ", tip: "ใช้พูดถึงการอวดเก่ง" },
        { word: "乌龟", pos: "noun", pinyin: "wūguī", phoneticTh: "อู-กุย", meaningTh: "เต่า", tip: "龟兔赛跑 = กระต่ายกับเต่า" },
        { word: "比赛", pos: "noun", pinyin: "bǐsài", phoneticTh: "ปี่-ไส้", meaningTh: "การแข่งขัน", tip: "ออกสอบบ่อยใน HSK 2–3" },
        { word: "休息", pos: "verb", pinyin: "xiūxi", phoneticTh: "ซิว-สิ", meaningTh: "พักผ่อน", tip: "休息一会儿 = พักสักครู่" },
        { word: "自信", pos: "adj", pinyin: "zìxìn", phoneticTh: "จื้อ-ซิ่น", meaningTh: "มั่นใจในตัวเอง", tip: "太自信 = มั่นใจเกินไป" },
        { word: "睡着", pos: "verb", pinyin: "shuìzháo", phoneticTh: "ซุ่ย-จ๋าว", meaningTh: "หลับสนิทไปแล้ว", tip: "ต่างจาก 睡觉 (กำลังจะนอน)" },
        { word: "坚持", pos: "verb", pinyin: "jiānchí", phoneticTh: "เจียน-ฉือ", meaningTh: "ยืนหยัดไม่ยอมแพ้", tip: "坚持下去 = สู้ต่อไป!" },
        { word: "终点", pos: "noun", pinyin: "zhōngdiǎn", phoneticTh: "จง-เตี่ยน", meaningTh: "เส้นชัย / ปลายทาง", tip: "ตรงข้ามกับ 起点 (จุดเริ่มต้น)" },
        { word: "胜利", pos: "noun", pinyin: "shènglì", phoneticTh: "เซิ่ง-ลี่", meaningTh: "ชัยชนะ", tip: "获得胜利 = คว้าชัยชนะ" },
        { word: "努力", pos: "adj", pinyin: "nǔlì", phoneticTh: "หนู่-ลี่", meaningTh: "ขยัน / พยายามตั้งใจ", tip: "คำหลัก HSK 3 ใช้ได้ทุกวัน" }
      ],
      quiz: [
        {
          prompt: "ทำไมกระต่ายในเรื่องภาษาจีนจึงหลับไป?",
          options: ["เพราะไม่สบาย", "เพราะมั่นใจเกินไป (太自信) และพักใต้ต้นไม้", "เพราะหิวข้าว", "เพราะหลงทาง"],
          answer: 1,
          explainTh: "กระต่าย 太自信了 (มั่นใจเกินไป) เลย 休息 (พัก) แล้ว 睡着了 (หลับสนิทไป) ครับ!"
        },
        {
          prompt: "คำศัพท์ไฮไลต์ '坚持 (jiānchí)' แปลว่าอะไร?",
          options: ["ยอมแพ้", "ยืนหยัดพยายามไม่หยุด", "โอ้อวด", "วิ่งหนี"],
          answer: 1,
          explainTh: "坚持 = ยืนหยัด พยายามอย่างต่อเนื่องครับ!"
        },
        {
          prompt: "คำว่า '努力 (nǔlì)' ในประโยคสุดท้ายแปลว่าอะไร?",
          options: ["ขี้เกียจ", "ขยัน / พยายามตั้งใจ", "ง่วงนอน", "รวดเร็ว"],
          answer: 1,
          explainTh: "努力 (nǔlì) = ขยัน / ตั้งใจพยายาม เป็นคำหลัก HSK 3 ที่ใช้บ่อยมากครับ!"
        }
      ]
    },

    // =========================================================================
    // FABLE 5 (ZH): 狐狸和葡萄 (สุนัขจิ้งจอกกับองุ่นเปรี้ยว • 14 lines + Pinyin)
    // =========================================================================
    {
      id: "fable-zh-fox-grapes",
      lang: "zh",
      level: "HSK 2–3 • จีนกลาง",
      duration: "~1.5 นาที • 14 ประโยค",
      accent: "#7C3AED",
      cover: "assets/fables/fox-1.jpg?v=105",
      titleEn: "狐狸和葡萄 (Húli hé Pútao)",
      titleTh: "สุนัขจิ้งจอกกับองุ่นเปรี้ยว (ฉบับจีนกลาง)",
      subtitle: "ตอนเต็ม 14 ประโยคพร้อมพินอิน 4 วรรณยุกต์ — ฝึกศัพท์รสชาติ อารมณ์ และการแสดงความพยายาม",
      moralEn: "得不到就说不好，只是在自我安慰。",
      moralTh: "เมื่อไขว่คว้าไม่ได้แล้วบอกว่าไม่ดี ก็เป็นเพียงการปลอบใจตัวเองเท่านั้น",
      scenes: [
        {
          sceneNum: 1,
          title: "ฉากที่ 1 • พวงองุ่นหวานกลางไร่ (诱人的葡萄)",
          image: "assets/fables/fox-1.jpg?v=105",
          motion: "zoom-in",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "一个炎热的夏天下午，一只[[饥饿]]的[[狐狸]]走在乡间小路上。", pinyin: "Yí gè yánrè de xiàtiān xiàwǔ, yì zhī jī'è de húli zǒu zài xiāngjiān xiǎolù shàng.", th: "บ่ายฤดูร้อนที่ร้อนจัดวันหนึ่ง สุนัขจิ้งจอกผู้หิวโหยเดินไปตามทางเดินเล็กๆ ในชนบท" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "忽然，他闻到一阵甜香，抬头看见架子上挂着一串串紫色的[[葡萄]]。", pinyin: "Hūrán, tā wéndào yí zhèn tiánxiāng, táitóu kànjiàn jiàzi shàng guàzhe yí chuànchuàn zǐsè de pútao.", th: "ทันใดนั้นเขาได้กลิ่นหอมหวาน พอมองขึ้นไปก็เห็นพวงองุ่นสีม่วงห้อยเรียงรายบนซุ้มไม้" },
            { speaker: "จิ้งจอก", voice: "male", text: "“哇！这些葡萄又大又[[新鲜]]，一定特别[[甜]]！”", pinyin: "“Wa! Zhèxiē pútao yòu dà yòu xīnxiān, yídìng tèbié tián!”", th: "“ว้าว! องุ่นพวกนี้ทั้งลูกใหญ่ทั้งสดใหม่ ต้องหวานอร่อยสุดๆ แน่เลย!”" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "狐狸流着口水，心里非常想摘下来解渴。", pinyin: "Húli liúzhe kǒushuǐ, xīnlǐ fēicháng xiǎng zhāi xiàlái jiěkě.", th: "สุนัขจิ้งจอกน้ำลายสอ อยากเด็ดลงมากินดับกระหายใจจะขาด" }
          ]
        },
        {
          sceneNum: 2,
          title: "ฉากที่ 2 • กระโดดจนหมดแรง (使劲跳起来)",
          image: "assets/fables/fox-2.jpg?v=105",
          motion: "pan-right",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "狐狸往后退了几步，然后使劲往上一[[跳]]。", pinyin: "Húli wǎng hòu tuì le jǐ bù, ránhòu shǐjìn wǎng shàng yí tiào.", th: "จิ้งจอกถอยหลังไปสองสามก้าว แล้วออกแรงกระโดดพุ่งขึ้นไปข้างบน" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "可是葡萄架太高了，他的爪子只碰到几片树叶。", pinyin: "Kěshì pútaojià tài gāo le, tā de zhuǎzi zhǐ pèngdào jǐ piàn shùyè.", th: "แต่ซุ้มองุ่นสูงเกินไป อุ้งเท้าของเขาแตะโดนแค่ใบไม้ไม่กี่ใบเท่านั้น" },
            { speaker: "จิ้งจอก", voice: "male", text: "“差一点儿就够到了！我再[[试]]一次！”", pinyin: "“Chà yìdiǎnr jiù gòudào le! Wǒ zài shì yí cì!”", th: "“อีกนิดเดียวก็เอื้อมถึงแล้ว! ขอฉันลองใหม่อีกครั้ง!”" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "他跳了一次又一次，累得满头大汗，还是够不着。", pinyin: "Tā tiào le yí cì yòu yí cì, lèi de mǎntóu dàhàn, háishì gòu bù zháo.", th: "เขากระโดดซ้ำแล้วซ้ำเล่าจนเหนื่อยเหงื่อท่วมหัว แต่ก็ยังเอื้อมไม่ถึงอยู่ดี" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "最后，狐狸实在太[[累]]了，心里又生气又[[失望]]。", pinyin: "Zuìhòu, húli shízài tài lèi le, xīnlǐ yòu shēngqì yòu shīwàng.", th: "ในที่สุด จิ้งจอกก็เหนื่อยล้าสุดๆ ทั้งโกรธทั้งผิดหวังอยู่ในใจ" }
          ]
        },
        {
          sceneNum: 3,
          title: "ฉากที่ 3 • ปลอบใจตัวเองว่าองุ่นเปรี้ยว (酸葡萄)",
          image: "assets/fables/fox-3.jpg?v=105",
          motion: "pan-left",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "狐狸只好[[放弃]]，抬起头装着不在乎地往前走。", pinyin: "Húli zhǐhǎo fàngqì, táiqǐ tóu zhuāngzhe bú zàihu de wǎng qián zǒu.", th: "จิ้งจอกจำต้องยอมแพ้ เชิดหน้าแกล้งทำเป็นไม่สนใจแล้วเดินจากไป" },
            { speaker: "จิ้งจอก", voice: "male", text: "“哼！那些葡萄看起来肯定是[[酸]]的，送给我我也不吃！”", pinyin: "“Hēng! Nàxiē pútao kàn qǐlái kěndìng shì suān de, sòng gěi wǒ wǒ yě bù chī!”", th: "“เหอะ! องุ่นพวกนั้นดูท่าทางต้องเปรี้ยวแน่นอน ต่อให้เอามาให้ฟรีฉันก็ไม่กินหรอก!”" },
            { speaker: "นกกระจอก", voice: "female", text: "“哈哈，刚才还说很甜，够不到就变成酸的啦！”", pinyin: "“Hāhā, gāngcái hái shuō hěn tián, gòu bú dào jiù biànchéng suān de la!”", th: "“ฮ่าๆ เมื่อกี้ยังบอกว่าหวานอยู่เลย พอเอื้อมไม่ถึงก็กลายเป็นเปรี้ยวซะงั้น!”" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "树上的小鸟笑着议论起来，狐狸听见后加快脚步跑远了。", pinyin: "Shù shàng de xiǎoniǎo xiàozhe yìlùn qǐlái, húli tīngjiàn hòu jiākuài jiǎobù pǎo yuǎn le.", th: "นกน้อยบนต้นไม้หัวเราะคุยกัน พอจิ้งจอกได้ยินก็รีบเร่งฝีเท้าวิ่งหนีไปไกล" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "这个故事告诉我们：遇到困难要诚实面对，不要找[[借口]]。", pinyin: "Zhège gùshi gàosu wǒmen: yùdào kùnnan yào chéngshí miànduì, bú yào zhǎo jièkǒu.", th: "นิทานเรื่องนี้สอนเราว่า เมื่อเจออุปสรรคควรเผชิญหน้าอย่างซื่อสัตย์ ไม่ใช่หาข้ออ้าง" }
          ]
        }
      ],
      vocab: [
        { word: "饥饿", pos: "adj", pinyin: "jī'è", phoneticTh: "จี-เอ้อ", meaningTh: "หิวโหย", tip: "คำทางการกว่า 饿 (หิว) ใช้บ่อยในนิทาน" },
        { word: "狐狸", pos: "noun", pinyin: "húli", phoneticTh: "หู-หลิ", meaningTh: "สุนัขจิ้งจอก", tip: "มักเป็นตัวแทนความเจ้าเล่ห์ในนิทานจีน" },
        { word: "葡萄", pos: "noun", pinyin: "pútao", phoneticTh: "ผู่-เถา", meaningTh: "องุ่น", tip: "词คู่จำง่าย: 葡萄酒 = ไวน์องุ่น" },
        { word: "新鲜", pos: "adj", pinyin: "xīnxiān", phoneticTh: "ซิน-เซียน", meaningTh: "สดใหม่", tip: "คำหลัก HSK 3 ใช้กับผลไม้และอาหาร" },
        { word: "甜", pos: "adj", pinyin: "tián", phoneticTh: "เถียน", meaningTh: "หวาน", tip: "ตรงข้ามกับ 酸 (suān = เปรี้ยว)" },
        { word: "跳", pos: "verb", pinyin: "tiào", phoneticTh: "เที่ยว", meaningTh: "กระโดด", tip: "跳舞 = เต้นรำ | 跳起来 = กระโดดขึ้น" },
        { word: "试", pos: "verb", pinyin: "shì", phoneticTh: "ซื่อ", meaningTh: "ลอง / ทดลอง", tip: "再试一次 = ลองใหม่อีกครั้ง" },
        { word: "累", pos: "adj", pinyin: "lèi", phoneticTh: "เล่ย", meaningTh: "เหนื่อย", tip: "คำหลัก HSK 2 ใช้พูดทุกวัน" },
        { word: "失望", pos: "adj", pinyin: "shīwàng", phoneticTh: "ซือ-ว่าง", meaningTh: "ผิดหวัง", tip: "ตรงข้ามกับ 希望 (xīwàng = ความหวัง)" },
        { word: "放弃", pos: "verb", pinyin: "fàngqì", phoneticTh: "ฟั่ง-ชี่", meaningTh: "ยอมแพ้ / ล้มเลิก", tip: "不要放弃 = อย่ายอมแพ้นะ!" },
        { word: "酸", pos: "adj", pinyin: "suān", phoneticTh: "ซวน", meaningTh: "เปรี้ยว", tip: "酸葡萄 = องุ่นเปรี้ยว" },
        { word: "借口", pos: "noun", pinyin: "jièkǒu", phoneticTh: "เจี้ย-โข่ว", meaningTh: "ข้ออ้าง / ข้อแก้ตัว", tip: "找借口 = หาข้ออ้าง" }
      ],
      quiz: [
        {
          prompt: "ทำไมจิ้งจอกถึงบอกว่าองุ่นเปรี้ยว (酸的)?",
          options: ["เพราะกินแล้วเปรี้ยวจริง", "เพราะกระโดดเอื้อมไม่ถึงเลยหาข้ออ้างปลอบใจตัวเอง", "เพราะนกกระจอกบอก", "เพราะองุ่นยังไม่สุก"],
          answer: 1,
          explainTh: "จิ้งจอกเอื้อมไม่ถึง (够不到) เลยหาข้ออ้าง (找借口) ว่ามันเปรี้ยว (酸的) ครับ!"
        },
        {
          prompt: "คำศัพท์ไฮไลต์ '放弃 (fàngqì)' แปลว่าอะไร?",
          options: ["กระโดด", "ยอมแพ้ / ล้มเลิก", "สดใหม่", "ผิดหวัง"],
          answer: 1,
          explainTh: "放弃 (fàngqì) = ยอมแพ้ / ล้มเลิก (不要放弃 = อย่ายอมแพ้!)"
        },
        {
          prompt: "คำว่า '甜 (tián)' และ '酸 (suān)' แปลว่าอะไรตามลำดับ?",
          options: ["เค็ม และ เผ็ด", "หวาน และ เปรี้ยว", "ขม และ หวาน", "ร้อน และ เย็น"],
          answer: 1,
          explainTh: "甜 (tián) = หวาน | 酸 (suān) = เปรี้ยว ครับ!"
        }
      ]
    },

    // =========================================================================
    // FABLE 6 (ZH): 蚂蚁和蚱蜢 (มดกับตั๊กแตน ฉบับจีนกลาง • 14 lines + Pinyin)
    // =========================================================================
    {
      id: "fable-zh-ant-grasshopper",
      lang: "zh",
      level: "HSK 2–3 • จีนกลาง",
      duration: "~1.5 นาที • 14 ประโยค",
      accent: "#D97706",
      cover: "assets/fables/ant-1.jpg?v=105",
      titleEn: "蚂蚁和蚱蜢 (Mǎyǐ hé Zhàměng)",
      titleTh: "มดกับตั๊กแตน (ฉบับจีนกลาง)",
      subtitle: "ตอนเต็ม 14 ประโยคพร้อมพินอิน 4 วรรณยุกต์ — ฝึกศัพท์ฤดูกาล การเตรียมพร้อม และมิตรภาพ",
      moralEn: "今天做好准备，明天才不怕困难。",
      moralTh: "เตรียมพร้อมให้ดีตั้งแต่วันนี้ วันพรุ่งนี้จึงไม่กลัวอุปสรรค",
      scenes: [
        {
          sceneNum: 1,
          title: "ฉากที่ 1 • ฤดูร้อนของมดขยัน (勤劳的夏天)",
          image: "assets/fables/ant-1.jpg?v=105",
          motion: "pan-right",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "温暖的夏天里，一只[[勤劳]]的小[[蚂蚁]]每天都在搬运粮食。", pinyin: "Wēnnuǎn de xiàtiān lǐ, yì zhī qínláo de xiǎo mǎyǐ měitiān dōu zài bānyùn liángshi.", th: "ในฤดูร้อนอันอบอุ่น มดน้อยผู้ขยันขันแข็งขนย้ายเสบียงอาหารทุกวัน" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "旁边的绿蚱蜢却躺在草叶上，开心地拉着小提琴。", pinyin: "Pángbiān de lǜ zhàměng què tǎng zài cǎoyè shàng, kāixīn de lāzhe xiǎotíqín.", th: "ส่วนตั๊กแตนสีเขียวข้างๆ กลับนอนเอกเขนกบนใบหญ้า สีไวโอลินอย่างมีความสุข" },
            { speaker: "ตั๊กแตน", voice: "male", text: "“小蚂蚁，天气这么好，别忙了，快来一起[[唱歌]]玩耍吧！”", pinyin: "“Xiǎo mǎyǐ, tiānqì zhème hǎo, bié máng le, kuài lái yìqǐ chànggē wánshuǎ ba!”", th: "“เจ้ามดน้อย อากาศดีขนาดนี้เลิกยุ่งเถอะ มาเล่นและร้องเพลงด้วยกันเร็ว!”" },
            { speaker: "มด", voice: "female", text: "“我正在为[[冬天]][[准备]]食物呢，你也应该早点存一些。”", pinyin: "“Wǒ zhèngzài wèi dōngtiān zhǔnbèi shíwù ne, nǐ yě yīnggāi zǎodiǎn cún yìxiē.”", th: "“ฉันกำลังเตรียมอาหารไว้สำหรับฤดูหนาวอยู่นะ นายเองก็ควรรีบเก็บสะสมไว้บ้าง”" },
            { speaker: "ตั๊กแตน", voice: "male", text: "“冬天还早着呢，现在享受阳光最重要！”", pinyin: "“Dōngtiān hái zǎozhe ne, xiànzài xiǎngshòu yángguāng zuì zhòngyào!”", th: "“ฤดูหนาวยังอีกนาน ตอนนี้รับแสงแดดให้สบายใจสำคัญที่สุด!”" }
          ]
        },
        {
          sceneNum: 2,
          title: "ฉากที่ 2 • หิมะตกหนักในฤดูหนาว (寒冷的冬天)",
          image: "assets/fables/ant-2.jpg?v=105",
          motion: "zoom-in",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "转眼间，大雪纷飞，[[寒冷]]的冬天真的来到了。", pinyin: "Zhuǎnyǎnjiān, dàxuě fēnfēi, hánlěng de dōngtiān zhēnde láidào le.", th: "เพียงชั่วพริบตา หิมะก็โปรยปรายลงมา ฤดูหนาวอันหนาวเหน็บมาถึงจริงๆ แล้ว" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "草地上盖满了白雪，蚱蜢到处找也找不到一点吃的。", pinyin: "Cǎodì shàng gàimǎn le báixuě, zhàměng dàochù zhǎo yě zhǎo bú dào yìdiǎn chī de.", th: "ทุ่งหญ้าปกคลุมด้วยหิมะขาวโพลน ตั๊กแตนหาไปทั่วก็ไม่เจอของกินเลยแม้แต่นิดเดียว" },
            { speaker: "ตั๊กแตน", voice: "male", text: "“好冷啊，我真[[后悔]]夏天没有听蚂蚁的话……”", pinyin: "“Hǎo lěng a, wǒ zhēn hòuhuǐ xiàtiān méiyǒu tīng mǎyǐ de huà……”", th: "“หนาวจังเลย ฉันเสียใจจริงๆ ที่ฤดูร้อนไม่เชื่อคำพูดของมด...”" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "他看见蚂蚁的小木门里透出温暖的灯光，便轻轻敲了敲门。", pinyin: "Tā kànjiàn mǎyǐ de xiǎo mùmén lǐ tòuchū wēnnuǎn de dēngguāng, biàn qīngqīng qiāo le qiāo mén.", th: "เขาเห็นแสงไฟอบอุ่นลอดออกมาจากประตูไม้เล็กๆ ของมด จึงค่อยๆ เคาะประตูเบาๆ" }
          ]
        },
        {
          sceneNum: 3,
          title: "ฉากที่ 3 • ซุปร้อนและน้ำใจเพื่อน (温暖的友谊)",
          image: "assets/fables/ant-3.jpg?v=105",
          motion: "pan-left",
          lines: [
            { speaker: "ผู้เล่า", voice: "narrator", text: "[[善良]]的小蚂蚁立刻打开门，请发抖的蚱蜢进屋烤火。", pinyin: "Shànliáng de xiǎo mǎyǐ lìkè dǎkāi mén, qǐng fādǒu de zhàměng jìnwū kǎohuǒ.", th: "มดน้อยผู้ใจดีรีบเปิดประตูทันที ชวนตั๊กแตนที่กำลังตัวสั่นเข้ามาผิงไฟในบ้าน" },
            { speaker: "มด", voice: "female", text: "“快喝碗热汤暖暖身子吧，好朋友就是要互相[[帮助]]。”", pinyin: "“Kuài hē wǎn rètāng nuǎnnuǎn shēnzi ba, hǎo péngyou jiùshì yào hùxiāng bāngzhù.”", th: "“รีบดื่มซุปร้อนๆ ให้อุ่นร่างกายก่อนนะ เพื่อนที่ดีก็ต้องช่วยเหลือซึ่งกันและกัน”" },
            { speaker: "ตั๊กแตน", voice: "male", text: "“太[[感谢]]你了！明年夏天我一定和你一起努力工作！”", pinyin: "“Tài gǎnxiè nǐ le! Míngnián xiàtiān wǒ yídìng hé nǐ yìqǐ nǔlì gōngzuò!”", th: "“ขอบคุณนายมากจริงๆ! ฤดูร้อนปีหน้าฉันจะตั้งใจทำงานคู่กับนายแน่นอน!”" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "小屋里充满了温暖和笑声，两只小虫成了最好的朋友。", pinyin: "Xiǎowū lǐ chōngmǎn le wēnnuǎn hé xiàoshēng, liǎng zhī xiǎochóng chéng le zuì hǎo de péngyou.", th: "บ้านหลังน้อยอบอวลไปด้วยความอบอุ่นและเสียงหัวเราะ แมลงน้อยทั้งสองกลายเป็นเพื่อนรักกัน" },
            { speaker: "ผู้เล่า", voice: "narrator", text: "有[[计划]]地生活，才能在任何季节都过得安心快乐。", pinyin: "Yǒu jìhuà de shēnghuó, cái néng zài rènhé jìjié dōu guò de ānxīn kuàilè.", th: "การใช้ชีวิตอย่างมีแผนการ จึงจะทำให้ใช้ชีวิตได้อย่างอุ่นใจและมีความสุขในทุกฤดูกาล" }
          ]
        }
      ],
      vocab: [
        { word: "勤劳", pos: "adj", pinyin: "qínláo", phoneticTh: "ฉิน-เหลา", meaningTh: "ขยันขันแข็ง", tip: "คำชมคนทำงานเก่งในภาษาจีน" },
        { word: "蚂蚁", pos: "noun", pinyin: "mǎyǐ", phoneticTh: "หม่า-อี่", meaningTh: "มด", tip: "ตัวอักษรทั้งสองมีหมวดนำ 虫 (แมลง)" },
        { word: "唱歌", pos: "verb", pinyin: "chànggē", phoneticTh: "ชั่ง-เกอ", meaningTh: "ร้องเพลง", tip: "คำหลัก HSK 2 ที่ใช้บ่อยมาก" },
        { word: "冬天", pos: "noun", pinyin: "dōngtiān", phoneticTh: "ตง-เทียน", meaningTh: "ฤดูหนาว", tip: "夏天 (ร้อน) / 冬天 (หนาว)" },
        { word: "准备", pos: "verb", pinyin: "zhǔnbèi", phoneticTh: "จุ่น-เป้ย", meaningTh: "เตรียมพร้อม", tip: "คำออกสอบบ่อยใน HSK 2–3!" },
        { word: "寒冷", pos: "adj", pinyin: "hánlěng", phoneticTh: "หาน-เหลิ่ง", meaningTh: "หนาวเหน็บ / หนาวจัด", tip: "แรงกว่า 冷 (หนาว) ทั่วไป" },
        { word: "后悔", pos: "verb", pinyin: "hòuhuǐ", phoneticTh: "โฮ่ว-หุ่ย", meaningTh: "เสียใจภายหลัง", tip: "真后悔 = เสียใจจริงๆ ที่ทำไป" },
        { word: "善良", pos: "adj", pinyin: "shànliáng", phoneticTh: "ซั่น-เหลียง", meaningTh: "ใจดี / มีจิตใจงดงาม", tip: "ใช้ชมคนที่มีน้ำใจดีมาก" },
        { word: "帮助", pos: "verb", pinyin: "bāngzhù", phoneticTh: "ปัง-จู้", meaningTh: "ช่วยเหลือ", tip: "互相帮助 = ช่วยเหลือซึ่งกันและกัน" },
        { word: "感谢", pos: "verb", pinyin: "gǎnxiè", phoneticTh: "กั่น-เซี่ย", meaningTh: "ขอบคุณอย่างซาบซึ้ง", tip: "สุภาพและซาบซึ้งกว่า 谢谢" },
        { word: "计划", pos: "noun", pinyin: "jìhuà", phoneticTh: "จี้-ฮว่า", meaningTh: "แผนการ / การวางแผน", tip: "有计划 = มีการวางแผน" }
      ],
      quiz: [
        {
          prompt: "ในเรื่องภาษาจีน มดกำลังทำอะไรในฤดูร้อน?",
          options: ["睡觉 (นอนหลับ)", "为冬天准备食物 (เตรียมอาหารสำหรับฤดูหนาว)", "唱歌 (ร้องเพลง)", "吃葡萄 (กินองุ่น)"],
          answer: 1,
          explainTh: "มดกำลัง 为冬天准备食物 (เตรียมอาหารสำหรับฤดูหนาว) ครับ!"
        },
        {
          prompt: "คำศัพท์ไฮไลต์ '后悔 (hòuhuǐ)' ที่ตั๊กแตนพูดในฤดูหนาวแปลว่าอะไร?",
          options: ["ดีใจมาก", "เสียใจภายหลัง", "ใจดี", "ขยัน"],
          answer: 1,
          explainTh: "后悔 (hòuhuǐ) = เสียใจภายหลังที่ไม่ได้ทำ/ทำบางสิ่งครับ!"
        },
        {
          prompt: "คำว่า '互相帮助 (hùxiāng bāngzhù)' ที่มดพูดหมายถึงอะไร?",
          options: ["แข่งขันกัน", "ช่วยเหลือซึ่งกันและกัน", "เล่นดนตรีด้วยกัน", "แบ่งฤดูกาล"],
          answer: 1,
          explainTh: "互相帮助 = ช่วยเหลือซึ่งกันและกัน เป็นสำนวนจีนยอดนิยมครับ!"
        }
      ]
    }
  ];
})();
