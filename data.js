// ===== 泰语学习程序 · 教学数据 =====
// 数据来源：泰文维基百科（thai_wiki.txt）已核验
// IPA 策略：按声调规则推导；发音以浏览器语音合成（th-TH）为准

const DATA = {};

// ---------- 44 辅音字母 ----------
// cls: high高类 / mid 中类 / low 低类
DATA.consonants = [
  { c:'ก', kw:'ไก่', zh:'鸡', cls:'mid', ipa:'k' },
  { c:'ข', kw:'ไข่', zh:'蛋', cls:'high', ipa:'kʰ' },
  { c:'ฃ', kw:'ขวด', zh:'瓶子（已废用）', cls:'high', ipa:'kʰ' },
  { c:'ค', kw:'ควาย', zh:'水牛', cls:'low', ipa:'kʰ' },
  { c:'ฅ', kw:'คน', zh:'人（已废用）', cls:'low', ipa:'kʰ' },
  { c:'ฆ', kw:'ระฆัง', zh:'钟', cls:'low', ipa:'kʰ' },
  { c:'ง', kw:'งู', zh:'蛇', cls:'low', ipa:'ŋ' },
  { c:'จ', kw:'จาน', zh:'盘子', cls:'mid', ipa:'tɕ' },
  { c:'ฉ', kw:'ฉิ่ง', zh:'小钹', cls:'high', ipa:'tɕʰ' },
  { c:'ช', kw:'ช้าง', zh:'大象', cls:'low', ipa:'tɕʰ' },
  { c:'ซ', kw:'โซ่', zh:'链条', cls:'low', ipa:'s' },
  { c:'ฌ', kw:'เฌอ', zh:'树木', cls:'low', ipa:'tɕʰ' },
  { c:'ญ', kw:'หญิง', zh:'女性', cls:'low', ipa:'ɲ' },
  { c:'ฎ', kw:'ชฎา', zh:'王冠', cls:'mid', ipa:'d' },
  { c:'ฏ', kw:'ปฏัก', zh:'长矛', cls:'mid', ipa:'t' },
  { c:'ฐ', kw:'ฐาน', zh:'底座', cls:'high', ipa:'tʰ' },
  { c:'ฑ', kw:'มณโฑ', zh:'曼陀（人名）', cls:'low', ipa:'tʰ' },
  { c:'ฒ', kw:'ผู้เฒ่า', zh:'老人', cls:'low', ipa:'tʰ' },
  { c:'ณ', kw:'เณร', zh:'小沙弥', cls:'low', ipa:'n' },
  { c:'ด', kw:'เด็ก', zh:'小孩', cls:'mid', ipa:'d' },
  { c:'ต', kw:'เต่า', zh:'乌龟', cls:'mid', ipa:'t' },
  { c:'ถ', kw:'ถุง', zh:'袋子', cls:'high', ipa:'tʰ' },
  { c:'ท', kw:'ทหาร', zh:'士兵', cls:'low', ipa:'tʰ' },
  { c:'ธ', kw:'ธง', zh:'旗帜', cls:'low', ipa:'tʰ' },
  { c:'น', kw:'หนู', zh:'老鼠', cls:'low', ipa:'n' },
  { c:'บ', kw:'ใบไม้', zh:'叶子', cls:'mid', ipa:'b' },
  { c:'ป', kw:'ปลา', zh:'鱼', cls:'mid', ipa:'p' },
  { c:'ผ', kw:'ผึ้ง', zh:'蜜蜂', cls:'high', ipa:'pʰ' },
  { c:'ฝ', kw:'ฝา', zh:'盖子', cls:'high', ipa:'f' },
  { c:'พ', kw:'พาน', zh:'托盘', cls:'low', ipa:'pʰ' },
  { c:'ฟ', kw:'ฟัน', zh:'牙齿', cls:'low', ipa:'f' },
  { c:'ภ', kw:'สำเภา', zh:'帆船', cls:'low', ipa:'pʰ' },
  { c:'ม', kw:'ม้า', zh:'马', cls:'low', ipa:'m' },
  { c:'ย', kw:'ยักษ์', zh:'夜叉', cls:'low', ipa:'j' },
  { c:'ร', kw:'เรือ', zh:'船', cls:'low', ipa:'r' },
  { c:'ล', kw:'ลิง', zh:'猴子', cls:'low', ipa:'l' },
  { c:'ว', kw:'แหวน', zh:'戒指', cls:'low', ipa:'w' },
  { c:'ศ', kw:'ศาลา', zh:'亭子', cls:'high', ipa:'s' },
  { c:'ษ', kw:'ฤๅษี', zh:'仙人', cls:'high', ipa:'s' },
  { c:'ส', kw:'เสือ', zh:'老虎', cls:'high', ipa:'s' },
  { c:'ห', kw:'หีบ', zh:'箱子', cls:'high', ipa:'h' },
  { c:'ฬ', kw:'จุฬา', zh:'风筝', cls:'low', ipa:'l' },
  { c:'อ', kw:'อ่าง', zh:'盆', cls:'mid', ipa:'ʔ' },
  { c:'ฮ', kw:'นกฮูก', zh:'猫头鹰', cls:'low', ipa:'h' }
];

