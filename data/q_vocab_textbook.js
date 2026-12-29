/* 词汇题（课本 Words and Expressions 补充 + 自拟拓展）· 88 题
 * Unit 1 +12 / Unit 2 +18 / Unit 3 +20 / Unit 5 +11 / Unit 6 +13 / Unit 9 +14
 * 照片词表覆盖 Unit 1/2/3/5/6；未拍到的词及 Unit 9 为结合课文与 Toolkit 自拟补充。 */
(function () {
  var C = window.COURSE;
  function v(unit, n, word, ph, pos, topic, stem, ans, options, explainZh) {
    var keys = ['A', 'B', 'C', 'D'];
    return {
      id: 'u' + unit + '-v' + (n < 10 ? '0' + n : String(n)),
      unit: unit, type: 'vocab', kind: '词义选择', topic: topic,
      word: word, ph: ph, pos: pos, stem: stem,
      options: options.map(function (o, i) { return { k: keys[i], en: o[0], zh: o[1] }; }),
      answer: [keys[ans]], explainZh: explainZh
    };
  }
  C.qVocab = (C.qVocab || []).concat([
    /* ================= Unit 1 ================= */
    v('1', 13, 'beacon', '/ˈbiːkən/', 'n.', 'Words & Expressions',
      'The word “beacon” in “turning a small market town into a beacon of scholarship” is closest in meaning to ______.', 0, [
        ['a model of excellence that guides or inspires others', '指引他人的典范'],
        ['a warning light on a dangerous coast', '危险海岸上的警示灯'],
        ['a famous religious ceremony', '著名的宗教仪式'],
        ['a narrow street in an old town', '老城里的窄街']
      ], 'beacon 本义是“灯塔”，引申为“典范、引路人”。a beacon of scholarship 指学术典范。'),
    v('1', 14, 'codebreaking', '/ˈkəʊdˌbreɪkɪŋ/', 'n.', 'Words & Expressions',
      'Alan Turing’s “codebreaking work” during the Second World War refers to ______.', 1, [
        ['designing college buildings', '设计学院建筑'],
        ['decoding secret messages and ciphers', '破译密码与密文'],
        ['studying ancient religious texts', '研究古代宗教文本'],
        ['writing Latin mottos', '撰写拉丁文校训']
      ], 'codebreaking 是“密码破译”。图灵在二战期间破译德军密码，并为现代计算机科学奠定基础。'),
    v('1', 15, 'collegiate', '/kəˈliːdʒiət/', 'adj.', 'Words & Expressions',
      'The word “collegiate” in “creating the collegiate system that endures today” means ______.', 2, [
        ['relating to city government', '与市政府有关的'],
        ['based on online courses', '以在线课程为基础的'],
        ['relating to colleges or a college system', '学院制的；与学院有关的'],
        ['connected with medieval trade', '与中世纪贸易有关的']
      ], 'collegiate 意为“学院制的、学院的”。牛津、剑桥的 collegiate system 指由多个自治学院组成的大学体系。'),
    v('1', 16, 'evolutionary', '/ˌiːvəˈluːʃənəri/', 'adj.', 'Words & Expressions',
      'Charles Darwin’s “evolutionary theories” are closest in meaning to theories about ______.', 0, [
        ['gradual development and change over time', '随时间的逐渐发展与演化'],
        ['sudden political revolution', '突发的政治革命'],
        ['fixed religious law', '固定不变的宗教律法'],
        ['the design of medical instruments', '医疗器械的设计']
      ], 'evolutionary 意为“进化的、演化的”，指生物在漫长时间中逐渐变化发展。'),
    v('1', 17, 'formulate', '/ˈfɔːmjuleɪt/', 'v.', 'Words & Expressions',
      'The word “formulated” in “Isaac Newton … formulated the laws of motion and gravity” is closest in meaning to ______.', 3, [
        ['discovered an object by chance', '偶然发现某物'],
        ['imitated another person’s behaviour', '模仿他人的行为'],
        ['divided something into equal parts', '把某物分成等份'],
        ['developed and expressed an idea or law clearly and precisely', '清晰、系统地提出或阐述']
      ], 'formulate 意为“制定；系统阐述”，强调把想法、规律或计划清楚严密地表达出来。'),
    v('1', 18, 'relics', '/ˈrelɪks/', 'n.', 'Words & Expressions',
      'The word “relics” in “living narratives rather than relics” is closest in meaning to ______.', 1, [
        ['newly invented traditions', '新近发明的传统'],
        ['surviving objects or traces from the past', '从过去留存下来的遗物或历史遗存'],
        ['copies of modern documents', '现代文件的副本'],
        ['symbols of future technology', '未来科技的象征']
      ], 'relics 指“遗迹、遗物、历史遗存”。原文说两座城市是仍在延续的故事，而不只是过去的遗存。'),
    v('1', 19, 'theology', '/θiˈɒlədʒi/', 'n.', 'Words & Expressions',
      'The word “theology” in “scholars gathered to teach theology, philosophy, and liberal arts” refers to ______.', 2, [
        ['the study of weather and climate', '天气与气候研究'],
        ['the science of building bridges', '桥梁建造科学'],
        ['the study of religion and religious belief', '神学；宗教与信仰研究'],
        ['the study of ancient trade routes', '古代贸易路线研究']
      ], 'theology 是“神学”。牛津、剑桥早期都承担培养神职人员的任务，所以神学是核心学科之一。'),
    v('1', 20, 'turbulence', '/ˈtɜːbjələns/', 'n.', 'Words & Expressions',
      'The word “turbulence” in “Neither city escaped the wider turbulence of English history” is closest in meaning to ______.', 3, [
        ['a period of calm and stability', '平静稳定的时期'],
        ['a method of teaching languages', '一种语言教学法'],
        ['a style of medieval architecture', '一种中世纪建筑风格'],
        ['a state of great unrest, conflict, or disorder', '动荡、冲突或混乱的状态']
      ], 'turbulence 意为“动荡、混乱”。原文指英国内战等更大的历史动荡也波及了牛津和剑桥。'),
    v('1', 21, 'turn into a beacon of', '/tɜːn ˈɪntə ə ˈbiːkən əv/', 'phrase', 'Words & Expressions',
      'The phrase “turning a small market town into a beacon of scholarship” means ______.', 0, [
        ['making it an outstanding example and centre of learning', '使其成为学术典范与中心'],
        ['turning it into a centre for international trade', '把它变成国际贸易中心'],
        ['making it a place of religious conflict', '让它成为宗教冲突之地'],
        ['turning it into a quiet farming village', '把它变成安静的农业村庄']
      ], 'turn ... into a beacon of 表示“使……成为……的典范”。剑桥原本只是小集镇，后来成为学术重镇。'),
    v('1', 22, 'weather upheavals', '/ˈweðə ʌpˈhiːvlz/', 'phrase', 'Words & Expressions',
      'In “Both cities weathered later upheavals”, the phrase “weather upheavals” means ______.', 1, [
        ['to cause political disorder on purpose', '故意制造政治动乱'],
        ['to survive periods of major change or disorder without being destroyed', '经受住剧烈变动或动荡而存续下来'],
        ['to predict changes in the weather', '预测天气变化'],
        ['to avoid all forms of historical change', '避开一切历史变化']
      ], 'weather 作动词意为“经受住、平安度过”；upheavals 是“剧变、动荡”。这里指两座城市历经动荡仍得以保留。'),
    v('1', 23, 'scholarship', '/ˈskɒləʃɪp/', 'n.', 'Cultural Reading',
      'In “a beacon of scholarship”, the word “scholarship” is closest in meaning to ______.', 2, [
        ['money given to a student to pay for study', '发给学生的奖学金'],
        ['the management of a college', '学院的管理工作'],
        ['serious academic study and the knowledge it produces', '严谨的学术研究与学识'],
        ['the design of university buildings', '大学建筑的设计']
      ], 'scholarship 既有“奖学金”之意，也指“学术、学识”。在 a beacon of scholarship 中取“学术典范”之意。'),
    v('1', 24, 'dispute', '/dɪˈspjuːt/', 'n.', 'Cultural Reading',
      'The word “dispute” in “a group of scholars fled Oxford after a dispute with townsfolk” is closest in meaning to ______.', 3, [
        ['a formal peace agreement', '正式的和平协议'],
        ['a long journey abroad', '漫长的海外旅程'],
        ['a religious ceremony', '宗教仪式'],
        ['a disagreement or argument', '争端；争执']
      ], 'dispute 指“争端、争执”。1209 年学者与牛津镇民发生冲突后出走，随后建立剑桥大学。'),

    /* ================= Unit 2 ================= */
    v('2', 11, 'archival', '/ɑːˈkaɪvəl/', 'adj.', 'Words & Expressions',
      'The word “archival” in “archival footage of anonymous Jewish faces” is closest in meaning to ______.', 0, [
        ['relating to historical records or archives', '档案的；与历史档案有关的'],
        ['relating to modern entertainment', '与现代娱乐有关的'],
        ['based on spoken rumours', '依据口头谣言的'],
        ['connected with medical experiments', '与医学实验有关的']
      ], 'archival 意为“档案的”。archival footage 指从历史档案中保存下来的影像资料。'),
    v('2', 12, 'deprivation', '/ˌdeprəˈveɪʃən/', 'n.', 'Words & Expressions',
      'The word “deprivation” in “life was defined by fear, deprivation, and constant uncertainty” is closest in meaning to ______.', 2, [
        ['great wealth and luxury', '巨额财富与奢华'],
        ['complete freedom of choice', '完全自由的选择'],
        ['a lack of basic necessities or comforts', '基本生活所需或舒适的匮乏'],
        ['strong religious faith', '坚定的宗教信仰']
      ], 'deprivation 指“缺乏、贫困”。华沙犹太人区的居民长期缺乏食物、药品与基本生活条件。'),
    v('2', 13, 'devotion', '/dɪˈvəʊʃən/', 'n.', 'Words & Expressions',
      'The phrase “maternal devotion” is closest in meaning to ______.', 1, [
        ['a mother’s anger and resentment', '母亲的愤怒与怨恨'],
        ['a mother’s deep love, loyalty, and commitment', '母亲深沉的爱、忠诚与奉献'],
        ['a legal agreement between parents', '父母之间的法律协议'],
        ['a lack of interest in one’s child', '对自己孩子缺乏兴趣']
      ], 'devotion 意为“奉献、挚爱、忠诚”。maternal devotion 指母亲为保护孩子不惜冒险的深爱。'),
    v('2', 14, 'discrepancy', '/dɪsˈkrepənsi/', 'n.', 'Words & Expressions',
      'The word “discrepancy” in “a discrepancy in a gravestone date” is closest in meaning to ______.', 3, [
        ['complete agreement between records', '记录之间完全一致'],
        ['a hidden family treasure', '隐藏的家族宝藏'],
        ['a sudden change in weather', '天气的突然变化'],
        ['a difference between facts that should match', '本应一致的事实之间的差异或不符']
      ], 'discrepancy 指“差异、不一致”。墓碑日期与已知信息对不上，成为 Elżbieta 怀疑自己身世的线索。'),
    v('2', 15, 'feldscher', '/ˈfeldʃə(r)/', 'n.', 'Words & Expressions',
      'The word “feldscher” refers to ______.', 0, [
        ['a mid-level medical practitioner in Eastern Europe or the former Soviet system', '东欧或前苏联体系中的中级医务人员、医士'],
        ['a university professor of theology', '大学神学教授'],
        ['a border guard who checks travel passes', '检查通行证的边防人员'],
        ['a farmer who supplies food to labour camps', '向劳动营供应食物的农民']
      ], 'feldscher 是东欧及前苏联医疗体系中的“医士、中级医务人员”。文中 Stanisława 作为 field nurse and midwife 参与救助。'),
    v('2', 16, 'heroism', '/ˈherəʊɪzəm/', 'n.', 'Words & Expressions',
      'The word “heroism” in “acts of quiet yet extraordinary heroism” is closest in meaning to ______.', 2, [
        ['an ordinary daily routine', '普通的日常生活'],
        ['the clever use of humour', '巧妙运用幽默'],
        ['brave and selfless action in difficult or dangerous situations', '困难或危险处境中的勇敢无私行为'],
        ['strict obedience to official rules', '严格遵守官方规定']
      ], 'heroism 意为“英雄行为、英勇”。原文用 quiet heroism 形容救助犹太儿童的人不张扬却非凡的勇气。'),
    v('2', 17, 'narrative', '/ˈnærətɪv/', 'n.', 'Words & Expressions',
      'The word “narrative” in “the narrative upon which her entire identity had been constructed” is closest in meaning to ______.', 1, [
        ['a formal written law', '正式成文法'],
        ['an account or story of connected events', '对一连串事件的叙述或故事'],
        ['a collection of old photographs', '一组旧照片'],
        ['a name given at birth', '出生时取的名字']
      ], 'narrative 意为“叙事、故事”。Elżbieta 一直相信的成长叙事，在 17 岁时被发现自己并非亲生。'),
    v('2', 18, 'perish', '/ˈperɪʃ/', 'v.', 'Words & Expressions',
      'The word “perished” in “Henia Koppel perished in a forced-labor camp in 1943” is closest in meaning to ______.', 3, [
        ['escaped to safety', '逃到安全的地方'],
        ['became famous', '成名'],
        ['forgot her past', '忘记了自己的过去'],
        ['died, especially because of violence, disaster, or harsh conditions', '丧生、死亡（尤指因暴力、灾难或恶劣环境）']
      ], 'perish 是较正式的“丧生、死亡”。Elżbieta 的生母 1943 年在强制劳动营中遇难。'),
    v('2', 19, 'poignant', '/ˈpɔɪnjənt/', 'adj.', 'Words & Expressions',
      'The word “poignant” in “a fragile yet poignant fragment of identity” is closest in meaning to ______.', 0, [
        ['evoking a strong feeling of sadness or tender emotion', '令人辛酸、动容的'],
        ['causing laughter and amusement', '引人发笑的'],
        ['too ordinary to notice', '平凡得不起眼的'],
        ['legally invalid', '法律上无效的']
      ], 'poignant 意为“辛酸的、令人动容的”。刻着名字与生日的银勺，是身世中既脆弱又令人心酸的线索。'),
    v('2', 20, 'restraint', '/rɪˈstreɪnt/', 'n.', 'Words & Expressions',
      'The word “restraint” in “reflected on that moment with quiet restraint” is closest in meaning to ______.', 2, [
        ['open and loud celebration', '公开而喧闹的庆祝'],
        ['a refusal to accept facts', '拒绝接受事实'],
        ['the ability to control one’s emotions or actions', '克制；控制情绪或行为的能力'],
        ['a legal right to property', '合法的财产权']
      ], 'restraint 意为“克制、节制”。quiet restraint 指她回忆痛苦往事时没有失控，而是平静克制地承受。'),
    v('2', 21, 'revelation', '/ˌrevəˈleɪʃən/', 'n.', 'Words & Expressions',
      'The word “revelation” in “That revelation came unexpectedly” refers to ______.', 1, [
        ['a regular family celebration', '固定的家庭庆祝活动'],
        ['a surprising fact made known that was previously hidden', '被揭示的、此前隐藏的真相'],
        ['a false name chosen for safety', '为安全而取的假名'],
        ['a formal decision made in court', '法庭作出的正式裁决']
      ], 'revelation 指“揭露、被揭示的真相”。Elżbieta 在 17 岁时意外得知自己并非母亲亲生。'),
    v('2', 22, 'sedate', '/səˈdeɪt/', 'v.', 'Words & Expressions',
      'The word “sedated” in “The baby, sedated to ensure silence, was placed in a small wooden box” means ______.', 3, [
        ['hidden inside a wooden box', '被藏在木盒里'],
        ['taught to stay quiet', '被训练保持安静'],
        ['carried across a border', '被带过边境'],
        ['given a drug to make her calm or sleepy', '被喂服镇静剂以保持安静或昏睡']
      ], 'sedate 作动词意为“给……服镇静剂、使镇静”。婴儿被镇静以避免哭声暴露，随后被偷运出犹太人区。'),
    v('2', 23, 'smuggle', '/ˈsmʌɡl/', 'v.', 'Words & Expressions',
      'The word “smuggled” in “hidden among bricks as she was smuggled out of the ghetto” is closest in meaning to ______.', 0, [
        ['moved secretly and illegally out of a place', '秘密、非法地偷运出去'],
        ['exchanged openly in a market', '在市场上公开交易'],
        ['buried carefully in a garden', '小心地埋在花园里'],
        ['written clearly on a silver spoon', '清楚地刻在银勺上']
      ], 'smuggle 意为“偷运、走私”。这里指把婴儿藏在砖块间秘密带出犹太人区。'),
    v('2', 24, 'surreal', '/səˈriːəl/', 'adj.', 'Words & Expressions',
      'The word “surreal” is closest in meaning to ______.', 2, [
        ['completely ordinary and realistic', '完全普通而现实的'],
        ['extremely sad and painful', '极其悲伤痛苦的'],
        ['strange and dreamlike, as if not real', '超现实的；奇异如梦的'],
        ['clear and easy to prove', '清楚且容易证明的']
      ], 'surreal 意为“超现实的、梦幻般的”，形容场景奇异得不真实，像发生在梦中。'),
    v('2', 25, 'tangible', '/ˈtændʒəbl/', 'adj.', 'Words & Expressions',
      'The word “tangible” in “no tangible relics beyond that spoon” is closest in meaning to ______.', 1, [
        ['imagined but impossible to prove', '想象出来却无法证明的'],
        ['real and able to be touched or clearly seen', '有形的、可触摸或清楚看见的'],
        ['hidden from everyone', '对所有人隐藏的'],
        ['legally forbidden', '法律禁止的']
      ], 'tangible 意为“有形的、可触摸的”。除了那把银勺，她没有父母留下的其他实物遗物。'),
    v('2', 26, 'at the brink of', '/ət ðə brɪŋk əv/', 'phrase', 'Words & Expressions',
      'The phrase “rescued at the very brink of annihilation” means rescued ______.', 3, [
        ['far away from any danger', '远离一切危险'],
        ['at the start of a long peaceful period', '漫长和平时期的开端'],
        ['in the middle of a celebration', '庆祝活动进行到一半时'],
        ['at the point just before something extreme or fatal happens', '正处于极端或致命灾难即将发生的前一刻']
      ], 'at the brink of 表示“处于……的边缘”，常指灾难、死亡等临界点；brink 与 edge 近义。'),
    v('2', 27, 'spectral', '/ˈspektrəl/', 'adj.', 'Cultural Reading',
      'The word “spectral” in “a fleeting and almost spectral connection between mother and daughter” is closest in meaning to ______.', 0, [
        ['ghostlike and faint, as if belonging to another world', '幽灵般的；虚幻微弱的'],
        ['loud and energetic', '响亮而充满活力的'],
        ['completely solid and practical', '完全实在而务实的'],
        ['cheerful and humorous', '愉快而幽默的']
      ], 'spectral 意为“幽灵般的、虚幻的”。母亲只能通过电话听筒听婴儿咿呀声，这种联系短暂得近乎虚幻。'),
    v('2', 28, 'deportation', '/ˌdiːpɔːˈteɪʃən/', 'n.', 'Cultural Reading',
      'The word “deportations” in “her father had already been killed during the mass deportations of 1942” refers to ______.', 2, [
        ['voluntary return to one’s homeland', '自愿返回故土'],
        ['the official granting of citizenship', '正式授予公民身份'],
        ['the forced removal and transport of people from a place', '将人群强制驱逐并押送他处'],
        ['the secret adoption of an infant', '秘密收养婴儿']
      ], 'deportation 指“驱逐出境、强制遣送”。二战期间大批犹太人被强行驱逐并押往集中营或灭绝营。'),

    /* ================= Unit 3 ================= */
    v('3', 13, 'accessibility', '/əkˌsesəˈbɪləti/', 'n.', 'Words & Expressions',
      'The word “accessibility” in “preserving the accessibility that drew people here” is closest in meaning to ______.', 1, [
        ['the cost of living in a city', '城市的生活成本'],
        ['the quality of being easy to reach, use, or obtain', '易于到达、使用或获得的可及性'],
        ['the speed of population growth', '人口增长速度'],
        ['the design of public transport', '公共交通的设计']
      ], 'accessibility 指“可获得性、便利程度”。原文指卡尔加里试图在扩张的同时保持住房、服务和机会仍较易获得。'),
    v('3', 14, 'ambient', '/ˈæmbiənt/', 'adj.', 'Words & Expressions',
      'The word “ambient” in “the new ambient sound of a city remaking itself” is closest in meaning to ______.', 3, [
        ['coming from a single loud speaker', '来自单个大声公放的'],
        ['belonging to the distant past', '属于遥远过去的'],
        ['created by government policy', '由政府政策创造的'],
        ['relating to the surrounding environment or atmosphere', '周围环境的；弥漫在氛围中的']
      ], 'ambient 意为“周围环境的”。ambient sound 指城市背景中弥漫的各种语言与环境声，构成城市的“声景”。'),
    v('3', 15, 'compounding', '/kəmˈpaʊndɪŋ/', 'adj.', 'Words & Expressions',
      'The word “compounding” in “the compounding social, democratic, and economic advantages of diversity” is closest in meaning to ______.', 0, [
        ['increasing steadily as effects build on one another', '彼此叠加、不断累积的'],
        ['decreasing rapidly after a short time', '短时间内迅速减少的'],
        ['existing only in one isolated area', '只存在于孤立地区的'],
        ['causing immediate and permanent damage', '造成即时永久损害的']
      ], 'compounding 意为“累积的、复合增长的”。多元文化带来的社会、民主与经济优势会相互叠加，像复利一样增长。'),
    v('3', 16, 'consequential', '/ˌkɒnsɪˈkwenʃəl/', 'adj.', 'Words & Expressions',
      'The word “consequential” in “more consequential questions” is closest in meaning to ______.', 2, [
        ['small and unimportant', '微小而不重要的'],
        ['easy to answer without research', '无需研究就能回答的'],
        ['important and likely to have major effects', '影响重大的、后果深远的'],
        ['related only to personal feelings', '只与个人感受有关的']
      ], 'consequential 意为“影响重大的、后果深远的”。卡尔加里人口达到两百万，城市需要回答更有分量的治理问题。'),
    v('3', 17, 'cosmopolitanism', '/ˌkɒzməˈpɒlɪtənɪzəm/', 'n.', 'Words & Expressions',
      'The word “cosmopolitanism” in “a city with supply chains, skilled labour, and everyday cosmopolitanism” refers to ______.', 1, [
        ['a preference for living only among one’s own group', '只愿与本群体生活的倾向'],
        ['an open outlook shaped by many cultures and ways of life', '由多元文化与生活方式塑造的开放世界主义'],
        ['a strict religious rule against travel', '禁止旅行的严格宗教规定'],
        ['a system of local city government', '地方城市治理制度']
      ], 'cosmopolitanism 指“世界主义、 cosmopolitan 多元开放的特质”。日常 cosmopolitanism 体现在多语言、多饮食和多元文化共处。'),
    v('3', 18, 'foreclose', '/fɔːˈkləʊz/', 'v.', 'Words & Expressions',
      'The word “foreclosed” in “housing costs and precarious labour markets have foreclosed dreams of promising futures” is closest in meaning to ______.', 3, [
        ['made something more likely to happen', '使某事更可能发生'],
        ['bought a house at a low price', '低价买下房子'],
        ['protected a dream from failure', '保护梦想不致破灭'],
        ['ruled out or made something impossible', '排除了……的可能性；使……无法实现']
      ], 'foreclose 本义与抵押房产被收回有关，此处引申为“排除……的可能性”。高房价与不稳定就业让年轻人看不到有希望未来的可能。'),
    v('3', 19, 'livable', '/ˈlɪvəbl/', 'adj.', 'Words & Expressions',
      'The word “liveable” in “one of the world’s most liveable cities” is closest in meaning to ______.', 0, [
        ['pleasant and suitable for living in', '宜居的；适合居住的'],
        ['too crowded to live in', '过于拥挤而不适合居住的'],
        ['famous mainly for its nightlife', '主要因夜生活闻名的'],
        ['designed only for tourists', '只为游客设计的']
      ], 'livable / liveable 意为“宜居的”。卡尔加里常被评为全球最宜居城市之一，步道系统与公共空间是重要原因。'),
    v('3', 20, 'metropolitan', '/ˌmetrəˈpɒlɪtən/', 'adj.', 'Words & Expressions',
      'The word “metropolitan” in “regarded with metropolitan ambition” is closest in meaning to ______.', 2, [
        ['relating to small farming villages', '与小型农业村庄有关的'],
        ['relating to ancient religious ceremonies', '与古代宗教仪式有关的'],
        ['relating to a large city and its surrounding area', '大都会的；与大城市及其周边有关的'],
        ['relating to international trade laws', '与国际贸易法律有关的']
      ], 'metropolitan 意为“大都会的”。卡尔加里不再只是“牛仔城”，而展现出大都会的抱负与文化活力。'),
    v('3', 21, 'predate', '/ˌpriːˈdeɪt/', 'v.', 'Words & Expressions',
      'The word “predates” in “whose stewardship of this land long predates the city” is closest in meaning to ______.', 1, [
        ['happened shortly after something else', '在某事之后不久发生'],
        ['existed or happened earlier than something else', '早于……存在或发生'],
        ['marked an important historical date', '标记了重要历史日期'],
        ['protected a place from development', '保护某地免于开发']
      ], 'predate 意为“早于……存在（或发生）”。原住民对这片土地的守护远早于卡尔加里建城。'),
    v('3', 22, 'prohibitively', '/prəˈhɪbɪtɪvli/', 'adv.', 'Words & Expressions',
      'In “Vancouver and Toronto … became prohibitively expensive”, “prohibitively” means ______.', 3, [
        ['at a surprisingly low price', '价格低得惊人地'],
        ['in a way that is legally required', '法律要求地'],
        ['in a careful and affordable way', '谨慎且负担得起地'],
        ['at a cost so high that it prevents people from doing something', '贵得令人望而却步地']
      ], 'prohibitively 意为“高得使人望而却步地”。prohibitively expensive 指房价高到普通人难以承受，从而被排除在外。'),
    v('3', 23, 'scale', '/skeɪl/', 'n.', 'Words & Expressions',
      'The word “scale” in “to absorb transformation in scale” is closest in meaning to ______.', 0, [
        ['the size or extent of something', '规模；程度；范围'],
        ['a tool used for weighing goods', '称量货物的工具'],
        ['a fixed pattern of social behaviour', '固定的社会行为模式'],
        ['a measure of personal income', '个人收入的衡量指标']
      ], 'scale 在这里指“规模、程度”。in scale 表示在人口与城市体量大幅扩张的规模上。'),
    v('3', 24, 'scarcity', '/ˈskeəsəti/', 'n.', 'Words & Expressions',
      'The word “scarcity” in “before those advantages harden into scarcity” is closest in meaning to ______.', 2, [
        ['a plentiful supply of resources', '资源供应充足'],
        ['a rapid increase in population', '人口迅速增长'],
        ['a situation in which something is limited or hard to obtain', '某物有限或难以获得的稀缺状态'],
        ['a fair distribution of wealth', '财富的公平分配']
      ], 'scarcity 意为“稀缺、不足”。原文警告：如果不提前扩容公共能力，今天的便利可能变成明天的资源短缺。'),
    v('3', 25, 'civic imagination', '/ˈsɪvɪk ɪˌmædʒɪˈneɪʃən/', 'n.', 'Words & Expressions',
      'The phrase “civic imagination” refers to ______.', 1, [
        ['the talent for private business investment', '私人商业投资的才能'],
        ['the ability to imagine and plan a better shared public life and city', '设想并规划更好公共生活与城市的公民想象力'],
        ['the memory of a city’s oldest buildings', '对城市最古老建筑的记忆'],
        ['the power of local government to raise taxes', '地方政府征税的权力']
      ], 'civic imagination 指“公民想象力”，即超越眼前利益，设想公共服务、城市空间与共同体如何更好发展的能力。'),
    v('3', 26, 'embed in', '/ɪmˈbed ɪn/', 'phrase', 'Words & Expressions',
      'The phrase “advantages of diversity embedded in how a city works” means the advantages are ______.', 3, [
        ['removed from the city’s daily life', '从城市日常生活中被移除的'],
        ['placed temporarily on the surface', '暂时放在表面的'],
        ['compared with those of another city', '与另一座城市作比较的'],
        ['made an integral part of the way the city functions', '深深嵌入城市运作方式之中、成为其有机组成部分的']
      ], 'embed in 意为“嵌入、融入”。这里指多元文化的红利不是外加装饰，而是嵌入城市运行机制之中。'),
    v('3', 27, 'have something in one’s sights', '/hæv ... ɪn wʌnz saɪts/', 'phrase', 'Words & Expressions',
      'In “Calgary has two million residents in its sights”, the phrase means the city ______.', 0, [
        ['has two million residents as a goal it is aiming to reach', '把达到两百万人口作为目标'],
        ['sees two million residents as a threat to avoid', '把两百万居民视为要回避的威胁'],
        ['has lost interest in attracting new residents', '已经失去吸引新居民的兴趣'],
        ['keeps its population size secret from the public', '对公众隐瞒人口规模']
      ], 'have something in one’s sights 原指“把某物放在瞄准线上”，引申为“以……为目标、志在达到”。'),
    v('3', 28, 'inclusive leadership', '/ɪnˈkluːsɪv ˈliːdəʃɪp/', 'n.', 'Words & Expressions',
      'The phrase “inclusive leadership” is closest in meaning to leadership that ______.', 2, [
        ['gives power only to the oldest residents', '只把权力交给最年长的居民'],
        ['focuses only on economic growth', '只关注经济增长'],
        ['actively involves and serves people from diverse groups', '积极吸纳并服务多元群体的包容型领导'],
        ['avoids consulting experts and research', '避免咨询专家与研究']
      ], 'inclusive leadership 指“包容型领导力”，强调让不同族裔、阶层与背景的人都能参与决策并共享发展机会。'),
    v('3', 29, 'knowledge economy', '/ˈnɒlɪdʒ ɪˈkɒnəmi/', 'n.', 'Words & Expressions',
      'The phrase “knowledge economy” refers to an economy driven mainly by ______.', 1, [
        ['farming, fishing, and mining', '农业、渔业与采矿业'],
        ['research, technology, education, and skilled talent', '研究、技术、教育与技能人才'],
        ['strict limits on higher education', '对高等教育的严格限制'],
        ['tourism and seasonal labour only', '仅靠旅游业与季节性劳动力']
      ], 'knowledge economy 是“知识经济”，依靠知识创新、科技研发、教育和人才，而不是单纯依赖自然资源。'),
    v('3', 30, 'under visible strain', '/ˈʌndə ˈvɪzəbl streɪn/', 'phrase', 'Words & Expressions',
      'The phrase “Transit, schools, and health infrastructure are under visible strain” means these services are ______.', 3, [
        ['receiving more funding than they need', '获得的资金超过需求'],
        ['working better than ever before', '运转得比以往任何时候都好'],
        ['completely free from public demand', '完全没有公众需求压力'],
        ['showing clear signs of pressure and difficulty coping', '明显承受压力、难以应付']
      ], 'under strain 表示“承受压力、吃紧”；visible 强调这种压力已经肉眼可见，如拥挤、排队、设施不足。'),
    v('3', 31, 'retain', '/rɪˈteɪn/', 'v.', 'Cultural Reading',
      'The word “retaining” in “A knowledge economy depends on attracting and retaining talent” is closest in meaning to ______.', 0, [
        ['keeping and continuing to have someone or something', '留住、保持拥有'],
        ['losing something gradually over time', '随着时间逐渐失去'],
        ['replacing something with a newer version', '用新版本替换'],
        ['training someone for only a short period', '只对某人进行短期培训']
      ], 'retain 意为“保留、留住”。吸引人才之后还要留得住，城市才能形成稳定的知识经济。'),
    v('3', 32, 'nurture', '/ˈnɜːtʃə/', 'v.', 'Cultural Reading',
      'The word “nurtures” in “infrastructure that nurtures opportunity” is closest in meaning to ______.', 2, [
        ['prevents something from expanding', '阻止某事物扩展'],
        ['measures the cost of something', '衡量某事物的成本'],
        ['helps something develop and grow', '培育、促进某事物发展'],
        ['ignores something until it disappears', '忽视某事物直到它消失']
      ], 'nurture 意为“培育、滋养、促进成长”。基础设施不是简单存在，而要能持续孕育机会。'),

    /* ================= Unit 5 ================= */
    v('5', 13, 'enclosed', '/ɪnˈkləʊzd/', 'adj.', 'Words & Expressions',
      'In the phrase “an enclosed public venue”, the word “enclosed” is closest in meaning to ______.', 1, [
        ['open to the sky on all sides', '四面露天的'],
        ['surrounded or closed off by walls or barriers', '被墙或围挡围住、封闭的'],
        ['crowded with international visitors', '挤满国际访客的'],
        ['decorated with expensive furniture', '装饰着昂贵家具的']
      ], 'enclosed 意为“围住的、封闭的”。an enclosed public venue 指有墙或边界围合的公共室内/封闭场所，如剧院、礼堂。'),
    v('5', 14, 'frown', '/fraʊn/', 'v.', 'Words & Expressions',
      'The verb “frown” is closest in meaning to ______.', 3, [
        ['to smile warmly to welcome a guest', '热情微笑欢迎客人'],
        ['to raise one’s voice in anger', '愤怒地提高嗓门'],
        ['to nod quickly in agreement', '迅速点头表示同意'],
        ['to move the eyebrows together to show disapproval or worry', '皱眉，表示不赞成或担忧']
      ], 'frown 意为“皱眉、不赞成”。俄罗斯文化中，公开场合皱眉或冷淡的表情不一定代表敌意，但频繁对陌生人微笑也可能被视为不真诚。'),
    v('5', 15, 'genuine', '/ˈdʒenjuɪn/', 'adj.', 'Words & Expressions',
      'The word “genuine” in “smiles among relatives and friends represent genuine warmth and joy” is closest in meaning to ______.', 0, [
        ['real, sincere, and not pretended', '真诚的、真实的、非假装的'],
        ['polite but completely false', '礼貌却完全虚假的'],
        ['exaggerated and showy', '夸张而炫耀的'],
        ['carefully planned for business', '为商业目的精心策划的']
      ], 'genuine 意为“真诚的、真实的”。对亲友的微笑才被视为 genuine warmth，而不是社交表演。'),
    v('5', 16, 'indifference', '/ɪnˈdɪfrəns/', 'n.', 'Words & Expressions',
      'The word “indifference” in “initial remoteness is normal—not indifference” is closest in meaning to ______.', 2, [
        ['strong curiosity and excitement', '强烈的好奇与兴奋'],
        ['hidden anger and hostility', '隐藏的愤怒与敌意'],
        ['a lack of interest, concern, or feeling', '冷漠、不关心、无所谓'],
        ['careful attention to etiquette', '对礼仪的细致关注']
      ], 'indifference 意为“冷漠、漠不关心”。俄罗斯人初识时显得疏远是谨慎评估可信度，而不是对人不感兴趣。'),
    v('5', 17, 'limp', '/lɪmp/', 'adj.', 'Words & Expressions',
      'The word “limp” in the unit’s vocabulary list is closest in meaning to ______.', 1, [
        ['firm, strong, and confident', '坚定有力而自信的'],
        ['soft, weak, and lacking firmness', '轻柔的；软弱无力的'],
        ['rude and aggressive', '粗鲁而咄咄逼人的'],
        ['quick and energetic', '迅速而精力充沛的']
      ], 'limp 作形容词意为“轻柔的、软弱无力的”，如 a limp handshake 指握手软弱无力。注意与动词 limp（跛行）区分。'),
    v('5', 18, 'nuance', '/ˈnjuːɑːns/', 'n.', 'Words & Expressions',
      'The word “nuances” in “Understanding these nuances is key to building strong relationships” is closest in meaning to ______.', 3, [
        ['broad and obvious rules', '宽泛而显而易见的规则'],
        ['strong personal preferences', '强烈的个人偏好'],
        ['formal written agreements', '正式书面协议'],
        ['small but important differences in meaning, feeling, or tone', '意义、情感或语气上的细微差别']
      ], 'nuance 意为“细微差别、微妙之处”。俄罗斯文化规范有许多看似矛盾的地方，理解这些微妙差别是跨文化沟通的关键。'),
    v('5', 19, 'recipient', '/rɪˈsɪpɪənt/', 'n.', 'Words & Expressions',
      'The word “recipient” is closest in meaning to ______.', 0, [
        ['a person who receives something', '接受者、收受方'],
        ['a person who gives a gift', '送礼者'],
        ['a person who sells goods abroad', '向国外销售商品的人'],
        ['a person who studies etiquette', '研究礼仪的人']
      ], 'recipient 意为“接受者、收受方”。在送礼场景中指收到礼物的人，送礼者要顾及 recipient 的感受与文化禁忌。'),
    v('5', 20, 'sarcasm', '/ˈsɑːkæzəm/', 'n.', 'Words & Expressions',
      'The word “sarcasm” is closest in meaning to ______.', 2, [
        ['sincere and modest praise', '真诚而谦逊的赞美'],
        ['a formal expression of gratitude', '正式的感谢表达'],
        ['the use of sharp, ironic words to mock or criticize someone', '用尖刻、反讽的话挖苦或批评他人'],
        ['a polite way of refusing a gift', '礼貌拒绝礼物的方式']
      ], 'sarcasm 意为“挖苦、讽刺”。俄罗斯式幽默常带 dry irony 与 self-deprecation，但刻意的 sarcasm 在关系未建立时容易冒犯对方。'),
    v('5', 21, 'scenario', '/səˈnɑːriəʊ/', 'n.', 'Words & Expressions',
      'The word “scenario” is closest in meaning to ______.', 1, [
        ['a long historical novel', '长篇历史小说'],
        ['a particular situation or sequence of possible events', '特定场景、情形或可能发生的情况'],
        ['a fixed rule of grammar', '固定的语法规则'],
        ['a traditional folk costume', '传统民族服装']
      ], 'scenario 意为“场景、情形、设想的情况”。跨文化案例常要求分析在不同 scenario 下该如何应对。'),
    v('5', 22, 'superstitious', '/ˌsuːpəˈstɪʃəs/', 'adj.', 'Words & Expressions',
      'The word “superstitious” in “avoiding overly expensive, casual, or superstitious presents” is closest in meaning to ______.', 3, [
        ['careful to follow scientific evidence', '严格遵循科学证据的'],
        ['strongly opposed to all traditions', '强烈反对一切传统的'],
        ['generous toward strangers', '对陌生人慷慨的'],
        ['believing that certain actions or signs bring good or bad luck', '迷信的；相信某些行为或征兆会带来吉凶的']
      ], 'superstitious 意为“迷信的”。俄罗斯送礼文化中，双数花、黄花、刀子等都与不吉利的征兆相关，因此要避开 superstitious presents。'),
    v('5', 23, 'temperament', '/ˈtemprəmənt/', 'n.', 'Words & Expressions',
      'The word “temperament” is closest in meaning to ______.', 0, [
        ['a person’s natural character and usual way of feeling or behaving', '性情、气质、性格'],
        ['a temporary physical illness', '暂时性的身体疾病'],
        ['a learned professional skill', '后天习得的职业技能'],
        ['a country’s political system', '一个国家的政治制度']
      ], 'temperament 意为“性情、气质、性格”。原文强调这些文化特征会因地区、年龄、教育和个人 temperament 而不同。'),

    /* ================= Unit 6 ================= */
    v('6', 13, 'addressee', '/ˌædreˈsiː/', 'n.', 'Words & Expressions',
      'The word “addressee” refers to ______.', 2, [
        ['the person who writes or sends a message', '写信或发送信息的人'],
        ['a person who studies family history', '研究家族史的人'],
        ['the person to whom a message or form of address is directed', '信息或称呼所指向的受话者、被称呼者'],
        ['a shop assistant serving customers', '接待顾客的店员']
      ], 'addressee 由 address（称呼、致信）加 -ee（受事者）构成，指“受话者、被称呼者”。韩语敬语形式取决于对话的 addressee。'),
    v('6', 14, 'dictate', '/dɪkˈteɪt/', 'v.', 'Words & Expressions',
      'In “Cultural norms dictate how people address one another”, “dictate” is closest in meaning to ______.', 1, [
        ['suggest something lightly', '轻微地暗示某事'],
        ['determine or control something authoritatively', '决定、支配、规定'],
        ['forbid something completely', '完全禁止某事'],
        ['translate something word for word', '逐字翻译某物']
      ], 'dictate 在这里不是“口述听写”，而是“决定、支配、规定”。年龄与长幼规范决定了韩国人该用哪种称呼与敬语。'),
    v('6', 15, 'impertinent', '/ɪmˈpɜːtɪnənt/', 'adj.', 'Words & Expressions',
      'The adjective “impertinent” is closest in meaning to ______.', 3, [
        ['polite and considerate', '礼貌而体贴的'],
        ['shy and hesitant', '害羞而犹豫的'],
        ['honest and sincere', '诚实而真诚的'],
        ['rude and disrespectful, especially toward someone senior', '不礼貌的、冒失的（尤指对长者）']
      ], 'impertinent 意为“不礼貌的、冒失的”。在东亚语境里，直接问年龄在本国人看来可能是建立关系，在部分西方访客眼中却显得 impertinent。'),
    v('6', 16, 'reckoning', '/ˈrekənɪŋ/', 'n.', 'Cultural Reading',
      'The phrase “Korean age reckoning” refers to ______.', 0, [
        ['a particular way of calculating or counting age', '计算年龄的特定方式'],
        ['a formal apology for a mistake', '对错误的正式道歉'],
        ['a traditional style of cooking', '一种传统烹饪方式'],
        ['a legal ban on an old custom', '对旧习俗的法律禁令']
      ], 'reckoning 意为“计算、算法”。Korean age reckoning 指韩国传统年龄计算法：出生即一岁，每年元旦再加一岁。'),
    v('6', 17, 'deflect', '/dɪˈflekt/', 'v.', 'Cultural Reading',
      'The word “deflect” in “foreigners can answer lightly, deflect with humor, or share only what they are comfortable with” is closest in meaning to ______.', 2, [
        ['answer a question in great detail', '非常详细地回答一个问题'],
        ['repeat a question more loudly', '更大声地重复问题'],
        ['turn a question or comment aside instead of answering it directly', '把问题或话题轻轻拨开、回避正面回答'],
        ['refuse to speak at all', '完全拒绝开口']
      ], 'deflect 本义是“使偏转”，引申为“转移、回避话题”。用幽默把隐私问题带过去，是跨文化沟通中的常见策略。'),
    v('6', 18, 'obligation', '/ˌɒblɪˈɡeɪʃən/', 'n.', 'Cultural Reading',
      'The word “obligations” in “Age is not merely a number; it is a map of mutual obligations” is closest in meaning to ______.', 1, [
        ['personal preferences with no duty', '没有责任的个人偏好'],
        ['duties or responsibilities that one is expected to fulfill', '义务、责任、应尽之事'],
        ['privileges granted only to seniors', '只授予长者的特权'],
        ['a form of polite greeting', '一种礼貌问候']
      ], 'obligation 意为“义务、责任”。年龄在韩国不只是数字，还规定长幼之间相互照顾、尊重与付出的责任关系。'),
    v('6', 19, 'orderly', '/ˈɔːdəli/', 'adj.', 'Cultural Reading',
      'The word “orderly” in “relationships should be orderly and harmonious” is closest in meaning to ______.', 3, [
        ['confused and unpredictable', '混乱而难以预测的'],
        ['based on equal age only', '只按同龄关系建立的'],
        ['free from all social rules', '不受任何社会规则约束的'],
        ['carefully arranged and following accepted rules or order', '有序的、遵循既有秩序与规范的']
      ], 'orderly 意为“有序的、有规矩的”。儒家价值观认为关系应当 orderly and harmonious，长幼有序、各安其位。'),
    v('6', 20, 'casual', '/ˈkæʒuəl/', 'adj.', 'Cultural Reading',
      'The word “casually” in “avoid addressing you too casually or too formally” is closest in meaning to ______.', 0, [
        ['in a relaxed and informal way, without proper formality', '随意地、非正式地（不够讲究礼数）'],
        ['in a strictly formal and ceremonial way', '严格正式且讲究仪式地'],
        ['in a rude and deliberately offensive way', '粗鲁且故意冒犯地'],
        ['in a careful and deeply respectful way', '谨慎且非常尊敬地']
      ], 'casual 意为“随意的、非正式的”。在重视年龄与敬语的东亚文化中，用词过于 casual 可能显得没分寸，过于正式又显得生分。'),
    v('6', 21, 'invasion', '/ɪnˈveɪʒən/', 'n.', 'Cultural Reading',
      'The phrase “an invasion of privacy” is closest in meaning to ______.', 2, [
        ['a polite request for information', '礼貌地询问信息'],
        ['a public celebration of age', '公开庆祝年龄'],
        ['an unwanted intrusion into someone’s private life', '对他人私人生活的不受欢迎侵扰'],
        ['a formal invitation to a family dinner', '正式邀请参加家庭晚宴']
      ], 'invasion 本义是“入侵”，invasion of privacy 指“侵犯隐私”。在韩国问年龄是社交秩序需要，但并不意味着可以无边界追问收入、婚姻等私事。'),
    v('6', 22, 'harmonious', '/hɑːˈməʊniəs/', 'adj.', 'Cultural Reading',
      'The word “harmonious” in “relationships should be orderly and harmonious” is closest in meaning to ______.', 1, [
        ['full of conflict and competition', '充满冲突与竞争的'],
        ['peaceful and working well together', '和谐融洽、彼此协调的'],
        ['strictly ranked by age', '严格按年龄排等级的'],
        ['noisy and disorganized', '喧闹而混乱的']
      ], 'harmonious 意为“和谐的、融洽的”。儒家重视关系和谐，避免让对方失面子或当众难堪。'),
    v('6', 23, 'Confucian', '/kənˈfjuːʃən/', 'adj.', 'Cultural Reading',
      'The phrase “Confucian values” refers to values ______.', 3, [
        ['relating to ancient Greek democracy', '与古希腊民主有关的'],
        ['relating to modern industrial technology', '与现代工业技术有关的'],
        ['relating to Buddhist monastic rules', '与佛教寺院戒律有关的'],
        ['relating to the ideas of Confucius about ethics, family, and social order', '与孔子关于伦理、家庭和社会秩序的儒家思想有关的']
      ], 'Confucian 意为“儒家的、孔子的”。东亚社会的长幼秩序、敬语、孝道与关系和谐都深受儒家价值观影响。'),
    v('6', 24, 'keigo', '/ˈkeɪɡəʊ/', 'n.', 'Cultural Reading',
      'In Japan, “keigo” refers to ______.', 0, [
        ['the system of honorific and polite language in Japanese', '日语的敬语体系'],
        ['the traditional Korean age system', '韩国传统年龄计算法'],
        ['a style of Japanese cooking', '一种日本料理风格'],
        ['a form of Vietnamese family address', '一种越南家庭称呼方式']
      ], 'keigo 是日语“敬語”，包括尊敬语、谦让语和郑重语。年龄与身份会影响该选用哪种敬语形式。'),
    v('6', 25, 'marital status', '/ˈmærɪtl ˈsteɪtəs/', 'n.', 'Cultural Reading',
      'In “questions about age, income, or marital status”, “marital status” refers to ______.', 2, [
        ['a person’s level of education', '一个人的受教育程度'],
        ['a person’s income and savings', '一个人的收入与储蓄'],
        ['whether a person is single, married, divorced, etc.', '一个人的婚姻状况（未婚、已婚、离异等）'],
        ['a person’s job and position', '一个人的工作与职位']
      ], 'marital status 意为“婚姻状况”。在部分东亚国家问婚否是常见寒暄，但年轻人也可能更看重隐私，可用幽默带过。'),

    /* ================= Unit 9 ================= */
    v('9', 13, 'placenta', '/pləˈsentə/', 'n.', 'Cultural Reading',
      'The word “placenta” in “When a baby is born, the whenua (placenta) and the pito (umbilical cord) are returned to the earth” refers to ______.', 1, [
        ['the outer layer of the skin', '皮肤的外层'],
        ['the organ that develops in the womb to nourish a fetus', '胎盘；在子宫中为胎儿提供营养的器官'],
        ['a carved ancestor figure', '雕刻的祖先像'],
        ['a traditional Māori meeting house', '毛利传统会堂']
      ], 'placenta 是“胎盘”。在毛利语中 whenua 同时表示“胎盘”和“土地”，把胎盘埋回土地象征孩子与土地、祖先相连。'),
    v('9', 14, 'umbilical cord', '/ʌmˈbɪlɪkl kɔːd/', 'n.', 'Cultural Reading',
      'The phrase “umbilical cord” in the passage refers to ______.', 3, [
        ['a carved wooden post in a meeting house', '会堂里雕刻的木柱'],
        ['a special burial ground for ancestors', '祖先的专门墓地'],
        ['the Māori name for the sea', '毛利语中“海”的名称'],
        ['the tube connecting a baby to its mother before birth', '脐带；出生前连接胎儿与母体的管道']
      ], 'umbilical cord 是“脐带”，毛利语称 pito。文中 whenua（胎盘）与 pito（脐带）都会被送回大地。'),
    v('9', 15, 'afterbirth', '/ˈɑːftəbɜːθ/', 'n.', 'Cultural Reading',
      'The word “afterbirth” in “Burying the afterbirth in Papatūānuku” refers to ______.', 0, [
        ['the placenta and other tissue expelled after a baby is born', '产后排出的胎盘等组织（胞衣）'],
        ['the first meal given to a newborn', '给新生儿的第一餐'],
        ['a ceremony held before a birth', '出生前举行的仪式'],
        ['the name of a child’s ancestor', '孩子某位祖先的名字']
      ], 'afterbirth 是“胞衣、产后排出物”，包括胎盘和脐带等。文中将 afterbirth 埋入大地母亲 Papatūānuku，表达归属与连接。'),
    v('9', 16, 'ancestral', '/ænˈsestrəl/', 'adj.', 'Cultural Reading',
      'The word “ancestral” in “a special place on the family’s ancestral land” is closest in meaning to ______.', 2, [
        ['newly purchased by the family', '这个家庭新购置的'],
        ['owned by the national government', '归国家政府所有的'],
        ['belonging to or inherited from one’s ancestors', '祖先传下来的、祖辈的'],
        ['related to modern city life', '与现代城市生活有关的']
      ], 'ancestral 意为“祖先的、祖传的”。ancestral land 指家族世代相传的祖地，不只是法律意义上的不动产。'),
    v('9', 17, 'successor', '/səkˈsesə(r)/', 'n.', 'Cultural Reading',
      'The word “successor” in “Her great-grandfather Koro Apirana longs for a male successor” refers to ______.', 1, [
        ['a person who travels across the sea', '渡海旅行的人'],
        ['a person who comes next in a role, title, or line of descent', '继承人、继任者、接班者'],
        ['a leader who rejects all traditions', '拒绝一切传统的领导者'],
        ['a relative from the distant past', '来自遥远过去的亲属']
      ], 'successor 意为“继承人、继任者”。Koro 期待男性继承酋长之位，却难以接受领导力的征兆出现在女孩 Kahu 身上。'),
    v('9', 18, 'domination', '/ˌdɒmɪˈneɪʃən/', 'n.', 'Cultural Reading',
      'The word “domination” in “leadership not as domination but as connection, care, and sacrifice” is closest in meaning to ______.', 3, [
        ['care and sacrifice for a community', '对群体的关怀与牺牲'],
        ['a quiet form of storytelling', '一种安静的叙事方式'],
        ['a respectful greeting to the sea', '对大海的尊敬问候'],
        ['control or power over other people or places', '对他者或地方的支配与控制']
      ], 'domination 意为“支配、控制”。小说把领导力理解为联结、关怀与牺牲，而不是对他人的支配。'),
    v('9', 19, 'sacrifice', '/ˈsækrɪfaɪs/', 'n.', 'Cultural Reading',
      'The word “sacrifice” in “leadership not as domination but as connection, care, and sacrifice” is closest in meaning to ______.', 0, [
        ['the act of giving up something valuable for the sake of others', '为了他人而放弃宝贵事物的牺牲与付出'],
        ['the desire to gain power over others', '获取支配他人权力的欲望'],
        ['a formal agreement between chiefs', '酋长之间的正式协议'],
        ['the memory of an ancient whale', '远古鲸鱼的记忆']
      ], 'sacrifice 意为“牺牲、奉献”。Kahu 潜入海中与鲸鱼沟通、骑鲸出海，体现的是为群体承担风险的领导力。'),
    v('9', 20, 'beach', '/biːtʃ/', 'v.', 'Cultural Reading',
      'The verb “beached” in “An ancient whale, wounded and beached on the shore” means ______.', 2, [
        ['swimming far out to sea', '游向远海'],
        ['carving a figure from wood', '用木头雕刻人像'],
        ['coming onto or being left on the shore from the water', '从水中冲上岸、搁浅在岸边'],
        ['burying something deep in the ground', '把某物深埋地下']
      ], 'beach 常作名词“海滩”，此处作动词，意为“搁浅、冲上岸”。受伤搁浅的鲸鱼成为考验社区是否记得自身责任的契机。'),
    v('9', 21, 'carved', '/kɑːvd/', 'adj.', 'Cultural Reading',
      'The word “carved” in “the carved meeting house” is closest in meaning to ______.', 1, [
        ['built entirely of glass and steel', '完全用玻璃和钢材建造的'],
        ['decorated with shapes or figures cut into wood, stone, etc.', '用木、石等雕刻装饰的'],
        ['painted in bright modern colours', '用鲜亮现代色彩粉刷的'],
        ['destroyed by a storm', '被风暴摧毁的']
      ], 'carved 意为“雕刻的”。毛利会堂（wharenui）内的木雕、脊梁与图案承载祖先谱系和部落历史。'),
    v('9', 22, 'scenery', '/ˈsiːnəri/', 'n.', 'Cultural Reading',
      'In “The whales in the story are not scenery”, the word “scenery” is closest in meaning to ______.', 3, [
        ['important characters who drive the plot', '推动情节的重要角色'],
        ['traditional songs about the sea', '关于大海的传统歌曲'],
        ['religious ceremonies for ancestors', '祭祖仪式'],
        ['natural surroundings seen as a decorative background', '作为装饰性背景的风景、景色']
      ], 'scenery 意为“风景、景色、舞台布景”。原文说鲸鱼不是 scenery，强调它们不是可有可无的背景，而是承载记忆、考验社区的行动者。'),
    v('9', 23, 'kin', '/kɪn/', 'n.', 'Cultural Reading',
      'The word “kin” in “his descendants still greet the sea as kin” is closest in meaning to ______.', 0, [
        ['family members or relatives', '亲属、家人、血亲'],
        ['strangers from another island', '来自另一座岛的陌生人'],
        ['spirits of the wind', '风的精灵'],
        ['owners of a new house', '新房子的主人']
      ], 'kin 是“亲属、血亲”。把大海当作 kin 来问候，说明人与海洋、祖先、鲸鱼之间被视为亲属般的伦理关系。'),
    v('9', 24, 'descendant', '/dɪˈsendənt/', 'n.', 'Cultural Reading',
      'The word “descendants” in “his descendants still greet the sea as kin” refers to ______.', 2, [
        ['people who study ancient whales', '研究远古鲸鱼的人'],
        ['an ancestor who lived long ago', '很久以前生活的祖先'],
        ['people who are descended from a particular ancestor or group', '某位祖先或族群的后裔、后代'],
        ['a leader chosen from another village', '从另一个村庄选出的领袖']
      ], 'descendant 意为“后裔、后代”，与 ancestor（祖先）相对。Paikea 的后代至今仍把大海当亲人问候。'),
    v('9', 25, 'intergenerational', '/ˌɪntəˌdʒenəˈreɪʃənl/', 'adj.', 'Cultural Reading',
      'The word “intergenerational” in “intergenerational responsibility” is closest in meaning to ______.', 1, [
        ['existing within a single family meal', '仅存在于一顿家庭聚餐中的'],
        ['existing or occurring between different generations', '代际的；不同世代之间的'],
        ['existing only between different countries', '只存在于不同国家之间的'],
        ['existing only in modern schools', '只存在于现代学校中的']
      ], 'intergenerational 意为“代际的”。土地守护不只是当代人的事，还涉及对祖先与尚未出生的后代的责任。'),
    v('9', 26, 'burial', '/ˈberiəl/', 'n.', 'Cultural Reading',
      'The word “Burial” in the title “The Burial of the Birth Cord” refers to ______.', 3, [
        ['the celebration of a newborn’s first birthday', '庆祝新生儿第一个生日'],
        ['the building of a carved meeting house', '建造雕刻会堂'],
        ['the journey of a whale across the ocean', '鲸鱼横渡海洋的旅程'],
        ['the act or ceremony of placing something in the ground', '埋葬、安葬（将某物放入土中的行为或仪式）']
      ], 'burial 意为“埋葬、安葬”。标题中的 Burial of the Birth Cord 指把脐带埋入土地这一仪式，象征新生儿与土地和祖先建立联系。')
  ]);
})();
