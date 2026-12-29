/* Questions: C1 Vocabulary, theme 21 Change, Growth and Decline (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|21|mc|easy": [
    {"type": "mc", "prompt": "The driver had to ___ slowly into the narrow space between two vans.", "options": ["reverse", "spark", "vanish", "drift"], "explanation": "When you reverse, you drive backward.", "targetType": "verb"},
    {"type": "mc", "prompt": "The guard raised his hand to ___ the cars while the children crossed.", "options": ["halt", "spark", "boost", "thrive"], "explanation": "When you halt, you make something stop.", "targetType": "verb"},
    {"type": "mc", "prompt": "Wool sweaters may ___ if you wash them in very hot water.", "options": ["shrink", "postpone", "initiate", "resume"], "explanation": "To shrink means to get smaller."},
    {"type": "mc", "prompt": "The cat got down low and then began to ___ onto the high shelf.", "options": ["leap", "fade", "initiate", "substitute"], "explanation": "When you leap, you jump.", "targetType": "verb"},
    {"type": "mc", "prompt": "Our old printer broke, so we ordered its ___ from the same company.", "options": ["replacement", "transformation", "removal", "emergence"], "explanation": "A replacement takes the place of the old one."},
    {"type": "mc", "prompt": "After a short break for lunch, the meeting will ___ at two.", "options": ["resume", "vanish", "shrink", "boost"], "explanation": "To resume is to start again."},
    {"type": "mc", "prompt": "His angry words could ___ a serious argument.", "options": ["spark", "vanish", "shrink", "regain"], "explanation": "To spark means to make something begin."},
    {"type": "mc", "prompt": "Over the years, the bright colors of the curtains began to ___.", "options": ["fade", "initiate", "boost", "reverse"], "explanation": "To fade is to lose color."}
  ],
  "C1|vocabulary|21|mc|medium": [
    {"type": "mc", "prompt": "Please ___ the screws, or the shelf will fall off the wall.", "options": ["tighten", "loom", "prevail", "plunge"], "explanation": "When you tighten, you make firm."},
    {"type": "mc", "prompt": "The hospital was not ready for the sudden ___ of patients after the flu spread.", "options": ["surge", "adjustment", "revival", "emergence"], "explanation": "A surge is a sudden rise.", "targetType": "noun"},
    {"type": "mc", "prompt": "The team won three games in a row and did not want to lose its ___.", "options": ["momentum", "surge", "replacement", "substitution"], "explanation": "Momentum is the force that carries things forward."},
    {"type": "mc", "prompt": "A group of young people is trying to ___ the old village dance that nobody remembers.", "options": ["revive", "prevail", "terminate", "thrive"], "explanation": "When you revive, you bring back."},
    {"type": "mc", "prompt": "The two programs run ___, so you can watch both screens at once.", "options": ["simultaneously", "continually", "freely", "purely"], "explanation": "Simultaneously means at the same time."},
    {"type": "mc", "prompt": "The workers change jobs in a weekly ___, so that no one does the same task all month.", "options": ["rotation", "removal", "adjustment", "revival"], "explanation": "Rotation means taking turns."},
    {"type": "mc", "prompt": "The ___ of the old paint took three days before we could start on the walls.", "options": ["removal", "momentum", "rotation", "adjustment"], "explanation": "Removal means taking something away."},
    {"type": "mc", "prompt": "In the end, common sense will ___, and the strange rule will be dropped.", "options": ["prevail", "tighten", "terminate", "revive"], "explanation": "To prevail is to win."}
  ],
  "C1|vocabulary|21|mc|hard": [
    {"type": "mc", "prompt": "Stir the powder until it begins to ___ completely in the water.", "options": ["dissolve", "rotate", "linger", "soar"], "explanation": "To dissolve means to mix in and disappear."},
    {"type": "mc", "prompt": "Scientists study the ___ changes that gave some fish the ability to walk on land.", "options": ["evolutionary", "seasonal", "marginal", "radical"], "explanation": "Evolutionary changes happen over many generations."},
    {"type": "mc", "prompt": "The ___ of the old theater took two years, and now it looks as it did in 1900.", "options": ["restoration", "conversion", "adaptation", "accumulation"], "explanation": "Restoration brings back the old state."},
    {"type": "mc", "prompt": "The ___ of the old school into apartments created thirty homes.", "options": ["conversion", "restoration", "revival", "momentum"], "explanation": "Conversion changes one thing into another."},
    {"type": "mc", "prompt": "The wheel continued to ___ for a minute after the engine stopped.", "options": ["rotate", "linger", "weaken", "persist"], "explanation": "To rotate means to turn around."},
    {"type": "mc", "prompt": "After the guests left, the smell of their flowers seemed to ___ in the hall.", "options": ["linger", "soar", "mobilize", "widen"], "explanation": "To linger is to stay on."},
    {"type": "mc", "prompt": "On the empty highway, he began to ___ and soon reached top speed.", "options": ["accelerate", "dissolve", "mobilize", "persist"], "explanation": "When you accelerate, you go faster."},
    {"type": "mc", "prompt": "We watched the large bird ___ high above the valley without moving its wings.", "options": ["soar", "mobilize", "weaken", "persist"], "explanation": "When you soar, you rise or fly high."}
  ],
  "C1|vocabulary|21|mc|veryhard": [
    {"type": "mc", "prompt": "The ceremony will ___ at ten o'clock, so please be in your seats before that.", "options": ["commence", "diminish", "deteriorate", "accumulate"], "explanation": "When you commence, you begin."},
    {"type": "mc", "prompt": "The old machines will ___ to work if nobody repairs them.", "options": ["cease", "bolster", "escalate", "heighten"], "explanation": "When you cease, you stop."},
    {"type": "mc", "prompt": "My license will ___ in June, so I must apply for a new one.", "options": ["expire", "intensify", "bolster", "heighten"], "explanation": "To expire means to run out."},
    {"type": "mc", "prompt": "A new promotion will ___ her to the position of senior manager.", "options": ["elevate", "cease", "deteriorate", "diminish"], "explanation": "When you elevate, you raise."},
    {"type": "mc", "prompt": "Even the loudest complaints ___ over time when people are listened to.", "options": ["diminish", "elevate", "expire", "intensify"], "explanation": "To diminish means to grow less."},
    {"type": "mc", "prompt": "If neither side steps back, the argument may ___ into open violence.", "options": ["escalate", "cease", "commence", "elevate"], "explanation": "To escalate is to grow worse."},
    {"type": "mc", "prompt": "Interest can ___ in your account for years without your noticing it.", "options": ["accumulate", "commence", "expire", "heighten"], "explanation": "When you accumulate, you build up."},
    {"type": "mc", "prompt": "The engineers made one small ___ to the design, and the noise disappeared.", "options": ["modification", "accumulation", "revival", "rotation"], "explanation": "A modification is a small change."}
  ],
  "C1|vocabulary|21|fill|easy": [
    {"type": "fill", "before": "With no wind and no engine, the little boat began to ", "after": " toward the rocks.", "answer": "drift", "bank": ["drift", "postpone", "regain"], "explanation": "To drift means to be carried slowly."},
    {"type": "fill", "before": "We had no cream, so we used milk as the ", "after": " in the sauce.", "answer": "substitute", "bank": ["substitute", "emergence", "adaptation"], "explanation": "A substitute is used instead.", "targetType": "noun"},
    {"type": "fill", "before": "The little animal seemed to ", "after": " into thin air behind the black hat.", "answer": "vanish", "bank": ["vanish", "postpone", "spark"], "explanation": "To vanish means to disappear."},
    {"type": "fill", "before": "A win on Saturday would ", "after": " the players' confidence.", "answer": "boost", "bank": ["boost", "fade", "resume"], "explanation": "To boost is to raise.", "targetType": "verb"},
    {"type": "fill", "before": "After weeks in bed, she slowly began to ", "after": " her strength.", "answer": "regain", "bank": ["regain", "fade", "drift"], "explanation": "To regain means to get back."},
    {"type": "fill", "before": "Because of the storm, they had to ", "after": " the concert until May.", "answer": "postpone", "bank": ["postpone", "shrink", "leap"], "explanation": "To postpone is to put off."},
    {"type": "fill", "before": "The garden went through a complete ", "after": ", from mud to flowers.", "answer": "transformation", "bank": ["transformation", "substitute", "replacement"], "explanation": "A transformation is a total change."},
    {"type": "fill", "before": "The school plans to ", "after": " a new reading program in the fall.", "answer": "initiate", "bank": ["initiate", "drift", "regain"], "explanation": "To initiate is to begin."}
  ],
  "C1|vocabulary|21|fill|medium": [
    {"type": "fill", "before": "Share prices ", "after": " by twenty percent in one afternoon.", "answer": "plunge", "bank": ["plunge", "terminate", "flourish"], "explanation": "To plunge means to fall suddenly."},
    {"type": "fill", "before": "Some plants ", "after": " in shade and hardly need any care.", "answer": "thrive", "bank": ["thrive", "revive", "loom"], "explanation": "When you thrive, you grow well."},
    {"type": "fill", "before": "The recipe needed one small ", "after": ": less sugar.", "answer": "adjustment", "bank": ["adjustment", "surge", "removal"], "explanation": "An adjustment is a small change."},
    {"type": "fill", "before": "The company may ", "after": " the contract if the work is late.", "answer": "terminate", "bank": ["terminate", "flourish", "loom"], "explanation": "When you terminate, you end."},
    {"type": "fill", "before": "I must ", "after": " my passport before the summer trip.", "answer": "renew", "bank": ["renew", "thrive", "plunge"], "explanation": "To renew means to make valid again."},
    {"type": "fill", "before": "Small shops began to ", "after": " after the new road brought visitors.", "answer": "flourish", "bank": ["flourish", "renew", "tighten"], "explanation": "When you flourish, you do very well."},
    {"type": "fill", "before": "Dark clouds ", "after": " over the hills, and everyone ran for cover.", "answer": "loom", "bank": ["loom", "renew", "tighten"], "explanation": "When you loom, you appear as a threat."},
    {"type": "fill", "before": "Can you ", "after": " the top of this bottle? It is leaking.", "answer": "tighten", "bank": ["tighten", "prevail", "plunge"], "explanation": "When you tighten, you close it firmly."}
  ],
  "C1|vocabulary|21|fill|hard": [
    {"type": "fill", "before": "Lack of exercise can ", "after": " your muscles.", "answer": "weaken", "bank": ["weaken", "rotate", "soar", "accelerate"], "explanation": "When you weaken, you make less strong."},
    {"type": "fill", "before": "The phone rang ", "after": " all morning, and I could not work.", "answer": "continually", "bank": ["continually", "simultaneously", "purely", "freely"], "explanation": "Continually means again and again."},
    {"type": "fill", "before": "If the pain ", "after": ", you should see a doctor.", "answer": "persist", "bank": ["persist", "dissolve", "widen", "weaken"], "explanation": "When you persist, you go on."},
    {"type": "fill", "before": "Old music records have enjoyed a surprising ", "after": " in recent years.", "answer": "revival", "bank": ["revival", "conversion", "restoration", "momentum"], "explanation": "A revival is a return."},
    {"type": "fill", "before": "The film is one more ", "after": " of a popular novel.", "answer": "adaptation", "bank": ["adaptation", "revival", "conversion", "emergence"], "explanation": "An adaptation is a version in a new form."},
    {"type": "fill", "before": "The charity tried to ", "after": " volunteers to clean the beaches.", "answer": "mobilize", "bank": ["mobilize", "linger", "weaken", "persist"], "explanation": "When you mobilize, you get people to act."},
    {"type": "fill", "before": "The city plans to ", "after": " the road so that two buses can pass.", "answer": "widen", "bank": ["widen", "rotate", "accelerate", "dissolve"], "explanation": "When you widen, you make broader."},
    {"type": "fill", "before": "Wait for the tablet to ", "after": " before you drink the water.", "answer": "dissolve", "bank": ["dissolve", "accelerate", "widen", "mobilize"], "explanation": "The tablet disappears into the liquid."}
  ],
  "C1|vocabulary|21|fill|veryhard": [
    {"type": "fill", "before": "The patient's health began to ", "after": " during the night.", "answer": "deteriorate", "bank": ["deteriorate", "commence", "bolster", "accumulate"], "explanation": "To deteriorate is to get worse."},
    {"type": "fill", "before": "The ", "after": " of the internet changed how people buy things.", "answer": "emergence", "bank": ["emergence", "accumulation", "substitution", "modification"], "explanation": "Emergence means appearing."},
    {"type": "fill", "before": "The ", "after": " of snow on the roof made it dangerous.", "answer": "accumulation", "bank": ["accumulation", "substitution", "modification", "momentum"], "explanation": "Accumulation means piling up."},
    {"type": "fill", "before": "The referee allowed the ", "after": " of an injured player.", "answer": "substitution", "bank": ["substitution", "accumulation", "surge", "restoration"], "explanation": "Substitution means replacing."},
    {"type": "fill", "before": "The government sent extra money to ", "after": " the weak economy.", "answer": "bolster", "bank": ["bolster", "expire", "deteriorate", "diminish"], "explanation": "When you bolster, you support."},
    {"type": "fill", "before": "The search has been slow so far, so the police will ", "after": " it with more officers and dogs.", "answer": "intensify", "bank": ["intensify", "cease", "commence", "elevate"], "explanation": "When you intensify, you do more strongly."},
    {"type": "fill", "before": "The strange noises only served to ", "after": " our fear.", "answer": "heighten", "bank": ["heighten", "cease", "expire", "accumulate"], "explanation": "When you heighten, you increase."},
    {"type": "fill", "before": "The factory will ", "after": " to exist at the end of the year.", "answer": "cease", "bank": ["cease", "accumulate", "escalate", "heighten"], "explanation": "When you cease, you stop."}
  ],
  "C1|vocabulary|21|tf|easy": [
    {"type": "tf", "prompt": "To reverse a car is to drive it backward.", "answer": true, "target": "reverse", "explanation": "It moves the opposite way.", "targetType": "verb"},
    {"type": "tf", "prompt": "If you halt, you keep walking faster.", "answer": false, "target": "halt", "explanation": "When you halt, you stop.", "targetType": "verb"},
    {"type": "tf", "prompt": "Clothes that shrink become larger.", "answer": false, "target": "shrink", "explanation": "Shrinking means getting smaller."},
    {"type": "tf", "prompt": "A frog can leap from one stone to another.", "answer": true, "target": "leap", "explanation": "It jumps.", "targetType": "verb"},
    {"type": "tf", "prompt": "A replacement takes the place of something.", "answer": true, "target": "replacement", "explanation": "It is used instead."},
    {"type": "tf", "prompt": "When classes resume, they stop for the whole year.", "answer": false, "target": "resume", "explanation": "To resume is to begin again."},
    {"type": "tf", "prompt": "A single match can spark a fire.", "answer": true, "target": "spark", "explanation": "It starts it."},
    {"type": "tf", "prompt": "Sounds that fade grow louder and louder.", "answer": false, "target": "fade", "explanation": "Fading sounds grow weaker."}
  ],
  "C1|vocabulary|21|tf|medium": [
    {"type": "tf", "prompt": "A surge in demand means that far fewer people want something.", "answer": false, "target": "surge", "explanation": "A surge is a sharp rise.", "targetType": "noun"},
    {"type": "tf", "prompt": "A team with momentum is moving forward with more and more force.", "answer": true, "target": "momentum", "explanation": "Momentum builds up."},
    {"type": "tf", "prompt": "To revive a tradition is to end it.", "answer": false, "target": "revive", "explanation": "When you revive, you bring back."},
    {"type": "tf", "prompt": "Two things that happen simultaneously happen at the same moment.", "answer": true, "target": "simultaneously", "explanation": "The word means at once."},
    {"type": "tf", "prompt": "In a rotation, the same person always does the job.", "answer": false, "target": "rotation", "explanation": "People take turns."},
    {"type": "tf", "prompt": "The removal of a tree means taking it away.", "answer": true, "target": "removal", "explanation": "It is no longer there."},
    {"type": "tf", "prompt": "A side that prevails loses the argument.", "answer": false, "target": "prevail", "explanation": "To prevail is to win."},
    {"type": "tf", "prompt": "If temperatures plunge, it gets much colder very fast.", "answer": true, "target": "plunge", "explanation": "The fall is fast and large."}
  ],
  "C1|vocabulary|21|tf|hard": [
    {"type": "tf", "prompt": "An evolutionary change is a sudden change made by a new law.", "answer": false, "target": "evolutionary", "explanation": "Evolution is very slow."},
    {"type": "tf", "prompt": "Restoration work turns an old building into something new and different.", "answer": false, "target": "restoration", "explanation": "Restoration repairs it."},
    {"type": "tf", "prompt": "A conversion changes something into something else.", "answer": true, "target": "conversion", "explanation": "The form changes."},
    {"type": "tf", "prompt": "The earth continues to rotate around itself.", "answer": true, "target": "rotate", "explanation": "It turns around."},
    {"type": "tf", "prompt": "When guests linger, they arrive later than planned.", "answer": false, "target": "linger", "explanation": "To linger is to stay."},
    {"type": "tf", "prompt": "A car that accelerates goes faster.", "answer": true, "target": "accelerate", "explanation": "Its speed rises."},
    {"type": "tf", "prompt": "Prices that soar go up and down every day.", "answer": false, "target": "soar", "explanation": "When you soar, you rise fast."},
    {"type": "tf", "prompt": "An illness can weaken a person.", "answer": true, "target": "weaken", "explanation": "The person has less strength."}
  ],
  "C1|vocabulary|21|tf|veryhard": [
    {"type": "tf", "prompt": "To commence a meeting is to move it to a later day.", "answer": false, "target": "commence", "explanation": "When you commence, you begin."},
    {"type": "tf", "prompt": "A food that will expire tomorrow can still be used today.", "answer": true, "target": "expire", "explanation": "Its time ends tomorrow."},
    {"type": "tf", "prompt": "To elevate someone is to praise that person in a speech.", "answer": false, "target": "elevate", "explanation": "When you elevate, you raise."},
    {"type": "tf", "prompt": "If your hope diminishes, it grows weaker.", "answer": true, "target": "diminish", "explanation": "To diminish is to become less."},
    {"type": "tf", "prompt": "When a conflict escalates, it spreads to the news.", "answer": false, "target": "escalate", "explanation": "It becomes worse."},
    {"type": "tf", "prompt": "Money can accumulate slowly if you save every month.", "answer": true, "target": "accumulate", "explanation": "It builds up."},
    {"type": "tf", "prompt": "A modification is a change to something.", "answer": true, "target": "modification", "explanation": "It alters a detail."},
    {"type": "tf", "prompt": "Things that deteriorate disappear all at once.", "answer": false, "target": "deteriorate", "explanation": "They get worse."}
  ],
  "C1|vocabulary|21|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "drift", "right": "a boat with no engine on a lake"}, {"left": "substitute", "right": "the player who comes on for an injured friend", "type": "noun"}, {"left": "vanish", "right": "the keys were here a second ago"}, {"left": "boost", "right": "good news that lifts the team", "type": "verb"}], "explanation": "Late in the game, the tired player began to drift off, so the coach sent a substitute. The boy's energy seemed to vanish, and nothing could boost it."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "regain", "right": "to get your health back"}, {"left": "postpone", "right": "the wedding moves to next spring"}, {"left": "transformation", "right": "an old factory turned into a bright museum"}, {"left": "initiate", "right": "to set up the first meeting of a project"}], "explanation": "The town wants to regain its old beauty. It will initiate a big transformation and will not postpone it again."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "reverse", "right": "to back the car into the garage", "type": "verb"}, {"left": "halt", "right": "the police make the march stop", "type": "verb"}, {"left": "shrink", "right": "a sweater after a very hot wash"}, {"left": "leap", "right": "from the wall into the water below", "type": "verb"}], "explanation": "Profits began to shrink, and the manager tried to halt the fall. Then a sudden leap in sales helped to reverse it."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "replacement", "right": "the new teacher who takes over a class"}, {"left": "resume", "right": "the match goes on after the rain"}, {"left": "spark", "right": "one remark starts a big argument"}, {"left": "fade", "right": "a photo left in the sun for years"}], "explanation": "The news about a replacement for the singer may spark new interest, so the tour can resume before the fans fade away."}
  ],
  "C1|vocabulary|21|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "thrive", "right": "a plant in rich soil with plenty of sun"}, {"left": "adjustment", "right": "moving the seat a little before you drive"}, {"left": "terminate", "right": "to end a contract"}, {"left": "renew", "right": "what you do to a passport that is nearly out of date"}], "explanation": "With one small adjustment, the firm began to thrive. The bank chose to renew the loan and not terminate it."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "flourish", "right": "trade in a busy port"}, {"left": "loom", "right": "exams that are only a few days away"}, {"left": "tighten", "right": "to turn the screw once more"}, {"left": "surge", "right": "sales jump in the week before a holiday", "type": "noun"}], "explanation": "A surge in costs began to loom over the town, so shops that used to flourish had to tighten their budgets."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "momentum", "right": "a campaign that grows stronger every week"}, {"left": "revive", "right": "to bring an old custom back"}, {"left": "simultaneously", "right": "two bells ringing at the very same moment"}, {"left": "rotation", "right": "night shifts shared in turns"}], "explanation": "To revive the club's momentum, two coaches worked simultaneously and put the players on a rotation."}
  ],
  "C1|vocabulary|21|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "continually", "right": "a phone that rings again and again through the day"}, {"left": "persist", "right": "a pain that will not go away"}, {"left": "revival", "right": "old dances become popular once more"}, {"left": "adaptation", "right": "the movie made from a novel"}], "explanation": "Fans continually asked for a revival of the show, and when the requests persist, a new adaptation may follow."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "mobilize", "right": "to get thousands of volunteers out to help"}, {"left": "widen", "right": "to make a narrow road take more cars"}, {"left": "dissolve", "right": "sugar in hot tea"}, {"left": "evolutionary", "right": "how the horse slowly changed over millions of years"}], "explanation": "Scientists want to mobilize people before the gap between species widens. Some ancient links may dissolve from the evolutionary record."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "restoration", "right": "cleaning an old painting so that it looks new"}, {"left": "conversion", "right": "turning an empty room under the roof into a bedroom"}, {"left": "rotate", "right": "the wheels go round"}, {"left": "linger", "right": "the smell of coffee stays in the room"}], "explanation": "During the restoration, the conversion of the old farm building took a month. Workers would rotate, and dust would linger in the air."}
  ],
  "C1|vocabulary|21|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "emergence", "right": "the first appearance of a new industry"}, {"left": "accumulation", "right": "years of papers piled in a room"}, {"left": "substitution", "right": "using oil instead of butter"}, {"left": "bolster", "right": "to add support to a weak argument"}], "explanation": "The emergence of cheap solar power may bolster the case for the substitution of clean power for coal, despite the accumulation of old habits."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "intensify", "right": "the storm gets stronger"}, {"left": "heighten", "right": "music that makes the tension in a film greater"}, {"left": "cease", "right": "the noise comes to an end"}, {"left": "commence", "right": "the formal word for starting a ceremony"}], "explanation": "When the drums commence, the shouts intensify. They heighten the mood and do not cease until midnight."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "expire", "right": "a ticket that is no longer good after today"}, {"left": "elevate", "right": "to move someone up to a more senior rank"}, {"left": "diminish", "right": "the pain slowly grows less"}, {"left": "escalate", "right": "a small fight turns into a serious one"}], "explanation": "Before the deal can expire, the two firms may elevate the talks, so that fear does not escalate and trust does not diminish."}
  ]
});
