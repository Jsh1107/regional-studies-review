/* Intercultural Toolkit 英文原文（按课本照片逐字转录）+ 中文总结
 * 挂载到 notes[unit].toolkit[i] 的 origParas / origMap / origMapCols / origMapTitle / reflectEns / summaryZh 等字段。 */
(function (C) {
  var CORE = ['Core Focus', 'Observable Behavior', 'Recommended Response'];
  var SIT = ['Situation', 'Cultural Expectation', 'Recommended Response'];

  var DATA = {
    '1': [
      {
        origMapTitle: 'Action Map: Reading the Local Clock',
        origMapCols: CORE,
        origParas: [
          'Before judging whether people are “late” or “inefficient”, observe how the local culture treats time. Small everyday behaviors often reveal whether a workplace follows a more monochronic or polychronic approach. Notice whether meetings begin exactly on schedule, whether conversations continue beyond the planned agenda, and whether people focus primarily on completing tasks or on building relationships.',
          'For example, in Germany or the Netherlands, colleagues usually arrive a few minutes early and begin meetings at the agreed time. The discussion often follows the agenda closely, and participants expect decisions to be made efficiently. In contrast, in Spain or Italy, meetings may begin with informal conversation over coffee, discussions may move beyond the original agenda, and decisions are sometimes postponed until stronger personal trust has been established.'
        ],
        origMap: [
          { focus: 'Punctuality', behavior: 'exact, early, or late arrival', response: 'Observe local expectations before judging.' },
          { focus: 'Meeting Rhythm', behavior: 'agenda adherence or discussion flexibility', response: 'Allow some flexibility when the local people value discussion and interaction.' },
          { focus: 'Task vs. Relationship', behavior: 'task focus or relationship building', response: 'Adjust your expectations to balance tasks with relationships.' }
        ],
        reflectEns: ['How does your culture usually treat time in meetings—strictly, flexibly, or somewhere in between?'],
        summaryZh: '先观察当地实际的时间节奏（单时制还是多时制），别急着把迟到或咖啡闲聊判成“不专业”。重点看三点：准时还是弹性、按议程还是灵活讨论、以任务为中心还是以关系为中心，再调整自己的预期。'
      },
      {
        origMapTitle: 'Action Map: Clarifying Expectations Early',
        origMapCols: CORE,
        origParas: [
          'Even after observing local customs, misunderstandings may still occur because people often assume that everyone shares the same understanding of time. Rather than guessing what others expect, clarify expectations politely at the beginning of a meeting or project.',
          'This is especially helpful when people from different European regions work together. A German colleague may assume that a meeting scheduled for 10:00 a.m. will begin exactly on time and finish according to the agenda, while a Spanish or Italian colleague may expect more time for discussion before reaching a conclusion. Neither approach is wrong; they simply reflect different expectations about how professional relationships are built.'
        ],
        origMap: [
          { focus: 'Meeting Time', behavior: 'fixed start times or informal discussion before starting', response: 'Confirm the expected start time and follow the agreed arrangement.' },
          { focus: 'Deadlines', behavior: 'firm deadlines or flexible targets in different contexts', response: 'Confirm whether the deadline is fixed or flexible before making plans.' },
          { focus: 'Decision-Making', behavior: 'quick decisions or extended discussion before agreement', response: 'Clarify whether the group prefers discussion before making a decision.' }
        ],
        reflectEns: ['When working with people from another culture, do you usually ask about expectations directly, or wait and observe what others do?'],
        summaryZh: '观察之后仍可能误解，因为双方都以为“理所当然”。与其猜对方怎么想的，不如在会议或项目一开始就礼貌问清三件事：具体几点开会、截止日期是否刚性、当场拍板还是先充分讨论。'
      },
      {
        origMapTitle: 'Action Map: Respecting the Schedule',
        origMapCols: CORE,
        origParas: [
          'Many visitors assume punctuality is simply a matter of efficiency. In much of Northern and Western Europe, however, punctuality also communicates reliability, professionalism, and respect for other people\'s time. In Germany, Switzerland, and many professional environments in the United Kingdom, schedules function as social agreements rather than flexible suggestions.',
          'By contrast, in many Southern European workplaces, arriving a few minutes late or extending a meeting is not necessarily viewed as disrespectful. Conversations may continue because participants value reaching mutual understanding or strengthening personal relationships before making important decisions. While deadlines are still respected, there is often greater flexibility in how time is managed during communication.'
        ],
        origMap: [
          { focus: 'Professionalism', behavior: 'punctuality as a sign of reliability and respect', response: 'Arrive early and notify others promptly if delayed.' },
          { focus: 'Commitment', behavior: 'deadlines as commitments to others', response: 'Meet agreed deadlines and communicate delays early.' },
          { focus: 'Respect', behavior: 'respect for others\' schedules', response: 'Follow agreed schedules and avoid unnecessary changes.' }
        ],
        reflectEns: ['When someone arrives late or misses a deadline, do you see it mainly as an issue of efficiency, responsibility, or respect?'],
        summaryZh: '在德国、瑞士、英国等北欧与西欧职场，守时不只是效率，而是可靠、专业与尊重的信号（日程是社会契约）。落地做法：提前到、把截止日期当承诺、一旦延误马上提前通知并避免不必要改动。'
      }
    ],
    '2': [
      {
        origMapTitle: 'Action Map: Managing Slow-Paced Trust',
        origMapCols: CORE,
        origParas: [
          'In some Eastern European contexts, trust may develop slowly. People may prefer clear boundaries, practical arrangements, and reliable behavior before emotional closeness. Warmth is not always the first step in a relationship.',
          'This pattern can partly be linked to historical experience. Across the region, the 20th century brought war, occupation, authoritarian rule, and economic uncertainty. These experiences did not affect every country in the same way, but they helped create settings in which trust may be built gradually rather than assumed immediately.'
        ],
        origMap: [
          { focus: 'Boundaries', behavior: 'Formal tone; clear rules and role boundaries.', response: 'Respect personal boundaries; do not force closeness too quickly.' },
          { focus: 'Pacing', behavior: 'Initial caution and social reserve with strangers.', response: 'Give the relationship time to develop naturally; be patient.' },
          { focus: 'Credibility', behavior: 'More attention to concrete actions than friendly words.', response: 'Show reliability through punctuality and consistent follow-through.' }
        ],
        reflectEns: ['What usually makes you trust someone first: warmth, clear rules, or reliable actions?'],
        summaryZh: '东欧部分地区关系升温慢、边界清晰，背后有 20 世纪战乱与不确定性留下的历史经验。信任不是靠一句“我们像家人”建立的，而是靠边界（Boundaries）、节奏（Pacing）和可验证的行动兑现（Credibility）慢慢积累。'
      },
      {
        origMapTitle: 'Action Map: Navigating High-Directness Feedback',
        origMapCols: CORE,
        origParas: [
          'In both Eastern European and Nordic contexts, communication may sound more direct than many newcomers expect. A teacher may criticize a weak idea openly, a colleague may say “no” clearly, or a manager may point out problems without much softening language.',
          'This can feel unfriendly, but directness does not always mean hostility. In many settings, it is linked to clarity, honesty, efficiency, and professional respect. The speaker may believe that it is more useful to state the problem clearly than to hide it behind polite language.'
        ],
        origMap: [
          { focus: 'Feedback Style', behavior: 'Blunt feedback on work; limited praise or softening language.', response: 'Focus first on the task and message, not only the emotional tone.' },
          { focus: 'Disagreement', behavior: 'Clear, explicit disagreement and openly saying “no”.', response: 'Ask follow-up questions instead of reacting defensively or taking it personally.' },
          { focus: 'Wording', behavior: 'Practical and task-oriented rather than emotional expressions.', response: 'When providing your own feedback, be clear, concise, and respectful.' }
        ],
        reflectEns: ['When criticism is given in your culture, is it usually direct or indirect?'],
        summaryZh: '东欧与北欧说话直接不等于敌意，而是清晰、诚实与对工作的尊重。收到直白的反馈先聚焦任务信息而不是情绪语气，用追问代替防御或往心里去；自己给反馈时也保持清晰、简洁、尊重。'
      },
      {
        origMapTitle: 'Action Map（本表未拍入照片，按同页 Tool 要点补写英文）',
        origMapCols: CORE,
        origNote: '说明：照片拍到了本 Tool 在 p64 的正文（末句拍到 careful listening 处），未拍到下一页 p65 的 Action Map 表格与 Reflection；下表英文依据课文要点及 Focus 名称对应整理，非照片逐字原表。',
        origParas: [
          'In many Northern European (Nordic) professional settings, persuasion depends heavily on empirical evidence, precision, and modesty rather than emotional enthusiasm. A proposal may be judged by facts, timelines, risks, and realistic claims rather than by dramatic language or promises of a “great future”.',
          'Communication is also reserved: meetings, discussions, and negotiations may include longer pauses, fewer interruptions, and more time for reflection. People from faster-paced or more expressive cultures may mistake this style for discomfort, disagreement, or a lack of interest, whereas it actually signifies careful listening'
        ],
        origMap: [
          { focus: 'Evidence', behavior: 'claims supported by facts, data, timelines and verifiable records', response: 'Prepare data, failure rates, references and realistic risks instead of emotional appeals.' },
          { focus: 'Precision', behavior: 'specific and realistic statements rather than dramatic promises', response: 'Make measurable and modest commitments; avoid exaggeration.' },
          { focus: 'Silence', behavior: 'longer pauses, fewer interruptions and quiet note-taking', response: 'Allow space for reflection; treat pauses as careful listening rather than rejection.' }
        ],
        reflectEns: [],
        summaryZh: '北欧职场说服靠实证（Evidence）、精确（Precision）与谦逊的分寸，而非情绪化愿景。方案要有时间表、失败率、风险与供应商参考等硬数据；沟通风格内敛，遇到停顿和沉默要当作审慎倾听，不要误读为冷漠或拒绝。'
      }
    ],
    '3': [
      {
        origMapTitle: 'Action Map: Presenting Your Individual Contributions',
        origMapCols: SIT,
        origParas: [
          'In Northern American academic and professional settings, people are often expected to explain their own contributions to a project. Demonstrating individual responsibility is generally viewed as a sign of professionalism rather than arrogance. When introducing team achievements, it is appropriate to clearly describe your own role while acknowledging others’ contributions.'
        ],
        origMap: [
          { focus: 'Job Interview', behavior: 'Presentation of Individual Achievements', response: 'Describe your specific contribution with examples.' },
          { focus: 'Team Presentation', behavior: 'Individual Accountability', response: 'Clearly state your role while recognizing your teammates.' },
          { focus: 'Performance Evaluation', behavior: 'Self-Reflection', response: 'Present accomplishments confidently and objectively.' }
        ],
        reflectEns: ['How can you describe your individual contribution without appearing self-centered?'],
        summaryZh: '北美课堂与职场期待你说清“自己干了什么”，明确个人责任被视为专业而非傲慢。最佳句式是“具体贡献 + 认可队友”，并用实例和可量化成果支撑，既不自夸也不隐没自己。'
      },
      {
        origMapTitle: 'Action Map: Engaging in Active Participation',
        origMapCols: SIT,
        origParas: [
          'In many Northern American classrooms and workplaces, active participation is considered a sign of engagement, critical thinking, and confidence. Asking questions, expressing opinions, and respectfully challenging ideas are often encouraged as part of collaborative learning and innovation. Silence is not necessarily interpreted as respect; instead, it may sometimes be understood as uncertainty or lack of engagement.'
        ],
        origMap: [
          { focus: 'Classroom Discussion', behavior: 'Active Participation', response: 'Share your opinion even if it differs from others.' },
          { focus: 'Team Meeting', behavior: 'Idea Exchange', response: 'Offer suggestions and ask questions.' },
          { focus: 'Problem-Solving', behavior: 'Critical Thinking', response: 'Explain your reasoning clearly.' }
        ],
        reflectEns: ['In your educational experience, how is classroom participation generally perceived, and what distinct expectations for it can be found in Northern American universities?'],
        summaryZh: '北美课堂把主动发言看作投入、批判性思维与自信的体现，沉默有时反被读作不确定或没参与。课堂讨论即使和别人不同也要说，团队会提建议提问题，解决问题时把推理过程讲清楚。'
      },
      {
        origMapTitle: 'Action Map: Balancing Autonomy and Respect',
        origMapCols: SIT,
        origParas: [
          'Respect for space and autonomy is another important characteristic of Northern American culture. Individuals are generally expected to make their own decisions and maintain personal boundaries. Topics such as age, income, political views, or family matters may be considered private unless voluntarily shared. Professional relationships are often friendly and collaborative, yet they remain guided by clear organizational roles and formal procedures. Decisions about promotion, compensation, and performance are typically based on transparent criteria rather than personal relationships. Respecting personal privacy, professional boundaries, and institutional processes helps foster trust, fairness, and effective collaboration in multicultural workplaces.'
        ],
        origMap: [
          { focus: 'First Meeting', behavior: 'Privacy Respect', response: 'Begin with neutral topics.' },
          { focus: 'Work Decision', behavior: 'Individual Autonomy', response: 'Encourage everyone to make independent decisions.' },
          { focus: 'Daily Communication', behavior: 'Personal Boundaries', response: 'Avoid making assumptions about others.' }
        ],
        reflectEns: ['Which personal topics are commonly discussed in your culture but may be considered private in Northern America?'],
        summaryZh: '北美文化强调个人自主（Autonomy）与私人边界（Boundaries）。职场关系可以友好，但决策鼓励独立作判断，晋升薪酬走透明制度；初识聊中性话题，日常不妄加揣测收入、年龄、家庭等私人事务。'
      }
    ],
    '5': [
      {
        origMapTitle: 'Action Map: Cultivating Sincere, Long-Term Relational Trust',
        origMapCols: CORE,
        origParas: [
          'In Russian and Central Asian societies, cooperation is never purely transactional. The cultural traditions value long-term sincerity and personal credibility far more than fast deals, high efficiency, or verbal promises. Casual small talks about daily life, local culture, respectful greetings, and sincere attitudes are not meaningless formalities; they serve as essential social screening mechanisms to test a partner’s reliability and authenticity.',
          'In meetings, academic cooperation, business negotiations and daily interactions, rushing straight to tasks, contracts or profit discussions will be regarded as utilitarian and untrustworthy. Local partners tend to delay decisions until stable personal trust is established. What seems slow and inefficient to fast-paced business logic is the core pathway to gain local recognition and secure sustainable cooperation.'
        ],
        origMap: [
          { focus: 'Trust Establishment', behavior: 'Prioritization of personal rapport over quick task completion; gradual, cautious acceptance of new cooperation partners.', response: 'Invest time in casual, sincere daily communication and cultural exchanges instead of pursuing rapid transactional progress.' },
          { focus: 'Cooperation Pacing', behavior: 'Delayed formal decisions and contract confirmations before stable personal trust is formed.', response: 'Be patient with slow progress; avoid pushing for immediate results or pressuring partners for quick deals.' },
          { focus: 'Credibility Evaluation', behavior: 'Judging partner reliability through long-term attitude and consistency rather than verbal promises.', response: 'Maintain consistent, sincere attitudes in all interactions to build long-term personal and professional credibility.' }
        ],
        reflectEns: ['How can we prioritize sincere relational trust over fast transactions in cross-cultural cooperation with Russians and people from Central Asia?'],
        summaryZh: '俄罗斯与中亚的合作从来不是纯交易：日常闲聊、礼貌问候和真诚态度是对方测试你可不可靠的“社交筛选机制”。在稳定的个人信任形成前，对方会刻意推迟决定，所以先投入真诚交流、耐心对等，用长期一致性建立可信度。'
      },
      {
        origMapTitle: 'Action Map: Practicing Formal, Modest, and Low-Confrontation Communication',
        origMapCols: CORE,
        origParas: [
          'Eurasian societies including Russia and Central Asian countries uphold steady social order, authority respect, and collective harmony. They dislike aggressive, overly confident, commanding, or exaggerated tones. Unlike Western egalitarian casual communication, local interaction requires stable formality and restrained expression.',
          'In formal scenarios, you should avoid absolute statements, arrogant self-promotion, or blunt negation. Even when raising different opinions or proposing optimized plans, you need to adopt gentle, polite, and inclusive language. Competence is shown through prudence and steadiness rather than passion or aggressiveness.',
          'Recommended inclusive expressions:',
          '“I would like to share my humble understanding for your reference.”',
          '“Would it be possible for us to consider this alternative solution?”',
          '“I fully respect your perspective and hope to further communicate.”'
        ],
        origMap: [
          { focus: 'Tone & Demeanor', behavior: 'Stable, restrained and formal interaction tone; rejection of aggressive, exaggerated, or arrogant expression.', response: 'Adopt a calm, modest and formal tone in all formal interactions; avoid overconfident remarks and dramatic self-promotion.' },
          { focus: 'Opinion Delivery', behavior: 'Polite and inclusive wording when raising different views; minimal blunt negation or direct opposition.', response: 'Use gentle, humble, and consultative language to propose alternatives; prioritize respect over direct argumentation.' },
          { focus: 'Conflict Avoidance', behavior: 'Preference for harmonious dialogue over confrontational debate; emphasis on collective interaction stability.', response: 'Reserve critical opinions appropriately; focus on inclusive communication to maintain steady cooperative relationships.' }
        ],
        reflectEns: ['How can formal modest tones support harmonious cross-cultural communication in Russia and the Central Asian countries?'],
        summaryZh: '欧亚社会重秩序、权威与群体和谐，讨厌咄咄逼人、过度自信、命令式或夸张的语气。正式场合保持沉稳谦逊的措辞，不绝对化、不自夸、不生硬否定；课本给了三句现成的委婉英文表达，可直接背。'
      },
      {
        origMapTitle: 'Action Map: Abiding by Hierarchical and Institutional Norms',
        origMapCols: CORE,
        origParas: [
          'A core cross-cultural difference in Eurasian regions lies in the understanding of authority and social norms. These countries highly prioritize national sovereignty, political stability, institutional authority, and hierarchical etiquette. Social operation follows standardized procedures and clear seniority order.',
          'In classroom communication, institutional visits, government cooperation, and business scenarios, disrespect for seniors, casual comments on local politics, impulsive proposals for institutional reform, and skipping procedural steps are major cultural taboos. Local societies regard institutional norms and national stability as the foundation of all cooperation. True cross-cultural respect lies in abiding by local procedures, respecting hierarchical order, and avoiding arbitrary individual opinions on state and social affairs.'
        ],
        origMap: [
          { focus: 'Hierarchical Etiquette', behavior: 'Strict respect for seniority and role hierarchy; standardized etiquette in institutional and senior interactions.', response: 'Follow local hierarchical etiquette; show full respect to seniors and institutional leaders in all formal scenarios.' },
          { focus: 'Procedural Compliance', behavior: 'Strict adherence to official procedures; opposition to arbitrary process skipping and impulsive adjustments.', response: 'Abide by local institutional procedures; avoid rushing processes or proposing arbitrary procedural changes.' },
          { focus: 'Public Discourse Norms', behavior: 'Solemn and prudent attitudes toward national politics and local institutions; no casual public criticism.', response: 'Avoid casual comments on local political and institutional affairs; prioritize respect for national stability and institutional authority.' }
        ],
        reflectEns: ['How does respecting local norms and hierarchy shape positive Eurasian cooperation?'],
        summaryZh: '三条底线：守等级礼节（Hierarchical Etiquette，尊重长辈与领导）、守程序合规（Procedural Compliance，不跳步骤、不随意改流程）、守公共话语分寸（Public Discourse Norms，不随意评论当地政治）。'
      }
    ],
    '6': [
      {
        origMapTitle: 'Action Map: Reading Context and Atmosphere',
        origMapCols: CORE,
        origParas: [
          'Across Northeast Asia and Southeast Asia, meaning is often communicated through the situation as much as through spoken language. Before reacting to what someone says, pay attention to who is present, who holds seniority or status, how formal the setting is, whether the relationship is new or established, and whether the topic could cause embarrassment.',
          'In Japan and Korea, this often means reading cues tied to rank and formality: a phrase such as “We will consider it carefully” may signal hesitation, the need for internal discussion, or a polite way of avoiding a direct refusal, rather than genuine agreement. In many Southeast Asian settings, similar caution appears in everyday exchanges: “Maybe later”, “We will see”, or “That is interesting” may carry the same kind of qualified meaning. In both regions, a smile, a pause, or silence does not necessarily indicate confusion or rejection. It may reflect careful thought, respect for hierarchy or harmony, or a desire to avoid speaking too quickly or causing discomfort.'
        ],
        origMap: [
          { focus: 'Contextual Cues', behavior: 'Meaning shaped by who is present, relative status, and setting formality.', response: 'Observe the situation before interpreting the literal words.' },
          { focus: 'Indirect or Vague Answers', behavior: 'Replies such as “We will consider it”, “Maybe”, or “We will see”.', response: 'Treat ambiguity as information, not confusion; ask clarifying low-pressure questions.' },
          { focus: 'Silence or Topic Change', behavior: 'Pauses, quietness, or a shift to another subject after a proposal or request.', response: 'Allow space for reflection instead of filling the silence or pressing for a quick answer.' },
          { focus: 'Polite Response', behavior: 'Smiles, nods, or positive-sounding replies after an idea is proposed.', response: 'Do not assume full agreement; watch for follow-up commitments, or concrete next steps.' }
        ],
        reflectEns: ['Have you ever assumed someone agreed with you, only to later realize their answer was more cautious or indirect than you first understood?'],
        summaryZh: '意思一半在话里，一半在情境里。先看在场的人、身份地位与场合正式度；把含糊回答当作“信息”而非“听不懂”，把微笑点头当作倾听而非承诺，靠后续实际行动和下一步承诺来验证；遇到沉默与换话题给空间，不催答案。'
      },
      {
        origMapTitle: 'Action Map: Managing Face and Dignity',
        origMapCols: CORE,
        origParas: [
          'Protecting face matters across both regions, though the emphasis can differ. In Japan and Korea, face is closely tied to hierarchy: age, rank, and seniority shape how directness is received, and “protecting face” often means avoiding actions that publicly expose someone’s position as inferior or mistaken, especially in front of seniors. Across much of Southeast Asia, face is tied more broadly to shared social harmony: protecting dignity is a mutual responsibility that applies across a group, not only along hierarchical lines. In both cases, direct criticism, public correction, or forcing an immediate answer—particularly in front of others—can cause loss of face and damage trust, even when the point being made is correct.',
          'Protecting face or dignity does not mean avoiding truth or refusing to address a problem. It means choosing a tone, timing, and form of words—facework—that allows people to respond without unnecessary embarrassment or loss of standing.'
        ],
        origMap: [
          { focus: 'Rank or Status Sensitivity', behavior: 'Deference in speech order, tone, or eye contact toward seniors or hosts.', response: 'Avoid contradicting a senior or higher-status person directly, especially in group settings.' },
          { focus: 'Public Mistake or Feedback', behavior: 'Visible discomfort or silence after someone is corrected or criticized in front of others.', response: 'Address sensitive points privately when possible; recognize what is useful first, then raise concerns calmly.' },
          { focus: 'Yes/No Pressure', behavior: 'Hesitation or vague answers when pushed for an immediate decision.', response: 'Allow room for the person to save face while still answering; avoid forcing a public commitment.' },
          { focus: 'Misunderstanding', behavior: 'Another person has understood your message differently than intended.', response: 'Use non-blaming language, such as “Perhaps I did not explain it clearly”.' }
        ],
        reflectEns: ['Have you ever avoided disagreeing with someone senior, or raising a difficult issue in front of a group, even when you believed you were right? What did you do instead?'],
        summaryZh: '护面子不是回避问题，而是选对语气、时机与表达方式（facework）。不在群体面前直接顶撞上级、不公开纠错羞辱人，敏感问题私下说、先认可再提顾虑；不逼人当场做公开表态，出现误解用“可能是我没说清”代替指责。'
      },
      {
        origMapTitle: 'Action Map: Building Trust and Expressing Disagreement',
        origMapCols: CORE,
        origParas: [
          'Both regions build trust and manage disagreement gradually rather than through blunt statements, though the visible form varies. In Japan and Korea, trust is often built through repeated respectful actions rather than immediate verbal confidence—greetings, seating, business card exchange, gift giving, dining etiquette, and prompt follow-up all signal whether a person understands the relationship.',
          'Across Southeast Asia, disagreement or concern is often expressed through questions, partial agreement, suggestions, humor, or alternative plans rather than an immediate and direct “no”.',
          'Neither pattern means that people avoid clarity or lack strong opinions. Instead, when relationship, status, or harmony matters, people often rely on ritual, careful timing, and softened disagreement. These tools help balance two things at once: expressing your own position and protecting the other person’s dignity and the relationship.'
        ],
        origMap: [
          { focus: 'Formalities and Ritual', behavior: 'Careful attention to greetings, seating order, card or gift exchange, or dining etiquette.', response: 'Follow the host’s lead; observe before acting and show care in small gestures.' },
          { focus: 'Timing', behavior: 'Prompt follow-up messages or thank-you notes after meetings or favors.', response: 'Respond in a timely manner to signal respect and reliability.' },
          { focus: 'Refusing a Request', behavior: 'Cannot accept an invitation, task, or proposal as stated.', response: 'Acknowledge the request, state your limit politely, and offer an alternative if appropriate.' },
          { focus: 'Different Opinion', behavior: 'Belief that a plan or idea may not work well.', response: 'Begin with a shared goal or point of agreement, then introduce the concern and a suggested alternative.' },
          { focus: 'Unclear Response', behavior: 'The other person does not clearly accept or reject a suggestion.', response: 'Do not push for a quick answer; check understanding and leave room for a later response.' }
        ],
        reflectEns: ['Can you think of a small gesture, for example, a greeting, a gift, a follow-up message, or a softened suggestion, that communicated more, or achieved more, than a direct statement would have?'],
        summaryZh: '用细节礼节积累信任（跟随主人节奏、座位名片礼物礼仪、会后及时感谢跟进），用温和方式表达不同意见：拒绝请求时先接住请求再说限度并给替代方案；表达异议先找共识点再提顾虑；对方含糊回应时核实理解、留给对方稍后回复的空间。'
      }
    ],
    '9': [
      {
        origMapTitle: 'Action Map: Slowing Down',
        origMapCols: CORE,
        origParas: [
          'In many Oceanic cultures, relationship-building often precedes formal discussion. Casual talk about family, weather, weekend plans, travel, sports, or local community life is not empty chatter. It functions as a quiet social test of tone, humility, warmth, and ease in interaction.',
          'In classrooms, job interviews, workplace meetings, rental conversations, or business negotiations, avoid jumping straight to your purpose within the first 30 seconds. Allow space for a natural warm-up. Match the local conversational rhythm before attempting to lead it. In parts of the Pacific, this slower relational pace resonates with the spirit of Talanoa, a conversational tradition that builds trust through genuine presence rather than a rushed agenda. What may seem inefficient to outsiders is often the pathway through which credibility and acceptance become possible.'
        ],
        origMap: [
          { focus: 'Listening and Pausing', behavior: 'A pause does not always mean confusion, disagreement, or lack of interest.', response: 'Give people time to think and respond. Avoid filling every silence or pressing for an immediate answer.' },
          { focus: 'Working with Others', behavior: 'Some people may prefer to build trust gradually before making decisions or dividing responsibilities.', response: 'Allow relationship-building and task planning to happen together. Do not treat informal conversation as separate from meaningful cooperation.' },
          { focus: 'Building Trust', behavior: 'A direct request may be received more positively after a sense of mutual ease has been established.', response: 'Ask open, low-pressure questions and listen with care. Let trust develop through repeated respectful interaction.' }
        ],
        reflectEns: ['When informal conversation takes up time at the beginning of a group meeting, how can you decide whether it is helping to build trust or delaying the task? How might your own ideas about efficiency influence your response?'],
        summaryZh: '闲聊（家庭、天气、周末、体育、社区）不是废话，而是测试你语气、谦逊与亲和力的“社交测试”。开头 30 秒别直奔目的，呼应太平洋 Talanoa 对话传统：先跟上节奏，容忍停顿，边建关系边谈正事。'
      },
      {
        origMapTitle: 'Action Map: Balancing Competence and Egalitarianism',
        origMapCols: CORE,
        origParas: [
          'Across Oceanic contexts, communication is strongly guided by values of egalitarianism and community. In Australia, this dynamic is largely driven by anti-authoritarian traditions and a cultural commitment to egalitarianism, epitomized by the idea of Tall Poppy Syndrome: people who display status too loudly, overstate their achievements, or appear to stand above the group are often socially cut down. In broader Pacific Island contexts, a similar emphasis on modesty stems from Indigenous communal values that prioritize collective well-being over individual prominence.',
          'Professors, supervisors, and senior colleagues often value independent thinking and teamwork more than ritualized displays of respect. The goal is not to sound submissive, but to sound capable without coming across as grandiose. Avoid blunt, commanding language and frame ideas in collaborative, inclusive tones:',
          '“Would it make sense if we...?”',
          '“Perhaps we could try...”',
          '“What do you think would work best here?”',
          'The goal of the Tone Tool is to help you find the “golden balance”—sounding capable and intellectually independent without becoming grandiose or hierarchical. By avoiding commanding language and framing your ideas collaboratively, you can project high competence while remaining approachable and easy to work with.'
        ],
        origMap: [
          { focus: 'Sharing Ideas', behavior: 'Students may worry that speaking first, disagreeing, or presenting a strong idea will seem impolite. Others may assume they have no opinion or are not ready to contribute.', response: 'Share one clear idea and speak with clarity but remain open to discussion. Being open to discussion is not the same as hiding your view.' },
          { focus: 'Speaking to Teachers or Supervisors', behavior: 'Students may wait for detailed instructions and avoid questioning the teacher’s authority.', response: 'Think first, then seek guidance. Show you have done your work and are ready to engage in discussion with your mentor.' },
          { focus: 'Talking About Achievement', behavior: 'Students may overstate achievements to prove ability, or downplay them to seem humble.', response: 'State contributions calmly and factually. Let your work support your credibility.' }
        ],
        reflectEns: ['If a Chinese student says “I think we could try...” but actually has a strong opinion, is that being respectful or ineffective in a New Zealand classroom?'],
        summaryZh: '在平等主义与高罂粟综合征（Tall Poppy Syndrome）文化里，太张扬会被“剪平”。找“黄金平衡”：用 Perhaps we could try 等合作式口吻，观点清晰但保持开放讨论；请教老师先有自己的思考；谈贡献平静客观、让成果替你说话。'
      },
      {
        origMapTitle: 'Action Map: Practicing Place Awareness',
        origMapCols: CORE,
        origParas: [
          'A fundamental cross-cultural gap in Oceania lies in the meaning of place, land, and belonging. In conventional business contexts, land is often treated as property, site, asset, or natural resource. In many Indigenous Australian contexts, however, Country is not merely territory. It embodies law, ancestral memory, cultural obligation, and living spiritual connection. In Maori thought, Kaitiakitanga similarly defines the natural world as something to be guarded and cared for reciprocally, rather than simply exploited.',
          'This is why practices such as an Acknowledgement of Country are not empty formalities. They recognize Indigenous custodianship, historical continuity, and the moral significance of place. When communicating about place, mining, construction, tourism, water resources, housing, or investment, professional expertise alone may not be enough. Local communities may also expect evidence that you understand responsibility to the land, its heritage, and the people connected to it.'
        ],
        origMap: [
          { focus: 'Understanding Land', behavior: 'Treating land as property, asset, or resource to be developed; using language of ownership and extraction.', response: 'Recognize land as ancestral memory and living connection; use the language of care, reciprocity, and responsibility.' },
          { focus: 'Acknowledgement Practice', behavior: 'Sitting in silence during Acknowledgement of Country; treating it as a routine checkbox or political formality.', response: 'Listen with attention; understand you are being welcomed onto someone else’s ancestral land.' },
          { focus: 'Local Engagement', behavior: 'Presenting only environmental compliance documents and safety standards; focusing solely on technical and regulatory requirements.', response: 'Acknowledge deeper cultural responsibilities; show willingness to learn from local communities about their connection to place.' }
        ],
        reflectEns: ['In your culture, how is land usually understood—as property, as community heritage, or as something else?'],
        summaryZh: '在原住民语境中 Country（土地/家国）与毛利思想 Kaitiakitanga（守护）意味着土地不只是财产，而是法律、祖先记忆、互惠责任与精神联结。谈项目不只靠合规文件，要认真对待 Acknowledgement of Country 这类仪式，并用关怀、互惠的语言表达对当地人与土地关系的理解。'
      }
    ]
  };

  C.toolUnitSummary = {
    '1': '三条 Tool 是一条连贯的时间管理链：先用 Tool 1 读懂当地时钟（先观察不武断），再用 Tool 2 提前对齐预期（确认开会时间、截止日期、决策方式），最后用 Tool 3 尊重日程承诺（按时到场、提前预警延误）。核心是在德国式单时制与南欧式多时制之间，既不盲目迟到，也不把闲聊当敌人。',
    '2': '三条 Tool 分别对应东欧与北欧交往的三道坎：Tool 1 解决“信任慢”（守边界、给时间、靠行动兑现），Tool 2 解决“说话直”（直率反馈不等于敌意，聚焦任务并追问），Tool 3 解决“说服难”（用证据数据而非情绪愿景，尊重沉默）。记忆口诀：慢建信任、直看任务、证据说话。',
    '3': '北美三条 Tool 围绕“个人与群体的关系”：Tool 1 让你把自己的贡献说清楚（自我负责不等于抢功），Tool 2 让你敢于开口参与（沉默常被误读为没想法），Tool 3 提醒你自主与边界（自己做决定、谈公事走制度、不碰隐私话题）。要同时做到“自信表达 + 独立判断 + 尊重边界”。',
    '5': '俄罗斯与中亚三条 Tool 层层递进：Tool 1 讲“先有信任再交易”（闲谈是社交筛选），Tool 2 讲“正式谦逊不对抗”（用课本给的委婉句型），Tool 3 讲“层级与制度红线”（尊长、守程序、不碰政治）。一句总结：在俄罗斯和中亚，慢不是效率低，而是建立信任的必经之路。',
    '6': '东亚与东南亚三条 Tool 是一套“读空气”系统：Tool 1 听懂言外之意（点头不等于同意），Tool 2 护住面子与尊严（私下提意见、不当众逼人表态），Tool 3 用行动礼节积累信任并建设性表达分歧（先共识再异议、给替代方案）。核心目标：既表达自己的立场，又不破坏对方的面子与关系。',
    '9': '大洋洲三条 Tool 正好对应本单元 Lens 的三个落点：Tool 1 慢下来建关系（Talanoa 式开场），Tool 2 有能力而不显优越（应对 Tall Poppy Syndrome 的合作式口吻），Tool 3 理解土地超越物理位置（Country、Kaitiakitanga 与 Acknowledgement of Country）。跨文化相遇时：先处关系，再平等共事，同时敬畏土地与社区历史。'
  };

  (C.units || []).forEach(function (u) {
    var arr = DATA[u.id];
    var list = C.notes && C.notes[u.id] && C.notes[u.id].toolkit;
    if (!arr || !list) return;
    arr.forEach(function (d, i) {
      var t = list[i];
      if (!t) return;
      t.origParas = d.origParas;
      t.origMap = d.origMap;
      t.origMapCols = d.origMapCols;
      t.origMapTitle = d.origMapTitle;
      t.origNote = d.origNote || '';
      t.reflectEns = d.reflectEns || [];
      t.summaryZh = d.summaryZh;
    });
  });
})(window.COURSE = window.COURSE || {});
