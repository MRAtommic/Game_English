(function () {
  var DATA = (window.LINGO_DATA = window.LINGO_DATA || {});

  DATA.SURVIVAL_CATEGORIES = [
    {
      id: "food",
      title: "สั่งอาหาร & เครื่องดื่ม",
      phrases: [
        { en: "Can I see the menu, please?", ph: "แคน ไอ ซี เดอะ เมน-ยู พลีส", th: "ขอดูเมนูหน่อยได้ไหมครับ/คะ" },
        { en: "Not spicy, please.", ph: "นอท สไป-ซี่ พลีส", th: "ขอแบบไม่เผ็ดครับ/ค่ะ" },
        { en: "I am allergic to peanuts.", ph: "ไอ แอม อะ-เลอ-จิค ทู พี-นัทส", th: "ฉันแพ้ถั่วลิสง" },
        { en: "Check, please.", ph: "เช็ค พลีส", th: "เก็บเงินด้วยครับ/ค่ะ (หรือพูดว่า Bill, please.)" },
        { en: "Can I have water without ice?", ph: "แคน ไอ แฮฟ วอ-เทอะ วิธ-เอาท ไอซ์", th: "ขอน้ำเปล่าไม่ใส่น้ำแข็งได้ไหม" },
        { en: "Could I get this to go, please?", ph: "คุด ไอ เก็ท ดิส ทู โก พลีส", th: "ขอห่อกลับบ้านหน่อยได้ไหมครับ/คะ" },
        { en: "What do you recommend here?", ph: "วอท ดู ยู เรค-คะ-เมนด เฮียร", th: "ที่นี่มีเมนูไหนแนะนำบ้างครับ/คะ" }
      ]
    },
    {
      id: "direction",
      title: "ถามทาง & การเดินทาง",
      phrases: [
        { en: "Excuse me, where is the restroom?", ph: "เอ็กซ-คิวซ มี แวร อิส เดอะ เรสท-รูม", th: "ขอโทษครับ/ค่ะ ห้องน้ำอยู่ทางไหน" },
        { en: "How do I get to the train station?", ph: "ฮาว ดู ไอ เก็ท ทู เดอะ เทรน สเต-ชัน", th: "ไปสถานีรถไฟยังไงครับ/คะ" },
        { en: "Please stop right here.", ph: "พลีส สตอป ไรท เฮียร", th: "กรุณาจอดตรงนี้ครับ/ค่ะ" },
        { en: "Is it far from here?", ph: "อิส อิท ฟาร ฟรอม เฮียร", th: "ไกลจากตรงนี้ไหมครับ/คะ" },
        { en: "Could you show me on the map?", ph: "คุด ยู โชว มี ออน เดอะ แมพ", th: "ช่วยชี้บนแผนที่ให้ดูหน่อยได้ไหม" },
        { en: "Which exit goes to the mall?", ph: "วิช เอ็ก-ซิท โกซ ทู เดอะ มอล", th: "ทางออกไหนเดินไปห้างครับ/คะ" }
      ]
    },
    {
      id: "shopping",
      title: "ซื้อของ & ต่อราคา",
      phrases: [
        { en: "How much is this?", ph: "ฮาว มัช อิส ดิส", th: "อันนี้ราคาเท่าไรครับ/คะ" },
        { en: "Can you give me a discount?", ph: "แคน ยู กิฟ มี อะ ดิส-เคานท", th: "ลดราคาให้หน่อยได้ไหม" },
        { en: "Do you accept credit cards?", ph: "ดู ยู แอค-เซพท เคร-ดิต คารดส", th: "รับบัตรเครดิตไหมครับ/คะ" },
        { en: "I am just looking, thank you.", ph: "ไอ แอม จัสท ลุค-กิง แธงค ยู", th: "ขอดูเฉยๆ ก่อนครับ/ค่ะ ขอบคุณ" },
        { en: "Can I have a bag, please?", ph: "แคน ไอ แฮฟ อะ แบ็ก พลีส", th: "ขอถุงใส่ของหน่อยได้ไหมครับ/คะ" },
        { en: "Do you have this in a larger size?", ph: "ดู ยู แฮฟ ดิส อิน อะ ลาร-เจอะ ไซซ", th: "ตัวนี้มีไซส์ใหญ่กว่านี้ไหมครับ/คะ" },
        { en: "Can I get a tax refund form?", ph: "แคน ไอ เก็ท อะ แทกซ รี-ฟันด ฟอรม", th: "ขอใบทำ Tax Refund คืนภาษีหน่อยได้ไหม" }
      ]
    },
    {
      id: "emergency",
      title: "โรงพยาบาล & ฉุกเฉิน",
      phrases: [
        { en: "Please help me!", ph: "พลีส เฮลพ มี", th: "ช่วยด้วยครับ/ค่ะ!" },
        { en: "I need to see a doctor.", ph: "ไอ นีด ทู ซี อะ ดอค-เทอะ", th: "ฉันต้องการพบหมอ" },
        { en: "I have a fever and headache.", ph: "ไอ แฮฟ อะ ฟี-เวอะ แอนด เฮด-เอค", th: "ฉันมีไข้และปวดหัว" },
        { en: "Please call an ambulance.", ph: "พลีส คอล แอน แอม-บิว-แลนซ", th: "กรุณาเรียกรถพยาบาลให้ที" },
        { en: "I lost my passport.", ph: "ไอ ลอสท มาย พาส-พอร์ท", th: "ฉันทำพาสปอร์ตหาย (กระเป๋าสตางค์ใช้คำว่า wallet)" },
        { en: "Where is the nearest pharmacy?", ph: "แวร อิส เดอะ เนีย-เรสท ฟาร-มะ-ซี่", th: "ร้านขายยาที่ใกล้ที่สุดอยู่ตรงไหนครับ" }
      ]
    },
    {
      id: "work",
      title: "ทำงาน & สัมภาษณ์งาน",
      phrases: [
        { en: "Nice to meet you. My name is...", ph: "ไนซ ทู มีท ยู มาย เนม อิส", th: "ยินดีที่ได้รู้จักครับ/ค่ะ ผม/ดิฉันชื่อ..." },
        { en: "Could you speak a little slower, please?", ph: "คุด ยู สพีค อะ ลิท-เทิล สโลว-เออะ พลีส", th: "ช่วยพูดช้าลงอีกนิดได้ไหมครับ/คะ" },
        { en: "Let me double check and get back to you.", ph: "เลท มี ดับ-เบิล เช็ค แอนด เก็ท แบค ทู ยู", th: "ขอเช็กให้ชัวร์แล้วจะแจ้งกลับนะครับ/คะ" },
        { en: "I have experience in this field.", ph: "ไอ แฮฟ เอ็กซ-เพีย-เรียนซ อิน ดิส ฟีลด", th: "ฉันมีประสบการณ์ด้านนี้ครับ/ค่ะ" },
        { en: "Thank you for the opportunity.", ph: "แธงค ยู ฟอร์ ดิ ออพ-เพอะ-ทิว-นิ-ตี้", th: "ขอบคุณสำหรับโอกาสครับ/ค่ะ" },
        { en: "Could you share your screen, please?", ph: "คุด ยู แชร ยัวร สกรีน พลีส", th: "รบกวนช่วยแชร์หน้าจอหน่อยได้ไหมครับ" }
      ]
    },
    {
      id: "airport",
      title: "สนามบิน & ผ่าน ตม.",
      phrases: [
        { en: "I am here for sightseeing.", ph: "ไอ แอม เฮียร ฟอร์ ไซท-ซี-อิง", th: "ฉันมาท่องเที่ยวครับ/ค่ะ" },
        { en: "I will stay for five days.", ph: "ไอ วิล สเตย ฟอร์ ไฟฟ เดยซ", th: "ฉันจะพักอยู่ 5 วันครับ/ค่ะ" },
        { en: "Here is my return ticket and hotel booking.", ph: "เฮียร อิส มาย รี-เทิน ทิค-เคท แอนด โฮ-เทล บุค-กิง", th: "นี่ตั๋วขากลับและใบจองโรงแรมของฉันครับ" },
        { en: "Could I have a window seat, please?", ph: "คุด ไอ แฮฟ อะ วิน-โดว ซีท พลีส", th: "ขอที่นั่งติดหน้าต่างหน่อยได้ไหมครับ" },
        { en: "Where is baggage claim for this flight?", ph: "แวร อิส แบ็ก-กิจ เคลม ฟอร์ ดิส ไฟลท", th: "สายพานรับกระเป๋าของไฟลต์นี้อยู่ตรงไหนครับ" },
        { en: "My luggage did not arrive.", ph: "มาย ลัก-กิจ ดิด นอท อะ-ไรฟ", th: "กระเป๋าเดินทางของฉันยังไม่ออกมาเลยครับ" }
      ]
    },
    {
      id: "hotel",
      title: "โรงแรม & ที่พัก",
      phrases: [
        { en: "I have a reservation under my name.", ph: "ไอ แอม แฮฟ อะ เรส-เซอ-เว-ชัน อัน-เดอะ มาย เนม", th: "ฉันจองห้องพักไว้ในชื่อของฉันครับ" },
        { en: "Can I leave my luggage here before check-in?", ph: "แคน ไอ ลีฟ มาย ลัก-กิจ เฮียร บี-ฟอร์ เช็ค-อิน", th: "ขอฝากกระเป๋าไว้ก่อนเวลาเช็กอินได้ไหมครับ" },
        { en: "What time is breakfast served?", ph: "วอท ไทม อิส เบรค-ฟัสท เซิฟด", th: "อาหารเช้าเปิดให้บริการกี่โมงครับ" },
        { en: "What is the Wi-Fi password?", ph: "วอท อิส เดอะ ไว-ไฟ พาส-เวิรด", th: "รหัสผ่าน Wi-Fi คืออะไรครับ" },
        { en: "Could I request a late check-out?", ph: "คุด ไอ รี-เควสท อะ เลท เช็ค-เอาท", th: "ขอเช็กเอาต์ช้ากว่ากำหนดหน่อยได้ไหมครับ" },
        { en: "The air conditioner in my room is not working.", ph: "ดิ แอร คอน-ดิ-ชัน-เนอะ อิน มาย รูม อิส นอท เวิรค-กิง", th: "แอร์ในห้องของฉันไม่ทำงานครับ" }
      ]
    },
    {
      id: "daily_chat",
      title: "คุยฉุกเฉิน & ขอความช่วยเหลือ",
      phrases: [
        { en: "Sorry, I did not quite catch that.", ph: "ซอ-รี่ ไอ ดิด นอท ไควท แคทช แดท", th: "ขอโทษนะ เมื่อกี้ฉันฟังไม่ค่อยทัน" },
        { en: "Could you write it down for me?", ph: "คุด ยู ไรท อิท ดาวน ฟอร์ มี", th: "รบกวนช่วยเขียนให้ดูหน่อยได้ไหมครับ" },
        { en: "Would you mind taking a photo for us?", ph: "วูด ยู ไมนด เทค-กิง อะ โฟ-โท ฟอร์ อัส", th: "รบกวนช่วยถ่ายรูปให้พวกเราหน่อยได้ไหมครับ" },
        { en: "Is there a convenience store nearby?", ph: "อิส แดร อะ คอน-วี-เนียนซ สตอร เนียร-บาย", th: "แถวนี้มีร้านสะดวกซื้อใกล้ๆ ไหมครับ" },
        { en: "Can I charge my phone here?", ph: "แคน ไอ ชารจ มาย โฟน เฮียร", th: "ขอชาร์จมือถือตรงนี้หน่อยได้ไหมครับ" },
        { en: "Thank you so much, you are a lifesaver!", ph: "แธงค ยู โซ มัช ยู อาร อะ ไลฟ-เซฟ-เวอะ", th: "ขอบคุณมากๆ เลย คุณช่วยชีวิตฉันไว้แท้ๆ!" }
      ]
    }
  ];

  DATA.CAMPAIGN_CHAPTERS = [
    {
      id: "camp-1",
      title: "บทที่ 1: บักแหล่ฝึกเอาตัวรอดในเมือง",
      desc: "ผ่านด่านร้านสะดวกซื้อ คาเฟ่ และตลาด",
      storyIds: ["story-convenience", "story-cafe", "story-market"],
      rewardXp: 15
    },
    {
      id: "camp-2",
      title: "บทที่ 2: บักแหล่ออกเดินทาง",
      desc: "ผ่านด่านรถไฟฟ้า BTS และสนามบิน",
      storyIds: ["story-bts", "story-airport"],
      rewardXp: 15
    },
    {
      id: "camp-3",
      title: "บทที่ 3: บักแหล่ทำงาน & บริการ",
      desc: "ผ่านด่านร้านอาหาร โรงแรม และสัมภาษณ์งาน",
      storyIds: ["story-restaurant", "story-hotel", "story-job-interview"],
      rewardXp: 20
    },
    {
      id: "camp-4",
      title: "บทที่ 4: บักแหล่รับมือเหตุฉุกเฉิน",
      desc: "ผ่านด่านโรงพยาบาลครบทุกสถานการณ์",
      storyIds: ["story-hospital"],
      rewardXp: 15
    }
  ];
})();
