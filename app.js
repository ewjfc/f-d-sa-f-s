const STORAGE_KEY = "life30000-webapp-v2";

const meritNames = ["德行值", "智慧值", "定力值", "行动力", "感恩值", "善行值", "家风值", "审美值", "松弛值"];
const tabs = [["today", "今日"], ["practice", "一日一修"], ["wish", "愿望池"], ["gratitude", "感恩"], ["mine", "我的"]];
const themes = ["宋纸", "月影", "茶席", "山水", "花笺", "朱印", "雪夜", "青绿"];
const wishCategories = ["事业", "家庭", "财富", "健康", "学业", "感情", "修心", "自我成长", "亲子关系", "善行公益", "变美", "生活秩序", "重新开始"];
const statuses = ["进行中", "已实现", "暂缓", "已放下"];
const profileOptions = {
  gender: ["女", "男", "不透露"],
  status: ["迷茫", "忙碌", "焦虑", "低谷", "上升期", "转折期", "平稳期", "想重新开始"],
  focus: ["事业", "家庭", "财富", "健康", "学业", "感情", "修心", "自我成长", "亲子关系", "人生秩序"],
  feeling: ["松弛", "清醒", "被鼓励", "有方向", "有力量", "被安顿", "重新开始"]
};

const quotes = [
  "心定，则万事有序。", "不必急着成为谁，先把今天过明白。", "今日不虚度，便是好光阴。", "少争一句，多行一步。",
  "人生不是赶路，而是修路。", "你认真过的一天，不会白过。", "慢一点，清楚一点，稳一点。", "手中这一日，便是最好的道场。",
  "不向外求太多，先向内修一分。", "心中有秩序，脚下有方向。", "所谓修行，不过是把日子过得更清醒。", "清醒地活，比热闹地耗更重要。",
  "你仍拥有许多个清晨。", "不必等风来，先把心安顿好。", "今天慢一点，也没关系。", "愿你把日子过得清醒而温柔。"
];

const cardQuotes = [
  "不是倒计时，是提醒自己好好活。", "今天，是我余生里最年轻的一天。", "人生不过三万天，我想认真过好这一日。",
  "不焦虑了，我决定慢慢修好自己。", "我仍拥有这么多个清晨。", "愿望不是空想，是日日靠近。", "今日三喜，记录普通日子的光。",
  "把今天过稳，就是一种修行。", "不必一步登天，只要日日向前。", "回到自己身上，此刻就是新的开始。"
];

const taskPool = [
  ["修身", "今天早睡一次", ["定力值", "松弛值"]], ["修身", "散步二十分钟", ["定力值", "松弛值"]], ["修身", "认真喝一杯水", ["定力值", "松弛值"]],
  ["修身", "睡前不刷手机十分钟", ["定力值", "松弛值"]], ["修心", "遇事先慢三秒", ["定力值", "智慧值"]], ["修心", "不急着证明自己", ["定力值", "智慧值"]],
  ["修心", "允许今天慢一点", ["定力值", "智慧值"]], ["修言", "今天不说伤人的话", ["德行值", "家风值"]], ["修言", "多说一句谢谢", ["德行值", "家风值"]],
  ["修言", "不在情绪里回复消息", ["德行值", "家风值"]], ["修事", "完成一件拖延的小事", ["行动力", "智慧值"]], ["修事", "整理一次桌面", ["行动力", "智慧值"]],
  ["修事", "写下明天最重要的一件事", ["行动力", "智慧值"]], ["修善", "帮一个人", ["善行值", "德行值"]], ["修善", "给世界留一点温柔", ["善行值", "德行值"]],
  ["修美", "给自己泡一杯茶", ["审美值", "松弛值"]], ["修美", "拍下一处今天的美", ["审美值", "松弛值"]], ["修美", "给生活留一点仪式感", ["审美值", "松弛值"]],
  ["修家", "给家人发一句问候", ["家风值", "感恩值"]], ["修家", "主动做一件家务", ["家风值", "感恩值"]], ["修家", "今天让家里更暖一点", ["家风值", "感恩值"]]
];

const levels = [
  [0, 99, "初入山门", "愿从今日起，日日有课", "启程童子", "素纸细线"],
  [100, 299, "闻道学人", "心有方向，脚下有路", "执卷学人", "竹影边框"],
  [300, 599, "静心居士", "静处见自己", "静坐居士", "月影边框"],
  [600, 999, "明德雅士", "明德修身，温润成器", "明德雅士", "淡金边框"],
  [1000, 1499, "入境知音", "心入其境，日有回响", "听松知音", "山水边框"],
  [1500, 2199, "妙善上宾", "善念渐深，福田渐开", "妙善上宾", "朱印边框"],
  [2200, 2999, "心灯行者", "持一盏灯，走自己的路", "心灯行者", "灯影边框"],
  [3000, 3999, "福田长者", "厚德载物，日用有光", "福田长者", "福田边框"],
  [4000, 5999, "知命君子", "知所来，明所往", "知命君子", "青绿边框"],
  [6000, Infinity, "自在之人", "心有山河，身有清风", "自在之人", "云水边框"]
];

const badges = [
  ["初修者", "完成第一次任务"], ["七日不辍", "连续仪式 7 天"], ["二十一日成习", "连续仪式 21 天"], ["感恩之心", "完成 7 天感恩日记"],
  ["善念初生", "完成 10 次修善任务"], ["家风有光", "完成 10 次修言/修家任务"], ["行动之人", "完成 30 次修事任务"], ["审美觉醒", "完成 10 次修美任务"],
  ["福田渐开", "累计修为达到 1000"], ["日日精进", "累计修行 100 天"]
];

