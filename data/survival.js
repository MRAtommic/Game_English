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
        { en: "What do you recommend here?", ph: "วอท ดู ยู เรค-คะ-เมนด เฮียร", th: "ที่นี่มีเมนูไหนแนะนำบ้างครับ/คะ" },
        { en: "Less sweet, please.", ph: "เลส สวีท พลีส", th: "ขอหวานน้อยครับ/ค่ะ" },
        { en: "No ice / extra ice, please.", ph: "โน ไอซ / เอ็กซ-ทรา ไอซ พลีส", th: "ไม่ใส่น้ำแข็ง / ขอเพิ่มน้ำแข็งครับ" },
        { en: "Could we have a table for two?", ph: "คุด วี แฮฟ อะ เท-เบิล ฟอร์ ทู", th: "ขอโต๊ะสำหรับ 2 ที่ได้ไหมครับ/คะ" }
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
        { en: "Which exit goes to the mall?", ph: "วิช เอ็ก-ซิท โกซ ทู เดอะ มอล", th: "ทางออกไหนเดินไปห้างครับ/คะ" },
        { en: "Go straight and turn left.", ph: "โก สเทรท แอนด เทิร์น เลฟท", th: "เดินตรงไปแล้วเลี้ยวซ้ายครับ/ค่ะ" },
        { en: "How long does it take to walk there?", ph: "ฮาว ลอง ดัส อิท เทค ทู วอค แดร", th: "เดินไปที่นั่นใช้เวลานานแค่ไหนครับ" },
        { en: "Does this bus go to the airport?", ph: "ดัส ดิส บัส โก ทู ดิ แอร-พอร์ท", th: "รถเมล์คันนี้ไปสนามบินไหมครับ/คะ" },
        { en: "Can I walk there from here?", ph: "แคน ไอ วอค แดร ฟรอม เฮียร", th: "จากตรงนี้เดินไปได้ไหมครับ/คะ" }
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
        { en: "Can I get a tax refund form?", ph: "แคน ไอ เก็ท อะ แทกซ รี-ฟันด ฟอรม", th: "ขอใบทำ Tax Refund คืนภาษีหน่อยได้ไหม" },
        { en: "Where is the fitting room?", ph: "แวร อิส เดอะ ฟิท-ทิง รูม", th: "ห้องลองเสื้ออยู่ตรงไหนครับ/คะ" },
        { en: "Can I try this on?", ph: "แคน ไอ ไทร ดิส ออน", th: "ขอลองตัวนี้ได้ไหมครับ/คะ" },
        { en: "I will take this one, please.", ph: "ไอ วิล เทค ดิส วัน พลีส", th: "ผม/ดิฉันเอาอันนี้ครับ/ค่ะ" }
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
        { en: "Where is the nearest pharmacy?", ph: "แวร อิส เดอะ เนีย-เรสท ฟาร-มะ-ซี่", th: "ร้านขายยาที่ใกล้ที่สุดอยู่ตรงไหนครับ" },
        { en: "I have a stomachache.", ph: "ไอ แฮฟ อะ สทัม-มัก-เอค", th: "ฉันปวดท้องครับ/ค่ะ" },
        { en: "Please call the police.", ph: "พลีส คอล เดอะ โพ-ลีซ", th: "กรุณาเรียกตำรวจให้ทีครับ" },
        { en: "I am allergic to seafood.", ph: "ไอ แอม อะ-เลอ-จิค ทู ซี-ฟูด", th: "ฉันแพ้อาหารทะเลครับ/ค่ะ" },
        { en: "Do you have medicine for a cold?", ph: "ดู ยู แฮฟ เมด-ดิ-ซิน ฟอร์ อะ โคลด", th: "มียาแก้หวัดไหมครับ/คะ" }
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
        { en: "Could you share your screen, please?", ph: "คุด ยู แชร ยัวร สกรีน พลีส", th: "รบกวนช่วยแชร์หน้าจอหน่อยได้ไหมครับ" },
        { en: "Can we reschedule the meeting?", ph: "แคน วี รี-สเกจ-จูล เดอะ มีท-ทิง", th: "เราขอเลื่อนเวลานัดประชุมได้ไหมครับ" },
        { en: "I will send the file by email.", ph: "ไอ วิล เซนด เดอะ ไฟล์ บาย อี-เมล", th: "ฉันจะส่งไฟล์ให้ทางอีเมลนะครับ" },
        { en: "That makes sense. Thank you!", ph: "แดท เมคส เซนซ แธงค ยู", th: "เข้าใจเลยครับ ขอบคุณมากครับ" },
        { en: "Sorry, I am a few minutes late.", ph: "ซอ-รี่ ไอ แอม อะ ฟิว มิน-นิทส เลท", th: "ขอโทษครับ ผมมาสายไปไม่กี่นาที" }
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
        { en: "My luggage did not arrive.", ph: "มาย ลัก-กิจ ดิด นอท อะ-ไรฟ", th: "กระเป๋าเดินทางของฉันยังไม่ออกมาเลยครับ" },
        { en: "Which gate is my flight?", ph: "วิช เกท อิส มาย ไฟลท", th: "เที่ยวบินของฉันขึ้นที่เกตไหนครับ" },
        { en: "Is my flight on time?", ph: "อิส มาย ไฟลท ออน ไทม", th: "เที่ยวบินของฉันตรงเวลาไหมครับ" },
        { en: "I have nothing to declare.", ph: "ไอ แฮฟ นัธ-ธิง ทู ดิ-แคลร", th: "ฉันไม่มีของต้องสำแดงภาษีครับ" },
        { en: "Where can I exchange money?", ph: "แวร แคน ไอ เอ็กซ-เชนจ มัน-นี่", th: "ฉันแลกเงินได้ที่ตรงไหนครับ/คะ" }
      ]
    },
    {
      id: "hotel",
      title: "โรงแรม & ที่พัก",
      phrases: [
        { en: "I have a reservation under my name.", ph: "ไอ แฮฟ อะ เรส-เซอ-เว-ชัน อัน-เดอะ มาย เนม", th: "ฉันจองห้องพักไว้ในชื่อของฉันครับ" },
        { en: "Can I leave my luggage here before check-in?", ph: "แคน ไอ ลีฟ มาย ลัก-กิจ เฮียร บี-ฟอร์ เช็ค-อิน", th: "ขอฝากกระเป๋าไว้ก่อนเวลาเช็กอินได้ไหมครับ" },
        { en: "What time is breakfast served?", ph: "วอท ไทม อิส เบรค-ฟัสท เซิฟด", th: "อาหารเช้าเปิดให้บริการกี่โมงครับ" },
        { en: "What is the Wi-Fi password?", ph: "วอท อิส เดอะ ไว-ไฟ พาส-เวิรด", th: "รหัสผ่าน Wi-Fi คืออะไรครับ" },
        { en: "Could I request a late check-out?", ph: "คุด ไอ รี-เควสท อะ เลท เช็ค-เอาท", th: "ขอเช็กเอาต์ช้ากว่ากำหนดหน่อยได้ไหมครับ" },
        { en: "The air conditioner in my room is not working.", ph: "ดิ แอร คอน-ดิ-ชัน-เนอะ อิน มาย รูม อิส นอท เวิรค-กิง", th: "แอร์ในห้องของฉันไม่ทำงานครับ" },
        { en: "Could I have extra towels, please?", ph: "คุด ไอ แฮฟ เอ็กซ-ทรา ทาว-เอิลส พลีส", th: "ขอผ้าขนหนูเพิ่มหน่อยได้ไหมครับ" },
        { en: "I would like to check out, please.", ph: "ไอ วูด ไลก์ ทู เช็ค เอาท พลีส", th: "ผม/ดิฉันขอเช็กเอาต์ครับ/ค่ะ" },
        { en: "My key card is not working.", ph: "มาย คี คารด อิส นอท เวิรค-กิง", th: "คีย์การ์ดห้องฉันใช้งานไม่ได้ครับ" },
        { en: "Could you call a taxi for me?", ph: "คุด ยู คอล อะ แทก-ซี ฟอร์ มี", th: "ช่วยเรียกแท็กซี่ให้ฉันหน่อยได้ไหมครับ" }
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
        { en: "Thank you so much, you are a lifesaver!", ph: "แธงค ยู โซ มัช ยู อาร อะ ไลฟ-เซฟ-เวอะ", th: "ขอบคุณมากๆ เลย คุณช่วยชีวิตฉันไว้แท้ๆ!" },
        { en: "Excuse me, could you help me for a second?", ph: "เอ็กซ-คิวซ มี คุด ยู เฮลพ มี ฟอร์ อะ เซค-เคินด", th: "ขอโทษครับ ช่วยผมสักครู่ได้ไหมครับ" },
        { en: "No problem at all!", ph: "โน พรอบ-เบลิม แอท ออล", th: "ไม่มีปัญหาเลยครับ/ค่ะ" },
        { en: "Take your time.", ph: "เทค ยัวร ไทม", th: "ตามสบายเลยครับ ไม่ต้องรีบ" },
        { en: "Have a great day!", ph: "แฮฟ อะ เกรท เดย", th: "ขอให้มีวันที่ดีนะครับ/คะ" }
      ]
    },
    {
      id: "small_talk",
      title: "ทักทาย & แนะนำตัว (Small Talk)",
      phrases: [
        { en: "Hi! How is your day going?", ph: "ไฮ ฮาว อิส ยัวร เดย โก-อิง", th: "สวัสดี วันนี้เป็นยังไงบ้าง?" },
        { en: "Pretty good, thanks! How about you?", ph: "พริท-ตี้ กูด แธงคส ฮาว อะ-เบาท ยู", th: "ดีเลยครับ ขอบคุณ แล้วคุณล่ะ?" },
        { en: "Where are you from?", ph: "แวร อาร ยู ฟรอม", th: "คุณมาจากประเทศอะไรครับ/คะ" },
        { en: "I am from Thailand.", ph: "ไอ แอม ฟรอม ไท-แลนด", th: "ฉันมาจากประเทศไทยครับ/ค่ะ" },
        { en: "What do you do for a living?", ph: "วอท ดู ยู ดู ฟอร์ อะ ลิฟ-วิง", th: "คุณทำงานอะไรครับ/คะ" },
        { en: "I work in a company.", ph: "ไอ เวิรค อิน อะ คัม-พะ-นี่", th: "ฉันทำงานบริษัทครับ/ค่ะ" },
        { en: "What do you like to do in your free time?", ph: "วอท ดู ยู ไลก์ ทู ดู อิน ยัวร ฟรี ไทม", th: "เวลาว่างคุณชอบทำอะไรครับ" },
        { en: "Long time no see!", ph: "ลอง ไทม โน ซี", th: "ไม่ได้เจอกันนานเลย!" },
        { en: "It was nice talking to you.", ph: "อิท วอส ไนซ ทอค-กิง ทู ยู", th: "ดีใจที่ได้คุยกับคุณนะครับ" },
        { en: "Keep in touch!", ph: "คีพ อิน ทัช", th: "ติดต่อกันไว้นะ!" }
      ]
    },
    {
      id: "rescue",
      title: "เมื่อฟังไม่ทัน & ขอให้พูดซ้ำ",
      phrases: [
        { en: "Sorry, could you say that again?", ph: "ซอ-รี่ คุด ยู เซย แดท อะ-เกน", th: "ขอโทษครับ ช่วยพูดอีกครั้งได้ไหมครับ" },
        { en: "Could you speak a bit slower?", ph: "คุด ยู สพีค อะ บิท สโลว-เออะ", th: "ช่วยพูดช้าลงอีกนิดได้ไหมครับ" },
        { en: "My English is still improving.", ph: "มาย อิง-กลิช อิส สทิล อิม-พรูฟ-วิง", th: "ภาษาอังกฤษฉันกำลังฝึกอยู่ครับ" },
        { en: "What does this word mean?", ph: "วอท ดัส ดิส เวิรด มีน", th: "คำนี้แปลว่าอะไรครับ/คะ" },
        { en: "How do you spell that?", ph: "ฮาว ดู ยู สเปล แดท", th: "คำนั้นสะกดยังไงครับ/คะ" },
        { en: "How do you say this in English?", ph: "ฮาว ดู ยู เซย ดิส อิน อิง-กลิช", th: "คำนี้ภาษาอังกฤษพูดว่ายังไงครับ" },
        { en: "Give me one second to check.", ph: "กิฟ มี วัน เซค-เคินด ทู เช็ค", th: "ขอฉันเช็กสักวินาทีนะครับ" },
        { en: "Do you mean...?", ph: "ดู ยู มีน", th: "คุณหมายถึง...ใช่ไหมครับ" },
        { en: "Let me translate this quickly.", ph: "เลท มี แทรนส-เลท ดิส ควิค-ลี่", th: "ขอฉันแปลอันนี้แป๊บเดียวนะครับ" },
        { en: "Oh, I understand now! Thank you.", ph: "โอ ไอ อัน-เดอะ-สแทนด นาว แธงค ยู", th: "อ๋อ ตอนนี้เข้าใจแล้ว ขอบคุณมากครับ" }
      ]
    },
    {
      id: "commute",
      title: "แท็กซี่ Grab & รถไฟฟ้า",
      phrases: [
        { en: "Please take me to this address.", ph: "พลีส เทค มี ทู ดิส แอด-เดรส", th: "กรุณาพาฉันไปที่อยู่นี้ครับ/ค่ะ" },
        { en: "You can drop me off right here.", ph: "ยู แคน ดรอป มี ออฟ ไรท เฮียร", th: "จอดส่งฉันตรงนี้ได้เลยครับ/ค่ะ" },
        { en: "Keep the change, thank you.", ph: "คีพ เดอะ เชนจ แธงค ยู", th: "ไม่ต้องทอนครับ/ค่ะ ขอบคุณ" },
        { en: "Which line goes to Siam?", ph: "วิช ไลน โกซ ทู สยาม", th: "สายไหนไปสยามครับ/คะ" },
        { en: "Where can I buy a train ticket?", ph: "แวร แคน ไอ บาย อะ เทรน ทิค-เคท", th: "ซื้อตั๋วรถไฟฟ้าได้ที่ตรงไหนครับ" },
        { en: "Please turn on the meter.", ph: "พลีส เทิร์น ออน เดอะ มี-เทอะ", th: "กรุณากดมิเตอร์ด้วยครับ/ค่ะ" },
        { en: "The traffic is really heavy today.", ph: "เดอะ แทรฟ-ฟิค อิส เรียล-ลี่ เฮฟ-วี่ ทู-เดย", th: "วันนี้รถติดมากจริงๆ" },
        { en: "Am I on the right platform?", ph: "แอม ไอ ออน เดอะ ไรท แพลท-ฟอรม", th: "ฉันยืนถูกชานชาลาไหมครับ/คะ" },
        { en: "How many stops to the station?", ph: "ฮาว เม-นี่ สทอพส ทู เดอะ สเต-ชัน", th: "อีกกี่สถานีถึงปลายทางครับ" },
        { en: "I missed the last train.", ph: "ไอ มิสท เดอะ ลาสท เทรน", th: "ฉันตกรถไฟขบวนสุดท้ายแล้ว" }
      ]
    },
    {
      id: "phone_delivery",
      title: "โทรศัพท์ แชต & เดลิเวอรี",
      phrases: [
        { en: "Hello, who is speaking?", ph: "ฮัล-โล ฮู อิส สพีค-กิง", th: "สวัสดีครับ/ค่ะ นั่นใครพูดอยู่ครับ" },
        { en: "Please leave it at the lobby.", ph: "พลีส ลีฟ อิท แอท เดอะ ลอบ-บี้", th: "กรุณาวางไว้ที่ล็อบบี้ได้เลยครับ/ค่ะ" },
        { en: "I am on my way.", ph: "ไอ แอม ออน มาย เวย", th: "กำลังไปแล้วครับ/ค่ะ" },
        { en: "Sorry, I am running late.", ph: "ซอ-รี่ ไอ แอม รัน-นิง เลท", th: "ขอโทษนะ ฉันน่าจะไปสายนิดหน่อย" },
        { en: "Can I call you back in five minutes?", ph: "แคน ไอ คอล ยู แบค อิน ไฟฟ มิน-นิทส", th: "ขอโทรกลับอีก 5 นาทีได้ไหมครับ" },
        { en: "I will text you the location.", ph: "ไอ วิล เท็กซท ยู เดอะ โล-เค-ชัน", th: "เดี๋ยวส่งโลเคชันให้ทางแชตนะครับ" },
        { en: "Sorry, the line is breaking up.", ph: "ซอ-รี่ เดอะ ไลน อิส เบรก-กิง อัพ", th: "ขอโทษครับ สัญญาณสายขาดๆ หายๆ" },
        { en: "Let me know when you arrive.", ph: "เลท มี โนว เวน ยู อะ-ไรฟ", th: "ถึงแล้วบอกผมด้วยนะครับ" },
        { en: "Please call me when you get here.", ph: "พลีส คอล มี เวน ยู เก็ท เฮียร", th: "มาถึงแล้วโทรหาฉันด้วยนะครับ" },
        { en: "Got it, thanks for the update!", ph: "ก็อท อิท แธงคส ฟอร์ ดิ อัพ-เดท", th: "รับทราบครับ ขอบคุณที่อัปเดต!" }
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
