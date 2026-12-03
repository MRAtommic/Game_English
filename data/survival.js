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
        { en: "Check please. / Bill please.", ph: "เช็ค พลีส / บิล พลีส", th: "เก็บเงินด้วยครับ/ค่ะ" },
        { en: "Can I have water without ice?", ph: "แคน ไอ แฮฟ วอ-เทอะ วิธ-เอาท ไอซ์", th: "ขอน้ำเปล่าไม่ใส่น้ำแข็งได้ไหม" }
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
        { en: "Could you show me on the map?", ph: "คุด ยู โชว มี ออน เดอะ แมพ", th: "ช่วยชี้บนแผนที่ให้ดูหน่อยได้ไหม" }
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
        { en: "Can I have a bag, please?", ph: "แคน ไอ แฮฟ อะ แบ็ก พลีส", th: "ขอถุงใส่ของหน่อยได้ไหมครับ/คะ" }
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
        { en: "I lost my passport / wallet.", ph: "ไอ ลอสท มาย พาส-พอร์ท / วอล-เลท", th: "ฉันทำพาสปอร์ต / กระเป๋าสตางค์หาย" }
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
        { en: "Thank you for the opportunity.", ph: "แธงค ยู ฟอร์ ดิ ออพ-เพอะ-ทิว-นิ-ตี้", th: "ขอบคุณสำหรับโอกาสครับ/ค่ะ" }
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