DATA.classInfo = {
  high: { th:'อักษรสูง', zh:'高类', members:'ข ฃ ฉ ฐ ถ ผ ฝ ศ ษ ส ห', count:11 },
  mid:  { th:'อักษรกลาง', zh:'中类', members:'ก จ ฎ ฏ ด ต บ ป อ', count:9 },
  low:  { th:'อักษรต่ำ', zh:'低类', members:'ค ฅ ฆ ง ช ซ ฌ ญ ฑ ฒ ณ ท ธ น พ ฟ ภ ม ย ร ล ว ฬ ฮ', count:24 }
};

// ---------- 5 个声调 ----------
DATA.tones = [
  { th:'สามัญ', zh:'中平调', mark:'（无符号）', ipa:'/kʰāː/', val:'33', pitch:'中→中', ex:'คา', exIpa:'/kʰāː/', exZh:'棍子', key:'mid' },
  { th:'เอก',   zh:'低平调', mark:'-่',           ipa:'/kʰàː/', val:'21', pitch:'半低→低', ex:'ข่า', exIpa:'/kʰàː/', exZh:'高良姜', key:'low' },
  { th:'โท',    zh:'降调',   mark:'-้',           ipa:'/kʰâː/', val:'41', pitch:'高→低', ex:'ค่า', exIpa:'/kʰâː/', exZh:'价值', key:'falling' },
  { th:'ตรี',   zh:'高调',   mark:'-๊',           ipa:'/kʰáː/', val:'45', pitch:'半高→高', ex:'ค้า', exIpa:'/kʰáː/', exZh:'经商', key:'high' },
  { th:'จัตวา', zh:'升调',   mark:'-๋',           ipa:'/kʰǎː/', val:'214', pitch:'低→半高', ex:'ขา', exIpa:'/kʰǎː/', exZh:'腿', key:'rising' }
];

// ---------- 声调符号 ----------
DATA.toneMarks = [
  { c:'่', th:'ไม้เอก', code:'U+0E48', zh:'加在中/高类活音节上→低调；低类活音节上→降调' },
  { c:'้', th:'ไม้โท', code:'U+0E49', zh:'加在中类活音节上→降调；低类活音节上→高调' },
  { c:'๊', th:'ไม้ตรี', code:'U+0E4A', zh:'中类音节→高调（少用）' },
  { c:'๋', th:'ไม้จัตวา', code:'U+0E4B', zh:'中类音节→升调（少用）' },
  { c:'็', th:'ไม้ไต่คู้', code:'U+0E47', zh:'缩短元音，常使音节变死音节' }
];

