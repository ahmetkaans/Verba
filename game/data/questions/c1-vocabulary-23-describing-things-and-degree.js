/* Questions: C1 Vocabulary, theme 23 Describing Things and Degree (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|23|mc|easy": [
    {"type": "mc", "prompt": "Most people felt that the judge's decision was ___, because it was fair to both sides.", "options": ["just", "minute", "gross", "alike"], "explanation": "A just decision is fair and right."},
    {"type": "mc", "prompt": "Scientists found ___ pieces of plastic, too small to see with your eyes alone.", "options": ["minute", "just", "superior", "contrary"], "explanation": "Minute here means extremely small."},
    {"type": "mc", "prompt": "My grandmother always gives ___ advice, so I listen to her carefully.", "options": ["sound", "invisible", "rear", "crude"], "explanation": "Sound advice can be trusted."},
    {"type": "mc", "prompt": "The doctor told us that the situation was very ___ and that we should prepare ourselves.", "options": ["grave", "rear", "joint", "endless"], "explanation": "Grave means very serious.", "targetType": "adjective"},
    {"type": "mc", "prompt": "Our time at the beach was ___; it was the best day of the summer.", "options": ["terrific", "grave", "gross", "alike"], "explanation": "Terrific means very good."},
    {"type": "mc", "prompt": "My brother and I share one ___ bank account for the family business.", "options": ["joint", "invisible", "dense", "bare"], "explanation": "A joint account belongs to two people.", "targetType": "adjective"},
    {"type": "mc", "prompt": "Selling food that is past its date is one ___ mistake that could make people ill.", "options": ["gross", "alike", "terrific", "bizarre"], "explanation": "Gross here means very bad and clear."},
    {"type": "mc", "prompt": "The bacteria are so small that they are ___ to the human eye.", "options": ["invisible", "superior", "grave", "just"], "explanation": "Invisible means that you cannot see it."}
  ],
  "C1|vocabulary|23|mc|medium": [
    {"type": "mc", "prompt": "The ___ winter killed many young plants and left some villages without power.", "options": ["harsh", "exclusive", "terminal", "partial"], "explanation": "Harsh means very severe."},
    {"type": "mc", "prompt": "Her ideas were ___ in the success of the new program.", "options": ["instrumental", "terminal", "inappropriate", "irrelevant"], "explanation": "Instrumental means playing a key part."},
    {"type": "mc", "prompt": "The club is very ___: only fifty members can join each year.", "options": ["exclusive", "intact", "harsh", "irrelevant"], "explanation": "Exclusive means open only to some."},
    {"type": "mc", "prompt": "It took truly ___ effort to move the piano up the stairs.", "options": ["tremendous", "sole", "terminal", "inappropriate"], "explanation": "Tremendous means very great."},
    {"type": "mc", "prompt": "The report shows the ___ contrast between life in the city and life in the villages.", "options": ["stark", "instrumental", "partial", "sole"], "explanation": "Stark means sharp and clear."},
    {"type": "mc", "prompt": "He was the ___ person in the room who did not know the answer.", "options": ["sole", "tremendous", "harsh", "profound"], "explanation": "Sole means only one."},
    {"type": "mc", "prompt": "The old glass bowl was still ___ after falling from the shelf.", "options": ["intact", "strategic", "radical", "profound"], "explanation": "Intact means not damaged."},
    {"type": "mc", "prompt": "It would be ___ to tell jokes at such a sad ceremony.", "options": ["inappropriate", "intact", "scattered", "sole"], "explanation": "Inappropriate means not suitable."}
  ],
  "C1|vocabulary|23|mc|hard": [
    {"type": "mc", "prompt": "We laughed out of ___ relief when we saw that everyone was safe.", "options": ["sheer", "eligible", "viable", "accessible"], "explanation": "Sheer means complete."},
    {"type": "mc", "prompt": "Helping the children learn to read was hard work, but very ___.", "options": ["worthwhile", "nationwide", "underlying", "lesser"], "explanation": "Worthwhile means worth the effort."},
    {"type": "mc", "prompt": "The ___ power of the storm was clear from the broken roofs.", "options": ["destructive", "upcoming", "accessible", "minimal"], "explanation": "Destructive means causing great damage."},
    {"type": "mc", "prompt": "Please drain the ___ water from the plant pots.", "options": ["excess", "upcoming", "transparent", "influential"], "explanation": "Excess means more than is needed.", "targetType": "adjective"},
    {"type": "mc", "prompt": "Her accent is so ___ that you can tell where she grew up.", "options": ["pronounced", "nationwide", "viable", "worthwhile"], "explanation": "Pronounced means easy to notice."},
    {"type": "mc", "prompt": "The idea of working from home is very ___ to young parents.", "options": ["appealing", "latter", "minimal", "structural"], "explanation": "Appealing means attractive."},
    {"type": "mc", "prompt": "Of the two evils, we chose the ___ one.", "options": ["lesser", "eligible", "transparent", "viable"], "explanation": "Lesser means smaller or less bad."},
    {"type": "mc", "prompt": "She is one of the most ___ scientists of her generation; many follow her ideas.", "options": ["influential", "excess", "latter", "upcoming"], "explanation": "Influential means able to change opinions."}
  ],
  "C1|vocabulary|23|mc|veryhard": [
    {"type": "mc", "prompt": "The room has a ___ purpose: it is both an office and a guest bedroom.", "options": ["dual", "favorable", "prospective", "timely"], "explanation": "Dual means having two parts."},
    {"type": "mc", "prompt": "The author answered questions about her ___ book, which will appear in June.", "options": ["forthcoming", "varied", "comparable", "marginal"], "explanation": "Forthcoming means coming soon."},
    {"type": "mc", "prompt": "The farmers hope for ___ weather, with warm days and some rain.", "options": ["favorable", "generic", "integral", "respective"], "explanation": "Favorable means good and helpful."},
    {"type": "mc", "prompt": "The school held an open day for ___ students and their parents.", "options": ["prospective", "generic", "integral", "lengthy"], "explanation": "Prospective students may join later."},
    {"type": "mc", "prompt": "She is very ___ about what she reads and chooses only the best books.", "options": ["selective", "successive", "corresponding", "applicable"], "explanation": "Selective means careful in choosing."},
    {"type": "mc", "prompt": "The committee published its ___ report while the full study was still going on.", "options": ["interim", "varied", "comparable", "dual"], "explanation": "An interim report comes before the final one."},
    {"type": "mc", "prompt": "The shop sells ___ medicines, which cost less than the famous brands.", "options": ["generic", "dual", "lengthy", "integral"], "explanation": "Generic goods have no brand name."},
    {"type": "mc", "prompt": "The festival program is very ___, with music, dance and theater.", "options": ["varied", "dual", "interim", "respective"], "explanation": "Varied means of many kinds."}
  ],
  "C1|vocabulary|23|fill|easy": [
    {"type": "fill", "before": "Police are looking for the ", "after": " thief who has robbed ten shops this month.", "answer": "serial", "bank": ["serial", "joint", "bare"], "explanation": "A serial thief steals again and again."},
    {"type": "fill", "before": "This camera is ", "after": " to the old one: the pictures are much sharper.", "answer": "superior", "bank": ["superior", "rear", "mere"], "explanation": "Superior means better."},
    {"type": "fill", "before": "We expected rain, but the weather was quite ", "after": " to the forecast.", "answer": "contrary", "bank": ["contrary", "delicate", "dense"], "explanation": "Contrary means the opposite.", "targetType": "adjective"},
    {"type": "fill", "before": "Please handle these flowers with care; they are very ", "after": ".", "answer": "delicate", "bank": ["delicate", "serial", "countless"], "explanation": "Delicate things are easy to damage."},
    {"type": "fill", "before": "It is ", "after": " to think that you can learn a language in one night.", "answer": "absurd", "bank": ["absurd", "countless", "invisible"], "explanation": "Absurd means completely silly."},
    {"type": "fill", "before": "The two little dogs are so ", "after": " that even their owner mixes them up.", "answer": "alike", "bank": ["alike", "serial", "mere"], "explanation": "Alike means very similar.", "targetType": "adjective"},
    {"type": "fill", "before": "The ", "after": " window of the car was broken during the night.", "answer": "rear", "bank": ["rear", "absurd", "endless"], "explanation": "Rear means at the back.", "targetType": "adjective"},
    {"type": "fill", "before": "The ", "after": " thought of the exam made her feel sick.", "answer": "mere", "bank": ["mere", "absurd", "joint"], "explanation": "Mere means only."}
  ],
  "C1|vocabulary|23|fill|medium": [
    {"type": "fill", "before": "The new leader promised ", "after": " change, not just small improvements.", "answer": "radical", "bank": ["radical", "scattered", "occasional"], "explanation": "Radical means very deep and complete."},
    {"type": "fill", "before": "Workers must wear ", "after": " glasses when they cut metal.", "answer": "protective", "bank": ["protective", "irrelevant", "immense"], "explanation": "Protective things keep you safe."},
    {"type": "fill", "before": "After the storm, pieces of wood lay ", "after": " across the beach.", "answer": "scattered", "bank": ["scattered", "exclusive", "meaningful"], "explanation": "Scattered means spread around."},
    {"type": "fill", "before": "The nurse cares for patients with ", "after": " illnesses in their last months.", "answer": "terminal", "bank": ["terminal", "occasional", "protective"], "explanation": "A terminal illness cannot be cured and leads to death."},
    {"type": "fill", "before": "Your question is ", "after": " to our discussion, so let us move on.", "answer": "irrelevant", "bank": ["irrelevant", "strategic", "protective"], "explanation": "Irrelevant means not connected."},
    {"type": "fill", "before": "The film touched me in a very ", "after": " way; I thought about it for weeks.", "answer": "profound", "bank": ["profound", "terminal", "intact"], "explanation": "Profound means very deep."},
    {"type": "fill", "before": "Because we had already used half of the service, our refund was only ", "after": ".", "answer": "partial", "bank": ["partial", "scattered", "instrumental"], "explanation": "Partial means not complete."},
    {"type": "fill", "before": "Her test results were ", "after": "; no other student did nearly so well.", "answer": "exceptional", "bank": ["exceptional", "partial", "intact"], "explanation": "Exceptional means much better than usual."}
  ],
  "C1|vocabulary|23|fill|hard": [
    {"type": "fill", "before": "The heat this summer was ", "after": ": nobody had recorded anything like it.", "answer": "unprecedented", "bank": ["unprecedented", "eligible", "latter", "desirable"], "explanation": "Unprecedented means never seen before."},
    {"type": "fill", "before": "The bank wants to see whether the new business is ", "after": ".", "answer": "viable", "bank": ["viable", "latter", "sheer", "prospective"], "explanation": "Viable means able to succeed."},
    {"type": "fill", "before": "Only people aged eighteen or older are ", "after": " to vote.", "answer": "eligible", "bank": ["eligible", "viable", "transparent", "excess"], "explanation": "Eligible means having the right."},
    {"type": "fill", "before": "The company promised to be ", "after": " about how it spends money.", "answer": "transparent", "bank": ["transparent", "upcoming", "minimal", "influential"], "explanation": "Transparent here means open and honest."},
    {"type": "fill", "before": "Tickets for the ", "after": " concert went on sale yesterday.", "answer": "upcoming", "bank": ["upcoming", "transparent", "excess", "accessible"], "explanation": "Upcoming means coming soon."},
    {"type": "fill", "before": "The repair cost was ", "after": ", only a few dollars.", "answer": "minimal", "bank": ["minimal", "transparent", "viable", "influential"], "explanation": "Minimal means very small."},
    {"type": "fill", "before": "Good language skills are highly ", "after": " for this job.", "answer": "desirable", "bank": ["desirable", "eligible", "excess", "structural"], "explanation": "Desirable means worth having."},
    {"type": "fill", "before": "We can go by bus or by train; I prefer the ", "after": " option.", "answer": "latter", "bank": ["latter", "minimal", "accessible", "sheer"], "explanation": "The latter is the second of two.", "targetType": "adjective"}
  ],
  "C1|vocabulary|23|fill|veryhard": [
    {"type": "fill", "before": "The doctor's ", "after": " arrival saved the patient's life.", "answer": "timely", "bank": ["timely", "generic", "respective", "successive"], "explanation": "Timely means at the right moment."},
    {"type": "fill", "before": "After dinner, the guests went back to their ", "after": " homes.", "answer": "respective", "bank": ["respective", "timely", "lengthy", "forthcoming"], "explanation": "Respective means belonging to each one."},
    {"type": "fill", "before": "Fill in each name in the ", "after": " box next to its number.", "answer": "corresponding", "bank": ["corresponding", "lengthy", "favorable", "interim"], "explanation": "Corresponding means matching."},
    {"type": "fill", "before": "Working in a team is one ", "after": " part of the course.", "answer": "integral", "bank": ["integral", "forthcoming", "successive", "latter"], "explanation": "Integral means necessary."},
    {"type": "fill", "before": "After the ", "after": " delay, the plane finally took off.", "answer": "lengthy", "bank": ["lengthy", "applicable", "corresponding", "inherent"], "explanation": "Lengthy means very long."},
    {"type": "fill", "before": "Every sport has its ", "after": " risks, however careful you are.", "answer": "inherent", "bank": ["inherent", "forthcoming", "prospective", "timely"], "explanation": "Inherent means part of its nature."},
    {"type": "fill", "before": "The two salaries are ", "after": ", so the choice depends on other things.", "answer": "comparable", "bank": ["comparable", "dual", "interim", "integral"], "explanation": "Comparable means similar enough to compare."},
    {"type": "fill", "before": "The police carried out ", "after": " searches of every building in the street.", "answer": "systematic", "bank": ["systematic", "interim", "applicable", "marginal"], "explanation": "Systematic means done by a careful plan."}
  ],
  "C1|vocabulary|23|tf|easy": [
    {"type": "tf", "prompt": "A bare wall is one covered with paintings.", "answer": false, "target": "bare", "explanation": "Bare means with nothing on it."},
    {"type": "tf", "prompt": "An endless road seems to go on and on.", "answer": true, "target": "endless", "explanation": "It has no end in sight."},
    {"type": "tf", "prompt": "If something is bizarre, it is completely normal.", "answer": false, "target": "bizarre", "explanation": "Bizarre means very strange."},
    {"type": "tf", "prompt": "There are countless stars in the sky.", "answer": true, "target": "countless", "explanation": "Nobody can count them."},
    {"type": "tf", "prompt": "A dense forest has trees that grow close together.", "answer": true, "target": "dense", "explanation": "Dense means close together."},
    {"type": "tf", "prompt": "A crude tool is simple and not carefully made.", "answer": true, "target": "crude", "explanation": "It does the job roughly."},
    {"type": "tf", "prompt": "A just ruler treats people in an unfair way.", "answer": false, "target": "just", "explanation": "Just means fair."},
    {"type": "tf", "prompt": "A minute detail is very large and easy to see.", "answer": false, "target": "minute", "explanation": "Minute here means very small."}
  ],
  "C1|vocabulary|23|tf|medium": [
    {"type": "tf", "prompt": "A strategic decision is made without any thought for the future.", "answer": false, "target": "strategic", "explanation": "Strategic means planned for long-term goals."},
    {"type": "tf", "prompt": "An immense lake is very large.", "answer": true, "target": "immense", "explanation": "Immense means extremely large."},
    {"type": "tf", "prompt": "A substantial meal is a very small one.", "answer": false, "target": "substantial", "explanation": "Substantial means large."},
    {"type": "tf", "prompt": "A meaningful talk is one that matters to the people in it.", "answer": true, "target": "meaningful", "explanation": "It is serious and important."},
    {"type": "tf", "prompt": "Occasional rain means that it rains all day, every day.", "answer": false, "target": "occasional", "explanation": "Occasional means now and then."},
    {"type": "tf", "prompt": "Harsh words are warm and kind.", "answer": false, "target": "harsh", "explanation": "Harsh words hurt."},
    {"type": "tf", "prompt": "If you were instrumental in a project, you played an important part.", "answer": true, "target": "instrumental", "explanation": "You helped to make it happen."},
    {"type": "tf", "prompt": "An exclusive offer is one that only certain people can get.", "answer": true, "target": "exclusive", "explanation": "It is limited to some."}
  ],
  "C1|vocabulary|23|tf|hard": [
    {"type": "tf", "prompt": "A structural problem is a problem with the color and style of a building.", "answer": false, "target": "structural", "explanation": "It concerns how a thing is built."},
    {"type": "tf", "prompt": "A moderate temperature is neither very high nor very low.", "answer": true, "target": "moderate", "explanation": "Moderate means in the middle."},
    {"type": "tf", "prompt": "An accessible website is one that looks very beautiful.", "answer": false, "target": "accessible", "explanation": "Accessible means easy to use."},
    {"type": "tf", "prompt": "The underlying cause of a problem is the most recent event before it.", "answer": false, "target": "underlying", "explanation": "It is hidden under the surface."},
    {"type": "tf", "prompt": "A nationwide ban applies in several countries at once.", "answer": false, "target": "nationwide", "explanation": "It applies to the whole country."},
    {"type": "tf", "prompt": "Sheer luck is luck without any skill or plan.", "answer": true, "target": "sheer", "explanation": "Sheer means nothing but."},
    {"type": "tf", "prompt": "If a task is worthwhile, the effort is well spent.", "answer": true, "target": "worthwhile", "explanation": "It is worth doing."},
    {"type": "tf", "prompt": "A destructive fire can ruin many homes.", "answer": true, "target": "destructive", "explanation": "It causes great damage."}
  ],
  "C1|vocabulary|23|tf|veryhard": [
    {"type": "tf", "prompt": "A notable fact is one that is worth mentioning.", "answer": true, "target": "notable", "explanation": "Notable means worth attention."},
    {"type": "tf", "prompt": "A large-scale project is a small job for one or two people.", "answer": false, "target": "large-scale", "explanation": "Large-scale means very big."},
    {"type": "tf", "prompt": "A marginal gain is a gain that comes at the end of the year.", "answer": false, "target": "marginal", "explanation": "Marginal means very small."},
    {"type": "tf", "prompt": "Three successive wins come one after another.", "answer": true, "target": "successive", "explanation": "Successive means following in a row."},
    {"type": "tf", "prompt": "A rule that is applicable to you is one that you wrote yourself.", "answer": false, "target": "applicable", "explanation": "Applicable means it concerns you."},
    {"type": "tf", "prompt": "A tool with a dual purpose can do two jobs.", "answer": true, "target": "dual", "explanation": "Dual means double."},
    {"type": "tf", "prompt": "A forthcoming event is one that happens every year.", "answer": false, "target": "forthcoming", "explanation": "It is still to come."},
    {"type": "tf", "prompt": "Favorable conditions make success more likely.", "answer": true, "target": "favorable", "explanation": "They help."}
  ],
  "C1|vocabulary|23|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "sound", "right": "like advice that you can trust"}, {"left": "grave", "right": "a mistake that could cost lives", "type": "adjective"}, {"left": "terrific", "right": "a party that everyone loved"}, {"left": "joint", "right": "an account that a couple share", "type": "adjective"}], "explanation": "Our joint plan seemed sound at first. Then a grave problem appeared, and nobody felt terrific about it."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "gross", "right": "like treating a worker in a clearly unfair way"}, {"left": "invisible", "right": "like air"}, {"left": "serial", "right": "used about a thief who strikes again and again"}, {"left": "superior", "right": "of a higher quality than the rest"}], "explanation": "The report describes gross errors and a serial thief. The old lock was nearly invisible in the dark, so we bought a superior one."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "contrary", "right": "an opinion that goes the other way", "type": "adjective"}, {"left": "delicate", "right": "like a thin glass flower"}, {"left": "absurd", "right": "a rule that says fish must wear hats"}, {"left": "alike", "right": "two sisters who look the same", "type": "adjective"}], "explanation": "Though the twins look alike, they hold contrary views. It would be absurd to raise such a delicate subject at dinner."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "rear", "right": "where the back wheels are", "type": "adjective"}, {"left": "mere", "right": "a child of only five"}, {"left": "bare", "right": "a tree in winter"}, {"left": "endless", "right": "a road that seems to go on forever"}], "explanation": "From the rear seat, the mere sight of the endless, bare hills made me tired."}
  ],
  "C1|vocabulary|23|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "tremendous", "right": "the noise of fifty thousand fans"}, {"left": "stark", "right": "the difference between rich and poor, shown in plain numbers"}, {"left": "sole", "right": "the one and only survivor"}, {"left": "intact", "right": "a glass that fell and did not break"}], "explanation": "The stark truth is that one family was the sole owner. Their house took a tremendous beating in the storm but stayed intact."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "inappropriate", "right": "wearing beach clothes to a job interview"}, {"left": "radical", "right": "changing the whole system from the bottom"}, {"left": "protective", "right": "a helmet and gloves"}, {"left": "scattered", "right": "toys here and there on the floor"}], "explanation": "It is inappropriate to leave tools scattered around. A radical new rule makes protective clothing required."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "terminal", "right": "an illness that will end in death"}, {"left": "irrelevant", "right": "a question about shoes in a math lesson"}, {"left": "profound", "right": "an experience that changes how you see life"}, {"left": "partial", "right": "half of the money back"}], "explanation": "For a patient with a terminal illness, money can seem irrelevant. Even partial relief has a profound effect."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "exceptional", "right": "a student who is far better than usual"}, {"left": "strategic", "right": "a move planned many steps ahead"}, {"left": "immense", "right": "like the size of an ocean"}, {"left": "substantial", "right": "a large part of the budget"}], "explanation": "An exceptional manager made a strategic move that brought immense profit and a substantial pay raise."}
  ],
  "C1|vocabulary|23|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "excess", "right": "the bags over the limit at the airport", "type": "adjective"}, {"left": "pronounced", "right": "an accent you notice at once"}, {"left": "appealing", "right": "a menu that makes you hungry"}, {"left": "lesser", "right": "the smaller of two problems"}], "explanation": "Excess sugar has a pronounced effect on health. Fruit is an appealing choice, and one small cake is the lesser problem."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "influential", "right": "a thinker whose ideas shape a generation"}, {"left": "unprecedented", "right": "something that nobody has seen before"}, {"left": "viable", "right": "a plan that can actually work"}, {"left": "eligible", "right": "old enough and allowed to vote"}], "explanation": "An influential writer said the plan was viable. An unprecedented number of people were eligible to join."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "transparent", "right": "like clean window glass"}, {"left": "upcoming", "right": "next month's election"}, {"left": "minimal", "right": "hardly any effort"}, {"left": "desirable", "right": "a quality that employers hope to find"}], "explanation": "Before the upcoming vote, it is desirable that costs are transparent and waste is minimal."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "latter", "right": "of tea and coffee, coffee", "type": "adjective"}, {"left": "structural", "right": "a crack in the wall that holds up the roof"}, {"left": "moderate", "right": "neither hot nor cold"}, {"left": "accessible", "right": "a building with no steps at the door"}], "explanation": "We can rebuild or repair; the latter needs only moderate structural work and keeps the hall accessible."}
  ],
  "C1|vocabulary|23|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "prospective", "right": "someone who may soon buy the house"}, {"left": "selective", "right": "a school that takes only a few applicants"}, {"left": "interim", "right": "a leader until the election"}, {"left": "generic", "right": "a medicine without a brand name"}], "explanation": "The interim manager is selective: she shows only generic samples to prospective clients at first."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "varied", "right": "a menu with soups, fish and fruit"}, {"left": "timely", "right": "help that arrives just when needed"}, {"left": "respective", "right": "each person's own, as with hotel rooms"}, {"left": "corresponding", "right": "the number that matches the letter"}], "explanation": "The teams gave varied and timely answers, each in the corresponding space beside their respective names."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "integral", "right": "like the engine in a car"}, {"left": "lengthy", "right": "a speech of three hours"}, {"left": "inherent", "right": "the risk that comes with climbing"}, {"left": "comparable", "right": "two prices that are close enough to set side by side"}], "explanation": "A lengthy debate is an integral part of the process. The inherent risks of the two plans are comparable."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "systematic", "right": "checking every room in order"}, {"left": "notable", "right": "an event worth writing down"}, {"left": "large-scale", "right": "a project that covers a whole region"}, {"left": "marginal", "right": "a change so small it hardly matters"}], "explanation": "A systematic, large-scale study found one notable effect and several marginal ones."}
  ]
});
