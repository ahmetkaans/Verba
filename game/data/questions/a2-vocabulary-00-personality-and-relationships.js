/* Questions: A2 Vocabulary, theme 0 Personality and Relationships (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "A2|vocabulary|9|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "A2|vocabulary|0|mc|easy": [
    { "type": "mc", "prompt": "A man I did not know asked me the time at the bus stop. He was a friendly ___ with a big smile.", "options": ["guy", "sir", "colleague", "hero"], "explanation": "A guy is a man. The man at the bus stop is a friendly guy." },
    { "type": "mc", "prompt": "Ben is ___ at home today because his family is out.", "options": ["alone", "scary", "open", "rude"], "targetType": "adjective", "explanation": "Alone means with no other people. Ben is the only person at home." },
    { "type": "mc", "prompt": "Swimming across the sea in one hour is very ___. It is not possible.", "options": ["crazy", "independent", "social", "creative"], "explanation": "Crazy means very strange and not a good idea. Nobody can swim across the sea in one hour." },
    { "type": "mc", "prompt": "Sam is ten and plays with other children after school. He is a ___.", "options": ["kid", "lady", "guest", "hero"], "explanation": "A kid is a child. Sam is ten and plays with children, so he is a kid." },
    { "type": "mc", "prompt": "Please do not ___ with your sister. Say sorry and be friends again.", "options": ["fight", "behave", "please", "greet"], "targetType": "verb", "explanation": "To fight is to hit or shout at another person because you are angry. Sisters should say sorry, not fight." },
    { "type": "mc", "prompt": "An old ___ in a blue coat is waiting for the bus. She has a small dog.", "options": ["lady", "sir", "colleague", "guy"], "explanation": "A lady is a woman, often an older one. The word she shows that this person is a woman." },
    { "type": "mc", "prompt": "That ___ is walking in the park. They hold hands and look happy.", "options": ["couple", "fear", "laughter", "invitation"], "explanation": "A couple is two people who are together. They hold hands, so they are a couple." },
    { "type": "mc", "prompt": "A big dog ran to Sara in the park. She shouted and ran to her father because she was very ___.", "options": ["scared", "pleased", "lazy", "polite"], "explanation": "Scared means afraid. Sara is afraid because a big dog ran to her." }
  ],
  "A2|vocabulary|0|mc|medium": [
    { "type": "mc", "prompt": "The waiter says, \"Here is your coffee, ___.\" He is talking to an older man.", "options": ["sir", "kid", "twin", "lady"], "explanation": "Sir is a polite word for a man. A waiter uses it to be polite to a man." },
    { "type": "mc", "prompt": "Dad did not smile when he talked about my test. His face was ___.", "options": ["serious", "polite", "funny", "crazy"], "explanation": "Serious means not smiling and not joking. Dad's face showed that the test is important." },
    { "type": "mc", "prompt": "Scientists say that every ___ needs water, food and sleep.", "options": ["human", "sir", "twin", "guy"], "targetType": "noun", "explanation": "A human is a person. Every person needs water, food and sleep." },
    { "type": "mc", "prompt": "Kate and Tom love each other, and next year they will ___.", "options": ["marry", "worry", "wish", "argue"], "explanation": "To marry is to become husband and wife. Kate and Tom want to marry next year." },
    { "type": "mc", "prompt": "Lisa has never been married and she has no partner. She is ___.", "options": ["single", "divorced", "serious", "scared"], "targetType": "adjective", "explanation": "Single means not married and with no partner. Lisa has never been married." },
    { "type": "mc", "prompt": "Tom bought flowers to ___ his mother on her birthday. She did not know about them.", "options": ["surprise", "smile", "wish", "fight"], "targetType": "verb", "explanation": "To surprise someone is to do something they do not expect. Tom's mother did not know about the flowers." },
    { "type": "mc", "prompt": "Anna opened the door and saw all her friends. She was very ___ because she did not expect them.", "options": ["surprised", "unhappy", "scared", "worried"], "explanation": "Surprised means you did not expect something. Anna did not expect her friends at the door." },
    { "type": "mc", "prompt": "The baby began to ___ because he was hungry. Soon his whole face was wet.", "options": ["cry", "invite", "argue", "shout"], "explanation": "To cry is to let water come from your eyes because you are sad. The baby's wet face shows that he is crying." }
  ],
  "A2|vocabulary|0|mc|hard": [
    { "type": "mc", "prompt": "When we arrived at the hotel, the people gave us a warm ___.", "options": ["welcome", "personality", "couple", "invitation"], "targetType": "noun", "explanation": "A welcome is the friendly way you greet people who arrive. A warm welcome is a kind one." },
    { "type": "mc", "prompt": "Tom's biggest ___ is spiders. He runs away when he sees one.", "options": ["fear", "manner", "argument", "birth"], "explanation": "Fear is the feeling of being afraid. Tom feels fear when he sees a spider." },
    { "type": "mc", "prompt": "Sara and her sister have a very good ___. They talk every day and help each other.", "options": ["relationship", "fear", "laughter", "behavior"], "explanation": "A relationship is how two people feel and act with each other. Sara and her sister have a good one." },
    { "type": "mc", "prompt": "My grandfather has a strong ___. He is kind, helps people and never gives up.", "options": ["character", "luck", "fear", "birth"], "explanation": "Your character is the kind of person you are. Grandfather is kind and never gives up." },
    { "type": "mc", "prompt": "Lara wants to ___ ten friends to her birthday party next Saturday.", "options": ["invite", "marry", "greet", "behave"], "explanation": "To invite someone is to ask them to come to an event. Lara asks ten friends to come to her party." },
    { "type": "mc", "prompt": "Emma sent Ben a card with the date of her party. This ___ asks him to come.", "options": ["invitation", "welcome", "relationship", "surprise"], "explanation": "An invitation is a card or message that asks you to come to an event. Emma's card asks Ben to come to her party." },
    { "type": "mc", "prompt": "Mr. Green said, \"Well done!\" He was ___ with the results and gave everyone a star.", "options": ["pleased", "surprised", "unhappy", "worried"], "explanation": "Pleased means happy about something. Mr. Green is happy with the results, so he gives them a star." },
    { "type": "mc", "prompt": "The movie was very ___. I closed my eyes because a loud noise came from the dark room.", "options": ["scary", "funny", "serious", "crazy"], "explanation": "A scary thing makes you afraid. The loud noise in the dark room made the movie scary." }
  ],
  "A2|vocabulary|0|mc|veryhard": [
    { "type": "mc", "prompt": "Ana made a cake to ___ her grandmother. She loves sweet things.", "options": ["please", "invite", "accept", "marry"], "targetType": "verb", "explanation": "To please someone is to make them happy. Ana makes a cake that her grandmother will like." },
    { "type": "mc", "prompt": "After the ___ of her baby, Emma's family came to the hospital to see them.", "options": ["birth", "welcome", "couple", "invitation"], "explanation": "Birth is the time when a baby comes into the world. Emma's family came after her baby was born." },
    { "type": "mc", "prompt": "Mr. Lee works at a bank. At lunch he often eats with a ___ who works at the next desk.", "options": ["colleague", "guest", "relative", "hero"], "explanation": "A colleague is a person you work with. Mr. Lee works in the same office as this person." },
    { "type": "mc", "prompt": "Mia always has new ideas. She paints, writes songs and makes toys, so she is very ___.", "options": ["creative", "crazy", "serious", "attractive"], "explanation": "A creative person makes new things and has new ideas. Mia paints, writes songs and makes toys." },
    { "type": "mc", "prompt": "At eighteen, Leo moved to his own apartment and now pays for everything. He is ___ now.", "options": ["independent", "social", "polite", "intelligent"], "explanation": "Independent means able to live without help from other people. Leo has his own apartment and pays for everything." },
    { "type": "mc", "prompt": "My brother and I often ___ about which TV show to watch. We both want a different one.", "options": ["argue", "please", "wish", "cry"], "explanation": "To argue is to talk angrily with someone who does not agree with you. The brothers want different shows." },
    { "type": "mc", "prompt": "Ben and his friend had a long ___ about which team played better.", "options": ["argument", "relationship", "luck", "fear"], "explanation": "An argument is an angry talk between people who do not agree. Ben and his friend do not agree about the teams." },
    { "type": "mc", "prompt": "Please ___ well at the party. Say thank you and be kind to everybody.", "options": ["behave", "accept", "greet", "invite"], "explanation": "To behave is to act in a certain way. To behave well is to say thank you and be kind." }
  ],
  "A2|vocabulary|0|fill|easy": [
    { "type": "fill", "before": "The two dogs began to", "after": "over a bone, so Dad took it away.", "answer": "fight", "bank": ["fight", "surprise", "cry"], "targetType": "verb", "explanation": "To fight is to hit or bite another one because you are angry. The dogs want the same bone." },
    { "type": "fill", "before": "The", "after": "at the shop gave me my change. She said, \"Have a nice day.\"", "answer": "lady", "bank": ["lady", "sir", "individual"], "explanation": "A lady is a woman. The woman at the shop gave me my change." },
    { "type": "fill", "before": "A young", "after": "sat at the next table. They looked at the menu together.", "answer": "couple", "bank": ["couple", "argument", "behavior"], "explanation": "A couple is two people who are together. The two people looked at the menu together." },
    { "type": "fill", "before": "The loud noise at night made the children very", "after": ".", "answer": "scared", "bank": ["scared", "pleased", "helpful"], "explanation": "Scared means afraid. A loud noise at night can make children afraid." },
    { "type": "fill", "before": "Good", "after": "with your test tomorrow!", "answer": "luck", "bank": ["luck", "character", "couple"], "explanation": "Luck is good or bad things that happen by chance. We say good luck to wish someone well." },
    { "type": "fill", "before": "Anna won a free trip in a game. She is very", "after": ".", "answer": "lucky", "bank": ["lucky", "unhappy", "rude"], "explanation": "Lucky means that good things happen to you by chance. Anna won a trip, so she is lucky." },
    { "type": "fill", "before": "My cat is", "after": ". It sleeps on the sofa all day and never plays.", "answer": "lazy", "bank": ["lazy", "intelligent", "rude"], "explanation": "A lazy person or animal does not want to do anything. The cat only sleeps and never plays." },
    { "type": "fill", "before": "Tom is", "after": "because his best friend moved to another city.", "answer": "unhappy", "bank": ["unhappy", "scared", "crazy"], "explanation": "Unhappy means sad. Tom is sad because his best friend moved away." }
  ],
  "A2|vocabulary|0|fill|medium": [
    { "type": "fill", "before": "Sam is twenty-five and has never had a wife or a girlfriend. On the form he writes that he is", "after": ".", "answer": "single", "bank": ["single", "divorced", "teenage"], "targetType": "adjective", "explanation": "Single means not married and with no partner. Sam has never had a wife or a girlfriend." },
    { "type": "fill", "before": "I bought tickets to the concert. Do not tell Mia, because I want to", "after": "her.", "answer": "surprise", "bank": ["surprise", "worry", "smile"], "targetType": "verb", "explanation": "To surprise someone is to give them something they do not expect. Mia does not know about the tickets." },
    { "type": "fill", "before": "When Ali heard that he won the first prize, he was very", "after": ". He did not think he could win.", "answer": "surprised", "bank": ["surprised", "unhappy", "worried"], "explanation": "Surprised means that you did not expect something. Ali did not think he could win." },
    { "type": "fill", "before": "The movie was very sad, and my friend began to", "after": "at the end.", "answer": "cry", "bank": ["cry", "fight", "shout"], "targetType": "verb", "explanation": "To cry is to let water come from your eyes because you are sad. A sad movie can make people cry." },
    { "type": "fill", "before": "We heard the", "after": "of the children from the playground. They were having fun.", "answer": "laughter", "bank": ["laughter", "character", "luck"], "explanation": "Laughter is the sound people make when something is funny. The children were having fun." },
    { "type": "fill", "before": "Lily is a little", "after": "because she may not do well on her test.", "answer": "nervous", "bank": ["nervous", "pleased", "lazy"], "explanation": "Nervous means a little afraid about something that will happen. Lily is afraid about her test." },
    { "type": "fill", "before": "The firefighter saved three children from the fire, so everybody calls him a", "after": ".", "answer": "hero", "bank": ["hero", "colleague", "guest"], "explanation": "A hero is a person who does something great to help others. The firefighter saved three children." },
    { "type": "fill", "before": "We have a", "after": "for dinner tonight. Please put out an extra plate.", "answer": "guest", "bank": ["guest", "hero", "welcome"], "explanation": "A guest is a person who comes to your home because you asked them. Dinner needs an extra plate for the guest." }
  ],
  "A2|vocabulary|0|fill|hard": [
    { "type": "fill", "before": "Mia wants to", "after": "her classmates to a picnic on Sunday.", "answer": "invite", "bank": ["invite", "behave", "please", "accept"], "explanation": "To invite is to ask someone to come to an event. Mia asks her classmates to come to the picnic." },
    { "type": "fill", "before": "I did not get the", "after": "to the wedding, so I will stay home.", "answer": "invitation", "bank": ["invitation", "guest", "relationship", "birth"], "explanation": "An invitation is a card or message that asks you to come. Nobody asked me, so I will stay home." },
    { "type": "fill", "before": "My dad is very", "after": "with his new car. He washes it every weekend.", "answer": "pleased", "bank": ["pleased", "surprised", "worried", "scared"], "explanation": "Pleased means happy about something. Dad is happy with his new car, so he washes it every weekend." },
    { "type": "fill", "before": "I did not like the dark forest. It was a very", "after": "place at night.", "answer": "scary", "bank": ["scary", "lucky", "funny", "serious"], "explanation": "A scary place makes you afraid. A dark forest at night can feel scary." },
    { "type": "fill", "before": "It is", "after": "to talk when your teacher is talking. Please listen.", "answer": "rude", "bank": ["rude", "creative", "independent", "helpful"], "explanation": "Rude means not polite. Talking while the teacher talks is not polite." },
    { "type": "fill", "before": "Tom loves parties and likes to have friends around. He is a very", "after": "person.", "answer": "social", "bank": ["social", "polite", "attractive", "lazy"], "explanation": "A social person likes to be with other people. Tom loves parties and likes to have friends around." },
    { "type": "fill", "before": "The club is for", "after": "boys and girls, from thirteen to nineteen years old.", "answer": "teenage", "bank": ["teenage", "adult", "human", "lucky"], "explanation": "Teenage means for people between thirteen and nineteen. The club is for boys and girls in that age group." },
    { "type": "fill", "before": "In many countries, people shake hands when they first meet to", "after": "each other.", "answer": "greet", "bank": ["greet", "surprise", "wish", "worry"], "explanation": "To greet someone is to say hello when you meet them. A handshake is one way to greet a person." }
  ],
  "A2|vocabulary|0|fill|veryhard": [
    { "type": "fill", "before": "Jack does not need his parents' money. He has a job and pays for his own home, so he is", "after": ".", "answer": "independent", "bank": ["independent", "helpful", "social", "rude"], "explanation": "Independent means able to live without help from other people. Jack has a job and pays for his own home." },
    { "type": "fill", "before": "Two students often", "after": "about the answer. Each one thinks the other is wrong.", "answer": "argue", "bank": ["argue", "greet", "cry", "behave"], "explanation": "To argue is to talk angrily with someone who does not agree. Each student thinks the other is wrong." },
    { "type": "fill", "before": "After a long", "after": ", the two friends said sorry and shook hands.", "answer": "argument", "bank": ["argument", "behavior", "laughter", "couple"], "explanation": "An argument is an angry talk between people who do not agree. After it, the friends said sorry." },
    { "type": "fill", "before": "Parents want their children to", "after": "well when they visit other people.", "answer": "behave", "bank": ["behave", "marry", "please", "accept"], "explanation": "To behave is to act in a certain way. Parents want their children to act well when they visit." },
    { "type": "fill", "before": "The teacher was happy with the students'", "after": "during the school trip.", "answer": "behavior", "bank": ["behavior", "luck", "argument", "birth"], "explanation": "Behavior is the way a person acts. The students acted well on the trip, so the teacher was happy." },
    { "type": "fill", "before": "Do not", "after": "at me! I can hear you very well.", "answer": "shout", "bank": ["shout", "fight", "cry", "smile"], "targetType": "verb", "explanation": "To shout is to say something very loudly. You do not need to shout when someone can hear you well." },
    { "type": "fill", "before": "Many tourists visit the town because it is so", "after": ". It has old houses and a beautiful river.", "answer": "attractive", "bank": ["attractive", "independent", "creative", "lazy"], "explanation": "Attractive means nice to look at, so that people like it. The town has old houses and a beautiful river." },
    { "type": "fill", "before": "Anna's father is", "after": "from her mother. They signed the papers last year.", "answer": "divorced", "bank": ["divorced", "alone", "single", "female"], "explanation": "Divorced means no longer married. Anna's father and mother signed the papers to end it." }
  ],
  "A2|vocabulary|0|tf|easy": [
    { "type": "tf", "prompt": "People say \"good luck\" before a test to wish someone well.", "answer": true, "target": "luck", "explanation": "True. Luck is something good that happens by chance, so we wish it to a friend before a test." },
    { "type": "tf", "prompt": "A man who loses his money and his bag in one day is lucky.", "answer": false, "target": "lucky", "explanation": "False. Lucky means that good things happen to you. Losing money and a bag is not lucky." },
    { "type": "tf", "prompt": "A lazy person does not like to work or to do things.", "answer": true, "target": "lazy", "explanation": "True. A lazy person does not want to work, and likes to do nothing." },
    { "type": "tf", "prompt": "A child is unhappy when she gets a present that she really wants.", "answer": false, "target": "unhappy", "explanation": "False. Unhappy means sad. A child with a present she wants is happy." },
    { "type": "tf", "prompt": "A helpful neighbor carries your bags when your hands are full.", "answer": true, "target": "helpful", "explanation": "True. A helpful person is ready to help, for example with heavy bags." },
    { "type": "tf", "prompt": "A polite person shouts at her teacher.", "answer": false, "target": "polite", "explanation": "False. A polite person says please and thank you. Shouting at a teacher is not polite." },
    { "type": "tf", "prompt": "A mother can be worried when her child is late and does not call.", "answer": true, "target": "worried", "explanation": "True. Worried means afraid that something bad will happen. A late child can make a mother worried." },
    { "type": "tf", "prompt": "The word guy means a woman.", "answer": false, "target": "guy", "explanation": "False. A guy is a man. A woman is a lady." }
  ],
  "A2|vocabulary|0|tf|medium": [
    { "type": "tf", "prompt": "You can hear laughter at a funny show.", "answer": true, "target": "laughter", "explanation": "True. Laughter is the sound people make when something is funny." },
    { "type": "tf", "prompt": "People feel nervous when they sit and relax in a warm bath at home.", "answer": false, "target": "nervous", "explanation": "False. Nervous means a little afraid about something that will happen. A warm bath at home is relaxing." },
    { "type": "tf", "prompt": "A person who saves other people from danger can be called a hero.", "answer": true, "target": "hero", "explanation": "True. A hero does something great to help others, such as saving people from danger." },
    { "type": "tf", "prompt": "A guest is a person who works at your home every day.", "answer": false, "target": "guest", "explanation": "False. A guest comes to your home because you asked them. A guest does not work there." },
    { "type": "tf", "prompt": "A girl and her mother are both female.", "answer": true, "target": "female", "targetType": "adjective", "explanation": "True. Female means of a woman or a girl, so both the girl and her mother are female." },
    { "type": "tf", "prompt": "Your grandmother is male.", "answer": false, "target": "male", "targetType": "adjective", "explanation": "False. Male means of a man or a boy. A grandmother is a woman, so she is female." },
    { "type": "tf", "prompt": "Two sisters who were born to the same mother at the same time are twins.", "answer": true, "target": "twin", "targetType": "noun", "explanation": "True. Twins are two children born at the same time to the same mother." },
    { "type": "tf", "prompt": "People usually say sir when they talk to a young girl.", "answer": false, "target": "sir", "explanation": "False. Sir is a polite word for a man. We do not use it for a girl." }
  ],
  "A2|vocabulary|0|tf|hard": [
    { "type": "tf", "prompt": "It is rude to laugh at someone who makes a mistake.", "answer": true, "target": "rude", "explanation": "True. Rude means not polite. Laughing at a person's mistake is not nice." },
    { "type": "tf", "prompt": "A very social person likes to be alone in a quiet room all week.", "answer": false, "target": "social", "explanation": "False. A social person likes to be with other people. Being alone all week is the opposite." },
    { "type": "tf", "prompt": "A boy who is sixteen years old is a teenage boy.", "answer": true, "target": "teenage", "explanation": "True. Teenage means between thirteen and nineteen years old. Sixteen is in that group." },
    { "type": "tf", "prompt": "You greet a friend when you say goodbye and leave.", "answer": false, "target": "greet", "explanation": "False. To greet someone is to say hello when you meet them. Saying goodbye is different." },
    { "type": "tf", "prompt": "In most places, an adult man or woman can drive a car, but a young child cannot.", "answer": true, "target": "adult", "explanation": "True. Adult means grown up. Adults can drive, but young children cannot." },
    { "type": "tf", "prompt": "An intelligent student understands lessons slowly and with great difficulty.", "answer": false, "target": "intelligent", "explanation": "False. An intelligent student is good at learning and understanding things, so lessons are not very hard for her." },
    { "type": "tf", "prompt": "Going out in the snow without a coat is a stupid thing to do.", "answer": true, "target": "stupid", "explanation": "True. A stupid thing is not sensible. In the snow, you need a coat." },
    { "type": "tf", "prompt": "A warm welcome means that people are angry when you arrive.", "answer": false, "target": "welcome", "targetType": "noun", "explanation": "False. A warm welcome is a friendly way of greeting people. Angry people give a bad welcome." }
  ],
  "A2|vocabulary|0|tf|veryhard": [
    { "type": "tf", "prompt": "Good behavior in class means listening to the teacher and not talking loudly.", "answer": true, "target": "behavior", "explanation": "True. Behavior is the way a person acts. Listening and not talking loudly is good behavior." },
    { "type": "tf", "prompt": "You shout when you speak in a very soft voice in a quiet room.", "answer": false, "target": "shout", "targetType": "verb", "explanation": "False. To shout is to say something very loudly. A soft voice is the opposite." },
    { "type": "tf", "prompt": "A new park with flowers and a lake is attractive to visitors.", "answer": true, "target": "attractive", "explanation": "True. Attractive means nice to look at, so that people like it. Flowers and a lake are nice to look at." },
    { "type": "tf", "prompt": "A man who is divorced is still married to his wife today.", "answer": false, "target": "divorced", "explanation": "False. Divorced means no longer married. A divorced man is not married to his wife today." },
    { "type": "tf", "prompt": "A class has many students, and each student is an individual.", "answer": true, "target": "individual", "targetType": "noun", "explanation": "True. An individual is one person, not a group. Each student in the class is one person." },
    { "type": "tf", "prompt": "Your personality is the color of your eyes.", "answer": false, "target": "personality", "explanation": "False. Your personality is the things that make you special, such as being kind or funny. It is not how you look." },
    { "type": "tf", "prompt": "A polite manner means that you speak and act in a kind way.", "answer": true, "target": "manner", "explanation": "True. A manner is the way you act. A polite manner is a kind way of speaking and acting." },
    { "type": "tf", "prompt": "You please someone when you make them angry.", "answer": false, "target": "please", "targetType": "verb", "explanation": "False. To please someone is to make them happy. Making them angry is the opposite." }
  ],
  "A2|vocabulary|0|match|easy": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      { "left": "helpful", "right": "a neighbor who carries your heavy bags" },
      { "left": "worried", "right": "how a mother feels when her child comes home very late" },
      { "left": "alone", "right": "nobody else is in the room with you", "type": "adjective" },
      { "left": "kid", "right": "a child who goes to school" }
    ], "explanation": "A helpful person helps others. A worried mother is afraid something bad happened. Alone means with no other people, and a kid is a child." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      { "left": "polite", "right": "saying please and thank you to your teacher" },
      { "left": "guy", "right": "a man who waits at the bus stop with you" },
      { "left": "crazy", "right": "a plan to walk to the moon today" },
      { "left": "fight", "right": "two children shout at each other because they both want a toy", "type": "verb" }
    ], "explanation": "Saying please and thank you is polite. A guy is a man. A plan to walk to the moon is crazy, and two children who shout at each other fight." }
  ],
  "A2|vocabulary|0|match|medium": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      { "left": "female", "right": "a girl and her aunt are both like this", "type": "adjective" },
      { "left": "twin", "right": "your brother who was born at the same time as you", "type": "noun" },
      { "left": "serious", "right": "a teacher's face when she is not smiling or joking" },
      { "left": "marry", "right": "what two people do on their wedding day" }
    ], "explanation": "A girl and her aunt are both female. A twin is born at the same time as you. A teacher who does not smile looks serious, and two people marry on their wedding day." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      { "left": "male", "right": "a boy and his uncle are both like this", "type": "adjective" },
      { "left": "sir", "right": "the polite word a waiter says to an older man" },
      { "left": "human", "right": "a person, not an animal or a robot", "type": "noun" },
      { "left": "single", "right": "someone with no husband, wife or partner", "type": "adjective" }
    ], "explanation": "A boy and his uncle are both male. A waiter says sir to an older man. A human is a person, and a single person has no partner." }
  ],
  "A2|vocabulary|0|match|hard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      { "left": "adult", "right": "grown up and not a child any more, like your parents" },
      { "left": "stupid", "right": "going out in a storm without a coat is this kind of idea" },
      { "left": "fear", "right": "the feeling you have when a big dog runs at you" },
      { "left": "character", "right": "people say yours is good when you often help others" }
    ], "explanation": "Adult means grown up, like your parents. Going out in a storm without a coat is a stupid idea. Fear is the feeling of being afraid, and your character is the kind of person you are." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      { "left": "intelligent", "right": "a student who understands math very quickly" },
      { "left": "welcome", "right": "what you get when the hotel staff smile as you arrive", "type": "noun" },
      { "left": "relationship", "right": "how a mother and her daughter feel and act with each other" },
      { "left": "invite", "right": "to ask a friend to come to your party" }
    ], "explanation": "An intelligent student understands things quickly. A smile at the hotel is a friendly welcome. A relationship is how two people feel and act with each other, and to invite is to ask someone to come." }
  ],
  "A2|vocabulary|0|match|veryhard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      { "left": "individual", "right": "each student in a class, when you think of them alone", "type": "noun" },
      { "left": "manner", "right": "the way a person speaks and acts, for example in a polite way" },
      { "left": "birth", "right": "the day a baby comes into the world" },
      { "left": "creative", "right": "good at making new things, like songs and paintings" }
    ], "explanation": "An individual is one person. Your manner is the way you act. Birth is when a baby comes into the world, and a creative person makes new things." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      { "left": "personality", "right": "the things that make you different, such as being funny or shy" },
      { "left": "please", "right": "to do something that makes another person happy", "type": "verb" },
      { "left": "colleague", "right": "a person who works in the same office as you" },
      { "left": "independent", "right": "like a young adult who pays for their own home" }
    ], "explanation": "Your personality is what makes you different from others. To please is to make a person happy. A colleague works with you, and an independent person lives without help." }
  ]
});