// ---------- 9 行声调规则表 ----------
// tone: mid中 low低 falling降 high高 rising升 ；ipa 按规则推导
DATA.toneRules = [
  { cls:'mid',  clsZh:'中类', type:'活音节',      typeZh:'长元音或鼻音韵尾',
    cells:{ '':{'t':'mid','ex':'กา','ipa':'/kāː/'}, '่':{'t':'low','ex':'ก่า','ipa':'/kàː/'}, '้':{'t':'falling','ex':'ก้า','ipa':'/kâː/'}, '๊':{'t':'high','ex':'ก๊า','ipa':'/káː/'}, '๋':{'t':'rising','ex':'ก๋า','ipa':'/kǎː/'} } },
  { cls:'mid',  clsZh:'中类', type:'死音节·短元音', typeZh:'以ะ/短元音收尾',
    cells:{ '':{'t':'low','ex':'กะ','ipa':'/kà/'}, '้':{'t':'falling','ex':'ก้ะ','ipa':'/kâ/'}, '๊':{'t':'high','ex':'ก๊ะ','ipa':'/ká/'}, '๋':{'t':'rising','ex':'ก๋ะ','ipa':'/kǎ/'} } },
  { cls:'mid',  clsZh:'中类', type:'死音节·长元音', typeZh:'以塞音收尾',
    cells:{ '':{'t':'low','ex':'กาบ','ipa':'/kàːp/'}, '้':{'t':'falling','ex':'ก้าบ','ipa':'/kâːp/'}, '๊':{'t':'high','ex':'ก๊าบ','ipa':'/káːp/'}, '๋':{'t':'rising','ex':'ก๋าบ','ipa':'/kǎːp/'} } },
  { cls:'high', clsZh:'高类', type:'活音节',      typeZh:'长元音或鼻音韵尾',
    cells:{ '':{'t':'rising','ex':'ขา','ipa':'/kʰǎː/'}, '่':{'t':'low','ex':'ข่า','ipa':'/kʰàː/'}, '้':{'t':'falling','ex':'ข้า','ipa':'/kʰâː/'} } },
  { cls:'high', clsZh:'高类', type:'死音节·短元音', typeZh:'以ะ/短元音收尾',
    cells:{ '':{'t':'low','ex':'ขะ','ipa':'/kʰà/'}, '้':{'t':'falling','ex':'ข้ะ','ipa':'/kʰâ/'} } },
  { cls:'high', clsZh:'高类', type:'死音节·长元音', typeZh:'以塞音收尾',
    cells:{ '':{'t':'low','ex':'ขาบ','ipa':'/kʰàːp/'}, '้':{'t':'falling','ex':'ข้าบ','ipa':'/kʰâːp/'} } },
  { cls:'low',  clsZh:'低类', type:'活音节',      typeZh:'长元音或鼻音韵尾',
    cells:{ '':{'t':'mid','ex':'คา','ipa':'/kʰāː/'}, '่':{'t':'falling','ex':'ค่า','ipa':'/kʰâː/'}, '้':{'t':'high','ex':'ค้า','ipa':'/kʰáː/'} } },
  { cls:'low',  clsZh:'低类', type:'死音节·短元音', typeZh:'以ะ/短元音收尾',
    cells:{ '':{'t':'high','ex':'คะ','ipa':'/kʰá/'}, '่':{'t':'falling','ex':'ค่ะ','ipa':'/kʰâ/'}, '๋':{'t':'rising','ex':'ค๋ะ','ipa':'/kʰǎ/'} } },
  { cls:'low',  clsZh:'低类', type:'死音节·长元音', typeZh:'以塞音收尾',
    cells:{ '':{'t':'falling','ex':'คาบ','ipa':'/kʰâːp/'}, '้':{'t':'high','ex':'ค้าบ','ipa':'/kʰáːp/'}, '๋':{'t':'rising','ex':'ค๋าบ','ipa':'/kʰǎːp/'} } }
];

