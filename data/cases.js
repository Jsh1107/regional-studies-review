/* 案例分析：9 个 Blind Box 案例（每单元 A / B / C）—— 矛盾点 · 双方观点 · 适用 tool · 解决方法 */
(function () {
  var C = window.COURSE;
  C.cases = [
    /* ================= Unit 1 ================= */
    {
      id: 'u1-case-a', unit: '1', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'A', context: 'Spain', title: 'The Coffee That Wasn’t a Break', titleZh: '那杯不是“休息”的咖啡',
      story: [
        'Chen Ming, a procurement manager from Shenzhen, visits Valencia to evaluate a potential supplier. At 10:00 a.m., the Spanish director suggests having coffee before discussing business.',
        'Expecting only a short break, Chen becomes impatient as the conversation continues for nearly 40 minutes, focusing on football, local food, and his trip instead of work.',
        'At lunchtime, the director invites Chen to continue talking over a long meal, but Chen declines so that he can finish his report. The next day, the atmosphere is noticeably less relaxed, and no further business opportunities are discussed.',
        'Back in Shenzhen, Chen concludes, “The coffee break was pleasant, but it delayed the meeting and we didn’t achieve much.”'
      ],
      conflict: '时间观与商务节奏的冲突：Chen 把“准时开始、直奔议题、尽快拿到数据”当作专业与效率；西班牙主管把咖啡和长午餐当作建立信任、铺垫合作关系的必要环节。Chen 的着急与拒绝午餐，被对方读作不给面子、不重视关系；第二天氛围变冷、商机不再被提起，正是关系被冷落后的结果。',
      views: [
        { who: 'Chen Ming（中方采购经理）', view: '会议时间宝贵，应先谈正事、拿数据与报价；40 分钟聊足球、美食是浪费时间；午餐会拖延工作，不如回去写完报告。' },
        { who: 'Spanish director（西班牙主管）', view: '先做朋友，再谈生意；喝咖啡、聊生活是了解对方、建立个人信任的方式；午餐是延续对话、深化关系的场合，拒绝午餐等于拒绝关系。' }
      ],
      tool: {
        name: 'Tool 1: Reading the Local Clock ＋ Tool 2: Clarifying Expectations Early',
        why: '先用 Tool 1 识别当地的“多时制/关系优先”节奏（咖啡与长午餐不是低效，而是关系投资）；再用 Tool 2 在行前确认议程、时长与决策方式，避免用自己的单时制期待去套对方。'
      },
      solution: [
        '行前用邮件确认访问目标、议程、大致时长，并询问对方习惯的会面节奏（Tool 2）。',
        '把咖啡与午餐当作“关系投资”而非干扰：参与闲聊，借机了解对方需求、决策链与个人偏好（Tool 1）。',
        '若时间确实紧张，礼貌说明自己当天还要完成报告，提出替代方案（缩短午餐、改约次日正式会谈），而不是直接拒绝。',
        '第二天主动约一次正式会谈，带上问题清单与数据需求，用行动修复关系。',
        '复盘时把“达成协议”与“建立关系”都列为访问目标，并记录对方的决策节奏。'
      ],
      questions: [
        { q: 'Why do you think the Spanish director follows a more polychronic approach to time? How are these different from Chen Ming’s expectations?', a: '西班牙等南欧国家更偏多时制（Hall）：时间灵活、关系优先，会议前先通过咖啡、闲聊建立信任，讨论可以延续到午餐；Chen 来自更偏单时制的商务习惯，期待准时、按议程、一次会议解决议题，因此把闲聊视为拖延。' },
        { q: 'According to the Action Map for Tool 1, did Chen judge the situation too quickly? Which cultural signals did he fail to observe before drawing conclusions?', a: '是。他没有先观察当地的时间节奏与关系信号：主管花时间聊足球、美食、旅行，是在建立信任；午餐邀请是关系升级的信号。Chen 只按“是否谈成业务”判断，忽略了对方的善意与关系铺垫。' }
      ],
      keypoints: '单时制 vs 多时制；关系先行不是不专业；拒绝午餐可能被读作拒绝关系。'
    },
    {
      id: 'u1-case-b', unit: '1', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'B', context: 'France', title: 'The Meeting That Refused to End', titleZh: '停不下来的会议',
      story: [
        'Liu Yan, a project manager from Shanghai, attends a strategy meeting in Paris. The meeting begins exactly on time, but the discussion soon becomes lively. Participants interrupt one another, challenge different proposals, and repeatedly ask “Why?” and “What if we tried another approach?”',
        'After nearly two hours, no final decision has been reached, and the team prefers to continue the discussion at the next meeting.',
        'Liu leaves feeling disappointed and writes in her notes, “The meeting was interesting, but we didn’t accomplish anything.”'
      ],
      conflict: '对“会议产出”的期待不同：Liu 认为会议应按时开始、形成决议、明确分工；法国同事认为会议的价值在于充分辩论、挑战假设、把问题想透，决议可以留到下次再定。冲突的核心是“讨论本身算不算产出”。',
      views: [
        { who: 'Liu Yan（中方项目经理）', view: '会议效率 = 准时 + 有结论 + 可执行；两小时没有决定就是失败，会后应有明确行动项。' },
        { who: 'French colleagues（法方团队）', view: '会议是思想交锋与方案打磨的场所；打断、追问“为什么”“换一种方法呢”是投入与批判性思维；重大决策需要充分辩论，宁可下次再定，也不仓促拍板。' }
      ],
      tool: {
        name: 'Tool 2: Clarifying Expectations Early ＋ Tool 1: Reading the Local Clock',
        why: 'Tool 2 的 Decision-Making / Time 维度：提前说清会议是“形成决议”还是“发散讨论”；Tool 1 的 Meeting Rhythm：理解讨论灵活、议程未必严格执行的会议节奏。'
      },
      solution: [
        '会前发议程时写明“本次期望产出”：哪些议题需要今天形成建议，哪些只需发散讨论（Tool 2）。',
        '会中设置时间盒与“停车场（parking lot）”：暂时无法定论的问题记下来，约定下次讨论时间与负责人。',
        '请主持人每隔一段时间做小结，确认已达成的共识与待决问题，避免“聊得很热闹但没人知道结论”。',
        '会后 24 小时内发纪要：列出决定、待决事项、责任人与截止时间，把讨论转化为可追踪的行动。',
        '心态调整：把充分辩论视为降低决策风险的投资；若确实需要快速决策，提前说明并给出决策截止时间。'
      ],
      questions: [
        { q: 'Why did Liu Yan and her French colleagues have different expectations about the purpose of the meeting?', a: 'Liu 更偏单时制、任务导向，把会议看作“按议程推进并产出决议”的工具；法方团队更重视讨论过程、批判性思辨与方案打磨，认为会议的价值在于把问题辩清楚，而不是当场表决。' },
        { q: 'Looking at the Action Map for Tool 2, why is it important to clarify the purpose of a meeting before it begins?', a: '因为“开会目的”决定参与方式与时间分配：若目标是发散讨论，就不该用“是否当场拍板”来评价；若目标是决策，就应提前给方案、设截止时间。提前澄清能避免双方都觉得自己在浪费时间。' }
      ],
      keypoints: '会议节奏（agenda adherence vs discussion flexibility）；提前澄清决策方式；用纪要收口。'
    },
    {
      id: 'u1-case-c', unit: '1', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'C', context: 'Germany', title: 'Ten Minutes Late', titleZh: '迟到十分钟',
      story: [
        'Wang Hao, an engineer from Beijing, arrives ten minutes late for a project review meeting in Munich because of heavy traffic. Nobody comments on his late arrival, and the meeting continues as planned.',
        'Over the following weeks, however, Wang notices that he is invited to fewer planning meetings and is given fewer responsibilities in important projects. He is quite confused and doesn’t know what is wrong.'
      ],
      conflict: '迟到 10 分钟在 Wang 看来是小事（交通不可控、当场也没人指出）；在德国同事眼中却是可靠性、尊重与专业性的信号。德方不当面批评，而是通过减少邀请与责任来“降低风险”，导致 Wang 收不到明确反馈、不知道问题出在哪里。',
      views: [
        { who: 'Wang Hao（中方工程师）', view: '迟到是因为堵车，而且会上没人说什么，应该不算问题；工作能力才是关键。' },
        { who: 'German colleagues（德方同事/经理）', view: '准时是承诺与专业性的体现（punctuality as a sign of reliability and respect）；迟到说明你不可靠、不尊重他人的时间；不必当面指责，但重要项目需要可靠的人。' }
      ],
      tool: {
        name: 'Tool 3: Respecting the Schedule（Professionalism / Commitment / Respect）',
        why: 'Action Map 明确：守时 = 可靠与尊重的标志 → 提前到达；若延误，第一时间通知他人。Wang 既没有提前预留缓冲，也没有在迟到时通知或致歉，因此被归入“不可靠”。'
      },
      solution: [
        '立即主动向项目经理说明迟到原因并道歉，不找借口，同时提出补救措施（Tool 3）。',
        '之后每次会议提前 5–10 分钟到场，预留交通缓冲；若可能迟到，第一时间电话或邮件通知并给出预计到达时间。',
        '主动约一次一对一沟通，询问对方对可靠性与协作的期望，表达愿意承担更多责任（Tool 2）。',
        '用接下来几周的准时、按截止日期交付、提前预警风险来重建可信度。',
        '复盘：在高单时制文化里，“没被批评”不等于“没问题”；沉默可能只是礼貌，评价已经在发生。'
      ],
      questions: [
        { q: 'Why does Wang Hao assume the problem has already been forgotten after nobody mentioned his late arrival?', a: '因为在他的经验里，迟到若重要通常会当场被指出；没人提就说明过去了。但在德国职场，当面批评被避免，迟到会被默默记入“可靠性”判断，并通过后续安排体现。' },
        { q: 'According to the Action Map for Tool 3, what actions should Wang Hao take to rebuild his colleagues’ confidence in his reliability?', a: '提前到场；无法避免延误时第一时间通知；严格按承诺完成交付；出现风险尽早沟通；并主动与经理确认期待，用持续行动而非口头解释重建信任。' }
      ],
      keypoints: '准时 = 可靠性信号；沉默不等于接受；修复靠行动与提前沟通。'
    },

    /* ================= Unit 2 ================= */
    {
      id: 'u2-case-a', unit: '2', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'A', context: 'Poland', title: 'The Landlord Who Would Not Smile', titleZh: '不笑的房东',
      story: [
        'Amir, an international student from Egypt, rents a room from Marta, a Polish landlord in Kraków. On moving day, Amir brings her a small gift and says warmly, “We are like family now.” Marta thanks him but does not smile. Instead, she gives him a printed list of house rules, including kitchen rules, payment dates, and quiet hours.',
        'Amir feels uncomfortable. A month later, he pays the rent two days late. Marta leaves a note on his door: “Rent is late. Pay today.” Amir becomes even more upset and starts thinking about moving out.'
      ],
      conflict: '关系建立方式的冲突：Amir 用礼物与“我们像家人”的热情来拉近关系，期待温暖回应；Marta 保持礼貌距离，用书面规则和明确提醒来管理租赁关系。双方都把对方的行为解读为不友好：Amir 觉得 Marta 冷漠，Marta 则可能认为 Amir 不守约定、把客气当随便。',
      views: [
        { who: 'Amir（埃及留学生）', view: '送礼、说“我们像家人”是表达善意、建立信任的方式；房东不笑、给规则清单很冷淡；晚两天交租只是小事，不该被贴条催缴。' },
        { who: 'Marta（波兰房东）', view: '礼貌但保持边界；先把规则、付款日、安静时间写清楚，能避免日后误会；迟交两天就应明确提醒，这关乎可靠与契约，不是针对个人。' }
      ],
      tool: {
        name: 'Tool 1: Navigating Boundaries and Gradual Trust Building（Action Map: Managing Slow-Paced Trust）',
        why: 'Tool 1 的三个维度正好对应：Boundaries（清晰规则与角色边界，不过快强求亲近）、Pacing（给关系自然发展的时间）、Credibility（靠守时与兑现承诺建立可信度，而非热情言辞）。'
      },
      solution: [
        'Amir 先为迟交房租道歉并立即补交，承认这影响了信任（Credibility）。',
        '保留礼物与热情，但不把“送礼”当作可以突破规则的筹码。',
        '主动阅读并确认规则清单，就厨房使用、付款方式等提问，显示尊重边界（Boundaries）。',
        '给关系发展留时间（Pacing）：从“房东—租客”的可靠合作开始，再逐渐熟悉。',
        '双方可约定固定付款提醒（如每月提前 2 天短信），把可能的摩擦变成流程。'
      ],
      questions: [
        { q: 'How does Amir’s assumption of immediate warmth conflict with Marta’s historical-adaptive preference for strict institutional boundaries?', a: 'Amir 期待“热情—家人式”的快速亲近；Marta 的沟通习惯更偏边界清晰、规则先行、慢热型信任（与东欧历史经验中重视规则、谨慎对待陌生人有关）。Amir 把规则清单读作冷漠，Marta 把迟交读作不可靠，双方都按自己的框架解释对方。' },
        { q: 'In the Action Map for Tool 1, is Marta’s note a sign of personal hostility, or is it a practical measure of credibility?', a: '更应理解为务实提醒（credibility）：她在明确“迟交需立即补交”的规则，而不是攻击 Amir 个人。若 Amir 按时付款并遵守约定，关系反而可能逐步回暖。' }
      ],
      keypoints: '慢热型信任：先边界、再节奏、后可信度；热情不等于亲密，规则不等于敌意。'
    },
    {
      id: 'u2-case-b', unit: '2', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'B', context: 'Lithuania', title: 'The Professor’s One-Line Feedback', titleZh: '教授的一行反馈',
      story: [
        'Hoa, a Vietnamese PhD student, sends a draft chapter to her Lithuanian supervisor, Dr. Jankauskas. He replies with a very short email: “This is not good enough. Rewrite. See me Thursday.”',
        'There is no greeting, no praise, and no explanation. Hoa feels hurt and tells a friend, “He must hate my work.”'
      ],
      conflict: '反馈方式的冲突：Hoa 把“没有寒暄、没有表扬、直接否定”解读为人身否定甚至敌意；立陶宛导师按高直接度（high-directness）反馈习惯，只谈作品问题与下一步安排，不用情绪缓冲包裹。信息在任务层面很清楚，在关系层面被误读。',
      views: [
        { who: 'Hoa（越南博士生）', view: '好的反馈应先肯定、再委婉提出；“not good enough”太伤人，而且没有解释，说明导师不喜欢我或我的研究。' },
        { who: 'Dr. Jankauskas（立陶宛导师）', view: '反馈针对草稿而非个人；直接指出“不够好、重写、周四见”是高效、诚实、尊重彼此时间；具体意见会在周四面谈时给出，邮件不需要客套。' }
      ],
      tool: {
        name: 'Tool 2: Embracing Directness for Professional Respect（Action Map: Navigating High-Directness Feedback）',
        why: 'Tool 2 三个维度：Feedback Style（先关注任务与信息，不只看情绪语气）、Disagreement（用追问了解依据，而不是防御或往心里去）、Wording（自己给反馈时清楚、简洁、尊重）。'
      },
      solution: [
        '先做“任务/情绪分离”：把邮件读作“草稿未达标 + 周四面谈”，不要等同于“导师讨厌我”（Tool 2）。',
        '周四面谈时带具体问题清单：哪些章节不够好？标准是什么？需要补哪些数据或文献？下一步截止时间？（Ask follow-up questions instead of reacting defensively）',
        '回复邮件简洁专业：“Thank you. I will revise the chapter and bring specific questions on Thursday.”',
        '之后主动在邮件里列出修改要点与仍不确定之处，用清晰、任务导向的措辞沟通。',
        '若长期只有否定没有具体标准，可礼貌请求书面评分标准或范例。'
      ],
      questions: [
        { q: 'Using Tool 2, explain how Dr. Jankauskas’s blunt wording is connected to task-oriented academic respect rather than personal dislike.', a: '在北欧/东欧的高直接度语境里，把问题直说被视为诚实、清晰、效率和对对方能力的尊重——相信对方能承受真实评价并改进。它指向草稿而非人格，且他约了周四面谈，说明愿意投入时间指导。' },
        { q: 'How can Hoa shift her perspective from an emotional reaction to an objective analysis of the task?', a: '把注意力从“语气”转到“任务信息”：需要重写、需要面谈；再用追问把模糊评价具体化为可执行标准（哪里不好、改到什么程度、截止时间），把情绪能量转化为修改行动。' }
      ],
      keypoints: '高直接度反馈 ≠ 敌意；先问“哪里、为什么、怎么改”；用任务语言回应。'
    },
    {
      id: 'u2-case-c', unit: '2', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'C', context: 'Finland', title: 'The Meeting That Stalled', titleZh: '卡住的会谈',
      story: [
        'A Korean food export company meets online with a Finnish organic farm cooperative. During the meeting, the Korean manager, Mr. Park, gives an enthusiastic presentation. He says things like “We will build a beautiful future together” and “Our companies will become true partners and friends.”',
        'The Finnish manager, Elina, listens quietly and takes notes. Finally, Mr. Park asks if they can sign an agreement soon. Elina replies: “No. The proposal is too emotional and we cannot sign an agreement soon. Please send data on delivery timelines, failure rates, and supplier references.”',
        'Mr. Park feels embarrassed. He thinks Elina is cold and impossible to satisfy.'
      ],
      conflict: '说服逻辑与沟通风格的冲突：Mr. Park 用热情、愿景与关系语言推动合作；Elina 用证据、数据、风险与精确性评估提案。Elina 的安静记笔记不是冷漠，而是审慎倾听；“too emotional”的直白评价让 Park 感到丢面子。',
      views: [
        { who: 'Mr. Park（韩国经理）', view: '先建立热情与信任、描绘共同愿景，是合作的良好开端；对方不回应热情、当场说“No”、还要一堆数据，显得冷淡、不给面子、难以满足。' },
        { who: 'Elina（芬兰经理）', view: '提案需要可验证的事实——交付时间表、失败率、供应商推荐；“too emotional”表示缺少可评估信息，不是否定人；数据齐备前不能签协议；安静是为了认真听和记。' }
      ],
      tool: {
        name: 'Tool 3: Persuading with Evidence and Reserved Communication（＋ Tool 2 的高直接度视角）',
        why: '北欧职业语境中，说服依赖实证证据、精确与谦逊，而非情绪化热情；沉默与停顿是审慎倾听。用 Tool 3 准备数据、时间线、风险与可验证承诺；用 Tool 2 把“No”理解为需要更多信息的任务反馈。'
      },
      solution: [
        'Mr. Park 不必把“No”和“too emotional”当作对人或合作的拒绝，先问清对方需要哪些数据与评估标准（Tool 2）。',
        '会后 48 小时内发送结构化资料包：交付时间表、历史失败率/质量记录、供应商推荐与案例、风险与应对方案、可量化承诺（Tool 3）。',
        '调整演示方式：保留愿景但压缩情绪化表达，用数据、时间线与试点方案支撑。',
        '尊重对方的沉默与停顿，留出思考时间，不急于要求当场签约；可提议先做小批量试单。',
        'Elina 一方也可把“数据要求”写成清单并说明评估流程，减少对方的不确定感。'
      ],
      questions: [
        { q: 'Based on the Action Map for Tool 3, how did Mr. Park misinterpret Elina’s quiet note-taking and reserved conversational pacing?', a: '他把安静、少回应、不当场热情表态读作冷漠或否定；在北欧沟通风格中，安静记笔记、放慢节奏、少打断恰恰表示认真倾听与审慎评估。' },
        { q: 'Why does Elina reject emotional relationship-building language in favor of empirical risk assessments?', a: '在北欧职业语境中，提案要靠事实、时间表、风险与现实承诺来评估；情绪化语言无法替代可验证证据，贸然签约风险太高。她否定的是“证据不足的提案”，不是 Park 本人。' }
      ],
      keypoints: '证据型说服 vs 热情型说服；沉默 ≠ 拒绝；把“No”拆成“需要什么”。'
    },

    /* ================= Unit 3 ================= */
    {
      id: 'u3-case-a', unit: '3', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'A', context: 'Canada', title: 'Who Deserves the Credit?', titleZh: '功劳该归谁',
      story: [
        'A multicultural student team at a Canadian university is asked to design a sustainable transportation proposal for a city innovation competition. The team includes undergraduate students from Canada, China, Germany, India, South Korea, and Brazil.',
        'After winning first prize, Professor Johnson congratulates the team and asks each member to briefly describe their own contribution. Andy Lee says, “This award belongs to all of us. Everyone worked equally hard.”',
        'Later, Professor Johnson tells Andy privately that he missed an important opportunity to demonstrate leadership and professional competence. Andy feels very disappointed. He says, “I thought I was showing humility and respect for my teammates.”'
      ],
      conflict: '“归功”的意义冲突：Andy 用“奖项属于大家”表达谦逊与团队精神；教授与北美职场/学术规范期待“清晰说明个人贡献”，把回避个人贡献解读为缺乏自信、领导力与专业能力。同一句话在两种文化框架下意义相反。',
      views: [
        { who: 'Andy Lee（团队成员，受集体主义/谦逊价值观影响）', view: '奖项属于大家，强调自己会显得抢功、不尊重队友；谦逊是美德，团队和谐比个人表现更重要。' },
        { who: 'Professor Johnson（加拿大教授）', view: '说明自己的具体贡献不是自夸，而是专业责任与可评估性（accountability）；回避个人贡献会让评审/雇主无法判断你的能力，也错失展示领导力的机会；同时应肯定队友。' }
      ],
      tool: {
        name: 'Tool 1: Making Your Contribution Visible（＋ Intercultural Lens: Individualism vs. Collectivism）',
        why: 'Tool 1 的 Action Map：团队展示 → Individual Accountability → 明确说出自己的角色，同时认可队友。个体主义文化把“说清贡献”视为专业责任；集体主义文化更强调谦逊与群体和谐——两种取向都合理，但需要按场景切换表达方式。'
      },
      solution: [
        '用“具体贡献 + 感谢队友”的句式：先说清自己负责的部分与成果（如“我负责路线建模与数据分析，完成了……”），再肯定团队（Tool 1）。',
        '在团队展示中按“角色—行动—结果”结构呈现个人贡献，并明确他人贡献，避免抢功。',
        '准备 2–3 个可量化例子（数据、时长、成果），用于面试、评奖或绩效评估。',
        '教授可提前给出评价标准，说明“个人贡献陈述”的规则，让多元背景学生都有准备。',
        '团队可约定展示分工，让每人都有可见的负责模块。'
      ],
      questions: [
        { q: 'Did Professor Johnson misunderstand Andy Lee’s intention, or did Andy misunderstand Professor Johnson’s expectations? Why?', a: '与其说是谁“误解”，不如说是两套文化脚本的错位：Andy 按集体主义/谦逊脚本行动，以为归功集体就是尊重；教授按北美专业规范评价，期待个人贡献可见（accountability）。双方都按自己的逻辑行事，需要的是把隐含期待说清楚。' },
        { q: 'According to Hofstede’s theory of individualism vs. collectivism, how might students from different countries react differently in Northern American academic and professional settings? How can people demonstrate individual achievement without diminishing teamwork?', a: '来自更偏个体主义文化的学生更习惯直接陈述个人成果；来自更偏集体主义文化的学生可能先强调团队、回避自我突出。兼顾的方式是“具体说清自己的角色与成果，同时具体肯定他人的贡献”，让个人可见与团队合作同时成立。' }
      ],
      keypoints: '谦逊 ≠ 隐身；可见的贡献陈述 = 专业责任；先具体后感谢。'
    },
    {
      id: 'u3-case-b', unit: '3', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'B', context: 'The United States', title: 'The Quiet Student', titleZh: '安静的学生',
      story: [
        'Maria Abdollahi from the Middle East begins her first semester as a graduate student at an American university. Before every seminar, she carefully completes all the assigned readings, prepares detailed notes, and listens attentively to every speaker.',
        'During class discussions, however, she rarely volunteers her opinions unless the professor comments directly. At the end of the semester, her professor comments, “Your written work is excellent, but I would like to see you participate more actively in class discussions.”',
        'Maria is surprised. She believes that attentive listening demonstrates respect and serious learning, while speaking too often may interrupt others or appear arrogant. Several American classmates explain that they often speak while still developing their ideas because discussion itself is part of the learning process.'
      ],
      conflict: '“参与”的定义冲突：Maria 认为认真听、少打断、准备充分后再发言是尊重与认真学习；美国教授和同学把课堂发言视为参与、批判性思维与学习本身的一部分，沉默可能被读作不投入、没准备或不自信。教授的评语针对参与方式，而非写作能力。',
      views: [
        { who: 'Maria（中东研究生）', view: '安静听讲、做足笔记是尊重老师和同学；频繁发言容易打断别人、显得自大；没想成熟就不该随便说。' },
        { who: 'Professor & American classmates（美方师生）', view: '课堂讨论是共同建构知识的过程，边想边说很正常；主动提问、表达观点、礼貌挑战是投入与批判性思维的标志；不发言让老师无法评估你的理解。' }
      ],
      tool: {
        name: 'Tool 2: Voicing Your Ideas with Confidence（Action Map: Engaging in Active Participation）',
        why: 'Action Map 三维度：Classroom Discussion → Active Participation → 即使与别人不同也说出观点；Team Meeting → Idea Exchange → 提建议、提问题；Problem-Solving → Critical Thinking → 清楚解释推理。'
      },
      solution: [
        '给自己设“每节课至少发言一次”的小目标：提问、补充例子、或说“我从阅读中注意到……”都算参与（Tool 2）。',
        '课前准备 1–2 个发言点或问题，降低临场压力。',
        '接受“边想边说”：可用“我还在形成想法，但初步看……”这类句式，不必等答案完美。',
        '与教授沟通自己的文化习惯，询问参与评分标准，把隐含期待问清楚（Tool 2）。',
        '课后主动参与小组讨论或 office hours，逐步增加可见度；教授也可提供书面提问、小组讨论等多种参与方式。'
      ],
      questions: [
        { q: 'Why does Maria see her silence as respectful while her professor sees it as a lack of engagement?', a: 'Maria 的框架里，倾听是尊重、发言需谨慎；教授与同学的框架里，讨论是学习过程本身，发言是投入与批判性思维的证据。同一行为（沉默）在两套文化期待中被赋予不同含义。' },
        { q: 'According to Tool 2, what steps can Maria take to participate more actively without feeling that she is interrupting others?', a: '课前准备发言点；每节课设一个小目标（提问或补充）；用“我还在形成想法”式句式降低完美主义压力；先在小班/office hours 练习；把发言理解为贡献视角而非打断别人。' }
      ],
      keypoints: '沉默在北美课堂 ≠ 尊重；参与是学习的一部分；用“准备 + 小步发言”降低门槛。'
    },
    {
      id: 'u3-case-c', unit: '3', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'C', context: 'The United States', title: 'Friendly, but Professional', titleZh: '友好，但专业',
      story: [
        'A Mexican employee, Juanita Ordonez, has recently joined a technology company in Seattle. After successfully completing several collaborative projects, her manager, Michael Cruise, says during a performance review, “You’ve done excellent work this year. I’d like you to choose which project you would like to lead next.”',
        'Instead of deciding, Juanita asks, “Which project do you think I should choose?” Mr. Cruise replies, “Whichever interests you most.” Later, Mr. Cruise comments that Juanita seems hesitant to take initiative and make independent decisions.',
        'Juanita feels frustrated because she believes that asking for Mr. Cruise’s advice shows professionalism and respect. As they develop a friendly working relationship, Juanita privately asks whether her salary could be increased in recognition of her contributions. Mr. Cruise politely reviews the company’s formal performance review process rather than having an informal conversation. Juanita feels disappointed, believing that Mr. Cruise is distant despite their friendly relationship, while the manager believes he is treating all employees fairly by following established procedures.'
      ],
      conflict: '“尊重”与“亲近”的边界冲突：Juanita 用“征求上级意见”表达尊重与专业，用“私下询问”表达信任与亲近；Michael 期待员工自主决策（autonomy），并把薪酬、晋升等事务视为必须走正式程序（formal procedures）的议题，私人交情不能替代制度。双方都觉得自己在按“正确方式”行事，却互相失望。',
      views: [
        { who: 'Juanita Ordonez（墨西哥员工）', view: '向上司请教“你觉得我该选哪个项目”是尊重、谦逊、专业；和经理关系友好，私下问加薪是自然的、基于信任的沟通。' },
        { who: 'Michael Cruise（美国经理）', view: '给你选择项目就是信任你能独立决定，反复问“我该选哪个”显得缺乏主动性与独立决策；薪酬与晋升属于公司正式绩效流程，必须一视同仁按制度办，友好不等于可以私下处理。' }
      ],
      tool: {
        name: 'Tool 3: Respecting Space and Autonomy（Action Map: Balancing Autonomy and Respect）＋ Tool 1',
        why: 'Tool 3 三维度：Work Decision → Individual Autonomy → 鼓励每个人独立做决定；Daily Communication → Personal Boundaries → 避免妄加假设；First Meeting → Privacy Respect。Tool 1 则提醒：把贡献变得可见，为正式评估积累依据。'
      },
      solution: [
        '面对“你选哪个项目”：先自己列出 2–3 个选项的利弊与兴趣，再带着倾向去问“我倾向 A，因为……你觉得呢？”，展示独立判断而非把决定推给上司（Tool 3）。',
        '把加薪诉求放进正式绩效评估：提前整理贡献清单、数据与成果，按流程提出（Tool 1 + Tool 3）。',
        '保持友好但尊重边界：日常可聊兴趣、体育等中性话题，避免默认收入、年龄、家庭等私人议题。',
        '经理可更明确说明“为什么让你自己选”以及薪酬流程，减少误解。',
        '双方在“友好关系”与“制度公平”之间找平衡：关系好 ≠ 规则可以变通。'
      ],
      questions: [
        { q: 'Why does Juanita see her friendly bond with Mr. Cruise as a proper chance to ask for a pay raise, while Mr. Cruise insists on the company’s formal performance review process?', a: 'Juanita 把私人信任与职业事务连在一起，认为关系好就可以私下谈；Michael 受北美职业规范影响，把薪酬视为需要透明、公平、可比较的制度议题，私下答应会对其他员工不公平。' },
        { q: 'What different understandings of professionalism and fairness are reflected in this interaction? How can employees build positive personal relationships with colleagues and supervisors while maintaining appropriate professional boundaries in multicultural workplaces?', a: 'Juanita 的专业性包含尊重权威与维护关系；Michael 的专业性强调自主决策、透明标准与程序公平。员工可以在日常保持友善与好奇，但把决策、薪酬、晋升等放回正式渠道，并用可量化成果支撑诉求；经理则应把期待与流程讲清楚，避免让“友好”被误读为“可以通融”。' }
      ],
      keypoints: '自主决策是期待，不是冷漠；友好关系 ≠ 制度例外；用“选项 + 理由”请教，用正式流程谈薪酬。'
    }
  ];
})();
