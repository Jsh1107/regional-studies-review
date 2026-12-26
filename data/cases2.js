/* 案例分析（补充）：Unit 5 / 6 / 9 的 Blind Box 案例 · 每单元 A/B/C 共 9 个 */
(function () {
  var C = window.COURSE;
  C.cases = (C.cases || []).concat([
    /* ================= Unit 5 ================= */
    {
      id: 'u5-case-a', unit: '5', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'A', context: 'Russia', title: 'The Rushed Business Negotiation in Russia', titleZh: '急于求成的俄罗斯谈判',
      story: [
        'A Chinese tech enterprise plans cross-border cooperation with a local Russian company on digital economy projects. The Chinese team fully prepares detailed PPTs, statistical data reports, and complete profit forecast plans.',
        'At their first formal negotiation meeting, the Chinese manager immediately launches an intensive project introduction and repeatedly pushes to confirm the cooperation framework and finalize the signing time within one week. The team firmly believes that high working efficiency and transparent profit prospects can quickly win the partner’s trust.',
        'Nevertheless, the Russian negotiation team remains highly reserved throughout the meeting, deliberately avoids substantive commitment and key replies, and the overall negotiation quickly falls into stagnation with no effective progress.'
      ],
      conflict: '交易效率 vs 关系型信任：中方把“准备充分、效率高、利润透明”当作诚意与实力，认为应该尽快敲定合作；俄方把“先了解对方为人、建立个人信任与长期关系”当作合作前提。中方一上来就密集介绍、催着签约，反而被俄方读成“急于成交、只在乎交易”，于是更加保留，不给出实质承诺。',
      views: [
        { who: '中方经理', view: '我们方案完整、数据透明、效率高，应该能快速赢得信任，一周内签约；对方一直不表态，是不是没有诚意或在拖延？' },
        { who: '俄方谈判团队', view: '第一次见面就催着签约，说明对方把合作当成一次性交易、不够可靠；我们需要时间了解对方的为人与长期合作意愿，在建立信任之前不做实质承诺是审慎。' }
      ],
      tool: {
        name: 'Tool 1: Trust-Building and Relational Prioritization（Action Map: Cultivating Sincere, Long-Term Relational Trust）',
        why: '俄罗斯商务文化属于高语境、关系型信任：先建立个人关系与可信度，再谈合同细节。Tool 1 提醒把“关系优先于交易”“待客与耐心”“持续兑现承诺”放在议程前面。'
      },
      solution: [
        '调整首次会面的目标：不是签约，而是建立联系、了解对方关切与决策方式。',
        '会前通过邮件或熟人做初步接触，见面时留出寒暄与互相介绍的时间，适度准备小礼物（不送刀、不送偶数黄花）。',
        '少讲 PPT、多问问题：对方的长期目标、决策流程、对合作风险的顾虑，让对方先表达。',
        '明确表达长期合作意愿（We value the long-term partnership rather than a one-time transaction），不设“一周签约”的最后期限。',
        '会后保持稳定跟进、先兑现几个小承诺，用行动累积可信度；等关系建立后再安排高层会面、按层级推进。'
      ],
      questions: [
        { q: 'Why does excessive pursuit of transaction efficiency easily become a distrust signal in traditional Russian business culture?', a: '在俄罗斯传统商务文化里，信任先于交易：急于成交会让对方怀疑你只想做一次性生意、不了解也不尊重当地节奏；高权力距离与高语境下，对方不会直接说“不”，而是用沉默、不表态来保留判断。' },
        { q: 'How can international practitioners balance project execution efficiency and relational trust-building in Eurasian cross-border cooperation?', a: '把“关系建设”写进项目计划：首访定位于建立信任，后续再谈细节；设定内部里程碑但对外不催促；用持续兑现承诺证明可靠；把效率体现在方案质量与交付上，而不是体现在催对方表态上。' }
      ],
      keypoints: '先建信任再谈合同；催签约 = 不可靠信号；沉默与不表态是一种保留。'
    },
    {
      id: 'u5-case-b', unit: '5', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'B', context: 'Kazakhstan', title: 'The Overly Direct Opinion in a Kazakhstan Seminar', titleZh: '哈萨克斯坦研讨会上的“过于直接”',
      story: [
        'A Japanese undergraduate attends an international academic seminar held in Kazakhstan. During group academic discussions, the student identifies obvious deficiencies in a local peer’s research perspective.',
        'He directly interrupts the discussion and comments bluntly: “Your idea is not comprehensive enough and has obvious loopholes. My method is more scientific and effective.”',
        'Despite the professionalism of his core academic viewpoint, his abrupt expression makes all the local participants fall into silence. The subsequent group interaction becomes extremely distant, rigid, and awkward, hindering further academic communication.'
      ],
      conflict: '“学术批评”与“不给面子”的冲突：日本学生认为自己在做客观、专业的学术批评；当地参与者把当众打断、直白否定读作羞辱与对抗，于是沉默、疏远。观点可能没错，但表达方式破坏了关系与沟通氛围。',
      views: [
        { who: '日本学生', view: '学术讨论就该直说问题；我的方法确实更科学、更有效，指出漏洞是对研究负责。' },
        { who: '哈萨克斯坦与会者', view: '当众打断并说“你的想法有明显漏洞”是不给面子、不尊重人；即使观点有道理，也应该用更委婉、私下、建设性的方式提出；沉默既是抗议，也是自我保护。' }
      ],
      tool: {
        name: 'Tool 2: Staying Formal, Modest and Non-Confrontational（Action Map: Practicing Formal, Modest, and Low-Confrontation Communication）',
        why: '中亚属于高权力距离、高语境、重面子与和谐的社会。Tool 2 建议：称呼与措辞正式、观点表达谦逊留有余地、分歧私下委婉提出，避免公开对抗。'
      },
      solution: [
        '先肯定对方研究视角的价值：I really appreciate your insightful research perspective.',
        '用“补充”而不是“否定”的方式提出：I have some supplementary thoughts for your reference.',
        '用提问代替断言：How might this method handle…? 把“你错了”变成“我们一起看看这个问题”。',
        '私下或会后单独交流，避免当众让对方下不来台；若必须公开点评，先征得主持人或对方同意。',
        '把“我的方法更科学”改为“我们可以进一步讨论、一起改进这项研究”，让批评变成合作议题。'
      ],
      questions: [
        { q: 'What is the essential cultural difference between objective “academic criticism” and offensive “rude negation” in Central Asian social contexts?', a: '在低语境、学术训练里，批评针对观点本身，越直接越显专业；在中亚高语境、重面子与和谐的社会里，当众否定会被理解为人身冒犯与关系破坏。区别不在内容是否客观，而在场合、对象与措辞是否给对方留了面子。' },
        { q: 'How can overseas students maintain rigorous academic professionalism while respecting local harmonious relational culture?', a: '保持学术标准，但改变表达路径：先肯定—再提问—用“补充”措辞—私下沟通—把争议变成“共同改进研究”的合作议题。' }
      ],
      keypoints: '观点正确 ≠ 表达得当；先肯定、用提问、私下谈；学术严谨与给面子可以兼得。'
    },
    {
      id: 'u5-case-c', unit: '5', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'C', context: 'Turkmenistan', title: 'The Casual Comment in Turkmenistan Exchange Visit', titleZh: '土库曼斯坦交流访问中的“随口一说”',
      story: [
        'During a student exchange visit in Turkmenistan, a Chinese participant joins a welcome dinner hosted by local teachers and a senior professor. Wanting to make conversation, the student casually remarks on the country’s political system and makes a joking comparison with China.',
        'The table falls silent. The senior professor stiffens, and the host politely changes the topic. The rest of the evening is friendly but noticeably more formal, and the student is puzzled: “I was only making a casual comment—why did everyone become so serious?”',
        'Later, the Chinese team leader explains that in a society that values hierarchy and state stability, offhand political remarks—especially from a young guest to senior hosts—are easily heard as disrespectful and inappropriate.'
      ],
      conflict: '“随口一说”与“场合、身份、分寸”的冲突：中国学生以为在饭桌上开个玩笑、点评几句政治体制是活跃气氛；东道主（尤其是年长教授）把年轻客人对政治体制的随意评论视为不尊重长辈、不尊重国家制度。学生忽略了“对谁说、在什么场合说”的等级与制度敏感性。',
      views: [
        { who: '中国学生', view: '只是随口聊聊、开个玩笑，想拉近距离；没想到大家突然沉默，是不是他们太敏感？' },
        { who: '土库曼斯坦东道主 / 资深教授', view: '年轻客人当着长辈的面随意评论政治体制，是失礼、缺乏分寸；在重视等级与国家稳定的社会，这类话题应避免，至少不该由晚辈在公开场合提起。' }
      ],
      tool: {
        name: 'Tool 3: Respecting Hierarchy, State Stability, and Local Institutions（Action Map: Abiding by Hierarchical and Institutional Norms）',
        why: 'Tool 3 的三条：Hierarchy（按层级沟通，尊重长辈与上级）、State Stability（重视秩序、稳定与政府权威，避免敏感政治话题）、Local Institutions（尊重当地制度与程序）。学生的“随口一说”同时触碰了前两条。'
      },
      solution: [
        '当场察觉气氛变化，礼貌致歉或顺着主人的话题转开，不辩解“我只是开玩笑”。',
        '事后请带队老师或翻译帮忙向主人表达歉意，说明自己无意冒犯、愿意了解当地习俗。',
        '公开场合避免评论当地政治、宗教与民族议题；不确定时以提问、请教文化为主，而不是发表判断。',
        '多聊对方引以为豪的文化、历史、饮食与家庭，把话题放在安全、正向的领域。',
        '按层级交往：与长辈、教授交流时用尊称、先听后说；重要场合请团队负责人先发言。'
      ],
      questions: [
        { q: 'Why did the student’s casual political comment upset the hosts even though it was meant as friendly small talk?', a: '在高权力距离、重视国家稳定的社会，政治体制不是饭桌上的轻松话题；由年轻客人当着资深教授的面评论，更容易被读作不尊重长辈与不尊重国家制度。玩笑的“意图”不能抵消场合与身份的“效果”。' },
        { q: 'How can a young exchange participant handle a situation like this after realizing the mistake?', a: '当场停止辩解、顺势转话题；事后真诚道歉并说明愿意学习当地习俗；之后在公开场合避开政治、宗教等敏感话题，用请教与倾听代替评判，用行动修复印象。' }
      ],
      keypoints: '饭桌不是所有话题都能聊；对长辈与主人要留分寸；触碰敏感话题后先致歉、再学习。'
    },

    /* ================= Unit 6 ================= */
    {
      id: 'u6-case-a', unit: '6', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'A', context: 'The Republic of Korea', title: 'The Nod That Wasn’t a Yes', titleZh: '点头不等于同意',
      story: [
        'Ryan, an American startup founder, pitches a logistics partnership with a Seoul-based firm. Throughout his presentation, the Head of Partnerships, Mr. Han, nods frequently and says “ne, ne” (“yes, yes”). Encouraged, Ryan assumes the deal is essentially agreed and begins discussing the contract timeline.',
        'Mr. Han’s nodding becomes less frequent, and a junior staff member beside him glances down at her notes. Mr. Han says, “We will look into the details further.” Ryan interprets this as a routine step before signing and sends a draft contract that evening.',
        'A week passes without a reply. When Ryan follows up, Mr. Han’s assistant explains politely that “the team is still discussing internally”.'
      ],
      conflict: '字面理解 vs 高语境信号：Ryan 把点头和 “ne, ne” 当作“同意合作”，把 “We will look into the details further” 当作签约前的例行步骤；在韩国沟通里，点头与 “ne” 常常只表示“我在听、我明白你的意思”，含糊的“再研究一下”则可能是礼貌的保留或拒绝。Ryan 没读懂房间里逐渐变冷的气氛与年轻职员低头看笔记的信号。',
      views: [
        { who: 'Ryan（美国创业者）', view: '对方一直点头说“是”，还说要进一步研究细节，说明合作基本谈成了；我按流程发合同草稿，是高效的表现。' },
        { who: 'Mr. Han（韩方合作负责人）', view: '点头和“ne”是礼貌倾听，不代表承诺；我们还需要内部讨论，直接发合同草稿让我们很为难；只能让助理礼貌地说“团队还在内部讨论”。' }
      ],
      tool: {
        name: 'Tool 1: Hearing the Message Behind the Words（Action Map: Reading Context and Atmosphere）',
        why: 'Tool 1 提醒：语气与迟疑、沉默或转移话题、礼貌回应都是信号。含糊的“再研究”不等于同意；气氛变冷、对方减少点头、下属低头看笔记，都在提示“先停一停”。'
      },
      solution: [
        '不要把点头和 “ne, ne” 当作承诺；先确认对方的意思：“Just to make sure I understand—are you comfortable moving to a contract discussion, or would your team prefer more time?”',
        '听到 “We will look into the details further” 时，把它理解为“需要内部讨论”，主动问清下一步、时间表与还需要哪些材料。',
        '观察气氛：对方点头减少、身体后倾、下属低头看笔记、话题被转开，都是“暂停推进”的信号。',
        '不要在当天就发合同草稿施压；可以先发一封简短的感谢与要点总结，等对方回复。',
        '之后用低压力方式跟进：Thank you for taking the time to consider our proposal. Is there any additional data we could prepare in the meantime?'
      ],
      questions: [
        { q: 'In Korean communication, nunchi—the ability to read unspoken feelings, hierarchy, and timing in a social situation—often matters more than the literal meaning of the words exchanged. How did Ryan’s literal interpretation of “ne, ne” and the nodding cause him to overlook what the room’s changing atmosphere and the junior staff member’s reaction were actually communicating?', a: 'Ryan 只按字面把 “ne, ne” 当“同意”，忽略了 nunchi 的层面：Mr. Han 的点头逐渐减少、年轻职员低头看笔记，说明团队并不准备当场承诺，甚至对推进速度感到不安。字面信号与气氛信号相反时，高语境沟通更看重后者。' },
        { q: 'Referring to the Action Map for Tool 1, what might Mr. Han’s statement “we will look into the details further” actually be communicating? How does sending a draft contract immediately make Ryan appear to lack nunchi, rather than simply be seen as efficient?', a: '这句话更像“我们还需要内部研究，现在不能承诺”，是委婉的缓兵或保留；Ryan 当天就发合同草稿，等于无视对方的迟疑与内部流程，在韩方看来不是高效，而是不懂察言观色、急于施压。' }
      ],
      keypoints: '点头 ≠ 同意；“再研究一下”常是委婉保留；读空气比听字面更重要。'
    },
    {
      id: 'u6-case-b', unit: '6', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'B', context: 'Vietnam', title: 'The Proposal Nobody Rejected', titleZh: '没人反对的提案',
      story: [
        'Mr. Chen, a Chinese regional director overseeing a joint venture, presents a plan to shift a Hanoi-based team’s workflow to a new project management tool, arguing it will save time. The team lead, Anh, listens carefully and says, “That’s an interesting direction. May I ask how it would work for tasks that need quick approval from several people?”',
        'Mr. Chen explains, and Anh nods, then adds, “I see. Perhaps for now we could pilot it with one smaller team first, and keep the current system running alongside it?” Mr. Chen, taking this as general agreement with a minor detail, tells his headquarters the new tool has been approved companywide.',
        'Weeks later, adoption slows down; most of the team has quietly continued using the old system, and Anh mentions that “the pilot is still ongoing, so we haven’t rolled it out further yet.”'
      ],
      conflict: '“没人反对”被当成“同意”：Anh 从头到尾没有说方案不好，而是用提问（多级审批怎么处理？）和建议（先小范围试点、新旧并行）来表达顾虑；Mr. Chen 把这种委婉表达当作“总体同意 + 小调整”，并向总部宣布全面推行。结果是团队用“继续试点”的方式软性抵制。',
      views: [
        { who: 'Mr. Chen（中方区域总监）', view: '会上没人反对，Anh 还提出先小范围试点，说明大家基本同意；我向总部汇报“已批准全面推行”，是顺势推进。' },
        { who: 'Anh（河内团队负责人）', view: '直接说“不”会让总监下不来台；我用提问说明多级审批的顾虑，用“先试点、新旧并行”提示风险，其实是在说“现在还不能全面推”。' }
      ],
      tool: {
        name: 'Tool 2: Protecting Face and Dignity（Action Map: Managing Face and Dignity）',
        why: 'Anh 的做法正是 Tool 2 的“给面子”策略：不当众否定，用提问、部分同意、替代方案把真实顾虑说出来。同时也要用 Tool 1 听懂言外之意：没有明确说“可以全面推”，就不算同意。'
      },
      solution: [
        '不要把“没有反对”当作“同意”；听到提问与“先试点”，要追问：“What would need to be true for the full rollout to feel ready?”',
        '向总部汇报前，先与 Anh 单独确认：“I want to make sure I understood your suggestion correctly. Are you comfortable with a companywide rollout, or do you see the pilot as a test first?”',
        '尊重对方“给面子”的表达方式，但把决策点说清楚：哪些是已同意的，哪些还需要验证。',
        '按 Anh 的建议先小范围试点，设定评估指标与复盘时间，再决定是否推广。',
        '鼓励直接反馈：Please tell me if there’s a concern I’m missing. 让对方知道说出顾虑是安全的。'
      ],
      questions: [
        { q: 'Anh never said the plan was a bad idea. Looking at the Action Map for Tool 2, what is Anh really doing when she asks about tasks that need approval from several people, and then suggests trying the new system on a small scale while keeping the old one running? How does this let her raise a real concern without contradicting Mr. Chen directly?', a: 'Anh 在用“提问 + 替代方案”护住对方面子：提问点出多级审批这一实际风险，试点建议则把“我担心全面推行会出问题”包装成稳妥的推进方式；既表达了顾虑，又没有当众否定总监。' },
        { q: 'Mr. Chen interpreted Anh’s suggestion as agreement with a small adjustment rather than a substantive objection, and announced company-wide approval on that basis. What in Anh’s phrasing and pacing might have signaled that the plan was not yet settled, and what should Mr. Chen have done differently before reporting the decision to headquarters?', a: '信号包括：“interesting direction”而非“good plan”、用提问代替赞同、“Perhaps for now…pilot…first”、强调“keep the current system running alongside it”。“Perhaps / for now / first”都是留有余地的词。Mr. Chen 应先私下确认对方是否真的同意全面推广、把试点当验证而非走过场，再向总部汇报。' }
      ],
      keypoints: '没人反对 ≠ 同意；提问与“先试点”常是委婉的顾虑；汇报前先确认。'
    },
    {
      id: 'u6-case-c', unit: '6', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'C', context: 'Japan', title: 'The Gift That Was Never Opened', titleZh: '从未被拆开的礼物',
      story: [
        'Priya, an exchange student from India, spends a semester with a host family in Osaka. On her last day, she gives her host mother, Mrs. Tanaka, a wrapped gift and says, “Please open it now—I want to see your reaction!”',
        'Mrs. Tanaka smiles warmly, thanks her, and sets the gift aside unopened, saying that she will “treasure it later”. Priya feels quietly hurt and wonders whether her gift was unwelcome.',
        'Several weeks later, when Priya’s mother visits and offers Mrs. Tanaka a small thank-you gift, Mrs. Tanaka politely refuses twice, saying, “No, please, it’s too much”—before accepting it on the third offer. Confused by the refusal, Priya’s mother almost withdraws the gift altogether.'
      ],
      conflict: '“拆礼物”与“收礼物”的礼节冲突：Priya 期待当场拆开、看到惊喜反应，认为不拆就是不喜欢；在日本，当场拆礼物可能显得贪心、急于看东西，主人常先郑重收下、稍后再看，以示珍惜。Priya 妈妈送礼时，Mrs. Tanaka 的两次推辞是“远虑（enryo）”的客套，不是拒绝，第三次接受才是礼貌的收下。',
      views: [
        { who: 'Priya 与妈妈（印度）', view: '送礼就该当场拆开、一起开心；收礼推辞两次，是不是真的不想要、嫌礼物不好？' },
        { who: 'Mrs. Tanaka（日本房东）', view: '当场拆礼物显得贪心、不够庄重；先收下说“以后再慢慢珍惜”才得体。收礼时先推辞两次是客气，第三次接受才不失礼。' }
      ],
      tool: {
        name: 'Tool 3: Building Trust and Expressing Disagreement Constructively（Formalities and Ritual / Refusing a Request）',
        why: '日本送礼是高度仪式化的行为：包装、递接方式、说不说“请拆开”、推辞几次都有讲究。Tool 3 的“礼节与仪式”“拒绝”两行提醒：不要跳过仪式，也不要把客套推辞当成真正的拒绝。'
      },
      solution: [
        '送礼时不必坚持“请现在拆开”；双手递上，说一句得体的话即可，让对方自己决定何时打开。',
        '收到礼物时，先郑重收下、道谢，可以稍后再打开；如果对方坚持，也可以礼貌地当面拆开并表达欣赏。',
        '送礼方遇到推辞时，不要立刻收回：再真诚地坚持一两次（“It’s just a small token of our appreciation—please accept it.”），对方通常会接受。',
        '理解 enryo：前两次推辞是客气与谦逊，第三次接受才是“给你面子”。',
        '用行动与时间建立信任：之后写一张感谢卡、分享礼物带来的喜悦，比当场拆开更能让对方安心。'
      ],
      questions: [
        { q: 'Why might Mrs. Tanaka’s decision not to open the gift immediately be a sign of respect rather than indifference?', a: '在日本，当场拆礼物可能显得贪心、急于看物品；先郑重收下、说“以后再慢慢珍惜”，表达的是对礼物与送礼人心意的珍视，也是不给对方“当场表演反应”的压力，是尊重而非冷淡。' },
        { q: 'The refuse-refuse-accept pattern (sometimes associated with enryo) is common during gift exchanges in Japan. What does this pattern communicate, and how should Priya’s mother have interpreted the first two refusals?', a: '推辞两次表达的是谦逊、客气与“不敢当”，并不是拒绝；第三次接受才给对方“面子”。Priya 妈妈应把前两次理解为礼貌的 enryo，继续真诚坚持，而不是把礼物收回。' }
      ],
      keypoints: '日本送礼：不当面拆 ≠ 不喜欢；推辞两次是客气，第三次才收；送礼方要坚持一两次。'
    },

    /* ================= Unit 9 ================= */
    {
      id: 'u9-case-a', unit: '9', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'A', context: 'Melbourne, Australia', title: 'The Invisible Tent', titleZh: '隐形的帐篷',
      story: [
        'Lin is a highly driven Chinese software engineer who recently bought a house in a quiet, tight-knit suburb of Melbourne. Focused purely on his career and maximizing his investment, he treats his home strictly as a private sanctuary. He immediately builds a high brick fence for security.',
        'When neighbors invite him to a casual Sunday street BBQ, he politely but firmly declines, stating he is “too busy with work”. When he bumps into neighbors, he nods efficiently and walks on.',
        'After a few months, Lin needs his neighbors’ written feedback to approve a minor house extension. To his surprise, they are cold, suspicious, and resistant. One neighbor objects.',
        'Lin feels confused: “I never caused anyone trouble. Why are they so unfriendly?”'
      ],
      conflict: '“私人堡垒”与“社区邻里”的冲突：Lin 把房子看作私人领地与投资资产，用高砖墙、礼貌拒绝与“点头就走”保护自己的效率与隐私；在澳大利亚的郊区文化里，邻居期待的是随意的交往、互相照应与“ mateship”式的平等往来。高墙与疏离让邻居把他读成冷漠、只关心自己利益的人，于是当他需要审批签字时，邻居自然不配合。',
      views: [
        { who: 'Lin（中国软件工程师）', view: '我专注事业、把房子当私人空间有什么错？我礼貌拒绝了邀请，也没给邻居添麻烦，为什么他们不支持我的扩建？' },
        { who: '澳大利亚邻居', view: '搬来几个月从不参加街区烧烤，碰面只点个头就走，还竖起高墙——他把这里当旅馆，不把自己当社区一员；现在要我们签字支持他扩建，凭什么？' }
      ],
      tool: {
        name: 'Tool 1: Slowing Down to Build Rapport ＋ Tool 3: Understanding Land as More Than a Physical Location',
        why: 'Tool 1 提醒：不要急着办正事，先慢下来建立融洽关系；一次 BBQ、几句闲聊就是信任的入口。Tool 3 提醒：在澳大利亚，“Acknowledgement of Country”与社区意识意味着房子不只是私人资产，也属于一个有人情与历史的地方，需要与邻里、社区建立关系。'
      },
      solution: [
        '先主动修复关系：带一份小礼物或亲手做的菜，敲门向邻居为之前的疏远致歉，并解释自己初来乍到、工作繁忙。',
        '接受下一次街区聚会或 BBQ 的邀请，哪怕只待 20 分钟；学会“small talk”：天气、体育、园艺、宠物。',
        '在动工前，逐户拜访、说明扩建方案，听取邻居的顾虑（采光、噪音、施工时间），并做出具体让步。',
        '把高墙问题拿出来谈：解释当初是为了安全，也可以请教邻居当地的做法（低栅栏、前院绿化），显示愿意融入。',
        '长期：参加社区活动、做志愿者、在节日与邻居互赠小礼物，让“陌生人”变成“邻居”。'
      ],
      questions: [
        { q: 'Why did Lin’s neighbors react coldly to his house extension even though he had never caused them any trouble?', a: '在澳大利亚郊区文化中，邻里关系建立在随意的来往与互相照应上；Lin 的高墙、拒绝 BBQ、点头就走传递的是“我不想和你们有关系”。邻居的不配合不只是对扩建的意见，更是对“他从不把自己当社区一员”的回应。' },
        { q: 'Using Tool 1 and Tool 3, what could Lin have done differently from the first week he moved in?', a: '搬入第一周就主动敲门自我介绍、送小礼物；接受街区 BBQ 邀请，哪怕只待一会儿；把高墙换成与街区风格一致的低栅栏或绿植；在需要审批前，先与邻居建立关系、提前沟通方案，而不是等到要签字时才出现。' }
      ],
      keypoints: '高墙挡住的不只是视线，还有关系；邻居不是障碍，是社区；先融入再办事。'
    },
    {
      id: 'u9-case-b', unit: '9', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'B', context: 'Auckland, New Zealand', title: 'The Kiwi Partnership Meeting', titleZh: '新西兰合作伙伴会议',
      story: [
        'Ms. Zhao, a project manager from a Chinese food company, visits Auckland to explore a long-term partnership with a New Zealand food producer whose land is on a Māori land trust. The company wants a reliable supply base and is ready to sign a multi-year contract.',
        'In the meeting, Ms. Zhao presents food-safety certificates, compliance reports, and legal documents. When an elder of the land trust talks about whakapapa and kaitiakitanga—the guardianship of the land passed down through generations—Ms. Zhao politely answers by emphasizing that the company meets every international food-safety standard and will pay a fair lease price.',
        'The meeting ends politely, but the trust says it needs more time. Later, Ms. Zhao hears that some members feel the company sees the land “as just a production base”.'
      ],
      conflict: '“土地是生产资产”与“土地是祖先与守护责任”的冲突：Ms. Zhao 用合规文件、食品安全标准与租金来表达诚意；土地信托的成员关心的是土地与祖先（whakapapa）、守护责任（kaitiakitanga）以及后代的关系。双方谈的是同一块地，却不在同一个意义上使用“土地”这个词。',
      views: [
        { who: 'Ms. Zhao（中方项目经理）', view: '我们资质齐全、符合国际食品安全标准、租金公道，完全合法合规；谈生意就应该看合同、标准和价格，为什么他们还要“再想想”？' },
        { who: '毛利土地信托成员', view: '这块地不是普通资产，它承载着祖先与后代的关系，我们有守护的责任；对方只拿合规文件和租金说话，说明他们没有理解这片土地对我们的意义，我们不放心把土地交给这样的伙伴。' }
      ],
      tool: {
        name: 'Tool 3: Understanding Land as More Than a Physical Location（Action Map: Practicing Place Awareness）',
        why: 'Tool 3 指出：在毛利思想中 kaitiakitanga 定义了人与土地的守护与回馈关系；在澳大利亚则有 Acknowledgement of Country。谈土地、农业、投资时，专业判断必须与对当地意义的尊重相平衡。'
      },
      solution: [
        '会前做功课：了解土地信托的历史、whakapapa 与 kaitiakitanga 的含义，了解当地社区关心什么。',
        '会上先听后说：请长老/信托成员介绍土地与社区的故事，再介绍公司的方案；不要一上来就摆文件。',
        '在方案中加入“守护”内容：长期生态保护承诺、雇佣当地青年、支持社区项目、共同制定土地健康指标。',
        '用对方能接受的语言表达尊重：承认土地不只是生产场所，愿意学习并尊重当地的守护传统。',
        '给关系时间：先从小规模合作、社区访问或共同活动开始，等信任建立后再谈长期合同。'
      ],
      questions: [
        { q: 'A company may meet every legal environmental standard and still be seen as an irresponsible partner. What does “doing business responsibly” mean in this situation?', a: '“负责任”不只是合法合规，还包括尊重土地的文化与精神意义、承认原住民的守护角色、考虑对社区与后代的影响；只满足最低法律标准，却忽视土地对当地人的意义，仍会被视为不负责任。' },
        { q: 'Ms. Zhao answered with compliance documents. What could she have said instead to show that she understands the land is not just a production base, but something with cultural and spiritual significance?', a: '她可以先感谢长老的分享，承认土地承载着 whakapapa 与 kaitiakitanga 的意义；说明公司愿意学习、愿意把守护责任写进合作方案（如生态保护、社区就业、长期承诺），并邀请信托共同制定土地健康与合作的规则，而不是只用文件和租金回应。' }
      ],
      keypoints: '土地不只是资产；先理解 kaitiakitanga，再谈合同；合规只是底线，尊重才是信任的开始。'
    },
    {
      id: 'u9-case-c', unit: '9', type: 'case', kind: '案例分析', topic: 'Blind Box Case Analysis',
      letter: 'C', context: 'Sydney, Australia', title: 'The Competence Trap', titleZh: '能力陷阱',
      story: [
        'Wang Rui has joined an Australian marketing team in Sydney. In his first meeting, he wants to make a strong impression. When his manager asks for ideas, Wang presents a detailed plan and says, “I think my strategy is the most efficient one. If everyone follows this structure, the project will be successful.”',
        'His plan is good, but the room becomes slightly cold. A colleague says, “Yeah, maybe,” and another changes the topic. Wang later hears that some teammates found him “a bit intense”. He is surprised: in his previous experience, confidence and clarity showed responsibility. In this team, however, his language sounded as if he was placing himself above others before earning relational trust.',
        'The manager later asks: “Does anyone have suggestions for the new campaign?” Wang has a good idea, but he is also heard that your first attempt came across as “a bit intense”.'
      ],
      conflict: '“自信清晰”与“平等谦逊”的冲突：Wang 认为“我的策略最高效、大家照做就能成功”是专业、负责、有担当；在澳大利亚强调平等主义与反权威的团队里，这种“我最懂、听我的”的表述被读作傲慢、想凌驾于团队之上（高罂粟综合征），于是同事用 “Yeah, maybe” 和换话题来冷处理。',
      views: [
        { who: 'Wang Rui（中国营销专员）', view: '我把最好的方案拿出来、说得清楚明确，是对项目负责；以前这样被认为有自信、有担当。' },
        { who: '澳大利亚同事与经理', view: '方案不错，但“我的策略最高效、大家照做就行”听起来像在下命令、抢功；我们更习惯先讨论、一起改，平等地贡献想法，而不是谁声音大听谁的。' }
      ],
      tool: {
        name: 'Tool 2: Staying Competent Without Coming Across as Superior（Action Map: Balancing Competence and Egalitarianism）',
        why: '澳大利亚团队重视平等主义与反权威，高罂粟综合征会“修剪”太张扬的人。Tool 2 建议：清楚表达观点但欢迎讨论；对上级/老师先思考再请教；谈成就时平静、实事求是。'
      },
      solution: [
        '把“结论式命令”改成“合作式提议”：I’ve drafted one possible structure for the campaign, and I’d really value your thoughts.',
        '先给背景与理由，再邀请补充：What would you change or adapt based on your experience?',
        '主动把别人的想法纳入方案：Could we compare this with Emma’s idea and see which elements work best?',
        '表达观点时留出空间：Perhaps we could try… / Would it make sense if we…? 既清楚又有商量余地。',
        '被质疑时不防御：I see your point. Perhaps my structure is too rigid for this audience. 展示的是开放与自信，而不是退让。'
      ],
      questions: [
        { q: 'What communication behaviors may be common or rewarded in some Chinese academic or workplace settings could create discomfort in Australia? Why?', a: '例如直接宣布“最有效”的方案、要求大家照做、强调个人功劳、用命令式语气。在中国某些语境里这体现自信、效率与担当；但在澳大利亚的平等主义与反权威文化中，容易被读作傲慢、不给团队留空间，触发“高罂粟综合征”。' },
        { q: 'If Wang Rui had stayed quiet to avoid appearing arrogant, what might his Australian colleagues have assumed about him if he had remained silent?', a: '同事可能以为他没有想法、没准备好或不愿参与；在强调参与和平等的团队里，沉默不等于谦逊，反而可能被看作不投入。关键不是“说或不说”，而是“怎么说”——用合作、邀请讨论的方式表达。' }
      ],
      keypoints: '有能力 ≠ 要压过别人；用“提议 + 邀请”代替“宣布 + 要求”；沉默也不是谦逊。'
    }
  ]);
})();