// ---------- 21 个元音符号 ----------
DATA.vowels = [
  { c:'ะ', th:'วิสรรชนีย์', zh:'短元音符号', ex:'กะ', ipa:'/kà/', own:'/a/', say:'อะ', note:'使元音变短，音节变死' },
  { c:'ั', th:'ไม้หันอากาศ', zh:'短元音 อา 的短形式', ex:'วัน', ipa:'/wān/', own:'/a/', say:'กะ', note:'写在辅音上方' },
  { c:'็', th:'ไม้ไต่คู้', zh:'缩短符号', ex:'เก็บ', ipa:'/kèp/', own:'—', note:'缩短并常使音节变死' },
  { c:'า', th:'ลากข้าง', zh:'长元音 /aː/', ex:'กา', ipa:'/kāː/', own:'/aː/', say:'อา', note:'写在辅音右侧' },
  { c:'ิ', th:'พินทุ์อิ', zh:'短元音 /i/', ex:'กิน', ipa:'/kīn/', own:'/i/', say:'อิ', note:'写在辅音上方' },
  { c:'ี', th:'พินทุ์อี', zh:'长元音 /iː/', ex:'ดี', ipa:'/diː/', own:'/iː/', say:'อี', note:'写在辅音上方' },
  { c:'่', th:'ฝนทอง', zh:'声调符号·ไม้เอก', ex:'ข่า', ipa:'/kʰàː/', own:'—', note:'本身不是元音，属声调符号' },
  { c:'ุ', th:'ตีนเหยียด', zh:'短元音 /u/', ex:'ทุก', ipa:'/tʰúk/', own:'/u/', say:'อุ', note:'写在辅音下方' },
  { c:'ู', th:'ตีนคู้', zh:'长元音 /uː/', ex:'ดู', ipa:'/duː/', own:'/uː/', say:'อู', note:'写在辅音下方' },
  { c:'เ', th:'ไม้หน้า', zh:'元音前置符号 1', ex:'เรา', ipa:'/rāw/', own:'/eː/', say:'เท', note:'与 -อ/-เอ 等组合' },
  { c:'ใ', th:'ไม้ม้วน', zh:'元音 /aj/（卷曲形）', ex:'ใบ', ipa:'/bāj/', own:'/aj/', say:'ใจ', note:'与 ไ 同音，用法依词而定' },
  { c:'ไ', th:'ไม้มลาย', zh:'元音 /aj/', ex:'ไก่', ipa:'/kàj/', own:'/aj/', say:'ไป', note:'写在辅音前' },
  { c:'โ', th:'ไม้โอ', zh:'元音前置符号 2', ex:'โซ่', ipa:'/sɔ̂ː/', own:'/oː/', say:'โต', note:'写在辅音前' },
  { c:'อ', th:'ตัวออ', zh:'辅音兼元音 /ɔː/', ex:'อ่าง', ipa:'/ʔàːŋ/', own:'/ɔː/', say:'คอ', note:'单独作元音时读 /ɔː/' },
  { c:'ย', th:'ตัวยอ', zh:'元音组成部分 /aj/、/aːj/', ex:'ชาย', ipa:'/tɕʰāːj/', own:'/j/', say:'กาย', note:'作韵尾时读 /j/' },
  { c:'ว', th:'ตัววอ', zh:'元音组成部分 /w/、/aːw/', ex:'ควาย', ipa:'/kʰwāːj/', own:'/w/', say:'วัว', note:'作韵尾时读 /w/' },
  { c:'ฤ', th:'ตัวรึ', zh:'音节元音 /rɯ/、/ri/', ex:'ฤ', ipa:'/rɯ/', own:'/rɯ/', say:'ฤ', note:'较少单独使用' },
  { c:'ฤๅ', th:'ตัวรือ', zh:'长形式 /rɯː/', ex:'ฤๅษี', ipa:'/rɯː.sǐː/', own:'/rɯː/', say:'ฤๅ', note:'仙人 ฤๅษี' },
  { c:'ฦ', th:'ตัวลึ', zh:'音节元音 /lɯ/', ex:'ฦ', ipa:'/lɯ/', own:'/lɯ/', say:'ฦ', note:'罕用' },
  { c:'ฦๅ', th:'ตัวลือ', zh:'长形式 /lɯː/', ex:'ฦๅ', ipa:'/lɯː/', own:'/lɯː/', say:'ฦๅ', note:'罕用' },
  { c:'ำ', th:'สระนิคหิต', zh:'元音 /am/（带鼻音）', ex:'น้ำ', ipa:'/nám/', own:'/am/', say:'กำ', note:'自带韵尾 m' }
];