const hexagrams = [
  ["乾为天","☰☰","乾：元，亨，利，贞。","天行健，君子以自强不息。","主动承担，建立标准，少犹豫。"],
  ["坤为地","☷☷","坤：元，亨，利牝马之贞。安贞吉。","地势坤，君子以厚德载物。","宜柔顺承载，先稳住根基。"],
  ["水雷屯","☵☳","屯：元亨利贞。勿用，有攸往，利建侯。","云雷屯，君子以经纶。","万事开头难，先搭结构。"],
  ["山水蒙","☶☵","蒙：亨。匪我求童蒙，童蒙求我。利贞。","山下出泉，蒙；君子以果行育德。","今日适合学习与请教。"],
  ["水天需","☵☰","需：有孚，光亨，贞吉，利涉大川。","云上于天，需；君子以饮食宴乐。","时机未到，先养心养力。"],
  ["天水讼","☰☵","讼：有孚，窒惕，中吉，终凶。","天与水违行，讼；君子以作事谋始。","争执消耗能量，先回到事实。"],
  ["地水师","☷☵","师：贞，丈人吉，无咎。","地中有水，师；君子以容民畜众。","要组织力量，不要单打独斗。"],
  ["水地比","☵☷","比：吉。原筮，元永贞，无咎。","地上有水，比；先王以建万国，亲诸侯。","靠近同频的人，建立支持系统。"],
  ["风天小畜","☴☰","小畜：亨。密云不雨，自我西郊。","风行天上，小畜；君子以懿文德。","适合精修细节，积少成多。"],
  ["天泽履","☰☱","履：履虎尾，不咥人，亨。","上天下泽，履；君子以辨上下，定民志。","谨慎前行，懂礼数，守分寸。"],
  ["地天泰","☷☰","泰：小往大来，吉，亨。","天地交，泰；后以财成天地之道。","上下相通，事情渐入顺境。"],
  ["天地否","☰☷","否：否之匪人，不利君子贞，大往小来。","天地不交，否；君子以俭德辟难。","闭塞之时，先守内功。"],
  ["天火同人","☰☲","同人：同人于野，亨。利涉大川。","天与火，同人；君子以类族辨物。","同道相聚，适合公开表达。"],
  ["火天大有","☲☰","大有：元亨。","火在天上，大有；君子以遏恶扬善。","丰盛可见，越有越要谦。"],
  ["地山谦","☷☶","谦：亨，君子有终。","地中有山，谦；君子以裒多益寡。","谦和能带来长久好运。"],
  ["雷地豫","☳☷","豫：利建侯行师。","雷出地奋，豫；先王以作乐崇德。","心气被唤起，适合鼓舞行动。"],
  ["泽雷随","☱☳","随：元亨利贞，无咎。","泽中有雷，随；君子以向晦入宴息。","顺势而行，别执着旧方案。"],
  ["山风蛊","☶☴","蛊：元亨，利涉大川。","山下有风，蛊；君子以振民育德。","旧问题浮现，正适合清理。"],
  ["地泽临","☷☱","临：元亨利贞。至于八月有凶。","泽上有地，临；君子以教思无穷。","机会靠近，保持敬畏准备。"],
  ["风地观","☴☷","观：盥而不荐，有孚颙若。","风行地上，观；先王以省方观民设教。","先观察，再判断。"],
  ["火雷噬嗑","☲☳","噬嗑：亨。利用狱。","雷电噬嗑；先王以明罚敕法。","有阻隔就要咬开，规则要明。"],
  ["山火贲","☶☲","贲：亨。小利有攸往。","山下有火，贲；君子以明庶政。","美能助运，但不可只重外表。"],
  ["山地剥","☶☷","剥：不利有攸往。","山附于地，剥；上以厚下安宅。","旧结构在脱落，暂不冒进。"],
  ["地雷复","☷☳","复：亨。出入无疾，朋来无咎。","雷在地中，复；先王以至日闭关。","转机初现，适合重新开始。"],
  ["天雷无妄","☰☳","无妄：元亨利贞。其匪正有眚。","天下雷行，物与无妄。","真诚自然，别妄动妄求。"],
  ["山天大畜","☶☰","大畜：利贞。不家食吉，利涉大川。","天在山中，大畜；君子以多识前言往行。","大蓄能量，适合学习储备。"],
  ["山雷颐","☶☳","颐：贞吉。观颐，自求口实。","山下有雷，颐；君子以慎言语，节饮食。","养身养言，吃什么说什么都重要。"],
  ["泽风大过","☱☴","大过：栋桡，利有攸往，亨。","泽灭木，大过；君子以独立不惧。","压力偏大，但可借此突破。"],
  ["坎为水","☵☵","坎：习坎，有孚，维心亨。","水洊至，习坎；君子以常德行。","处在险中，靠习惯和信念穿过。"],
  ["离为火","☲☲","离：利贞，亨。畜牝牛，吉。","明两作，离；大人以继明照于四方。","光明在前，适合表达传播。"],
  ["泽山咸","☱☶","咸：亨，利贞，取女吉。","山上有泽，咸；君子以虚受人。","感应增强，适合真诚互动。"],
  ["雷风恒","☳☴","恒：亨，无咎，利贞。","雷风，恒；君子以立不易方。","贵在长期坚持。"],
  ["天山遁","☰☶","遁：亨，小利贞。","天下有山，遁；君子以远小人。","退一步不是输，是保存清明。"],
  ["雷天大壮","☳☰","大壮：利贞。","雷在天上，大壮；君子以非礼弗履。","能量强，但要用在正处。"],
  ["火地晋","☲☷","晋：康侯用锡马蕃庶。","明出地上，晋；君子以自昭明德。","上升之象，适合展示晋级。"],
  ["地火明夷","☷☲","明夷：利艰贞。","明入地中，明夷；君子以用晦而明。","光暂时被遮，宜低调守心。"],
  ["风火家人","☴☲","家人：利女贞。","风自火出，家人；君子以言有物而行有恒。","家中有序，心中才稳。"],
  ["火泽睽","☲☱","睽：小事吉。","上火下泽，睽；君子以同而异。","观点不同，不必强求一致。"],
  ["水山蹇","☵☶","蹇：利西南，不利东北；利见大人。","山上有水，蹇；君子以反身修德。","行路艰难，先反省路径。"],
  ["雷水解","☳☵","解：利西南。无所往，其来复吉。","雷雨作，解；君子以赦过宥罪。","压力松动，适合化解矛盾。"],
  ["山泽损","☶☱","损：有孚，元吉，无咎。","山下有泽，损；君子以惩忿窒欲。","减法带来清明。"],
  ["风雷益","☴☳","益：利有攸往，利涉大川。","风雷，益；君子以见善则迁。","增益之象，适合学习助人。"],
  ["泽天夬","☱☰","夬：扬于王庭，孚号有厉。","泽上于天，夬；君子以施禄及下。","该决断了，但要光明正大。"],
  ["天风姤","☰☴","姤：女壮，勿用取女。","天下有风，姤；后以施命诰四方。","突遇机会或诱惑，先辨别。"],
  ["泽地萃","☱☷","萃：亨。利见大人，利贞。","泽上于地，萃；君子以除戎器。","人气聚集，适合做聚合仪式。"],
  ["地风升","☷☴","升：元亨，用见大人，勿恤。","地中生木，升；君子以顺德。","渐进上升，积小成高。"],
  ["泽水困","☱☵","困：亨，贞，大人吉，无咎。","泽无水，困；君子以致命遂志。","困境中少说多做。"],
  ["水风井","☵☴","井：改邑不改井，无丧无得。","木上有水，井；君子以劳民劝相。","回到源头，修复基础系统。"],
  ["泽火革","☱☲","革：己日乃孚，元亨利贞。","泽中有火，革；君子以治历明时。","变革到来，先取信再改变。"],
  ["火风鼎","☲☴","鼎：元吉，亨。","木上有火，鼎；君子以正位凝命。","成器之象，适合升级品质定位。"],
  ["震为雷","☳☳","震：亨。震来虩虩，笑言哑哑。","洊雷，震；君子以恐惧修省。","突发提醒你醒来，不必慌。"],
  ["艮为山","☶☶","艮：艮其背，不获其身。","兼山，艮；君子以思不出其位。","止住杂念，守住位置。"],
  ["风山渐","☴☶","渐：女归吉，利贞。","山上有木，渐；君子以居贤德善俗。","循序渐进，慢就是稳。"],
  ["雷泽归妹","☳☱","归妹：征凶，无攸利。","泽上有雷，归妹；君子以永终知敝。","位置未正，先别急着定局。"],
  ["雷火丰","☳☲","丰：亨，王假之，勿忧。","雷电皆至，丰；君子以折狱致刑。","丰盛热烈，但盛极需明断。"],
  ["火山旅","☲☶","旅：小亨，旅贞吉。","山上有火，旅；君子以明慎用刑。","人在途中，宜守礼轻装。"],
  ["巽为风","☴☴","巽：小亨，利有攸往。","随风，巽；君子以申命行事。","柔入人心，适合细致沟通。"],
  ["兑为泽","☱☱","兑：亨，利贞。","丽泽，兑；君子以朋友讲习。","喜悦交流学习有利。"],
  ["风水涣","☴☵","涣：亨。利涉大川，利贞。","风行水上，涣；先王以享于帝立庙。","涣散可被重新凝聚。"],
  ["水泽节","☵☱","节：亨。苦节不可贞。","泽上有水，节；君子以制数度。","节制有益，但不要苦撑。"],
  ["风泽中孚","☴☱","中孚：豚鱼吉，利涉大川。","泽上有风，中孚；君子以议狱缓死。","真诚可信，能穿越难处。"],
  ["雷山小过","☳☶","小过：亨，利贞。可小事，不可大事。","山上有雷，小过；君子以行过乎恭。","小事可成，大事慎动。"],
  ["水火既济","☵☲","既济：亨，小利贞，初吉终乱。","水在火上，既济；君子以思患而豫防之。","事情初成，越要防松懈。"],
  ["火水未济","☲☵","未济：亨。小狐汔济，濡其尾，无攸利。","火在水上，未济；君子以慎辨物居方。","尚未完成，差最后一段更要稳。"]
].map((h, i) => ({ id: i + 1, name: h[0], symbol: h[1], guaCi: h[2], imageText: h[3], general: h[4] }));

const defaultData = {
  onboarded: false,
  tab: "today",
  page: "home",
  selectedWishId: null,
  calendarMonth: todayKey().slice(0, 7),
  selectedCalendarDate: todayKey(),
  selectedCard: "today",
  selectedTheme: "宋纸",
  profile: { nickname: "修行人", gender: "不透露", birthDate: "1992-01-01", targetAge: 83, status: "想重新开始", focus: "人生秩序", feeling: "清醒" },
  tasks: {},
  taskRefreshCounts: {},
  wishes: [],
  gratitude: {},
  merit: Object.fromEntries(meritNames.map((name) => [name, 0])),
  hexagramDraws: {},
  almanacViewed: {},
  upgradeRecords: [],
  cardGeneratedDays: []
};

let state = loadState();
let rewardMessage = "";

function loadState() {
  const migrated = JSON.parse(localStorage.getItem("life30000-webapp-v1") || "null");
  const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  const data = raw || migrated || {};
  return merge(structuredClone(defaultData), data);
}

function merge(base, patch) {
  for (const [key, value] of Object.entries(patch || {})) {
    if (value && typeof value === "object" && !Array.isArray(value) && base[key] && typeof base[key] === "object" && !Array.isArray(base[key])) {
      base[key] = merge(base[key], value);
    } else {
      base[key] = value;
    }
  }
  return base;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function cnDate(date = new Date()) {
  return new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "long", day: "numeric", weekday: "long" }).format(date);
}

function seededIndex(seed, max) {
  let hash = 0;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return Math.abs(hash) % max;
}

function ensureDaily() {
  ensureTasks();
  saveState();
}

function ensureTasks() {
  const key = todayKey();
  if (state.tasks[key]?.length === 3) return;
  const kept = (state.tasks[key] || []).filter((task) => task.done).slice(0, 3);
  const used = new Set(kept.map((task) => task.title));
  const start = seededIndex(`${key}-${state.profile.focus}-${state.profile.feeling}`, taskPool.length);
  const add = [];
  for (let i = 0; add.length < 3 - kept.length && i < taskPool.length * 2; i++) {
    const item = taskPool[(start + i * 3) % taskPool.length];
    if (used.has(item[1])) continue;
    add.push({ id: crypto.randomUUID(), category: item[0], title: item[1], merits: item[2], date: key, done: false, createdAt: Date.now() });
    used.add(item[1]);
  }
  state.tasks[key] = [...kept, ...add];
}

