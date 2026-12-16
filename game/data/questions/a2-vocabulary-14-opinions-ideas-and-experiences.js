/* Questions: A2 Vocabulary, theme 14 Opinions, Ideas and Experiences (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "A2|vocabulary|9|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "A2|vocabulary|14|mc|easy": [
    {"type": "mc", "prompt": "Eat more vegetables. It is for your own ___.", "options": ["good", "circle", "shape", "trouble"], "targetType": "noun", "explanation": "For your own good means that it helps you."},
    {"type": "mc", "prompt": "Don't stop now! There is still ___ that we can win.", "options": ["hope", "rest", "use", "trouble"], "targetType": "noun", "explanation": "When there is hope, something good can still happen."},
    {"type": "mc", "prompt": "I heard a ___ noise at night, and I didn't know what it was.", "options": ["strange", "fair", "simple", "missing"], "explanation": "A strange noise is not usual, and you can't explain it."},
    {"type": "mc", "prompt": "You can have tea or coffee. It's your ___.", "options": ["choice", "hope", "trouble", "dream"], "explanation": "You choose, so it is your choice."},
    {"type": "mc", "prompt": "The children sit in a ___, so everyone can see all the other faces.", "options": ["circle", "chance", "hope", "use"], "targetType": "noun", "explanation": "In a circle, people sit all around and look at each other."},
    {"type": "mc", "prompt": "I ___ to call you tonight. I won't forget.", "options": ["promise", "mind", "cause", "drop"], "targetType": "verb", "explanation": "When you promise, you say that you will really do it."},
    {"type": "mc", "prompt": "One page of my book is ___, so I can't finish the story.", "options": ["missing", "safe", "careful", "simple"], "explanation": "A missing page is not there."},
    {"type": "mc", "prompt": "The movie will ___ for two hours.", "options": ["last", "own", "promise", "mind"], "targetType": "verb", "explanation": "To last is to go on for some time."}
  ],
  "A2|vocabulary|14|mc|medium": [
    {"type": "mc", "prompt": "I was very hungry, so I ate the ___ pizza by myself.", "options": ["whole", "necessary", "certain", "likely"], "targetType": "adjective", "explanation": "The whole pizza means every piece of it."},
    {"type": "mc", "prompt": "Too much sugar can ___ problems with your teeth.", "options": ["cause", "appear", "focus", "cover"], "targetType": "verb", "explanation": "To cause something is to make it happen."},
    {"type": "mc", "prompt": "Both teams had the same time to practice, so the game was ___.", "options": ["fair", "enormous", "whole", "necessary"], "explanation": "A fair game is the same for both sides."},
    {"type": "mc", "prompt": "Living in another country was a wonderful ___ for me.", "options": ["experience", "view", "case", "circle"], "explanation": "An experience is something that happens to you and teaches you."},
    {"type": "mc", "prompt": "In five years, the number of people in our town will ___.", "options": ["double", "support", "focus", "remove"], "targetType": "verb", "explanation": "To double is to become two times as big."},
    {"type": "mc", "prompt": "Their house is ___. It has thirty rooms!", "options": ["enormous", "certain", "secret", "necessary"], "explanation": "Enormous means very, very big."},
    {"type": "mc", "prompt": "Snow in May is very ___ here. It almost never happens.", "options": ["unusual", "whole", "certain", "simple"], "explanation": "Unusual means that it does not happen often."},
    {"type": "mc", "prompt": "Turn off the TV, so you can ___ on your homework.", "options": ["focus", "exist", "cover", "belong"], "targetType": "verb", "explanation": "You focus on something when you give it all your attention."}
  ],
  "A2|vocabulary|14|mc|hard": [
    {"type": "mc", "prompt": "It doesn't make ___ to wear a warm coat on a very hot day.", "options": ["sense", "position", "figure", "permission"], "explanation": "When something makes sense, there is a good reason for it."},
    {"type": "mc", "prompt": "The newspaper says 500 visitors a day, but that ___ is wrong.", "options": ["figure", "sense", "advantage", "ability"], "targetType": "noun", "explanation": "A figure is a number."},
    {"type": "mc", "prompt": "Read the ___ sentences and then answer the questions below.", "options": ["following", "major", "general", "likely"], "explanation": "The following sentences are the ones that come next."},
    {"type": "mc", "prompt": "Look at those black clouds. It is ___ to rain soon.", "options": ["likely", "separate", "following", "exact"], "explanation": "Likely to rain means that it will probably rain."},
    {"type": "mc", "prompt": "My two sons sleep in ___ rooms. Each boy has his own.", "options": ["separate", "exact", "general", "direct"], "explanation": "Separate rooms are two rooms, not one together."},
    {"type": "mc", "prompt": "There is a ___ that our flight will be late today.", "options": ["possibility", "sense", "position", "figure"], "explanation": "A possibility is something that can happen."},
    {"type": "mc", "prompt": "Scientists hope to ___ a new kind of fish in the deep sea.", "options": ["discover", "disagree", "express", "avoid"], "targetType": "verb", "explanation": "To discover is to find something for the first time."},
    {"type": "mc", "prompt": "I think soccer is great, but my sister says it is boring. We ___.", "options": ["disagree", "recommend", "discover", "express"], "targetType": "verb", "explanation": "People disagree when they do not think the same."}
  ],
  "A2|vocabulary|14|mc|veryhard": [
    {"type": "mc", "prompt": "My bike is ten years old, but it is still in good ___.", "options": ["condition", "background", "discussion", "request"], "explanation": "The condition of a thing is how good or bad it is."},
    {"type": "mc", "prompt": "Is there a ___ reason why you are late today?", "options": ["particular", "based", "following", "traditional"], "explanation": "A particular reason is one special reason."},
    {"type": "mc", "prompt": "Her family ___ is Italian, so they speak Italian at home.", "options": ["background", "variety", "request", "condition"], "explanation": "Your background is where you and your family come from."},
    {"type": "mc", "prompt": "In the desert, the heat can be ___ and very dangerous.", "options": ["extreme", "specific", "ideal", "traditional"], "targetType": "adjective", "explanation": "Extreme heat is much stronger than usual."},
    {"type": "mc", "prompt": "The ___ of a new planet was big news for scientists.", "options": ["discovery", "condition", "tradition", "possession"], "explanation": "A discovery is when someone finds something new."},
    {"type": "mc", "prompt": "Babies ___ very fast in their first year.", "options": ["develop", "prevent", "provide", "contain"], "targetType": "verb", "explanation": "To develop is to grow and change."},
    {"type": "mc", "prompt": "These bottles ___ clean water from the mountains.", "options": ["contain", "develop", "refuse", "involve"], "targetType": "verb", "explanation": "To contain something is to have it inside."},
    {"type": "mc", "prompt": "The ___ of the book tells you what the book is about.", "options": ["introduction", "discovery", "tradition", "variety"], "explanation": "The introduction comes first and explains the book."}
  ],
  "A2|vocabulary|14|fill|easy": [
    {"type": "fill", "before": "There is no", "after": "to run. The bus comes in an hour.", "answer": "need", "bank": ["need", "circle", "dream"], "targetType": "noun", "explanation": "No need means that you don't have to do it."},
    {"type": "fill", "before": "Last night I had a", "after": "that I could fly over the city.", "answer": "dream", "bank": ["dream", "ring", "shape"], "targetType": "noun", "explanation": "A dream is what you see in your head when you sleep."},
    {"type": "fill", "before": "Don't tell anyone! Our plan is", "after": ".", "answer": "secret", "bank": ["secret", "huge", "low"], "targetType": "adjective", "explanation": "A secret plan is one that other people don't know."},
    {"type": "fill", "before": "This test is very", "after": ". Even a young child can do it.", "answer": "simple", "bank": ["simple", "secret", "careful"], "explanation": "Simple means easy to do."},
    {"type": "fill", "before": "If you practice a lot, you have a good", "after": "to win.", "answer": "chance", "bank": ["chance", "ring", "circle"], "explanation": "A good chance means that it can easily happen."},
    {"type": "fill", "before": "Your homework is", "after": "! Every answer is right.", "answer": "excellent", "bank": ["excellent", "awful", "missing"], "explanation": "Excellent means very, very good."},
    {"type": "fill", "before": "I ate half of the pizza and gave my brother the", "after": ".", "answer": "rest", "bank": ["rest", "shape", "dream"], "targetType": "noun", "explanation": "The rest is the part that is left."},
    {"type": "fill", "before": "Do you", "after": "if I open the window? It's hot in here.", "answer": "mind", "bank": ["mind", "drop", "own"], "targetType": "verb", "explanation": "We say \"Do you mind?\" to ask if something is OK."}
  ],
  "A2|vocabulary|14|fill|medium": [
    {"type": "fill", "before": "It doesn't", "after": "if you are a few minutes late.", "answer": "matter", "bank": ["matter", "control", "cover"], "targetType": "verb", "explanation": "When something doesn't matter, it is not important."},
    {"type": "fill", "before": "The police officer tried to", "after": "the big crowd near the stage.", "answer": "control", "bank": ["control", "matter", "appear"], "targetType": "verb", "explanation": "To control people is to make them do what you want."},
    {"type": "fill", "before": "I am", "after": "that I locked the door. I remember it well.", "answer": "certain", "bank": ["certain", "whole", "fair"], "explanation": "Certain means very sure."},
    {"type": "fill", "before": "Buying a house is a big", "after": ", so take your time.", "answer": "decision", "bank": ["decision", "effect", "view"], "explanation": "A decision is what you choose after you think."},
    {"type": "fill", "before": "After dark, many stars", "after": "in the sky.", "answer": "appear", "bank": ["appear", "remove", "control"], "targetType": "verb", "explanation": "To appear is to start to be seen."},
    {"type": "fill", "before": "Many people around the world believe in a", "after": ".", "answer": "god", "bank": ["god", "sort", "step"], "targetType": "noun", "explanation": "A god is a being with great power that some people believe in."},
    {"type": "fill", "before": "Does life", "after": "on other planets? Nobody knows yet.", "answer": "exist", "bank": ["exist", "cause", "control"], "targetType": "verb", "explanation": "To exist is to be real and to be there."},
    {"type": "fill", "before": "If the bus doesn't come, walking is another", "after": ".", "answer": "option", "bank": ["option", "case", "view"], "explanation": "An option is something that you can choose."}
  ],
  "A2|vocabulary|14|fill|hard": [
    {"type": "fill", "before": "What", "after": "of music do you like best?", "answer": "sort", "bank": ["sort", "step", "figure", "effect"], "explanation": "What sort means what kind."},
    {"type": "fill", "before": "In", "after": ", I like school, but I don't like tests.", "answer": "general", "bank": ["general", "direct", "likely", "following"], "explanation": "In general means most of the time."},
    {"type": "fill", "before": "Please", "after": "your hand if you have a question.", "answer": "raise", "bank": ["raise", "consider", "express", "avoid"], "targetType": "verb", "explanation": "To raise your hand is to put it up."},
    {"type": "fill", "before": "We should", "after": "all the ideas before we decide.", "answer": "consider", "bank": ["consider", "avoid", "increase", "disagree"], "targetType": "verb", "explanation": "To consider something is to think about it carefully."},
    {"type": "fill", "before": "I leave home early to", "after": "the heavy traffic.", "answer": "avoid", "bank": ["avoid", "raise", "consider", "increase"], "targetType": "verb", "explanation": "To avoid something is to stay away from it."},
    {"type": "fill", "before": "I don't know the", "after": "time, but it is about three.", "answer": "exact", "bank": ["exact", "direct", "major", "likely"], "explanation": "The exact time is the time to the minute."},
    {"type": "fill", "before": "It is hard to", "after": "my feelings in another language.", "answer": "express", "bank": ["express", "increase", "raise", "discover"], "targetType": "verb", "explanation": "To express feelings is to show them with words."},
    {"type": "fill", "before": "The company wants to", "after": "the number of its workers next year.", "answer": "increase", "bank": ["increase", "express", "discover", "avoid"], "targetType": "verb", "explanation": "To increase a number is to make it bigger."}
  ],
  "A2|vocabulary|14|fill|veryhard": [
    {"type": "fill", "before": "In a good", "after": ", people help each other and follow the laws.", "answer": "society", "bank": ["society", "introduction", "possession", "request"], "explanation": "A society is all the people who live together."},
    {"type": "fill", "before": "He made a polite", "after": "for more time to finish the test.", "answer": "request", "bank": ["request", "introduction", "society", "gap"], "explanation": "A request is when you ask for something."},
    {"type": "fill", "before": "Please give me a", "after": "time, not just \"later.\"", "answer": "specific", "bank": ["specific", "traditional", "surprising", "double"], "explanation": "A specific time is clear, like five o'clock."},
    {"type": "fill", "before": "In my family, eating together on Sunday is an old", "after": ".", "answer": "tradition", "bank": ["tradition", "discovery", "possession", "gap"], "explanation": "A tradition is something that a group does again and again."},
    {"type": "fill", "before": "This old watch is my grandfather's favorite", "after": ".", "answer": "possession", "bank": ["possession", "introduction", "society", "discussion"], "explanation": "Your possessions are the things that you have."},
    {"type": "fill", "before": "We had a long", "after": "about where to go on vacation.", "answer": "discussion", "bank": ["discussion", "possession", "tradition", "gap"], "explanation": "In a discussion, people talk about a subject."},
    {"type": "fill", "before": "How did your parents", "after": "when you told them the news?", "answer": "react", "bank": ["react", "provide", "involve", "depend"], "targetType": "verb", "explanation": "To react is to say or do something because of what happened."},
    {"type": "fill", "before": "My new job will", "after": "a lot of travel.", "answer": "involve", "bank": ["involve", "contain", "react", "belong"], "targetType": "verb", "explanation": "If a job involves travel, travel is part of it."}
  ],
  "A2|vocabulary|14|tf|easy": [
    {"type": "tf", "prompt": "Cutting bread is one use of a knife.", "answer": true, "target": "use", "targetType": "noun", "explanation": "We use a knife to cut food."},
    {"type": "tf", "prompt": "It is safe to cross a busy road with your eyes closed.", "answer": false, "target": "safe", "explanation": "You must look, or a car can hit you."},
    {"type": "tf", "prompt": "Careful drivers look around before turning.", "answer": true, "target": "careful", "explanation": "Careful people think about what they do."},
    {"type": "tf", "prompt": "A clear answer is very hard to understand.", "answer": false, "target": "clear", "targetType": "adjective", "explanation": "A clear answer is easy to understand."},
    {"type": "tf", "prompt": "If you are in trouble, you may need help.", "answer": true, "target": "trouble", "targetType": "noun", "explanation": "Trouble means problems."},
    {"type": "tf", "prompt": "If you own a bike, it is another person's bike.", "answer": false, "target": "own", "targetType": "verb", "explanation": "When you own something, it is yours."},
    {"type": "tf", "prompt": "Awful food tastes very good.", "answer": false, "target": "awful", "explanation": "Awful means very bad."},
    {"type": "tf", "prompt": "Most rings have the shape of a circle.", "answer": true, "target": "ring", "targetType": "noun", "explanation": "A ring is round, with an empty middle."}
  ],
  "A2|vocabulary|14|tf|medium": [
    {"type": "tf", "prompt": "Police officers sometimes work on a difficult case.", "answer": true, "target": "case", "explanation": "A case is something that the police try to understand."},
    {"type": "tf", "prompt": "When you cover a box, you leave it completely open.", "answer": false, "target": "cover", "targetType": "verb", "explanation": "To cover is to put something over a thing."},
    {"type": "tf", "prompt": "When a baby takes a first step, the family is happy.", "answer": true, "target": "step", "explanation": "A first step shows that the child is starting to walk."},
    {"type": "tf", "prompt": "To support a friend means to laugh at their problems.", "answer": false, "target": "support", "targetType": "verb", "explanation": "When you support a friend, you help them."},
    {"type": "tf", "prompt": "The sun can disappear behind a cloud.", "answer": true, "target": "disappear", "explanation": "We can't see it for a while."},
    {"type": "tf", "prompt": "If your idea is brilliant, it is very bad.", "answer": false, "target": "brilliant", "explanation": "Brilliant means very good or very smart."},
    {"type": "tf", "prompt": "If a bag belongs to you, it is your bag.", "answer": true, "target": "belong", "explanation": "Your things belong to you."},
    {"type": "tf", "prompt": "News is surprising when you already know all about it.", "answer": false, "target": "surprising", "explanation": "Surprising news is new, and you didn't expect it."}
  ],
  "A2|vocabulary|14|tf|hard": [
    {"type": "tf", "prompt": "Nobody knows everything about future events.", "answer": true, "target": "future", "targetType": "adjective", "explanation": "The future is the time after now."},
    {"type": "tf", "prompt": "Major problems are always very small.", "answer": false, "target": "major", "targetType": "adjective", "explanation": "Major means big and important."},
    {"type": "tf", "prompt": "Your position in a line shows who is before you and after you.", "answer": true, "target": "position", "explanation": "A position is the place where you are."},
    {"type": "tf", "prompt": "If a painting is original, it is a copy.", "answer": false, "target": "original", "targetType": "adjective", "explanation": "The original is the first one."},
    {"type": "tf", "prompt": "Being very tall is an advantage if you want to hide in a small box.", "answer": false, "target": "advantage", "explanation": "A tall person can't fit in a small box easily."},
    {"type": "tf", "prompt": "A direct person usually hides what they think.", "answer": false, "target": "direct", "targetType": "adjective", "explanation": "Direct people say clearly what they think."},
    {"type": "tf", "prompt": "In a class with an average age of twelve, some students can be thirteen.", "answer": true, "target": "average", "targetType": "adjective", "explanation": "The average is in the middle, so some students can be older than twelve."},
    {"type": "tf", "prompt": "When you recommend a book, you tell people it is good.", "answer": true, "target": "recommend", "explanation": "People often recommend things that they like."}
  ],
  "A2|vocabulary|14|tf|veryhard": [
    {"type": "tf", "prompt": "Some movies are based on a true story.", "answer": true, "target": "based", "explanation": "The story of the movie starts from something that happened."},
    {"type": "tf", "prompt": "If you refuse an invitation, you say yes to it.", "answer": false, "target": "refuse", "targetType": "verb", "explanation": "To refuse is to say no."},
    {"type": "tf", "prompt": "Many hotels provide towels for their guests.", "answer": true, "target": "provide", "explanation": "To provide is to give people what they need."},
    {"type": "tf", "prompt": "One benefit of exercise is worse health.", "answer": false, "target": "benefit", "explanation": "A benefit is a good thing that you get."},
    {"type": "tf", "prompt": "Your smile can be a happy expression.", "answer": true, "target": "expression", "explanation": "Your expression is the look on your face."},
    {"type": "tf", "prompt": "Traditional food is a new idea from last week.", "answer": false, "target": "traditional", "explanation": "People have made traditional food for a long time."},
    {"type": "tf", "prompt": "If one road is closed, an alternative is another way to go.", "answer": true, "target": "alternative", "explanation": "An alternative is a different thing that you can choose."},
    {"type": "tf", "prompt": "A gap in a fence is a part with no empty space.", "answer": false, "target": "gap", "explanation": "A gap is an empty space between two things."}
  ],
  "A2|vocabulary|14|match|easy": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "good", "right": "what is right and helps people", "type": "noun"},
      {"left": "dream", "right": "what you see in your head when you sleep", "type": "noun"},
      {"left": "secret", "right": "that other people must not know", "type": "adjective"},
      {"left": "shape", "right": "a square or a heart, for example"}
    ], "explanation": "In my dream, I found a secret box with a strange shape. I wanted to use it for the good of my town." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "need", "right": "when you must have something", "type": "noun"},
      {"left": "safe", "right": "away from danger"},
      {"left": "simple", "right": "easy to understand"},
      {"left": "drop", "right": "to let something fall", "type": "verb"}
    ], "explanation": "Here is a simple rule: don't drop hot things on the floor. We need to keep the kitchen safe." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "use", "right": "what you can do with a thing", "type": "noun"},
      {"left": "careful", "right": "thinking about what you do, so nothing bad happens"},
      {"left": "huge", "right": "very, very big"},
      {"left": "impossible", "right": "that nobody can do"}
    ], "explanation": "Be careful with that huge box. It is impossible to carry it alone, so use both hands and ask a friend." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "hope", "right": "the feeling that something good can happen", "type": "noun"},
      {"left": "strange", "right": "not usual, and hard to understand"},
      {"left": "wow", "right": "people say this when something is very good and new to them"},
      {"left": "low", "right": "close to the ground", "type": "adjective"}
    ], "explanation": "\"Wow!\" said Maria. A strange bird sat on a low wall, and we waited in the hope of seeing it again." }
  ],
  "A2|vocabulary|14|match|medium": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "whole", "right": "complete, with every part", "type": "adjective"},
      {"left": "control", "right": "to make something do what you want", "type": "verb"},
      {"left": "certain", "right": "very sure"},
      {"left": "ah", "right": "you may say this when you understand something"}
    ], "explanation": "\"Ah, now I understand!\" said Tom. He is certain that he can control the whole machine." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "matter", "right": "to be important", "type": "verb"},
      {"left": "cover", "right": "to put something over a thing", "type": "verb"},
      {"left": "decision", "right": "what you choose after you think"},
      {"left": "incredible", "right": "very hard to believe"}
    ], "explanation": "My small decision to cover the plants did not seem to matter. But after the cold night, the result was incredible." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "case", "right": "a problem that a police officer or a doctor works on"},
      {"left": "step", "right": "one movement of your foot when you walk"},
      {"left": "support", "right": "to help someone and agree with them", "type": "verb"},
      {"left": "necessary", "right": "that you really need"}
    ], "explanation": "In a difficult case, every step is necessary, and the police need the support of the people." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "cause", "right": "to make something happen", "type": "verb"},
      {"left": "fair", "right": "right and the same for everyone"},
      {"left": "remove", "right": "to take something away"},
      {"left": "view", "right": "what you think about something"}
    ], "explanation": "In my view, it is fair to remove old cars from the center, because they cause bad air." }
  ],
  "A2|vocabulary|14|match|hard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "sense", "right": "seeing or hearing, for example"},
      {"left": "general", "right": "about most things, not about small facts", "type": "adjective"},
      {"left": "raise", "right": "to move something up", "type": "verb"},
      {"left": "effect", "right": "you feel tired: this can come from too little sleep"}
    ], "explanation": "Loud music can have a bad effect on your sense of hearing. As a general rule, don't raise the sound too high." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "sort", "right": "another word for \"kind\": pop and rock are two of these in music"},
      {"left": "major", "right": "like a big problem that changes the whole plan", "type": "adjective"},
      {"left": "consider", "right": "to think carefully before you say yes or no"},
      {"left": "ability", "right": "a person who can swim well has this"}
    ], "explanation": "Before a major test, consider what sort of student you are. Each person has a different ability." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "future", "right": "next week, next year and the time after that", "type": "adjective"},
      {"left": "position", "right": "where a player stands on the field, for example"},
      {"left": "original", "right": "the painting that the artist made, and not a copy of it", "type": "adjective"},
      {"left": "replace", "right": "to take out an old light and put a new one in"}
    ], "explanation": "We want to replace the old sign, but the original position is the best. Future visitors will see it there." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "figure", "right": "\"250\" in a report, for example", "type": "noun"},
      {"left": "following", "right": "like Tuesday, when you are talking about Monday"},
      {"left": "permission", "right": "a child needs this from parents to go on a school trip"},
      {"left": "suggestion", "right": "\"Why don't we take the bus?\" is one"}
    ], "explanation": "My suggestion is this: ask for permission first, and then check the following figure." }
  ],
  "A2|vocabulary|14|match|veryhard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "condition", "right": "an old car in a good one still works well"},
      {"left": "request", "right": "\"Could you open the window, please?\" is one"},
      {"left": "specific", "right": "clear and not general"},
      {"left": "affect", "right": "what bad weather can do to your plans"}
    ], "explanation": "Rain can affect the condition of the field. The team sent a specific request for a new day." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "society", "right": "the people who live together and have the same laws"},
      {"left": "refuse", "right": "to say that you will not do something"},
      {"left": "tradition", "right": "eating a special cake every New Year, for example"},
      {"left": "ideal", "right": "like a sunny, warm day for a trip to the park: nothing could be better"}
    ], "explanation": "In an ideal society, people can keep a tradition or refuse it. Nobody makes them choose." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "based", "right": "using a story or a fact as its start"},
      {"left": "provide", "right": "what a school does when it gives books to students"},
      {"left": "benefit", "right": "better health is one when you walk every day"},
      {"left": "depend", "right": "to need help from someone or something"}
    ], "explanation": "Many families depend on this library. Its classes are based on their needs, and they provide a real benefit." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "particular", "right": "\"I want this one, not any other\" is about one like this"},
      {"left": "background", "right": "your family, your school and your old jobs"},
      {"left": "prevent", "right": "what washing your hands can do to illness"},
      {"left": "variety", "right": "a store with twenty kinds of cheese has a big one"}
    ], "explanation": "Our club welcomes a variety of people. You don't need a particular background, and our rules prevent problems." }
  ]
});