// ---------- 泰文数字 ----------
DATA.numerals = [
  { d:'๐', n:0, th:'ศูนย์', ipa:'/sǔn/' },
  { d:'๑', n:1, th:'หนึ่ง', ipa:'/nùŋ/' },
  { d:'๒', n:2, th:'สอง', ipa:'/sɔ̌ːŋ/' },
  { d:'๓', n:3, th:'สาม', ipa:'/sǎːm/' },
  { d:'๔', n:4, th:'สี่', ipa:'/sìː/' },
  { d:'๕', n:5, th:'ห้า', ipa:'/hâː/' },
  { d:'๖', n:6, th:'หก', ipa:'/hòk/' },
  { d:'๗', n:7, th:'เจ็ด', ipa:'/tɕét/' },
  { d:'๘', n:8, th:'แปด', ipa:'/pàːt/' },
  { d:'๙', n:9, th:'เก้า', ipa:'/kâːw/' }
];

// ---------- 词汇 ----------
DATA.vocab = [
  { name:'数字', icon:'🔢', items:[
    { th:'หนึ่ง', ipa:'/nùŋ/', zh:'一' },
    { th:'สอง', ipa:'/sɔ̌ːŋ/', zh:'二' },
    { th:'สาม', ipa:'/sǎːm/', zh:'三' },
    { th:'สี่', ipa:'/sìː/', zh:'四' },
    { th:'ห้า', ipa:'/hâː/', zh:'五' },
    { th:'หก', ipa:'/hòk/', zh:'六' },
    { th:'เจ็ด', ipa:'/tɕét/', zh:'七' },
    { th:'แปด', ipa:'/pàːt/', zh:'八' },
    { th:'เก้า', ipa:'/kâːw/', zh:'九' },
    { th:'สิบ', ipa:'/sìp/', zh:'十' }
  ]},
  { name:'问候', icon:'👋', items:[
    { th:'สวัสดี', ipa:'/sà.wàt.dìː/', zh:'你好' },
    { th:'ขอบคุณ', ipa:'/kʰɔ̀p.kʰun/', zh:'谢谢' },
    { th:'ไม่เป็นไร', ipa:'/mâi.pen.rāi/', zh:'不客气／没关系' },
    { th:'ขอโทษ', ipa:'/kʰɔ̌ː.tʰɔ̂ː/', zh:'对不起' },
    { th:'ลาก่อน', ipa:'/laː.kɔ̀ːn/', zh:'再见' },
    { th:'ยินดี', ipa:'/jīn.diː/', zh:'高兴／荣幸' }
  ]},
  { name:'代词', icon:'🙋', items:[
    { th:'ฉัน', ipa:'/tɕǎn/', zh:'我' },
    { th:'ผม', ipa:'/pʰǒm/', zh:'我（男性）' },
    { th:'คุณ', ipa:'/kʰun/', zh:'你' },
    { th:'เขา', ipa:'/kʰǎw/', zh:'他／她' },
    { th:'เรา', ipa:'/rāw/', zh:'我们' }
  ]},
  { name:'动物', icon:'🐾', items:[
    { th:'หมา', ipa:'/mǎː/', zh:'狗' },
    { th:'แมว', ipa:'/mɛːw/', zh:'猫' },
    { th:'ปลา', ipa:'/plaː/', zh:'鱼' },
    { th:'ลิง', ipa:'/liŋ/', zh:'猴子' },
    { th:'ช้าง', ipa:'/tɕʰáːŋ/', zh:'大象' },
    { th:'งู', ipa:'/ŋuuː/', zh:'蛇' },
    { th:'หมู', ipa:'/mǔː/', zh:'猪' },
    { th:'ไก่', ipa:'/kàj/', zh:'鸡' },
    { th:'นก', ipa:'/nók/', zh:'鸟' },
    { th:'เต่า', ipa:'/tàːw/', zh:'乌龟' }
  ]},
  { name:'食物', icon:'🍚', items:[
    { th:'ข้าว', ipa:'/kʰâːw/', zh:'米饭' },
    { th:'น้ำ', ipa:'/nám/', zh:'水' },
    { th:'ไข่', ipa:'/kʰàj/', zh:'蛋' },
    { th:'ผัก', ipa:'/pʰàk/', zh:'蔬菜' },
    { th:'ชา', ipa:'/tɕʰāː/', zh:'茶' }
  ]},
  { name:'时间', icon:'⏰', items:[
    { th:'วัน', ipa:'/wān/', zh:'天／日子' },
    { th:'วันนี้', ipa:'/wān.nîː/', zh:'今天' },
    { th:'พรุ่งนี้', ipa:'/pʰrùŋ.nîː/', zh:'明天' },
    { th:'เมื่อวาน', ipa:'/mɯ̂a.wān/', zh:'昨天' }
  ]},
  { name:'地点', icon:'📍', items:[
    { th:'บ้าน', ipa:'/bâːn/', zh:'家' },
    { th:'ที่นี่', ipa:'/tʰîː.nîː/', zh:'这里' },
    { th:'วัด', ipa:'/wát/', zh:'寺庙' }
  ]},
  { name:'形容词', icon:'⭐', items:[
    { th:'ดี', ipa:'/diː/', zh:'好' },
    { th:'ใหญ่', ipa:'/hàj/', zh:'大' },
    { th:'ใหม่', ipa:'/mài/', zh:'新' },
    { th:'เก่า', ipa:'/kàːw/', zh:'旧' },
    { th:'แพง', ipa:'/pʰɛːŋ/', zh:'贵' },
    { th:'สวย', ipa:'/sǔaj/', zh:'漂亮' }
  ]},
  { name:'动词', icon:'动作', items:[
    { th:'ไป', ipa:'/pāj/', zh:'去' },
    { th:'กิน', ipa:'/kīn/', zh:'吃' },
    { th:'มา', ipa:'/māː/', zh:'来' },
    { th:'ดู', ipa:'/duː/', zh:'看' },
    { th:'ชอบ', ipa:'/tɕʰɔ̀p/', zh:'喜欢' },
    { th:'ทำ', ipa:'/tʰām/', zh:'做' },
    { th:'รู้', ipa:'/rúː/', zh:'知道' },
    { th:'นอน', ipa:'/nɔːn/', zh:'睡觉' },
    { th:'สอน', ipa:'/sɔ̌ːn/', zh:'教' },
    { th:'ใส่', ipa:'/sàj/', zh:'穿／戴' }
  ]}
];

