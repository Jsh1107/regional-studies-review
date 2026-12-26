/* 阅读理解：Cultural Reading 三篇文章 · 每篇 5 题，共 15 题 */
(function () {
  var C = window.COURSE;
  C.qReading = [
    /* ---------- Unit 1: Oxford vs. Cambridge ---------- */
    {
      id: 'u1-r01', unit: '1', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '1',
      title: 'What does the author suggest by saying the two cities’ stories are “intertwined with the shaping of knowledge itself”?',
      stem: 'What does the author suggest by saying that the two cities’ stories are “intertwined with the shaping of knowledge itself”?',
      options: [
        { k: 'A', en: 'Both cities have followed exactly the same academic path.', zh: '两座城市走过了完全相同的学术道路' },
        { k: 'B', en: 'Both played a central role in the development of learning while keeping their own distinct identities.', zh: '两者都在知识发展中扮演核心角色，又各自保持独特气质' },
        { k: 'C', en: 'Neither city has changed since the Middle Ages.', zh: '两座城市自中世纪以来从未改变' },
        { k: 'D', en: 'Their histories are no longer studied by modern scholars.', zh: '现代学者已不再研究它们的历史' }
      ],
      answer: ['B'],
      explainZh: '第一段说两城故事与“知识本身的塑造”交织，但“each city retains its own distinct voice”——既有共同塑造，又各自保留独特声音。'
    },
    {
      id: 'u1-r02', unit: '1', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '1',
      title: 'When did Oxford’s university begin to take shape?',
      stem: 'According to paragraph 2, when did Oxford’s university begin to take shape?',
      options: [
        { k: 'A', en: 'In the early 11th century', zh: '11 世纪初' },
        { k: 'B', en: 'In the late 12th century', zh: '12 世纪末' },
        { k: 'C', en: 'In 1209', zh: '1209 年' },
        { k: 'D', en: 'In the 1260s', zh: '13 世纪 60 年代' }
      ],
      answer: ['B'],
      explainZh: '第二段明确说 Oxford emerged first, “its university taking shape in the late 12th century”。1260 年代是第一批学院建立的时间；1209 年是剑桥起源。'
    },
    {
      id: 'u1-r03', unit: '1', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '1',
      title: 'Why did a group of scholars leave Oxford in 1209?',
      stem: 'Why did a group of scholars leave Oxford in 1209?',
      options: [
        { k: 'A', en: 'They were expelled for refusing to teach theology.', zh: '他们因拒绝教授神学而被驱逐' },
        { k: 'B', en: 'They fled after a dispute with townsfolk and founded their own place of study by the River Cam.', zh: '他们与当地居民发生争执后离开，在康河畔建立了自己的学府' },
        { k: 'C', en: 'They wanted to establish colleges in London.', zh: '他们想去伦敦建立学院' },
        { k: 'D', en: 'They were invited by the king to move to Cambridge.', zh: '他们应国王邀请迁往剑桥' }
      ],
      answer: ['B'],
      explainZh: '第三段：a group of scholars fled Oxford after a dispute with townsfolk and sought refuge by the River Cam. There, they founded their own place of study.'
    },
    {
      id: 'u1-r04', unit: '1', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '1',
      title: 'Which figure is NOT associated with Cambridge in the passage?',
      stem: 'Which of the following is NOT mentioned as a figure associated with Cambridge?',
      options: [
        { k: 'A', en: 'Isaac Newton', zh: '艾萨克·牛顿' },
        { k: 'B', en: 'Charles Darwin', zh: '查尔斯·达尔文' },
        { k: 'C', en: 'Alan Turing', zh: '艾伦·图灵' },
        { k: 'D', en: 'Howard Florey', zh: '霍华德·弗洛里' }
      ],
      answer: ['D'],
      explainZh: '第六段列出的剑桥人物是 Newton、Darwin、Turing；Howard Florey 在第七段属于牛津（把青霉素变成可用药物）。'
    },
    {
      id: 'u1-r05', unit: '1', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '1',
      title: 'What is the main message of the passage?',
      stem: 'What is the main message of the passage?',
      options: [
        { k: 'A', en: 'Oxford is older and therefore more important than Cambridge.', zh: '牛津更古老，因此比剑桥更重要' },
        { k: 'B', en: 'The two universities’ history shows both continuity and continual adaptation, with tradition and innovation coexisting.', zh: '两校历史既体现延续性，也不断调适，传统与创新并存' },
        { k: 'C', en: 'The Industrial Revolution destroyed both historic centers.', zh: '工业革命摧毁了两座历史名城' },
        { k: 'D', en: 'Women’s colleges were founded before the Reformation.', zh: '女子学院在宗教改革前就已建立' }
      ],
      answer: ['B'],
      explainZh: '全文既写学院制、礼拜堂、拉丁格言的延续，也写宗教改革、科学革命、女子学院与“continual adaptation”，结尾说两校是“living records … where the past continues to inspire new generations”。'
    },

    /* ---------- Unit 2: In the Name of Both Her Mothers ---------- */
    {
      id: 'u2-r01', unit: '2', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '2',
      title: 'Why is “Elżbieta” called a “final, delicate trace left behind by Henia Koppel”?',
      stem: 'Why does the author describe “Elżbieta” as “a final, delicate trace left behind by Henia Koppel”?',
      options: [
        { k: 'A', en: 'Because the name was given by her foster mother Stanisława.', zh: '因为这是养母 Stanisława 取的名字' },
        { k: 'B', en: 'Because it derived from the Hebrew name Elisheva given by her biological mother—a last link to her lost family.', zh: '因为它源自生母取的希伯来名 Elisheva，是她与失散家庭最后的联系' },
        { k: 'C', en: 'Because it was engraved on the silver spoon by her father.', zh: '因为这是父亲刻在银勺上的名字' },
        { k: 'D', en: 'Because it was a common name in the Warsaw Ghetto.', zh: '因为这是华沙隔都里的常见名字' }
      ],
      answer: ['B'],
      explainZh: '第一段：Elżbieta 并非她一直以为的昵称，而是源自希伯来名 Elisheva，是生母 Henia Koppel 留下的“最后的、细微的痕迹”。'
    },
    {
      id: 'u2-r02', unit: '2', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '2',
      title: 'How was the infant Elżbieta smuggled out of the Warsaw Ghetto?',
      stem: 'How was the infant Elżbieta smuggled out of the Warsaw Ghetto?',
      options: [
        { k: 'A', en: 'She was carried out openly by a German officer.', zh: '她被一名德国军官公开抱出' },
        { k: 'B', en: 'Sedated and placed in a small wooden box with holes, she was hidden among bricks and taken out with a silver spoon.', zh: '她被喂了镇静剂，放进扎了透气孔的小木箱，藏在砖块间被带出，随身带一把银勺' },
        { k: 'C', en: 'She was sent out by train with a group of other children.', zh: '她和其他孩子一起坐火车离开' },
        { k: 'D', en: 'She was hidden inside a nurse’s uniform.', zh: '她被藏在护士制服里' }
      ],
      answer: ['B'],
      explainZh: '第二段细节：婴儿被 sedated（镇静）以保证安静，放进扎孔的小木箱，藏在砖块中被偷运出隔都；随身只有一把刻着名字和出生日期的银勺。'
    },
    {
      id: 'u2-r03', unit: '2', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '2',
      title: 'What does the silver spoon most probably symbolize?',
      stem: 'What does the silver spoon most probably symbolize in the story?',
      options: [
        { k: 'A', en: 'The wealth of Elżbieta’s biological family.', zh: '生母家庭的财富' },
        { k: 'B', en: 'A fragile but precious piece of identity meant to preserve her name and origins.', zh: '一份脆弱却珍贵的身份碎片，用来保存她的名字与来历' },
        { k: 'C', en: 'The kindness of the nanny Janina Peciak.', zh: '保姆 Janina Peciak 的善意' },
        { k: 'D', en: 'The power of the German occupation authorities.', zh: '德国占领当局的权力' }
      ],
      answer: ['B'],
      explainZh: '第二段称银勺为“a fragile yet poignant fragment of identity intended to endure where everything else might be erased”。'
    },
    {
      id: 'u2-r04', unit: '2', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '2',
      title: 'What can be inferred about Stanisława Bussoldowa from paragraph 6?',
      stem: 'What can be inferred about Stanisława Bussoldowa from paragraph 6?',
      options: [
        { k: 'A', en: 'She was a young widow with no children of her own.', zh: '她是个没有孩子的年轻寡妇' },
        { k: 'B', en: 'She was already in her sixties and devoted herself to raising Elżbieta with steadfast love and protection.', zh: '她已六十多岁，仍全心抚养 Elżbieta，给她坚定的爱与保护' },
        { k: 'C', en: 'She told Elżbieta the truth when the child was still a baby.', zh: '她在孩子还是婴儿时就告诉了她真相' },
        { k: 'D', en: 'She worked as a teacher in the Warsaw Ghetto.', zh: '她在华沙隔都当老师' }
      ],
      answer: ['B'],
      explainZh: '第六段：Bussoldowa 接手婴儿时已六十多岁，是个寡妇，亲生孩子已长大；她仍全心抚养 Elżbieta，并在战时与战后刻意保护她免受残酷现实伤害。'
    },
    {
      id: 'u2-r05', unit: '2', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '2',
      title: 'What is the main idea of the passage?',
      stem: 'What is the main idea of the passage?',
      options: [
        { k: 'A', en: 'It explains how to trace family history through public archives.', zh: '介绍如何通过公共档案追溯家族史' },
        { k: 'B', en: 'It tells how Elżbieta discovered her hidden origins, revealing both the tragedy of the Holocaust and the love and courage that saved her.', zh: '讲述 Elżbieta 发现身世之谜，既揭示大屠杀的悲剧，也展现拯救她的爱与勇气' },
        { k: 'C', en: 'It describes the daily routine of a midwife during the war.', zh: '描述战时助产士的日常工作' },
        { k: 'D', en: 'It argues that family secrets should never be kept.', zh: '论证家庭秘密绝不应被保留' }
      ],
      answer: ['B'],
      explainZh: '全文围绕 Elżbieta 17 岁发现身世展开：华沙隔都、生母的牺牲、养母与救助者的勇气，以及“两位母亲”的爱。'
    },

    /* ---------- Unit 3: The Pluralism Dividend ---------- */
    {
      id: 'u3-r01', unit: '3', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '3',
      title: 'What does “the pluralism dividend” refer to?',
      stem: 'What does “the pluralism dividend” refer to in the passage?',
      options: [
        { k: 'A', en: 'The money the city earns from immigrants’ taxes.', zh: '城市从移民税收中获得的钱' },
        { k: 'B', en: 'The compounding social, democratic, and economic advantages of diversity embedded in how a city works.', zh: '多元性嵌入城市运转方式后带来的社会、民主与经济复合优势' },
        { k: 'C', en: 'The profits of the oil and beef industries in Cowtown.', zh: '“牛镇”石油与牛肉产业的利润' },
        { k: 'D', en: 'The high housing costs in Vancouver and Toronto.', zh: '温哥华与多伦多的高房价' }
      ],
      answer: ['B'],
      explainZh: '第三段直接给出定义：the pluralism dividend: the compounding social, democratic, and economic advantages of diversity embedded in how a city works.'
    },
    {
      id: 'u3-r02', unit: '3', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '3',
      title: 'Why is Calgary an attractive pull for younger Canadians?',
      stem: 'According to paragraph 4, why is Calgary an attractive pull for younger Canadians?',
      options: [
        { k: 'A', en: 'Because it has the world’s highest concentration of AI researchers.', zh: '因为这里聚集了世界最多的 AI 研究者' },
        { k: 'B', en: 'Because its relative affordability contrasts with provinces where housing costs and precarious labour markets have foreclosed their dreams.', zh: '因为相比房价高、就业不稳的省份，这里相对可负担' },
        { k: 'C', en: 'Because it offers free university education.', zh: '因为提供免费大学教育' },
        { k: 'D', en: 'Because it has the largest urban trail network in the world.', zh: '因为拥有世界最大的城市步道网络' }
      ],
      answer: ['B'],
      explainZh: '第四段：年轻加拿大人离开那些“housing costs and precarious labour markets have foreclosed dreams of promising futures”的省份；Calgary’s relative affordability is an attractive pull.'
    },
    {
      id: 'u3-r03', unit: '3', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '3',
      title: 'What role do immigrant entrepreneurs play in Calgary’s economy?',
      stem: 'What role do immigrant entrepreneurs play in Calgary’s economy, according to paragraph 5?',
      options: [
        { k: 'A', en: 'They mostly work in the oil and beef industries.', zh: '他们大多在石油和牛肉行业工作' },
        { k: 'B', en: 'They start businesses at higher rates, enlarge the pool of job creators, and extend the city’s commercial reach through diaspora networks.', zh: '他们创业率更高，扩大雇主群体，并通过侨民网络拓展城市商业触角' },
        { k: 'C', en: 'They rely on government trade policies to find overseas markets.', zh: '他们依赖政府贸易政策开拓海外市场' },
        { k: 'D', en: 'They mainly compete with Canadian-born workers for jobs.', zh: '他们主要与本土出生者争抢工作' }
      ],
      answer: ['B'],
      explainZh: '第五段：Immigrants start businesses at higher rates… enlarge not only the labour force but the pool of job creators；diaspora networks 带来贸易政策无法复制的经济联系。'
    },
    {
      id: 'u3-r04', unit: '3', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '3',
      title: 'What concern does the author raise about the city’s growth?',
      stem: 'What concern does the author raise about the city’s growth?',
      options: [
        { k: 'A', en: 'Too many immigrants are leaving Calgary.', zh: '太多移民正在离开卡尔加里' },
        { k: 'B', en: 'Rising housing costs and strained transit, schools, and health infrastructure may threaten affordability and the knowledge economy.', zh: '房价上涨与公交、学校、医疗设施承压，可能威胁可负担性与知识经济' },
        { k: 'C', en: 'The city has lost its oil and beef industries.', zh: '城市失去了石油和牛肉产业' },
        { k: 'D', en: 'Fewer restaurants and festivals are attracting visitors.', zh: '吸引游客的餐厅和节庆变少了' }
      ],
      answer: ['B'],
      explainZh: '第六、七段：人才优势不会自己维持；住房成本涨得比收入快，公交、学校与医疗基础设施明显吃紧，制度拖延的代价上升。'
    },
    {
      id: 'u3-r05', unit: '3', type: 'reading', kind: '阅读理解', topic: 'Cultural Reading', passage: '3',
      title: 'What is the author’s attitude toward Calgary’s future?',
      stem: 'What is the author’s attitude toward Calgary’s future?',
      options: [
        { k: 'A', en: 'Completely pessimistic—the city has already lost its chance.', zh: '完全悲观——城市已经失去机会' },
        { k: 'B', en: 'Indifferent—the future depends on the federal government only.', zh: '漠不关心——未来只取决于联邦政府' },
        { k: 'C', en: 'Hopeful but conditional—whether the gains endure depends on institutions, infrastructure, and inclusive leadership.', zh: '抱有希望但有条件——红利能否持续取决于制度、基础设施与包容性领导' },
        { k: 'D', en: 'Overconfident—growth will solve all problems automatically.', zh: '盲目乐观——增长会自动解决所有问题' }
      ],
      answer: ['C'],
      explainZh: '最后两段：Whether these gains endure will depend on institutions that widen access, infrastructure that nurtures opportunity, and inclusive leadership…；结尾用“the question is whether…”保留条件。'
    }
  ];
})();