function lifeStats() {
  const birth = new Date(`${state.profile.birthDate}T00:00:00`);
  const now = new Date();
  const dayMs = 86400000;
  const lived = Math.max(0, Math.floor((startOfDay(now) - startOfDay(birth)) / dayMs));
  const total = Math.floor(Number(state.profile.targetAge || 83) * 365.2425);
  const remaining = Math.max(0, total - lived);
  const yearStart = new Date(now.getFullYear(), 0, 1);
  const yearEnd = new Date(now.getFullYear() + 1, 0, 1);
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const birthday = nextBirthday(birth, now);
  return {
    lived, remaining, total,
    lifeProgress: lived / total,
    yearProgress: (now - yearStart) / (yearEnd - yearStart),
    monthProgress: (now - monthStart) / (monthEnd - monthStart),
    birthdayDays: Math.max(0, Math.ceil((startOfDay(birthday) - startOfDay(now)) / dayMs)),
    age: ageFromBirth(birth),
    stage: lifeStage(ageFromBirth(birth))
  };
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function nextBirthday(birth, now) {
  let next = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
  if (startOfDay(next) < startOfDay(now)) next = new Date(now.getFullYear() + 1, birth.getMonth(), birth.getDate());
  return next;
}

function ageFromBirth(birth) {
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const birthday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
  if (birthday > now) age -= 1;
  return Math.max(0, age);
}

function lifeStage(age) {
  if (age <= 18) return ["生长之年", "先养根气，先认识世界，也慢慢认识自己。"];
  if (age <= 30) return ["立身之年", "不必急于证明所有事，但要逐渐建立自己的秩序。"];
  if (age <= 40) return ["成事之年", "建立根基、方向与长期能力，是这一阶段的功课。"];
  if (age <= 50) return ["沉淀之年", "筛去虚耗，把能量交给真正重要的人和事。"];
  if (age <= 60) return ["通达之年", "看清取舍，心中有尺度，日子便有光。"];
  if (age <= 70) return ["归心之年", "回到生活本身，把安稳过成福气。"];
  return ["自在之年", "不争不赶，清楚地过好手中这一日。"];
}

function lifeSeason() {
  const age = lifeStats().age;
  if (age <= 24) return ["春生", "春生之时，不急定型，先养根气。", "生发、学习、试错", Math.min(1, age / 24)];
  if (age <= 40) return ["夏长", "夏长之时，适合立身成事，也要记得养心。", "行动、建立、发光", (age - 25) / 16];
  if (age <= 60) return ["秋收", "秋收之时，沉淀所得，筛去虚耗。", "沉淀、取舍、长期", (age - 41) / 20];
  return ["冬藏", "冬藏之时，把心安住，把福气留给日常。", "通达、安住、自在", Math.min(1, (age - 61) / 30)];
}

function pct(value) {
  return `${Math.max(0, Math.min(100, value * 100)).toFixed(1)}%`;
}

function meritTotal() {
  return Object.values(state.merit).reduce((sum, value) => sum + Number(value || 0), 0);
}

function levelFor(total = meritTotal()) {
  return levels.find((level) => total >= level[0] && total <= level[1]) || levels[0];
}

function meritPortrait() {
  const entries = Object.entries(state.merit).sort((a, b) => b[1] - a[1]);
  const strongest = entries[0]?.[0] || "行动力";
  const second = entries[1]?.[0] || "感恩值";
  const weakest = entries.at(-1)?.[0] || "松弛值";
  return {
    text: `你是${shortMerit(strongest)}强、${shortMerit(second)}渐成、${shortMerit(weakest)}待修的人。`,
    advice: `今日建议：补一分${shortMerit(weakest)}，选一件能立刻落地的小事，把心安住。`
  };
}

function shortMerit(name) {
  return name.replace("值", "");
}

function persona() {
  const total = meritTotal();
  const status = state.profile.status;
  if (status.includes("重新")) return ["重新开始的人", "你不是没有方向，只是正在把人生重新排好顺序。慢一点没关系，稳住自己更重要。", ["稳", "清醒", "行动"], "少争一句，多做一步。"];
  if (state.profile.focus.includes("事业")) return ["事业筑基者", "你正在给长期目标打地基，真正的成事来自稳定重复。", ["根基", "长期", "行动"], "完成一件拖延的小事。"];
  if (total >= 1000) return ["心灯行者", "你已经开始把日子过成自己的道场，心中有灯，脚下有路。", ["定力", "温柔", "向内"], "给自己十分钟安静。"];
  return ["清醒赶路人", "你在向前，也在向内整理。今天不必完美，先把一件事做好。", ["稳", "清醒", "行动"], "少争一句，多行一步。"];
}

function todayHexagram() {
  const id = drawID(todayKey());
  return id ? (hexagrams.find((h) => h.id === id) || null) : null;
}

function drawTodayHexagram() {
  const key = todayKey();
  if (drawID(key)) return todayHexagram();
  const recent = new Set(Object.keys(state.hexagramDraws).slice(-21).map(drawID).filter(Boolean));
  const pool = hexagrams.filter((h) => !recent.has(h.id));
  const candidates = pool.length ? pool : hexagrams;
  const index = seededIndex(`${key}-${Date.now()}-${Math.random()}`, candidates.length);
  state.hexagramDraws[key] = { id: candidates[index].id, drawnAt: Date.now(), manual: true, method: "三枚铜钱，六爻成卦" };
  addMerit(["智慧值", "定力值"], 10, "抽取今日一签");
  saveState();
  return todayHexagram();
}

function drawID(day) {
  const record = state.hexagramDraws[day];
  return record && typeof record === "object" && record.manual ? record.id : null;
}

function lunarInfo(date = new Date()) {
  const info = almanacInfo(date);
  return { lunar: info.lunarText, festival: info.holidayName || "平日有光", solarTerm: info.solarTerm || "节气之间" };
}

function almanacInfo(dateLike) {
  const date = dateLike instanceof Date ? dateLike : dateFromKey(dateLike);
  const key = todayKey(date);
  const publicHoliday = publicHolidays2026[key];
  const solarTerm = solarTerms2026[key];
  const fixedFestival = fixedSolarFestivals[key.slice(5)];
  const lunarText = lunarTextFor(date);
  const traditional = traditionalHolidayByLunarText(lunarText);
  const adjusted = adjustedWorkdays2026.has(key);
  const holidayName = adjusted ? (publicHoliday || "调休上班") : (publicHoliday || solarTerm || traditional || fixedFestival || "");
  const holidayKind = publicHoliday ? "法定假期" : adjusted ? "调休上班" : solarTerm ? "节气" : traditional ? "传统节日" : fixedFestival ? "节日" : "";
  return {
    date,
    key,
    day: date.getDate(),
    lunarText,
    ganzhiYear: ganzhiYear(date),
    zodiac: zodiac(date),
    solarTerm,
    holidayName,
    holidayKind,
    isWorkdayAdjustment: adjusted,
    yi: picked(yiPool, `${key}-yi`, 5),
    ji: picked(jiPool, `${key}-ji`, 5),
    dailyAdvice: picked(advicePool, `${key}-advice`, 1)[0],
    lifeRhythm: picked(rhythmPool, `${key}-rhythm`, 3)
  };
}

function dateFromKey(key) {
  const [year, month = 1, day = 1] = String(key).split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(date, value) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + value);
  return copy;
}

function addMonths(date, value) {
  return new Date(date.getFullYear(), date.getMonth() + value, 1);
}

function monthTitle(date) {
  return `${date.getFullYear()}年${date.getMonth() + 1}月`;
}

