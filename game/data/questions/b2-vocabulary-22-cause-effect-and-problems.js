/* Questions: B2 Vocabulary, theme 22 Cause, Effect and Problems (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B2|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B2|vocabulary|22|mc|easy": [
    {"type": "mc", "prompt": "After the flood, the farmer had to ___ his farm, and he never came back.", "options": ["abandon", "refuse", "retain", "transform"], "explanation": "To leave forever is to abandon."},
    {"type": "mc", "prompt": "His first ___ to climb the mountain failed, so he tried again the next year.", "options": ["attempt", "protection", "tendency", "expansion"], "explanation": "An effort to do something difficult is an attempt.", "targetType": "noun"},
    {"type": "mc", "prompt": "The ___ of the plan made the boss angry, because we lost a lot of money.", "options": ["failure", "obstacle", "variation", "reduction"], "explanation": "The result when you do not succeed is failure."},
    {"type": "mc", "prompt": "It is my ___ that we missed the bus, because I got up late.", "options": ["fault", "attempt", "fear", "innovation"], "explanation": "The cause of a problem is the fault."},
    {"type": "mc", "prompt": "A big tree on the road was the only ___ for the cars, and they had to wait.", "options": ["obstacle", "failure", "phase", "answer"], "explanation": "Something that blocks the way is an obstacle."},
    {"type": "mc", "prompt": "Sun cream gives your skin ___ from the sun.", "options": ["protection", "circumstance", "necessity", "difficulty"], "explanation": "Keeping safe is protection."},
    {"type": "mc", "prompt": "You can ___ on me, because I will always help you.", "options": ["rely", "urge", "keep", "reinforce"], "explanation": "To need and trust someone is to rely on that person."},
    {"type": "mc", "prompt": "My grandfather had to ___ to walk up the stairs, because his legs were weak.", "options": ["struggle", "overcome", "extend", "maintain"], "explanation": "To try very hard is to struggle.", "targetType": "verb"}
  ],
  "B2|vocabulary|22|mc|medium": [
    {"type": "mc", "prompt": "The family would have left the town, but one ___ made it impossible.", "options": ["circumstance", "fault", "protection", "variation"], "explanation": "A fact that affects a situation is a circumstance."},
    {"type": "mc", "prompt": "The new machine will ___ the need for workers to carry heavy boxes.", "options": ["eliminate", "expose", "isolate", "occupy"], "explanation": "To remove completely is to eliminate."},
    {"type": "mc", "prompt": "Our new map will ___ you to find your way in the city without help.", "options": ["enable", "eliminate", "undertake", "urge"], "explanation": "To make possible is to enable."},
    {"type": "mc", "prompt": "Please ___ that the door is closed before you leave the house.", "options": ["ensure", "lose", "generate", "preserve"], "explanation": "To make sure is to ensure."},
    {"type": "mc", "prompt": "Do not ___ your skin to the sun for too long, or it will burn.", "options": ["expose", "abandon", "rely", "save"], "explanation": "To leave something open to the sun is to expose it."},
    {"type": "mc", "prompt": "Doctors will ___ the sick patients, so the illness does not spread.", "options": ["isolate", "ensure", "obtain", "adjust"], "explanation": "To keep apart is to isolate."},
    {"type": "mc", "prompt": "You must ___ a visa before you can travel to some countries.", "options": ["obtain", "expose", "overcome", "reinforce"], "explanation": "To get something is to obtain it."},
    {"type": "mc", "prompt": "She used to be afraid of speaking in public, but she has worked hard to ___ her fear.", "options": ["overcome", "enable", "obtain", "undertake"], "explanation": "To win against a problem is to overcome it."}
  ],
  "B2|vocabulary|22|mc|hard": [
    {"type": "mc", "prompt": "Next month, the company will ___ a big increase in sales, so it is hiring more workers.", "options": ["anticipate", "resolve", "extend", "transform"], "explanation": "To expect and get ready is to anticipate."},
    {"type": "mc", "prompt": "Too much ___ to the sun can damage your skin.", "options": ["exposure", "failure", "necessity", "outcome"], "explanation": "Being in a place where you can be harmed is exposure."},
    {"type": "mc", "prompt": "With so much traffic, a delay is ___, and we will be late.", "options": ["inevitable", "dangerous", "capable", "eager"], "explanation": "Sure to happen is inevitable."},
    {"type": "mc", "prompt": "How can you ___ spending so much money on a game?", "options": ["justify", "possess", "adjust", "undergo"], "explanation": "To show that something is right is to justify it."},
    {"type": "mc", "prompt": "The new shop will ___ the empty building next to the bank.", "options": ["occupy", "anticipate", "ensure", "justify"], "explanation": "To fill a space is to occupy it."},
    {"type": "mc", "prompt": "Few people ___ enough money to buy a house without a loan.", "options": ["possess", "proceed", "undertake", "urge"], "explanation": "To have or own is to possess."},
    {"type": "mc", "prompt": "After a short rest, the group will ___ to the top of the hill.", "options": ["proceed", "fail", "generate", "transform"], "explanation": "To go on is to proceed."},
    {"type": "mc", "prompt": "The two countries, which had argued for years, finally met to ___ their problem.", "options": ["resolve", "isolate", "undergo", "struggle"], "explanation": "To find an answer to a problem is to resolve it."}
  ],
  "B2|vocabulary|22|mc|veryhard": [
    {"type": "mc", "prompt": "The meeting was long, so ___ some people left early.", "options": ["inevitably", "easily", "severely", "openly"], "explanation": "In a way that cannot be avoided is inevitably."},
    {"type": "mc", "prompt": "My daughter's ___ at university is biology, and she wants to work in a lab.", "options": ["major", "circumstance", "fault", "outcome"], "explanation": "The main subject a student studies is a major."},
    {"type": "mc", "prompt": "Water is a basic ___ for all people, so no one can live without it.", "options": ["necessity", "attempt", "exposure", "scenario"], "explanation": "Something that you must have is a necessity."},
    {"type": "mc", "prompt": "The votes are still being counted, so we do not know the ___ of the election yet.", "options": ["outcome", "fault", "major", "phase"], "explanation": "The result of something is the outcome."},
    {"type": "mc", "prompt": "For this project, the first ___ will take two months, and then the next one begins.", "options": ["phase", "principle", "tendency", "variation"], "explanation": "One stage in a process is a phase."},
    {"type": "mc", "prompt": "In the worst ___, the boat will sink, but this is very unlikely.", "options": ["scenario", "exposure", "major", "obstacle"], "explanation": "A description of what might happen is a scenario."},
    {"type": "mc", "prompt": "Many patients ___ a long operation and then rest for weeks in the hospital.", "options": ["undergo", "abandon", "occupy", "proceed"], "explanation": "To experience something hard is to undergo it."},
    {"type": "mc", "prompt": "Our company will ___ the building of a new school in the town.", "options": ["undertake", "eliminate", "possess", "proceed"], "explanation": "To agree to do a big job is to undertake it."}
  ],
  "B2|vocabulary|22|fill|easy": [
    {"type": "fill", "before": "I ", "after": "  you to wear a helmet, because the road is very dangerous.", "answer": "urge", "bank": ["urge", "possess", "struggle"], "explanation": "To ask strongly is to urge."},
    {"type": "fill", "before": "They had to ", "after": "  the car in the snow and walk home.", "answer": "abandon", "bank": ["abandon", "occupy", "resolve"], "explanation": "To leave forever is to abandon."},
    {"type": "fill", "before": "The first ", "after": "  to cross the river by boat failed, because the water was moving too fast.", "answer": "attempt", "bank": ["attempt", "necessity", "scenario"], "explanation": "An effort to do something difficult is an attempt.", "targetType": "noun"},
    {"type": "fill", "before": "After the ", "after": "  of his business, he had no money and no job.", "answer": "failure", "bank": ["failure", "circumstance", "reduction"], "explanation": "The result when you do not succeed is failure."},
    {"type": "fill", "before": "This accident was not my ", "after": "  , because the other driver was driving too fast.", "answer": "fault", "bank": ["fault", "exposure", "obstacle"], "explanation": "The cause of a problem is the fault."},
    {"type": "fill", "before": "Our little dog could not get into the garden, because the wall was the main ", "after": ".", "answer": "obstacle", "bank": ["obstacle", "failure", "major"], "explanation": "Something that blocks the way is an obstacle."},
    {"type": "fill", "before": "Strong coats give good ", "after": "  against the cold wind.", "answer": "protection", "bank": ["protection", "attempt", "phase"], "explanation": "Keeping safe is protection."},
    {"type": "fill", "before": "Small children ", "after": "  on their parents for food and care.", "answer": "rely", "bank": ["rely", "proceed", "urge"], "explanation": "To need and trust someone is to rely on that person."}
  ],
  "B2|vocabulary|22|fill|medium": [
    {"type": "fill", "before": "A heavy storm is one ", "after": "   that can keep a shop closed all day.", "answer": "circumstance", "bank": ["circumstance", "fault", "protection"], "explanation": "A condition is a circumstance."},
    {"type": "fill", "before": "We must ", "after": "  all the mistakes from the list before we print it.", "answer": "eliminate", "bank": ["eliminate", "abandon", "isolate"], "explanation": "To remove completely is to eliminate."},
    {"type": "fill", "before": "The new bridge will ", "after": "  people to cross the river in two minutes.", "answer": "enable", "bank": ["enable", "obtain", "undertake"], "explanation": "To make possible is to enable."},
    {"type": "fill", "before": "Our teacher, who was walking around the room, wanted to ", "after": " that nobody was cheating.", "answer": "ensure", "bank": ["ensure", "obtain", "struggle"], "explanation": "To make sure is to ensure."},
    {"type": "fill", "before": "This news report will ", "after": "  the dirty secrets of the company.", "answer": "expose", "bank": ["expose", "anticipate", "rely"], "explanation": "To show what was hidden is to expose."},
    {"type": "fill", "before": "Doctors had to ", "after": "  the village to stop the disease from spreading.", "answer": "isolate", "bank": ["isolate", "justify", "overcome"], "explanation": "To keep apart is to isolate."},
    {"type": "fill", "before": "She went to the office to ", "after": "  a new passport.", "answer": "obtain", "bank": ["obtain", "eliminate", "expose"], "explanation": "To get something is to obtain it."},
    {"type": "fill", "before": "He had to ", "after": " many problems before he was able to open his own shop.", "answer": "overcome", "bank": ["overcome", "enable", "adjust"], "explanation": "To win against a problem is to overcome it."}
  ],
  "B2|vocabulary|22|fill|hard": [
    {"type": "fill", "before": "The police ", "after": "  trouble at the match, so they sent extra officers.", "answer": "anticipate", "bank": ["anticipate", "eliminate", "enable", "struggle"], "explanation": "To expect and get ready is to anticipate."},
    {"type": "fill", "before": "Long ", "after": "  to loud music can hurt your ears.", "answer": "exposure", "bank": ["exposure", "circumstance", "obstacle", "scenario"], "explanation": "Being in a place where you can be harmed is exposure."},
    {"type": "fill", "before": "Change is ", "after": "  , because nothing in life stays the same forever.", "answer": "inevitable", "bank": ["inevitable", "clear", "sensitive", "sincere"], "explanation": "Sure to happen is inevitable."},
    {"type": "fill", "before": "Nothing can ", "after": "  such a high price for a small cup of coffee.", "answer": "justify", "bank": ["justify", "need", "extend", "trigger"], "explanation": "To show that something is right is to justify it."},
    {"type": "fill", "before": "Visitors ", "after": "  most of the hotel rooms in summer.", "answer": "occupy", "bank": ["occupy", "enable", "justify", "undergo"], "explanation": "To fill a space is to occupy it."},
    {"type": "fill", "before": "Every citizen should ", "after": "  a valid passport before traveling.", "answer": "possess", "bank": ["possess", "abandon", "anticipate", "resolve"], "explanation": "To have or own is to possess."},
    {"type": "fill", "before": "If the road has been cleared, we will ", "after": " with our trip.", "answer": "proceed", "bank": ["proceed", "expose", "isolate", "rely"], "explanation": "To go on is to proceed."},
    {"type": "fill", "before": "The managers tried to ", "after": "  the problem between the two workers.", "answer": "resolve", "bank": ["resolve", "ensure", "possess", "undergo"], "explanation": "To find an answer to a problem is to resolve it."}
  ],
  "B2|vocabulary|22|fill|veryhard": [
    {"type": "fill", "before": "The two teams were equally strong, so ", "after": "  the game ended in a draw.", "answer": "inevitably", "bank": ["inevitably", "slowly", "openly", "firmly"], "explanation": "In a way that cannot be avoided is inevitably."},
    {"type": "fill", "before": "She chose to study physics as her ", "after": "  at university.", "answer": "major", "bank": ["major", "attempt", "phase", "scenario"], "explanation": "The main subject a student studies is a major."},
    {"type": "fill", "before": "For many people, a phone is now a daily ", "after": ".", "answer": "necessity", "bank": ["necessity", "solution", "transition", "extension"], "explanation": "Something that you must have is a necessity."},
    {"type": "fill", "before": "Both teams worked hard, and the ", "after": "  of the match was a draw.", "answer": "outcome", "bank": ["outcome", "major", "necessity", "protection"], "explanation": "The result of something is the outcome."},
    {"type": "fill", "before": "The patient is now in the last ", "after": "  of the treatment.", "answer": "phase", "bank": ["phase", "exposure", "outcome", "principle"], "explanation": "One stage in a process is a phase."},
    {"type": "fill", "before": "Let us imagine this ", "after": "  : the power goes out for a week.", "answer": "scenario", "bank": ["scenario", "failure", "reason", "aspect"], "explanation": "A description of what might happen is a scenario."},
    {"type": "fill", "before": "Our city will ", "after": "  big changes in the next ten years.", "answer": "undergo", "bank": ["undergo", "occupy", "resolve", "rely"], "explanation": "To experience something is to undergo it."},
    {"type": "fill", "before": "They have agreed to ", "after": " the repair of the old church for free.", "answer": "undertake", "bank": ["undertake", "anticipate", "justify", "overcome"], "explanation": "To agree to do a big job is to undertake it."}
  ],
  "B2|vocabulary|22|tf|easy": [
    {"type": "tf", "prompt": "You struggle to do something when it is easy for you.", "answer": false, "target": "struggle", "explanation": "Struggle means to try very hard to do something that is difficult.", "targetType": "verb"},
    {"type": "tf", "prompt": "Urge means to ask someone strongly to do something.", "answer": true, "target": "urge", "explanation": "Urge means to ask someone strongly to do something."},
    {"type": "tf", "prompt": "People abandon a house when they leave it forever.", "answer": true, "target": "abandon", "explanation": "Abandon means to leave a person or a place forever."},
    {"type": "tf", "prompt": "An attempt is an effort to do something difficult.", "answer": true, "target": "attempt", "explanation": "Attempt means an effort to do something difficult.", "targetType": "noun"},
    {"type": "tf", "prompt": "Failure means that you succeed in doing what you wanted.", "answer": false, "target": "failure", "explanation": "Failure means the result when you do not succeed."},
    {"type": "tf", "prompt": "If a mistake is your fault, you are the cause of it.", "answer": true, "target": "fault", "explanation": "Fault means a mistake, or the cause of a problem."},
    {"type": "tf", "prompt": "An obstacle is something that helps you to move forward faster.", "answer": false, "target": "obstacle", "explanation": "Obstacle means something that blocks the way or stops progress."},
    {"type": "tf", "prompt": "Protection means that someone is in danger and nobody keeps him safe.", "answer": false, "target": "protection", "explanation": "Protection means the act of keeping someone or something safe."}
  ],
  "B2|vocabulary|22|tf|medium": [
    {"type": "tf", "prompt": "A circumstance is a fact or a condition that affects a situation.", "answer": true, "target": "circumstance", "explanation": "Circumstance means a fact or a condition that affects a situation."},
    {"type": "tf", "prompt": "If you eliminate a mistake, you remove it completely.", "answer": true, "target": "eliminate", "explanation": "Eliminate means to remove something completely."},
    {"type": "tf", "prompt": "To enable someone to do something means to stop that person from doing it.", "answer": false, "target": "enable", "explanation": "Enable means to make it possible for someone to do something."},
    {"type": "tf", "prompt": "Ensure means to make sure that something happens.", "answer": true, "target": "ensure", "explanation": "Ensure means to make sure that something happens."},
    {"type": "tf", "prompt": "When you expose a secret, you hide it more carefully.", "answer": false, "target": "expose", "explanation": "Expose means to show something that was hidden."},
    {"type": "tf", "prompt": "Doctors isolate a sick person when they put that person in the middle of a big party.", "answer": false, "target": "isolate", "explanation": "Isolate means to keep someone or something apart from others."},
    {"type": "tf", "prompt": "To obtain a ticket means to lose it.", "answer": false, "target": "obtain", "explanation": "Obtain means to get something."},
    {"type": "tf", "prompt": "People who overcome a problem win against it.", "answer": true, "target": "overcome", "explanation": "Overcome means to win against a problem, or to be stronger than it."}
  ],
  "B2|vocabulary|22|tf|hard": [
    {"type": "tf", "prompt": "To anticipate a problem means to expect it and get ready.", "answer": true, "target": "anticipate", "explanation": "Anticipate means to expect something and get ready for it."},
    {"type": "tf", "prompt": "Exposure to cold weather means staying inside a warm house.", "answer": false, "target": "exposure", "explanation": "Exposure means the state of being in a place where you can be harmed."},
    {"type": "tf", "prompt": "If something is inevitable, it is sure to happen.", "answer": true, "target": "inevitable", "explanation": "Inevitable means sure to happen, and impossible to stop."},
    {"type": "tf", "prompt": "When you justify what you did, you say that it was wrong.", "answer": false, "target": "justify", "explanation": "Justify means to show or say that something is right."},
    {"type": "tf", "prompt": "A family that occupies a house lives in it.", "answer": true, "target": "occupy", "explanation": "Occupy means to fill a space or a time, or to live in a place."},
    {"type": "tf", "prompt": "People who possess a car do not own it.", "answer": false, "target": "possess", "explanation": "Possess means to have or own something."},
    {"type": "tf", "prompt": "If you proceed with a plan, you stop it at once.", "answer": false, "target": "proceed", "explanation": "Proceed means to go on, or to continue after a stop."},
    {"type": "tf", "prompt": "Two friends can resolve a problem by finding an answer.", "answer": true, "target": "resolve", "explanation": "Resolve means to find an answer to a problem."}
  ],
  "B2|vocabulary|22|tf|veryhard": [
    {"type": "tf", "prompt": "Inevitably means that something happens by chance, and it could easily be avoided.", "answer": false, "target": "inevitably", "explanation": "Inevitably means in a way that cannot be avoided."},
    {"type": "tf", "prompt": "Her major is the main subject that she studies at university.", "answer": true, "target": "major", "explanation": "Major means the main subject that a student studies at a university."},
    {"type": "tf", "prompt": "Necessity means something that you do not need at all.", "answer": false, "target": "necessity", "explanation": "Necessity means something that you must have."},
    {"type": "tf", "prompt": "The outcome of a game is its result.", "answer": true, "target": "outcome", "explanation": "Outcome means the result of something."},
    {"type": "tf", "prompt": "Each phase is one stage in a long process.", "answer": true, "target": "phase", "explanation": "Phase means one stage in a long process."},
    {"type": "tf", "prompt": "Scenarios are real events that have already happened.", "answer": false, "target": "scenario", "explanation": "Scenario means a description of how something might happen."},
    {"type": "tf", "prompt": "Patients who undergo an operation experience it.", "answer": true, "target": "undergo", "explanation": "Undergo means to experience something, often something hard."},
    {"type": "tf", "prompt": "To undertake a job means to refuse it.", "answer": false, "target": "undertake", "explanation": "Undertake means to agree to do something, or to start a big job."}
  ],
  "B2|vocabulary|22|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "failure", "right": "the result when you do not succeed"}, {"left": "obstacle", "right": "a big rock on the road that stops cars"}, {"left": "attempt", "right": "an effort to do something hard", "type": "noun"}, {"left": "rely", "right": "to trust that someone will always help you"}], "explanation": "After the failure of her first attempt, she met an obstacle, and she could not rely on anybody."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "fault", "right": "the reason that you are to blame for a mistake"}, {"left": "struggle", "right": "to try very hard, even if it is difficult", "type": "verb"}, {"left": "urge", "right": "to ask someone strongly to do something"}, {"left": "abandon", "right": "to leave something forever"}], "explanation": "It was not his fault, but he had to struggle, and his friends urged him not to abandon his plan."}
  ],
  "B2|vocabulary|22|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "circumstance", "right": "a condition of a place or time, such as bad weather"}, {"left": "eliminate", "right": "to remove all of something, like all mistakes"}, {"left": "enable", "right": "to make it possible for someone to do something"}, {"left": "obtain", "right": "to get something, often with some effort"}], "explanation": "In this circumstance, the new rule will enable the school to eliminate waste and obtain more money."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "ensure", "right": "to make sure that something happens"}, {"left": "expose", "right": "to show something that was hidden"}, {"left": "isolate", "right": "to keep one person away from the others"}, {"left": "overcome", "right": "to win against a problem or a fear"}], "explanation": "Doctors will isolate the sick child, ensure the room is clean, expose no other patient to the illness, and help him overcome it."}
  ],
  "B2|vocabulary|22|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "anticipate", "right": "to think that a storm will come, and to get ready"}, {"left": "inevitable", "right": "sure to happen, like old age"}, {"left": "occupy", "right": "to live in a house or to fill a space"}, {"left": "proceed", "right": "to go on after a stop"}], "explanation": "We anticipate heavy traffic, so a delay is inevitable, but the cars that occupy the road will slowly proceed."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "exposure", "right": "being in the sun or the cold without any cover"}, {"left": "justify", "right": "to give good reasons that something is right"}, {"left": "possess", "right": "to own something, like a house"}, {"left": "resolve", "right": "to settle a problem between two people"}], "explanation": "Long exposure to the sun is a problem for workers who do not possess hats, and the boss must resolve it and justify the cost."}
  ],
  "B2|vocabulary|22|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "inevitably", "right": "in a way that nobody can stop"}, {"left": "major", "right": "the subject that a student chooses to study most"}, {"left": "scenario", "right": "a picture of how something may happen"}, {"left": "undertake", "right": "to agree to do a big job"}], "explanation": "My major is engineering, so inevitably I will undertake a big project and plan for every scenario."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "necessity", "right": "something that you cannot live without, like food"}, {"left": "outcome", "right": "the result at the end"}, {"left": "phase", "right": "one part of a longer plan, such as the first part"}, {"left": "undergo", "right": "to go through something hard, like an operation"}], "explanation": "For Ken, the operation was a necessity, not a choice. He had to undergo it in the first phase of his treatment, and the outcome was very good."}
  ]
});
