(function () {
  window.LINGO_DATA = window.LINGO_DATA || {};

  window.LINGO_DATA.TINGLISH_SETS = [
    {
      id: "tinglish-set-1",
      order: 1,
      title: "กับดักชีวิตประจำวัน",
      subtitle: "เปิดไฟ เล่นมือถือ กินยา เช็กบิล — เลิกแปลตรงตัวแล้วพูดให้เหมือนฝรั่ง",
      items: [
        {
          id: "tg-1-1",
          wrongEn: "Please open the light.",
          intentTh: "ช่วยเปิดไฟหน่อยครับ",
          options: ["Please open the light now.", "Please turn on the light.", "Please switch on light now."],
          answerIdx: 1,
          naturalEn: "Please turn on the light.",
          phoneticTh: "พลีส เทิร์น ออน เดอะ ไลท์",
          whyTh: "ภาษาอังกฤษใช้ 'turn on / turn off' กับเครื่องใช้ไฟฟ้าและไฟ ไม่ใช้ open/close (open ใช้กับประตู หน้าต่าง กล่อง)"
        },
        {
          id: "tg-1-2",
          wrongEn: "I like to play phone before sleep.",
          intentTh: "ฉันชอบเล่นมือถือก่อนนอน",
          options: ["I like to use my phone before bed.", "I like to play phone before sleep.", "I like to touch phone before bed."],
          answerIdx: 0,
          naturalEn: "I like to use my phone before bed.",
          phoneticTh: "ไอ ไลค์ ทู ยูส มาย โฟน บิฟอร์ เบด",
          whyTh: "คนไทยพูดว่า 'เล่นมือถือ' แต่ฝรั่งใช้ 'use my phone' หรือ 'scroll on my phone' ส่วนคำว่า play ใช้กับกีฬา เกม หรือดนตรี"
        },
        {
          id: "tg-1-3",
          wrongEn: "Check bill, please!",
          intentTh: "ขอคิดเงินด้วยครับ (ในร้านอาหาร)",
          options: ["Check bill, please!", "Count money, please!", "The check, please!"],
          answerIdx: 2,
          naturalEn: "The check, please!",
          phoneticTh: "เดอะ เช็ค พลีส",
          whyTh: "ฝรั่งไม่พูดติดกันว่า 'check bill' แต่ใช้ 'the check, please' (อเมริกัน) หรือ 'the bill, please' (อังกฤษ)"
        },
        {
          id: "tg-1-4",
          wrongEn: "Did you eat medicine yet?",
          intentTh: "คุณกินยาหรือยัง?",
          options: ["Did you eat all the medicine yet?", "Have you taken your medicine yet?", "Did you drink your medicine already?"],
          answerIdx: 1,
          naturalEn: "Have you taken your medicine yet?",
          phoneticTh: "แฮฟ ยู เทคเคิ่น ยัวร์ เมดิซิน เย็ท",
          whyTh: "การกินยาในภาษาอังกฤษใช้ 'take medicine' ไม่ใช้ eat หรือ drink"
        },
        {
          id: "tg-1-5",
          wrongEn: "These two shirts are same same.",
          intentTh: "เสื้อสองตัวนี้เหมือนกันเลย",
          options: ["These two shirts are really same same.", "These two shirts are pretty much the same.", "These two shirts are look very much same."],
          answerIdx: 1,
          naturalEn: "These two shirts are pretty much the same.",
          phoneticTh: "ดีส ทู เชิร์ทส์ อาร์ พริตตี้ มัช เดอะ เซม",
          whyTh: "ฝรั่งไม่พูดซ้ำคำว่า 'same same' และต้องมี 'the' นำหน้า same เสมอ เช่น 'the same' หรือ 'pretty much the same'"
        },
        {
          id: "tg-1-6",
          wrongEn: "Last night I slept very late (at 2 AM).",
          intentTh: "เมื่อคืนฉันนอนดึกมาก (ตี 2)",
          options: ["Last night I stayed up very late.", "Last night I slept very late.", "Yesterday night I sleep late."],
          answerIdx: 0,
          naturalEn: "Last night I stayed up very late.",
          phoneticTh: "ลาสท์ ไนท์ ไอ สเตย์ด อัพ เวรี่ เลท",
          whyTh: "'sleep late' ฝรั่งแปลว่า 'ตื่นสาย' ถ้าจะบอกว่า 'นอนดึก (ไม่ยอมนอน)' ต้องใช้ 'stay up late'"
        },
        {
          id: "tg-1-7",
          wrongEn: "Let's go back to home now.",
          intentTh: "กลับบ้านกันเถอะตอนนี้",
          options: ["Let's go back to home now.", "Let's go home now.", "Let's return home back now."],
          answerIdx: 1,
          naturalEn: "Let's go home now.",
          phoneticTh: "เล็ทส์ โก โฮม นาว",
          whyTh: "ใช้ 'go home' สั้นๆ ได้เลย ไม่ต้องมี to หรือ back ซ้อน (home ทำหน้าที่บอกทิศทางอยู่แล้ว)"
        },
        {
          id: "tg-1-8",
          wrongEn: "I go to take a rest in my room.",
          intentTh: "ฉันขอตัวไปพักผ่อนในห้องนะ",
          options: ["I'm going to get some rest in my room.", "I go to take a rest in my room.", "I will rest myself in room."],
          answerIdx: 0,
          naturalEn: "I'm going to get some rest in my room.",
          phoneticTh: "ไอม์ โกอิ้ง ทู เก็ท ซัม เรสท์ อิน มาย รูม",
          whyTh: "ฝรั่งนิยมใช้ 'get some rest' หรือ 'relax' มากกว่า 'take a rest' ที่ฟังดูเป็นทางการหรือแปลตรงตัว"
        }
      ]
    },
    {
      id: "tinglish-set-2",
      order: 2,
      title: "กับดักความรู้สึกและคำขยาย",
      subtitle: "very like, I'm boring, no have — แก้คำขยายให้เป๊ะ 100%",
      items: [
        {
          id: "tg-2-1",
          wrongEn: "I very like Thai food.",
          intentTh: "ฉันชอบอาหารไทยมากๆ",
          options: ["I very like Thai food.", "I really like Thai food.", "I like very much Thai food."],
          answerIdx: 1,
          naturalEn: "I really like Thai food.",
          phoneticTh: "ไอ เรียลลี่ ไลค์ ไทย ฟู้ด",
          whyTh: "'very' ห้ามวางหน้าคำกริยาอย่าง like/love/want ต้องใช้ 'really like' หรือ 'like ... very much' (วางท้ายประโยค)"
        },
        {
          id: "tg-2-2",
          wrongEn: "I am boring today.",
          intentTh: "วันนี้ฉันรู้สึกเบื่อจัง",
          options: ["I am boring today.", "I am bored today.", "Today I feel boring."],
          answerIdx: 1,
          naturalEn: "I am bored today.",
          phoneticTh: "ไอ แอม บอร์ด ทูเดย์",
          whyTh: "'I am boring' แปลว่า 'ฉันเป็นคนน่าเบื่อ'! ถ้ารู้สึกเบื่อต้องเติม -ed เป็น 'I am bored'"
        },
        {
          id: "tg-2-3",
          wrongEn: "I am interesting in English.",
          intentTh: "ฉันสนใจเรียนภาษาอังกฤษ",
          options: ["I am interesting in English.", "I am interested in English.", "I interest in English."],
          answerIdx: 1,
          naturalEn: "I am interested in English.",
          phoneticTh: "ไอ แอม อินเทอเรสเต็ด อิน อิงลิช",
          whyTh: "ความรู้สึกของคนใช้ -ed ('interested in'), ส่วนสิ่งที่น่าสนใจใช้ -ing ('English is interesting')"
        },
        {
          id: "tg-2-4",
          wrongEn: "Sorry, I no have cash.",
          intentTh: "ขอโทษนะ ฉันไม่มีเงินสดเลย",
          options: ["Sorry, I no have cash right now.", "Sorry, I don't have any cash.", "Sorry, I not have cash right now."],
          answerIdx: 1,
          naturalEn: "Sorry, I don't have any cash.",
          phoneticTh: "ซอรี่ ไอ ด้อนท์ แฮฟ เอนี่ แคช",
          whyTh: "ปฏิเสธคำกริยา have ในปัจจุบันต้องใช้ 'don't have' (หรือ 'doesn't have' กับ he/she) ห้ามใช้ 'no have' ตรงๆ"
        },
        {
          id: "tg-2-5",
          wrongEn: "I not yet finish my work.",
          intentTh: "ฉันยังทำงานไม่เสร็จเลย",
          options: ["I not yet finish my work today.", "I haven't finished my work yet.", "I no finish my work yet today."],
          answerIdx: 1,
          naturalEn: "I haven't finished my work yet.",
          phoneticTh: "ไอ แฮฟเวินท์ ฟินิชท์ มาย เวิร์ค เย็ท",
          whyTh: "คำว่า 'ยังไม่...' ในภาษาอังกฤษวาง 'yet' ไว้ท้ายประโยคปฏิเสธ เช่น 'I haven't finished yet' หรือสั้นๆ 'Not yet'"
        },
        {
          id: "tg-2-6",
          wrongEn: "I think no.",
          intentTh: "ฉันคิดว่าไม่ใช่นะ / ไม่น่าใช่",
          options: ["I think no.", "I don't think so.", "I think not so."],
          answerIdx: 1,
          naturalEn: "I don't think so.",
          phoneticTh: "ไอ ด้อนท์ ติ๊งค์ โซ",
          whyTh: "ฝรั่งปฏิเสธความคิดด้วยรูปประโยค 'I don't think so.' เสมอ (และถ้าเห็นด้วยใช้ 'I think so.')"
        },
        {
          id: "tg-2-7",
          wrongEn: "This coffee is too much good!",
          intentTh: "กาแฟแก้วนี้อร่อยมากๆ เลย!",
          options: ["This coffee is too much good!", "This coffee is so good!", "This coffee is very much good!"],
          answerIdx: 1,
          naturalEn: "This coffee is so good!",
          phoneticTh: "ดิส คอฟฟี่ อิส โซ กู้ด",
          whyTh: "'too much' ใช้กับคำนามนับไม่ได้และมักแปลว่า 'มากเกินไปจนแย่' ส่วนชมว่าดีมากใช้ 'so good' หรือ 'really good'"
        },
        {
          id: "tg-2-8",
          wrongEn: "Today has so many rain.",
          intentTh: "วันนี้ฝนตกหนักมาก",
          options: ["Today has so many heavy rain.", "It's raining heavily today.", "Today is very many rain falling."],
          answerIdx: 1,
          naturalEn: "It's raining heavily today.",
          phoneticTh: "อิทส์ เรนนิ่ง เฮฟวี่ลี่ ทูเดย์",
          whyTh: "สภาพอากาศและฝนในภาษาอังกฤษใช้ 'It's ...' นำหน้า ไม่ใช้ 'Today has ...' และฝนตกหนักใช้ 'raining heavily / raining hard'"
        }
      ]
    },
    {
      id: "tinglish-set-3",
      order: 3,
      title: "กับดักถาม-ตอบและการเดินทาง",
      subtitle: "You go where?, Wait me, Send me — ถามฝรั่งให้เป็นธรรมชาติ",
      items: [
        {
          id: "tg-3-1",
          wrongEn: "You go where?",
          intentTh: "คุณจะไปไหนเหรอ?",
          options: ["You want to go where?", "Where are you going?", "Where you go right now?"],
          answerIdx: 1,
          naturalEn: "Where are you going?",
          phoneticTh: "แวร์ อาร์ ยู โกอิ้ง",
          whyTh: "ประโยคคำถามภาษาอังกฤษต้องเอาคำถาม (Where/What/When/How) ขึ้นต้นประโยคเสมอ ไม่วางไว้ท้ายประโยคเหมือนภาษาไทย"
        },
        {
          id: "tg-3-2",
          wrongEn: "Wait me a minute!",
          intentTh: "รอฉันแป๊บหนึ่งนะ!",
          options: ["Wait me for just a minute!", "Wait for me a minute!", "Wait to me for one minute!"],
          answerIdx: 1,
          naturalEn: "Wait for me a minute!",
          phoneticTh: "เวท ฟอร์ มี อะ มินิท",
          whyTh: "คำว่า 'wait' เมื่อตามด้วยคนหรือสิ่งที่รอ ต้องมี 'for' เสมอ เป็น 'Wait for me!'"
        },
        {
          id: "tg-3-3",
          wrongEn: "How much price is this?",
          intentTh: "อันนี้ราคาเท่าไหร่ครับ?",
          options: ["How much price is this?", "How much is this?", "What price money is this?"],
          answerIdx: 1,
          naturalEn: "How much is this?",
          phoneticTh: "ฮาว มัช อิส ดิส",
          whyTh: "'How much' หมายถึงราคาเท่าไหร่อยู่แล้ว ไม่ต้องเติมคำว่า price ซ้ำอีก"
        },
        {
          id: "tg-3-4",
          wrongEn: "Can you send me home?",
          intentTh: "ช่วยไปส่งฉันที่บ้านหน่อยได้ไหม?",
          options: ["Can you send me back to home?", "Can you give me a ride home?", "Can you post me back to home?"],
          answerIdx: 1,
          naturalEn: "Can you give me a ride home?",
          phoneticTh: "แคน ยู กิฟ มี อะ ไรด์ โฮม",
          whyTh: "'send' ใช้ส่งของ/อีเมล ถ้าไปส่งคนด้วยรถใช้ 'give me a ride' หรือ 'drop me off'"
        },
        {
          id: "tg-3-5",
          wrongEn: "Can or not?",
          intentTh: "ทำได้ไหมครับ / ได้หรือเปล่า?",
          options: ["Can or not?", "Is that possible?", "Can do or no?"],
          answerIdx: 1,
          naturalEn: "Is that possible?",
          phoneticTh: "อิส แดท พอสซิเบิล",
          whyTh: "ฝรั่งไม่พูดว่า 'Can or not?' แต่ใช้ 'Is that possible?' หรือ 'Can you do that?' / 'Would that be okay?'"
        },
        {
          id: "tg-3-6",
          wrongEn: "Please come back again soon!",
          intentTh: "แล้วแวะกลับมาใหม่เร็วๆ นะ!",
          options: ["Please come back again soon!", "Please come back soon!", "Return back again soon!"],
          answerIdx: 1,
          naturalEn: "Please come back soon!",
          phoneticTh: "พลีส คัม แบ็ค ซูน",
          whyTh: "'come back' แปลว่า 'กลับมา' อยู่แล้ว ไม่ต้องเติม 'again' หรือ 'return back' ซ้อนกัน"
        },
        {
          id: "tg-3-7",
          wrongEn: "Do you have Wi-Fi? / Have Wi-Fi?",
          intentTh: "ที่นี่มี Wi-Fi ไหมครับ?",
          options: ["Have Wi-Fi for use here?", "Do you have Wi-Fi here?", "Is here have free Wi-Fi?"],
          answerIdx: 1,
          naturalEn: "Do you have Wi-Fi here?",
          phoneticTh: "ดู ยู แฮฟ ไวไฟ เฮียร์",
          whyTh: "ประโยคคำถามว่า 'มี...ไหม' ห้ามขึ้นต้นด้วย Have โดดๆ ต้องใช้ 'Do you have ...?'"
        },
        {
          id: "tg-3-8",
          wrongEn: "Where is toilet?",
          intentTh: "ห้องน้ำอยู่ทางไหนครับ?",
          options: ["Where is toilet located?", "Where is the restroom?", "Where can toilet be found?"],
          answerIdx: 1,
          naturalEn: "Where is the restroom?",
          phoneticTh: "แวร์ อิส เดอะ เรสท์รูม",
          whyTh: "นอกจากต้องมี 'the' แล้ว ในร้านอาหาร/ห้าง ฝรั่งนิยมใช้คำสุภาพว่า 'restroom' (หรือ 'washroom') มากกว่า 'toilet'"
        }
      ]
    },
    {
      id: "tinglish-set-4",
      order: 4,
      title: "กับดักที่ทำงานและคำสุภาพ",
      subtitle: "Explain me, Discuss about, Reply back — พูดให้สุภาพและเป็นมืออาชีพ",
      items: [
        {
          id: "tg-4-1",
          wrongEn: "Excuse me, I want an iced latte.",
          intentTh: "ขอโทษครับ ขอสั่งลาเต้เย็นแก้วนึงครับ",
          options: ["Excuse me, I want an iced latte now.", "Excuse me, could I have an iced latte?", "Excuse me, I need an iced latte now."],
          answerIdx: 1,
          naturalEn: "Excuse me, could I have an iced latte?",
          phoneticTh: "เอ็กซ์คิวส์ มี คุด ไอ แฮฟ แอน ไอซ์ท ลาเต้",
          whyTh: "เวลาสั่งของ 'I want...' ฟังดูแข็งคล้ายสั่งคำสั่ง ควรใช้ 'Could I have...?' หรือ 'I'd like..., please' จะสุภาพมาก"
        },
        {
          id: "tg-4-2",
          wrongEn: "Can you explain me this part?",
          intentTh: "ช่วยอธิบายตรงส่วนนี้ให้ฉันฟังหน่อยได้ไหม?",
          options: ["Can you explain me about this part?", "Can you explain this part to me?", "Can you explain for me this part?"],
          answerIdx: 1,
          naturalEn: "Can you explain this part to me?",
          phoneticTh: "แคน ยู เอ็กซ์เพลน ดิส พาร์ท ทู มี",
          whyTh: "กริยา 'explain' ห้ามตามด้วย me ทันที ต้องเป็น 'explain + [สิ่งที่อธิบาย] + to me'"
        },
        {
          id: "tg-4-3",
          wrongEn: "Let's discuss about the project.",
          intentTh: "มาคุยหารือเรื่องโปรเจกต์กันเถอะ",
          options: ["Let's discuss about the project.", "Let's discuss the project.", "Let's discuss on the project."],
          answerIdx: 1,
          naturalEn: "Let's discuss the project.",
          phoneticTh: "เล็ทส์ ดิสคัส เดอะ โปรเจกต์",
          whyTh: "'discuss' แปลว่า 'พูดคุยเกี่ยวกับ' อยู่แล้ว ห้ามใส่ 'about' ตามหลัง (หรือถ้าจะใช้ about ให้ใช้ 'talk about')"
        },
        {
          id: "tg-4-4",
          wrongEn: "Please reply back to my email.",
          intentTh: "รบกวนตอบกลับอีเมลฉันด้วยนะครับ",
          options: ["Please reply back to my email.", "Please reply to my email.", "Please answer back email."],
          answerIdx: 1,
          naturalEn: "Please reply to my email.",
          phoneticTh: "พลีส รีพลาย ทู มาย อีเมล",
          whyTh: "'reply' แปลว่า 'ตอบกลับ' อยู่แล้ว ไม่ต้องเติม 'back' ตามหลัง"
        },
        {
          id: "tg-4-5",
          wrongEn: "Could you repeat again?",
          intentTh: "รบกวนพูดซ้ำอีกครั้งได้ไหมครับ?",
          options: ["Could you repeat again?", "Could you say that again?", "Repeat again, please."],
          answerIdx: 1,
          naturalEn: "Could you say that again?",
          phoneticTh: "คุด ยู เซย์ แดท อะเกน",
          whyTh: "'repeat' แปลว่า 'พูดซ้ำ' อยู่แล้ว ห้ามซ้อน 'again' ใช้ 'Could you repeat that?' หรือ 'Could you say that again?'"
        },
        {
          id: "tg-4-6",
          wrongEn: "Can you take a photo for me? (เมื่ออยากให้เขาถ่ายรูปเรา)",
          intentTh: "ช่วยถ่ายรูปให้ฉันหน่อยได้ไหมครับ?",
          options: ["Can you take a photo for me here?", "Could you take a photo of me?", "Take photo for me right here, please."],
          answerIdx: 1,
          naturalEn: "Could you take a photo of me?",
          phoneticTh: "คุด ยู เทค อะ โฟโต้ ออฟ มี",
          whyTh: "'take a photo of me' = ถ่ายรูปตัวฉัน, แต่ 'for me' มักใช้เมื่อขอให้เขาช่วยถือกล้อง/ถ่ายวิวแทนเรา"
        },
        {
          id: "tg-4-7",
          wrongEn: "Thank you for your kind.",
          intentTh: "ขอบคุณสำหรับความใจดีของคุณนะครับ",
          options: ["Thank you for your kind to me.", "Thank you for your kindness.", "Thanks for very kind of you."],
          answerIdx: 1,
          naturalEn: "Thank you for your kindness.",
          phoneticTh: "แต๊งคิว ฟอร์ ยัวร์ ไคน์ดเนส",
          whyTh: "หลัง 'your' ต้องเป็นคำนาม ('kindness' = ความใจดี) ส่วน 'kind' เป็นคำคุณศัพท์ (ต้องใช้ 'You are very kind')"
        },
        {
          id: "tg-4-8",
          wrongEn: "I will try my best to do!",
          intentTh: "ฉันจะพยายามทำให้ดีที่สุดเลย!",
          options: ["I will try my best to do!", "I will do my best!", "I try best to make!"],
          answerIdx: 1,
          naturalEn: "I will do my best!",
          phoneticTh: "ไอ วิว ดู มาย เบสท์",
          whyTh: "ใช้สั้นๆ กระชับว่า 'I'll do my best!' หรือ 'I'll try my best!' (ไม่ต้องเติม 'to do' ต่อท้าย)"
        }
      ]
    },
    {
      id: "tinglish-set-5",
      order: 5,
      title: "กับดักคำกริยาใช้ผิดบ่อย",
      subtitle: "เปิดแอร์ เล่นมือถือ ปิดทีวี ทำการบ้าน — เลิกใช้คำตรงตัวผิดที่",
      items: [
        { id: "tg-5-1", wrongEn: "Please open the air-con.", intentTh: "ช่วยเปิดแอร์หน่อยครับ", options: ["Please turn on the air-con.", "Please open up the air-con.", "Please unlock the air-con."], answerIdx: 0, naturalEn: "Please turn on the air-con.", phoneticTh: "พลีส เทิร์น ออน ดิ แอร์-คอน", whyTh: "เครื่องใช้ไฟฟ้าทุกชนิดใช้ turn on (เปิด) / turn off (ปิด)" },
        { id: "tg-5-2", wrongEn: "I forgot to cut my hair.", intentTh: "ฉันลืมไปตัดผม", options: ["I forgot to cut my own head.", "I forgot to drop my hair.", "I forgot to get a haircut."], answerIdx: 2, naturalEn: "I forgot to get a haircut.", phoneticTh: "ไอ ฟอร์-ก็อท ทู เก็ท อะ แฮร์-คัท", whyTh: "ไปร้านให้ช่างตัดผมให้ ใช้ 'get a haircut' (cut my hair = ตัดเอง!)" },
        { id: "tg-5-3", wrongEn: "Stop playing your phone!", intentTh: "เลิกเล่นมือถือได้แล้ว!", options: ["Stop playing with a phone game.", "Stop scrolling on your phone!", "Stop pressing phone buttons."], answerIdx: 1, naturalEn: "Stop scrolling on your phone!", phoneticTh: "สต็อป สโครล-ลิ่ง ออน ยัวร์ โฟน", whyTh: "เล่นมือถือใช้ 'use / scroll on your phone' ไม่ใช้ play phone" },
        { id: "tg-5-4", wrongEn: "I want to change money.", intentTh: "ฉันอยากแลกเงิน", options: ["I want to swap bank cash.", "I want to exchange some money.", "I want to turn my cash."], answerIdx: 1, naturalEn: "I want to exchange some money.", phoneticTh: "ไอ วอนท์ ทู เอ็กซ์-เชนจ์ ซัม มัน-นี่", whyTh: "แลกเปลี่ยนสกุลเงินใช้ 'exchange money' หรือ 'change Thai baht into USD'" },
        { id: "tg-5-5", wrongEn: "I will send you to the airport.", intentTh: "เดี๋ยวฉันไปส่งที่สนามบินนะ", options: ["I will post you to the airport.", "I will mail you at the airport.", "I will drop you off at the airport."], answerIdx: 2, naturalEn: "I will drop you off at the airport.", phoneticTh: "ไอ วิล ดรอป ยู ออฟ แอท ดิ แอร์-พอร์ท", whyTh: "ไปส่งคนใช้ 'drop off / give a ride' ไม่ใช้ send" },
        { id: "tg-5-6", wrongEn: "I have to make my homework.", intentTh: "ฉันต้องทำการบ้าน", options: ["I have to do my homework.", "I have to build my homework.", "I must create my homework."], answerIdx: 0, naturalEn: "I have to do my homework.", phoneticTh: "ไอ แฮฟ ทู ดู มาย โฮม-เวิร์ค", whyTh: "ทำการบ้านใช้ 'do homework' เสมอ ไม่ใช้ make" },
        { id: "tg-5-7", wrongEn: "Let's see a movie tonight.", intentTh: "คืนนี้ไปดูหนังกันเถอะ", options: ["Let's look a movie tonight.", "Let's watch a movie tonight.", "Let's stare at a movie."], answerIdx: 1, naturalEn: "Let's watch a movie tonight.", phoneticTh: "เลทส์ วอทช์ อะ มู-วี่ ทู-ไนท์", whyTh: "ดูหนัง/ทีวี/คลิป ใช้ 'watch' เพราะเป็นภาพเคลื่อนไหวต่อเนื่อง" },
        { id: "tg-5-8", wrongEn: "Please borrow me your pen.", intentTh: "ขอยืมปากกาหน่อยได้ไหม", options: ["Please borrow your pen to me.", "Please lend me your pen.", "Please rent me a pen."], answerIdx: 1, naturalEn: "Please lend me your pen.", phoneticTh: "พลีส เลนด์ มี ยัวร์ เพ็น", whyTh: "ให้ยืม = lend · ขอยืม = borrow → 'Could you lend me...?' หรือ 'Can I borrow...?'" }
      ]
    },
    {
      id: "tinglish-set-6",
      order: 6,
      title: "กับดักความรู้สึก & คำขยาย",
      subtitle: "ตื่นเต้น ชอบมาก รถติด ดีใจ — พูดให้ถูกอารมณ์ไม่แปลตรง!",
      items: [
        { id: "tg-6-1", wrongEn: "I am so exciting!", intentTh: "ฉันตื่นเต้นมากเลย!", options: ["I am so excited!", "I feel very excite!", "I am exciting myself!"], answerIdx: 0, naturalEn: "I am so excited!", phoneticTh: "ไอ แอม โซ เอ็ก-ไซ-ทิด", whyTh: "คนรู้สึกตื่นเต้นเติม -ed (excited) ส่วน exciting แปลว่าน่าตื่นเต้น!" },
        { id: "tg-6-2", wrongEn: "It is raining so heavy.", intentTh: "ฝนกำลังตกหนักมากเลย", options: ["It rains very strong.", "It is raining so hard.", "It falls a heavy rain."], answerIdx: 1, naturalEn: "It is raining so hard.", phoneticTh: "อิท อิส เรน-นิ่ง โซ ฮาร์ด", whyTh: "ฝนตกหนักในภาษาพูดใช้ 'raining hard' หรือ 'pouring rain'" },
        { id: "tg-6-3", wrongEn: "There are so many traffic.", intentTh: "รถติดเยอะมากเลย", options: ["There have many traffics.", "There are much traffics.", "There is a lot of traffic."], answerIdx: 2, naturalEn: "There is a lot of traffic.", phoneticTh: "แดร์ อิส อะ ลอท ออฟ แทรฟ-ฟิค", whyTh: "traffic นับไม่ได้ ใช้ There is + a lot of traffic" },
        { id: "tg-6-4", wrongEn: "I am too much happy!", intentTh: "ฉันดีใจมากๆ เลย!", options: ["I am so happy!", "I am very much happy!", "I feel happy too many!"], answerIdx: 0, naturalEn: "I am so happy!", phoneticTh: "ไอ แอม โซ แฮป-ปี้", whyTh: "ใช้ 'so happy' หรือ 'really happy' ไม่ใช้ too much หน้าคำคุณศัพท์" },
        { id: "tg-6-5", wrongEn: "My phone is very out of battery.", intentTh: "แบตมือถือฉันหมดแล้ว", options: ["My phone battery is lost.", "My phone is dead.", "My phone has no power body."], answerIdx: 1, naturalEn: "My phone is dead.", phoneticTh: "มาย โฟน อิส เดด", whyTh: "ฝรั่งพูดสั้นๆ ว่า 'My phone is dead.' หรือ 'My battery died.'" },
        { id: "tg-6-6", wrongEn: "This plan is more better.", intentTh: "แผนนี้ดีกว่ามากเลย", options: ["This plan is very better.", "This plan is more good.", "This plan is much better."], answerIdx: 2, naturalEn: "This plan is much better.", phoneticTh: "ดิส แพลน อิส มัช เบท-เทอร์", whyTh: "better เป็นขั้นกว่าอยู่แล้ว ห้ามใช้ more ซ้อน — ใช้ much better" },
        { id: "tg-6-7", wrongEn: "This dish is very delicious!", intentTh: "จานนี้อร่อยมากจริงๆ!", options: ["This dish is really delicious!", "This dish tastes delicious much.", "This dish is too deliciously."], answerIdx: 0, naturalEn: "This dish is really delicious!", phoneticTh: "ดิส ดิช อิส เรียล-ลี่ ดิ-ลิ-เชียส", whyTh: "delicious เป็นคำที่แรงอยู่แล้ว เจ้าของภาษามักใช้ really / so delicious" },
        { id: "tg-6-8", wrongEn: "I am little bit tired.", intentTh: "ฉันเหนื่อยนิดหน่อย", options: ["I tired a little bit.", "I am a bit tired.", "I am bit of tired."], answerIdx: 1, naturalEn: "I am a bit tired.", phoneticTh: "ไอ แอม อะ บิท ไท-เอิร์ด", whyTh: "เติม 'a' หน้า bit เป็น 'a bit tired' หรือ 'a little tired'" }
      ]
    },
    {
      id: "tinglish-set-7",
      order: 7,
      title: "กับดักร้านอาหาร ช้อปปิ้ง & เดินทาง",
      subtitle: "ของหมด กลับบ้าน จ่ายเงินสด ส่วนลด — พูดเป๊ะไม่งง!",
      items: [
        { id: "tg-7-1", wrongEn: "Can I pack this go home?", intentTh: "ขอห่อกลับบ้านได้ไหมครับ?", options: ["Can I put bag to home?", "Could I get this to go?", "Can I box it go back?"], answerIdx: 1, naturalEn: "Could I get this to go?", phoneticTh: "คูด ไอ เก็ท ดิส ทู โก", whyTh: "ห่อกลับบ้านใช้ 'to go' (อเมริกัน) หรือ 'takeaway' (อังกฤษ)" },
        { id: "tg-7-2", wrongEn: "Sorry, mango no have.", intentTh: "ขอโทษครับ มะม่วงหมดแล้ว", options: ["Sorry, not have mango.", "Sorry, mango is finish.", "Sorry, we are out of mango."], answerIdx: 2, naturalEn: "Sorry, we are out of mango.", phoneticTh: "ซอ-รี่ วี อาร์ เอาท์ ออฟ แมง-โก", whyTh: "ของหมดใช้ 'We're out of...' หรือ 'We don't have any... left'" },
        { id: "tg-7-3", wrongEn: "I want to go to home.", intentTh: "ฉันอยากกลับบ้านแล้ว", options: ["I want to go home.", "I want going to home.", "I want go inside home."], answerIdx: 0, naturalEn: "I want to go home.", phoneticTh: "ไอ วอนท์ ทู โก โฮม", whyTh: "หน้าคำว่า home หลัง go ไม่ต้องใส่ 'to' เด็ดขาด!" },
        { id: "tg-7-4", wrongEn: "I will buy by cash.", intentTh: "ฉันขอจ่ายด้วยเงินสด", options: ["I will buy with cash money.", "I will pay in cash.", "I will give by cash."], answerIdx: 1, naturalEn: "I will pay in cash.", phoneticTh: "ไอ วิล เพย์ อิน แคช", whyTh: "จ่ายเงินสดใช้ 'pay in cash' (ส่วนบัตรใช้ 'pay by card')" },
        { id: "tg-7-5", wrongEn: "I want to buy this shirt, how many?", intentTh: "อยากซื้อเสื้อตัวนี้ ราคาเท่าไร?", options: ["What money cost for this?", "How many baht price this?", "How much is this shirt?"], answerIdx: 2, naturalEn: "How much is this shirt?", phoneticTh: "ฮาว มัช อิส ดิส เชิร์ต", whyTh: "ถามราคาใช้ 'How much' เสมอ (How many ใช้ถามจำนวนชิ้น)" },
        { id: "tg-7-6", wrongEn: "Can reduce the price?", intentTh: "พอมีส่วนลดไหมครับ?", options: ["Is there any discount?", "Can cheaper down price?", "Could you minus money?"], answerIdx: 0, naturalEn: "Is there any discount?", phoneticTh: "อิส แดร์ เอ-นี่ ดิส-เคานท์", whyTh: "ถามส่วนลดแบบสุภาพใช้ 'Is there any discount?' หรือ 'Could you give me a discount?'" },
        { id: "tg-7-7", wrongEn: "I take Grab go hotel.", intentTh: "ฉันเรียก Grab ไปโรงแรม", options: ["I ride Grab go to hotel.", "I am taking a Grab to the hotel.", "I sit Grab into hotel."], answerIdx: 1, naturalEn: "I am taking a Grab to the hotel.", phoneticTh: "ไอ แอม เทค-กิ้ง อะ แกร็บ ทู เดอะ โฮ-เทล", whyTh: "คั่นสถานที่ด้วย 'to the' ไม่เอา go มาต่อท้าย" },
        { id: "tg-7-8", wrongEn: "My condo is near with BTS.", intentTh: "คอนโดฉันอยู่ใกล้ BTS", options: ["My condo near by with BTS.", "My condo is close with BTS.", "My condo is close to the BTS."], answerIdx: 2, naturalEn: "My condo is close to the BTS.", phoneticTh: "มาย คอน-โด อิส โคลส ทู เดอะ บี-ที-เอส", whyTh: "ใช้ 'near the BTS' หรือ 'close to the BTS' ไม่ใส่ with" }
      ]
    },
    {
      id: "tinglish-set-8",
      order: 8,
      title: "กับดักแชต โทรศัพท์ & ออฟฟิศ",
      subtitle: "คุยงาน ส่งอีเมล นัดประชุม ให้ดูโปรแบบเจ้าของภาษา",
      items: [
        { id: "tg-8-1", wrongEn: "Wait a moment, I will back.", intentTh: "รอแป๊บนะ เดี๋ยวกลับมา", options: ["Hold on, I will be right back.", "I will return back in moment.", "Wait me, I go back shortly."], answerIdx: 0, naturalEn: "Hold on, I will be right back.", phoneticTh: "โฮลด์ ออน ไอ วิล บี ไรท์ แบ็ค", whyTh: "back ไม่ใช่กริยา ต้องมี be → 'I'll be right back.'" },
        { id: "tg-8-2", wrongEn: "Please advise me about this.", intentTh: "ช่วยดูแล้วแนะนำหน่อยครับ", options: ["Please give advise to me.", "Let me know what you think.", "Tell suggestion for this to me."], answerIdx: 1, naturalEn: "Let me know what you think.", phoneticTh: "เลท มี โนว วอท ยู ธิงค์", whyTh: "ฝรั่งนิยมใช้ 'Let me know what you think' ดูเป็นกันเองและมืออาชีพกว่า" },
        { id: "tg-8-3", wrongEn: "Come to join with us!", intentTh: "มาร่วมกับพวกเราสิ!", options: ["Join together with us!", "Come to enter with us!", "Come join us!"], answerIdx: 2, naturalEn: "Come join us!", phoneticTh: "คัม จอยน์ อัส", whyTh: "หลัง join ไม่ต้องใส่ with — ใช้ 'join us / join the meeting' เลย" },
        { id: "tg-8-4", wrongEn: "Sorry, I am late because traffic.", intentTh: "ขอโทษนะ มาสายเพราะรถติด", options: ["Sorry I'm late, traffic was bad.", "Sorry late because of jam car.", "Sorry I late for bad traffic."], answerIdx: 0, naturalEn: "Sorry I'm late, traffic was bad.", phoneticTh: "ซอ-รี่ ไอม์ เลท แทรฟ-ฟิค วอส แบด", whyTh: "พูดธรรมชาติว่า 'traffic was bad' หรือ 'I got stuck in traffic'" },
        { id: "tg-8-5", wrongEn: "I will tell you after.", intentTh: "เดี๋ยวฉันจะบอกคุณทีหลังนะ", options: ["I will say you on later.", "I will let you know later.", "I tell you after time."], answerIdx: 1, naturalEn: "I will let you know later.", phoneticTh: "ไอ วิล เลท ยู โนว เล-เทอร์", whyTh: "ฝรั่งใช้ 'let you know later' เป็นธรรมชาติกว่า tell you after" },
        { id: "tg-8-6", wrongEn: "Let me confirm again tomorrow.", intentTh: "พรุ่งนี้ขอเช็กยืนยันอีกทีนะ", options: ["Let me re-confirm again.", "Let me confirm twice tomorrow.", "Let me double-check tomorrow."], answerIdx: 2, naturalEn: "Let me double-check tomorrow.", phoneticTh: "เลท มี ดับ-เบิล เช็ค ทู-มอ-โรว์", whyTh: "เจ้าของภาษามักใช้ 'double-check' แทน confirm again" },
        { id: "tg-8-7", wrongEn: "Do you have a free time?", intentTh: "คุณมีเวลาว่างไหม?", options: ["Do you have any free time?", "Are you have free time?", "Have you got a free times?"], answerIdx: 0, naturalEn: "Do you have any free time?", phoneticTh: "ดู ยู แฮฟ เอ-นี่ ฟรี ไทม์", whyTh: "time (เวลาว่าง) นับไม่ได้ ห้ามใส่ 'a' — ใช้ 'any free time' หรือ 'Are you free?'" },
        { id: "tg-8-8", wrongEn: "Today I am very busy work.", intentTh: "วันนี้ฉันยุ่งงานมากเลย", options: ["Today I busy with working.", "I am really swamped at work today.", "Today I am very much work."], answerIdx: 1, naturalEn: "I am really swamped at work today.", phoneticTh: "ไอ แอม เรียล-ลี่ สวอมพ์ท แอท เวิร์ค ทู-เดย์", whyTh: "ใช้ 'busy at work' หรือสำนวนฝรั่งฮิต 'swamped at work' (งานล้นมือ)" }
      ]
    }
  ];
})();
