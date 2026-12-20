(function () {
  window.LINGO_DATA = window.LINGO_DATA || {};
  window.LINGO_DATA.GRAMMAR_STAGES = (window.LINGO_DATA.GRAMMAR_STAGES || []).concat([
    // =========================================================================
    // TRACK 2: ศิลปะการขยายประโยค & เรียงคำไม่เหมือนไทย (order 6..11, 72 exercises)
    // =========================================================================
    {
      id: "grammar-S9",
      order: 6,
      track: 2,
      title: "ด่านที่ 6: คำนำหน้านาม (a, an, the) & เอกพจน์-พหูพจน์",
      subtitle: "คำนามนับได้ 1 ชิ้นห้ามอยู่ลอยๆ รู้จัก a / an / the และวิธีเติม -s/-es",
      color: "#0891B2",
      teach: {
        title: "วาง a / an / the หน้าคำนามและหน้าคำขยายให้ถูกตำแหน่ง",
        formulaBlocks: [
          { role: "s", label: "S + V", example: "I bought" },
          { role: "aux", label: "a / an / the", example: "an" },
          { role: "adj", label: "คำขยาย (ถ้ามี)", example: "orange" },
          { role: "o", label: "คำนาม 1 ชิ้น", example: "umbrella" }
        ],
        rule: "ภาษาไทยพูด <em>'ฉันมีรถ'</em> หรือ <em>'ฉันกินแอปเปิล'</em> ได้เลย แต่ภาษาอังกฤษ <strong>คำนามนับได้ 1 ชิ้นห้ามอยู่ลอยๆ!</strong><br>• <strong>1) <code>a</code> vs <code>an</code> (หนึ่งชิ้น ไม่เจาะจง):</strong> ดูจาก <strong>เสียงแรก</strong> ของคำที่อยู่ติดกัน!<br>- ใช้ <code>an</code> หน้าเสียงสระ อ/แอ/เอ/อิ/ออ เช่น <code>an apple</code>, <code>an hour</code> (ตัว h ใบ้!), <code>an old car</code><br>- ใช้ <code>a</code> หน้าเสียงพยัญชนะ เช่น <code>a book</code>, <code>a university</code> (ออกเสียง 'ยู')<br>• <strong>2) <code>the</code> (ชี้เฉพาะ / ทั้งคู่รู้กัน / มีอันเดียว):</strong> เช่น <code>the sun</code>, <code>the door</code>, <code>the book I bought</code><br>• <strong>3) หลายชิ้น (พหูพจน์):</strong> ไม่ใส่ <code>a/an</code> แล้วเติม <code>-s/-es</code> เช่น <code>two books</code>, <code>three boxes</code>",
        thVsEn: [
          {
            thaiLiteral: "ฉันมีรถ (ไม่มีคำนำหน้า)",
            wrongEn: "I have car.",
            rightEn: "I have a car.",
            why: "car เป็นคำนามนับได้ 1 คัน ต้องมี a / an / the หรือ my นำหน้าเสมอ"
          },
          {
            thaiLiteral: "1 ชั่วโมง (ดูตัวสะกด h ไม่ดูเสียง)",
            wrongEn: "a hour",
            rightEn: "an hour",
            why: "hour ไม่ออกเสียง h จึงขึ้นต้นด้วยเสียงสระ 'เอา-เออร์' ต้องใช้ an"
          },
          {
            thaiLiteral: "บ้านหลังใหญ่ 1 หลัง",
            wrongEn: "big a house",
            rightEn: "a big house",
            why: "a / an / the ต้องวางหน้าสุดของกลุ่มคำขยายและคำนาม"
          }
        ],
        traps: [
          "ใช้ a/an ตาม 'เสียง' ไม่ใช่แค่ตัวอักษรแรก: an hour (เสียงสระ) vs a university (เสียง ย/y)",
          "ถ้ามีคำขยายคั่นหน้าคำนาม ต้องดูเสียงของ 'คำขยาย' เช่น 'an apple' แต่เป็น 'a red apple'",
          "ห้ามใช้ a/an กับคำนามพหูพจน์หรือคำนามนับไม่ได้ เช่น ห้ามพูด 'a water' หรือ 'a books'"
        ],
        table: [
          ["คำนำหน้า", "เมื่อไรใช้", "ตัวอย่าง"],
          ["a", "1 ชิ้น + ขึ้นต้นเสียงพยัญชนะ", "a pen, a red apple, a university"],
          ["an", "1 ชิ้น + ขึ้นต้นเสียงสระ", "an egg, an umbrella, an hour"],
          ["the", "ชี้เฉพาะ / เคยพูดแล้ว / มีสิ่งเดียว", "the sun, the station, the red bag"],
          ["(ไม่ใส่) + s/es", "พูดถึงหลายชิ้นทั่วไป", "apples, books, dogs"]
        ],
        vocabList: [
          { word: "Apple", phonetic: "แอพ-เพิล", meaning: "แอปเปิล" },
          { word: "Umbrella", phonetic: "อัม-เบรล-ละ", meaning: "ร่ม" },
          { word: "Hour", phonetic: "เอา-เออร์", meaning: "ชั่วโมง (h ไม่ออกเสียง)" },
          { word: "University", phonetic: "ยู-นิ-เวอร์-ซิ-ตี้", meaning: "มหาวิทยาลัย" },
          { word: "Sun", phonetic: "ซัน", meaning: "พระอาทิตย์ (ใช้ the)" },
          { word: "Box", phonetic: "บ็อกซ์", meaning: "กล่อง (พหูพจน์ boxes)" },
          { word: "Open", phonetic: "โอ-เพิน", meaning: "เปิด" },
          { word: "Door", phonetic: "ดอร์", meaning: "ประตู" }
        ],
        examples: [
          { en: "I eat an apple every morning.", th: "ฉันกินแอปเปิลหนึ่งลูกทุกเช้า", sit: "ใช้ an หน้าเสียงสระ" },
          { en: "Wait for me for an hour.", th: "รอฉันหนึ่งชั่วโมงนะ", sit: "hour ออกเสียงขึ้นต้นด้วยสระ" },
          { en: "Please close the door.", th: "กรุณาปิดประตูบานนั้นด้วย", sit: "ทั้งสองฝ่ายรู้ว่าประตูบานไหน ใช้ the" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "เลือก a หรือ an ให้ตรงกับเสียงแรก",
          q: "I need ____ umbrella because it is raining.",
          qTh: "umbrella ออกเสียง 'อัม-เบรล-ละ' (เสียงสระ)",
          options: ["a", "an", "the", "ไม่ต้องใส่"],
          answer: 1,
          explain: "umbrella ขึ้นต้นด้วยเสียงสระ จึงต้องใช้ 'an'"
        },
        {
          type: "grammar-mc",
          sit: "ระวังคำที่ตัว h ไม่ออกเสียง",
          q: "The movie starts in ____ hour.",
          qTh: "hour อ่านว่า 'เอา-เออร์'",
          options: ["a", "an", "two", "many"],
          answer: 1,
          explain: "hour มีตัว h ใบ้ ขึ้นต้นด้วยเสียงสระ ต้องใช้ 'an hour'"
        },
        {
          type: "grammar-mc",
          sit: "เลือก a/an เมื่อมีคำขยายมาคั่นหน้าคำนาม",
          q: "She eats ____ red apple after lunch.",
          qTh: "คำที่อยู่ติดช่องว่างคือ 'red' (เสียง ร/r)",
          options: ["an", "a", "many", "ไม่ต้องใส่"],
          answer: 1,
          explain: "ดูเสียงของคำที่อยู่ติดกับ a/an คือ 'red' (เสียงพยัญชนะ) จึงใช้ 'a red apple'"
        },
        {
          type: "grammar-mc",
          sit: "แก้กับดักคำนาม 1 ชิ้นอยู่ลอยๆ",
          q: "ข้อใดแต่งประโยค 'เขามีรถ 1 คัน' ได้ถูกต้อง?",
          qTh: "car เป็นคำนามนับได้เอกพจน์",
          options: ["He has car.", "He has a car.", "He have a car.", "He has an car."],
          answer: 1,
          explain: "He ใช้ has และต้องมี 'a' หน้าคำนาม car 1 คัน"
        },
        {
          type: "grammar-mc",
          sit: "พูดถึงสิ่งที่มีอยู่สิ่งเดียวในโลก",
          q: "Look at ____ moon tonight. It is so bright!",
          qTh: "ดวงจันทร์มีเพียงดวงเดียว",
          options: ["a", "an", "the", "some"],
          answer: 2,
          explain: "สิ่งที่มีสิ่งเดียวในโลก (the sun, the moon, the sky) ใช้ 'the' เสมอ"
        },
        {
          type: "grammar-mc",
          sit: "ระวังคำที่ขึ้นต้นด้วย u แต่ออกเสียง 'ยู'",
          q: "He studies at ____ university in Chiang Mai.",
          qTh: "university ออกเสียง 'ยู-' (เสียงพยัญชนะ y)",
          options: ["an", "a", "the a", "any"],
          answer: 1,
          explain: "university ขึ้นต้นด้วยเสียงพยัญชนะ 'ย' จึงใช้ 'a university'"
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "have", "a", "car"],
            distractors: ["an", "cars"],
            th: "ฉันมีรถหนึ่งคัน",
            pattern: "S (I) + V (have) + a + O (car)",
            explain: "ต้องมี 'a' นำหน้าคำนามนับได้ 1 ชิ้น"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Please", "open", "the", "door"],
            distractors: ["an", "doors"],
            th: "กรุณาเปิดประตู",
            pattern: "Please + V (open) + the + O (door)",
            explain: "ชี้เฉพาะประตูบานนั้น ใช้ 'the door'"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "eats", "an", "orange", "every", "day"],
            distractors: ["a", "eat"],
            th: "เธอกินส้มหนึ่งลูกทุกวัน",
            pattern: "She + eats + an orange + every day",
            explain: "orange ขึ้นต้นด้วยเสียงสระ ใช้ 'an' นำหน้า"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "bought", "a", "red", "apple", "today"],
            distractors: ["an", "apples"],
            th: "วันนี้ฉันซื้อแอปเปิลสีแดงหนึ่งลูก",
            pattern: "I + bought + a + red + apple + today",
            explain: "มี red มาคั่นจึงใช้ 'a' ตามเสียง r ของ red"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "waited", "for", "an", "hour", "outside"],
            distractors: ["a", "hours"],
            th: "พวกเรารออยู่ข้างนอกเป็นเวลาหนึ่งชั่วโมง",
            pattern: "We + waited + for an hour + outside",
            explain: "hour ไม่ออกเสียง h จึงใช้ 'an hour'"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["There", "are", "three", "big", "boxes", "on", "the", "table"],
            distractors: ["a", "box", "is"],
            th: "มีกล่องใบใหญ่สามใบบนโต๊ะ",
            pattern: "There are + three big boxes + on the table",
            explain: "3 ใบเป็นพหูพจน์ ไม่ใช้ a และเติม -es ที่ boxes"
          }
        }
      ]
    },
    {
      id: "grammar-WO3",
      order: 7,
      track: 2,
      title: "ด่านที่ 7: แสดงความเป็นเจ้าของ (My / Your / 's สลับหัวท้ายกับไทย!)",
      subtitle: "ไทยพูด 'รถของเพื่อนฉัน' แต่อังกฤษสลับเป็น 'my friend's car'",
      color: "#7C3AED",
      teach: {
        title: "สูตรสลับหัวท้ายเวลาพูดว่า 'ของใคร'",
        formulaBlocks: [
          { role: "s", label: "เจ้าของ (มาก่อน!)", example: "my friend's / Lisa's" },
          { role: "adj", label: "คำขยาย (ถ้ามี)", example: "new / red" },
          { role: "o", label: "สิ่งของ (อยู่หลัง!)", example: "car / bag" }
        ],
        rule: "เวลาแสดงความเป็นเจ้าของ ภาษาอังกฤษเรียง <strong>กลับด้านกับภาษาไทย</strong>:<br>• <strong>1) คำสรรพนามแสดงเจ้าของ (วางหน้าคำนาม):</strong> <code>my</code> (ของฉัน), <code>your</code> (ของคุณ), <code>our</code> (ของเรา), <code>their</code> (ของเขาหลายคน), <code>his</code> (ของเขาชาย), <code>her</code> (ของเธอหญิง), <code>its</code> (ของมัน)<br>• <strong>2) ใช้ <code>'s</code> กับคน/สัตว์:</strong> <code>[เจ้าของ]'s + [สิ่งของ]</code> เช่น <code>Lisa's bag</code> (กระเป๋าของลิซ่า), <code>my friend's car</code> (รถของเพื่อนฉัน)<br>• <strong>3) ใช้ <code>of</code> กับสิ่งของ/สถานที่:</strong> เช่น <code>the door of the room</code> (ประตูของห้อง)",
        thVsEn: [
          {
            thaiLiteral: "รถ ของ เพื่อน ฉัน",
            wrongEn: "car of friend my",
            rightEn: "my friend's car",
            why: "เอาเจ้าของ (my friend) + 's วางไว้ 'หน้า' สิ่งของ (car)"
          },
          {
            thaiLiteral: "ใส่ the คู่กับ my",
            wrongEn: "the my new phone",
            rightEn: "my new phone",
            why: "ห้ามวาง the/a ซ้อนกับ my/your/his/her เลือกใช้อย่างใดอย่างหนึ่งเท่านั้น"
          }
        ],
        traps: [
          "ห้ามใช้ 'the my bag' หรือ 'a her car' ซ้อนกันเด็ดขาด",
          "อย่าสับสน its (ของมัน ไม่มี ') กับ it's (ย่อมาจาก it is)",
          "ถ้าเจ้าของเป็นพหูพจน์ที่ลงท้าย -s อยู่แล้ว (เช่น parents) เติมแค่ ' หลัง s → my parents' house"
        ],
        table: [
          ["ประธาน", "แสดงเจ้าของ (วางหน้านาม)", "ตัวอย่าง"],
          ["I", "my (ของฉัน)", "my phone"],
          ["You", "your (ของคุณ)", "your bag"],
          ["He", "his (ของเขาชาย)", "his bike"],
          ["She", "her (ของเธอหญิง)", "her dress"],
          ["We", "our (ของเรา)", "our team"],
          ["They", "their (ของพวกเขา)", "their house"],
          ["It", "its (ของมัน)", "its tail"]
        ],
        vocabList: [
          { word: "My", phonetic: "มาย", meaning: "ของฉัน" },
          { word: "Your", phonetic: "ยัวร์", meaning: "ของคุณ" },
          { word: "His", phonetic: "ฮิส", meaning: "ของเขา (ชาย)" },
          { word: "Her", phonetic: "เฮอร์", meaning: "ของเธอ (หญิง)" },
          { word: "Our", phonetic: "อาว-เออร์", meaning: "ของเรา" },
          { word: "Their", phonetic: "แดร์", meaning: "ของพวกเขา" },
          { word: "Phone", phonetic: "โฟน", meaning: "โทรศัพท์" },
          { word: "Room", phonetic: "รูม", meaning: "ห้อง" }
        ],
        examples: [
          { en: "This is my new phone.", th: "นี่คือโทรศัพท์ใหม่ของฉัน", sit: "my + คำขยาย + นาม" },
          { en: "Lisa's bag is on the chair.", th: "กระเป๋าของลิซ่าอยู่บนเก้าอี้", sit: "ชื่อคน + 's + นาม" },
          { en: "I visited my friend's house.", th: "ฉันไปเที่ยวบ้านของเพื่อนฉัน", sit: "เรียงเจ้าของมาก่อนสิ่งของ" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "อยากพูดว่า 'กระเป๋าของลิซ่า'",
          q: "ข้อใดเรียงลำดับความเป็นเจ้าของถูกต้อง?",
          qTh: "เอาชื่อเจ้าของ + 's ไว้หน้าสิ่งของ",
          options: ["bag Lisa's", "Lisa bag", "Lisa's bag", "the bag Lisa"],
          answer: 2,
          explain: "ภาษาอังกฤษเรียง [เจ้าของ]'s + [สิ่งของ] → Lisa's bag"
        },
        {
          type: "grammar-mc",
          sit: "ระวังอย่าใช้ the หรือ a ซ้อนกับ my",
          q: "ข้อใดพูดว่า 'โทรศัพท์ใหม่ของฉัน' ถูกต้อง?",
          qTh: "ห้ามใส่ the คู่กับ my",
          options: ["the my new phone", "my phone new", "my new phone", "a my phone new"],
          answer: 2,
          explain: "วาง my หน้าคำขยาย new และนาม phone โดยไม่ใส่ the/a ซ้อน"
        },
        {
          type: "grammar-mc",
          sit: "เลือกคำแสดงเจ้าของให้ตรงกับ 'พวกเขา'",
          q: "Tom and Ann love ____ new house.",
          qTh: "ทอมและแอน (หลายคน) รักบ้านหลังใหม่ของพวกเขา",
          options: ["his", "her", "their", "our"],
          answer: 2,
          explain: "เจ้าของคือ Tom and Ann (They) คำแสดงเจ้าของคือ 'their'"
        },
        {
          type: "grammar-mc",
          sit: "แยกให้ออกระหว่าง its กับ it's",
          q: "The cat is eating ____ dinner.",
          qTh: "แมวกำลังกินอาหารเย็น 'ของมัน'",
          options: ["it's", "its", "his's", "the its"],
          answer: 1,
          explain: "'its' (ไม่มี ') แปลว่า 'ของมัน' ส่วน 'it's' ย่อจาก it is"
        },
        {
          type: "grammar-mc",
          sit: "ใช้ความเป็นเจ้าของกับสิ่งของ (ประตูของห้อง)",
          q: "Please close ____.",
          qTh: "กรุณาปิดประตูของห้องนี้",
          options: ["the room's door of", "the door of the room", "room door of the", "door the room"],
          answer: 1,
          explain: "กับสิ่งของนิยมใช้โครงสร้าง 'the [ส่วน] of the [สิ่งหลัก]' → the door of the room"
        },
        {
          type: "grammar-mc",
          sit: "เจ้าของที่เป็นชื่อคน + คำขยาย",
          q: "I borrowed ____ umbrella.",
          qTh: "ฉันยืมร่มสีฟ้าของพี่ชายฉัน",
          options: ["my brother blue's", "blue my brother's", "my brother's blue", "the my brother blue"],
          answer: 2,
          explain: "วางเจ้าของ (my brother's) มาก่อนคำขยาย (blue) และนาม (umbrella)"
        },
        {
          type: "sentence",
          sentence: {
            words: ["This", "is", "my", "new", "phone"],
            distractors: ["the", "me"],
            th: "นี่คือโทรศัพท์เครื่องใหม่ของฉัน",
            pattern: "This is + my + new + phone",
            explain: "my มาก่อนคำขยาย new แล้วค่อยตามด้วยคำนาม phone"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Lisa's", "bag", "is", "very", "cute"],
            distractors: ["Lisa", "are"],
            th: "กระเป๋าของลิซ่าน่ารักมาก",
            pattern: "Lisa's bag + is + very cute",
            explain: "เจ้าของ Lisa's วางหน้า bag เสมอ"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "visited", "our", "parents'", "house"],
            distractors: ["us", "the"],
            th: "พวกเราไปเยี่ยมบ้านพ่อแม่ของเรา",
            pattern: "We + visited + our parents' house",
            explain: "parents ลงท้าย -s อยู่แล้วจึงเติมแค่ ' ต่อท้าย"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["My", "friend's", "car", "is", "parked", "outside"],
            distractors: ["friend", "are"],
            th: "รถของเพื่อนฉันจอดอยู่ข้างนอก",
            pattern: "My friend's car + is parked + outside",
            explain: "สลับหลังมาหน้าจาก 'รถของเพื่อนฉัน' เป็น 'my friend's car'"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "forgot", "her", "keys", "in", "his", "car"],
            distractors: ["he", "him"],
            th: "เธอลืมกุญแจของเธอไว้ในรถของเขา",
            pattern: "She + forgot + her keys + in his car",
            explain: "ใช้ her หน้า keys และ his หน้า car เพราะเป็นคำแสดงเจ้าของทั้งคู่"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Please", "open", "the", "door", "of", "the", "room"],
            distractors: ["it's", "room's"],
            th: "กรุณาเปิดประตูของห้อง",
            pattern: "Please open + the door + of + the room",
            explain: "ใช้ของสิ่งของด้วยโครงสร้าง 'the + ส่วน + of + the + สิ่งหลัก'"
          }
        }
      ]
    },
    {
      id: "grammar-WO4",
      order: 8,
      track: 2,
      title: "ด่านที่ 8: คำกริยาวิเศษณ์ (Adverb) 3 แบบ — วางตรงไหนไม่ให้ผิด!",
      subtitle: "always วางไหน? well วางไหน? very วางไหน? แยก 3 ชนิดจบในด่านเดียว",
      color: "#BE123C",
      teach: {
        title: "ความลับของ Adverb: 3 ประเภทวางคนละตำแหน่ง!",
        formulaBlocks: [
          { role: "s", label: "ประธาน", example: "She" },
          { role: "adv", label: "ความถี่ (ก่อน V แท้)", example: "always" },
          { role: "v", label: "กริยา", example: "speaks" },
          { role: "o", label: "กรรม", example: "English" },
          { role: "adv", label: "อาการ (หลังกรรม!)", example: "well / slowly" }
        ],
        rule: "คนไทยมักงงว่าคำวิเศษณ์วางไว้ตรงไหน แค่แยกเป็น <strong>3 กลุ่ม</strong> นี้:<br>• <strong>1) ความถี่ (<code>always, usually, often, sometimes, never</code>):</strong> วาง <strong>หน้ากริยาแท้</strong> (<code>I always drink tea.</code>) แต่ถ้าเป็น <code>is/am/are</code> ให้วาง <strong>หลัง Be</strong> (<code>He is always late.</code>)<br>• <strong>2) อาการ/วิธีทำ (<code>well, slowly, carefully, fast, hard</code>):</strong> วาง <strong>หลังกรรม</strong> หรือหลังกริยา (<code>She speaks English well.</code> — ห้ามแทรกกลาง!)<br>• <strong>3) บอกระดับ (<code>very, really, too, quite</code>):</strong> วาง <strong>หน้า Adj / Adv</strong> (สลับกับไทย! ไทย: <em>'อร่อยมาก'</em> → อังกฤษ: <code>very delicious</code>)",
        thVsEn: [
          {
            thaiLiteral: "เธอพูดได้ดีภาษาอังกฤษ (แทรกกลาง)",
            wrongEn: "She speaks well English.",
            rightEn: "She speaks English well.",
            why: "ห้ามเอา Adverb (well) แทรกระหว่างกริยา (speaks) กับกรรม (English) ต้องไว้หลังกรรม!"
          },
          {
            thaiLiteral: "อาหารนี้อร่อยมาก (มากอยู่หลัง)",
            wrongEn: "This food is delicious very.",
            rightEn: "This food is very delicious.",
            why: "very / really ต้องวางไว้ 'หน้า' คำที่มันขยายเสมอ"
          },
          {
            thaiLiteral: "เขามักสาย (วางผิดหน้า is)",
            wrongEn: "He always is late.",
            rightEn: "He is always late.",
            why: "เมื่อกริยาเป็น is/am/are ต้องเอา always ไปไว้ 'หลัง' is/am/are"
          }
        ],
        traps: [
          "ห้ามพูด 'I like very much coffee.' ต้องพูด 'I like coffee very much.' (แยกกริยากับกรรมไม่ได้)",
          "คำว่า good (Adj) ใช้กับคำนาม แต่ well (Adv) ใช้กับกริยา → 'speaks English well'",
          "fast และ hard ไม่เติม -ly! ห้ามพูด 'fastly' หรือ 'hardly' (แปลว่าแทบจะไม่!)"
        ],
        table: [
          ["กลุ่ม Adverb", "คำที่พบบ่อย", "ตำแหน่งที่วาง"],
          ["ความถี่", "always, often, sometimes, never", "หน้ากริยาแท้ / หลัง is, am, are"],
          ["อาการ/วิธีทำ", "well, slowly, carefully, fast, hard", "หลังกรรม (หรือหลังกริยาถ้าไม่มีกรรม)"],
          ["บอกระดับ", "very, really, too, quite", "หน้าคำคุณศัพท์ (Adj) หรือ Adv"]
        ],
        vocabList: [
          { word: "Always", phonetic: "ออล-เวย์ส", meaning: "เสมอ / ตลอดเวลา" },
          { word: "Usually", phonetic: "ยู-ชัว-ลี่", meaning: "โดยปกติ / มักจะ" },
          { word: "Sometimes", phonetic: "ซัม-ไทมส์", meaning: "บางครั้ง" },
          { word: "Never", phonetic: "เนฟ-เวอร์", meaning: "ไม่เคย" },
          { word: "Well", phonetic: "เวล", meaning: "ได้ดี (Adv ของ good)" },
          { word: "Slowly", phonetic: "สโลว์-ลี่", meaning: "อย่างช้าๆ" },
          { word: "Carefully", phonetic: "แคร์-ฟุล-ลี่", meaning: "อย่างระมัดระวัง" },
          { word: "Really", phonetic: "เรียล-ลี่", meaning: "จริงๆ / มาก" }
        ],
        examples: [
          { en: "I usually wake up early.", th: "ปกติฉันตื่นเช้า", sit: "ความถี่วางหน้ากริยาแท้ wake up" },
          { en: "He is never late for work.", th: "เขาไม่เคยไปทำงานสาย", sit: "ความถี่วางหลัง is" },
          { en: "She speaks English very well.", th: "เธอพูดภาษาอังกฤษได้ดีมาก", sit: "วาง very well หลังกรรม English" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "วางคำบอกความถี่ 'always' ร่วมกับกริยาแท้",
          q: "ข้อใดวางคำว่า 'always' ได้ถูกตำแหน่ง?",
          qTh: "drink เป็นกริยาแท้",
          options: ["I drink always tea.", "I always drink tea.", "Always drink I tea.", "I drink tea always is."],
          answer: 1,
          explain: "Adverb บอกความถี่วางไว้ 'หน้า' กริยาแท้ → I always drink tea."
        },
        {
          type: "grammar-mc",
          sit: "วาง 'always' ร่วมกับ is / am / are",
          q: "My boss ____ late for meetings.",
          qTh: "เจ้านายของฉันมาประชุมสายเสมอ",
          options: ["always is", "is always", "always are", "late always is"],
          answer: 1,
          explain: "เมื่อกริยาเป็น is/am/are ต้องวาง always ไว้ 'หลัง' is → is always"
        },
        {
          type: "grammar-mc",
          sit: "ห้ามแทรก Adverb อาการระหว่างกริยากับกรรม!",
          q: "ข้อใดพูดว่า 'เธอพูดภาษาอังกฤษได้ดี' ถูกต้อง?",
          qTh: "วาง well ไว้หลังกรรม",
          options: ["She speaks well English.", "She well speaks English.", "She speaks English well.", "She speaks English good."],
          answer: 2,
          explain: "ต้องจบกริยา+กรรม (speaks English) ก่อน แล้วค่อยตามด้วย well"
        },
        {
          type: "grammar-mc",
          sit: "บอกระดับความมากน้อยด้วย very / really",
          q: "This Thai curry is ____.",
          qTh: "แกงไทยจานนี้อร่อยมาก (สลับข้างกับไทย)",
          options: ["delicious very", "very delicious", "very much delicious", "delicious really"],
          answer: 1,
          explain: "very / really ต้องวางไว้ 'หน้า' คำคุณศัพท์ → very delicious"
        },
        {
          type: "grammar-mc",
          sit: "วาง 'very much' ท้ายประโยค",
          q: "ข้อใดพูดว่า 'ฉันชอบกาแฟมาก' ได้ธรรมชาติที่สุด?",
          qTh: "ห้ามแยกกริยา like กับกรรม coffee",
          options: ["I like very much coffee.", "I very like coffee.", "I like coffee very much.", "I coffee like very much."],
          answer: 2,
          explain: "วาง 'very much' ไว้ท้ายประโยคหลังกรรม → I like coffee very much."
        },
        {
          type: "grammar-mc",
          sit: "ระวังคำว่า fast กับ hard (ไม่เติม -ly!)",
          q: "He drives very ____ on the highway.",
          qTh: "เขาขับรถเร็วมากบนทางด่วน",
          options: ["fastly", "fast", "fasting", "fasterly"],
          answer: 1,
          explain: "fast ใช้เป็น Adverb ได้เลย ห้ามเติม -ly (ไม่มีคำว่า fastly!)"
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "always", "drink", "coffee"],
            distractors: ["drinks", "am"],
            th: "ฉันดื่มกาแฟเสมอ",
            pattern: "S (I) + ความถี่ (always) + V (drink) + O (coffee)",
            explain: "วาง always ไว้หน้ากริยาแท้ drink"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["He", "is", "never", "late"],
            distractors: ["are", "not"],
            th: "เขาไม่เคยมาสาย",
            pattern: "S (He) + is + ความถี่ (never) + Adj (late)",
            explain: "เมื่อมี is ให้วาง never ไว้หลัง is"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "speaks", "English", "very", "well"],
            distractors: ["good", "speak"],
            th: "เธอพูดภาษาอังกฤษได้ดีมาก",
            pattern: "She + speaks + English + very well",
            explain: "very well เป็นก้อนอาการ วางหลังกรรม English"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Please", "speak", "slowly", "and", "clearly"],
            distractors: ["slow", "clear"],
            th: "กรุณาพูดอย่างช้าๆ และชัดเจน",
            pattern: "Please + V (speak) + อาการ (slowly and clearly)",
            explain: "ขยายกริยา speak ด้วย Adverb ลงท้าย -ly"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "really", "love", "this", "cold", "tea"],
            distractors: ["very", "loves"],
            th: "ฉันชอบชาเย็นแก้วนี้จริงๆ",
            pattern: "I + really + love + this cold tea",
            explain: "really วางหน้ากริยาแท้ love และ cold วางหน้า tea"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "usually", "drive", "carefully", "in", "the", "rain"],
            distractors: ["careful", "drives"],
            th: "ปกติพวกเราขับรถอย่างระมัดระวังตอนฝนตก",
            pattern: "We + usually + drive + carefully + in the rain",
            explain: "usually หน้ากริยา, carefully หลังกริยา, และ in the rain ท้ายสุด"
          }
        }
      ]
    },
    {
      id: "grammar-S10",
      order: 9,
      track: 2,
      title: "ด่านที่ 9: คำบุพบทที่ตั้ง เวลา & ทิศทาง (in, on, at, to, with, for)",
      subtitle: "วางคำบอกตำแหน่ง เวลา และปลายทางให้เป๊ะ ไม่ใช้สลับกัน",
      color: "#0F766E",
      teach: {
        title: "จำภาพง่ายๆ 6 คำบุพบทที่ใช้บ่อยที่สุด",
        formulaBlocks: [
          { role: "s", label: "S + V (+ O)", example: "I meet him" },
          { role: "prep", label: "บุพบท", example: "at / on / in / to" },
          { role: "adv", label: "สถานที่ / เวลา / ปลายทาง", example: "the cafe / Monday / 7 PM" }
        ],
        rule: "จำแบบพีระมิด 3 ระดับ (ใหญ่ → เล็ก) ใช้ได้ทั้ง <strong>เวลา</strong> และ <strong>สถานที่</strong>:<br>• <strong><code>in</code> (กว้างสุด / ข้างใน):</strong> ปี/เดือน/ช่วงวัน (<code>in 2026, in May, in the morning</code>) และ ประเทศ/เมือง/ข้างใน (<code>in Thailand, in Bangkok, in the bag</code>)<br>• <strong><code>on</code> (กลาง / พื้นผิว):</strong> วันในสัปดาห์/วันที่ (<code>on Monday, on May 5</code>) และ บนพื้นผิว/ถนน (<code>on the table, on Sukhumvit Road</code>)<br>• <strong><code>at</code> (เล็กสุด / จุดเป๊ะ):</strong> เวลาเป๊ะ (<code>at 8 AM, at noon, at night</code>) และ จุดสถานที่ (<code>at home, at work, at the station</code>)<br>• <strong><code>to</code></strong> (ปลายทาง: <code>go to work</code> — <strong>ยกเว้น <code>go home</code> ไม่มี <code>to</code>!</strong>), <strong><code>with</code></strong> (กับ/ด้วย), <strong><code>for</code></strong> (เพื่อ/ระยะเวลา)",
        thVsEn: [
          {
            thaiLiteral: "ฉันไปที่บ้าน (ใส่ to ตามไทย)",
            wrongEn: "I go to home.",
            rightEn: "I go home.",
            why: "home เมื่อบอกทิศทางไม่ต้องใส่ 'to' เด็ดขาด!"
          },
          {
            thaiLiteral: "เจอกันในวันจันทร์",
            wrongEn: "See you in Monday.",
            rightEn: "See you on Monday.",
            why: "วันในสัปดาห์ (Monday–Sunday) บังคับใช้ 'on' เสมอ"
          }
        ],
        traps: [
          "ห้ามพูด 'go to home' — ให้พูด 'go home' แต่ถ้าเป็นสถานที่อื่นใช้ 'go to work / go to school'",
          "ช่วงวัน: in the morning, in the afternoon, in the evening แต่กลางคืนใช้ 'at night'!",
          "ห้ามใช้ in/on/at หน้าคำว่า yesterday, today, tomorrow, every day (เช่น 'tomorrow' ไม่ใช่ 'on tomorrow')"
        ],
        table: [
          ["คำบุพบท", "เวลา", "สถานที่ / การใช้"],
          ["in", "เดือน, ปี, in the morning", "ประเทศ, เมือง, ข้างในกล่อง"],
          ["on", "วันจันทร์, วันที่ 10", "บนโต๊ะ, บนถนน, บนชั้น 2"],
          ["at", "7 โมง, at noon, at night", "at home, at work, at the bus stop"],
          ["to / with / for", "for two hours (ระยะเวลา)", "go to school, with friends, for you"]
        ],
        vocabList: [
          { word: "In", phonetic: "อิน", meaning: "ใน / เดือน / ปี" },
          { word: "On", phonetic: "ออน", meaning: "บน / วัน / วันที่" },
          { word: "At", phonetic: "แอท", meaning: "ที่จุด / เวลาเป๊ะ" },
          { word: "To", phonetic: "ทู", meaning: "ไปยัง (ปลายทาง)" },
          { word: "With", phonetic: "วิธ", meaning: "กับ / ด้วย" },
          { word: "For", phonetic: "ฟอร์", meaning: "สำหรับ / เป็นเวลา" },
          { word: "Monday", phonetic: "มัน-เดย์", meaning: "วันจันทร์" },
          { word: "Station", phonetic: "สเต-ชั่น", meaning: "สถานี" }
        ],
        examples: [
          { en: "I wake up at 7 AM.", th: "ฉันตื่นตอน 7 โมงเช้า", sit: "เวลาเป๊ะใช้ at" },
          { en: "We have a meeting on Monday.", th: "พวกเรามีประชุมวันจันทร์", sit: "วันในสัปดาห์ใช้ on" },
          { en: "I go home with my sister.", th: "ฉันกลับบ้านกับพี่สาว", sit: "go home ไม่มี to" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "นัดเวลาเป๊ะๆ กับเพื่อน",
          q: "Let's meet ____ 7:30 PM.",
          qTh: "เวลาเป๊ะๆ ใช้บุพบทตัวไหน?",
          options: ["in", "on", "at", "to"],
          answer: 2,
          explain: "เวลาเฉพาะเจาะจง (7:30 PM, noon) ใช้ 'at' เสมอ"
        },
        {
          type: "grammar-mc",
          sit: "นัดวันในสัปดาห์",
          q: "The class starts ____ Monday.",
          qTh: "วันจันทร์–อาทิตย์ ใช้บุพบทตัวไหน?",
          options: ["in", "on", "at", "for"],
          answer: 1,
          explain: "วันในสัปดาห์และวันที่ ใช้ 'on' → on Monday"
        },
        {
          type: "grammar-mc",
          sit: "พูดถึงเดือนหรือปี",
          q: "My birthday is ____ December.",
          qTh: "เดือนธันวาคม (ช่วงเวลากว้าง)",
          options: ["in", "on", "at", "with"],
          answer: 0,
          explain: "เดือนและปี ใช้ 'in' → in December"
        },
        {
          type: "grammar-mc",
          sit: "แก้กับดัก 'go to home'",
          q: "ข้อใดพูดว่า 'ฉันกำลังกลับบ้าน' ได้ถูกต้อง?",
          qTh: "จำข้อยกเว้นของคำว่า home",
          options: ["I go to home now.", "I am going home now.", "I go at home now.", "I go in home now."],
          answer: 1,
          explain: "ห้ามใส่ to หน้า home → I am going home now."
        },
        {
          type: "grammar-mc",
          sit: "บอกระยะเวลาที่ทำสิ่งใดสิ่งหนึ่ง",
          q: "I studied English ____ two hours.",
          qTh: "เป็นเวลา 2 ชั่วโมง",
          options: ["at", "to", "for", "on"],
          answer: 2,
          explain: "บอกระยะเวลาที่ต่อเนื่อง ใช้ 'for' → for two hours"
        },
        {
          type: "grammar-mc",
          sit: "จำข้อยกเว้นของช่วงเวลา 'กลางคืน'",
          q: "He usually reads ____ night.",
          qTh: "กลางคืนต่างจาก morning / afternoon",
          options: ["in", "on", "at", "to"],
          answer: 2,
          explain: "in the morning / afternoon / evening แต่กลางคืนใช้ 'at night' เสมอ"
        },
        {
          type: "sentence",
          sentence: {
            words: ["My", "keys", "are", "on", "the", "table"],
            distractors: ["in", "at"],
            th: "กุญแจของฉันอยู่บนโต๊ะ",
            pattern: "My keys + are + on the table",
            explain: "บนพื้นผิวของโต๊ะใช้ 'on'"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "go", "to", "work", "by", "train"],
            distractors: ["home", "at"],
            th: "ฉันไปทำงานโดยรถไฟ",
            pattern: "I + go to work + by train",
            explain: "ปลายทางที่ไม่ใช่ home ใช้ to work และยานพาหนะใช้ by train"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "will", "meet", "at", "the", "station"],
            distractors: ["on", "to"],
            th: "พวกเราจะเจอกันที่สถานี",
            pattern: "We + will meet + at the station",
            explain: "จุดสถานที่เฉพาะใช้ 'at the station'"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "lives", "in", "a", "small", "town"],
            distractors: ["on", "at"],
            th: "เธออาศัยอยู่ในเมืองเล็กๆ",
            pattern: "She + lives + in a small town",
            explain: "เมือง/ประเทศ ใช้ 'in' และวาง small หน้า town"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["The", "meeting", "is", "on", "Friday", "at", "ten"],
            distractors: ["in", "for"],
            th: "การประชุมมีวันศุกร์ตอนสิบโมง",
            pattern: "The meeting is + on Friday + at ten",
            explain: "วันใช้ on (on Friday) และเวลาเป๊ะใช้ at (at ten)"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "always", "go", "home", "with", "my", "friends"],
            distractors: ["to", "at", "in"],
            th: "ฉันกลับบ้านกับเพื่อนๆ เสมอ",
            pattern: "I + always + go home + with my friends",
            explain: "go home ไม่ต้องมี to แล้วต่อด้วยกับใคร 'with my friends'"
          }
        }
      ]
    },
    {
      id: "grammar-WO5",
      order: 10,
      track: 2,
      title: "ด่านที่ 10: สูตรทองท้ายประโยค M-P-T (อาการ → สถานที่ → เวลา)",
      subtitle: "เมื่อมีทั้ง 'ยังไง / ที่ไหน / เมื่อไร' วางเรียงยังไงให้เหมือนเจ้าของภาษา",
      color: "#059669",
      teach: {
        title: "สูตรจำทั้งชีวิตสำหรับประโยคยาว: S + V + O + M + P + T",
        formulaBlocks: [
          { role: "s", label: "S + V + O", example: "I study English" },
          { role: "adv", label: "M: อาการ (How?)", example: "quietly" },
          { role: "prep", label: "P: สถานที่ (Where?)", example: "at home" },
          { role: "adv", label: "T: เวลา (When?)", example: "every night" }
        ],
        rule: "เวลาจะแต่งประโยคยาวที่มีรายละเอียดครบ คนไทยมักงงว่าจะวางอะไรก่อนหลัง จำสูตร <strong>M-P-T</strong>:<br>• <strong>1) จบ S + V + O ก่อนเสมอ</strong> — ห้ามเอาสถานที่หรือเวลามาแทรกกลางระหว่างกริยากับกรรม!<br>• <strong>2) <code>M</code> (Manner = อย่างไร):</strong> <code>quietly, well, happily, carefully</code><br>• <strong>3) <code>P</code> (Place = ที่ไหน):</strong> <code>at home, in Bangkok, at the cafe</code><br>• <strong>4) <code>T</code> (Time = เมื่อไร):</strong> <code>every night, yesterday, at 8 PM</code><br>• <strong>ข้อยกเว้นยอดฮิต:</strong> สามารถย้าย <strong>เวลา (T)</strong> ไปขึ้นต้นประโยคได้เพื่อเน้น เช่น <code>Every night, I study English at home.</code>",
        thVsEn: [
          {
            thaiLiteral: "ฉันทุกวันกินข้าวที่บ้าน (เอาเวลาแทรก)",
            wrongEn: "I every day eat at home rice.",
            rightEn: "I eat rice at home every day.",
            why: "จบ S+V+O (I eat rice) ก่อน แล้วค่อยตามด้วย สถานที่ (at home) → เวลา (every day)"
          },
          {
            thaiLiteral: "เธออ่านหนังสือเมื่อวานที่ห้องสมุด (เวลาขึ้นก่อนสถานที่)",
            wrongEn: "She read a book yesterday at the library.",
            rightEn: "She read a book at the library yesterday.",
            why: "สูตรมาตรฐานอังกฤษคือ สถานที่ (at the library) มาก่อน เวลา (yesterday)"
          }
        ],
        traps: [
          "ห้ามแยกกริยาออกจากกรรมด้วยสถานที่หรือเวลา เช่น 'I eat at home rice' ผิด",
          "เรียงสถานที่ (Place) ก่อน เวลา (Time) เสมอเมื่ออยู่ท้ายประโยค",
          "ถ้าย้ายเวลาไปไว้ต้นประโยค (Yesterday, I...) ให้ใส่ลูกน้ำ (,) คั่นเบาๆ เพื่ออ่านง่าย"
        ],
        table: [
          ["ลำดับ", "คำถามช่วยเช็ก", "ตัวอย่าง"],
          ["S + V + O", "ใคร ทำอะไร กับอะไร?", "I study English"],
          ["M (Manner)", "ทำอย่างไร?", "quietly / hard"],
          ["P (Place)", "ทำที่ไหน?", "at the library"],
          ["T (Time)", "ทำเมื่อไร?", "every evening"]
        ],
        vocabList: [
          { word: "Quietly", phonetic: "ไคว-เอ็ท-ลี่", meaning: "อย่างเงียบๆ" },
          { word: "Library", phonetic: "ไล-บรารี่", meaning: "ห้องสมุด" },
          { word: "Evening", phonetic: "อีฟ-นิ่ง", meaning: "ตอนเย็น" },
          { word: "Park", phonetic: "พาร์ค", meaning: "สวนสาธารณะ" },
          { word: "Yesterday", phonetic: "เยส-เทอร์-เดย์", meaning: "เมื่อวาน" },
          { word: "Tonight", phonetic: "ทู-ไนท์", meaning: "คืนนี้" },
          { word: "Together", phonetic: "ทู-เก็ต-เดอร์", meaning: "ด้วยกัน" },
          { word: "Dinner", phonetic: "ดิน-เนอร์", meaning: "อาหารเย็น" }
        ],
        examples: [
          { en: "I eat dinner at home every night.", th: "ฉันกินข้าวเย็น (O) ที่บ้าน (P) ทุกคืน (T)", sit: "O → P → T" },
          { en: "She works hard at the office every day.", th: "เธอทำงานอย่างหนัก (M) ที่ออฟฟิศ (P) ทุกวัน (T)", sit: "ครบสูตร M → P → T" },
          { en: "Yesterday, we played football in the park.", th: "เมื่อวาน (T ขึ้นเน้นหน้า) พวกเราเตะบอลที่สวน (P)", sit: "ย้ายเวลามาขึ้นต้นประโยค" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "จำสูตร M-P-T ท้ายประโยค",
          q: "ส่วนใดต้องวางเรียงตามลำดับที่ท้ายประโยค?",
          qTh: "Manner / Place / Time",
          options: ["เวลา → สถานที่ → อาการ", "อาการ → สถานที่ → เวลา", "สถานที่ → อาการ → เวลา", "เวลา → อาการ → สถานที่"],
          answer: 1,
          explain: "สูตร M-P-T คือ อาการ (How) → สถานที่ (Where) → เวลา (When)"
        },
        {
          type: "grammar-mc",
          sit: "ห้ามแทรกสถานที่ระหว่างกริยากับกรรม",
          q: "ข้อใดเรียงประโยค 'ฉันกินข้าวที่บ้าน' ถูกต้อง?",
          qTh: "จบ S + V + O ก่อนเสมอ",
          options: ["I eat at home rice.", "I at home eat rice.", "I eat rice at home.", "At home rice I eat."],
          answer: 2,
          explain: "จบ 'I eat rice' ก่อน แล้วค่อยต่อสถานที่ 'at home'"
        },
        {
          type: "grammar-mc",
          sit: "เรียงสถานที่และเวลาท้ายประโยค",
          q: "ข้อใดเรียงประโยคได้เป็นธรรมชาติที่สุด?",
          qTh: "Place (ที่ไหน) มาก่อน Time (เมื่อไร)",
          options: ["We met yesterday at the cafe.", "We met at the cafe yesterday.", "We at the cafe yesterday met.", "Met we at the cafe yesterday."],
          answer: 1,
          explain: "สถานที่ 'at the cafe' มาก่อนเวลา 'yesterday'"
        },
        {
          type: "grammar-mc",
          sit: "ย้ายเวลาไปเน้นต้นประโยค",
          q: "ประโยคใดย้ายส่วนขยายไปวางต้นประโยคได้ถูกต้อง?",
          qTh: "Time (T) สามารถย้ายมาขึ้นต้นได้",
          options: ["At the cafe, we met.", "Every morning, I run in the park.", "Well, she English speaks.", "Rice, I at home eat."],
          answer: 1,
          explain: "เวลา (Every morning) สามารถขึ้นต้นประโยคได้ แล้วตามด้วย S + V + สถานที่"
        },
        {
          type: "grammar-mc",
          sit: "เรียงครบทั้ง M + P + T",
          q: "ข้อใดเรียง 'เธอทำงานหนักที่ออฟฟิศทุกวัน' ถูกหลัก?",
          qTh: "hard (M) → at the office (P) → every day (T)",
          options: ["She works every day hard at the office.", "She works at the office hard every day.", "She works hard at the office every day.", "She hard at the office works every day."],
          answer: 2,
          explain: "เรียงครบ M (hard) → P (at the office) → T (every day)"
        },
        {
          type: "grammar-mc",
          sit: "ตรวจตำแหน่งกรรมและสถานที่",
          q: "ฉันเรียนภาษาอังกฤษที่ห้องสมุดคืนนี้:",
          qTh: "I study ____.",
          options: ["at the library English tonight", "tonight English at the library", "English at the library tonight", "English tonight at the library"],
          answer: 2,
          explain: "กรรม (English) → สถานที่ (at the library) → เวลา (tonight)"
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "eat", "rice", "at", "home"],
            distractors: ["in", "eats"],
            th: "ฉันกินข้าวที่บ้าน",
            pattern: "I + eat + rice (O) + at home (P)",
            explain: "วางกรรม rice ติดกริยา eat แล้วค่อยตามด้วยสถานที่ at home"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["We", "met", "at", "the", "cafe", "yesterday"],
            distractors: ["on", "tomorrow"],
            th: "พวกเราเจอกันที่คาเฟ่เมื่อวาน",
            pattern: "We + met + at the cafe (P) + yesterday (T)",
            explain: "สถานที่ (at the cafe) มาก่อนเวลา (yesterday)"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "reads", "quietly", "in", "the", "library"],
            distractors: ["quiet", "read"],
            th: "เธออ่านหนังสืออย่างเงียบๆ ในห้องสมุด",
            pattern: "She + reads + quietly (M) + in the library (P)",
            explain: "อาการ (quietly) มาก่อนสถานที่ (in the library)"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["He", "works", "hard", "at", "the", "office", "every", "day"],
            distractors: ["hardly", "work"],
            th: "เขาทำงานอย่างหนักที่ออฟฟิศทุกวัน",
            pattern: "He works + hard (M) + at the office (P) + every day (T)",
            explain: "ครบสูตร M → P → T ท้ายประโยค"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Every", "morning", "I", "run", "in", "the", "park"],
            distractors: ["runs", "at"],
            th: "ทุกเช้าฉันวิ่งในสวนสาธารณะ",
            pattern: "Every morning (T) + I run + in the park (P)",
            explain: "ย้ายเวลา Every morning ขึ้นต้นประโยคได้เพื่อเน้นความสม่ำเสมอ"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["I", "study", "English", "quietly", "at", "home", "every", "night"],
            distractors: ["studies", "quiet", "on"],
            th: "ฉันเรียนภาษาอังกฤษอย่างเงียบๆ ที่บ้านทุกคืน",
            pattern: "S+V+O (I study English) + M (quietly) + P (at home) + T (every night)",
            explain: "ประโยคแม่แบบสมบูรณ์: S+V+O → อาการ → สถานที่ → เวลา"
          }
        }
      ]
    },
    {
      id: "grammar-WO6",
      order: 11,
      track: 2,
      title: "ด่านที่ 11: There is/are vs Have/Has & กรรม 2 ตัว",
      subtitle: "บอก 'มีอะไรอยู่ที่ไหน' ห้ามขึ้นต้นด้วย Have! และวิธีเรียง 'ให้ของใคร'",
      color: "#2563EB",
      teach: {
        title: "2 โครงสร้างที่คนไทยพลาดหนักที่สุดเวลาแต่งประโยค",
        formulaBlocks: [
          { role: "aux", label: "There is / are", example: "There is" },
          { role: "o", label: "สิ่งที่อยู่ตรงนั้น", example: "a nice cafe" },
          { role: "adv", label: "สถานที่", example: "near my house" }
        ],
        rule: "• <strong>1) 'มี' 2 แบบห้ามใช้สลับกัน:</strong><br>- <strong><code>There is</code> (1 ชิ้น / นับไม่ได้) / <code>There are</code> (หลายชิ้น):</strong> บอกว่า <em>'มีสิ่งนั้นอยู่ตรงนั้น'</em> เช่น <code>There is a cafe near my house.</code><br>- <strong><code>Have / Has</code>:</strong> ต้องมี <strong>เจ้าของเป็นประธาน</strong> เช่น <code>I have a car.</code>, <code>She has two cats.</code><br>• <strong>2) กรรม 2 ตัว (<code>give, buy, send, tell, show</code>):</strong> เรียงได้ 2 แบบถูกต้องทั้งคู่:<br>- แบบ A (สั้น กระชับ): <code>S + V + คน + สิ่งของ</code> → <code>He gave me a book.</code><br>- แบบ B (ใส่ to/for): <code>S + V + สิ่งของ + to/for + คน</code> → <code>He gave a book to me.</code>",
        thVsEn: [
          {
            thaiLiteral: "มีคาเฟ่ใกล้บ้านฉัน (ขึ้นต้นด้วย Have)",
            wrongEn: "Have a cafe near my house.",
            rightEn: "There is a cafe near my house.",
            why: "บอกการมีอยู่ของสถานที่ ห้ามขึ้นต้นด้วย Have ต้องใช้ There is / There are"
          },
          {
            thaiLiteral: "เขาให้หนังสือแก่ฉัน (ลืม to)",
            wrongEn: "He gave a book me.",
            rightEn: "He gave me a book. / He gave a book to me.",
            why: "ถ้าเอาสิ่งของมาก่อนคน ต้องคั่นด้วย to (หรือ for สำหรับ buy/make) เสมอ"
          }
        ],
        traps: [
          "ห้ามพูด 'There have two books.' — ต้องเป็น 'There are two books.'",
          "He / She / It ใช้ 'has' (ไม่ใช่ 'have') เช่น 'She has a dog.'",
          "กริยา buy/cook/make เมื่อเอาสิ่งของมาก่อนคน ใช้ 'for' (bought a gift for me) ส่วน give/send/show ใช้ 'to'"
        ],
        table: [
          ["ความหมายไทย", "โครงสร้างที่ใช้", "ตัวอย่าง"],
          ["มี (อยู่ตรงนั้น) 1 ชิ้น", "There is + a/an + นาม", "There is a bank here."],
          ["มี (อยู่ตรงนั้น) หลายชิ้น", "There are + นามพหูพจน์", "There are two chairs."],
          ["ฉันมี / เขามี (เจ้าของ)", "S + have/has + นาม", "She has a new bag."],
          ["ให้ของกับใคร", "V + คน + ของ / V + ของ + to + คน", "Send me the file. / Send the file to me."]
        ],
        vocabList: [
          { word: "There is", phonetic: "แดร์ อิส", meaning: "มีอยู่ (1 ชิ้น)" },
          { word: "There are", phonetic: "แดร์ อาร์", meaning: "มีอยู่ (หลายชิ้น)" },
          { word: "Near", phonetic: "เนียร์", meaning: "ใกล้" },
          { word: "Give", phonetic: "กิฟ", meaning: "ให้ (อดีต gave)" },
          { word: "Send", phonetic: "เซนด์", meaning: "ส่ง" },
          { word: "Message", phonetic: "เมส-เซจ", meaning: "ข้อความ" },
          { word: "Chair", phonetic: "แชร์", meaning: "เก้าอี้" },
          { word: "People", phonetic: "พี-เพิล", meaning: "ผู้คน (พหูพจน์)" }
        ],
        examples: [
          { en: "There is a cafe near my house.", th: "มีคาเฟ่แห่งหนึ่งอยู่ใกล้บ้านฉัน", sit: "บอกสถานที่ที่มีอยู่" },
          { en: "There are many people here.", th: "มีผู้คนมากมายอยู่ที่นี่", sit: "people เป็นพหูพจน์ใช้ There are" },
          { en: "She gave me a nice gift.", th: "เธอให้ของขวัญสวยๆ แก่ฉัน", sit: "กรรม 2 ตัว: คนก่อนสิ่งของ" }
        ]
      },
      exercises: [
        {
          type: "grammar-mc",
          sit: "อยากบอกว่า 'มีร้านกาแฟอยู่ใกล้บ้านฉัน'",
          q: "ข้อใดแต่งประโยคได้ถูกต้อง?",
          qTh: "ห้ามขึ้นต้นประโยคด้วย Have",
          options: ["Have a cafe near my house.", "There is a cafe near my house.", "There have a cafe near my house.", "There are a cafe near my house."],
          answer: 1,
          explain: "บอกการมีอยู่ของ 1 สิ่ง ใช้ 'There is'"
        },
        {
          type: "grammar-mc",
          sit: "มีผู้คนหลายคนอยู่ในร้าน",
          q: "____ many people in the shop today.",
          qTh: "people แปลว่า ผู้คน (หลายคน)",
          options: ["There is", "There are", "Have", "There have"],
          answer: 1,
          explain: "many people เป็นพหูพจน์ ต้องใช้ 'There are'"
        },
        {
          type: "grammar-mc",
          sit: "บอกความเป็นเจ้าของของคน",
          q: "My sister ____ two cute cats.",
          qTh: "My sister = เธอ 1 คน (เจ้าของแมว)",
          options: ["have", "has", "there is", "there are"],
          answer: 1,
          explain: "ประธานเป็นเจ้าของ 1 คน (She) ใช้ 'has'"
        },
        {
          type: "grammar-mc",
          sit: "เรียงกรรม 2 ตัวแบบไม่ใส่ to",
          q: "ข้อใดเรียงประโยค 'เขาให้หนังสือฉัน' ถูกต้อง?",
          qTh: "สูตร: S + V + คน + สิ่งของ",
          options: ["He gave a book me.", "He gave me a book.", "He me gave a book.", "He gave to me book."],
          answer: 1,
          explain: "ถ้าไม่ใส่ 'to' ต้องวาง 'คน' (me) ก่อน 'สิ่งของ' (a book)"
        },
        {
          type: "grammar-mc",
          sit: "เลือกบุพบทเมื่อเอาสิ่งของมาก่อนคน",
          q: "Please send the email ____ me.",
          qTh: "send (ส่ง) เมื่อมีสิ่งของอยู่หน้าคน ใช้ to หรือ for?",
          options: ["for", "to", "with", "at"],
          answer: 1,
          explain: "กริยา give / send / show เมื่อวางสิ่งของก่อนคน ใช้ 'to'"
        },
        {
          type: "grammar-mc",
          sit: "ซื้อของให้คนอื่น",
          q: "My mom bought a cake ____ me.",
          qTh: "buy (ซื้อ) เมื่อวางสิ่งของก่อนคนใช้ตัวไหน?",
          options: ["to", "for", "at", "in"],
          answer: 1,
          explain: "กริยา buy / cook / make เมื่อวางสิ่งของก่อนคน ใช้ 'for'"
        },
        {
          type: "sentence",
          sentence: {
            words: ["There", "is", "a", "cafe", "near", "my", "house"],
            distractors: ["have", "are"],
            th: "มีคาเฟ่แห่งหนึ่งอยู่ใกล้บ้านฉัน",
            pattern: "There is + a cafe + near my house",
            explain: "บอกมีอยู่ 1 แห่งใช้ There is ห้ามใช้ Have"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["There", "are", "two", "chairs", "in", "the", "room"],
            distractors: ["is", "chair"],
            th: "มีเก้าอี้สองตัวในห้อง",
            pattern: "There are + two chairs + in the room",
            explain: "เก้าอี้ 2 ตัว (พหูพจน์) ใช้ There are"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["He", "gave", "me", "a", "book"],
            distractors: ["to", "I"],
            th: "เขาให้หนังสือฉันหนึ่งเล่ม",
            pattern: "He + gave + คน (me) + ของ (a book)",
            explain: "วางคน (me) ก่อนสิ่งของ (a book) ได้เลยไม่ต้องใส่ to"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["Please", "send", "the", "message", "to", "her"],
            distractors: ["she", "for"],
            th: "กรุณาส่งข้อความให้เธอ",
            pattern: "Please send + ของ (the message) + to + คน (her)",
            explain: "วางสิ่งของก่อนคน ต้องคั่นด้วย to และใช้รูปกรรม her"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["She", "bought", "a", "nice", "gift", "for", "me"],
            distractors: ["to", "I"],
            th: "เธอซื้อของขวัญสวยๆ ให้ฉัน",
            pattern: "She bought + ของ (a nice gift) + for + คน (me)",
            explain: "buy ใช้คู่กับ for และวาง nice หน้า gift"
          }
        },
        {
          type: "sentence",
          sentence: {
            words: ["There", "are", "many", "good", "restaurants", "near", "the", "station"],
            distractors: ["is", "restaurant", "have"],
            th: "มีร้านอาหารดีๆ มากมายใกล้สถานี",
            pattern: "There are + many good restaurants + near the station",
            explain: "ร้านอาหารหลายร้านใช้ There are และ restaurants เติม -s"
          }
        }
      ]
    }
  ]);
})();