function sameMonth(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

function monthGrid(date) {
  const first = new Date(date.getFullYear(), date.getMonth(), 1);
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  const start = addDays(first, -first.getDay());
  const end = addDays(last, 6 - last.getDay());
  const days = [];
  let current = start;
  while (current <= end) {
    days.push(new Date(current));
    current = addDays(current, 1);
  }
  return days;
}

function lunarParts(date) {
  try {
    const parts = new Intl.DateTimeFormat("zh-u-ca-chinese", { month: "numeric", day: "numeric" }).formatToParts(date);
    const month = Number(parts.find((part) => part.type === "month")?.value || 1);
    const day = Number(parts.find((part) => part.type === "day")?.value || 1);
    return { month, day };
  } catch {
    return { month: date.getMonth() + 1, day: date.getDate() };
  }
}

function lunarTextFor(date) {
  const parts = lunarParts(date);
  const month = lunarMonths[(parts.month - 1 + 12) % 12] || `${parts.month}月`;
  const day = lunarDays[(parts.day - 1 + 30) % 30] || `${parts.day}`;
  return `${month}${day}`;
}

function traditionalHolidayByLunarText(text) {
  const found = Object.entries(traditionalLunarHolidays).find(([, value]) => text === value.text);
  return found?.[1]?.name || "";
}

function ganzhiYear(date) {
  const year = date.getFullYear();
  return `${heavenlyStems[positiveModulo(year - 4, 10)]}${earthlyBranches[positiveModulo(year - 4, 12)]}年`;
}

function zodiac(date) {
  return zodiacs[positiveModulo(date.getFullYear() - 4, 12)];
}

function positiveModulo(value, divisor) {
  const result = value % divisor;
  return result >= 0 ? result : result + divisor;
}

function picked(items, key, count) {
  const start = seededIndex(key, items.length);
  return Array.from({ length: Math.min(count, items.length) }, (_, index) => items[(start + index * 7) % items.length]);
}

function holidayRange(startKey, endKey, name) {
  const values = {};
  let current = dateFromKey(startKey);
  const end = dateFromKey(endKey);
  while (current <= end) {
    values[todayKey(current)] = name;
    current = addDays(current, 1);
  }
  return values;
}

const lunarMonths = ["正月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "冬月", "腊月"];
const lunarDays = ["初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十", "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"];
const heavenlyStems = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const earthlyBranches = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const zodiacs = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];

const publicHolidays2026 = {
  ...holidayRange("2026-01-01", "2026-01-03", "元旦"),
  ...holidayRange("2026-02-15", "2026-02-23", "春节"),
  ...holidayRange("2026-04-04", "2026-04-06", "清明节"),
  ...holidayRange("2026-05-01", "2026-05-05", "劳动节"),
  ...holidayRange("2026-06-19", "2026-06-21", "端午节"),
  ...holidayRange("2026-09-25", "2026-09-27", "中秋节"),
  ...holidayRange("2026-10-01", "2026-10-07", "国庆节")
};

const adjustedWorkdays2026 = new Set(["2026-01-04", "2026-02-14", "2026-02-28", "2026-05-09", "2026-09-20", "2026-10-10"]);
const solarTerms2026 = {
  "2026-01-05": "小寒", "2026-01-20": "大寒", "2026-02-04": "立春", "2026-02-19": "雨水",
  "2026-03-05": "惊蛰", "2026-03-20": "春分", "2026-04-05": "清明", "2026-04-20": "谷雨",
  "2026-05-05": "立夏", "2026-05-21": "小满", "2026-06-05": "芒种", "2026-06-21": "夏至",
  "2026-07-07": "小暑", "2026-07-23": "大暑", "2026-08-07": "立秋", "2026-08-23": "处暑",
  "2026-09-07": "白露", "2026-09-23": "秋分", "2026-10-08": "寒露", "2026-10-23": "霜降",
  "2026-11-07": "立冬", "2026-11-22": "小雪", "2026-12-07": "大雪", "2026-12-22": "冬至"
};
const fixedSolarFestivals = { "03-08": "妇女节", "05-04": "青年节", "06-01": "儿童节" };
const traditionalLunarHolidays = {
  "1-1": { text: "正月初一", name: "春节" },
  "1-15": { text: "正月十五", name: "元宵节" },
  "2-2": { text: "二月初二", name: "龙抬头" },
  "5-5": { text: "五月初五", name: "端午节" },
  "7-7": { text: "七月初七", name: "七夕" },
  "7-15": { text: "七月十五", name: "中元节" },
  "8-15": { text: "八月十五", name: "中秋节" },
  "9-9": { text: "九月初九", name: "重阳节" },
  "12-8": { text: "腊月初八", name: "腊八节" },
  "12-23": { text: "腊月廿三", name: "小年" }
};
const yiPool = ["早起", "整理", "读书", "静坐", "会友", "出行", "立愿", "感恩", "复盘", "洽谈", "纳新", "修心", "运动", "饮茶", "写作", "清扫", "断舍离", "存钱", "学习", "陪伴家人", "养花", "晒被", "规划", "行善", "早睡", "焚香", "沐浴", "归档", "请教", "定目标", "做预算", "修言", "换床品", "整理衣柜", "写手账", "看展", "做饭", "慢走", "清账", "回信"];
const jiPool = ["急躁", "争执", "熬夜", "拖延", "冲动消费", "多言", "内耗", "空想", "暴食", "久坐", "翻旧账", "情绪回复", "攀比", "怨怼", "过度承诺", "贪快", "苛责自己", "杂乱无章", "半途而废", "心浮气躁", "临时起意", "沉迷手机", "夜谈是非", "带怒决策", "大额下单", "临阵改约", "过度解释", "勉强社交", "饮食无节", "久坐不动", "迟迟不睡", "反复纠结", "冷落家人", "承诺太满"];
const advicePool = ["今日宜把一件小事做完，心就会安下一分。", "先安顿自己，再处理世界给你的题目。", "今日不求快，求清楚；不求多，求有始有终。", "把日子过稳，就是一种很深的修行。", "少向外追问答案，多向内整理秩序。", "给生活留一点留白，心才有地方回声。", "今日适合慢慢靠近目标，不必用力证明自己。", "愿你心有定力，事有章法，言语温和。", "今日宜收心，不必把所有事都摊开解决。", "把节奏放回自己手里，少一点被外界牵着走。", "适合清理旧物、旧念与旧待办，给新气象腾位置。", "今日先稳住睡眠、饮食和情绪，其他事自然有序。", "凡事留三分余地，言语留一分温柔。"];
const rhythmPool = ["上午先做一件最重要的小事，给全天定调。", "午后少做情绪化决定，先喝水、走动、换气。", "晚上适合复盘三件事：完成了什么、放下了什么、明天先做什么。", "今日宜把手机放远十分钟，让心重新回到身体里。", "遇到催促时先慢三秒，清楚比速度更重要。", "把家中一处角落整理干净，外在秩序会反过来安顿内心。", "给重要的人一句温和回应，家风也在这些小句子里。", "为愿望推进一步即可，不必一次把未来全走完。", "睡前写下一喜，提醒自己普通日子也有光。", "少比较，多归位；今日适合回到自己的路上。"];

function ritualSteps() {
  const tasksDone = (state.tasks[todayKey()] || []).filter((task) => task.done).length >= 3;
  return [
    ["看今日历", state.almanacViewed[todayKey()], "calendar"],
    ["抽今日签", Boolean(drawID(todayKey())), "sign"],
    ["完成一修", tasksDone, "task"],
    ["存三喜", Boolean(state.gratitude[todayKey()]), "gratitude"]
  ];
}

function ritualRate() {
  return ritualSteps().filter(([, done]) => done).length / ritualSteps().length;
}

function ritualStreak() {
  let count = 0;
  const cursor = new Date();
  while (true) {
    const key = todayKey(cursor);
    const tasksDone = (state.tasks[key] || []).filter((task) => task.done).length >= 3;
    if (!(state.almanacViewed[key] && drawID(key) && state.gratitude[key] && tasksDone)) break;
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function completedTasks() {
  return Object.values(state.tasks).flat().filter((task) => task.done);
}

function toast(text) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = text;
  document.body.append(el);
  setTimeout(() => el.remove(), 1800);
}

function render() {
  ensureDaily();
  const overlay = rewardOverlay();
  if (!state.onboarded) {
    document.querySelector("#app").innerHTML = onboardingView();
  } else {
    document.querySelector("#app").innerHTML = `<main class="app-shell view-enter">${topbar()}${routeView()}</main>${tabbar()}${overlay}`;
  }
  bindActions();
  requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
}

function topbar() {
  const title = state.page === "home" ? tabLabel(state.tab) : pageTitle(state.page);
  return `
    <header class="topbar">
      <button class="round-back ${state.page === "home" ? "ghost" : ""}" ${state.page === "home" ? "disabled" : "data-back"}>‹</button>
      <div class="top-title">
        <h1 class="brand-title">${title}</h1>
        <p class="brand-subtitle">人生不过三万天 · 妙善书院</p>
      </div>
      <button class="icon-btn" data-page="settings" title="设置">设</button>
    </header>
  `;
}

function onboardingView() {
  return `
    <main class="app-shell narrow">
      <section class="hero onboarding">
        <span class="seal">妙善书院</span>
        <h2>人生不过三万天</h2>
        <p class="hero-copy">今天不是普通的一天，<br />是你余生里最年轻的一天。<br /><br />真正重要的，不是还剩多少天，而是今天怎么过。</p>
        <div class="button-row"><button class="btn" data-start>开始我的一日一修</button></div>
      </section>
      <section class="card full" id="profileForm" hidden>
        <h3>先安顿你的今日入口</h3>
        ${profileFields()}
        <button class="btn" data-save-profile>保存并进入今日</button>
      </section>
    </main>
  `;
}

function profileFields() {
  return `
    <label>昵称<input class="input" id="nickname" value="${esc(state.profile.nickname)}" /></label>
    <label>性别${select("gender", profileOptions.gender, state.profile.gender)}</label>
    <label>出生日期<input class="input" id="birthDate" type="date" value="${state.profile.birthDate}" /></label>
    <label>目标寿命${select("targetAge", [70,75,80,83,85,90,100], state.profile.targetAge)}</label>
    <label>当前人生状态${select("status", profileOptions.status, state.profile.status)}</label>
    <label>当前最重视方向${select("focus", profileOptions.focus, state.profile.focus)}</label>
    <label>今天最想获得的感觉${select("feeling", profileOptions.feeling, state.profile.feeling)}</label>
  `;
}

function select(id, options, value) {
  return `<select class="input" id="${id}">${options.map((item) => `<option ${String(item) === String(value) ? "selected" : ""}>${item}</option>`).join("")}</select>`;
}

function routeView() {
  if (state.page !== "home") return subPageView();
  return views[state.tab]();
}

function todayView() {
  const stats = lifeStats();
  const quote = quotes[seededIndex(todayKey(), quotes.length)];
  const season = lifeSeason();
  const almanac = lunarInfo();
  const tasksDone = (state.tasks[todayKey()] || []).filter((task) => task.done).length;
  return `
    <section class="hero">
      <div class="hero-mark">三<br />万<br />天</div>
      <div class="hero-head"><span class="seal">今日仪式</span><span class="muted">${cnDate()}</span></div>
      <h2>${esc(state.profile.nickname)}的人生卡</h2>
      <p class="hero-copy">${quote}<br />不是告诉你还剩多少天，而是提醒你仍拥有多少个清晨。</p>
      <div class="hero-grid">
        ${metric("已走过", `${stats.lived} 天`)}
        ${metric("仍拥有", `${stats.remaining} 个清晨`)}
        ${metric("人生进度", pct(stats.lifeProgress))}
      </div>
      <div class="ritual-strip">
        ${ritualSteps().map(([name, done]) => `<div class="${done ? "done" : ""}"><b>${done ? "✓" : "·"}</b><span>${name}</span></div>`).join("")}
      </div>
    </section>
    <section class="grid">
      ${progressCard("今日仪式完成率", ritualRate(), `连续仪式 ${ritualStreak()} 天`)}
      ${progressCard("今年进度", stats.yearProgress, "把今年过稳，就是一种长期主义。")}
      ${progressCard("本月进度", stats.monthProgress, "本月还有许多可认真安顿的日子。")}
      <article class="card">
        <div class="row"><h3>今日历</h3><span class="seal">${almanac.solarTerm}</span></div>
        <p class="muted">${cnDate()} · ${almanac.lunar} · ${almanac.festival}</p>
        <p>宜：整理、修心、行动、感恩。<br />忌：焦虑内耗、冲动决定、过度解释。</p>
        <button class="btn secondary" data-almanac>今日已阅</button>
      </article>
      <article class="card">
        <div class="row"><h3>今日状态</h3><span class="seal">${state.profile.feeling}</span></div>
        <p>今日状态：需要一点${state.profile.feeling}感<br />今日关键词：稳住自己<br />今日提醒：少向外求，多向内修</p>
      </article>
      ${dailySignCard()}
      <article class="card full ritual-panel">
        <div class="row"><div><h3>今日一修入口</h3><p class="muted">完成 3 件小事，今日仪式就会完整闭环。</p></div><span class="seal">${tasksDone}/3</span></div>
        ${state.tasks[todayKey()].map((task) => `<button class="ritual-task ${task.done ? "done" : ""}" data-complete="${task.id}"><span>${task.done ? "✓" : task.category}</span><b>${task.title}</b></button>`).join("")}
      </article>
      <article class="card full">
        <h3>人生四季 · ${season[0]}</h3>
        <p class="big-red">${season[1]}</p>
        <div class="pill-list">${season[2].split("、").map((item) => `<span class="pill">${item}</span>`).join("")}</div>
        ${progress(`${season[0]}进度`, season[3])}
      </article>
      <article class="card full">
        <div class="button-row">
          <button class="btn" data-tab="practice">完成今日一修</button>
          <button class="btn secondary" data-tab="gratitude">写下今日三喜</button>
          <button class="btn secondary" data-tab="wish">进入愿望池</button>
          <button class="btn secondary" data-page="calendar">日历黄历</button>
          <button class="btn secondary" data-page="sign">周易每日一签</button>
          <button class="btn secondary" data-page="cards">生成今日图卡</button>
        </div>
      </article>
    </section>
  `;
}

function practiceView() {
  const tasks = state.tasks[todayKey()] || [];
  const draw = todayHexagram();
  const refreshCount = state.taskRefreshCounts[todayKey()] || 0;
  return `
    <section class="grid">
      <article class="card full">
        <div class="row"><div><h3>一日一修</h3><p class="muted">每天做一件小事，慢慢修好自己。</p></div><span class="seal">${tasks.filter((t) => t.done).length}/3</span></div>
        ${tasks.map((task) => taskRow(task)).join("")}
        <div class="button-row">
          <button class="btn secondary" data-refresh>刷新未完成任务 ${refreshCount}/3</button>
          <button class="btn" data-page="cards" data-card="task">生成今日一修卡</button>
        </div>
      </article>
      <article class="card full">
        ${draw ? signResultBlock(draw, true) : signUndrawnBlock()}
      </article>
    </section>
  `;
}

function dailySignCard() {
  const draw = todayHexagram();
  if (!draw) {
    return `
      <article class="card sign-card undrawn">
        <div class="row"><div><h3>周易每日一签</h3><p class="muted">静心三息，点击抽签。今日只成一卦。</p></div><span class="seal">未抽</span></div>
        <div class="coin-stage"><i></i><i></i><i></i></div>
        <div class="button-row"><button class="btn" data-draw-sign>开始抽签</button><button class="btn secondary" data-page="sign">进入抽签页</button></div>
      </article>
    `;
  }
  return `
    <article class="card sign-card">
      <div class="row"><div><h3>周易每日一签</h3><p class="muted">三枚铜钱，六爻成卦。只作清醒提醒，不作迷信判断。</p></div><span class="seal">${draw.name}</span></div>
      <div class="sign-preview"><b>${draw.symbol}</b><p>${draw.guaCi}<br /><span>${draw.general}</span></p></div>
      <div class="button-row"><button class="btn" data-page="sign">查看今日签文</button><button class="btn secondary" data-page="cards" data-card="hexagram">生成签文卡</button></div>
    </article>
  `;
}

function signUndrawnBlock() {
  return `
    <div class="row"><div><h3>周易每日一签</h3><p class="muted">像 iOS 端一样，先静心，再点击抽签。今日只成一卦。</p></div><span class="seal">未抽</span></div>
    <div class="coin-stage large"><i></i><i></i><i></i></div>
    <div class="button-row"><button class="btn" data-draw-sign>开始抽签</button><button class="btn secondary" data-page="sign">完整抽签页</button></div>
  `;
}

function signResultBlock(draw, compact = false) {
  return `
    <div class="row"><h3>周易每日一签</h3><span class="seal">${draw.name}</span></div>
    <p class="hex-symbol">${draw.symbol}</p>
    <div class="quote-box"><b>卦辞</b><br />${draw.guaCi}<br /><br /><b>象曰</b><br />${draw.imageText}</div>
    <div class="button-row"><button class="btn" data-page="sign">进入完整签文</button><button class="btn secondary" data-page="cards" data-card="hexagram">生成签文卡</button></div>
    ${compact ? `<div class="grid compact">${["总览", "事业", "感情", "财富", "健康", "修心"].map((name, i) => `<article class="mini-card"><b>${name}</b><p>${hexDetail(draw, i)}</p></article>`).join("")}</div>` : ""}
  `;
}

function hexDetail(draw, index) {
  const details = [
    draw.general,
    `${draw.general} 今日做事宜先明方向，再推进外在事务。`,
    "关系里少猜测，多表达真实感受，温柔但不失边界。",
    "财务宜稳健，不做情绪化消费与高风险决定。",
    "身心宜放慢，规律饮水、饮食与睡眠。",
    "今日功课：选择可落地的一步，不选空想和焦虑。"
  ];
  return details[index];
}

function taskRow(task) {
  return `
    <div class="task">
      <button class="check ${task.done ? "done" : ""}" data-complete="${task.id}">${task.done ? "✓" : ""}</button>
      <div><b>${task.category}</b><div>${task.title}</div><small class="muted">${task.merits.join(" · ")}</small></div>
    </div>
  `;
}

function wishView() {
  return `
    <section class="grid">
      <article class="card full">
        <h3>愿望池</h3>
        <p class="muted">愿不是空想，愿是你愿意靠近的方向。</p>
        <div class="form-grid">
          <input id="wishTitle" class="input" placeholder="愿望标题" />
          ${select("wishCategory", wishCategories, "自我成长")}
          <input id="wishTarget" class="input" type="date" />
          <input id="wishAction" class="input" placeholder="今日我愿为它做的一件小事" />
        </div>
        <textarea id="wishContent" class="input" placeholder="愿望内容"></textarea>
        <textarea id="wishReason" class="input" placeholder="我为什么想实现它"></textarea>
        <button class="btn" data-add-wish>存入愿望池</button>
      </article>
      ${state.wishes.length ? state.wishes.map(wishCard).join("") : `<article class="card full empty"><h3>你还没有愿望</h3><p class="muted">不妨先写下一个值得靠近的方向。</p></article>`}
    </section>
  `;
}

function wishCard(wish) {
  return `
    <article class="card">
      <div class="row"><span class="seal">${wish.status}</span><button class="link-btn" data-wish="${wish.id}">详情</button></div>
      <h3>${esc(wish.title)}</h3>
      <p class="muted">${wish.category} · 立愿日 ${wish.createdAt}</p>
      ${progress("愿望进度", wish.progress)}
      <p>${esc(wish.action || "今日向它靠近一步。")}</p>
    </article>
  `;
}

function gratitudeView() {
  const saved = state.gratitude[todayKey()];
  const entries = Object.entries(state.gratitude).sort((a, b) => b[0].localeCompare(a[0]));
  return `
    <section class="grid">
      <article class="card full">
        <div class="row"><div><h3>今日三喜</h3><p class="muted">不是每一天都完美，但每一天都有值得感谢的地方。</p></div><span class="seal">连续 ${gratitudeStreak()} 天</span></div>
        <textarea id="g1" class="input" placeholder="一喜">${saved?.[0] || ""}</textarea>
        <textarea id="g2" class="input" placeholder="二喜">${saved?.[1] || ""}</textarea>
        <textarea id="g3" class="input" placeholder="三喜">${saved?.[2] || ""}</textarea>
        <div class="button-row"><button class="btn" data-save-gratitude>存下今日欢喜</button><button class="btn secondary" data-page="cards" data-card="gratitude">生成感恩卡</button></div>
      </article>
      <article class="card full">
        <h3>感恩历史</h3>
        ${entries.length ? entries.map(([date, item]) => `<div class="history"><b>${date}</b><p>一喜：${esc(item[0])}<br />二喜：${esc(item[1])}<br />三喜：${esc(item[2])}</p></div>`).join("") : `<p class="muted">你还没有感恩日记。从今天起，记录三件小小欢喜。</p>`}
      </article>
    </section>
  `;
}

function mineView() {
  const portrait = meritPortrait();
  const level = levelFor();
  const p = persona();
  return `
    <section class="grid">
      <article class="card full">
        <div class="row"><div><h3>修为系统</h3><p class="muted">等级 ${levels.indexOf(level) + 1} · ${level[2]}</p></div><span class="seal">${meritTotal()}</span></div>
        <p class="big-red">${portrait.text}</p>
        <p class="muted">${portrait.advice}</p>
        <div class="radar">${meritNames.map((name) => `<div>${progress(name, Math.min(1, state.merit[name] / 160))}<small>${state.merit[name]} 点</small></div>`).join("")}</div>
      </article>
      <article class="card">
        <h3>等级剧情</h3>
        <p><b>山门题字：</b>${level[3]}</p><p><b>等级形象：</b>${level[4]}</p><p><b>图卡边框：</b>${level[5]}</p>
      </article>
      <article class="card">
        <h3>我的人生人设</h3>
        <p class="big-red">${p[0]}</p><p>${p[1]}</p><div class="pill-list">${p[2].map((x) => `<span class="pill">${x}</span>`).join("")}</div><p class="muted">适合你的今日修行：${p[3]}</p>
      </article>
      <article class="card full">
        <h3>我的功能</h3>
        <div class="menu-grid">
          ${[["stats","数据统计","◷"],["cards","人生图卡","▧"],["sign","每日一签","签"],["persona","人生人设","人"],["levels","等级体系","阶"],["calendar","日历黄历","历"],["audit","功能核对","核"],["settings","设置","设"],["about","关于","文"],["privacy","隐私说明","隐"]].map(([page, text, icon]) => `<button class="menu-item" data-page="${page}"><span>${icon}</span><b>${text}</b></button>`).join("")}
        </div>
      </article>
    </section>
  `;
}

function subPageView() {
  const page = state.page;
  if (page === "cards") return cardsView();
  if (page === "stats") return statsView();
  if (page === "settings") return settingsView();
  if (page === "calendar") return calendarView();
  if (page === "sign") return signView();
  if (page === "audit") return auditView();
  if (page === "about") return textPage("关于", aboutText());
  if (page === "privacy") return textPage("隐私说明", "本 App 为单机版网页 App。所有数据均保存在用户当前浏览器本机 localStorage 中。\n\nApp 不上传生日、愿望、日记、修为记录等个人数据。不依赖服务器。清理浏览器数据可能导致本地数据丢失。");
  if (page === "persona") return textPage("人生人设", `${persona()[0]}\n\n${persona()[1]}\n\n今日关键词：${persona()[2].join("、")}\n\n适合你的今日修行：${persona()[3]}`);
  if (page === "levels") return levelsView();
  if (page === "wishDetail") return wishDetailView();
  return todayView();
}

function signView() {
  const draw = todayHexagram();
  if (!draw) {
    return `
      <section class="grid">
        ${backHeader("周易每日一签")}
        <article class="card full sign-hero undrawn">
          <div>
            <span class="seal">模拟抽签</span>
            <h3>静心三息，今日成一卦</h3>
            <p class="muted">不是算命，是给今天一个清醒提醒。点击后生成今日卦象，并保存到今天。</p>
          </div>
          <div class="coin-stage large"><i></i><i></i><i></i></div>
          <button class="btn draw-main" data-draw-sign>开始抽签</button>
        </article>
      </section>
    `;
  }
  return `
    <section class="grid">
      ${backHeader("周易每日一签")}
      <article class="card full sign-hero">
        <div>
          <span class="seal">今日卦象</span>
          <h3>${draw.name}</h3>
          <p class="muted">${cnDate()} · 三枚铜钱，六爻成卦</p>
        </div>
        <div class="sign-symbol-large">${draw.symbol}</div>
      </article>
      <article class="card full">
        <h3>周易原文</h3>
        <div class="quote-box"><b>卦辞</b><br />${draw.guaCi}<br /><br /><b>象曰</b><br />${draw.imageText}<br /><br /><b>六爻提示</b><br />${hexLines(draw.id).join("<br />")}</div>
      </article>
      <article class="card full">
        <h3>今日详解</h3>
        <div class="grid compact">
          ${["总览", "事业", "感情", "财富", "健康", "修心"].map((name, i) => `<article class="mini-card"><b>${name}</b><p>${hexDetail(draw, i)}</p></article>`).join("")}
        </div>
        <div class="button-row"><button class="btn" data-page="cards" data-card="hexagram">生成签文图卡</button></div>
      </article>
    </section>
  `;
}

function cardsView() {
  const stats = lifeStats();
  return `
    <section class="grid">
      ${backHeader("人生图卡")}
      <article class="card full">
        <h3>模板风格库</h3>
        <div class="themes">${themes.map((theme) => `<button class="theme ${theme === state.selectedTheme ? "active" : ""}" data-theme="${theme}"><b>${theme}</b><small>${themeCopy(theme)}</small></button>`).join("")}</div>
        <h3 style="margin-top:18px">图卡类型</h3>
        <div class="pill-list">${["today","progress","task","hexagram","wish","gratitude","merit","persona","restart"].map((type) => `<button class="pill ${state.selectedCard === type ? "active" : ""}" data-card-type="${type}">${cardName(type)}</button>`).join("")}</div>
      </article>
      <article class="card full">
        <div id="shareCard" class="share-card theme-${state.selectedTheme}">
          <div class="card-mountain"></div>
          <span class="seal">${state.selectedTheme}</span>
          <h3>${cardTitle()}</h3>
          <p>${esc(state.profile.nickname)} · ${cnDate()}</p>
          ${cardContent(stats)}
          <p class="card-footer">人生不过三万天<br />妙善书院</p>
        </div>
        <div class="button-row"><button class="btn" data-download-card>下载图卡</button><button class="btn secondary" data-share>分享网页</button><button class="btn secondary" data-copy-card>复制文案</button></div>
      </article>
    </section>
  `;
}

function calendarView() {
  state.almanacViewed[todayKey()] = true;
  saveState();
  const visibleMonth = dateFromKey(`${state.calendarMonth || todayKey().slice(0, 7)}-01`);
  const selectedDate = dateFromKey(state.selectedCalendarDate || todayKey());
  const todayInfo = almanacInfo(new Date());
  const selectedInfo = almanacInfo(selectedDate);
  return `
    <section class="grid calendar-page">
      <article class="card full slim page-intro"><h3>日历黄历</h3><p>看见日月，也安顿今日。<br />农历、节气、节假日与今日宜忌。</p></article>
      <article class="card full calendar-today-card">
        <div class="calendar-landscape" aria-hidden="true">
          <i></i><i></i><i></i><span></span>
        </div>
        <div class="calendar-today-copy">
          <div class="row"><span class="seal">今日</span><small>${todayInfo.ganzhiYear} · ${todayInfo.zodiac}年</small></div>
          <b class="today-date-number">${todayInfo.day}</b>
          <h3>${cnDate(todayInfo.date)}</h3>
          <p>农历 ${todayInfo.lunarText}</p>
          ${tagRow(todayInfo)}
        </div>
      </article>

      <article class="card full month-card">
        <div class="calendar-month-head">
          <button class="icon-btn" data-month="-1" aria-label="上个月">‹</button>
          <h3>${monthTitle(visibleMonth)}</h3>
          <button class="icon-btn" data-month="1" aria-label="下个月">›</button>
        </div>
        <div class="calendar-grid">
          ${["日","一","二","三","四","五","六"].map((d) => `<b>${d}</b>`).join("")}
          ${monthGrid(visibleMonth).map((date) => calendarDayCell(date, visibleMonth, selectedDate)).join("")}
        </div>
      </article>

      ${selectedDetailCard(selectedInfo)}
      <article class="card full holiday-legend">
        <h3>节日与节气</h3>
        <p>2026 年法定节假日和调休依据国务院办公厅发布安排内置；农历、传统节日与黄历宜忌均在本机生成，仅作生活节律与修心提醒。</p>
        <div class="chip-row"><span class="chip active">假</span><span class="chip">班</span><span class="chip">节气</span><span class="chip">农历</span></div>
      </article>
    </section>
  `;
}

function tagRow(info) {
  const tags = [info.holidayName, info.solarTerm && info.solarTerm !== info.holidayName ? info.solarTerm : "", info.isWorkdayAdjustment ? "调休上班" : ""].filter(Boolean);
  if (!tags.length) return `<div class="chip-row"><span class="chip">平日有光</span></div>`;
  return `<div class="chip-row">${tags.map((tag, index) => `<span class="chip ${index === 0 ? "active" : ""}">${tag}</span>`).join("")}</div>`;
}

function calendarDayCell(date, visibleMonth, selectedDate) {
  const info = almanacInfo(date);
  const key = todayKey(date);
  const selected = key === todayKey(selectedDate);
  const today = key === todayKey();
  const outside = !sameMonth(date, visibleMonth);
  const label = info.isWorkdayAdjustment ? "班" : info.holidayName || info.solarTerm || info.lunarText.replace("正月", "正");
  const kind = info.isWorkdayAdjustment ? "workday" : info.holidayName ? "holiday" : info.solarTerm ? "solar" : "normal";
  return `
    <button class="day-cell ${selected ? "selected" : ""} ${today ? "today" : ""} ${outside ? "outside" : ""} ${kind}" data-calendar-date="${key}">
      <span>${info.day}</span>
      <small>${label}</small>
      <i></i>
    </button>
  `;
}

function selectedDetailCard(info) {
  return `
    <article class="card full almanac-detail">
      <div class="row almanac-title-row">
        <div><h3>${cnDate(info.date)}</h3><p>农历 ${info.lunarText} · ${info.ganzhiYear} · ${info.zodiac}年</p></div>
        <span class="seal">${info.solarTerm || info.holidayName || "日课"}</span>
      </div>
      <p class="almanac-advice">${info.dailyAdvice}</p>
      <div class="yi-ji-grid">
        ${almanacList("宜", info.yi, "good")}
        ${almanacList("忌", info.ji, "avoid")}
      </div>
      <div class="rhythm-box">
        <h3>生活节律</h3>
        ${info.lifeRhythm.map((text) => `<p><span>✦</span>${text}</p>`).join("")}
      </div>
      ${info.isWorkdayAdjustment ? `<p class="adjust-note">今天为调休上班日，适合把节奏安排得松一点。</p>` : ""}
    </article>
  `;
}

function almanacList(title, items, type) {
  return `<div class="almanac-column ${type}"><b>${title}</b>${items.map((item) => `<span>${item}</span>`).join("")}</div>`;
}

function cardName(type) {
  return { today:"今日人生卡", progress:"人生进度卡", task:"今日一修卡", hexagram:"每日一签卡", wish:"愿望卡", gratitude:"感恩卡", merit:"修为卡", persona:"人生人设卡", restart:"重新开始卡" }[type];
}

function cardTitle() {
  return cardName(state.selectedCard);
}

function cardContent(stats) {
  const taskDone = (state.tasks[todayKey()] || []).filter((x) => x.done).length;
  const g = state.gratitude[todayKey()] || ["认真过好今天", "心里安稳了一点", "仍拥有新的清晨"];
  const w = state.wishes[0];
  const p = persona();
  const map = {
    today: `<p>我已走过：${stats.lived} 天<br />我仍拥有：${stats.remaining} 个清晨<br />人生进度：${pct(stats.lifeProgress)}</p><p>${randomCardQuote()}</p>`,
    progress: `<p>已走过：${pct(stats.lifeProgress)}<br />今年已过：${pct(stats.yearProgress)}<br />本月已过：${pct(stats.monthProgress)}</p><p>不是时间太快，是值得认真过的日子太多。</p>`,
    task: `<p>今日已完成：${taskDone}/3</p><p>一日虽短，亦可生长。</p><p>${randomCardQuote()}</p>`,
    hexagram: todayHexagram() ? `<p class="big-red">${todayHexagram().name}</p><p>${todayHexagram().guaCi}</p><p>${todayHexagram().general}</p>` : `<p>今日尚未抽签。</p><p>先静心三息，再生成今日一卦。</p>`,
    wish: `<p>愿望：${esc(w?.title || "一个值得靠近的方向")}<br />今日行动：${esc(w?.action || "向它靠近一步")}</p><p>愿不是空想，愿是日日靠近。</p>`,
    gratitude: `<p>一喜：${esc(g[0])}<br />二喜：${esc(g[1])}<br />三喜：${esc(g[2])}</p><p>心中有感恩，日子便有光。</p>`,
    merit: `<p>当前等级：${levelFor()[2]}<br />总修为值：${meritTotal()}<br />连续仪式：${ritualStreak()} 天</p><p>一日一修，向内生长。</p>`,
    persona: `<p class="big-red">${p[0]}</p><p>${p[1]}</p><p>今日关键词：${p[2].join("、")}</p>`,
    restart: `<p>不必等到明年，不必等到某个完美时刻。</p><p>你愿意回到自己身上，此刻就是新的开始。</p>`
  };
  return map[state.selectedCard];
}

function statsView() {
  const s = lifeStats();
  const [stage, stageText] = s.stage;
  return `
    <section class="grid">
      ${backHeader("数据统计")}
      ${[["已活天数",s.lived],["剩余清晨数",s.remaining],["距离生日",`${s.birthdayDays} 天`],["完成任务",completedTasks().length],["感恩日记",Object.keys(state.gratitude).length],["愿望总数",state.wishes.length]].map(([a,b]) => `<article class="card third">${metric(a,b)}</article>`).join("")}
      <article class="card full"><h3>你正处于：${stage}</h3><p>${stageText}</p>${progress("人生进度",s.lifeProgress)}${progress("今年进度",s.yearProgress)}${progress("本月进度",s.monthProgress)}</article>
      <article class="card full"><h3>最近 7 天修行趋势</h3><div class="trend">${lastSevenDays().map((d) => `<div><i style="height:${20 + dayScore(d) * 18}px"></i><small>${d.slice(5)}</small></div>`).join("")}</div></article>
    </section>
  `;
}

function settingsView() {
  return `
    <section class="grid">
      ${backHeader("设置")}
      <article class="card full">${profileFields()}<button class="btn" data-save-settings>保存设置</button></article>
      <article class="card full"><h3>数据管理</h3><div class="button-row"><button class="btn secondary" data-export>导出本地 JSON</button><button class="btn danger" data-clear>清除全部数据</button></div></article>
    </section>
  `;
}

function wishDetailView() {
  const wish = state.wishes.find((item) => item.id === state.selectedWishId);
  if (!wish) return textPage("愿望详情", "这个愿望已不存在。");
  return `
    <section class="grid">
      ${backHeader("愿望详情")}
      <article class="card full">
        <div class="row"><h3>${esc(wish.title)}</h3><span class="seal">${wish.status}</span></div>
        <p class="muted">${wish.category} · 立愿日 ${wish.createdAt} · 目标日 ${wish.targetDate || "未设置"}</p>
        <p>${esc(wish.content || "")}</p><p><b>为什么想实现：</b>${esc(wish.reason || "")}</p>${progress("愿望进度", wish.progress)}
        <select class="input" id="wishStatus">${statuses.map((x) => `<option ${x === wish.status ? "selected" : ""}>${x}</option>`).join("")}</select>
        <input class="input" id="wishNote" placeholder="添加今日行动 / 感恩 / 还愿记录" />
        <div class="button-row"><button class="btn" data-save-wish-detail>保存愿望进展</button><button class="btn secondary" data-page="cards" data-card="wish">生成愿望卡</button><button class="btn danger" data-delete-wish>删除愿望</button></div>
      </article>
      <article class="card full"><h3>行动记录</h3>${(wish.actions || []).map((x) => `<div class="history"><b>${x.date}</b><p>${esc(x.text)}</p></div>`).join("") || "<p class='muted'>还没有行动记录。</p>"}</article>
    </section>
  `;
}

function levelsView() {
  return `<section class="grid">${backHeader("等级成长体系")}${levels.map((level, index) => `<article class="card"><span class="seal">等级 ${index + 1}</span><h3>${level[2]}</h3><p>山门题字：${level[3]}</p><p>形象：${level[4]}<br />边框：${level[5]}</p><p class="muted">${level[0]} - ${level[1] === Infinity ? "∞" : level[1]} 修为</p></article>`).join("")}</section>`;
}

function auditView() {
  const items = [
    ["启动页 / 欢迎页", "首次进入欢迎页与资料设置"],
    ["用户信息设置", "昵称、性别、生日、目标寿命、状态、方向、感觉"],
    ["今日首页 / 人生天数卡", "已走过、仍拥有、人生进度、今年/月进度、生日"],
    ["一日一修", "每日 3 任务、完成修为、刷新保护、每日 3 次"],
    ["周易每日一签", "点击抽签、今日一卦、卦辞/象曰/详解/图卡"],
    ["愿望池", "新建、分类、目标日、行动、原因、详情、状态、删除"],
    ["感恩日记", "今日三喜、历史、连续感恩、图卡"],
    ["修为系统", "九项修为、等级、画像、等级剧情"],
    ["人生人设", "标签、解释、关键词、建议修行"],
    ["人生图卡", "模板库、9 类图卡、预览、下载 PNG、分享/复制"],
    ["数据统计", "人生统计、任务、愿望、感恩、7 日趋势"],
    ["日历黄历", "月历、农历、节气、宜忌"],
    ["设置 / 关于 / 隐私", "资料修改、导出、清除、本地隐私说明"]
  ];
  return `<section class="grid">${backHeader("功能核对")}<article class="card full"><h3>iOS 功能对齐清单</h3><div class="audit-list">${items.map(([title, desc]) => `<div><b>✓ ${title}</b><p>${desc}</p></div>`).join("")}</div></article></section>`;
}

function textPage(title, text) {
  return `<section class="grid">${backHeader(title)}<article class="card full"><p class="long-text">${esc(text).replaceAll("\n", "<br />")}</p></article></section>`;
}

function aboutText() {
  return `人生不过三万天\n\n一日一修，向内生长。\n看见时间，修好人生。\n\n这不是一个死亡倒计时工具，而是一套东方人生修为系统。\n\n不是告诉你还剩多少天，而是提醒你仍拥有多少个清晨。\n\n出品：妙善书院\n版本：1.0.0\n\n愿你看见时间，也看见自己。`;
}

function backHeader(title) {
  return `<article class="card full slim page-intro"><h3>${title}</h3></article>`;
}

const views = { today: todayView, practice: practiceView, wish: wishView, gratitude: gratitudeView, mine: mineView };

function bindActions() {
  document.querySelector("[data-start]")?.addEventListener("click", () => { document.querySelector("#profileForm").hidden = false; document.querySelector("#profileForm").scrollIntoView({ behavior: "smooth" }); });
  document.querySelectorAll("[data-tab]").forEach((button) => button.addEventListener("click", () => { state.tab = button.dataset.tab; state.page = "home"; saveState(); render(); }));
  document.querySelectorAll("[data-page]").forEach((button) => button.addEventListener("click", () => { state.page = button.dataset.page; if (button.dataset.card) state.selectedCard = button.dataset.card; saveState(); render(); }));
  document.querySelector("[data-back]")?.addEventListener("click", () => { state.page = "home"; saveState(); render(); });
  document.querySelector("[data-save-profile]")?.addEventListener("click", () => saveProfile(true));
  document.querySelector("[data-save-settings]")?.addEventListener("click", () => saveProfile(false));
  document.querySelectorAll("[data-complete]").forEach((button) => button.addEventListener("click", () => completeTask(button.dataset.complete)));
  document.querySelector("[data-refresh]")?.addEventListener("click", refreshTasks);
  document.querySelector("[data-almanac]")?.addEventListener("click", () => { state.almanacViewed[todayKey()] = true; saveState(); toast("今日历已阅"); render(); });
  document.querySelectorAll("[data-month]").forEach((button) => button.addEventListener("click", () => {
    const nextMonth = addMonths(dateFromKey(`${state.calendarMonth || todayKey().slice(0, 7)}-01`), Number(button.dataset.month));
    state.calendarMonth = todayKey(nextMonth).slice(0, 7);
    state.selectedCalendarDate = todayKey(nextMonth);
    saveState();
    render();
  }));
  document.querySelectorAll("[data-calendar-date]").forEach((button) => button.addEventListener("click", () => {
    state.selectedCalendarDate = button.dataset.calendarDate;
    state.calendarMonth = button.dataset.calendarDate.slice(0, 7);
    saveState();
    render();
  }));
  document.querySelectorAll("[data-draw-sign]").forEach((button) => button.addEventListener("click", () => {
    drawTodayHexagram();
    rewardMessage = "今日一签已成，智慧值 +10";
    toast("今日一签已成");
    render();
  }));
  document.querySelector("[data-add-wish]")?.addEventListener("click", addWish);
  document.querySelectorAll("[data-wish]").forEach((button) => button.addEventListener("click", () => { state.selectedWishId = button.dataset.wish; state.page = "wishDetail"; saveState(); render(); }));
  document.querySelector("[data-save-wish-detail]")?.addEventListener("click", saveWishDetail);
  document.querySelector("[data-delete-wish]")?.addEventListener("click", deleteWish);
  document.querySelector("[data-save-gratitude]")?.addEventListener("click", saveGratitude);
  document.querySelectorAll("[data-theme]").forEach((button) => button.addEventListener("click", () => { state.selectedTheme = button.dataset.theme; saveState(); render(); }));
  document.querySelectorAll("[data-card-type]").forEach((button) => button.addEventListener("click", () => { state.selectedCard = button.dataset.cardType; saveState(); render(); }));
  document.querySelector("[data-copy-card]")?.addEventListener("click", copyCardText);
  document.querySelector("[data-download-card]")?.addEventListener("click", downloadCard);
  document.querySelector("[data-share]")?.addEventListener("click", sharePage);
  document.querySelector("[data-export]")?.addEventListener("click", exportData);
  document.querySelector("[data-clear]")?.addEventListener("click", clearData);
}

function saveProfile(firstRun) {
  state.profile = {
    nickname: document.querySelector("#nickname").value.trim() || "修行人",
    gender: document.querySelector("#gender").value,
    birthDate: document.querySelector("#birthDate").value || "1992-01-01",
    targetAge: Number(document.querySelector("#targetAge").value || 83),
    status: document.querySelector("#status").value,
    focus: document.querySelector("#focus").value,
    feeling: document.querySelector("#feeling").value
  };
  state.onboarded = true;
  state.page = "home";
  saveState();
  toast(firstRun ? "今日仪式已开启" : "设置已保存");
  render();
}

function completeTask(id) {
  const task = (state.tasks[todayKey()] || []).find((item) => item.id === id);
  if (!task || task.done) return;
  const before = levelFor()[2];
  task.done = true;
  task.completedAt = Date.now();
  task.merits.forEach((name) => state.merit[name] = (state.merit[name] || 0) + 10);
  recordUpgrade(before, `完成${task.category}`);
  rewardMessage = allTasksDone() ? "今日已修，心中有光。修为 +10" : "小事完成，心就安了一分。修为 +10";
  saveState();
  toast("今日已修，修为 +10");
  render();
}

function refreshTasks() {
  const key = todayKey();
  const count = state.taskRefreshCounts[key] || 0;
  if (count >= 3) return toast("今日刷新次数已用完");
  const completed = (state.tasks[key] || []).filter((task) => task.done);
  if (completed.length >= 3) return toast("今日已全部完成，不再刷新");
  state.taskRefreshCounts[key] = count + 1;
  state.tasks[key] = completed;
  ensureTasks();
  saveState();
  toast(completed.length ? "已保留完成任务，其余已换新" : "今日功课已换新");
  render();
}

function addWish() {
  const title = document.querySelector("#wishTitle").value.trim();
  if (!title) return toast("先写下一个愿望标题");
  state.wishes.unshift({
    id: crypto.randomUUID(), title,
    category: document.querySelector("#wishCategory").value,
    targetDate: document.querySelector("#wishTarget").value,
    action: document.querySelector("#wishAction").value.trim(),
    content: document.querySelector("#wishContent").value.trim(),
    reason: document.querySelector("#wishReason").value.trim(),
    createdAt: cnDate(), progress: 0.08, status: "进行中", actions: []
  });
  if (state.wishes[0].action) addMerit(["行动力", "定力值"], 10, "愿望行动");
  rewardMessage = "愿已入池，你又靠近了一点";
  saveState();
  toast("愿已入池，你又靠近了一点");
  render();
}

function saveWishDetail() {
  const wish = state.wishes.find((item) => item.id === state.selectedWishId);
  if (!wish) return;
  wish.status = document.querySelector("#wishStatus").value;
  const note = document.querySelector("#wishNote").value.trim();
  if (note) {
    wish.actions = wish.actions || [];
    wish.actions.unshift({ date: cnDate(), text: note });
    wish.progress = Math.min(1, wish.progress + 0.08);
    addMerit(["行动力", "定力值"], 10, "愿望行动");
    rewardMessage = "你又靠近了一点。行动力 +10";
  }
  if (wish.status === "已实现") wish.progress = 1;
  saveState();
  toast("愿望已更新");
  render();
}

function deleteWish() {
  if (!confirm("确定删除这个愿望吗？")) return;
  state.wishes = state.wishes.filter((item) => item.id !== state.selectedWishId);
  state.page = "home";
  saveState();
  toast("愿望已放下");
  render();
}

function saveGratitude() {
  const values = ["g1", "g2", "g3"].map((id) => document.querySelector(`#${id}`).value.trim());
  if (values.some((value) => !value)) return toast("请写满今日三喜");
  const isNew = !state.gratitude[todayKey()];
  state.gratitude[todayKey()] = values;
  if (isNew) addMerit(["感恩值", "松弛值"], 10, "存下今日三喜");
  rewardMessage = "今日欢喜已存下。感恩值 +10";
  saveState();
  toast("今日欢喜已存下");
  render();
}

function addMerit(names, value, source) {
  const before = levelFor()[2];
  names.forEach((name) => state.merit[name] = (state.merit[name] || 0) + value);
  recordUpgrade(before, source);
}

function recordUpgrade(before, source) {
  const after = levelFor()[2];
  if (before !== after) state.upgradeRecords.unshift({ date: cnDate(), from: before, to: after, source, total: meritTotal() });
}

async function copyCardText() {
  await navigator.clipboard.writeText(document.querySelector("#shareCard").innerText);
  toast("图卡文案已复制");
}

async function sharePage() {
  if (navigator.share) await navigator.share({ title: "人生不过三万天", text: randomCardQuote(), url: location.href });
  else {
    await navigator.clipboard.writeText(location.href);
    toast("链接已复制");
  }
}

function downloadCard() {
  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 1200;
  const ctx = canvas.getContext("2d");
  const style = getThemeColors(state.selectedTheme);
  ctx.fillStyle = style.bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(169,49,36,0.10)";
  ctx.font = "86px serif";
  ctx.fillText("三", 720, 870); ctx.fillText("万", 720, 970); ctx.fillText("天", 720, 1070);
  ctx.fillStyle = "#a93124";
  ctx.strokeStyle = "#a93124";
  ctx.strokeRect(66, 58, 120, 44);
  ctx.font = "24px serif";
  ctx.fillText(state.selectedTheme, 86, 88);
  ctx.fillStyle = "#1f1a14";
  ctx.font = "bold 56px serif";
  wrapCanvas(ctx, cardTitle(), 80, 190, 740, 68);
  ctx.font = "30px serif";
  ctx.fillStyle = "#7a4f34";
  wrapCanvas(ctx, document.querySelector("#shareCard").innerText.replace(cardTitle(), "").replace("人生不过三万天\n妙善书院", ""), 80, 300, 740, 46);
  ctx.fillStyle = "#1f1a14";
  ctx.font = "bold 30px serif";
  ctx.fillText("人生不过三万天", 80, 1080);
  ctx.font = "24px serif";
  ctx.fillText("妙善书院", 80, 1120);
  const link = document.createElement("a");
  link.download = `人生不过三万天-${todayKey()}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  state.cardGeneratedDays = Array.from(new Set([...(state.cardGeneratedDays || []), todayKey()]));
  rewardMessage = "今日图卡已生成";
  saveState();
  toast("今日图卡已生成");
  render();
}

function wrapCanvas(ctx, text, x, y, maxWidth, lineHeight) {
  String(text).split("\n").forEach((paragraph) => {
    let line = "";
    for (const char of paragraph) {
      const test = line + char;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, y);
        line = char;
        y += lineHeight;
      } else line = test;
    }
    if (line) ctx.fillText(line, x, y);
    y += lineHeight;
  });
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.download = `人生不过三万天-本地数据-${todayKey()}.json`;
  link.href = URL.createObjectURL(blob);
  link.click();
}

function clearData() {
  if (!confirm("清除后不可恢复，是否继续？")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(defaultData);
  render();
}

function rewardOverlay() {
  if (!rewardMessage) return "";
  const message = rewardMessage;
  rewardMessage = "";
  return `<div class="reward-pop"><span>✦</span><b>${message}</b><small>一日一修，向内生长</small></div>`;
}

function allTasksDone() {
  return (state.tasks[todayKey()] || []).filter((task) => task.done).length >= 3;
}

function tabbar() {
  return `<nav class="tabbar">${tabs.map(([key, label]) => `<button class="${state.tab === key && state.page === "home" ? "active" : ""}" data-tab="${key}">${label}</button>`).join("")}</nav>`;
}

function metric(title, value) {
  return `<div class="metric"><b>${value}</b><span>${title}</span></div>`;
}

function progressCard(title, value, text) {
  return `<article class="card third"><h3>${title}</h3>${progress("", value)}<p class="muted">${text}</p></article>`;
}

function progress(title, value) {
  return `${title ? `<div class="row"><b>${title}</b><span>${pct(value)}</span></div>` : ""}<div class="progress" style="--p:${Math.max(0, Math.min(1, value || 0))}"><i></i></div>`;
}

function gratitudeStreak() {
  let count = 0;
  const cursor = new Date();
  while (state.gratitude[todayKey(cursor)]) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function lastSevenDays() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return todayKey(d);
  });
}

function dayScore(day) {
  return (state.tasks[day] || []).filter((task) => task.done).length + (state.gratitude[day] ? 1 : 0) + (drawID(day) ? 1 : 0);
}

function themeCopy(theme) {
  return { 宋纸:"宣纸留白", 月影:"月下清辉", 茶席:"茶烟松弛", 山水:"远山留白", 花笺:"温柔花事", 朱印:"印章仪式", 雪夜:"静夜清醒", 青绿:"山河青绿" }[theme];
}

function getThemeColors(theme) {
  return { bg: { 宋纸:"#fff8ea", 月影:"#f1ead7", 茶席:"#eef4e7", 山水:"#f5eadc", 花笺:"#fff0ec", 朱印:"#f6ecd8", 雪夜:"#eef3f5", 青绿:"#e9f2ef" }[theme] || "#fff8ea" };
}

function hexLines(id) {
  const base = [
    "初爻：先守本分，勿急于求成。",
    "二爻：找到合适的位置，借力而行。",
    "三爻：事到中段，最忌心浮气躁。",
    "四爻：进退之间，先看时机。",
    "五爻：守正得中，宜见贵人。",
    "上爻：物极则反，知止有福。"
  ];
  const special = {
    1: ["初九：潜龙勿用。", "九二：见龙在田，利见大人。", "九三：君子终日乾乾，夕惕若，厉无咎。", "九四：或跃在渊，无咎。", "九五：飞龙在天，利见大人。", "上九：亢龙有悔。"],
    2: ["初六：履霜，坚冰至。", "六二：直方大，不习无不利。", "六三：含章可贞。或从王事，无成有终。", "六四：括囊，无咎，无誉。", "六五：黄裳，元吉。", "上六：龙战于野，其血玄黄。"],
    63: ["初九：曳其轮，濡其尾，无咎。", "六二：妇丧其茀，勿逐，七日得。", "九三：高宗伐鬼方，三年克之，小人勿用。", "六四：繻有衣袽，终日戒。", "九五：东邻杀牛，不如西邻之禴祭，实受其福。", "上六：濡其首，厉。"],
    64: ["初六：濡其尾，吝。", "九二：曳其轮，贞吉。", "六三：未济，征凶。利涉大川。", "九四：贞吉，悔亡。震用伐鬼方，三年有赏于大国。", "六五：贞吉，无悔。君子之光。有孚，吉。", "上九：有孚于饮酒，无咎。濡其首，有孚失是。"]
  };
  return special[id] || base;
}

function tabLabel(tab) {
  return tabs.find(([key]) => key === tab)?.[1] || "今日";
}

function pageTitle(page) {
  return {
    cards: "人生图卡",
    stats: "数据统计",
    settings: "设置",
    about: "关于",
    privacy: "隐私说明",
    persona: "人生人设",
    levels: "等级体系",
    wishDetail: "愿望详情",
    calendar: "日历黄历"
  }[page] || "人生不过三万天";
}

function lunarDayText(day) {
  const labels = ["初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十", "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十", "初一"];
  return labels[(day - 1) % labels.length];
}

function randomCardQuote() {
  return cardQuotes[seededIndex(`${Date.now()}-${state.selectedCard}`, cardQuotes.length)];
}

function esc(text) {
  return String(text ?? "").replace(/[&<>"']/g, (m) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[m]));
}

render();