// ---------- 常用句子 ----------
DATA.sentences = [
  { th:'สวัสดีครับ', ipa:'/sà.wàt.dìː kʰráp/', zh:'你好（对男性）' },
  { th:'สวัสดีค่ะ', ipa:'/sà.wàt.dìː kʰâ/', zh:'你好（对女性）' },
  { th:'ขอบคุณครับ', ipa:'/kʰɔ̀p.kʰun.kʰráp/', zh:'谢谢' },
  { th:'ขอบคุณมาก', ipa:'/kʰɔ̀p.kʰun.mâːk/', zh:'非常感谢' },
  { th:'ไม่เป็นไร', ipa:'/mâi.pen.rāi/', zh:'不客气／没关系' },
  { th:'ขอโทษ', ipa:'/kʰɔ̌ː.tʰɔ̂ː/', zh:'对不起' },
  { th:'ฉันเป็นคนไทย', ipa:'/tɕǎn.pen.tʰāj.kʰon/', zh:'我是泰国人' },
  { th:'เขาเป็นคนไทย', ipa:'/kʰǎw.pen.tʰāj.kʰon/', zh:'他是泰国人' },
  { th:'ดีมาก', ipa:'/diː.mâːk/', zh:'很好' },
  { th:'ฉันไม่เข้าใจ', ipa:'/tɕǎn.mâi.kʰâːw.tɕāj/', zh:'我不明白' },
  { th:'ข้าวอร่อยมาก', ipa:'/kʰâːw.à.rɔ̀j.mâːk/', zh:'饭很好吃' },
  { th:'ลาก่อนครับ', ipa:'/laː.kɔ̀ːn.kʰráp/', zh:'再见（对男性）' },
  { th:'วันนี้ดีมาก', ipa:'/wān.nîː.diː.mâːk/', zh:'今天很好' },
  { th:'เขาชื่ออะไร', ipa:'/kʰǎw.tɕʰɯ̂a.à.rāi/', zh:'他叫什么名字' },
  { th:'ที่นี่อร่อยมาก', ipa:'/tʰîː.à.rɔ̀j.mâːk/', zh:'这里很好吃' }
];
