(function () {
  "use strict";

  var extraArticles = [
    // ===== A1 มือใหม่เริ่มอ่าน (6 เรื่อง) =====
    {
      id: "r-a1-intro",
      level: "A1",
      category: "ชีวิตประจำวัน",
      title: "Meet My New Neighbor",
      titleTh: "รู้จักเพื่อนบ้านคนใหม่",
      paragraphs: [
        {
          en: "Hello! My name is Tom. I live in apartment 4B next to your room. I moved here from Chiang Mai last week.",
          th: "สวัสดีครับ! ผมชื่อทอม ผมพักอยู่ที่ห้อง 4B ข้างห้องของคุณ ผมเพิ่งย้ายมาจากเชียงใหม่เมื่อสัปดาห์ที่แล้ว"
        },
        {
          en: "I work at a small bakery near the park. Every morning I walk to work at 7 AM. Nice to meet you!",
          th: "ผมทำงานที่ร้านเบเกอรีเล็กๆ ใกล้สวนสาธารณะ ทุกเช้าผมเดินไปทำงานตอน 7 โมง ยินดีที่ได้รู้จักครับ!"
        }
      ],
      glossary: {
        apartment: { ph: "อะ-พาร์ท-เมินท์", th: "อพาร์ตเมนต์ / ห้องพัก", pos: "n" },
        moved: { ph: "มูฟด์", th: "ย้ายมา", pos: "v" },
        bakery: { ph: "เบ-เคอ-รี", th: "ร้านขนมปัง/เบเกอรี", pos: "n" },
        park: { ph: "พาร์ค", th: "สวนสาธารณะ", pos: "n" },
        walk: { ph: "วอล์ค", th: "เดิน", pos: "v" }
      },
      questions: [
        { q: "ทอมพักอยู่ห้องหมายเลขอะไร?", opts: ["4A", "4B", "7B"], ans: 1, exp: "ระบุว่า 'live in apartment 4B'" },
        { q: "ทอมทำงานที่ไหน?", opts: ["โรงแรม", "ร้านเบเกอรี", "ธนาคาร"], ans: 1, exp: "ระบุว่า 'work at a small bakery'" },
        { q: "ทอมไปทำงานอย่างไร?", opts: ["เดินไป", "นั่งรถไฟฟ้า", "ขับรถยนต์"], ans: 0, exp: "ระบุว่า 'I walk to work'" }
      ]
    },
    {
      id: "r-a1-breakfast",
      level: "A1",
      category: "อาหาร",
      title: "Simple Breakfast Menu",
      titleTh: "เมนูอาหารเช้าง่ายๆ",
      paragraphs: [
        {
          en: "Good morning! Our breakfast set costs 89 baht. You get two fried eggs, warm toast, and one small cup of coffee or tea.",
          th: "สวัสดีตอนเช้า! ชุดอาหารเช้าของเราราคา 89 บาท คุณจะได้ไข่ดาว 2 ฟอง ขนมปังปิ้งอุ่นๆ และกาแฟหรือชาถ้วยเล็ก 1 แก้ว"
        },
        {
          en: "We also have fresh orange juice for 35 baht. Breakfast is ready from 6 AM to 10 AM every day.",
          th: "เรายังมีน้ำส้มคั้นสดราคา 35 บาทด้วย อาหารเช้าพร้อมให้บริการตั้งแต่ 6 โมงเช้าถึง 10 โมงเช้าทุกวัน"
        }
      ],
      glossary: {
        costs: { ph: "คอสต์ส", th: "มีราคา", pos: "v" },
        fried: { ph: "ฟรายด์", th: "ทอด / ดาว", pos: "adj" },
        toast: { ph: "โทสต์", th: "ขนมปังปิ้ง", pos: "n" },
        fresh: { ph: "เฟรช", th: "สดใหม่", pos: "adj" },
        juice: { ph: "จูซ", th: "น้ำผลไม้", pos: "n" }
      },
      questions: [
        { q: "ชุดอาหารเช้าราคาเท่าไหร่?", opts: ["35 บาท", "89 บาท", "124 บาท"], ans: 1, exp: "ระบุว่า 'breakfast set costs 89 baht'" },
        { q: "ในชุดมีไข่กี่ฟอง?", opts: ["1 ฟอง", "2 ฟอง", "3 ฟอง"], ans: 1, exp: "ระบุว่า 'two fried eggs'" },
        { q: "น้ำส้มสดราคาแก้วละเท่าไหร่?", opts: ["25 บาท", "35 บาท", "45 บาท"], ans: 1, exp: "ระบุว่า 'fresh orange juice for 35 baht'" }
      ]
    },
    {
      id: "r-a1-bts",
      level: "A1",
      category: "ท่องเที่ยว",
      title: "BTS Skytrain Notice",
      titleTh: "ป้ายประกาศรถไฟฟ้า BTS",
      paragraphs: [
        {
          en: "Please stand behind the yellow line on the platform. Let other passengers exit the train first before you get on.",
          th: "กรุณายืนหลังเส้นสีเหลืองบนชานชาลา ให้ผู้โดยสารท่านอื่นออกจากรถไฟก่อนแล้วจึงค่อยขึ้นรถ"
        },
        {
          en: "No food or drinks inside the train. The next train to Siam Station arrives in three minutes.",
          th: "ห้ามรับประทานอาหารหรือเครื่องดื่มภายในรถไฟ รถไฟขบวนถัดไปมุ่งหน้าสถานีสยามจะมาถึงในอีก 3 นาที"
        }
      ],
      glossary: {
        behind: { ph: "บี-ไฮนด์", th: "ด้านหลัง", pos: "prep" },
        platform: { ph: "แพลต-ฟอร์ม", th: "ชานชาลา", pos: "n" },
        passengers: { ph: "แพส-เซิน-เจอร์ส", th: "ผู้โดยสาร", pos: "n" },
        exit: { ph: "เอ็ก-ซิท", th: "ออกจาก", pos: "v" },
        arrives: { ph: "อะ-ไรฟส์", th: "มาถึง", pos: "v" }
      },
      questions: [
        { q: "ผู้โดยสารควรยืนตรงไหน?", opts: ["หน้าประตู", "หลังเส้นสีเหลือง", "ข้างบันไดเลื่อน"], ans: 1, exp: "ระบุว่า 'stand behind the yellow line'" },
        { q: "สิ่งใดที่ห้ามนำเข้าไปกินในรถไฟ?", opts: ["อาหารและเครื่องดื่ม", "กระเป๋าเป้", "โทรศัพท์มือถือ"], ans: 0, exp: "ระบุว่า 'No food or drinks inside the train'" },
        { q: "รถไฟขบวนถัดไปจะมาถึงในกี่นาที?", opts: ["1 นาที", "3 นาที", "5 นาที"], ans: 1, exp: "ระบุว่า 'arrives in three minutes'" }
      ]
    },
    {
      id: "r-a1-note",
      level: "A1",
      category: "ชีวิตประจำวัน",
      title: "A Note for My Roommate",
      titleTh: "โน้ตสั้นๆ ฝากเพื่อนร่วมห้อง",
      paragraphs: [
        {
          en: "Hi Pim! I went to the supermarket to buy milk and apples. I will be back at 6 PM today.",
          th: "หวัดดีพิม! เราไปซูเปอร์มาร์เก็ตซื้อนมกับแอปเปิลนะ จะกลับมาตอน 6 โมงเย็นวันนี้"
        },
        {
          en: "Your package is on the table near the door. Please remember to feed the cat before dinner. Thanks!",
          th: "พัสดุของเธอวางอยู่บนโต๊ะใกล้ประตูนะ อย่าลืมให้อาหารแมวก่อนกินข้าวเย็นด้วย ขอบใจมาก!"
        }
      ],
      glossary: {
        supermarket: { ph: "ซู-เปอร์-มาร์-เก็ต", th: "ซูเปอร์มาร์เก็ต", pos: "n" },
        package: { ph: "แพ็ก-กิจ", th: "พัสดุ / กล่องของ", pos: "n" },
        remember: { ph: "รี-เมม-เบอร์", th: "จำไว้ / อย่าลืม", pos: "v" },
        feed: { ph: "ฟีด", th: "ให้อาหาร", pos: "v" },
        dinner: { ph: "ดิน-เนอร์", th: "อาหารเย็น", pos: "n" }
      },
      questions: [
        { q: "ผู้เขียนออกไปซื้ออะไร?", opts: ["กาแฟและขนม", "นมและแอปเปิล", "อาหารแมว"], ans: 1, exp: "ระบุว่า 'buy milk and apples'" },
        { q: "พัสดุของพิมวางอยู่ที่ไหน?", opts: ["ในครัว", "บนโต๊ะใกล้ประตู", "หน้าลิฟต์"], ans: 1, exp: "ระบุว่า 'on the table near the door'" },
        { q: "ผู้เขียนฝากพิมทำอะไร?", opts: ["ซักผ้า", "ให้อาหารแมว", "ปิดหน้าต่าง"], ans: 1, exp: "ระบุว่า 'remember to feed the cat'" }
      ]
    },
    {
      id: "r-a1-weather",
      level: "A1",
      category: "ชีวิตประจำวัน",
      title: "Weekend Weather Plan",
      titleTh: "พยากรณ์อากาศวันหยุดสุดสัปดาห์",
      paragraphs: [
        {
          en: "Saturday will be sunny and warm all day. It is a great day to go to the beach or play football outside.",
          th: "วันเสาร์แดดออกและอากาศอบอุ่นทั้งวัน เป็นวันที่เหมาะมากสำหรับไปทะเลหรือเล่นฟุตบอลข้างนอก"
        },
        {
          en: "On Sunday afternoon, it will rain heavily in the city. Please bring an umbrella if you go out.",
          th: "ส่วนบ่ายวันอาทิตย์ฝนจะตกหนักในเมือง กรุณาพกร่มไปด้วยถ้าคุณออกไปข้างนอก"
        }
      ],
      glossary: {
        sunny: { ph: "ซัน-นี", th: "แดดออก", pos: "adj" },
        warm: { ph: "วอร์ม", th: "อบอุ่น", pos: "adj" },
        beach: { ph: "บีช", th: "ชายหาด", pos: "n" },
        heavily: { ph: "เฮฟ-วิ-ลี", th: "อย่างหนัก", pos: "adv" },
        umbrella: { ph: "อัม-เบรล-ลา", th: "ร่ม", pos: "n" }
      },
      questions: [
        { q: "อากาศวันเสาร์เป็นอย่างไร?", opts: ["ฝนตกหนัก", "แดดออกและอบอุ่น", "หนาวจัด"], ans: 1, exp: "ระบุว่า 'sunny and warm all day'" },
        { q: "ฝนจะตกเมื่อไหร่?", opts: ["เช้าวันเสาร์", "บ่ายวันอาทิตย์", "คืนวันศุกร์"], ans: 1, exp: "ระบุว่า 'On Sunday afternoon, it will rain heavily'" },
        { q: "ควรพกอะไรถ้าออกจากบ้านวันอาทิตย์?", opts: ["แว่นกันแดด", "ร่ม", "หมวกแก๊ป"], ans: 1, exp: "ระบุว่า 'Please bring an umbrella'" }
      ]
    },
    {
      id: "r-a1-sale",
      level: "A1",
      category: "ช้อปปิ้ง",
      title: "Weekend T-Shirt Sale",
      titleTh: "ป้ายลดราคาเสื้อยืดสุดสัปดาห์",
      paragraphs: [
        {
          en: "Big sale this weekend! All cotton T-shirts are 199 baht each. Buy two shirts and get one free pair of socks.",
          th: "ลดใหญ่สุดสัปดาห์นี้! เสื้อยืดผ้าฝ้ายทุกตัวราคา 199 บาท ซื้อ 2 ตัวแถมถุงเท้าฟรี 1 คู่"
        },
        {
          en: "The shop is open from 10 AM to 9 PM on the second floor. You can pay by cash or QR code.",
          th: "ร้านเปิดเวลา 10 โมงเช้าถึง 3 ทุ่มที่ชั้น 2 คุณสามารถจ่ายด้วยเงินสดหรือสแกน QR ได้"
        }
      ],
      glossary: {
        cotton: { ph: "คอต-เทิน", th: "ผ้าฝ้าย", pos: "n" },
        socks: { ph: "ซอกส์", th: "ถุงเท้า", pos: "n" },
        floor: { ph: "ฟลอร์", th: "ชั้นของตึก", pos: "n" },
        cash: { ph: "แคช", th: "เงินสด", pos: "n" },
        pair: { ph: "แพร์", th: "คู่", pos: "n" }
      },
      questions: [
        { q: "ซื้อเสื้อยืด 2 ตัวจะได้รับของแถมอะไร?", opts: ["หมวก 1 ใบ", "ถุงเท้า 1 คู่", "ส่วนลด 50%"], ans: 1, exp: "ระบุว่า 'get one free pair of socks'" },
        { q: "ร้านตั้งอยู่ที่ชั้นไหน?", opts: ["ชั้น 1", "ชั้น 2", "ชั้น 3"], ans: 1, exp: "ระบุว่า 'on the second floor'" },
        { q: "จ่ายเงินได้วิธีไหนบ้าง?", opts: ["เงินสดอย่างเดียว", "เงินสดหรือ QR code", "บัตรเครดิตอย่างเดียว"], ans: 1, exp: "ระบุว่า 'pay by cash or QR code'" }
      ]
    },

    // ===== A2 ชีวิตประจำวัน & ท่องเที่ยว (5 เรื่อง) =====
    {
      id: "r-a2-airport",
      level: "A2",
      category: "ท่องเที่ยว",
      title: "Gate Change Announcement",
      titleTh: "ประกาศเปลี่ยนประตูขึ้นเครื่อง",
      paragraphs: [
        {
          en: "Attention passengers on Flight TG104 to Chiang Mai. Your departure gate has changed from Gate B2 to Gate B7 due to a scheduling update.",
          th: "ขอความกรุณาผู้โดยสารเที่ยวบิน TG104 ไปเชียงใหม่ ประตูขึ้นเครื่องของคุณเปลี่ยนจาก B2 เป็น B7 เนื่องจากมีการปรับตารางเวลา"
        },
        {
          en: "Boarding will begin at 4:20 PM, and the flight is still on time. Please keep your boarding pass and passport ready.",
          th: "จะเริ่มเปิดให้ขึ้นเครื่องเวลา 16:20 น. และเที่ยวบินยังคงตรงเวลา กรุณาเตรียมบัตรโดยสารและหนังสือเดินทางให้พร้อม"
        }
      ],
      glossary: {
        departure: { ph: "ดิ-พาร์-เชอร์", th: "ขาออก / การออกเดินทาง", pos: "n" },
        changed: { ph: "เชนจ์ด", th: "เปลี่ยนแปลง", pos: "v" },
        scheduling: { ph: "สเก็ด-จู-ลิง", th: "การจัดตารางเวลา", pos: "n" },
        boarding: { ph: "บอร์ด-ดิง", th: "การขึ้นเครื่อง", pos: "n" },
        passport: { ph: "พาส-พอร์ท", th: "หนังสือเดินทาง", pos: "n" }
      },
      questions: [
        { q: "เที่ยวบิน TG104 เปลี่ยนไปขึ้นที่ประตูไหน?", opts: ["Gate B2", "Gate B7", "Gate A4"], ans: 1, exp: "ระบุว่า 'changed from Gate B2 to Gate B7'" },
        { q: "เที่ยวบินนี้ดีเลย์หรือไม่?", opts: ["ดีเลย์ 1 ชั่วโมง", "ไม่ดีเลย์ ตรงเวลา", "ยกเลิกเที่ยวบิน"], ans: 1, exp: "ระบุว่า 'the flight is still on time'" },
        { q: "ผู้โดยสารต้องเตรียมอะไรให้พร้อม?", opts: ["บัตรโดยสารและพาสปอร์ต", "กระเป๋าโหลด", "ตั๋วรถไฟ"], ans: 0, exp: "ระบุว่า 'boarding pass and passport ready'" }
      ]
    },
    {
      id: "r-a2-review",
      level: "A2",
      category: "อาหาร",
      title: "Honest Noodle Shop Review",
      titleTh: "รีวิวร้านก๋วยเตี๋ยวเปิดใหม่",
      paragraphs: [
        {
          en: "I tried the new beef noodle shop near Victory Monument last night. The soup was rich and flavorful, and the meat was very tender.",
          th: "เมื่อคืนฉันไปลองร้านก๋วยเตี๋ยวเนื้อเปิดใหม่ใกล้อนุสาวรีย์ชัยฯ น้ำซุปเข้มข้นหอมอร่อย และเนื้อนุ่มมาก"
        },
        {
          en: "The only downside was the long queue during rush hour. I waited about 25 minutes, but the food was definitely worth it.",
          th: "ข้อเสียอย่างเดียวคือคิวยาวช่วงเวลาเร่งด่วน ฉันรอประมาณ 25 นาที แต่อาหารอร่อยคุ้มค่าที่รอแน่นอน"
        }
      ],
      glossary: {
        flavorful: { ph: "เฟล-เวอร์-ฟูล", th: "รสชาติเข้มข้นอร่อย", pos: "adj" },
        tender: { ph: "เทน-เดอร์", th: "นุ่มเคี้ยวง่าย", pos: "adj" },
        downside: { ph: "ดาวน์-ไซด์", th: "ข้อเสีย", pos: "n" },
        queue: { ph: "คิว", th: "แถว / คิว", pos: "n" },
        worth: { ph: "เวิร์ธ", th: "คุ้มค่า", pos: "adj" }
      },
      questions: [
        { q: "ผู้รีวิวชมอะไรเกี่ยวกับอาหาร?", opts: ["ราคาถูกมาก", "น้ำซุปเข้มข้นและเนื้อนุ่ม", "เสิร์ฟเร็ว"], ans: 1, exp: "ระบุว่า 'soup was rich and flavorful, and the meat was very tender'" },
        { q: "ข้อเสียของร้านนี้คืออะไร?", opts: ["ไม่มีที่จอดรถ", "คิวยาวช่วงเร่งด่วน", "ร้านปิดเร็ว"], ans: 1, exp: "ระบุว่า 'downside was the long queue during rush hour'" },
        { q: "ผู้รีวิวรอนานประมาณกี่นาที?", opts: ["10 นาที", "25 นาที", "45 นาที"], ans: 1, exp: "ระบุว่า 'waited about 25 minutes'" }
      ]
    },
    {
      id: "r-a2-return",
      level: "A2",
      category: "ช้อปปิ้ง",
      title: "Store Return Policy",
      titleTh: "เงื่อนไขการเปลี่ยนคืนสินค้า",
      paragraphs: [
        {
          en: "Customers may exchange or return unused items within 14 days of purchase. Please keep the original receipt and price tag attached.",
          th: "ลูกค้าสามารถเปลี่ยนหรือคืนสินค้าที่ยังไม่ผ่านการใช้งานได้ภายใน 14 วันหลังซื้อ กรุณาเก็บใบเสร็จตัวจริงและป้ายราคาติดไว้"
        },
        {
          en: "Refunds are returned to your original payment method within five business days. Discounted items cannot be refunded.",
          th: "เงินคืนจะโอนกลับไปยังช่องทางชำระเงินเดิมภายใน 5 วันทำการ สินค้าลดราคาไม่สามารถขอคืนเงินได้"
        }
      ],
      glossary: {
        exchange: { ph: "เอ็กซ์-เชนจ์", th: "เปลี่ยนสินค้า", pos: "v" },
        unused: { ph: "อัน-ยูสด์", th: "ยังไม่ผ่านการใช้งาน", pos: "adj" },
        receipt: { ph: "ริ-ซีท", th: "ใบเสร็จ (ตัว p ไม่ออกเสียง)", pos: "n" },
        refunds: { ph: "รี-ฟันด์ส", th: "การคืนเงิน", pos: "n" },
        attached: { ph: "อะ-แทชท์", th: "ติดอยู่กับสินค้า", pos: "adj" }
      },
      questions: [
        { q: "คืนสินค้าได้ภายในกี่วันหลังซื้อ?", opts: ["7 วัน", "14 วัน", "30 วัน"], ans: 1, exp: "ระบุว่า 'within 14 days of purchase'" },
        { q: "ต้องเก็บอะไรไว้เพื่อขอคืนสินค้า?", opts: ["ใบเสร็จและป้ายราคา", "ถุงผ้า", "รูปถ่าย"], ans: 0, exp: "ระบุว่า 'original receipt and price tag attached'" },
        { q: "สินค้าประเภทใดที่ไม่สามารถคืนเงินได้?", opts: ["สินค้าออนไลน์", "สินค้าลดราคา", "สินค้าเสื้อผ้า"], ans: 1, exp: "ระบุว่า 'Discounted items cannot be refunded'" }
      ]
    },
    {
      id: "r-a2-dentist",
      level: "A2",
      category: "สุขภาพ",
      title: "Dentist Appointment Reminder",
      titleTh: "ข้อความเตือนนัดหมายหมอฟัน",
      paragraphs: [
        {
          en: "Reminder: You have a dental check-up with Dr. Nida tomorrow at 10:30 AM at Smile Care Clinic.",
          th: "แจ้งเตือน: คุณมีนัดตรวจฟันกับคุณหมอนิดาพรุ่งนี้เวลา 10:30 น. ที่ Smile Care Clinic"
        },
        {
          en: "Please arrive 10 minutes early to fill out a short health form. If you need to reschedule, call us before 6 PM today.",
          th: "กรุณามาถึงก่อนเวลา 10 นาทีเพื่อกรอกแบบฟอร์มสุขภาพสั้นๆ หากต้องการเลื่อนนัด กรุณาโทรแจ้งก่อน 6 โมงเย็นวันนี้"
        }
      ],
      glossary: {
        reminder: { ph: "รี-ไมน์-เดอร์", th: "การแจ้งเตือน", pos: "n" },
        dental: { ph: "เดน-ทัล", th: "เกี่ยวกับฟัน", pos: "adj" },
        arrive: { ph: "อะ-ไรฟว์", th: "มาถึง", pos: "v" },
        form: { ph: "ฟอร์ม", th: "แบบฟอร์ม", pos: "n" },
        reschedule: { ph: "รี-สเก็ด-จูล", th: "เลื่อนนัด", pos: "v" }
      },
      questions: [
        { q: "นัดตรวจฟันเวลาใด?", opts: ["10:00 น.", "10:30 น.", "11:00 น."], ans: 1, exp: "ระบุว่า 'tomorrow at 10:30 AM'" },
        { q: "ทำไมต้องมาก่อนเวลา 10 นาที?", opts: ["จ่ายเงินล่วงหน้า", "กรอกแบบฟอร์มสุขภาพ", "รอคิวล้างรถ"], ans: 1, exp: "ระบุว่า 'fill out a short health form'" },
        { q: "หากต้องการเลื่อนนัดต้องโทรก่อนกี่โมง?", opts: ["12:00 น.", "18:00 น. วันนี้", "10:00 น. พรุ่งนี้"], ans: 1, exp: "ระบุว่า 'call us before 6 PM today'" }
      ]
    },
    {
      id: "r-a2-beach",
      level: "A2",
      category: "ท่องเที่ยว",
      title: "Planning a Beach Trip",
      titleTh: "แชทวางแผนเที่ยวทะเลหัวหิน",
      paragraphs: [
        {
          en: "Hey everyone! Should we drive to Hua Hin this Saturday? If we leave Bangkok by 7 AM, we can avoid heavy traffic.",
          th: "ทุกคน! เสาร์นี้เราขับรถไปหัวหินกันไหม? ถ้าออกจากกรุงเทพฯ ภายใน 7 โมงเช้า เราจะเลี่ยงรถติดหนักได้"
        },
        {
          en: "I already checked a small villa near the night market. It has three bedrooms and a pool, and the price is fair when we split it.",
          th: "เราเช็กวิลล่าเล็กๆ ใกล้ตลาดโต้รุ่งไว้แล้ว มี 3 ห้องนอนกับสระว่ายน้ำ หารกันแล้วราคาโอเคเลย"
        }
      ],
      glossary: {
        avoid: { ph: "อะ-วอยด์", th: "หลีกเลี่ยง", pos: "v" },
        traffic: { ph: "ทราฟ-ฟิค", th: "การจราจร / รถติด", pos: "n" },
        villa: { ph: "วิล-ลา", th: "บ้านพักตากอากาศ", pos: "n" },
        fair: { ph: "แฟร์", th: "สมเหตุสมผล", pos: "adj" },
        split: { ph: "สปลิท", th: "แบ่งกัน / หารกัน", pos: "v" }
      },
      questions: [
        { q: "ทำไมจึงควรออกจากกรุงเทพฯ ก่อน 7 โมง?", opts: ["ร้านเปิดเช้า", "เลี่ยงรถติดหนัก", "ประหยัดค่าน้ำมัน"], ans: 1, exp: "ระบุว่า 'avoid heavy traffic'" },
        { q: "บ้านพักที่เช็กไว้มีกี่ห้องนอน?", opts: ["2 ห้องนอน", "3 ห้องนอน", "4 ห้องนอน"], ans: 1, exp: "ระบุว่า 'three bedrooms and a pool'" },
        { q: "คำว่า split it ในแชทหมายถึงอะไร?", opts: ["ยกเลิกการจอง", "หารค่าใช้จ่ายกัน", "เปลี่ยนวันเดินทาง"], ans: 1, exp: "split the price = หารค่าราคาจ่ายด้วยกัน" }
      ]
    },

    // ===== B1 การทำงาน & ข่าวสั้น (5 เรื่อง) =====
    {
      id: "r-b1-reschedule",
      level: "B1",
      category: "ทำงาน",
      title: "Request to Reschedule a Meeting",
      titleTh: "อีเมลขอเลื่อนนัดประชุมลูกค้า",
      paragraphs: [
        {
          en: "Dear Khun Ploy, I apologize for the short notice, but an urgent technical issue has come up with our live server this morning.",
          th: "เรียนคุณพลอย ต้องขออภัยที่แจ้งกระชั้นชิด แต่เมื่อเช้าเกิดปัญหาเทคนิคเร่งด่วนบนระบบจริงของเรา"
        },
        {
          en: "Would it be possible to move our 2 PM product demo to Thursday at the same time? Please let me know what works best for your team.",
          th: "พอจะสะดวกเลื่อนการนำเสนอระบบเวลาบ่าย 2 ไปเป็นวันพฤหัสบดีเวลาเดิมได้ไหมครับ? แจ้งเวลาที่ทีมคุณสะดวกได้เลยครับ"
        }
      ],
      glossary: {
        apologize: { ph: "อะ-พอล-โล-ไจซ์", th: "ขออภัยอย่างสุภาพ", pos: "v" },
        notice: { ph: "โน-ทิส", th: "การแจ้งล่วงหน้า", pos: "n" },
        urgent: { ph: "เออร์-เจินท์", th: "เร่งด่วน", pos: "adj" },
        possible: { ph: "พอส-ซิ-เบิล", th: "เป็นไปได้", pos: "adj" },
        demo: { ph: "เด-โม", th: "การสาธิตระบบ", pos: "n" }
      },
      questions: [
        { q: "ทำไมผู้ส่งจึงขอเลื่อนนัดประชุม?", opts: ["ป่วยกะทันหัน", "มีปัญหาเทคนิคเร่งด่วนบนระบบ", "ลืมเตรียมสไลด์"], ans: 1, exp: "ระบุว่า 'urgent technical issue has come up with our live server'" },
        { q: "ผู้ส่งเสนอให้ย้ายประชุมไปวันไหน?", opts: ["วันพุธ", "วันพฤหัสบดี", "วันศุกร์"], ans: 1, exp: "ระบุว่า 'move our 2 PM product demo to Thursday'" },
        { q: "วลี short notice หมายถึงอะไร?", opts: ["แจ้งกระชั้นชิด", "ประชุมสั้นๆ", "อีเมลฉบับย่อ"], ans: 0, exp: "short notice = แจ้งล่วงหน้าในเวลาที่กระชั้นชิดมาก" }
      ]
    },
    {
      id: "r-b1-minutes",
      level: "B1",
      category: "ทำงาน",
      title: "Quick Team Meeting Recap",
      titleTh: "สรุปสั้นๆ หลังประชุมทีมประจำสัปดาห์",
      paragraphs: [
        {
          en: "Thanks everyone for joining today's sync. We agreed to launch the new checkout page on November 15 after QA finishes testing.",
          th: "ขอบคุณทุกคนที่เข้าร่วมประชุมวันนี้ครับ เราตกลงจะเปิดตัวหน้าชำระเงินใหม่วันที่ 15 พฤศจิกายน หลังทีม QA ทดสอบเสร็จ"
        },
        {
          en: "Mark will finalize the mobile banners by Friday, and Lisa will share the updated email draft with the marketing team tomorrow.",
          th: "มาร์กจะปิดงานแบนเนอร์มือถือภายในวันศุกร์ และลิซ่าจะส่งร่างอีเมลฉบับปรับปรุงให้ทีมการตลาดพรุ่งนี้"
        }
      ],
      glossary: {
        sync: { ph: "ซิงค์", th: "ประชุมอัปเดตงานสั้นๆ", pos: "n" },
        launch: { ph: "ลอนช์", th: "เปิดตัว / ปล่อยใช้งาน", pos: "v" },
        finalize: { ph: "ไฟ-นัล-ไลซ์", th: "สรุปและทำให้งานจบสมบูรณ์", pos: "v" },
        draft: { ph: "ดราฟต์", th: "ฉบับร่าง", pos: "n" },
        updated: { ph: "อัป-เดท-เท็ด", th: "ฉบับอัปเดตล่าสุด", pos: "adj" }
      },
      questions: [
        { q: "หน้าชำระเงินใหม่จะเปิดตัววันที่เท่าไหร่?", opts: ["5 พฤศจิกายน", "15 พฤศจิกายน", "25 พฤศจิกายน"], ans: 1, exp: "ระบุว่า 'launch the new checkout page on November 15'" },
        { q: "ใครรับผิดชอบงานแบนเนอร์มือถือ?", opts: ["Mark", "Lisa", "QA"], ans: 0, exp: "ระบุว่า 'Mark will finalize the mobile banners'" },
        { q: "Lisa ต้องส่งอะไรให้ทีมการตลาด?", opts: ["รายงานยอดขาย", "ร่างอีเมลฉบับอัปเดต", "รหัสผ่านระบบ"], ans: 1, exp: "ระบุว่า 'share the updated email draft'" }
      ]
    },
    {
      id: "r-b1-travel-policy",
      level: "B1",
      category: "ทำงาน",
      title: "Business Travel Expense Policy",
      titleTh: "นโยบายเบิกค่าเดินทางไปทำงานต่างจังหวัด",
      paragraphs: [
        {
          en: "Employees traveling for company projects can claim up to 1,200 baht per day for meals and local transportation.",
          th: "พนักงานที่เดินทางไปทำงานต่างจังหวัดในนามบริษัทสามารถเบิกค่าอาหารและค่าเดินทางท้องถิ่นได้สูงสุด 1,200 บาทต่อวัน"
        },
        {
          en: "All claims must be submitted through the HR portal within ten days of returning, along with clear photos of every receipt.",
          th: "การเบิกจ่ายทั้งหมดต้องส่งผ่านระบบ HR ภายใน 10 วันหลังเดินทางกลับ พร้อมรูปถ่ายใบเสร็จทุกใบที่ชัดเจน"
        }
      ],
      glossary: {
        employees: { ph: "เอ็ม-พลอย-อีส์", th: "พนักงาน", pos: "n" },
        claim: { ph: "เคลม", th: "ยื่นขอเบิกเงิน", pos: "v" },
        transportation: { ph: "ทรานส์-พอร์-เท-เชิน", th: "การเดินทาง/ขนส่ง", pos: "n" },
        submitted: { ph: "ซับ-มิท-เท็ด", th: "ถูกส่งเข้าระบบ", pos: "v" },
        portal: { ph: "พอร์-ทัล", th: "เว็บพอร์ทัล / ระบบภายใน", pos: "n" }
      },
      questions: [
        { q: "เบิกค่าอาหารและเดินทางท้องถิ่นได้สูงสุดวันละเท่าไหร่?", opts: ["800 บาท", "1,000 บาท", "1,200 บาท"], ans: 2, exp: "ระบุว่า 'claim up to 1,200 baht per day'" },
        { q: "ต้องยื่นเรื่องเบิกภายในกี่วันหลังกลับ?", opts: ["5 วัน", "10 วัน", "30 วัน"], ans: 1, exp: "ระบุว่า 'within ten days of returning'" },
        { q: "ต้องแนบหลักฐานอะไรในระบบ HR?", opts: ["รูปถ่ายใบเสร็จที่ชัดเจน", "สลิปเงินเดือน", "แผนที่"], ans: 0, exp: "ระบุว่า 'clear photos of every receipt'" }
      ]
    },
    {
      id: "r-b1-app-review",
      level: "B1",
      category: "เทคโนโลยี",
      title: "User Feedback on a Delivery App",
      titleTh: "รีวิวการใช้งานแอปสั่งอาหาร",
      paragraphs: [
        {
          en: "I use this delivery app almost every week because the interface is clean and riders usually arrive earlier than expected.",
          th: "ฉันใช้แอปสั่งอาหารนี้แทบทุกสัปดาห์เพราะหน้าจอใช้งานง่าย และไรเดอร์มักมาถึงเร็วกว่าที่คาดไว้"
        },
        {
          en: "However, customer support takes a bit too long to respond when an item is missing. Adding an instant refund button would make it much better.",
          th: "อย่างไรก็ตาม ฝ่ายบริการลูกค้าตอบช้าไปหน่อยเวลาของไม่ครบ ถ้าเพิ่มปุ่มคืนเงินทันทีจะดีขึ้นมากเลย"
        }
      ],
      glossary: {
        interface: { ph: "อิน-เทอร์-เฟซ", th: "หน้าตาและการออกแบบแอป", pos: "n" },
        expected: { ph: "เอ็ก-สเป็ค-เท็ด", th: "คาดการณ์ไว้", pos: "adj" },
        respond: { ph: "ริ-สปอนด์", th: "ตอบกลับ", pos: "v" },
        missing: { ph: "มิส-ซิง", th: "ขาดหายไป / ไม่ครบ", pos: "adj" },
        instant: { ph: "อิน-สแตนท์", th: "ทันทีทันใด", pos: "adj" }
      },
      questions: [
        { q: "ผู้เขียนชอบอะไรในแอปนี้?", opts: ["ไม่มีค่าส่ง", "หน้าจอสะอาดตาและส่งไว", "แจกคูปองทุกวัน"], ans: 1, exp: "ระบุว่า 'interface is clean and riders usually arrive earlier'" },
        { q: "ปัญหาที่ผู้เขียนพบคืออะไร?", opts: ["แอปค้างบ่อย", "ฝ่ายบริการลูกค้าตอบช้าเมื่อของไม่ครบ", "ตัดเงินซ้ำ"], ans: 1, exp: "ระบุว่า 'customer support takes a bit too long to respond'" },
        { q: "ผู้เขียนเสนอให้เพิ่มฟีเจอร์อะไร?", opts: ["แชทวิดีโอกับร้าน", "ปุ่มคืนเงินทันที", "แผนที่ 3 มิติ"], ans: 1, exp: "ระบุว่า 'Adding an instant refund button'" }
      ]
    },
    {
      id: "r-b1-sleep",
      level: "B1",
      category: "สุขภาพ",
      title: "Three Habits for Better Sleep",
      titleTh: "3 นิสัยง่ายๆ เพื่อการนอนหลับที่มีคุณภาพ",
      paragraphs: [
        {
          en: "Getting seven to eight hours of quality sleep improves memory, mood, and daily focus far more than extra cups of coffee.",
          th: "การนอนหลับอย่างมีคุณภาพวันละ 7–8 ชั่วโมงช่วยเรื่องความจำ อารมณ์ และสมาธิระหว่างวันได้ดีกว่าการดื่มกาแฟเพิ่มหลายเท่า"
        },
        {
          en: "Experts recommend dimming room lights, keeping the bedroom cool, and avoiding bright phone screens at least 45 minutes before bedtime.",
          th: "ผู้เชี่ยวชาญแนะนำให้หรี่ไฟห้อง รักษาห้องนอนให้เย็นสบาย และหลีกเลี่ยงหน้าจอมือถืออย่างน้อย 45 นาทีก่อนเข้านอน"
        }
      ],
      glossary: {
        improves: { ph: "อิม-พรูฟส์", th: "ทำให้ดีขึ้น", pos: "v" },
        focus: { ph: "โฟ-คัส", th: "สมาธิ", pos: "n" },
        experts: { ph: "เอ็กซ์-เพิร์ทส", th: "ผู้เชี่ยวชาญ", pos: "n" },
        dimming: { ph: "ดิม-มิง", th: "การหรี่ไฟลง", pos: "v" },
        avoiding: { ph: "อะ-วอย-ดิง", th: "หลีกเลี่ยง", pos: "v" }
      },
      questions: [
        { q: "บทความแนะนำให้นอนกี่ชั่วโมง?", opts: ["5–6 ชั่วโมง", "7–8 ชั่วโมง", "9–10 ชั่วโมง"], ans: 1, exp: "ระบุว่า 'seven to eight hours of quality sleep'" },
        { q: "ควรหยุดดูจอมือถือก่อนนอนกี่นาที?", opts: ["15 นาที", "30 นาที", "45 นาที"], ans: 2, exp: "ระบุว่า 'at least 45 minutes before bedtime'" },
        { q: "ข้อใดไม่ใช่คำแนะนำในบทความ?", opts: ["หรี่ไฟห้อง", "ดื่มกาแฟก่อนนอน", "ทำห้องนอนให้เย็น"], ans: 1, exp: "บทความชี้ว่าการนอนดีมีผลดีกว่าดื่มกาแฟเพิ่ม" }
      ]
    },

    // ===== B2 บทความเชิงลึก & ธุรกิจ (4 เรื่อง) =====
    {
      id: "r-b2-freelance",
      level: "B2",
      category: "ทำงาน",
      title: "The Rise of the Independent Workforce",
      titleTh: "การเติบโตของแรงงานอิสระยุคใหม่",
      paragraphs: [
        {
          en: "Over the past decade, digital platforms have dramatically expanded opportunities for skilled freelancers to collaborate with overseas clients without relocating.",
          th: "ในช่วงทศวรรษที่ผ่านมา แพลตฟอร์มดิจิทัลได้ขยายโอกาสให้ฟรีแลนซ์ที่มีทักษะร่วมงานกับลูกค้าต่างประเทศได้โดยไม่ต้องย้ายถิ่นฐาน"
        },
        {
          en: "Yet independent careers require strong self-discipline, transparent contracts, and clear financial reserves to navigate seasonal drops in demand.",
          th: "อย่างไรก็ตาม อาชีพอิสระต้องอาศัยวินัยในตนเองสูง สัญญาจ้างที่ชัดเจน และเงินสำรองทางการเงินเพื่อรับมือกับช่วงที่งานชะลอตัวตามฤดูกาล"
        }
      ],
      glossary: {
        dramatically: { ph: "ดระ-แมท-ทิค-ลี", th: "อย่างมาก / อย่างก้าวกระโดด", pos: "adv" },
        collaborate: { ph: "คอล-แลบ-โบ-เรท", th: "ร่วมมือทำงาน", pos: "v" },
        relocating: { ph: "รี-โล-เคท-ทิง", th: "ย้ายที่อยู่อาศัย", pos: "v" },
        transparent: { ph: "ทรานส์-แพ-เรินท์", th: "โปร่งใส ชัดเจน", pos: "adj" },
        reserves: { ph: "ริ-เซิร์ฟส์", th: "เงินสำรอง", pos: "n" }
      },
      questions: [
        { q: "อะไรช่วยให้ฟรีแลนซ์ทำงานกับลูกค้าต่างชาติได้ง่ายขึ้น?", opts: ["การลดภาษี", "แพลตฟอร์มดิจิทัล", "การย้ายประเทศ"], ans: 1, exp: "ระบุว่า 'digital platforms have dramatically expanded opportunities'" },
        { q: "ทำไมฟรีแลนซ์จึงต้องมีเงินสำรอง?", opts: ["เพื่อรับมือช่วงงานลดลงตามฤดูกาล", "เพื่อซื้อหุ้น", "เพื่อจ่ายค่าโฆษณา"], ans: 0, exp: "ระบุว่า 'navigate seasonal drops in demand'" },
        { q: "ข้อใดสำคัญต่อการทำงานอิสระตามบทความ?", opts: ["วินัยและสัญญาที่ชัดเจน", "ทำงานคนเดียวไม่สื่อสาร", "รับงานโดยไม่ตั้งราคา"], ans: 0, exp: "ระบุว่า 'strong self-discipline, transparent contracts'" }
      ]
    },
    {
      id: "r-b2-pricing",
      level: "B2",
      category: "ธุรกิจ",
      title: "The Psychology of Pricing Tiers",
      titleTh: "จิตวิทยาเบื้องหลังการตั้งราคาแบบ 3 แพ็กเกจ",
      paragraphs: [
        {
          en: "Software companies frequently offer three subscription tiers—Basic, Pro, and Enterprise—not merely to cover different budgets, but to anchor buyer perception.",
          th: "บริษัทซอฟต์แวร์มักเสนอแพ็กเกจ 3 ระดับ (Basic, Pro, Enterprise) ไม่ใช่แค่รองรับงบประมาณที่ต่างกัน แต่เพื่อกำหนดกรอบความคุ้มค่าในใจผู้ซื้อ"
        },
        {
          en: "When placed beside a costly top tier, the middle plan appears far more reasonable, steadily guiding hesitant customers toward higher-margin conversions.",
          th: "เมื่อวางเทียบกับแพ็กเกจสูงสุดที่ราคาแพง แพ็กเกจกลางจะดูสมเหตุสมผลขึ้นมาก ช่วยจูงใจลูกค้าที่ลังเลให้เลือกแผนที่สร้างกำไรได้ดีกว่า"
        }
      ],
      glossary: {
        tiers: { ph: "เทียร์ส", th: "ระดับ / ชั้นแพ็กเกจ", pos: "n" },
        anchor: { ph: "แอง-เคอร์", th: "ยึดโยง / กำหนดกรอบความคิด", pos: "v" },
        perception: { ph: "เพอร์-เซ็ป-เชิน", th: "การรับรู้ / มุมมอง", pos: "n" },
        hesitant: { ph: "เฮส-ซิ-เทินท์", th: "ลังเล ไม่แน่ใจ", pos: "adj" },
        conversions: { ph: "คอน-เวอร์-เชินส์", th: "การตัดสินใจซื้อ", pos: "n" }
      },
      questions: [
        { q: "เหตุผลหลักที่บริษัทวางแพ็กเกจ 3 ระดับคืออะไร?", opts: ["ลดค่าเซิร์ฟเวอร์", "กำหนดกรอบมุมมองความคุ้มค่า", "บังคับซื้อแพ็กแพงสุด"], ans: 1, exp: "ระบุว่า 'to anchor buyer perception'" },
        { q: "แพ็กเกจใดที่ได้ประโยชน์จากผลของการเปรียบเทียบนี้มากที่สุด?", opts: ["Basic", "Middle / Pro", "Free trial"], ans: 1, exp: "ระบุว่า 'the middle plan appears far more reasonable'" },
        { q: "คำว่า hesitant หมายถึงลักษณะใดของลูกค้า?", opts: ["รีบตัดสินใจ", "ลังเลไม่แน่ใจ", "ภักดีต่อแบรนด์"], ans: 1, exp: "hesitant = ลังเล ไม่แน่ใจ" }
      ]
    },
    {
      id: "r-b2-cyber",
      level: "B2",
      category: "เทคโนโลยี",
      title: "Everyday Cybersecurity in the Office",
      titleTh: "ความปลอดภัยไซเบอร์ในที่ทำงานยุคนี้",
      paragraphs: [
        {
          en: "Modern phishing attacks rarely rely on obvious typos anymore; instead, attackers imitate internal managers using urgent language to bypass careful verification.",
          th: "การโจมตีแบบฟิชชิงยุคใหม่ไม่ค่อยมีคำสะกดผิดให้จับได้ง่ายอีกต่อไป แต่แฮกเกอร์จะปลอมตัวเป็นผู้จัดการภายในใช้ภาษาเร่งด่วนเพื่อให้เหยื่อละเลยการตรวจสอบ"
        },
        {
          en: "Enabling multi-factor authentication and confirming unusual payment requests via a separate channel remain the most effective lines of defense.",
          th: "การเปิดใช้ยืนยันตัวตนหลายขั้นตอน (MFA) และตรวจสอบคำขอโอนเงินผิดปกติผ่านช่องทางอื่นยังคงเป็นแนวป้องกันที่มีประสิทธิภาพที่สุด"
        }
      ],
      glossary: {
        phishing: { ph: "ฟิช-ชิง", th: "การหลอกลวงขโมยข้อมูล", pos: "n" },
        imitate: { ph: "อิม-มิ-เทท", th: "เลียนแบบ / ปลอมตัว", pos: "v" },
        verification: { ph: "เวอ-ริ-ฟิ-เค-เชิน", th: "การตรวจสอบยืนยัน", pos: "n" },
        authentication: { ph: "ออ-เธน-ทิ-เค-เชิน", th: "การยืนยันตัวตน", pos: "n" },
        effective: { ph: "เอฟ-เฟ็ก-ทิฟว์", th: "มีประสิทธิภาพ", pos: "adj" }
      },
      questions: [
        { q: "ฟิชชิงยุคใหม่ใช้วิธีใดหลอกพนักงาน?", opts: ["ปลอมเป็นผู้จัดการและใช้ข้อความเร่งด่วน", "ส่งไวรัสทางแฟกซ์", "พิมพ์ผิดเยอะๆ"], ans: 0, exp: "ระบุว่า 'imitate internal managers using urgent language'" },
        { q: "ข้อใดคือแนวป้องกันที่บทความแนะนำ?", opts: ["ปิดอีเมลบริษัท", "เปิด MFA และตรวจสอบคำขอผิดปกติผ่านช่องทางอื่น", "ใช้รหัสผ่านเดียวกันทุกเว็บ"], ans: 1, exp: "ระบุว่า 'multi-factor authentication and confirming unusual payment requests'" },
        { q: "เหตุใดผู้โจมตีจึงใช้ภาษาเร่งด่วน?", opts: ["ประหยัดค่าเน็ต", "ทำให้เหยื่อไม่ทันตรวจสอบให้รอบคอบ", "ให้ดูสุภาพขึ้น"], ans: 1, exp: "ระบุว่า 'to bypass careful verification'" }
      ]
    },
    {
      id: "r-b2-culture",
      level: "B2",
      category: "ทำงาน",
      title: "Bridging Communication Across Cultures",
      titleTh: "การสื่อสารข้ามวัฒนธรรมในทีมนานาชาติ",
      paragraphs: [
        {
          en: "In global teams, direct feedback may sound constructive to one colleague while feeling abrupt or confrontational to another raised in a high-context culture.",
          th: "ในทีมระดับนานาชาติ การให้ฟีดแบ็กตรงไปตรงมาอาจฟังดูสร้างสรรค์สำหรับคนหนึ่ง แต่กลับรู้สึกห้วนหรือเหมือนปะทะสำหรับอีกคนที่เติบโตในวัฒนธรรมอ้อมค้อม"
        },
        {
          en: "Successful leaders adapt by stating intentions explicitly, summarizing decisions in writing, and inviting quiet team members to contribute early.",
          th: "ผู้นำที่ประสบความสำเร็จจึงปรับตัวด้วยการสื่อเจตนาให้ชัดเจน สรุปข้อตกลงเป็นลายลักษณ์อักษร และเปิดโอกาสให้คนที่เงียบๆ ได้ออกความเห็นตั้งแต่ต้น"
        }
      ],
      glossary: {
        constructive: { ph: "คอน-สตรัก-ทิฟว์", th: "เชิงสร้างสรรค์", pos: "adj" },
        abrupt: { ph: "อะ-บรัพท์", th: "ห้วน / กะทันหัน", pos: "adj" },
        confrontational: { ph: "คอน-ฟรัน-เท-ชัน-นัล", th: "เชิงปะทะ/ท้าทาย", pos: "adj" },
        explicitly: { ph: "เอ็กซ์-พลิ-ซิท-ลี", th: "อย่างชัดเจนตรงไปตรงมา", pos: "adv" },
        contribute: { ph: "คอน-ทริ-บิวท์", th: "มีส่วนร่วม/เสนอความเห็น", pos: "v" }
      },
      questions: [
        { q: "ปัญหาใดที่มักเกิดขึ้นในการให้ฟีดแบ็กข้ามวัฒนธรรม?", opts: ["เวลาไม่ตรงกัน", "การตีความความสุภาพและความตรงไปตรงมาไม่เหมือนกัน", "ขาดอินเทอร์เน็ต"], ans: 1, exp: "ระบุว่า 'constructive to one colleague while feeling abrupt... to another'" },
        { q: "ผู้นำที่เก่งควรทำอย่างไรหลังตกลงงานกัน?", opts: ["สรุปข้อตกลงเป็นลายลักษณ์อักษร", "ปล่อยให้ทุกคนจำเอง", "สั่งงานผ่านบุคคลที่สาม"], ans: 0, exp: "ระบุว่า 'summarizing decisions in writing'" },
        { q: "คำว่า contribute ในย่อหน้าสองหมายถึงอะไร?", opts: ["ร่วมเสนอความคิดเห็น", "ออกจากกลุ่ม", "เลื่อนการประชุม"], ans: 0, exp: "contribute = มีส่วนร่วมแสดงความเห็น" }
      ]
    }
  ];

  window.BAKLAE_READING_ARTICLES = (window.BAKLAE_READING_ARTICLES || []).concat(extraArticles);
})();
