/* Questions: B2 Vocabulary, theme 20 Quality, Degree and Importance (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B2|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B2|vocabulary|20|mc|easy": [
    {"type": "mc", "prompt": "This old phone is ___ now, because it does not turn on at all.", "options": ["useless", "accurate", "constant", "final"], "explanation": "Not helpful at all is useless."},
    {"type": "mc", "prompt": "The teacher said my answer was ___ and showed me the mistake.", "options": ["incorrect", "actual", "promising", "possible"], "explanation": "Not right, with a mistake, is incorrect."},
    {"type": "mc", "prompt": "Our problem is only ___, such as a small mark on the paper, and nothing serious.", "options": ["minor", "absolute", "innovative", "average"], "explanation": "Small and not very important is minor."},
    {"type": "mc", "prompt": "We had ___ feelings about the move, because we were happy and sad at the same time.", "options": ["mixed", "additional", "progressive", "tiny"], "explanation": "Made of different kinds is mixed."},
    {"type": "mc", "prompt": "The film about a lost dog was so ___ that many people cried.", "options": ["moving", "accurate", "crucial", "correct"], "explanation": "Making you feel strong emotions is moving."},
    {"type": "mc", "prompt": "She wanted ___ coffee, so she bought powder to mix with hot water.", "options": ["instant", "conscious", "minor", "important"], "explanation": "Happening at once is instant."},
    {"type": "mc", "prompt": "For ___ information, please visit our website or ask at the desk.", "options": ["additional", "adequate", "identical", "minor"], "explanation": "More than what you already have is additional."},
    {"type": "mc", "prompt": "In summer, my brother's job in the shop is ___, and then he will go back to school.", "options": ["temporary", "constant", "extraordinary", "common"], "explanation": "Lasting only a short time is temporary."}
  ],
  "B2|vocabulary|20|mc|medium": [
    {"type": "mc", "prompt": "Is it ___ to wear jeans to the party, or do I need a suit?", "options": ["acceptable", "abstract", "additional", "constant"], "explanation": "Good enough and allowed is acceptable."},
    {"type": "mc", "prompt": "The map is very ___, so you will not get lost on the way.", "options": ["accurate", "intense", "permanent", "vital"], "explanation": "Exactly right is accurate."},
    {"type": "mc", "prompt": "We have ___ food for tonight, but we will need more for tomorrow.", "options": ["adequate", "incorrect", "moving", "outstanding"], "explanation": "Enough, but not more, is adequate."},
    {"type": "mc", "prompt": "Shorts are not ___ clothes for a job interview.", "options": ["appropriate", "complicated", "instant", "useless"], "explanation": "Right for the place is appropriate."},
    {"type": "mc", "prompt": "Nobody understands the rules of this game, because they are so ___.", "options": ["complicated", "considerable", "extraordinary", "incorrect"], "explanation": "Hard to understand because of many parts is complicated."},
    {"type": "mc", "prompt": "After the accident, he was ___ and could talk to the doctor.", "options": ["conscious", "instant", "promising", "universal"], "explanation": "Able to know what is happening is conscious."},
    {"type": "mc", "prompt": "It was hard to sleep because of the ___ noise from the road.", "options": ["constant", "reasonable", "unique", "useless"], "explanation": "Happening all the time is constant."},
    {"type": "mc", "prompt": "We have been given a ___ plan, in which every step is explained.", "options": ["detailed", "dramatic", "fundamental", "basic"], "explanation": "Giving a lot of information is detailed."}
  ],
  "B2|vocabulary|20|mc|hard": [
    {"type": "mc", "prompt": "You must have ___ silence in the exam room, so please do not say a word.", "options": ["absolute", "minor", "universal", "voluntary"], "explanation": "Complete, with no limit, is absolute."},
    {"type": "mc", "prompt": "Love and freedom are ___ ideas, because you cannot touch them.", "options": ["abstract", "genuine", "reasonable", "subsequent"], "explanation": "About ideas, not real things, is abstract."},
    {"type": "mc", "prompt": "Regular exercise is ___ for your health, and it also helps you sleep.", "options": ["beneficial", "contemporary", "intended", "steady"], "explanation": "Good for someone is beneficial."},
    {"type": "mc", "prompt": "The ___ reason for the delay was a broken bridge on the main road.", "options": ["chief", "limited", "neutral", "realistic"], "explanation": "Most important is chief.", "targetType": "adjective"},
    {"type": "mc", "prompt": "Last night's storm has done ___ damage to the village, which will cost a lot to repair.", "options": ["considerable", "appropriate", "fundamental", "realistic"], "explanation": "Large in amount is considerable."},
    {"type": "mc", "prompt": "This museum shows ___ art by artists who are alive today.", "options": ["contemporary", "progressive", "severe", "valid"], "explanation": "Of the present time is contemporary."},
    {"type": "mc", "prompt": "It is ___ that you arrive on time, because the train will have left if you are late.", "options": ["crucial", "additional", "overall", "limited"], "explanation": "Extremely important is crucial."},
    {"type": "mc", "prompt": "Our twin cousins look the same, but their voices are quite ___ and easy to tell apart.", "options": ["distinct", "chief", "considerable", "unknown"], "explanation": "Clearly different is distinct."}
  ],
  "B2|vocabulary|20|mc|veryhard": [
    {"type": "mc", "prompt": "Respect is ___ to any good friendship, and without it nothing works.", "options": ["fundamental", "abstract", "genuine", "unexpected"], "explanation": "Basic and very important is fundamental."},
    {"type": "mc", "prompt": "The company is famous for its ___ designs, such as phones that fold in half.", "options": ["innovative", "considerable", "identical", "limited"], "explanation": "Using new ideas is innovative."},
    {"type": "mc", "prompt": "Please give me ___ directions, because I am new here and I get lost easily.", "options": ["precise", "overall", "predictable", "temporary"], "explanation": "Exact and clear is precise."},
    {"type": "mc", "prompt": "I had guessed the ending of the story after the first page, because it was so ___.", "options": ["predictable", "contemporary", "moving", "prior"], "explanation": "Easy to know before it happens is predictable."},
    {"type": "mc", "prompt": "You need ___ permission from the school before you can go on the trip.", "options": ["prior", "beneficial", "innovative", "permanent"], "explanation": "Coming before is prior."},
    {"type": "mc", "prompt": "This school is very ___ and uses new ways of teaching.", "options": ["progressive", "adequate", "subsequent", "valid"], "explanation": "Using new ideas and getting better is progressive."},
    {"type": "mc", "prompt": "Your plan is not ___, because you cannot save a thousand dollars in one week.", "options": ["realistic", "extraordinary", "initial", "intense"], "explanation": "Based on what is possible is realistic."},
    {"type": "mc", "prompt": "It is ___ that a child who has only played for a year can play the piano so well.", "options": ["remarkable", "actual", "precise", "voluntary"], "explanation": "Unusual and worth noticing is remarkable."}
  ],
  "B2|vocabulary|20|fill|easy": [
    {"type": "fill", "before": "The name of the writer is ", "after": "  , so nobody can say who wrote the old song.", "answer": "unknown", "bank": ["unknown", "intense", "progressive"], "explanation": "Something that people do not know is unknown."},
    {"type": "fill", "before": "We were surprised by the ", "after": "  news that the school will close on Friday.", "answer": "unexpected", "bank": ["unexpected", "dynamic", "promising"], "explanation": "Something that you did not think would happen is unexpected."},
    {"type": "fill", "before": "The ", "after": "  reason for the delay was a broken window, and not the rain.", "answer": "actual", "bank": ["actual", "predictable", "universal"], "explanation": "Real is actual."},
    {"type": "fill", "before": "You can choose from ", "after": "  colors, such as red, blue, green and yellow.", "answer": "multiple", "bank": ["multiple", "chief", "initial"], "explanation": "Many is multiple."},
    {"type": "fill", "before": "Please book early, because the number of spots in this course is ", "after": "  .", "answer": "limited", "bank": ["limited", "absolute", "remarkable"], "explanation": "Small in number is limited."},
    {"type": "fill", "before": "Peace for all people is a great ", "after": "  that many people dream about.", "answer": "ideal", "bank": ["ideal", "complex", "approach"], "explanation": "An idea of the best way things could be is an ideal."},
    {"type": "fill", "before": "In the desert, the weather goes from one ", "after": "  to the other: hot by day and freezing at night.", "answer": "extreme", "bank": ["extreme", "positive", "principle"], "explanation": "The very end of a range is an extreme."},
    {"type": "fill", "before": "This job is far from home, but one ", "after": "  is the high salary.", "answer": "positive", "bank": ["positive", "extreme", "concept"], "explanation": "A good thing about something is a positive."}
  ],
  "B2|vocabulary|20|fill|medium": [
    {"type": "fill", "before": "The change in the weather was ", "after": ": within an hour, the sunny sky had turned dark.", "answer": "dramatic", "bank": ["dramatic", "conscious", "instant"], "explanation": "Sudden and very big is dramatic."},
    {"type": "fill", "before": "The old library has suffered ", "after": " damage from the fire, and many rooms have been lost.", "answer": "extensive", "bank": ["extensive", "appropriate", "temporary"], "explanation": "Covering a large area is extensive."},
    {"type": "fill", "before": "Her talent for music is ", "after": "  , and everybody says she is one in a million.", "answer": "extraordinary", "bank": ["extraordinary", "detailed", "severe"], "explanation": "Very unusual and much better than usual is extraordinary."},
    {"type": "fill", "before": "Safer streets were the ", "after": "  result of the new rule, but it also made them quieter.", "answer": "intended", "bank": ["intended", "complicated", "extensive"], "explanation": "Planned or meant is intended."},
    {"type": "fill", "before": "Her ", "after": "  work in the school won a prize, and the teachers wrote about it in the newspaper.", "answer": "outstanding", "bank": ["outstanding", "intended", "unexpected"], "explanation": "Much better than others is outstanding."},
    {"type": "fill", "before": "My brother wants ", "after": "  work, because he is tired of changing his job every year.", "answer": "permanent", "bank": ["permanent", "accurate", "genuine"], "explanation": "Lasting forever, or for a very long time, is permanent."},
    {"type": "fill", "before": "Many clubs want to sign the young player, because his future looks ", "after": "  .", "answer": "promising", "bank": ["promising", "acceptable", "valid"], "explanation": "Likely to be good is promising."},
    {"type": "fill", "before": "Many students can afford the ticket, because the price is ", "after": "  .", "answer": "reasonable", "bank": ["reasonable", "distinct", "outstanding"], "explanation": "Fair and sensible is reasonable."}
  ],
  "B2|vocabulary|20|fill|hard": [
    {"type": "fill", "before": "The new sports ", "after": "  has two pools, a gym and a tennis court.", "answer": "complex", "bank": ["complex", "ideal", "advantage", "phase"], "explanation": "A group of buildings for one purpose is a complex."},
    {"type": "fill", "before": "This young manager is ", "after": "  , full of energy and ideas for the company.", "answer": "dynamic", "bank": ["dynamic", "initial", "unknown", "limited"], "explanation": "Full of energy and new ideas is dynamic."},
    {"type": "fill", "before": "Is this bag ", "after": "  leather, or is it plastic?", "answer": "genuine", "bank": ["genuine", "contemporary", "extensive", "precise"], "explanation": "Real, and not false, is genuine."},
    {"type": "fill", "before": "I cannot see any difference between these photos, because they are ", "after": "  .", "answer": "identical", "bank": ["identical", "fundamental", "reasonable", "voluntary"], "explanation": "Exactly the same is identical."},
    {"type": "fill", "before": "My ", "after": " plan had been to stay for a week, but I ended up staying for a month.", "answer": "initial", "bank": ["initial", "crucial", "distinct", "extensive"], "explanation": "First, at the beginning, is initial."},
    {"type": "fill", "before": "There was ", "after": "  heat in the room, and everybody wanted to go outside.", "answer": "intense", "bank": ["intense", "detailed", "identical", "neutral"], "explanation": "Very strong is intense."},
    {"type": "fill", "before": "Judges must stay ", "after": "  and must not take the side of either person.", "answer": "neutral", "bank": ["neutral", "chief", "dramatic", "unique"], "explanation": "Not taking either side is neutral."},
    {"type": "fill", "before": "Our ", "after": "  result for the project was good, although some parts did not work.", "answer": "overall", "bank": ["overall", "mixed", "realistic", "steady"], "explanation": "Thinking about the whole is overall.", "targetType": "adjective"}
  ],
  "B2|vocabulary|20|fill|veryhard": [
    {"type": "fill", "before": "The storm brought ", "after": "  flooding to the north, and many roads were closed.", "answer": "severe", "bank": ["severe", "multiple", "overall", "vital"], "explanation": "Very serious is severe."},
    {"type": "fill", "before": "Growth in this company has been ", "after": "  for five years, with no sudden changes.", "answer": "steady", "bank": ["steady", "acceptable", "prior", "moving"], "explanation": "Continuing at the same rate is steady."},
    {"type": "fill", "before": "Everything changed because of the ", "after": " events of that week, which nobody had expected.", "answer": "subsequent", "bank": ["subsequent", "beneficial", "conscious", "dynamic"], "explanation": "Coming after is subsequent."},
    {"type": "fill", "before": "Every person's voice is ", "after": "  , so no two people sound exactly the same.", "answer": "unique", "bank": ["unique", "mixed", "precise", "prior"], "explanation": "The only one of its kind is unique."},
    {"type": "fill", "before": "Music is ", "after": "  : people in every country understand it.", "answer": "universal", "bank": ["universal", "abstract", "distinct", "multiple"], "explanation": "True for everyone is universal."},
    {"type": "fill", "before": "Your passport has run out, so it is no longer ", "after": ".", "answer": "valid", "bank": ["valid", "crucial", "neutral", "unknown"], "explanation": "Accepted by law is valid."},
    {"type": "fill", "before": "Water is ", "after": "  for life, because no plant or animal can live without it.", "answer": "vital", "bank": ["vital", "mixed", "steady", "subsequent"], "explanation": "Something that we cannot live without is vital for us."},
    {"type": "fill", "before": "Joining the club is ", "after": "  , because nobody forces you to take part.", "answer": "voluntary", "bank": ["voluntary", "multiple", "severe", "unique"], "explanation": "Done because you want to is voluntary."}
  ],
  "B2|vocabulary|20|tf|easy": [
    {"type": "tf", "prompt": "Something useless is very helpful, and everybody wants it.", "answer": false, "target": "useless", "explanation": "Useless means not helpful."},
    {"type": "tf", "prompt": "Incorrect answers have a mistake in them.", "answer": true, "target": "incorrect", "explanation": "Incorrect means not right."},
    {"type": "tf", "prompt": "A minor problem is small and not very important.", "answer": true, "target": "minor", "explanation": "Minor means small."},
    {"type": "tf", "prompt": "In a mixed salad, there is only one kind of vegetable.", "answer": false, "target": "mixed", "explanation": "Mixed means different kinds."},
    {"type": "tf", "prompt": "When a film is moving, it makes you feel strong emotions.", "answer": true, "target": "moving", "explanation": "Moving means touching your feelings."},
    {"type": "tf", "prompt": "Instant coffee takes a long time to make.", "answer": false, "target": "instant", "explanation": "Instant means at once."},
    {"type": "tf", "prompt": "Additional help means help on top of the help that you already have.", "answer": true, "target": "additional", "explanation": "Additional means more."},
    {"type": "tf", "prompt": "Temporary jobs last for many years.", "answer": false, "target": "temporary", "explanation": "Temporary means for a short time."}
  ],
  "B2|vocabulary|20|tf|medium": [
    {"type": "tf", "prompt": "Behavior that is acceptable is allowed.", "answer": true, "target": "acceptable", "explanation": "Acceptable means allowed."},
    {"type": "tf", "prompt": "An accurate answer has many mistakes.", "answer": false, "target": "accurate", "explanation": "Accurate means exactly right."},
    {"type": "tf", "prompt": "If you have an adequate amount of food, you have far too much.", "answer": false, "target": "adequate", "explanation": "Adequate means enough."},
    {"type": "tf", "prompt": "Appropriate clothes are right for the time and the place.", "answer": true, "target": "appropriate", "explanation": "Appropriate means right for the place."},
    {"type": "tf", "prompt": "When something is complicated, it is very easy to understand.", "answer": false, "target": "complicated", "explanation": "Complicated means hard to understand."},
    {"type": "tf", "prompt": "If a patient is conscious, he can see and hear and knows what is happening.", "answer": true, "target": "conscious", "explanation": "Conscious means able to know what is happening."},
    {"type": "tf", "prompt": "Constant noise stops and starts every few minutes.", "answer": false, "target": "constant", "explanation": "Constant means all the time."},
    {"type": "tf", "prompt": "A detailed report gives a lot of information about small things.", "answer": true, "target": "detailed", "explanation": "Detailed means with many facts."}
  ],
  "B2|vocabulary|20|tf|hard": [
    {"type": "tf", "prompt": "Absolute silence means that there is no sound at all.", "answer": true, "target": "absolute", "explanation": "Absolute means complete."},
    {"type": "tf", "prompt": "An abstract idea is something that you can touch with your hands.", "answer": false, "target": "abstract", "explanation": "Abstract means about ideas."},
    {"type": "tf", "prompt": "Beneficial things are bad for you.", "answer": false, "target": "beneficial", "explanation": "Beneficial means good for you."},
    {"type": "tf", "prompt": "In a project, the chief problem is its most important problem.", "answer": true, "target": "chief", "explanation": "Chief means most important.", "targetType": "adjective"},
    {"type": "tf", "prompt": "If an amount of money is considerable, it is very small.", "answer": false, "target": "considerable", "explanation": "Considerable means large."},
    {"type": "tf", "prompt": "Contemporary music is the music of today.", "answer": true, "target": "contemporary", "explanation": "Contemporary means of today."},
    {"type": "tf", "prompt": "Crucial steps do not matter at all.", "answer": false, "target": "crucial", "explanation": "Crucial means extremely important."},
    {"type": "tf", "prompt": "Two distinct things are clearly different from each other.", "answer": true, "target": "distinct", "explanation": "Distinct means clearly different."}
  ],
  "B2|vocabulary|20|tf|veryhard": [
    {"type": "tf", "prompt": "A fundamental rule is a basic and very important rule.", "answer": true, "target": "fundamental", "explanation": "Fundamental means basic."},
    {"type": "tf", "prompt": "Innovative ideas are old ideas that people have used for years.", "answer": false, "target": "innovative", "explanation": "Innovative means new."},
    {"type": "tf", "prompt": "Precise answers are not exact and leave out many details.", "answer": false, "target": "precise", "explanation": "Precise means exact."},
    {"type": "tf", "prompt": "If something is predictable, you can know it before it happens.", "answer": true, "target": "predictable", "explanation": "Predictable means easy to know before it happens."},
    {"type": "tf", "prompt": "Prior knowledge is knowledge that you get after the lesson is over.", "answer": false, "target": "prior", "explanation": "Prior means coming before."},
    {"type": "tf", "prompt": "Progressive schools use new ideas and methods.", "answer": true, "target": "progressive", "explanation": "Progressive means using new ideas."},
    {"type": "tf", "prompt": "Realistic plans cannot possibly work.", "answer": false, "target": "realistic", "explanation": "Realistic means possible."},
    {"type": "tf", "prompt": "If you do something remarkable, people notice it because it is unusual.", "answer": true, "target": "remarkable", "explanation": "Remarkable means worth noticing."}
  ],
  "B2|vocabulary|20|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "useless", "right": "not helping you at all, like a pen with no ink"}, {"left": "mixed", "right": "made of different kinds, like a bag of nuts and fruit"}, {"left": "moving", "right": "making you feel strong emotions, like a very sad story"}, {"left": "unknown", "right": "not heard of by anybody, like a very new writer"}], "explanation": "An unknown writer sent a moving letter, which I found in a mixed pile of useless papers."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "incorrect", "right": "not right, like a wrong answer in a test"}, {"left": "additional", "right": "extra, on top of what you already have"}, {"left": "ideal", "right": "your picture of the best possible life"}, {"left": "extreme", "right": "the very end of a line, such as very hot or very cold"}], "explanation": "If your answer is incorrect, the teacher gives you additional exercises. My ideal vacation has no exercises and no extreme heat."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "minor", "right": "small and not important, like a tiny mark"}, {"left": "instant", "right": "happening at once, like soup that you make in a minute"}, {"left": "limited", "right": "not many, so that you must be quick"}, {"left": "positive", "right": "one good thing about a plan"}], "explanation": "The problem is minor and has an instant answer, and one positive is that only a limited number of people saw it."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "temporary", "right": "for a short time only, like a job for the summer"}, {"left": "unexpected", "right": "coming as a surprise, like a visit that nobody planned"}, {"left": "actual", "right": "real, such as the true cost of something"}, {"left": "multiple", "right": "more than one, like several doors"}], "explanation": "The actual cost of the temporary roof was quite unexpected, and we got multiple bills."}
  ],
  "B2|vocabulary|20|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "acceptable", "right": "good enough to be allowed"}, {"left": "accurate", "right": "right in every way, like a clock that shows the exact time"}, {"left": "dramatic", "right": "very sudden, like a big change in one day"}, {"left": "permanent", "right": "lasting forever, like a contract with no end date"}], "explanation": "An accurate report showed a dramatic change, and the new rule is acceptable as a permanent one."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "adequate", "right": "enough, but not more than you need"}, {"left": "complicated", "right": "with so many parts that it is hard to understand"}, {"left": "extraordinary", "right": "much better or stranger than usual"}, {"left": "intended", "right": "planned, or what somebody wanted to happen"}], "explanation": "The rules of this extraordinary game are complicated, so one short page is not adequate for the intended players."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "appropriate", "right": "right for the place, like clothes for a wedding"}, {"left": "conscious", "right": "able to see and hear and to know what is happening"}, {"left": "extensive", "right": "covering a very large area, such as a big forest"}, {"left": "promising", "right": "likely to do well in the future"}], "explanation": "The driver was still conscious, and after an extensive check the doctor chose an appropriate and promising treatment."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "constant", "right": "never stopping, like a noise all night"}, {"left": "detailed", "right": "with a lot of facts about small things"}, {"left": "outstanding", "right": "much better than all the others"}, {"left": "reasonable", "right": "fair and sensible, like a price that most people can pay"}], "explanation": "His outstanding, detailed letter suggested a reasonable way to stop the constant noise."}
  ],
  "B2|vocabulary|20|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "absolute", "right": "complete, such as total silence"}, {"left": "abstract", "right": "about an idea that you cannot touch"}, {"left": "genuine", "right": "real, and not a copy"}, {"left": "initial", "right": "coming first, such as the first idea"}], "explanation": "My initial idea was too abstract, but I had a genuine wish to help and absolute trust in my team."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "beneficial", "right": "good for you, like fruit and sleep"}, {"left": "chief", "right": "the most important, such as the main reason", "type": "adjective"}, {"left": "identical", "right": "the same in every way, like twins' T-shirts"}, {"left": "neutral", "right": "not on one side, like a referee"}], "explanation": "Sport is beneficial for the identical twins, and that is the chief reason why they play. The referee at their games must stay neutral, even when their father shouts."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "considerable", "right": "large, such as a big amount of money"}, {"left": "contemporary", "right": "of today, such as music by living artists"}, {"left": "intense", "right": "very strong, like a bright light"}, {"left": "complex", "right": "a group of buildings for one use, such as a big sports center"}], "explanation": "The contemporary sports complex has a considerable number of courts and an intense training program."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "crucial", "right": "so important that you cannot do without it"}, {"left": "distinct", "right": "clearly different from the others"}, {"left": "dynamic", "right": "always busy and ready to try something new"}, {"left": "overall", "right": "thinking about the whole thing, and not about parts", "type": "adjective"}], "explanation": "A dynamic team with a distinct style is crucial to the overall success of the club."}
  ],
  "B2|vocabulary|20|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "fundamental", "right": "basic, and the base of everything else"}, {"left": "innovative", "right": "using new ideas, like a phone that folds"}, {"left": "subsequent", "right": "coming after, like the next days"}, {"left": "steady", "right": "going on at the same speed"}], "explanation": "The innovative school kept its fundamental rules, and in subsequent years it grew at a steady pace."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "precise", "right": "exact, with every small thing right"}, {"left": "prior", "right": "coming before, such as a meeting before the party"}, {"left": "unique", "right": "the only one in the world"}, {"left": "voluntary", "right": "done because you choose to, not because you must"}], "explanation": "Our prior plan was very precise, but later a unique voluntary project changed it."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "predictable", "right": "easy to guess before it happens"}, {"left": "progressive", "right": "using new ideas to make things better"}, {"left": "vital", "right": "necessary for life"}, {"left": "severe", "right": "very bad, such as a storm that breaks houses"}], "explanation": "The severe storm was predictable, so the progressive city had vital supplies ready."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "realistic", "right": "based on real facts, so that it can happen"}, {"left": "remarkable", "right": "so unusual that people notice it"}, {"left": "universal", "right": "true for everyone in the world"}, {"left": "valid", "right": "accepted by law, such as a ticket that has not run out"}], "explanation": "Be realistic: it is a universal rule that you need a valid ticket, even if your story is remarkable."}
  ]
});
