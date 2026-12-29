/* 课程元信息：单元、考试结构、期末卷蓝图 */
window.COURSE = window.COURSE || { units: [], qLianxitong: [], qVocab: [], qReading: [], cases: [] };
var COURSE = window.COURSE;

COURSE.title = '区域国别 · 期末复习室';
COURSE.sub = 'Regional Studies & Intercultural Communication';
COURSE.storageKey = 'region-studies-review.v1';

COURSE.units = [
  {
    id: '1',
    tag: 'UNIT 01',
    name: '西欧',
    full: '西欧与南欧：传统、创新与可持续',
    en: 'Western Europe & Southern Europe: Tradition, Innovation, and Sustainability',
    blurb: '从古希腊到欧盟：地理、政治体制、经济名片，再到单时制/多时制的时间观与三条跨文化工具。',
    countries: '英国 · 德国 · 法国 · 西班牙 · 荷兰 · 比利时 · 意大利 · 希腊 · 葡萄牙 · 瑞士'
  },
  {
    id: '2',
    tag: 'UNIT 02',
    name: '北欧与东欧',
    full: '北欧与东欧：韧性、认同与转型',
    en: 'Northern Europe & Eastern Europe: Resilience, Identity, and Transformation',
    blurb: '北欧模式与维京遗产、东欧的历史记忆：理解慢热信任、直接反馈与证据型说服。',
    countries: '丹麦 · 挪威 · 瑞典 · 芬兰 · 冰岛 · 波兰 · 捷克 · 斯洛伐克 · 爱沙尼亚'
  },
  {
    id: '3',
    tag: 'UNIT 03',
    name: '北美',
    full: '北美：创新精神',
    en: 'Northern America: The Spirit of Innovation',
    blurb: '美加政治制度、移民与多元文化、创新生态：个体主义/集体主义与自我表达的三条工具。',
    countries: '美国 · 加拿大'
  },
  {
    id: '5',
    tag: 'UNIT 05',
    name: '俄罗斯与中亚',
    full: '俄罗斯与中亚：欧亚腹地的待客之道',
    en: 'Russia & Central Asia: Hospitality Across the Steppe',
    blurb: '横跨欧亚的俄罗斯与五个中亚内陆国：权力距离、高语境沟通与关系型信任，配上三条“慢下来”的工具。',
    countries: '俄罗斯 · 哈萨克斯坦 · 乌兹别克斯坦 · 土库曼斯坦 · 吉尔吉斯斯坦 · 塔吉克斯坦'
  },
  {
    id: '6',
    tag: 'UNIT 06',
    name: '东亚与东南亚',
    full: '东亚与东南亚：在传统与融合中前行',
    en: 'Northeast Asia & Southeast Asia: Tradition in Motion Through Silence and Fusion',
    blurb: '汉字与儒家文化圈、战后经济奇迹与东盟外交文化：高语境、面子与和谐，以及三条读空气的工具。',
    countries: '中国 · 日本 · 韩国 · 朝鲜 · 蒙古 · 越南 · 泰国 · 新加坡 · 印度尼西亚 · 菲律宾 · 马来西亚'
  },
  {
    id: '9',
    tag: 'UNIT 09',
    name: '大洋洲',
    full: '大洋洲：自然、平等与蓝色太平洋',
    en: 'Oceania: Nature, Equality, and the Blue Pacific',
    blurb: '澳大利亚、新西兰与太平洋岛国：文化适应、平等主义与土地观，以及三条在太平洋慢下来的工具。',
    countries: '澳大利亚 · 新西兰 · 巴布亚新几内亚 · 斐济 · 萨摩亚 · 汤加 · 图瓦卢 · 基里巴斯 · 瓦努阿图'
  }
];

/* 期末考试结构（来自课程 PPT「Final Examination / 期末笔试」） */
COURSE.examInfo = [
  { k: '选择题', v: '学习通题库：Regional Overview、Country Profiles（单选）', tag: '89 题' },
  { k: '判断题', v: '学习通题库：Regional Overview、Country Profiles', tag: '59 题' },
  { k: '词汇题', v: 'Cultural Reading、Words and Expressions、Intercultural Lens and Toolkit', tag: '158 题' },
  { k: '阅读理解', v: '文章来自 Cultural Reading', tag: '6 篇 · 30 题' },
  { k: '案例分析', v: '基于课本相关章节的跨文化沟通案例与分析方法', tag: '18 个案例' }
];

/* 题型元信息 */
COURSE.types = {
  mcq:     { label: '选择题', en: 'Multiple Choice', cls: 'accent' },
  tf:      { label: '判断题', en: 'True / False', cls: 'blue' },
  vocab:   { label: '词汇题', en: 'Vocabulary', cls: 'teal' },
  reading: { label: '阅读理解', en: 'Reading', cls: 'violet' },
  case:    { label: '案例分析', en: 'Case Analysis', cls: 'pink' }
};

/* 期末卷蓝图：100 分，90 分钟 */
COURSE.examBlueprint = {
  minutes: 90,
  sections: [
    { key: 'mcq',     name: '一、选择题', desc: '单选 15 题，每题 2 分', count: 15, single: 15, multi: 0, per: 2 },
    { key: 'tf',      name: '二、判断题', desc: '每题 2 分', count: 10, per: 2 },
    { key: 'vocab',   name: '三、词汇题', desc: '每题 2 分', count: 10, per: 2 },
    { key: 'reading', name: '四、阅读理解', desc: '1 篇文章，5 题，每题 2 分', count: 5, per: 2 },
    { key: 'case',    name: '五、案例分析', desc: '2 题，每题 10 分，对照参考答案自评', count: 2, per: 10 }
  ]
};
