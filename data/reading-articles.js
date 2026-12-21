(function () {
  "use strict";

  window.BAKLAE_READING_ARTICLES = [
    // ===== A2 (4 เรื่อง) =====
    {
      id: "r-a2-cafe",
      level: "A2",
      category: "ชีวิตประจำวัน",
      title: "Morning Coffee Promotion",
      titleTh: "ประกาศโปรโมชันกาแฟยามเช้า",
      paragraphs: [
        {
          en: "Welcome to Brew Corner Cafe! Starting this Monday, customers who bring their own reusable cup will receive a 15-baht discount on any iced or hot drink.",
          th: "ยินดีต้อนรับสู่ Brew Corner Cafe! เริ่มวันจันทร์นี้ ลูกค้าที่นำแก้วส่วนตัวมาเองจะได้รับส่วนลด 15 บาทสำหรับเครื่องดื่มร้อนหรือเย็นทุกเมนู"
        },
        {
          en: "In addition, our early-bird combo includes one freshly baked croissant and a medium latte for only 110 baht between 7 AM and 10 AM.",
          th: "นอกจากนี้ ชุดสุดคุ้มยามเช้ายังมีครัวซองต์อบใหม่ 1 ชิ้นคู่กับลาเต้แก้วกลางในราคาเพียง 110 บาท ระหว่าง 7 โมงถึง 10 โมงเช้า"
        }
      ],
      glossary: {
        reusable: { ph: "รี-ยูส-อะ-เบิล", th: "ใช้ซ้ำได้", pos: "adj" },
        receive: { ph: "ริ-ซีฟว์", th: "ได้รับ", pos: "v" },
        discount: { ph: "ดิส-เคานท์", th: "ส่วนลด", pos: "n" },
        addition: { ph: "อะ-ดิช-เชิน", th: "นอกจากนี้ (in addition)", pos: "n" },
        includes: { ph: "อิน-คลูดส์", th: "รวมถึง", pos: "v" },
        freshly: { ph: "เฟรช-ลี", th: "สดใหม่", pos: "adv" }
      },
      questions: [
        { q: "ลูกค้าต้องทำอย่างไรถึงจะได้ส่วนลด 15 บาท?", opts: ["สั่งก่อน 7 โมงเช้า", "นำแก้วใช้ซ้ำมาเอง", "ซื้อครัวซองต์ 2 ชิ้น"], ans: 1, exp: "บทความระบุว่า 'customers who bring their own reusable cup will receive a 15-baht discount'" },
        { q: "ชุด Early-bird combo ราคาเท่าไหร่?", opts: ["15 บาท", "100 บาท", "110 บาท"], ans: 2, exp: "ระบุชัดเจนว่า 'for only 110 baht'" },
        { q: "โปรโมชัน Early-bird ใช้ได้ถึงกี่โมง?", opts: ["10:00 น.", "12:00 น.", "15:00 น."], ans: 0, exp: "ระบุว่า 'between 7 AM and 10 AM'" }
      ]
    },
    {
      id: "r-a2-hotel",
      level: "A2",
      category: "ท่องเที่ยว",
      title: "Hotel Booking Confirmation",
      titleTh: "อีเมลยืนยันการจองโรงแรม",
      paragraphs: [
        {
          en: "Dear Guest, your reservation at Riverside Boutique Hotel is confirmed for two nights from Friday, October 10 to Sunday, October 12.",
          th: "เรียนแขกผู้เข้าพัก การจองห้องพักที่ Riverside Boutique Hotel ของคุณได้รับการยืนยันแล้วเป็นเวลา 2 คืน ตั้งแต่วันศุกร์ที่ 10 ถึงวันอาทิตย์ที่ 12 ตุลาคม"
        },
        {
          en: "Check-in begins at 2 PM and check-out is before noon. Complimentary breakfast is served daily on the rooftop garden from 6:30 AM to 10 AM.",
          th: "เช็กอินเริ่มเวลาบ่าย 2 โมง และเช็กเอาต์ก่อนเที่ยง อาหารเช้าฟรีให้บริการทุกวันที่สวนดาดฟ้าตั้งแต่ 6:30 น. ถึง 10:00 น."
        }
      ],
      glossary: {
        reservation: { ph: "เรส-เซอร์-เว-เชิน", th: "การจอง", pos: "n" },
        confirmed: { ph: "คอน-เฟิร์มด์", th: "ได้รับการยืนยัน", pos: "v" },
        complimentary: { ph: "คอม-พลิ-เมน-ทะ-รี", th: "ฟรี / แถมให้", pos: "adj" },
        served: { ph: "เซิร์ฟด์", th: "ให้บริการ / เสิร์ฟ", pos: "v" },
        rooftop: { ph: "รูฟ-ทอป", th: "ดาดฟ้า", pos: "n" }
      },
      questions: [
        { q: "แขกจองห้องพักทั้งหมดกี่คืน?", opts: ["1 คืน", "2 คืน", "3 คืน"], ans: 1, exp: "ระบุว่า 'confirmed for two nights'" },
        { q: "คำว่า complimentary ในบทความหมายถึงอะไร?", opts: ["ต้องจ่ายเพิ่ม", "ฟรีไม่คิดค่าใช้จ่าย", "ต้องจองล่วงหน้า"], ans: 1, exp: "complimentary breakfast = อาหารเช้าฟรี" },
        { q: "ต้องเช็กเอาต์ก่อนกี่โมง?", opts: ["10:00 น.", "12:00 น. (เที่ยง)", "14:00 น."], ans: 1, exp: "ระบุว่า 'check-out is before noon'" }
      ]
    },
    {
      id: "r-a2-japan",
      level: "A2",
      category: "ท่องเที่ยว",
      title: "First Solo Trip to Kyoto",
      titleTh: "รีวิวเที่ยวเกียวโตคนเดียวครั้งแรก",
      paragraphs: [
        {
          en: "Last autumn, I took my first solo trip to Kyoto. At first, I was nervous about getting lost, but the train signs were clearly written in English.",
          th: "ฤดูใบไม้ร่วงปีที่แล้ว ฉันไปเที่ยวเกียวโตคนเดียวครั้งแรก ตอนแรกรู้สึกประหม่ากลัวหลงทาง แต่ป้ายรถไฟเขียนภาษาอังกฤษไว้ชัดเจนมาก"
        },
        {
          en: "My favorite memory was walking along the quiet canal early in the morning before the crowds arrived. Traveling alone taught me to be much more confident.",
          th: "ความทรงจำที่ชอบที่สุดคือการเดินเล่นริมคลองเงียบๆ ตอนเช้าตรู่ก่อนคนจะเยอะ การเที่ยวคนเดียวสอนให้ฉันมั่นใจในตัวเองขึ้นเยอะเลย"
        }
      ],
      glossary: {
        autumn: { ph: "ออ-ทัม", th: "ฤดูใบไม้ร่วง", pos: "n" },
        nervous: { ph: "เนอร์-เวอส", th: "ประหม่า / กังวล", pos: "adj" },
        clearly: { ph: "เคลียร์-ลี", th: "อย่างชัดเจน", pos: "adv" },
        crowds: { ph: "คราวด์ส", th: "ฝูงชน", pos: "n" },
        confident: { ph: "คอน-ฟิ-เดนท์", th: "มั่นใจ", pos: "adj" }
      },
      questions: [
        { q: "ตอนแรกผู้เขียนกังวลเรื่องอะไร?", opts: ["อาหารแพง", "กลัวหลงทาง", "อากาศหนาวเกินไป"], ans: 1, exp: "'At first, I was nervous about getting lost'" },
        { q: "ทำไมการขึ้นรถไฟจึงไม่ยากอย่างที่คิด?", opts: ["มีเพื่อนพาไป", "ป้ายเขียนภาษาอังกฤษชัดเจน", "นั่งแท็กซี่ตลอด"], ans: 1, exp: "'the train signs were clearly written in English'" },
        { q: "ผู้เขียนได้เรียนรู้อะไรจากทริปนี้?", opts: ["มั่นใจในตัวเองมากขึ้น", "พูดภาษาญี่ปุ่นคล่อง", "อยากย้ายไปอยู่ญี่ปุ่น"], ans: 0, exp: "'Traveling alone taught me to be much more confident'" }
      ]
    },
    {
      id: "r-a2-train",
      level: "A2",
      category: "ชีวิตประจำวัน",
      title: "Skytrain Etiquette Notice",
      titleTh: "ประกาศมารยาทการใช้รถไฟฟ้า",
      paragraphs: [
        {
          en: "To keep every journey comfortable, please let passengers exit the train before you step inside. Wait behind the yellow line while the train approaches.",
          th: "เพื่อให้ทุกการเดินทางสะดวกสบาย กรุณาให้ผู้โดยสารในขบวนเดินออกก่อนก้าวขึ้น และรอหลังเส้นสีเหลืองขณะรถไฟกำลังเข้าเทียบชานชาลา"
        },
        {
          en: "Kindly lower your phone volume or use headphones, and offer priority seats to elderly riders, pregnant women, and people with young children.",
          th: "กรุณาลดเสียงโทรศัพท์หรือใส่หูฟัง และเอื้อเฟื้อที่นั่งสำรองแก่ผู้สูงอายุ สตรีมีครรภ์ และผู้ที่มากับเด็กเล็ก"
        }
      ],
      glossary: {
        journey: { ph: "เจอร์-นี", th: "การเดินทาง", pos: "n" },
        passengers: { ph: "แพส-เซน-เจอร์ส", th: "ผู้โดยสาร", pos: "n" },
        approaches: { ph: "อะ-โพรช-เชส", th: "เคลื่อนเข้ามาใกล้", pos: "v" },
        priority: { ph: "ไพร-ออ-ริ-ที", th: "ลำดับความสำคัญ / สำรองพิเศษ", pos: "n" },
        elderly: { ph: "เอล-เดอร์-ลี", th: "ผู้สูงอายุ", pos: "adj" }
      },
      questions: [
        { q: "เมื่อรถไฟเปิดประตูควรทำอย่างไร?", opts: ["รีบเดินเข้าไปก่อน", "รอให้คนข้างในออกมาก่อน", "ยืนชิดประตู"], ans: 1, exp: "'please let passengers exit the train before you step inside'" },
        { q: "ถ้าจะดูคลิปหรือฟังเพลงบนรถไฟควรทำอย่างไร?", opts: ["เปิดลำโพงเบาๆ", "ใส่หูฟังหรือลดเสียง", "ห้ามใช้โทรศัพท์เลย"], ans: 1, exp: "'lower your phone volume or use headphones'" },
        { q: "คำว่า elderly หมายถึงใคร?", opts: ["นักเรียน", "ผู้สูงอายุ", "พนักงานรถไฟ"], ans: 1, exp: "elderly riders = ผู้โดยสารสูงอายุ" }
      ]
    },

    // ===== B1 (4 เรื่อง) =====
    {
      id: "r-b1-wfh",
      level: "B1",
      category: "การทำงาน",
      title: "Updated Hybrid Work Policy",
      titleTh: "อีเมลประกาศนโยบายทำงานแบบ Hybrid",
      paragraphs: [
        {
          en: "Hi everyone, starting next month our company will officially adopt a flexible hybrid schedule. Team members are expected to work in the office on Tuesdays and Thursdays for collaborative meetings.",
          th: "สวัสดีทุกคน ตั้งแต่เดือนหน้าบริษัทของเราจะเริ่มใช้ตารางทำงานแบบ Hybrid อย่างเป็นทางการ พนักงานเข้าออฟฟิศวันอังคารและวันพฤหัสบดีสำหรับการประชุมร่วมกัน"
        },
        {
          en: "On Mondays, Wednesdays, and Fridays, you may choose to work remotely as long as you remain reachable during core hours from 10 AM to 4 PM. Please update your team calendar every Friday afternoon.",
          th: "ส่วนวันจันทร์ พุธ และศุกร์ สามารถเลือกทำงานจากที่ไหนก็ได้ ตราบใดที่ติดต่อได้ในช่วงเวลาหลัก 10:00–16:00 น. กรุณาอัปเดตปฏิทินทีมทุกบ่ายวันศุกร์"
        }
      ],
      glossary: {
        adopt: { ph: "อะ-ดอปท์", th: "นำมาใช้", pos: "v" },
        flexible: { ph: "เฟล็ก-ซิ-เบิล", th: "ยืดหยุ่น", pos: "adj" },
        collaborative: { ph: "คะ-แลบ-บะ-ระ-ทิฟว์", th: "ร่วมมือกัน", pos: "adj" },
        remotely: { ph: "ริ-โมท-ลี", th: "จากระยะไกล / นอกออฟฟิศ", pos: "adv" },
        reachable: { ph: "รีช-ชะ-เบิล", th: "สามารถติดต่อได้", pos: "adj" }
      },
      questions: [
        { q: "พนักงานต้องเข้าออฟฟิศวันไหนบ้าง?", opts: ["จันทร์และศุกร์", "อังคารและพฤหัสบดี", "ทุกวันยกเว้นศุกร์"], ans: 1, exp: "'work in the office on Tuesdays and Thursdays'" },
        { q: "ช่วงเวลาหลัก (core hours) ที่ต้องติดต่อได้คือกี่โมง?", opts: ["9:00–17:00 น.", "10:00–16:00 น.", "8:30–15:30 น."], ans: 1, exp: "'during core hours from 10 AM to 4 PM'" },
        { q: "พนักงานต้องทำอะไรทุกบ่ายวันศุกร์?", opts: ["ส่งรายงานยอดขาย", "อัปเดตปฏิทินทีม", "เข้าประชุมใหญ่"], ans: 1, exp: "'update your team calendar every Friday afternoon'" }
      ]
    },
    {
      id: "r-b1-time",
      level: "B1",
      category: "พัฒนาตัวเอง",
      title: "The 25-Minute Focus Habit",
      titleTh: "เทคนิคโฟกัสงาน 25 นาที",
      paragraphs: [
        {
          en: "Many people struggle to stay focused when staring at a huge task. Instead of forcing yourself to work for three hours straight, try breaking the job into 25-minute sprints followed by a five-minute break.",
          th: "หลายคนมีปัญหาเรื่องการรักษาสมาธิเมื่อจ้องงานชิ้นใหญ่ แทนที่จะฝืนทำรวดเดียว 3 ชั่วโมง ลองแบ่งงานเป็นรอบละ 25 นาทีแล้วพักสั้นๆ 5 นาที"
        },
        {
          en: "During each sprint, silence phone notifications and focus on a single goal. You will be surprised at how much progress you can make without feeling burned out.",
          th: "ระหว่างแต่ละรอบ ให้ปิดเสียงแจ้งเตือนมือถือแล้วโฟกัสแค่เป้าหมายเดียว คุณจะแปลกใจว่างานคืบหน้าไปมากแค่ไหนโดยไม่รู้สึกหมดไฟ"
        }
      ],
      glossary: {
        struggle: { ph: "สตรัก-เกิล", th: "ดิ้นรน / พบความยากลำบาก", pos: "v" },
        sprints: { ph: "สปรินท์ส", th: "ช่วงเร่งทำระยะสั้น", pos: "n" },
        notifications: { ph: "โน-ทิ-ฟิ-เค-เชินส์", th: "การแจ้งเตือน", pos: "n" },
        progress: { ph: "พรอก-เกรส", th: "ความคืบหน้า", pos: "n" },
        burned: { ph: "เบิร์นด์", th: "หมดไฟ (burned out)", pos: "adj" }
      },
      questions: [
        { q: "บทความแนะนำให้แบ่งเวลาทำงานรอบละกี่นาที?", opts: ["15 นาที", "25 นาที", "60 นาที"], ans: 1, exp: "'breaking the job into 25-minute sprints'" },
        { q: "ระหว่างช่วงโฟกัสควรทำอย่างไรกับมือถือ?", opts: ["เปิดโหมดสั่น", "ปิดเสียงแจ้งเตือน", "เช็กแชททุก 5 นาที"], ans: 1, exp: "'silence phone notifications'" },
        { q: "ผลลัพธ์ของวิธีนี้ตามบทความคืออะไร?", opts: ["งานคืบหน้าโดยไม่หมดไฟ", "ทำงานได้นานขึ้น 10 ชั่วโมง", "ไม่ต้องพักเบรกเลย"], ans: 0, exp: "'how much progress you can make without feeling burned out'" }
      ]
    },
    {
      id: "r-b1-food",
      level: "B1",
      category: "ข่าวสั้น",
      title: "Plant-Based Street Food Trend",
      titleTh: "เทรนด์อาหารสตรีทฟู้ดจากพืช",
      paragraphs: [
        {
          en: "Across Bangkok, local street vendors are adding plant-based versions of classic dishes like pad kra pao and grilled skewers to attract health-conscious diners.",
          th: "ทั่วกรุงเทพฯ ร้านสตรีทฟู้ดท้องถิ่นกำลังเพิ่มเมนูจากพืชในอาหารจานคลาสสิกอย่างผัดกะเพราและหมูปิ้ง เพื่อดึงดูดสายรักสุขภาพ"
        },
        {
          en: "While prices used to be noticeably higher, growing demand has helped suppliers lower costs. Many customers say they can barely tell the difference once Thai herbs and chili are added.",
          th: "แม้ว่าราคาเมื่อก่อนจะสูงกว่าอย่างเห็นได้ชัด แต่ความต้องการที่เพิ่มขึ้นช่วยให้ผู้ผลิตลดต้นทุนลงได้ ลูกค้าหลายคนบอกว่าพอใส่สมุนไพรไทยกับพริกแล้วแทบแยกไม่ออกเลย"
        }
      ],
      glossary: {
        vendors: { ph: "เวน-เดอร์ส", th: "พ่อค้าแม่ค้า / ผู้ขาย", pos: "n" },
        attract: { ph: "อะ-แทรกท์", th: "ดึงดูด", pos: "v" },
        noticeably: { ph: "โน-ทิส-ซะ-บลี", th: "อย่างเห็นได้ชัด", pos: "adv" },
        demand: { ph: "ดิ-มานด์", th: "ความต้องการซื้อ", pos: "n" },
        barely: { ph: "แบร์-ลี", th: "แทบจะไม่", pos: "adv" }
      },
      questions: [
        { q: "ทำไมร้านสตรีทฟู้ดจึงเพิ่มเมนูจากพืช?", opts: ["เนื้อสัตว์ขาดตลาด", "ดึงดูดลูกค้าที่ใส่ใจสุขภาพ", "กฎหมายบังคับ"], ans: 1, exp: "'to attract health-conscious diners'" },
        { q: "อะไรที่ทำให้ราคาอาหารถูกลงกว่าเมื่อก่อน?", opts: ["ความต้องการที่เพิ่มขึ้น", "ลดปริมาณอาหาร", "งดใส่เครื่องปรุง"], ans: 0, exp: "'growing demand has helped suppliers lower costs'" },
        { q: "ลูกค้าส่วนใหญ่รู้สึกอย่างไรกับรสชาติ?", opts: ["จืดกว่าเดิมมาก", "แทบแยกความต่างไม่ออกเมื่อปรุงแบบไทย", "เผ็ดเกินไป"], ans: 1, exp: "'barely tell the difference once Thai herbs and chili are added'" }
      ]
    },
    {
      id: "r-b1-delivery",
      level: "B1",
      category: "การทำงาน",
      title: "Supplier Shipment Update",
      titleTh: "อีเมลแจ้งอัปเดตการจัดส่งสินค้า",
      paragraphs: [
        {
          en: "Dear Khun Nida, thank you for your recent purchase order. We are writing to inform you that due to heavy port congestion, your shipment will depart two days later than originally scheduled.",
          th: "เรียนคุณนิดา ขอบคุณสำหรับใบสั่งซื้อล่าสุด เราขอแจ้งให้ทราบว่าเนื่องจากความแออัดที่ท่าเรือ สินค้าของคุณจะออกเดินทางช้ากว่ากำหนดเดิม 2 วัน"
        },
        {
          en: "To minimize any inconvenience to your launch, we have upgraded the final leg to express courier at no additional charge. Tracking details will follow as soon as the truck leaves the warehouse.",
          th: "เพื่อลดผลกระทบต่อวันเปิดตัวสินค้าของคุณ เราได้อัปเกรดการส่งช่วงสุดท้ายเป็นขนส่งด่วนให้ฟรีโดยไม่มีค่าใช้จ่ายเพิ่ม เลขพัสดุจะส่งตามไปทันทีที่รถออกจากคลัง"
        }
      ],
      glossary: {
        inform: { ph: "อิน-ฟอร์ม", th: "แจ้งให้ทราบ", pos: "v" },
        congestion: { ph: "คอน-เจส-เชิน", th: "ความแออัด", pos: "n" },
        depart: { ph: "ดิ-พาร์ท", th: "ออกเดินทาง", pos: "v" },
        minimize: { ph: "มิน-นิ-ไมซ์", th: "ลดให้เหลือน้อยที่สุด", pos: "v" },
        warehouse: { ph: "แวร์-เฮาส์", th: "คลังสินค้า", pos: "n" }
      },
      questions: [
        { q: "สาเหตุที่สินค้าล่าช้าคืออะไร?", opts: ["สินค้าผลิตไม่ทัน", "ท่าเรือแออัด", "ที่อยู่ผิด"], ans: 1, exp: "'due to heavy port congestion'" },
        { q: "ผู้ส่งชดเชยให้ลูกค้าอย่างไร?", opts: ["คืนเงิน 50%", "อัปเกรดเป็นขนส่งด่วนให้ฟรี", "แถมสินค้าเพิ่ม"], ans: 1, exp: "'upgraded the final leg to express courier at no additional charge'" },
        { q: "ลูกค้าจะได้รับเลขพัสดุเมื่อไหร่?", opts: ["ทันทีที่รถออกจากคลัง", "สัปดาห์หน้า", "หลังของถึงมือ"], ans: 0, exp: "'as soon as the truck leaves the warehouse'" }
      ]
    },

    // ===== B2 (4 เรื่อง) =====
    {
      id: "r-b2-ai",
      level: "B2",
      category: "เทคโนโลยี",
      title: "AI Assistants in Modern Offices",
      titleTh: "บทบาท AI ผู้ช่วยในออฟฟิศยุคใหม่",
      paragraphs: [
        {
          en: "Rather than replacing office staff outright, modern AI tools are reshaping daily workflows by handling repetitive drafting, data sorting, and meeting summaries in seconds.",
          th: "แทนที่จะเข้ามาแทนที่พนักงานออฟฟิศทั้งหมด เครื่องมือ AI ยุคใหม่กำลังปรับเปลี่ยนขั้นตอนการทำงานประจำวันด้วยการจัดการงานร่างเอกสาร คัดแยกข้อมูล และสรุปประชุมภายในไม่กี่วินาที"
        },
        {
          en: "However, managers emphasize that critical thinking and verification remain indispensable. Teams that treat AI output as a first draft—rather than a final truth—consistently outperform those who rely on it blindly.",
          th: "อย่างไรก็ตาม ผู้บริหารย้ำว่าการคิดวิเคราะห์และการตรวจสอบยังคงขาดไม่ได้ ทีมที่มองผลลัพธ์จาก AI เป็นเพียงฉบับร่างแรก ไม่ใช่ความจริงสุดท้าย มักทำผลงานได้เหนือกว่าทีมที่เชื่อทั้งหมดโดยไม่ตรวจ"
        }
      ],
      glossary: {
        outright: { ph: "เอาท์-ไรท์", th: "โดยสิ้นเชิง / ทั้งหมด", pos: "adv" },
        reshaping: { ph: "รี-เชพ-พิง", th: "ปรับเปลี่ยนโฉม", pos: "v" },
        repetitive: { ph: "ริ-เพท-ทิ-ทิฟว์", th: "ซ้ำซากจำเจ", pos: "adj" },
        indispensable: { ph: "อิน-ดิส-เพน-ซะ-เบิล", th: "ขาดไม่ได้", pos: "adj" },
        outperform: { ph: "เอาท์-เพอร์-ฟอร์ม", th: "ทำผลงานได้เหนือกว่า", pos: "v" }
      },
      questions: [
        { q: "ใจความสำคัญของย่อหน้าแรกคืออะไร?", opts: ["AI กำลังเลิกจ้างพนักงานทั้งหมด", "AI ช่วยลดงานซ้ำซากและปรับขั้นตอนทำงาน", "AI ใช้งานยากในออฟฟิศ"], ans: 1, exp: "'reshaping daily workflows by handling repetitive drafting...'" },
        { q: "คำว่า indispensable มีความหมายตรงกับข้อใด?", opts: ["ไม่จำเป็น", "ขาดไม่ได้ / สำคัญอย่างยิ่ง", "ราคาแพง"], ans: 1, exp: "indispensable = ขาดไม่ได้" },
        { q: "ทีมแบบไหนที่ทำผลงานได้ดีกว่า?", opts: ["ทีมที่คัดลอกคำตอบ AI ไปส่งทันที", "ทีมที่ใช้ AI เป็นร่างแรกแล้วตรวจสอบต่อ", "ทีมที่ไม่ใช้ AI เลย"], ans: 1, exp: "'treat AI output as a first draft—rather than a final truth'" }
      ]
    },
    {
      id: "r-b2-eco",
      level: "B2",
      category: "สิ่งแวดล้อม",
      title: "Sustainable Island Tourism",
      titleTh: "การท่องเที่ยวเกาะอย่างยั่งยืน",
      paragraphs: [
        {
          en: "Several popular Thai islands have introduced seasonal closures and daily visitor caps to allow coral reefs to recover from years of heavy boat traffic.",
          th: "เกาะยอดนิยมหลายแห่งของไทยได้นำมาตรการปิดเกาะตามฤดูกาลและจำกัดจำนวนนักท่องเที่ยวรายวันมาใช้ เพื่อให้แนวปะการังได้ฟื้นตัวจากการเดินเรือหนาแน่นมานานหลายปี"
        },
        {
          en: "Early ecological surveys show encouraging signs: reef sharks have returned to shallow bays, and local operators report that visitors are willing to pay slightly more for well-preserved nature.",
          th: "ผลสำรวจระบบนิเวศเบื้องต้นเผยสัญญาณที่น่าพอใจ ฉลามแนวปะการังกลับเข้ามาในอ่าวน้ำตื้น และผู้ประกอบการท้องถิ่นพบว่านักท่องเที่ยวยินดีจ่ายเพิ่มเล็กน้อยเพื่อธรรมชาติที่สมบูรณ์"
        }
      ],
      glossary: {
        closures: { ph: "โคล-เชอร์ส", th: "การปิดให้บริการชั่วคราว", pos: "n" },
        caps: { ph: "แคปส์", th: "เพดานจำกัดจำนวน", pos: "n" },
        recover: { ph: "ริ-คัฟ-เวอร์", th: "ฟื้นตัว", pos: "v" },
        ecological: { ph: "อี-คะ-ลอจ-จิ-เคิล", th: "ด้านระบบนิเวศ", pos: "adj" },
        preserved: { ph: "พรี-เซิร์ฟด์", th: "ได้รับการอนุรักษ์", pos: "adj" }
      },
      questions: [
        { q: "วัตถุประสงค์หลักของการปิดเกาะและจำกัดจำนวนคนคืออะไร?", opts: ["ลดค่าแรงพนักงาน", "ให้แนวปะการังฟื้นตัว", "สร้างโรงแรมใหม่"], ans: 1, exp: "'to allow coral reefs to recover'" },
        { q: "สัญญาณบวกที่พบจากการสำรวจคือข้อใด?", opts: ["ฉลามแนวปะการังกลับมาในอ่าวน้ำตื้น", "น้ำทะเลอุ่นขึ้นมาก", "นักท่องเที่ยวลดลง 90%"], ans: 0, exp: "'reef sharks have returned to shallow bays'" },
        { q: "นักท่องเที่ยวมีท่าทีอย่างไรต่อราคาที่สูงขึ้นเล็กน้อย?", opts: ["ไม่พอใจและยกเลิกทริป", "ยินดีจ่ายเพื่อธรรมชาติที่สมบูรณ์", "ขอส่วนลดเพิ่ม"], ans: 1, exp: "'willing to pay slightly more for well-preserved nature'" }
      ]
    },
    {
      id: "r-b2-cover",
      level: "B2",
      category: "สมัครงาน",
      title: "Concise Cover Letter Excerpt",
      titleTh: "ตัวอย่างจดหมายสมัครงานกระชับได้ใจความ",
      paragraphs: [
        {
          en: "Throughout my four years as a Customer Success Lead, I have focused on turning complex onboarding steps into simple, welcoming experiences that keep clients engaged long-term.",
          th: "ตลอด 4 ปีในตำแหน่งหัวหน้าทีมดูแลลูกค้า ฉันมุ่งเน้นการเปลี่ยนขั้นตอนเริ่มต้นใช้งานที่ซับซ้อนให้เรียบง่ายและเป็นมิตร จนลูกค้าใช้งานต่อเนื่องระยะยาว"
        },
        {
          en: "In my current role, redesigning our welcome guide reduced support tickets by 28% within one quarter. I would welcome the chance to bring that same customer-first mindset to your growing Southeast Asia team.",
          th: "ในงานปัจจุบัน การออกแบบคู่มือต้อนรับใหม่ช่วยลดคำร้องแจ้งปัญหาได้ถึง 28% ภายในไตรมาสเดียว ฉันยินดีอย่างยิ่งหากได้นำแนวคิดที่ยึดลูกค้าเป็นศูนย์กลางนี้มาร่วมงานกับทีมเอเชียตะวันออกเฉียงใต้ของคุณ"
        }
      ],
      glossary: {
        onboarding: { ph: "ออน-บอร์ด-ดิง", th: "การพาผู้ใช้ใหม่เริ่มต้นใช้งาน", pos: "n" },
        engaged: { ph: "เอน-เกจด์", th: "มีส่วนร่วมอย่างต่อเนื่อง", pos: "adj" },
        quarter: { ph: "ควอ-เทอร์", th: "ไตรมาส (3 เดือน)", pos: "n" },
        mindset: { ph: "ไมนด์-เซต", th: "กรอบความคิด", pos: "n" }
      },
      questions: [
        { q: "ผู้สมัครมีประสบการณ์ทำงานด้านนี้มากี่ปี?", opts: ["2 ปี", "4 ปี", "10 ปี"], ans: 1, exp: "'Throughout my four years as a Customer Success Lead'" },
        { q: "ผลงานที่เป็นตัวเลขชัดเจนของผู้สมัครคืออะไร?", opts: ["เพิ่มยอดขาย 50%", "ลดคำร้องแจ้งปัญหาได้ 28%", "เปิดสาขาใหม่ 3 แห่ง"], ans: 1, exp: "'reduced support tickets by 28% within one quarter'" },
        { q: "ผู้สมัครต้องการร่วมงานกับทีมภูมิภาคใด?", opts: ["ยุโรป", "เอเชียตะวันออกเฉียงใต้", "อเมริกาเหนือ"], ans: 1, exp: "'your growing Southeast Asia team'" }
      ]
    },
    {
      id: "r-b2-sales",
      level: "B2",
      category: "ธุรกิจ",
      title: "Quarterly Performance Summary",
      titleTh: "สรุปผลประกอบการประจำไตรมาส",
      paragraphs: [
        {
          en: "Overall revenue rose by 14% in Q2, largely driven by repeat orders from mobile app users. Meanwhile, acquisition costs declined slightly thanks to stronger organic referrals.",
          th: "รายได้รวมในไตรมาส 2 เพิ่มขึ้น 14% โดยแรงขับเคลื่อนหลักมาจากยอดสั่งซื้อซ้ำของผู้ใช้แอปมือถือ ขณะเดียวกันต้นทุนหาลูกค้าใหม่ลดลงเล็กน้อยจากการบอกต่อแบบออร์แกนิกที่แข็งแรงขึ้น"
        },
        {
          en: "Looking ahead to Q3, our top priority is improving checkout speed on slower connections, as analytics indicate that most drop-offs still happen on the final payment screen.",
          th: "มองไปข้างหน้าในไตรมาส 3 เป้าหมายอันดับหนึ่งคือการเพิ่มความเร็วหน้าชำระเงินบนอินเทอร์เน็ตที่ช้า เนื่องจากข้อมูลวิเคราะห์ชี้ว่าผู้ใช้ส่วนใหญ่ยังหลุดออกตรงหน้าจ่ายเงินสุดท้าย"
        }
      ],
      glossary: {
        revenue: { ph: "เรฟ-เวะ-นิว", th: "รายได้รวม", pos: "n" },
        acquisition: { ph: "แอค-ควิ-ซิช-เชิน", th: "การได้มาซึ่งลูกค้าใหม่", pos: "n" },
        referrals: { ph: "ริ-เฟอร์-รัลส์", th: "การแนะนำบอกต่อ", pos: "n" },
        priority: { ph: "ไพร-ออ-ริ-ที", th: "ลำดับความสำคัญสูงสุด", pos: "n" },
        indicate: { ph: "อิน-ดิ-เคท", th: "ชี้ให้เห็นว่า", pos: "v" }
      },
      questions: [
        { q: "ปัจจัยหลักที่ทำให้รายได้ไตรมาส 2 โต 14% คืออะไร?", opts: ["ขึ้นราคาสินค้า", "ยอดสั่งซื้อซ้ำจากผู้ใช้แอปมือถือ", "ยิงโฆษณาเพิ่มเท่าตัว"], ans: 1, exp: "'largely driven by repeat orders from mobile app users'" },
        { q: "ทำไมต้นทุนหาลูกค้าใหม่ (acquisition costs) จึงลดลง?", opts: ["การบอกต่อแบบออร์แกนิกดีขึ้น", "ปิดแผนกการตลาด", "ลดพนักงาน"], ans: 0, exp: "'thanks to stronger organic referrals'" },
        { q: "เป้าหมายสำคัญที่สุดของไตรมาส 3 คืออะไร?", opts: ["เปลี่ยนโลโก้แอป", "ปรับความเร็วหน้าชำระเงิน", "เพิ่มสินค้าอีก 100 รายการ"], ans: 1, exp: "'top priority is improving checkout speed on slower connections'" }
      ]
    }
  ];
})();
