/* Questions: C1 Vocabulary, theme 22 Problems, Risks and Solutions (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|22|mc|easy": [
    {"type": "mc", "prompt": "Stay ___ while you walk home, and look around before you cross.", "options": ["alert", "disastrous", "flawed", "problematic"], "explanation": "Watch out and be ready to act.", "targetType": "adjective"},
    {"type": "mc", "prompt": "The doctor said the case was ___ and had to be treated at once.", "options": ["urgent", "alert", "vulnerable", "flawed"], "explanation": "Something urgent cannot wait."},
    {"type": "mc", "prompt": "If you sit on the box, you will ___ the eggs inside.", "options": ["crush", "stabilize", "mitigate", "offset"], "explanation": "Heavy weight can crush soft things."},
    {"type": "mc", "prompt": "A small argument about money was the ___ for the whole family fight.", "options": ["trigger", "burden", "backing", "breakdown"], "explanation": "The thing that sets something off is the trigger."},
    {"type": "mc", "prompt": "Always keep your files in two places, so that you have a ___.", "options": ["backup", "chaos", "distress", "strain"], "explanation": "A second copy is a backup."},
    {"type": "mc", "prompt": "When the lights went out, there was total ___ in the station, with people running in all directions.", "options": ["chaos", "trigger", "backup", "caution"], "explanation": "Chaos is complete disorder."},
    {"type": "mc", "prompt": "Looking after three young children without help is a heavy ___.", "options": ["burden", "backup", "chaos", "backing"], "explanation": "A burden is something heavy to carry or deal with."},
    {"type": "mc", "prompt": "I love my neighbors, but I wish they would not ___ in my private life.", "options": ["interfere", "crush", "mitigate", "deprive"], "explanation": "People who interfere get involved without being asked."}
  ],
  "C1|vocabulary|22|mc|medium": [
    {"type": "mc", "prompt": "The farmers are tired of government ___ and want to run their land as they like.", "options": ["interference", "scope", "threshold", "hazard"], "explanation": "Interference means getting involved when nobody asked."},
    {"type": "mc", "prompt": "Thanks to the quick ___ of a teacher, the fight ended before anyone was hurt.", "options": ["intervention", "scope", "dilemma", "stability"], "explanation": "An intervention stops a problem."},
    {"type": "mc", "prompt": "Companies often try to ___ our feelings so that we buy things we do not need.", "options": ["manipulate", "shatter", "offset", "confine"], "explanation": "People who manipulate others control them in an unfair way."},
    {"type": "mc", "prompt": "The question of how to feed a growing population is beyond the ___ of this short talk.", "options": ["scope", "interference", "collision", "defect"], "explanation": "The scope is what a talk or book covers."},
    {"type": "mc", "prompt": "The broken glass on the path is a real ___ for children who play without shoes.", "options": ["hazard", "remedy", "threshold", "dilemma"], "explanation": "A hazard is a source of danger."},
    {"type": "mc", "prompt": "On the dark road, there was a sudden ___ between a truck and a small car.", "options": ["collision", "threshold", "stability", "intervention"], "explanation": "A collision is a crash."},
    {"type": "mc", "prompt": "There is no simple ___ for the traffic problems of a big city.", "options": ["remedy", "hazard", "flaw", "defect"], "explanation": "A remedy solves a problem."},
    {"type": "mc", "prompt": "Pain starts when the sound passes a certain ___.", "options": ["threshold", "remedy", "flaw", "interference"], "explanation": "The threshold is the level where something begins."}
  ],
  "C1|vocabulary|22|mc|hard": [
    {"type": "mc", "prompt": "The ___ flood destroyed every house in the lower part of the town.", "options": ["disastrous", "insufficient", "urgent", "adverse"], "explanation": "A disastrous event does great harm."},
    {"type": "mc", "prompt": "It is easy to ___ a small mistake when you read your own text.", "options": ["overlook", "stabilize", "interfere", "confine"], "explanation": "Small mistakes are easy to miss."},
    {"type": "mc", "prompt": "The rumor was so ___ to his name that he took the newspaper to court.", "options": ["damaging", "vulnerable", "insufficient", "inadequate"], "explanation": "Damaging things cause harm."},
    {"type": "mc", "prompt": "Protesters tried to ___ the meeting by making noise and shouting.", "options": ["disrupt", "overlook", "mitigate", "deprive"], "explanation": "Loud noise can disrupt a meeting."},
    {"type": "mc", "prompt": "She was angry about the ___ of the figures to make the results look better.", "options": ["manipulation", "buffer", "relevance", "inability"], "explanation": "Manipulation is dishonest control or change."},
    {"type": "mc", "prompt": "Constant criticism can slowly ___ a child's confidence.", "options": ["undermine", "stabilize", "deprive", "shatter"], "explanation": "Such words undermine confidence little by little."},
    {"type": "mc", "prompt": "Trees along the road act as a ___ against noise from the traffic.", "options": ["buffer", "relevance", "collision", "flaw"], "explanation": "A buffer reduces the effect of something."},
    {"type": "mc", "prompt": "The study was ___ because only ten people took part in it.", "options": ["flawed", "imminent", "adverse", "insufficient"], "explanation": "A flawed study has a serious fault."}
  ],
  "C1|vocabulary|22|mc|veryhard": [
    {"type": "mc", "prompt": "With three hundred guests and only forty beds, the hotel was clearly ___, and some slept in the hall.", "options": ["inadequate", "imminent", "adverse", "damaging"], "explanation": "Inadequate means not enough for the purpose."},
    {"type": "mc", "prompt": "The ___ of the tax rules means that many people pay an expert to fill in the forms.", "options": ["complexity", "prevention", "constraint", "disruption"], "explanation": "Complexity is the state of being complicated."},
    {"type": "mc", "prompt": "The operation went well until a ___ kept the patient in the hospital for another week.", "options": ["complication", "reliability", "safeguard", "constraint"], "explanation": "A complication is a new difficulty."},
    {"type": "mc", "prompt": "Young experts found a serious ___ in the system and got into the accounts.", "options": ["vulnerability", "prevention", "reliability", "constraint"], "explanation": "A vulnerability is a weak point."},
    {"type": "mc", "prompt": "A second signature is a useful ___ against fraud.", "options": ["safeguard", "complication", "vulnerability", "disruption"], "explanation": "A safeguard protects against harm.", "targetType": "noun"},
    {"type": "mc", "prompt": "The new rule is ___ for small shops, which cannot afford the extra staff.", "options": ["problematic", "imminent", "insufficient", "adverse"], "explanation": "Problematic means causing difficulty."},
    {"type": "mc", "prompt": "The clinic spends money on ___, because it is cheaper than treating the disease later.", "options": ["prevention", "complexity", "vulnerability", "dependence"], "explanation": "Prevention stops something before it starts."},
    {"type": "mc", "prompt": "The doctor told him to ___ his exercise to short walks for a month.", "options": ["confine", "undermine", "offset", "intervene"], "explanation": "To confine is to keep within limits."}
  ],
  "C1|vocabulary|22|fill|easy": [
    {"type": "fill", "before": "Very old people are especially ", "after": " to the cold in winter.", "answer": "vulnerable", "bank": ["vulnerable", "urgent", "disastrous"], "explanation": "Vulnerable people are easily hurt."},
    {"type": "fill", "before": "The crying child was clearly in great ", "after": " after losing her mother in the crowd.", "answer": "distress", "bank": ["distress", "caution", "scope"], "explanation": "Distress is strong worry or pain.", "targetType": "noun"},
    {"type": "fill", "before": "Working two jobs has put a great ", "after": " on his health.", "answer": "strain", "bank": ["strain", "backup", "breakdown"], "explanation": "Strain is heavy pressure."},
    {"type": "fill", "before": "The project could not start without the ", "after": " of the local council.", "answer": "backing", "bank": ["backing", "chaos", "strain"], "explanation": "Backing is support."},
    {"type": "fill", "before": "Our bus had a ", "after": " on the highway, and we waited an hour.", "answer": "breakdown", "bank": ["breakdown", "trigger", "backing"], "explanation": "A breakdown means that a machine stops working."},
    {"type": "fill", "before": "Drive with ", "after": ", because there is ice on the roads this morning.", "answer": "caution", "bank": ["caution", "burden", "strain"], "explanation": "Caution is great care."},
    {"type": "fill", "before": "One stone was enough to ", "after": " the large window into a thousand pieces.", "answer": "shatter", "bank": ["shatter", "interfere", "overlook"], "explanation": "Glass can shatter when something hits it."},
    {"type": "fill", "before": "The fire service sent out one ", "after": " to warn people about the strong wind.", "answer": "alert", "bank": ["alert", "flawed", "problematic"], "explanation": "An alert warns people of danger.", "targetType": "adjective"}
  ],
  "C1|vocabulary|22|fill|medium": [
    {"type": "fill", "before": "The plan seems perfect, but it has one serious ", "after": ": it costs too much.", "answer": "flaw", "bank": ["flaw", "intervention", "stability"], "explanation": "A flaw is a fault."},
    {"type": "fill", "before": "She faced a ", "after": ": should she stay with her family or take the job abroad?", "answer": "dilemma", "bank": ["dilemma", "collision", "defect"], "explanation": "A dilemma is a choice between two hard options."},
    {"type": "fill", "before": "The dark clouds showed that rain was ", "after": ", so we hurried home.", "answer": "imminent", "bank": ["imminent", "inadequate", "alert"], "explanation": "Something imminent is about to happen."},
    {"type": "fill", "before": "The police had to ", "after": " to stop the two groups from fighting.", "answer": "intervene", "bank": ["intervene", "crush", "deprive"], "explanation": "Those who intervene step in to help."},
    {"type": "fill", "before": "After years of war, the country now enjoys peace and ", "after": ".", "answer": "stability", "bank": ["stability", "defect", "hazard"], "explanation": "Stability means that things stay steady."},
    {"type": "fill", "before": "The company took back the toys because of one ", "after": " in the wheels.", "answer": "defect", "bank": ["defect", "collision", "remedy"], "explanation": "A defect is a fault in a product."},
    {"type": "fill", "before": "Parents who ", "after": " their children may lose the right to care for them.", "answer": "neglect", "bank": ["neglect", "manipulate", "mitigate"], "explanation": "Adults who neglect children do not look after them.", "targetType": "verb"},
    {"type": "fill", "before": "Please turn off your phone to avoid ", "after": " with the equipment.", "answer": "interference", "bank": ["interference", "remedy", "dilemma"], "explanation": "Phones can cause interference with other signals."}
  ],
  "C1|vocabulary|22|fill|hard": [
    {"type": "fill", "before": "The doctors worked all night to ", "after": " the patient's condition.", "answer": "stabilize", "bank": ["stabilize", "shatter", "overlook", "confine"], "explanation": "Doctors stabilize a patient so that things stop getting worse."},
    {"type": "fill", "before": "The student could not see the ", "after": " of history to a career in business.", "answer": "relevance", "bank": ["relevance", "manipulation", "buffer", "hazard"], "explanation": "Relevance is a link with what matters."},
    {"type": "fill", "before": "His ", "after": " to say no leaves him with too much work.", "answer": "inability", "bank": ["inability", "relevance", "buffer", "manipulation"], "explanation": "An inability is something you cannot do."},
    {"type": "fill", "before": "There is ", "after": " evidence to prove that the man was there.", "answer": "insufficient", "bank": ["insufficient", "damaging", "alert", "disastrous"], "explanation": "Insufficient means not enough."},
    {"type": "fill", "before": "The prison rules ", "after": " inmates of the right to use a phone.", "answer": "deprive", "bank": ["deprive", "disrupt", "intervene", "offset"], "explanation": "To be deprived is to go without."},
    {"type": "fill", "before": "The higher sales will ", "after": " the cost of the new machines.", "answer": "offset", "bank": ["offset", "confine", "intervene", "overlook"], "explanation": "One effect can offset another."},
    {"type": "fill", "before": "The meeting was ", "after": ": nothing was decided and two members left angry.", "answer": "disastrous", "bank": ["disastrous", "insufficient", "urgent", "adverse"], "explanation": "A very bad meeting can be called disastrous."},
    {"type": "fill", "before": "Read the contract carefully, so that you do not ", "after": " any important detail.", "answer": "overlook", "bank": ["overlook", "stabilize", "crush", "confine"], "explanation": "Careful readers do not overlook things."}
  ],
  "C1|vocabulary|22|fill|veryhard": [
    {"type": "fill", "before": "The strike caused great ", "after": " to rail travel across the country.", "answer": "disruption", "bank": ["disruption", "dependence", "vulnerability", "complexity"], "explanation": "Disruption breaks the normal service."},
    {"type": "fill", "before": "The match was canceled because of ", "after": " weather conditions.", "answer": "adverse", "bank": ["adverse", "alert", "insufficient", "inadequate"], "explanation": "Adverse conditions make things difficult."},
    {"type": "fill", "before": "People choose this make of car for its ", "after": ": it rarely breaks down.", "answer": "reliability", "bank": ["reliability", "complication", "vulnerability", "dependence"], "explanation": "Reliability means that you can trust it."},
    {"type": "fill", "before": "The country wants to reduce its ", "after": " on oil from abroad.", "answer": "dependence", "bank": ["dependence", "complication", "safeguard", "disruption"], "explanation": "Dependence is needing something."},
    {"type": "fill", "before": "Planting trees can help to ", "after": " the effects of climate change.", "answer": "mitigate", "bank": ["mitigate", "disrupt", "undermine", "interfere"], "explanation": "To mitigate is to make less serious."},
    {"type": "fill", "before": "Lack of space is the biggest ", "after": " on the school's plans.", "answer": "constraint", "bank": ["constraint", "reliability", "prevention", "complexity"], "explanation": "A constraint limits what you can do."},
    {"type": "fill", "before": "The food supplies were ", "after": " for so many refugees.", "answer": "inadequate", "bank": ["inadequate", "adverse", "damaging", "vulnerable"], "explanation": "Inadequate means too little."},
    {"type": "fill", "before": "The map shows the ", "after": " of the network, with hundreds of lines crossing.", "answer": "complexity", "bank": ["complexity", "safeguard", "dependence", "disruption"], "explanation": "Complexity means many connected parts."}
  ],
  "C1|vocabulary|22|tf|easy": [
    {"type": "tf", "prompt": "Something urgent can easily wait until next year.", "answer": false, "target": "urgent", "explanation": "Urgent things need action now."},
    {"type": "tf", "prompt": "If you crush a paper cup, it loses its shape.", "answer": true, "target": "crush", "explanation": "Pressing hard changes the shape."},
    {"type": "tf", "prompt": "A trigger is something that brings an event to an end.", "answer": false, "target": "trigger", "explanation": "A trigger starts things."},
    {"type": "tf", "prompt": "A backup is useful when the first plan fails.", "answer": true, "target": "backup", "explanation": "It is the second choice."},
    {"type": "tf", "prompt": "Chaos is a state of perfect order.", "answer": false, "target": "chaos", "explanation": "Chaos is disorder."},
    {"type": "tf", "prompt": "A burden can make a person feel tired and worried.", "answer": true, "target": "burden", "explanation": "It weighs you down."},
    {"type": "tf", "prompt": "If you interfere, you get involved in something that may not be your business.", "answer": true, "target": "interfere", "explanation": "People often do not like it."},
    {"type": "tf", "prompt": "A vulnerable person is hard to harm.", "answer": false, "target": "vulnerable", "explanation": "Vulnerable means easy to hurt."}
  ],
  "C1|vocabulary|22|tf|medium": [
    {"type": "tf", "prompt": "Political intervention means that a government stays completely out of a matter.", "answer": false, "target": "intervention", "explanation": "Intervention is action taken."},
    {"type": "tf", "prompt": "If you manipulate someone, you control them in an unfair way.", "answer": true, "target": "manipulate", "explanation": "It is not honest."},
    {"type": "tf", "prompt": "The scope of a study is the area that it covers.", "answer": true, "target": "scope", "explanation": "It shows the limits of the work."},
    {"type": "tf", "prompt": "A wet floor can be a hazard in a kitchen.", "answer": true, "target": "hazard", "explanation": "Someone could fall."},
    {"type": "tf", "prompt": "A collision happens when two things hit each other.", "answer": true, "target": "collision", "explanation": "It is a crash."},
    {"type": "tf", "prompt": "A remedy is something that makes a problem worse.", "answer": false, "target": "remedy", "explanation": "A remedy solves it."},
    {"type": "tf", "prompt": "The threshold of an effect is the point where it ends forever.", "answer": false, "target": "threshold", "explanation": "It is where the effect begins."},
    {"type": "tf", "prompt": "A flaw makes something completely perfect.", "answer": false, "target": "flaw", "explanation": "It is a fault."}
  ],
  "C1|vocabulary|22|tf|hard": [
    {"type": "tf", "prompt": "Damaging news can harm a company.", "answer": true, "target": "damaging", "explanation": "It does harm."},
    {"type": "tf", "prompt": "To disrupt a class is to cancel it a week before it starts.", "answer": false, "target": "disrupt", "explanation": "Disruption stops the normal flow."},
    {"type": "tf", "prompt": "Manipulation is a long and open talk in which both sides explain their reasons.", "answer": false, "target": "manipulation", "explanation": "It uses unfair tricks."},
    {"type": "tf", "prompt": "To undermine a plan is to study it in great detail.", "answer": false, "target": "undermine", "explanation": "It weakens the plan."},
    {"type": "tf", "prompt": "Savings can act as a buffer when you lose your job.", "answer": true, "target": "buffer", "explanation": "They reduce the shock."},
    {"type": "tf", "prompt": "A flawed design is one that is very expensive to make.", "answer": false, "target": "flawed", "explanation": "Flawed means having a fault."},
    {"type": "tf", "prompt": "To stabilize prices is to keep them steady.", "answer": true, "target": "stabilize", "explanation": "They stop moving up and down."},
    {"type": "tf", "prompt": "The relevance of a fact is how closely it connects with the subject.", "answer": true, "target": "relevance", "explanation": "Relevant facts matter."}
  ],
  "C1|vocabulary|22|tf|veryhard": [
    {"type": "tf", "prompt": "A complication is a long explanation of a simple task.", "answer": false, "target": "complication", "explanation": "It adds difficulty."},
    {"type": "tf", "prompt": "A vulnerability is an attack on a computer system.", "answer": false, "target": "vulnerability", "explanation": "It is a weak point."},
    {"type": "tf", "prompt": "A safeguard is meant to protect people from harm.", "answer": true, "target": "safeguard", "explanation": "It keeps them safe.", "targetType": "noun"},
    {"type": "tf", "prompt": "A problematic situation is one that raises difficulties.", "answer": true, "target": "problematic", "explanation": "It causes problems."},
    {"type": "tf", "prompt": "Prevention is the treatment that a patient gets in the hospital after falling ill.", "answer": false, "target": "prevention", "explanation": "Prevention acts before."},
    {"type": "tf", "prompt": "To confine a fire to one room is to stop it from spreading.", "answer": true, "target": "confine", "explanation": "It stays within limits."},
    {"type": "tf", "prompt": "A disruption is a break in normal activity.", "answer": true, "target": "disruption", "explanation": "Things do not run as usual."},
    {"type": "tf", "prompt": "Adverse effects are the effects that appear many years later.", "answer": false, "target": "adverse", "explanation": "Adverse means bad."}
  ],
  "C1|vocabulary|22|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "distress", "right": "a ship calling for help", "type": "noun"}, {"left": "strain", "right": "too much work on one person's back"}, {"left": "backing", "right": "money and support from a bank"}, {"left": "breakdown", "right": "the car stops in the middle of the road"}], "explanation": "The breakdown of the old bus caused real distress and added strain to a day when we had no backing."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "caution", "right": "driving slowly on ice"}, {"left": "shatter", "right": "a glass hits the stone floor"}, {"left": "alert", "right": "like a guard who notices every sound", "type": "adjective"}, {"left": "urgent", "right": "a message that cannot wait"}], "explanation": "An urgent message told drivers to stay alert and drive with caution, since ice could shatter the old bridge lamps."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "crush", "right": "to step on a can until it loses its shape"}, {"left": "trigger", "right": "one small event that sets off a fight"}, {"left": "backup", "right": "a second plan in case it rains"}, {"left": "chaos", "right": "no rules, everyone running everywhere"}], "explanation": "A crowd can crush a gate. One loud noise may trigger chaos, so every event needs a backup plan."}
  ],
  "C1|vocabulary|22|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "dilemma", "right": "two job offers, and you want both"}, {"left": "imminent", "right": "the storm will be here any minute"}, {"left": "intervene", "right": "to step between two people who argue"}, {"left": "stability", "right": "a table that does not shake"}], "explanation": "With a crisis imminent, the leader faced a dilemma: intervene at once, or risk the stability of the region."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "defect", "right": "a phone that leaves the factory broken"}, {"left": "neglect", "right": "to leave a garden without water for months", "type": "verb"}, {"left": "interference", "right": "noise that spoils a radio signal"}, {"left": "intervention", "right": "a teacher steps in to stop a fight"}], "explanation": "Years of neglect caused a defect in the dam. Only quick intervention, without political interference, could save it."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "manipulate", "right": "to say sweet things to get your own way"}, {"left": "scope", "right": "the range of topics a book covers"}, {"left": "hazard", "right": "a loose cable on the floor"}, {"left": "collision", "right": "two cars hit each other"}], "explanation": "Some try to manipulate the report on the collision, but the hazard on that road is wider in scope than one crash."}
  ],
  "C1|vocabulary|22|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "inability", "right": "a person who cannot swim has this"}, {"left": "insufficient", "right": "three chairs for ten guests"}, {"left": "deprive", "right": "to take sleep away from someone"}, {"left": "offset", "right": "the gains make up for the losses"}], "explanation": "An inability to pay could deprive the family of a home. Their savings are insufficient to offset the loss."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "disastrous", "right": "like a harvest that fails completely"}, {"left": "overlook", "right": "to miss a spelling mistake"}, {"left": "damaging", "right": "like a story that ruins someone's good name"}, {"left": "disrupt", "right": "to shout through the whole lesson"}], "explanation": "A disastrous storm can disrupt a whole town. Do not overlook how damaging it is for small shops."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "manipulation", "right": "getting votes by tricks"}, {"left": "undermine", "right": "to weaken trust bit by bit"}, {"left": "buffer", "right": "savings that protect you when a job ends"}, {"left": "flawed", "right": "an argument with a weak point in it"}], "explanation": "The report was flawed, and news of manipulation began to undermine trust. A strong law could act as a buffer."}
  ],
  "C1|vocabulary|22|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "reliability", "right": "a car that starts every morning"}, {"left": "dependence", "right": "needing coffee to get through the day"}, {"left": "mitigate", "right": "to reduce the damage of a flood"}, {"left": "constraint", "right": "a tight budget"}], "explanation": "Our dependence on one supplier is a constraint. To mitigate the risk, we look at the reliability of others."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "inadequate", "right": "like a thin coat in deep winter"}, {"left": "complexity", "right": "why a tax form confuses people"}, {"left": "complication", "right": "a delay that adds a new problem"}, {"left": "vulnerability", "right": "a door with a weak lock"}], "explanation": "The inadequate locks were a vulnerability, and the complexity of the building added one more complication."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "safeguard", "right": "a password on your bank account", "type": "noun"}, {"left": "problematic", "right": "like a plan that raises many doubts"}, {"left": "prevention", "right": "washing hands before you get sick"}, {"left": "confine", "right": "to keep the dog in one room"}], "explanation": "Fire prevention is a safeguard for everyone, so it is problematic to confine it to one office."}
  ]
});
