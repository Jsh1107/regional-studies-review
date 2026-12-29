/* 案例分析英文范文：Problem → Cause → Solution 三步框架，约 120 词。
 * 评分权重：Problem 25 / Cause 30 / Solution 35 / Language & Organisation 10。 */
(function (C) {
  C.caseEssaySteps = ['Problem', 'Cause', 'Solution'];
  C.caseEssays = {
    'u1-case-a': [
      "Chen Ming wanted a focused business discussion, but the Spanish director treated coffee and lunch as parts of the meeting. Chen refused lunch to finish his report, so the director felt personally rejected and cooperation cooled.",
      "Chen followed a monochronic, task-first norm: efficiency showed professionalism. The director followed a polychronic, relationship-first norm: unhurried conversation created trust. Chen therefore read hospitality as delay, while the director read his refusal as disrespect, not merely a scheduling choice.",
      "Before visiting, Chen should confirm both agenda and social timetable: “Should we allow two hours, including coffee or lunch?” During coffee, he should explore the supplier’s priorities instead of watching the clock. If work is urgent, he should propose a shorter lunch rather than decline. The director should also state the expected duration. Both sides can then protect the deadline while building trust."
    ],
    'u1-case-b': [
      "Liu Yan expected the Paris meeting to produce decisions and assigned tasks, but the French team debated for two hours and postponed closure.",
      "Liu valued a meeting as a decision-making tool with measurable outputs. Her colleagues valued critical debate as a way to test assumptions and prevent weak decisions. Her push for closure therefore seemed premature to them, while their interruptions and repeated “why” questions seemed inefficient and chaotic to her.",
      "Liu should send an agenda distinguishing exploration from decision items: “We will debate all three topics, but decide only Topic One today.” The chair should summarize agreements every thirty minutes and park unresolved questions with owners and dates. Liu can ask, “What must we settle today, and what can wait?” The French team should respect those limits. This preserves rigorous debate while producing visible progress."
    ],
    'u1-case-c': [
      "Wang Hao arrived ten minutes late without warning, then assumed silence meant forgiveness. His German colleagues subsequently trusted him with fewer planning meetings and responsibilities, leaving him confused because nobody had openly criticized him.",
      "Wang treated traffic as an external accident unrelated to competence. His colleagues treated punctuality as a promise: preparation and advance notice demonstrated reliability and respect for shared time. Silence was not approval; it was an indirect way of avoiding confrontation while quietly reducing future risk.",
      "Wang should apologize privately without excuses: “I should have allowed more travel time and warned you. I understand this affected your confidence in me.” He should then arrive early, add a traffic buffer, and immediately send an estimated arrival time if delayed. He can also request specific feedback. His manager should explain expectations rather than silently withdrawing tasks."
    ],
    'u2-case-a': [
      "Amir expected gifts and family-like language to create instant closeness, but Marta maintained formal rules and polite distance. When his rent was two days late, her firm note deepened his belief that she was cold and unfriendly.",
      "Amir equated warmth with trust and treated the late payment as minor. Marta equated clear boundaries with respect: trust should grow gradually through predictable behaviour. Her note concerned credibility, not personal hostility. His push for intimacy crossed her preferred pace, while the late rent weakened the reliability she valued.",
      "Amir should pay immediately and apologize: “The rent is paid now; I will set a reminder so this does not happen again.” He should follow the house rules and ask practical questions rather than demand emotional closeness. Marta should also explain that her rules are standard practice, not rejection."
    ],
    'u2-case-b': [
      "Hoa expected balanced, encouraging feedback, but her Lithuanian supervisor wrote only, “This is not good enough. Rewrite.” She interpreted the brief message as personal dislike, although he had arranged a Thursday meeting.",
      "Hoa’s academic norm used praise and softened wording to protect the relationship. Her supervisor’s direct norm separated the person from the task: concise criticism showed honesty, efficiency, and professional respect. She therefore heard emotional rejection where he intended a clear revision request.",
      "Hoa should reply, “Thank you. I will revise the chapter and bring specific questions on Thursday.” Before meeting, she should list weaknesses, evidence, literature, and deadlines, then ask, “Which sections fail the required standard, and what would a strong revision look like?” The supervisor should briefly explain his criteria. Hoa can gain actionable guidance without personalizing the wording, while he can retain directness with clearer expectations."
    ],
    'u2-case-c': [
      "Mr. Park tried to persuade the Finnish cooperative through enthusiasm, friendship, and a shared vision. Elina rejected a quick signature and requested delivery data, failure rates, and references, so he experienced her evidence-based response as cold personal rejection.",
      "Park treated emotional commitment as the foundation of partnership. Elina treated verifiable evidence and realistic promises as the foundation of professional trust. her direct “no” criticized the proposal’s support, not Park’s character.",
      "Park should ask, “Which evidence would allow you to evaluate this proposal confidently?” He should then send concise data on delivery, quality failures, and supplier references, followed by a small pilot with measurable targets. His next presentation should link every promise to evidence and allow silent reflection. Elina should explain her decision criteria explicitly. This preserves Park’s relationship goals while meeting Elina’s need for proof."
    ],
    'u3-case-a': [
      "Andy credited the whole team equally when asked about his own contribution. His professor consequently thought he had hidden his leadership and competence, while Andy believed he was demonstrating humility and protecting team harmony.",
      "Andy’s collectivist norm treated personal credit as boastful and group credit as respectful. The professor’s individualist norm treated a precise account of personal responsibility as accountability. Andy therefore communicated modesty, but the professor received insufficient evidence to evaluate his initiative.",
      "Andy should combine role, action, result, and recognition: “I led the route modelling and analysed the data, which improved our accuracy; my teammates’ survey work made that possible.” He should prepare two measurable examples and acknowledge specific contributions from others. The professor should explain that individual reporting is an assessment requirement, not selfishness. Andy can then make his competence visible without erasing the team’s shared achievement."
    ],
    'u3-case-b': [
      "Maria prepared and listened attentively but rarely spoke unless invited. Her professor therefore saw insufficient participation, while Maria believed silent attention and fully formed answers showed respect for the teacher and classmates.",
      "Maria came from a teacher-centred norm where interrupting or thinking aloud could appear arrogant. The seminar followed a discussion-centred norm where questions and developing ideas demonstrated engagement and critical thinking. Her silence concealed her preparation, so behaviour intended as respect was misread as passivity or lack of interest.",
      "Maria should prepare one question and one comment before each seminar, then speak early: “The reading suggests…, but I wonder how this applies to…?” She can use “My idea is still developing” to contribute without waiting for perfection. The professor should invite quieter students by name without putting them on the spot. Maria becomes visibly engaged while retaining thoughtful listening."
    ],
    'u3-case-c': [
      "Juanita asked her manager to choose her project and privately requested a salary increase. He saw hesitation and a procedural boundary problem; she believed seeking his guidance showed respect and discussing pay privately showed relational trust.",
      "Juanita’s norm treated deference to a manager as professionalism and personal rapport as a legitimate basis for requests. His norm valued autonomy in task choices and transparent procedures in compensation. Her respectful deference therefore looked like avoided responsibility, while her private pay request appeared to bypass fairness.",
      "Juanita should compare the options and state a preference: “Project A fits my data experience and would develop my leadership; do you agree?” For pay, she should document measurable contributions and request a formal review: “Could we discuss my compensation at the next performance review?” Her manager should clarify decision authority and review criteria."
    ],
    'u5-case-a': [
      "The Chinese team expected an agreement within one week, but the Russian team remained reserved and delayed decisions. Efficient presentations therefore produced little progress, because the two sides disagreed about how trust should be established.",
      "The Chinese team treated preparation, forecasts, and speed as evidence of reliability. Their Russian partners prioritized personal relationships and long-term observation before commitment. Tool 1 explains this difference: task efficiency can demonstrate competence, but without relational investment it may signal impatience.",
      "The Chinese team should pause the deadline pressure and arrange informal conversation and shared meals. They could say, “We hope to understand your team and build a long-term partnership before finalizing details.” The Russian team should explain its concerns and decision process. Both sides should agree on a phased timetable with short relationship-building checkpoints and clear business milestones, so trust grows without abandoning progress."
    ],
    'u5-case-b': [
      "A Japanese student publicly interrupted a Kazakhstani presenter, highlighted loopholes, and claimed a more scientific method. the room became silent and later interaction turned distant and formal.",
      "The student treated direct challenge as objective academic responsibility. The local participants valued hierarchy, modesty, and face: public interruption humiliated the speaker and disrupted group harmony. Tool 2 explains that high-context disagreement depends on tone and setting as much as logic.",
      "He should first recognize the contribution, then ask a limited question: “Your perspective is valuable; how would the method handle this exceptional case?” Detailed criticism should move to a private conversation, and public comments should follow the chair’s permission. He should replace “my method is more scientific” with “perhaps the approaches can complement each other.” Both sides can then exchange rigorous ideas without sacrificing dignity."
    ],
    'u5-case-c': [
      "A Chinese student joked about Turkmenistan’s political system at a formal welcome dinner. The senior professor stiffened and the host changed the topic, leaving the student puzzled because he had intended friendly, informal conversation.",
      "The student treated political humour as harmless small talk. His hosts treated public political comparison, especially by a junior guest before elders, as disrespect toward hierarchy, state stability, and local institutions. Tool 3 explains why seniority and sensitive institutional boundaries mattered more here than his friendly intention.",
      "He should notice the silence, follow the topic change, and apologize briefly: “I am sorry; my comment was inappropriate.” Later, the team leader can help convey goodwill without defending the joke. In future formal settings, the student should ask about culture, food, history, or research and let elders guide sensitive topics. The hosts can explain boundaries privately."
    ],
    'u6-case-a': [
      "Ryan interpreted Mr. Han’s nods and “ne, ne” as approval and immediately sent a draft contract. Mr. Han’s phrase “we will look into the details” actually signalled further internal discussion, so Ryan felt misled when no agreement followed.",
      "Ryan used a low-context norm in which explicit words carry commitment. Mr. Han used a high-context norm in which nods show listening, while hesitation and vague wording protect harmony and communicate reservations indirectly. Ryan therefore mistook politeness for consent, and his contract created pressure rather than efficiency.",
      "Ryan should verify understanding without demanding a blunt yes or no: “Would you prefer more internal review, or are you comfortable discussing a contract now?” He should ask what information the team needs, send a neutral summary, and wait for explicit authorization before drafting terms. Mr. Han should clarify the decision stage and expected timing."
    ],
    'u6-case-b': [
      "Mr. Chen treated Anh’s questions and small-pilot suggestion as companywide approval and reported a full rollout. Most Vietnamese staff nevertheless retained the old system, because Anh had been expressing reservations indirectly rather than authorizing implementation.",
      "Chen equated the absence of direct opposition with consent. Anh avoided openly refusing a senior director to protect face and hierarchy; questions about approval bottlenecks and keeping the old system were warnings. Tools 1 and 2 show that tentative suggestions can carry disagreement, especially when relationships and status constrain directness.",
      "Chen should confirm privately: “I may have moved too quickly. Do you support a companywide rollout now, or only a pilot?” He should invite anonymous concerns, define pilot criteria and a review date, and report the limited decision accurately to headquarters. Anh should state the remaining risks in that safe setting."
    ],
    'u6-case-c': [
      "Priya urged her Japanese host mother to open a gift immediately, while Mrs. Tanaka set it aside and twice refused another gift before accepting. Priya felt hurt, and her mother nearly withdrew the present as unwanted.",
      "Priya’s family treated immediate opening and straightforward acceptance as shared joy. Mrs. Tanaka followed Japanese ritual and enryo: delaying opening showed restraint, and ritual refusals showed modesty rather than rejection. Both sides evaluated polite behaviour through different scripts, so appreciation was misread as coldness or refusal.",
      "Priya should offer a gift with both hands and say, “Please enjoy it whenever convenient,” without insisting on an immediate reaction. Her mother should respond warmly after an initial ritual refusal: “It is a small token of our appreciation; please accept it.” Mrs. Tanaka can briefly explain enryo to prevent uncertainty."
    ],
    'u9-case-a': [
      "Lin built a high fence and repeatedly declined neighbourhood gatherings, then needed support for his extension. His neighbours responded coldly because they saw little prior investment in the community, while Lin believed his privacy caused no harm.",
      "Lin treated the house as private property and social contact as optional. His neighbours viewed the street as a shared relationship network: casual greetings and barbecues created reciprocity and goodwill. Tools 1 and 3 explain that land belongs to a social place as well as a boundary. Lin requested cooperation before building rapport.",
      "Lin should explain his earlier distance and attend the next barbecue briefly: “Work kept me too isolated; I would like to know the neighbourhood better.” Before construction, he should visit affected neighbours, present the plans, and ask about sunlight, privacy, and noise. He should adjust reasonable details and invite feedback."
    ],
    'u9-case-b': [
      "Ms. Zhao offered certificates, compliance reports, and a fair lease, but the Māori land trust hesitated after she answered concerns about whakapapa and kaitiakitanga only with production standards and price. They felt she saw ancestral land as a production base.",
      "Zhao treated legal compliance and financial value as sufficient evidence of good faith. The trust understood land through ancestry, identity, and guardianship obligations to future generations. Tool 3 explains this deeper place relationship. Her documents addressed commercial risk but ignored the moral relationship to the trust’s decision.",
      "Zhao should begin by listening and say, “We recognize your role as kaitiaki and want our proposal to honour that responsibility.” She should add measurable environmental protections, local employment, community benefits, and shared land-health monitoring. A community visit and small trial can precede the lease. The trust should explain its guardianship criteria. "
    ],
    'u9-case-c': [
      "Wang Rui presented a strong plan but declared his strategy the most efficient and asked everyone to follow it. His Australian colleagues withdrew because the tone sounded superior, although he intended confidence, clarity, and responsibility.",
      "Wang treated decisive self-presentation as proof of competence. His team valued egalitarian discussion and resisted tall-poppy behaviour: claims of personal superiority threatened equal participation. Tool 2 distinguishes visible competence from status display. The team objected less to his ideas than to closing discussion before others could contribute.",
      "Wang should retain the plan but frame it as provisional: “Here is one possible structure; what would you improve from your experience?” He should explain evidence briefly, invite disagreement, and combine useful suggestions, saying, “Could we test Emma’s idea alongside this timeline?” He should credit the team’s improvements. This preserves clear leadership while creating shared ownership and respect."
    ]
  };

  (C.cases || []).forEach(function (c) {
    var e = C.caseEssays[c.id];
    if (e) {
      c.essayTitle = 'Case ' + (c.letter || '') + ': ' + c.title;
      c.essay = e;
    }
  });
})(window.COURSE = window.COURSE || {});
