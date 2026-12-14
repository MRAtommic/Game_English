(function () {
  "use strict";
  window.LINGO_DATA = window.LINGO_DATA || {};

  // ============================================================================
  // OFFICIAL-STANDARD HSK 1–3 MOCK EXAM BANK (Hanban / CTI International Format)
  // - HSK 1: 150-word syllabus, Pinyin shown, 2 sections (听力 + 阅读), 20 Qs, 200 pts (pass >= 120)
  // - HSK 2: 300-word syllabus, Pinyin shown, 2 sections (听力 + 阅读), 20 Qs, 200 pts (pass >= 120)
  // - HSK 3: 600-word syllabus, NO Pinyin during test (authentic!), 3 sections (听力 + 阅读 + 书写), 24 Qs, 300 pts (pass >= 180)
  // ============================================================================

  var HSK_EXAMS = [
    // ========================================================================
    // HSK LEVEL 1 (ระดับ 1 — มาตรฐานสากล 150 คำ)
    // ========================================================================
    {
      id: "hsk-1",
      level: 1,
      title: "ข้อสอบจำลอง HSK 1 (มาตรฐานสากล)",
      badge: "HSK 1 • 150 คำ",
      subtitle: "วัดระดับพื้นฐานการฟังและการอ่าน (มีพินอินกำกับตามข้อสอบจริง)",
      durationMin: 20,
      maxScore: 200,
      passScore: 120,
      showPinyinInExam: true,
      xpReward: 25,
      color: "#0F766E",
      sections: [
        { id: "listening", name: "ส่วนที่ 1: การฟัง (听力)", maxScore: 100 },
        { id: "reading", name: "ส่วนที่ 2: การอ่าน (阅读)", maxScore: 100 }
      ],
      questions: [
        // --- HSK 1 Listening Part 1: True / False (4 Qs) ---
        {
          id: "h1-l1",
          section: "listening",
          partLabel: "听力 ส่วนที่ 1 • ฟังแล้วตัดสินว่าตรงกับข้อความหรือไม่ (ถูก / ผิด)",
          type: "listen-tf",
          audioLines: [
            { speaker: "", text: "今天天气很热，我想喝一点儿冷茶。" }
          ],
          statement: "อากาศวันนี้ร้อนมาก ผู้พูดอยากดื่มชาเย็นนิดหน่อย",
          statementPinyin: "Jīntiān tiānqì hěn rè, wǒ xiǎng hē yìdiǎnr lěng chá.",
          answer: 0, // 0 = ถูก (对), 1 = ผิด (错)
          transcript: "今天天气很热，我想喝一点儿冷茶。 (Jīntiān tiānqì hěn rè, wǒ xiǎng hē yìdiǎnr lěng chá.)",
          explainTh: "ถูกต้อง! 天气很热 (อากาศร้อนมาก) และ 想喝一点儿冷茶 (อยากดื่มชาเย็นนิดหน่อย) ตรงกับข้อความทุกประการ"
        },
        {
          id: "h1-l2",
          section: "listening",
          partLabel: "听力 ส่วนที่ 1 • ฟังแล้วตัดสินว่าตรงกับข้อความหรือไม่ (ถูก / ผิด)",
          type: "listen-tf",
          audioLines: [
            { speaker: "", text: "我女儿今年八岁了，她很喜欢看书。" }
          ],
          statement: "ลูกชายของผู้พูดอายุ 8 ขวบและชอบดูหนัง",
          statementPinyin: "",
          answer: 1,
          transcript: "我女儿今年八岁了，她很喜欢看书。 (Wǒ nǚ'ér jīnnián bā suì le, tā hěn xǐhuan kànshū.)",
          explainTh: "ผิด! คำว่า 女儿 (nǚ'ér) แปลว่า 'ลูกสาว' ไม่ใช่ลูกชาย (儿子) และ 看书 (kànshū) แปลว่า 'อ่านหนังสือ' ไม่ใช่ดูหนัง (看电影)"
        },
        {
          id: "h1-l3",
          section: "listening",
          partLabel: "听力 ส่วนที่ 1 • ฟังแล้วตัดสินว่าตรงกับข้อความหรือไม่ (ถูก / ผิด)",
          type: "listen-tf",
          audioLines: [
            { speaker: "", text: "现在是下午三点十分，我们四点去火车站。" }
          ],
          statement: "ตอนนี้บ่าย 3 โมง 10 นาที พวกเขาจะไปสถานีรถไฟตอน 4 โมงเย็น",
          statementPinyin: "",
          answer: 0,
          transcript: "现在是下午三点十分，我们四点去火车站。 (Xiànzài shì xiàwǔ sān diǎn shí fēn, wǒmen sì diǎn qù huǒchēzhàn.)",
          explainTh: "ถูกต้อง! 下午三点十分 = 15:10 น. และ 四点去火车站 = ไปสถานีรถไฟตอน 16:00 น."
        },
        {
          id: "h1-l4",
          section: "listening",
          partLabel: "听力 ส่วนที่ 1 • ฟังแล้วตัดสินว่าตรงกับข้อความหรือไม่ (ถูก / ผิด)",
          type: "listen-tf",
          audioLines: [
            { speaker: "", text: "桌子上有一台电脑和三个苹果，没有杯子。" }
          ],
          statement: "บนโต๊ะมีคอมพิวเตอร์ แอปเปิล และแก้วน้ำวางอยู่ด้วยกัน",
          statementPinyin: "",
          answer: 1,
          transcript: "桌子上有一台电脑和三个苹果，没有杯子。 (Zhuōzi shàng yǒu yì tái diànnǎo hé sān gè píngguǒ, méiyǒu bēizi.)",
          explainTh: "ผิด! ประโยคลงท้ายชัดว่า 没有杯子 (méiyǒu bēizi) = 'ไม่มีแก้วน้ำ' ครับ (จุดหลอกยอดฮิตของ HSK 1)"
        },

        // --- HSK 1 Listening Part 2: Short Dialogue + Question (6 Qs) ---
        {
          id: "h1-l5",
          section: "listening",
          partLabel: "听力 ส่วนที่ 2 • ฟังบทสนทนาแล้วเลือกคำตอบที่ถูกต้อง",
          type: "listen-mc",
          audioLines: [
            { speaker: "女", text: "你好，请问王老师在学校吗？" },
            { speaker: "男", text: "他今天没来学校，他在家休息呢。" },
            { speaker: "问", text: "王老师现在在哪里？" }
          ],
          q: "王老师现在在哪里？",
          qPinyin: "Wáng lǎoshī xiànzài zài nǎlǐ?",
          options: [
            { text: "在学校", pinyin: "zài xuéxiào" },
            { text: "在医院", pinyin: "zài yīyuàn" },
            { text: "在家里", pinyin: "zài jiālǐ" }
          ],
          answer: 2,
          transcript: "女：你好，请问王老师在学校吗？ / 男：他今天没来学校，他在家休息呢。",
          explainTh: "ผู้ชายตอบว่า 没来学校 (ไม่ได้มาโรงเรียน) และ 他在家休息呢 (เขาพักผ่อนอยู่ที่บ้าน) จึงตอบ 在家里"
        },
        {
          id: "h1-l6",
          section: "listening",
          partLabel: "听力 ส่วนที่ 2 • ฟังบทสนทนาแล้วเลือกคำตอบที่ถูกต้อง",
          type: "listen-mc",
          audioLines: [
            { speaker: "男", text: "这件衣服多少钱？" },
            { speaker: "女", text: "二百块，但是今天买只要一百八十块。" },
            { speaker: "问", text: "今天买这件衣服多少钱？" }
          ],
          q: "今天买这件衣服多少钱？",
          qPinyin: "Jīntiān mǎi zhè jiàn yīfu duōshao qián?",
          options: [
            { text: "180 块", pinyin: "yìbǎi bāshí kuài" },
            { text: "200 块", pinyin: "èrbǎi kuài" },
            { text: "280 块", pinyin: "èrbǎi bāshí kuài" }
          ],
          answer: 0,
          transcript: "男：这件衣服多少钱？ / 女：二百块，但是今天买只要一百八十块。",
          explainTh: "ราคาเต็ม 200 หยวน (二百块) แต่คำถามถามราคา 'ซื้อวันนี้' (今天买) ซึ่งลดเหลือ 180 หยวน (一百八十块)"
        },
        {
          id: "h1-l7",
          section: "listening",
          partLabel: "听力 ส่วนที่ 2 • ฟังบทสนทนาแล้วเลือกคำตอบที่ถูกต้อง",
          type: "listen-mc",
          audioLines: [
            { speaker: "女", text: "你星期六去北京吗？" },
            { speaker: "男", text: "不，星期六我工作，星期天上午坐飞机去。" },
            { speaker: "问", text: "男的什么时候去北京？" }
          ],
          q: "男的什么时候去北京？",
          qPinyin: "Nán de shénme shíhou qù Běijīng?",
          options: [
            { text: "星期五", pinyin: "xīngqīwǔ" },
            { text: "星期六", pinyin: "xīngqīliù" },
            { text: "星期天", pinyin: "xīngqītiān" }
          ],
          answer: 2,
          transcript: "女：你星期六去北京吗？ / 男：不，星期六我工作，星期天上午坐飞机去。",
          explainTh: "วันเสาร์ (星期六) ผู้ชายทำงาน (工作) และจะนั่งเครื่องบินไปปักกิ่งเช้าวันอาทิตย์ (星期天上午)"
        },
        {
          id: "h1-l8",
          section: "listening",
          partLabel: "听力 ส่วนที่ 2 • ฟังบทสนทนาแล้วเลือกคำตอบที่ถูกต้อง",
          type: "listen-mc",
          audioLines: [
            { speaker: "男", text: "你认识李小姐吗？" },
            { speaker: "女", text: "认识，她是我在大学学习汉语时候的同学。" },
            { speaker: "问", text: "李小姐和女的是什么关系？" }
          ],
          q: "李小姐和女的是什么关系？",
          qPinyin: "Lǐ xiǎojiě hé nǚ de shì shénme guānxi?",
          options: [
            { text: "老师和学生", pinyin: "lǎoshī hé xuésheng" },
            { text: "同学", pinyin: "tóngxué" },
            { text: "医生和病人", pinyin: "yīshēng hé bìngrén" }
          ],
          answer: 1,
          transcript: "男：你认识李小姐吗？ / 女：认识，她是我在大学学习汉语时候的同学。",
          explainTh: "ผู้หญิงระบุชัดว่าเป็นเพื่อนร่วมชั้นเรียน (同学 tóngxué) สมัยเรียนภาษาจีนในมหาวิทยาลัย"
        },
        {
          id: "h1-l9",
          section: "listening",
          partLabel: "听力 ส่วนที่ 2 • ฟังบทสนทนาแล้วเลือกคำตอบที่ถูกต้อง",
          type: "listen-mc",
          audioLines: [
            { speaker: "女", text: "外面下雨了，我们怎么回家？" },
            { speaker: "男", text: "别走路了，我们坐出租车吧。" },
            { speaker: "问", text: "他们怎么回家？" }
          ],
          q: "他们怎么回家？",
          qPinyin: "Tāmen zěnme huí jiā?",
          options: [
            { text: "坐出租车", pinyin: "zuò chūzūchē" },
            { text: "坐火车", pinyin: "zuò huǒchē" },
            { text: "走路", pinyin: "zǒulù" }
          ],
          answer: 0,
          transcript: "女：外面下雨了，我们怎么回家？ / 男：别走路了，我们坐出租车吧。",
          explainTh: "ผู้ชายชวนว่า 别走路了 (อย่าเดินเลย) แล้วเสนอว่า 坐出租车吧 (นั่งแท็กซี่กันเถอะ)"
        },
        {
          id: "h1-l10",
          section: "listening",
          partLabel: "听力 ส่วนที่ 2 • ฟังบทสนทนาแล้วเลือกคำตอบที่ถูกต้อง",
          type: "listen-mc",
          audioLines: [
            { speaker: "男", text: "你中午想吃米饭还是吃面条？" },
            { speaker: "女", text: "我不想吃米饭，来一碗热面条吧。" },
            { speaker: "问", text: "女的中午想吃什么？" }
          ],
          q: "女的中午想吃什么？",
          qPinyin: "Nǚ de zhōngwǔ xiǎng chī shénme?",
          options: [
            { text: "米饭", pinyin: "mǐfàn" },
            { text: "苹果", pinyin: "píngguǒ" },
            { text: "面条", pinyin: "miàntiáo" }
          ],
          answer: 2,
          transcript: "男：你中午想吃米饭还是吃面条？ / 女：我不想吃米饭，来一碗热面条吧。",
          explainTh: "ผู้หญิงตอบ 不想吃米饭 (ไม่อยากกินข้าวสวย) และสั่ง 来一碗热面条吧 (ขอบะหมี่ร้อนๆ สักชาม)"
        },

        // --- HSK 1 Reading Part 1: Dialogue Response Matching (5 Qs) ---
        {
          id: "h1-r1",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เลือกประโยคตอบกลับให้ตรงกับคำถาม",
          type: "read-mc",
          q: "A：请问，去飞机场怎么走？\nB：____________________",
          qPinyin: "Qǐngwèn, qù fēijīchǎng zěnme zǒu?",
          options: [
            { text: "对不起，我不会写这个字。", pinyin: "Duìbuqǐ, wǒ bú huì xiě zhège zì." },
            { text: "前面有地铁，坐地铁二十分钟就到了。", pinyin: "Qiánmiàn yǒu dìtiě, zuò dìtiě èrshí fēnzhōng jiù dào le." },
            { text: "我昨天买了一张票。", pinyin: "Wǒ zuótiān mǎi le yì zhāng piào." },
            { text: "今天天气非常好。", pinyin: "Jīntiān tiānqì fēicháng hǎo." }
          ],
          answer: 1,
          explainTh: "คำถามถามทางไปสนามบิน (怎么走 = ไปอย่างไร) คำตอบที่สอดคล้องคือข้างหน้ามีรถไฟใต้ดิน นั่ง 20 นาทีถึง"
        },
        {
          id: "h1-r2",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เลือกประโยคตอบกลับให้ตรงกับคำถาม",
          type: "read-mc",
          q: "A：你认识那个穿红衣服的人吗？\nB：____________________",
          qPinyin: "Nǐ rènshi nàge chuān hóng yīfu de rén ma?",
          options: [
            { text: "那件衣服很小。", pinyin: "Nà jiàn yīfu hěn xiǎo." },
            { text: "我在商店买了很多水果。", pinyin: "Wǒ zài shāngdiàn mǎi le hěn duō shuǐguǒ." },
            { text: "认识，他是我爸爸的朋友。", pinyin: "Rènshi, tā shì wǒ bàba de péngyou." },
            { text: "现在五点半了。", pinyin: "Xiànzài wǔ diǎn bàn le." }
          ],
          answer: 2,
          explainTh: "คำถามขึ้นต้นว่า 你认识...吗 (คุณรู้จัก...ไหม) คำตอบต้องตอบรับด้วย 认识 (รู้จัก) พร้อมอธิบายว่าเขาเป็นเพื่อนคุณพ่อ"
        },
        {
          id: "h1-r3",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เลือกประโยคตอบกลับให้ตรงกับคำถาม",
          type: "read-mc",
          q: "A：对不起，我今天来晚了。\nB：____________________",
          qPinyin: "Duìbuqǐ, wǒ jīntiān lái wǎn le.",
          options: [
            { text: "没关系，我也刚到。", pinyin: "Méi guānxi, wǒ yě gāng dào." },
            { text: "不客气，再见。", pinyin: "Bú kèqi, zàijiàn." },
            { text: "谢谢你的苹果。", pinyin: "Xièxie nǐ de píngguǒ." },
            { text: "他今年二十岁。", pinyin: "Tā jīnnián èrshí suì." }
          ],
          answer: 0,
          explainTh: "เมื่ออีกฝ่ายขอโทษ (对不起) ต้องตอบว่า 没关系 (ไม่เป็นไร) ส่วน 不客气 ใช้ตอบคำขอบคุณ (谢谢) เท่านั้น!"
        },
        {
          id: "h1-r4",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เลือกประโยคตอบกลับให้ตรงกับคำถาม",
          type: "read-mc",
          q: "A：你会说汉语吗？\nB：____________________",
          qPinyin: "Nǐ huì shuō Hànyǔ ma?",
          options: [
            { text: "我住在医院后面。", pinyin: "Wǒ zhù zài yīyuàn hòumiàn." },
            { text: "会说一点儿，我正在学习。", pinyin: "Huì shuō yìdiǎnr, wǒ zhèngzài xuéxí." },
            { text: "我买了三本汉语书。", pinyin: "Wǒ mǎi le sān běn Hànyǔ shū." },
            { text: "昨天下午下了大雨。", pinyin: "Zuótiān xiàwǔ xià le dà yǔ." }
          ],
          answer: 1,
          explainTh: "คำถามใช้ 会 (สามารถทำทักษะได้) จึงตอบด้วย 会说一点儿 (พูดได้นิดหน่อย กำลังเรียนอยู่)"
        },
        {
          id: "h1-r5",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เลือกประโยคตอบกลับให้ตรงกับคำถาม",
          type: "read-mc",
          q: "A：昨天你和谁一起去看电影了？\nB：____________________",
          qPinyin: "Zuótiān nǐ hé shéi yìqǐ qù kàn diànyǐng le?",
          options: [
            { text: "那个电影很有意思。", pinyin: "Nàge diànyǐng hěn yǒu yìsi." },
            { text: "上午九点半。", pinyin: "Shàngwǔ jiǔ diǎn bàn." },
            { text: "我和我妈妈一起去的。", pinyin: "Wǒ hé wǒ māma yìqǐ qù de." },
            { text: "电影院在前面。", pinyin: "Diànyǐngyuàn zài qiánmiàn." }
          ],
          answer: 2,
          explainTh: "คำถามถามหาบุคคลด้วย 和谁 (กับใคร) คำตอบที่ตรงคำถามคือ 我和我妈妈一起去的 (ไปกับคุณแม่)"
        },

        // --- HSK 1 Reading Part 2: Vocabulary Cloze (5 Qs) ---
        {
          id: "h1-r6",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • เลือกคำศัพท์เติมในช่องว่างให้ถูกต้อง",
          type: "read-mc",
          q: "今天我有很多工作，______ 不能和你去喝茶了。",
          qPinyin: "Jīntiān wǒ yǒu hěn duō gōngzuò, ______ bù néng hé nǐ qù hē chá le.",
          options: [
            { text: "所以", pinyin: "suǒyǐ" },
            { text: "什么", pinyin: "shénme" },
            { text: "怎么", pinyin: "zěnme" },
            { text: "哪儿", pinyin: "nǎr" }
          ],
          answer: 0,
          explainTh: "ประโยคหน้าเป็นเหตุ (วันนี้มีงานเยอะ) ประโยคหลังเป็นผล (ไปดื่มชาด้วยไม่ได้) ต้องใช้คำเชื่อมผล 所以 (ดังนั้น)"
        },
        {
          id: "h1-r7",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • เลือกคำศัพท์เติมในช่องว่างให้ถูกต้อง",
          type: "read-mc",
          q: "请问，我的猫在椅子 ______ 吗？我没看见它。",
          qPinyin: "Qǐngwèn, wǒ de māo zài yǐzi ______ ma? Wǒ méi kànjiàn tā.",
          options: [
            { text: "里面", pinyin: "lǐmiàn" },
            { text: "下面", pinyin: "xiàmiàn" },
            { text: "时候", pinyin: "shíhou" },
            { text: "分钟", pinyin: "fēnzhōng" }
          ],
          answer: 1,
          explainTh: "เก้าอี้ (椅子) ใช้คำบอกตำแหน่ง 下面 (ใต้เก้าอี้) เพราะเป็นพื้นที่เปิดด้านล่าง ไม่ใช้ 里面 (ข้างใน)"
        },
        {
          id: "h1-r8",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • เลือกคำศัพท์เติมในช่องว่างให้ถูกต้อง",
          type: "read-mc",
          q: "妈妈 ______ 做中国菜，她做的菜非常好吃。",
          qPinyin: "Māma ______ zuò Zhōngguó cài, tā zuò de cài fēicháng hǎochī.",
          options: [
            { text: "会", pinyin: "huì" },
            { text: "是", pinyin: "shì" },
            { text: "叫", pinyin: "jiào" },
            { text: "住", pinyin: "zhù" }
          ],
          answer: 0,
          explainTh: "会 (huì) ใช้บอกทักษะที่เรียนรู้มา เช่น 会做中国菜 (ทำอาหารจีนเป็น)"
        },
        {
          id: "h1-r9",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • เลือกคำศัพท์เติมในช่องว่างให้ถูกต้อง",
          type: "read-mc",
          q: "明天上午九点，我给张医生打一个 ______。",
          qPinyin: "Míngtiān shàngwǔ jiǔ diǎn, wǒ gěi Zhāng yīshēng dǎ yí gè ______.",
          options: [
            { text: "电视", pinyin: "diànshì" },
            { text: "电脑", pinyin: "diànnǎo" },
            { text: "电话", pinyin: "diànhuà" },
            { text: "电影", pinyin: "diànyǐng" }
          ],
          answer: 2,
          explainTh: "สำนวนมาตรฐาน HSK 1: 给...打电话 (โทรหาใครสักคน) ใช้คู่กับกริยา 打 เสมอ"
        },
        {
          id: "h1-r10",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • เลือกคำศัพท์เติมในช่องว่างให้ถูกต้อง",
          type: "read-mc",
          q: "小王不是学生，他是我们医院的 ______。",
          qPinyin: "Xiǎo Wáng bú shì xuésheng, tā shì wǒmen yīyuàn de ______.",
          options: [
            { text: "医生", pinyin: "yīshēng" },
            { text: "商店", pinyin: "shāngdiàn" },
            { text: "天气", pinyin: "tiānqì" },
            { text: "水果", pinyin: "shuǐguǒ" }
          ],
          answer: 0,
          explainTh: "มีคำใบ้ 医院 (โรงพยาบาล) อาชีพที่สอดคล้องคือ 医生 (หมอ/แพทย์)"
        }
      ]
    },

    // ========================================================================
    // HSK LEVEL 2 (ระดับ 2 — มาตรฐานสากล 300 คำ)
    // ========================================================================
    {
      id: "hsk-2",
      level: 2,
      title: "ข้อสอบจำลอง HSK 2 (มาตรฐานสากล)",
      badge: "HSK 2 • 300 คำ",
      subtitle: "บทสนทนาซับซ้อนขึ้น ไวยากรณ์เปรียบเทียบ 比, 正在, 已经, 过, 得 (มีพินอินกำกับ)",
      durationMin: 25,
      maxScore: 200,
      passScore: 120,
      showPinyinInExam: true,
      xpReward: 35,
      color: "#3730A3",
      sections: [
        { id: "listening", name: "ส่วนที่ 1: การฟัง (听力)", maxScore: 100 },
        { id: "reading", name: "ส่วนที่ 2: การอ่าน (阅读)", maxScore: 100 }
      ],
      questions: [
        // --- HSK 2 Listening Part 1: Dialogue True / False (4 Qs) ---
        {
          id: "h2-l1",
          section: "listening",
          partLabel: "听力 ส่วนที่ 1 • ฟังข้อความแล้วตัดสินว่าสรุป ถูก หรือ ผิด",
          type: "listen-tf",
          audioLines: [
            { speaker: "", text: "虽然今天比昨天冷得多，但是外面出太阳了，一点儿也不下雪。" }
          ],
          statement: "วันนี้อากาศหนาวกว่าเมื่อวานมาก และหิมะไม่ได้ตก",
          statementPinyin: "",
          answer: 0,
          transcript: "虽然今天比昨天冷得多，但是外面出太阳了，一点儿也不下雪。",
          explainTh: "ถูกต้อง! 比昨天冷得多 = หนาวกว่าเมื่อวานมาก และ 一点儿也不下雪 = หิมะไม่ตกเลยสักนิด"
        },
        {
          id: "h2-l2",
          section: "listening",
          partLabel: "听力 ส่วนที่ 1 • ฟังข้อความแล้วตัดสินว่าสรุป ถูก หรือ ผิด",
          type: "listen-tf",
          audioLines: [
            { speaker: "", text: "哥哥以前每天跑步，可是最近工作太忙了，已经两个星期没运动了。" }
          ],
          statement: "ช่วงสองสัปดาห์ที่ผ่านมา พี่ชายยังคงวิ่งออกกำลังกายทุกวัน",
          statementPinyin: "",
          answer: 1,
          transcript: "哥哥以前每天跑步，可是最近工作太忙了，已经两个星期没运动了。",
          explainTh: "ผิด! 以前 (เมื่อก่อน) วิ่งทุกวัน แต่ช่วงนี้ยุ่ง 已经两个星期没运动了 = ไม่ได้ออกกำลังกายมา 2 สัปดาห์แล้ว"
        },
        {
          id: "h2-l3",
          section: "listening",
          partLabel: "听力 ส่วนที่ 1 • ฟังข้อความแล้วตัดสินว่าสรุป ถูก หรือ ผิด",
          type: "listen-tf",
          audioLines: [
            { speaker: "", text: "这道题我问了老师三次，现在终于明白了。" }
          ],
          statement: "ผู้พูดเข้าใจโจทย์ข้อนี้แล้วหลังจากถามคุณครูไป 3 ครั้ง",
          statementPinyin: "",
          answer: 0,
          transcript: "这道题我问了老师三次，现在终于明白了。",
          explainTh: "ถูกต้อง! 问了老师三次 (ถามครู 3 ครั้ง) และ 现在终于明白了 (ตอนนี้ในที่สุดก็เข้าใจแล้ว)"
        },
        {
          id: "h2-l4",
          section: "listening",
          partLabel: "听力 ส่วนที่ 1 • ฟังข้อความแล้วตัดสินว่าสรุป ถูก หรือ ผิด",
          type: "listen-tf",
          audioLines: [
            { speaker: "", text: "我想买那双黑色的鞋，可是商店里只剩下白色的了。" }
          ],
          statement: "ที่ร้านยังมีรองเท้าสีดำเหลือให้ซื้ออยู่",
          statementPinyin: "",
          answer: 1,
          transcript: "我想买那双黑色的鞋，可是商店里只剩下白色的了。",
          explainTh: "ผิด! 可是商店里只剩下白色的了 = แต่ในร้านเหลือแค่สีขาวเท่านั้น (ไม่มีสีดำแล้ว)"
        },

        // --- HSK 2 Listening Part 2: Longer Dialogue + Inference (6 Qs) ---
        {
          id: "h2-l5",
          section: "listening",
          partLabel: "听力 ส่วนที่ 2 • ฟังบทสนทนาแล้วเลือกคำตอบที่ถูกต้อง",
          type: "listen-mc",
          audioLines: [
            { speaker: "女", text: "你昨天为什么没去参加小李的生日晚会？" },
            { speaker: "男", text: "真不好意思，我昨天突然生病了，去医院看医生了。" },
            { speaker: "问", text: "男的昨天为什么没去晚会？" }
          ],
          q: "男的昨天为什么没去晚会？",
          qPinyin: "Nán de zuótiān wèishénme méi qù wǎnhuì?",
          options: [
            { text: "他忘记时间了", pinyin: "tā wàngjì shíjiān le" },
            { text: "他生病去医院了", pinyin: "tā shēngbìng qù yīyuàn le" },
            { text: "他在公司加班", pinyin: "tā zài gōngsī jiābān" }
          ],
          answer: 1,
          transcript: "女：你昨天为什么没去参加小李的生日晚会？ / 男：真不好意思，我昨天突然生病了，去医院看医生了。",
          explainTh: "ผู้ชายตอบว่า 突然生病了，去医院看医生了 (จู่ๆ ก็ป่วยเลยไปหาหมอที่โรงพยาบาล)"
        },
        {
          id: "h2-l6",
          section: "listening",
          partLabel: "听力 ส่วนที่ 2 • ฟังบทสนทนาแล้วเลือกคำตอบที่ถูกต้อง",
          type: "listen-mc",
          audioLines: [
            { speaker: "男", text: "你去过上海吗？那里好玩儿吗？" },
            { speaker: "女", text: "我去过两次，那里的东西很贵，但是风景非常漂亮。" },
            { speaker: "问", text: "女的觉得上海怎么样？" }
          ],
          q: "女的觉得上海怎么样？",
          qPinyin: "Nǚ de juéde Shànghǎi zěnmeyàng?",
          options: [
            { text: "东西很便宜", pinyin: "dōngxi hěn piányi" },
            { text: "她一次也没去过", pinyin: "tā yí cì yě méi qù guo" },
            { text: "风景很漂亮，但东西贵", pinyin: "fēngjǐng hěn piàoliang, dàn dōngxi guì" }
          ],
          answer: 2,
          transcript: "男：你去过上海吗？那里好玩儿吗？ / 女：我去过两次，那里的东西很贵，但是风景非常漂亮。",
          explainTh: "ผู้หญิงเคยไป 2 ครั้ง (去过两次) และบอกว่าของแพง (东西很贵) แต่วิวสวยมาก (风景非常漂亮)"
        },
        {
          id: "h2-l7",
          section: "listening",
          partLabel: "听力 ส่วนที่ 2 • ฟังบทสนทนาแล้วเลือกคำตอบที่ถูกต้อง",
          type: "listen-mc",
          audioLines: [
            { speaker: "女", text: "快点儿吧，电影七点半开始，我们还有二十分钟。" },
            { speaker: "男", text: "别着急，从这儿走路到电影院只要十分钟。" },
            { speaker: "问", text: "现在是几点？" }
          ],
          q: "现在是几点？",
          qPinyin: "Xiànzài shì jǐ diǎn?",
          options: [
            { text: "7:10", pinyin: "qī diǎn shí fēn" },
            { text: "7:20", pinyin: "qī diǎn èrshí fēn" },
            { text: "7:30", pinyin: "qī diǎn bàn" }
          ],
          answer: 0,
          transcript: "女：快点儿吧，电影七点半开始，我们还有二十分钟。 / 男：别着急，从这儿走路到电影院只要十分钟。",
          explainTh: "โจทย์คำนวณเวลาสไตล์ HSK 2 จริง! หนังเริ่ม 7:30 น. (七点半) และเหลืออีก 20 นาที (还有二十分钟) → ตอนนี้คือ 7:10 น.!"
        },
        {
          id: "h2-l8",
          section: "listening",
          partLabel: "听力 ส่วนที่ 2 • ฟังบทสนทนาแล้วเลือกคำตอบที่ถูกต้อง",
          type: "listen-mc",
          audioLines: [
            { speaker: "男", text: "我觉得大卫汉语说得很快，但是我听不太懂。" },
            { speaker: "女", text: "是啊，他发音不太准，安娜比他说得清楚多了。" },
            { speaker: "问", text: "谁汉语说得更清楚？" }
          ],
          q: "谁汉语说得更清楚？",
          qPinyin: "Shéi Hànyǔ shuō de gèng qīngchu?",
          options: [
            { text: "大卫", pinyin: "Dàwèi" },
            { text: "安娜", pinyin: "Ānnà" },
            { text: "男的", pinyin: "nán de" }
          ],
          answer: 1,
          transcript: "男：我觉得大卫汉语说得很快，但是我听不太懂。 / 女：是啊，他发音不太准，安娜比他说得清楚多了。",
          explainTh: "โครงสร้างเปรียบเทียบ A 比 B + V 得 + Adj + 多了: 安娜比他说得清楚多了 = แอนนาพูดชัดเจนกว่าเดวิดมาก"
        },
        {
          id: "h2-l9",
          section: "listening",
          partLabel: "听力 ส่วนที่ 2 • ฟังบทสนทนาแล้วเลือกคำตอบที่ถูกต้อง",
          type: "listen-mc",
          audioLines: [
            { speaker: "女", text: "喂，你在做什么呢？我给你打了三次电话。" },
            { speaker: "男", text: "不好意思，我刚才正在洗澡，没听见手机响。" },
            { speaker: "问", text: "男的刚才为什么没接电话？" }
          ],
          q: "男的刚才为什么没接电话？",
          qPinyin: "Nán de gāngcái wèishénme méi jiē diànhuà?",
          options: [
            { text: "他正在洗澡", pinyin: "tā zhèngzài xǐzǎo" },
            { text: "他的手机坏了", pinyin: "tā de shǒujī huài le" },
            { text: "他正在睡觉", pinyin: "tā zhèngzài shuìjiào" }
          ],
          answer: 0,
          transcript: "女：喂，你在做什么呢？我给你打了三次电话。 / 男：不好意思，我刚才正在洗澡，没听见手机响。",
          explainTh: "正在洗澡 = กำลังอาบน้ำอยู่ จึงไม่ได้ยินเสียงโทรศัพท์ดัง (没听见手机响)"
        },
        {
          id: "h2-l10",
          section: "listening",
          partLabel: "听力 ส่วนที่ 2 • ฟังบทสนทนาแล้วเลือกคำตอบที่ถูกต้อง",
          type: "listen-mc",
          audioLines: [
            { speaker: "男", text: "这个房间太大了，我一个人住，房租也有点儿贵。" },
            { speaker: "女", text: "那您看看三楼那个小一点儿的房间吧，便宜五百块。" },
            { speaker: "问", text: "他们最可能在哪里说话？" }
          ],
          q: "他们最可能在哪里说话？",
          qPinyin: "Tāmen zuì kěnéng zài nǎlǐ shuōhuà?",
          options: [
            { text: "在火车站", pinyin: "zài huǒchēzhàn" },
            { text: "在租房的地方 / 宾馆", pinyin: "zài zūfáng de dìfang / bīnguǎn" },
            { text: "在饭馆", pinyin: "zài fànguǎn" }
          ],
          answer: 1,
          transcript: "男：这个房间太大了，我一个人住，房租也有点儿贵。 / 女：那您看看三楼那个小一点儿的房间吧，便宜五百块。",
          explainTh: "คำใบ้ 房间 (ห้องพัก), 住 (พักอาศัย), 房租 (ค่าเช่าห้อง), 三楼 (ชั้น 3) → กำลังดูห้องเช่า/โรงแรมครับ"
        },

        // --- HSK 2 Reading Part 1: Grammar & Conjunctions Cloze (5 Qs) ---
        {
          id: "h2-r1",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เติมคำไวยากรณ์ HSK 2 ให้ถูกต้อง",
          type: "read-mc",
          q: "她每天都练习写汉字，所以写 ______ 非常漂亮。",
          qPinyin: "Tā měitiān dōu liànxí xiě Hànzì, suǒyǐ xiě ______ fēicháng piàoliang.",
          options: [
            { text: "的", pinyin: "de" },
            { text: "得", pinyin: "de" },
            { text: "了", pinyin: "le" },
            { text: "过", pinyin: "guo" }
          ],
          answer: 1,
          explainTh: "โครงสร้างเสริมบอกสภาพ/ระดับ (Degree Complement): กริยา + 得 + คำคุณศัพท์ → 写得非常漂亮 (เขียนได้สวยมาก)"
        },
        {
          id: "h2-r2",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เติมคำไวยากรณ์ HSK 2 ให้ถูกต้อง",
          type: "read-mc",
          q: "______ 外面刮大风了，但是他还是坚持去上班。",
          qPinyin: "______ wàimiàn guā dà fēng le, dànshì tā háishì jiānchí qù shàngbān.",
          options: [
            { text: "因为", pinyin: "yīnwèi" },
            { text: "虽然", pinyin: "suīrán" },
            { text: "已经", pinyin: "yǐjīng" },
            { text: "正在", pinyin: "zhèngzài" }
          ],
          answer: 1,
          explainTh: "ประโยคหลังมี 但是 (แต่ว่า) คู่คำเชื่อมมาตรฐาน HSK 2 คือ 虽然...但是... (แม้ว่า...แต่ว่า...)"
        },
        {
          id: "h2-r3",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เติมคำไวยากรณ์ HSK 2 ให้ถูกต้อง",
          type: "read-mc",
          q: "你以前去 ______ 泰国吗？我觉得清迈特别美。",
          qPinyin: "Nǐ yǐqián qù ______ Tàiguó ma? Wǒ juéde Qīngmài tèbié měi.",
          options: [
            { text: "着", pinyin: "zhe" },
            { text: "过", pinyin: "guo" },
            { text: "得", pinyin: "de" },
            { text: "比", pinyin: "bǐ" }
          ],
          answer: 1,
          explainTh: "คำว่า 以前 (เมื่อก่อน) บอกประสบการณ์ในอดีต ต้องใช้ 过 (guo) หลังกริยา → 去过 (เคยไป)"
        },
        {
          id: "h2-r4",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เติมคำไวยากรณ์ HSK 2 ให้ถูกต้อง",
          type: "read-mc",
          q: "八点上课，大卫七点半 ______ 到教室了，真早！",
          qPinyin: "Bā diǎn shàngkè, Dàwèi qī diǎn bàn ______ dào jiàoshì le, zhēn zǎo!",
          options: [
            { text: "才", pinyin: "cái" },
            { text: "就", pinyin: "jiù" },
            { text: "再", pinyin: "zài" },
            { text: "别", pinyin: "bié" }
          ],
          answer: 1,
          explainTh: "จุดตาย HSK 2! 就 (jiù) ใช้เมื่อเหตุการณ์เกิด 'เร็วกว่าที่คิด' (เข้าเรียน 8 โมง มาถึงตั้งแต่ 7:30 น.) ส่วน 才 ใช้เมื่อเกิดช้า/สาย"
        },
        {
          id: "h2-r5",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เติมคำไวยากรณ์ HSK 2 ให้ถูกต้อง",
          type: "read-mc",
          q: "弟弟今年一米七五，他 ______ 我高五厘米。",
          qPinyin: "Dìdi jīnnián yì mǐ qīwǔ, tā ______ wǒ gāo wǔ límǐ.",
          options: [
            { text: "比", pinyin: "bǐ" },
            { text: "和", pinyin: "hé" },
            { text: "从", pinyin: "cóng" },
            { text: "离", pinyin: "lí" }
          ],
          answer: 0,
          explainTh: "โครงสร้างเปรียบเทียบระบุจำนวนต่าง: A 比 B + Adj + จำนวน → 他比我高五厘米 (เขาสูงกว่าฉัน 5 ซม.)"
        },

        // --- HSK 2 Reading Part 2: Short Passage Comprehension (5 Qs) ---
        {
          id: "h2-r6",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • อ่านย่อหน้าแล้วตอบคำถามความเข้าใจ",
          type: "read-mc",
          q: "上个月我买了一辆新的自行车，每天骑车去公司只要十五分钟，比以前坐公共汽车快多了，而且还可以锻炼身体。\n★ 根据这段话，他现在怎么去公司？",
          qPinyin: "Shàng gè yuè wǒ mǎi le yí liàng xīn de zìxíngchē, měitiān qíchē qù gōngsī zhǐ yào shíwǔ fēnzhōng, bǐ yǐqián zuò gōnggòng qìchē kuài duō le, érqiě hái kěyǐ duànliàn shēntǐ.",
          options: [
            { text: "坐公共汽车", pinyin: "zuò gōnggòng qìchē" },
            { text: "骑自行车", pinyin: "qí zìxíngchē" },
            { text: "坐出租车", pinyin: "zuò chūzūchē" }
          ],
          answer: 1,
          explainTh: "ตอนนี้เขาปั่นจักรยานไปบริษัททุกวัน (每天骑车去公司) ใช้เวลาแค่ 15 นาที เร็วกว่านั่งรถเมล์เมื่อก่อน"
        },
        {
          id: "h2-r7",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • อ่านย่อหน้าแล้วตอบคำถามความเข้าใจ",
          type: "read-mc",
          q: "今天是妈妈的生日，爸爸做了很多她爱吃的菜，我和妹妹一起买了一个大蛋糕。虽然礼物不贵，但是妈妈非常高兴。\n★ 今天是谁的生日？",
          qPinyin: "Jīntiān shì māma de shēngrì, bàba zuò le hěn duō tā ài chī de cài, wǒ hé mèimei yìqǐ mǎi le yí gè dà dàngāo.",
          options: [
            { text: "爸爸的生日", pinyin: "bàba de shēngrì" },
            { text: "妹妹的生日", pinyin: "mèimei de shēngrì" },
            { text: "妈妈的生日", pinyin: "māma de shēngrì" }
          ],
          answer: 2,
          explainTh: "ประโยคแรกระบุตรงๆ ว่า 今天是妈妈的生日 (วันนี้เป็นวันเกิดของคุณแม่)"
        },
        {
          id: "h2-r8",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • อ่านย่อหน้าแล้วตอบคำถามความเข้าใจ",
          type: "read-mc",
          q: "小明很喜欢踢足球，但是他明天上午有汉语考试，所以今晚不能跟朋友去玩儿，必须在家认真复习。\n★ 小明今天晚上要做什么？",
          qPinyin: "Xiǎomíng hěn xǐhuan tī zúqiú, dànshì tā míngtiān shàngwǔ yǒu Hànyǔ kǎoshì, suǒyǐ jīnwǎn bù néng gēn péngyou qù wánr, bìxū zài jiā rènzhēn fùxí.",
          options: [
            { text: "和朋友踢足球", pinyin: "hé péngyou tī zúqiú" },
            { text: "在家复习准备考试", pinyin: "zài jiā fùxí zhǔnbèi kǎoshì" },
            { text: "去医院看朋友", pinyin: "qù yīyuàn kàn péngyou" }
          ],
          answer: 1,
          explainTh: "พรุ่งนี้เช้ามีสอบภาษาจีน (明天上午有汉语考试) คืนนี้จึงต้องทบทวนบทเรียนอยู่ที่บ้าน (在家认真复习)"
        },
        {
          id: "h2-r9",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • อ่านย่อหน้าแล้วตอบคำถามความเข้าใจ",
          type: "read-mc",
          q: "这家咖啡馆离我家不远，环境很安静，咖啡也不贵。周末的时候，我常常带一本书来这儿坐一个下午。\n★ 关于这家咖啡馆，下面哪一项是对的？",
          qPinyin: "Zhè jiā kāfēiguǎn lí wǒ jiā bù yuǎn, huánjìng hěn ānjìng, kāfēi yě bú guì.",
          options: [
            { text: "离他家很远", pinyin: "lí tā jiā hěn yuǎn" },
            { text: "里面非常吵", pinyin: "lǐmiàn fēicháng chǎo" },
            { text: "很安静，而且咖啡不贵", pinyin: "hěn ānjìng, érqiě kāfēi bú guì" }
          ],
          answer: 2,
          explainTh: "บทความระบุชัดว่า 离我家不远 (ไม่ไกลบ้าน), 环境很安静 (บรรยากาศเงียบสงบ), 咖啡也不贵 (กาแฟไม่แพง)"
        },
        {
          id: "h2-r10",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • อ่านย่อหน้าแล้วตอบคำถามความเข้าใจ",
          type: "read-mc",
          q: "昨天晚上我睡得很晚，今天早上七点半才起床，差点儿迟到了。以后我每天晚上十一点以前一定要睡觉。\n★ 他以后打算几点以前睡觉？",
          qPinyin: "Zuótiān wǎnshang wǒ shuì de hěn wǎn, jīntiān zǎoshang qī diǎn bàn cái qǐchuáng, chàdiǎnr chídào le. Yǐhòu wǒ měitiān wǎnshang shíyī diǎn yǐqián yídìng yào shuìjiào.",
          options: [
            { text: "晚上十一点以前", pinyin: "wǎnshang shíyī diǎn yǐqián" },
            { text: "晚上十二点以后", pinyin: "wǎnshang shí'èr diǎn yǐhòu" },
            { text: "早上七点半", pinyin: "zǎoshang qī diǎn bàn" }
          ],
          answer: 0,
          explainTh: "ประโยคสุดท้ายระบุแผนในอนาคตว่า 以后...每天晚上十一点以前一定要睡觉 (ต่อไปต้องนอนก่อน 5 ทุ่มทุกคืน)"
        }
      ]
    },

    // ========================================================================
    // HSK LEVEL 3 (ระดับ 3 — มาตรฐานสากล 600 คำ • ไม่มีพินอินขณะสอบ + มีพาร์ตเขียน!)
    // ========================================================================
    {
      id: "hsk-3",
      level: 3,
      title: "ข้อสอบจำลอง HSK 3 (มาตรฐานสากล)",
      badge: "HSK 3 • 600 คำ • 3 พาร์ต",
      subtitle: "ความยากจริงระดับสากล! ซ่อนพินอินขณะสอบ ครบทั้ง ฟัง + อ่าน + เขียนเรียงประโยค (把/被/越来越)",
      durationMin: 35,
      maxScore: 300,
      passScore: 180,
      showPinyinInExam: false, // AUTHENTIC HSK 3: No Pinyin during exam! Revealed in review.
      xpReward: 50,
      color: "#BE123C",
      sections: [
        { id: "listening", name: "ส่วนที่ 1: การฟัง (听力)", maxScore: 100 },
        { id: "reading", name: "ส่วนที่ 2: การอ่าน (阅读)", maxScore: 100 },
        { id: "writing", name: "ส่วนที่ 3: การเขียนเรียงประโยค (书写)", maxScore: 100 }
      ],
      questions: [
        // --- HSK 3 Listening (8 Qs: Multi-turn Dialogues & Short Monologues) ---
        {
          id: "h3-l1",
          section: "listening",
          partLabel: "听力 • ฟังบทสนทนาแล้ววิเคราะห์คำตอบ (HSK 3 ไม่มีพินอินขณะสอบ)",
          type: "listen-mc",
          audioLines: [
            { speaker: "男", text: "你怎么把空调关了？屋子里有点儿热。" },
            { speaker: "女", text: "我有点儿感冒，吹空调不舒服，打开窗户吧。" },
            { speaker: "男", text: "好的，那你多喝点儿热水，别着凉了。" },
            { speaker: "问", text: "女的为什么把空调关了？" }
          ],
          q: "女的为什么把空调关了？",
          qPinyin: "Nǚ de wèishénme bǎ kōngtiáo guān le?",
          options: [
            { text: "空调坏了", pinyin: "kōngtiáo huài le" },
            { text: "她感冒了，吹空调不舒服", pinyin: "tā gǎnmào le, chuī kōngtiáo bù shūfu" },
            { text: "屋子里太冷了", pinyin: "wūzi lǐ tài lěng le" }
          ],
          answer: 1,
          transcript: "男：你怎么把空调关了？屋子里有点儿热。 / 女：我有点儿感冒，吹空调不舒服，打开窗户吧。",
          explainTh: "โครงสร้าง 把 + 空调 + 关了 (ปิดแอร์) เพราะผู้หญิงเป็นหวัด (感冒) โดนลมแอร์แล้วไม่สบายตัว จึงขอเปิดหน้าต่างแทน"
        },
        {
          id: "h3-l2",
          section: "listening",
          partLabel: "听力 • ฟังบทสนทนาแล้ววิเคราะห์คำตอบ",
          type: "listen-mc",
          audioLines: [
            { speaker: "女", text: "周经理，下个月去北京出差的机票您订好了吗？" },
            { speaker: "男", text: "本来打算坐飞机，但是听说高铁只要四个小时，而且更方便，所以我决定改坐高铁了。" },
            { speaker: "问", text: "周经理决定怎么去北京出差？" }
          ],
          q: "周经理决定怎么去北京出差？",
          qPinyin: "Zhōu jīnglǐ juédìng zěnme qù Běijīng chūchāi?",
          options: [
            { text: "坐飞机", pinyin: "zuò fēijī" },
            { text: "自己开车", pinyin: "zìjǐ kāichē" },
            { text: "坐高铁", pinyin: "zuò gāotiě" }
          ],
          answer: 2,
          transcript: "男：本来打算坐飞机，但是听说高铁只要四个小时，而且更方便，所以我决定改坐高铁了。",
          explainTh: "จุดหลอกมาตรฐาน HSK 3: 本来打算 (เดิมตั้งใจจะ) นั่งเครื่องบิน แต่เปลี่ยนใจ (改坐) ไปนั่งรถไฟความเร็วสูง (高铁 gāotiě) แทน!"
        },
        {
          id: "h3-l3",
          section: "listening",
          partLabel: "听力 • ฟังบทสนทนาแล้ววิเคราะห์คำตอบ",
          type: "listen-mc",
          audioLines: [
            { speaker: "男", text: "这本书我已经看了两遍了，还是没太看懂。" },
            { speaker: "女", text: "这本历史书生词确实太多了，你应该先看一本简单一点儿的。" },
            { speaker: "问", text: "男的觉得这本书怎么样？" }
          ],
          q: "男的觉得这本书怎么样？",
          qPinyin: "Nán de juéde zhè běn shū zěnmeyàng?",
          options: [
            { text: "太难了，没太看懂", pinyin: "tài nán le, méi tài kàndǒng" },
            { text: "非常简单", pinyin: "fēicháng jiǎndān" },
            { text: "没有意思", pinyin: "méiyǒu yìsi" }
          ],
          answer: 0,
          transcript: "男：这本书我已经看了两遍了，还是没太看懂。 / 女：这本历史书生词确实太多了...",
          explainTh: "看懂 (อ่านเข้าใจ) → 没太看懂 (ยังไม่ค่อยเข้าใจ) แม้จะอ่านไป 2 รอบแล้ว (看了两遍了) เพราะศัพท์ใหม่เยอะมาก"
        },
        {
          id: "h3-l4",
          section: "listening",
          partLabel: "听力 • ฟังบทสนทนาแล้ววิเคราะห์คำตอบ",
          type: "listen-mc",
          audioLines: [
            { speaker: "女", text: "奇怪，我的眼镜刚才还在桌子上，怎么突然找不到了？" },
            { speaker: "男", text: "哈哈，你别找了，它就在你的头发上呢！" },
            { speaker: "问", text: "女的的眼镜在哪里？" }
          ],
          q: "女的的眼镜在哪里？",
          qPinyin: "Nǚ de de yǎnjìng zài nǎlǐ?",
          options: [
            { text: "在包里", pinyin: "zài bāo lǐ" },
            { text: "在桌子上", pinyin: "zài zhuōzi shàng" },
            { text: "在她的头上", pinyin: "zài tā de tóu shàng" }
          ],
          answer: 2,
          transcript: "女：奇怪，我的眼镜刚才还在桌子上，怎么突然找不到了？ / 男：哈哈，你别找了，它就在你的头发上呢！",
          explainTh: "ผู้หญิงคิดว่าอยู่บนโต๊ะ แต่ผู้ชายหัวเราะบอกว่าคาดอยู่บนผม/ศีรษะของเธอเอง (在你的头发上呢)"
        },
        {
          id: "h3-l5",
          section: "listening",
          partLabel: "听力 • ฟังบทสนทนาแล้ววิเคราะห์คำตอบ",
          type: "listen-mc",
          audioLines: [
            { speaker: "男", text: "除了打篮球以外，你平时还有什么爱好？" },
            { speaker: "女", text: "我特别喜欢听音乐和画画，周末经常去公园画风景。" },
            { speaker: "问", text: "关于女的，可以知道什么？" }
          ],
          q: "关于女的，可以知道什么？",
          qPinyin: "Guānyú nǚ de, kěyǐ zhīdào shénme?",
          options: [
            { text: "她不喜欢运动", pinyin: "tā bù xǐhuan yùndòng" },
            { text: "她周末常去公园画画", pinyin: "tā zhōumò cháng qù gōngyuán huàhuà" },
            { text: "她是音乐老师", pinyin: "tā shì yīnyuè lǎoshī" }
          ],
          answer: 1,
          transcript: "男：除了打篮球以外，你平时还有什么爱好？ / 女：我特别喜欢听音乐和画画，周末经常去公园画风景。",
          explainTh: "โครงสร้าง 除了...以外，还... (นอกจาก...แล้ว ยังมี...) ผู้หญิงชอบฟังเพลงและวาดรูป สุดสัปดาห์ไปวาดวิวที่สวนสาธารณะบ่อยๆ"
        },
        {
          id: "h3-l6",
          section: "listening",
          partLabel: "听力 • ฟังบทสนทนาแล้ววิเคราะห์คำตอบ",
          type: "listen-mc",
          audioLines: [
            { speaker: "女", text: "如果明天不下雨，我们就去爬山，怎么样？" },
            { speaker: "男", text: "天气预报说明天早上会有小雨，中午以后才晴。我们下午再去吧。" },
            { speaker: "问", text: "他们打算什么时候去爬山？" }
          ],
          q: "他们打算什么时候去爬山？",
          qPinyin: "Tāmen dǎsuàn shénme shíhou qù páshān?",
          options: [
            { text: "明天早上", pinyin: "míngtiān zǎoshang" },
            { text: "明天下午", pinyin: "míngtiān xiàwǔ" },
            { text: "后天上午", pinyin: "hòutiān shàngwǔ" }
          ],
          answer: 1,
          transcript: "男：天气预报说明天早上会有小雨，中午以后才晴。我们下午再去吧。",
          explainTh: "พยากรณ์อากาศบอกว่าพรุ่งนี้เช้ามีฝนปรอยๆ หลังเที่ยงถึงจะแดดออก (中午以后才晴) เลยตกลงไปปีนเขาตอนบ่าย (明天下午)"
        },
        {
          id: "h3-l7",
          section: "listening",
          partLabel: "听力 • ฟังเรื่องสั้นแล้วจับใจความ",
          type: "listen-mc",
          audioLines: [
            { speaker: "", text: "很多人觉得学习一门新语言很难，其实只要每天坚持听和说，不怕犯错，你的水平就会越来越高。" },
            { speaker: "问", text: "这段话主要告诉我们什么？" }
          ],
          q: "这段话主要告诉我们什么？",
          qPinyin: "Zhè duàn huà zhǔyào gàosu wǒmen shénme?",
          options: [
            { text: "学语言最重要的是每天坚持练习", pinyin: "xué yǔyán zuì zhòngyào de shì měitiān jiānchí liànxí" },
            { text: "学语言绝对不能犯错", pinyin: "xué yǔyán juéduì bù néng fàncuò" },
            { text: "听比说重要得多", pinyin: "tīng bǐ shuō zhòngyào de duō" }
          ],
          answer: 0,
          transcript: "其实只要每天坚持听和说，不怕犯错，你的水平就会越来越高。",
          explainTh: "โครงสร้าง 只要...就... (ขอเพียงแค่...ก็จะ...) และ 越来越高 (ยิ่งสูงขึ้นเรื่อยๆ) ใจความสำคัญคือการฝึกฟังพูดอย่างสม่ำเสมอทุกวัน"
        },
        {
          id: "h3-l8",
          section: "listening",
          partLabel: "听力 • ฟังเรื่องสั้นแล้วจับใจความ",
          type: "listen-mc",
          audioLines: [
            { speaker: "", text: "张阿姨搬进新家以后，发现楼下的邻居不仅热情，而且很照顾老人，她觉得自己非常幸运。" },
            { speaker: "问", text: "张阿姨对新邻居满意吗？" }
          ],
          q: "张阿姨对新邻居满意吗？",
          qPinyin: "Zhāng āyí duì xīn línjū mǎnyì ma?",
          options: [
            { text: "不太满意，觉得太吵", pinyin: "bú tài mǎnyì, juéde tài chǎo" },
            { text: "非常满意，觉得自己很幸运", pinyin: "fēicháng mǎnyì, juéde zìjǐ hěn xìngyùn" },
            { text: "还没见过新邻居", pinyin: "hái méi jiànguo xīn línjū" }
          ],
          answer: 1,
          transcript: "发现楼下的邻居不仅热情，而且很照顾老人，她觉得自己非常幸运。",
          explainTh: "โครงสร้าง 不仅...而且... (ไม่เพียงแต่...แต่ยัง...) เพื่อนบ้านมีน้ำใจและดูแลผู้สูงอายุ คุณป้าจางจึงรู้สึกโชคดีและพอใจมาก"
        },

        // --- HSK 3 Reading Part 1: Vocabulary & Structure Cloze (5 Qs) ---
        {
          id: "h3-r1",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เลือกคำศัพท์/ไวยากรณ์ HSK 3 เติมในช่องว่าง",
          type: "read-mc",
          q: "请你 ______ 桌上的护照和机票放进包里，千万别忘了。",
          qPinyin: "Qǐng nǐ ______ zhuō shàng de hùzhào hé jīpiào fàng jìn bāo lǐ, qiānwàn bié wàng le.",
          options: [
            { text: "把", pinyin: "bǎ" },
            { text: "被", pinyin: "bèi" },
            { text: "比", pinyin: "bǐ" },
            { text: "离", pinyin: "lí" }
          ],
          answer: 0,
          explainTh: "ประโยค 把 (Disposal): ประธาน + 把 + กรรม (พาสปอร์ตและตั๋วเครื่องบิน) + กริยา + ผลลัพธ์ (放进包里 = ใส่ลงในกระเป๋า)"
        },
        {
          id: "h3-r2",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เลือกคำศัพท์/ไวยากรณ์ HSK 3 เติมในช่องว่าง",
          type: "read-mc",
          q: "糟糕，我放在桌子上的蛋糕 ______ 小猫偷吃了！",
          qPinyin: "Zāogāo, wǒ fàng zài zhuōzi shàng de dàngāo ______ xiǎomāo tōuchī le!",
          options: [
            { text: "把", pinyin: "bǎ" },
            { text: "被", pinyin: "bèi" },
            { text: "让给", pinyin: "rànggěi" },
            { text: "对", pinyin: "duì" }
          ],
          answer: 1,
          explainTh: "ประโยคถูกกระทำ (Passive Voice): เค้ก (ผู้ถูกกระทำ) + 被 + แมว (ผู้กระทำ) + 偷吃了 (ถูกแอบกินไปแล้ว!)"
        },
        {
          id: "h3-r3",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เลือกคำศัพท์/ไวยากรณ์ HSK 3 เติมในช่องว่าง",
          type: "read-mc",
          q: "周末我打算在家休息，______ 去图书馆借几本中文小说。",
          qPinyin: "Zhōumò wǒ dǎsuàn zài jiā xiūxi, ______ qù túshūguǎn jiè jǐ běn Zhōngwén xiǎoshuō.",
          options: [
            { text: "还是", pinyin: "háishì" },
            { text: "或者", pinyin: "huòzhě" },
            { text: "虽然", pinyin: "suīrán" },
            { text: "而且", pinyin: "érqiě" }
          ],
          answer: 1,
          explainTh: "จุดออกสอบบ่อยที่สุดของ HSK 3! ประโยคบอกเล่าที่ให้ทางเลือกใช้ 或者 (หรือ) ส่วน 还是 ใช้ในประโยคคำถามเท่านั้น"
        },
        {
          id: "h3-r4",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เลือกคำศัพท์/ไวยากรณ์ HSK 3 เติมในช่องว่าง",
          type: "read-mc",
          q: "他对中国的历史和文化非常 ______，每天都会看相关视频。",
          qPinyin: "Tā duì Zhōngguó de lìshǐ hé wénhuà fēicháng ______, měitiān dōu huì kàn xiāngguān shìpín.",
          options: [
            { text: "感兴趣", pinyin: "gǎn xìngqù" },
            { text: "放心", pinyin: "fàngxīn" },
            { text: "害怕", pinyin: "hàipà" },
            { text: "难过", pinyin: "nánguò" }
          ],
          answer: 0,
          explainTh: "สำนวนตายตัวระดับ HSK 3: 对 + [สิ่งใดสิ่งหนึ่ง] + 感兴趣 = รู้สึกสนใจในเรื่อง..."
        },
        {
          id: "h3-r5",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 1 • เลือกคำศัพท์/ไวยากรณ์ HSK 3 เติมในช่องว่าง",
          type: "read-mc",
          q: "他 ______ 听着轻音乐，______ 准备明天的会议材料。",
          qPinyin: "Tā ______ tīngzhe qīng yīnyuè, ______ zhǔnbèi míngtiān de huìyì cáiliào.",
          options: [
            { text: "一边……一边……", pinyin: "yìbiān... yìbiān..." },
            { text: "越……越……", pinyin: "yuè... yuè..." },
            { text: "虽然……但是……", pinyin: "suīrán... dànshì..." },
            { text: "先……再……", pinyin: "xiān... zài..." }
          ],
          answer: 0,
          explainTh: "การทำ 2 กิริยาพร้อมกันในเวลาเดียว (ฟังเพลงเบาๆ ไปด้วย + เตรียมเอกสารประชุมไปด้วย) ใช้ 一边...一边..."
        },

        // --- HSK 3 Reading Part 2: Passage Comprehension & Inference (5 Qs) ---
        {
          id: "h3-r6",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • อ่านบทความสั้นแล้วตอบคำถามวิเคราะห์",
          type: "read-mc",
          q: "很多人以为喝咖啡只能让人不困，其实适量喝黑咖啡还有助于提高注意力。不过晚上最好别喝，否则容易影响睡眠。\n★ 根据这段话，下面哪项是正确的？",
          qPinyin: "Hěn duō rén yǐwéi hē kāfēi zhǐ néng ràng rén bú kùn, qíshí shìliàng hē hēikāfēi hái yǒuzhùyú tígāo zhùyìlì. Búguò wǎnshang zuìhǎo bié hē, fǒuzé róngyì yǐngxiǎng shuìmián.",
          options: [
            { text: "晚上喝黑咖啡有助于睡眠", pinyin: "wǎnshang hē hēikāfēi yǒuzhùyú shuìmián" },
            { text: "适量喝黑咖啡可以帮助集中注意力", pinyin: "shìliàng hē hēikāfēi kěyǐ bāngzhù jízhōng zhùyìlì" },
            { text: "黑咖啡越喝得多越好", pinyin: "hēikāfēi yuè hē de duō yuè hǎo" }
          ],
          answer: 1,
          explainTh: "บทความระบุว่า 适量喝黑咖啡还有助于提高注意力 (ดื่มกาแฟดำในปริมาณพอเหมาะช่วยเพิ่มสมาธิ) และเตือนไม่ให้ดื่มตอนกลางคืนเพราะกระทบการนอน (影响睡眠)"
        },
        {
          id: "h3-r7",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • อ่านบทความสั้นแล้วตอบคำถามวิเคราะห์",
          type: "read-mc",
          q: "刚到中国的时候，我连买菜都不会讨价还价。半年过去了，随着和当地人交流越来越多，我的口语流利多了，也交了不少好朋友。\n★ 刚到中国时，作者怎么样？",
          qPinyin: "Gāng dào Zhōngguó de shíhou, wǒ lián mǎicài dōu bú huì tǎojià-huánjià. Bàn nián guòqù le, suízhe hé dāngdìrén jiāoliú yuèláiyuè duō, wǒ de kǒuyǔ liúlì duō le.",
          options: [
            { text: "口语已经非常流利", pinyin: "kǒuyǔ yǐjīng fēicháng liúlì" },
            { text: "连买菜都不会讲价", pinyin: "lián mǎicài dōu bú huì jiǎngjià" },
            { text: "在中国住了五年", pinyin: "zài Zhōngguó zhù le wǔ nián" }
          ],
          answer: 1,
          explainTh: "โครงสร้าง 连...都... (แม้แต่...ยังไม่...) ตอนเพิ่งไปถึงจีน แม้แต่ซื้อผักยังต่อราคาไม่เป็น เพิ่งมาคล่องขึ้นหลังผ่านไปครึ่งปี"
        },
        {
          id: "h3-r8",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • อ่านบทความสั้นแล้วตอบคำถามวิเคราะห์",
          type: "read-mc",
          q: "选择礼物时，最重要的不是价格有多贵，而是是否了解对方的需要。一份用心挑选的小礼物，往往比昂贵的东西更让人感动。\n★ 这段话想表达什么意思？",
          qPinyin: "Xuǎnzé lǐwù shí, zuì zhòngyào de bú shì jiàgé yǒu duō guì, érshì shìfǒu liǎojiě duìfāng de xūyào.",
          options: [
            { text: "送越贵的礼物越好", pinyin: "sòng yuè guì de lǐwù yuè hǎo" },
            { text: "送礼物要用心并了解对方的需要", pinyin: "sòng lǐwù yào yòngxīn bìng liǎojiě duìfāng de xūyào" },
            { text: "不应该送别人小礼物", pinyin: "bù yīnggāi sòng biérén xiǎo lǐwù" }
          ],
          answer: 1,
          explainTh: "โครงสร้าง 不是...而是... (ไม่ใช่...แต่คือ...) ของขวัญที่ดีที่สุดไม่ได้อยู่ที่ราคาแพง แต่อยู่ที่ความใส่ใจและรู้ความต้องการของผู้รับ"
        },
        {
          id: "h3-r9",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • อ่านบทความสั้นแล้วตอบคำถามวิเคราะห์",
          type: "read-mc",
          q: "这家老面馆已经开了三十年，虽然店面不大，位置也不算热闹，但是每天中午门口都会排起长队，因为老板坚持每天手工做面条。\n★ 为什么这家面馆每天都要排队？",
          qPinyin: "Zhè jiā lǎo miànguǎn yǐjīng kāi le sānshí nián... yīnwèi lǎobǎn jiānchí měitiān shǒugōng zuò miàntiáo.",
          options: [
            { text: "店面非常大", pinyin: "diànmiàn fēicháng dà" },
            { text: "老板坚持每天手工做面，味道好", pinyin: "lǎobǎn jiānchí měitiān shǒugōng zuò miàn, wèidao hǎo" },
            { text: "位置在最热闹的商场里", pinyin: "wèizhì zài zuì rènao de shāngchǎng lǐ" }
          ],
          answer: 1,
          explainTh: "ร้านไม่ได้ใหญ่และไม่ได้อยู่ทำเลคึกคัก แต่คนต่อคิวยาวเพราะเจ้าของร้านทำเส้นบะหมี่ด้วยมือทุกวัน (坚持每天手工做面条)"
        },
        {
          id: "h3-r10",
          section: "reading",
          partLabel: "阅读 ส่วนที่ 2 • อ่านบทความสั้นแล้วตอบคำถามวิเคราะห์",
          type: "read-mc",
          q: "我把手机忘在出租车上了，正着急的时候，司机师傅主动联系了我的朋友，还专程把手机送了回来，真让我感动。\n★ 手机最后怎么样了？",
          qPinyin: "Wǒ bǎ shǒujī wàng zài chūzūchē shàng le... sījī shīfu zhǔdòng liánxì le wǒ de péngyou, hái zhuānchéng bǎ shǒujī sòng le huílái.",
          options: [
            { text: "司机把手机送回来了", pinyin: "sījī bǎ shǒujī sòng huílái le" },
            { text: "手机再也没找到", pinyin: "shǒujī zài yě méi zhǎodào" },
            { text: "朋友把手机拿走了", pinyin: "péngyou bǎ shǒujī názǒu le" }
          ],
          answer: 0,
          explainTh: "คนขับแท็กซี่ติดต่อเพื่อนและตั้งใจเอามือถือมาส่งคืนให้ (把手机送了回来)"
        },

        // --- HSK 3 Writing Part: Sentence Ordering (书写 — 6 Qs, Authentic CTI Format!) ---
        {
          id: "h3-w1",
          section: "writing",
          partLabel: "书写 • เรียงกลุ่มคำจีนให้เป็นประโยคที่ถูกต้องตามไวยากรณ์ HSK 3",
          type: "order",
          hintTh: "เรียงประโยคโครงสร้าง 把: คุณช่วยส่งหนังสือเล่มนั้นให้ฉันหน่อย",
          tokens: ["请", "把", "那本书", "递给", "我"],
          pinyinFull: "Qǐng bǎ nà běn shū dìgěi wǒ.",
          answerOrder: ["请", "把", "那本书", "递给", "我"],
          explainTh: "ประโยค 把 ขอร้อง: 请 + 把 + กรรม (那本书) + กริยา (递给 = ส่งให้) + ผู้รับ (我)"
        },
        {
          id: "h3-w2",
          section: "writing",
          partLabel: "书写 • เรียงกลุ่มคำจีนให้เป็นประโยคที่ถูกต้องตามไวยากรณ์ HSK 3",
          type: "order",
          hintTh: "เรียงประโยคโครงสร้าง 越来越: อากาศช่วงนี้ยิ่งหนาวขึ้นเรื่อยๆ แล้ว",
          tokens: ["最近", "天气", "越来越", "冷了"],
          pinyinFull: "Zuìjìn tiānqì yuèláiyuè lěng le.",
          answerOrder: ["最近", "天气", "越来越", "冷了"],
          explainTh: "เวลา (最近) + ประธาน (天气) + 越来越 + คำคุณศัพท์ + 了 → 最近天气越来越冷了"
        },
        {
          id: "h3-w3",
          section: "writing",
          partLabel: "书写 • เรียงกลุ่มคำจีนให้เป็นประโยคที่ถูกต้องตามไวยากรณ์ HSK 3",
          type: "order",
          hintTh: "เรียงประโยคโครงสร้าง 被: จักรยานของฉันถูกขโมยไปแล้ว",
          tokens: ["我的", "自行车", "被", "人", "偷走了"],
          pinyinFull: "Wǒ de zìxíngchē bèi rén tōuzǒu le.",
          answerOrder: ["我的", "自行车", "被", "人", "偷走了"],
          explainTh: "ผู้ถูกกระทำ (我的自行车) + 被 + ผู้กระทำ (人) + กริยาและผลลัพธ์ (偷走了 = ขโมยไป)"
        },
        {
          id: "h3-w4",
          section: "writing",
          partLabel: "书写 • เรียงกลุ่มคำจีนให้เป็นประโยคที่ถูกต้องตามไวยากรณ์ HSK 3",
          type: "order",
          hintTh: "เรียงประโยคโครงสร้าง 对...感兴趣: น้องชายสนใจดนตรีจีนมาก",
          tokens: ["弟弟", "对", "中国音乐", "很", "感兴趣"],
          pinyinFull: "Dìdi duì Zhōngguó yīnyuè hěn gǎn xìngqù.",
          answerOrder: ["弟弟", "对", "中国音乐", "很", "感兴趣"],
          explainTh: "ประธาน (弟弟) + 对 + สิ่งที่สนใจ (中国音乐) + 很 + 感兴趣"
        },
        {
          id: "h3-w5",
          section: "writing",
          partLabel: "书写 • เรียงกลุ่มคำจีนให้เป็นประโยคที่ถูกต้องตามไวยากรณ์ HSK 3",
          type: "order",
          hintTh: "เรียงประโยคบอกระยะทางด้วย 离: บ้านของฉันอยู่ห่างจากสถานีรถไฟใต้ดินไม่ไกล",
          tokens: ["我家", "离", "地铁站", "不远"],
          pinyinFull: "Wǒ jiā lí dìtiězhàn bù yuǎn.",
          answerOrder: ["我家", "离", "地铁站", "不远"],
          explainTh: "โครงสร้าง 离: สถานที่ A (我家) + 离 + สถานที่ B (地铁站) + ระยะทาง (不远)"
        },
        {
          id: "h3-w6",
          section: "writing",
          partLabel: "书写 • เรียงกลุ่มคำจีนให้เป็นประโยคที่ถูกต้องตามไวยากรณ์ HSK 3",
          type: "order",
          hintTh: "เรียงประโยคผลลัพธ์ของกริยา: ฉันทำการบ้านวันนี้เสร็จหมดแล้ว",
          tokens: ["我", "把", "今天的作业", "写完了"],
          pinyinFull: "Wǒ bǎ jīntiān de zuòyè xiěwán le.",
          answerOrder: ["我", "把", "今天的作业", "写完了"],
          explainTh: "ประธาน (我) + 把 + กรรม (今天的作业) + กริยา+ผลลัพธ์ (写完了 = เขียนเสร็จแล้ว)"
        }
      ]
    }
  ];

  window.LINGO_DATA.HSK_EXAMS = HSK_EXAMS;
})();
