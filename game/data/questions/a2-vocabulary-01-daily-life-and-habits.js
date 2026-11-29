/* Questions: A2 Vocabulary, theme 1 Daily Life and Habits (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "A2|vocabulary|9|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "A2|vocabulary|1|mc|easy": [
    {"type": "mc", "prompt": "The bride and groom walked into the church for the ___.", "options": ["wedding", "habit", "century", "exam"], "explanation": "A wedding is the day when two people marry. The bride and groom are at the church."},
    {"type": "mc", "prompt": "New Year's Day is a special ___: schools and banks are closed.", "options": ["holiday", "arrangement", "birth", "theater"], "explanation": "A holiday is a special day or a day off. On New Year's Day schools and banks are closed."},
    {"type": "mc", "prompt": "Tom must ___ his teeth after dinner.", "options": ["brush", "organize", "run", "draw"], "targetType": "verb", "explanation": "To brush is to clean something with a brush. Tom cleans his teeth with a brush."},
    {"type": "mc", "prompt": "Anna writes about her day in her ___ every night.", "options": ["diary", "lifestyle", "holiday", "rule"], "explanation": "A diary is a book where you write about your days. Anna writes in it every night."},
    {"type": "mc", "prompt": "The baby is ___, so please do not make any noise.", "options": ["asleep", "angry", "active", "typical"], "explanation": "Asleep means sleeping. The baby is sleeping, so everyone must be quiet."},
    {"type": "mc", "prompt": "We ___ my mom's birthday with a cake and songs.", "options": ["celebrate", "arrange", "continue", "answer"], "explanation": "To celebrate is to do something special on a happy day. A cake and songs are a way to celebrate."},
    {"type": "mc", "prompt": "A baby's ___ is a big day for the whole family.", "options": ["birth", "wait", "festival", "washing"], "explanation": "Birth is the time when a baby comes into the world. It is a big day for the family."},
    {"type": "mc", "prompt": "My cat sleeps sixteen hours every day, and that is ___ for a cat.", "options": ["normal", "tired", "active", "asleep"], "explanation": "Normal means as it should be. Cats sleep many hours, so sixteen hours a day is normal."}
  ],
  "A2|vocabulary|1|mc|medium": [
    {"type": "mc", "prompt": "The ___ newspaper comes out every day, but the weekly magazine comes once a week.", "options": ["daily", "busy", "ordinary", "tired"], "explanation": "Daily means every day. A daily newspaper comes out every day."},
    {"type": "mc", "prompt": "As ___, Dad drank his coffee at seven and then left for work.", "options": ["usual", "new", "regular", "everyday"], "explanation": "As usual means as always. Dad has his coffee at seven every day."},
    {"type": "mc", "prompt": "Mia is one of the baker's ___ customers. She buys bread there every Saturday.", "options": ["regular", "old", "sure", "later"], "explanation": "A regular customer comes often to the same shop. Mia buys bread there every Saturday."},
    {"type": "mc", "prompt": "Tom is not rich or famous. He is a very ___ guy, like most people.", "options": ["ordinary", "recent", "tall", "sure"], "explanation": "Ordinary means not special. Tom is like most people, not rich or famous."},
    {"type": "mc", "prompt": "Biting your nails is a bad ___. Try to stop.", "options": ["habit", "arrangement", "lifestyle", "birth"], "explanation": "A habit is something you do again and again, often without thinking. Biting nails is a bad habit."},
    {"type": "mc", "prompt": "A ___ is a time of one hundred years.", "options": ["century", "schedule", "habit", "day"], "explanation": "A century is one hundred years. The years 1901 to 2000 are the twentieth century."},
    {"type": "mc", "prompt": "In our small ___, all the neighbors help each other.", "options": ["community", "arrangement", "century", "birth"], "explanation": "A community is a group of people who live in the same area. The neighbors in a small community help each other."},
    {"type": "mc", "prompt": "Mom hung the ___ outside to dry: shirts, socks and towels.", "options": ["washing", "show", "wedding", "holiday"], "explanation": "Washing is clothes that you wash. Shirts, socks and towels are the washing."}
  ],
  "A2|vocabulary|1|mc|hard": [
    {"type": "mc", "prompt": "These jeans are not for parties. They are my ___ clothes.", "options": ["everyday", "recent", "later", "busy"], "explanation": "Everyday means used on normal days, not on special days. Jeans are not for parties, so they are everyday clothes."},
    {"type": "mc", "prompt": "Here is a ___ day at school: math at nine, lunch at twelve, art at two.", "options": ["typical", "recent", "daily", "later"], "explanation": "Typical means showing what something is usually like. This day shows what a school day is usually like."},
    {"type": "mc", "prompt": "Jack read the ___ news about yesterday's game.", "options": ["recent", "asleep", "old", "ordinary"], "explanation": "Recent means from a short time ago. The game was yesterday, so the news is recent."},
    {"type": "mc", "prompt": "Grandpa is eighty, but he is very ___: he walks, swims and plays tennis.", "options": ["active", "normal", "new", "regular"], "explanation": "Active means doing many things and full of energy. Grandpa walks, swims and plays tennis."},
    {"type": "mc", "prompt": "Can you ___ a meeting for Monday? Please choose the time and the room.", "options": ["arrange", "continue", "celebrate", "draw"], "explanation": "To arrange is to plan something before it happens. You choose the time and the room for the meeting."},
    {"type": "mc", "prompt": "Please ___ your books on the shelf, from the small ones to the big ones.", "options": ["organize", "celebrate", "continue", "begin"], "explanation": "To organize is to put things in good order. The books go from small to big."},
    {"type": "mc", "prompt": "The bus ___ says that the next bus leaves at 4:10.", "options": ["schedule", "community", "century", "lifestyle"], "explanation": "A schedule is a list of times when things happen. A bus schedule shows when each bus leaves."},
    {"type": "mc", "prompt": "Moving from a big city to a farm changed his whole ___.", "options": ["lifestyle", "century", "habit", "diary"], "explanation": "Lifestyle is the way a person lives. Moving to a farm changes how a person lives every day."}
  ],
  "A2|vocabulary|1|mc|veryhard": [
    {"type": "mc", "prompt": "Today is the ___ of May. Yesterday was the last day of April.", "options": ["first", "sleep", "washing", "wait"], "targetType": "noun", "explanation": "The first is the day number one of a month. After the last day of April comes the first of May."},
    {"type": "mc", "prompt": "Today is the second of June, so tomorrow is the ___.", "options": ["third", "list", "brush", "wash"], "targetType": "noun", "explanation": "The third is the date after the second. Tomorrow is the third of June."},
    {"type": "mc", "prompt": "The movie will ___ two hours, so bring a snack.", "options": ["last", "brush", "celebrate", "drive"], "targetType": "verb", "explanation": "To last is to go on for a time. The movie goes on for two hours."},
    {"type": "mc", "prompt": "We had a good ___ to the race: in the first minute, nobody fell behind.", "options": ["start", "end", "finish", "wait"], "targetType": "noun", "explanation": "A start is the first part of something. The race had a good first part."},
    {"type": "mc", "prompt": "After a long ___ at the bus stop, the bus finally came.", "options": ["wait", "washing", "third", "holiday"], "targetType": "noun", "explanation": "A wait is a time when you stay until something happens. The wait for the bus was long."},
    {"type": "mc", "prompt": "After lunch, I close my eyes for a short ___ and feel fresh again.", "options": ["sleep", "wait", "last", "third"], "targetType": "noun", "explanation": "Sleep is the rest you get when you close your eyes. A short sleep helps you feel fresh."},
    {"type": "mc", "prompt": "Give your hands a quick ___ with soap and water.", "options": ["wash", "brush", "shower", "sleep"], "targetType": "noun", "explanation": "A wash is the act of cleaning something with water. A quick wash cleans your hands."},
    {"type": "mc", "prompt": "I will take the ___ bus at ten, because the nine o'clock bus is too early.", "options": ["later", "busy", "early", "daily"], "targetType": "adjective", "explanation": "Later means after a certain time. The bus at ten comes after the nine o'clock bus."}
  ],
  "A2|vocabulary|1|fill|easy": [
    {"type": "fill", "before": "They invited two hundred guests to their", "after": "in June.", "answer": "wedding", "bank": ["wedding", "first", "schedule"], "explanation": "A wedding is the day when two people marry. Two hundred guests came to the wedding."},
    {"type": "fill", "before": "July 4 is a", "after": ": nobody works, and the whole town has a parade.", "answer": "holiday", "bank": ["holiday", "first", "wedding"], "explanation": "A holiday is a special day when people do not work. On July 4 the town has a parade."},
    {"type": "fill", "before": "Please give me a", "after": "to clean my shoes.", "answer": "brush", "bank": ["brush", "question", "start"], "targetType": "noun", "explanation": "A brush is a tool with many small hairs. You use it to clean shoes."},
    {"type": "fill", "before": "My sister keeps a", "after": "and writes her secrets in it.", "answer": "diary", "bank": ["diary", "birth", "community"], "explanation": "A diary is a book where you write about your days. My sister writes her secrets in it."},
    {"type": "fill", "before": "Do not call him now. He went to bed at nine and is", "after": ".", "answer": "asleep", "bank": ["asleep", "typical", "ordinary"], "explanation": "Asleep means sleeping. He went to bed, so he is sleeping now."},
    {"type": "fill", "before": "Let's", "after": "your birthday with a big dinner.", "answer": "celebrate", "bank": ["celebrate", "add", "brush"], "explanation": "To celebrate is to do something special on a happy day. A big dinner is a way to celebrate."},
    {"type": "fill", "before": "Doctors and nurses help at the", "after": "of many babies.", "answer": "birth", "bank": ["birth", "question", "wash"], "explanation": "Birth is the time when a baby comes into the world. Doctors and nurses help at it."},
    {"type": "fill", "before": "It is", "after": "to feel nervous before a test. Everybody does.", "answer": "normal", "bank": ["normal", "afraid", "regular"], "explanation": "Normal means usual and not strange. Everybody feels nervous before a test, so it is normal."}
  ],
  "A2|vocabulary|1|fill|medium": [
    {"type": "fill", "before": "She takes her", "after": "vitamin, one pill every morning.", "answer": "daily", "bank": ["daily", "active", "tired"], "explanation": "Daily means every day. She takes one pill every morning."},
    {"type": "fill", "before": "He went to bed later than", "after": "last night.", "answer": "usual", "bank": ["usual", "daily", "recent"], "explanation": "Usual means as always. He went to bed later than he always does."},
    {"type": "fill", "before": "Doctors say older people should have", "after": "check-ups, for example every year.", "answer": "regular", "bank": ["regular", "awesome", "typical"], "explanation": "Regular means happening again and again at the same times. Every year is a regular time."},
    {"type": "fill", "before": "I am not famous or rich. I am just a very", "after": "person.", "answer": "ordinary", "bank": ["ordinary", "asleep", "new"], "explanation": "Ordinary means not special. A person who is not famous or rich is ordinary."},
    {"type": "fill", "before": "Doing exercise every morning is a good", "after": ".", "answer": "habit", "bank": ["habit", "community", "first"], "explanation": "A habit is something you do again and again. Exercise every morning is a good habit."},
    {"type": "fill", "before": "The year 1850 was in the nineteenth", "after": ".", "answer": "century", "bank": ["century", "present", "habit"], "explanation": "A century is one hundred years. The year 1850 is in the nineteenth century."},
    {"type": "fill", "before": "The", "after": "garden belongs to all the people in the neighborhood.", "answer": "community", "bank": ["community", "schedule", "lifestyle"], "explanation": "A community is a group of people who live in the same area. The garden belongs to all of them."},
    {"type": "fill", "before": "Please put the", "after": "in the machine: the dirty shirts and socks.", "answer": "washing", "bank": ["washing", "diary", "wedding"], "explanation": "Washing is clothes that you wash. The dirty shirts and socks are the washing."}
  ],
  "A2|vocabulary|1|fill|hard": [
    {"type": "fill", "before": "This photo of me is very", "after": ": I took it only last week.", "answer": "recent", "bank": ["recent", "asleep", "daily", "old"], "explanation": "Recent means from a short time ago. The photo is from last week."},
    {"type": "fill", "before": "Children are very", "after": "and love to run, jump and play.", "answer": "active", "bank": ["active", "normal", "everyday", "usual"], "explanation": "Active means doing many things and full of energy. Children who run and jump are active."},
    {"type": "fill", "before": "Dad will", "after": "the chairs in three rows.", "answer": "arrange", "bank": ["arrange", "agree", "continue", "hope"], "explanation": "To arrange is to put things in a certain order. Dad puts the chairs in three rows."},
    {"type": "fill", "before": "Sam wants to", "after": "a party for his sister. He chooses food, music and games.", "answer": "organize", "bank": ["organize", "last", "ask", "hope"], "explanation": "To organize is to plan and prepare an event. Sam chooses the food, music and games."},
    {"type": "fill", "before": "Check the train", "after": "to see when the next train leaves.", "answer": "schedule", "bank": ["schedule", "wash", "diary", "photo"], "targetType": "noun", "explanation": "A schedule is a list of times when things happen. A train schedule shows when each train leaves."},
    {"type": "fill", "before": "Many people choose a simple", "after": "with fewer things and more free time.", "answer": "lifestyle", "bank": ["lifestyle", "arrangement", "first", "list"], "explanation": "Lifestyle is the way a person lives. A simple lifestyle has fewer things and more free time."},
    {"type": "fill", "before": "Please make a special", "after": "with the teacher before you miss a class.", "answer": "arrangement", "bank": ["arrangement", "community", "diary", "hobby"], "explanation": "An arrangement is a plan that you make with someone. You make it before you miss a class."},
    {"type": "fill", "before": "We use \"hi\" and \"thanks\" in", "after": "English, not only in books.", "answer": "everyday", "bank": ["everyday", "later", "active", "busy"], "explanation": "Everyday means used in normal daily life. People say hi and thanks every day."}
  ],
  "A2|vocabulary|1|fill|veryhard": [
    {"type": "fill", "before": "We celebrate New Year's Day on the", "after": "of January.", "answer": "first", "bank": ["first", "schedule", "end", "sleep"], "targetType": "noun", "explanation": "The first is the day number one of a month. New Year's Day is on the first of January."},
    {"type": "fill", "before": "Dad's birthday is on the", "after": "of March, one day after the second.", "answer": "third", "bank": ["third", "last", "bath", "start"], "targetType": "noun", "explanation": "The third is the date after the second. Dad's birthday is on the third of March."},
    {"type": "fill", "before": "The class will", "after": "one hour, from nine to ten.", "answer": "last", "bank": ["last", "celebrate", "finish", "believe"], "targetType": "verb", "explanation": "To last is to go on for a time. The class goes on for one hour."},
    {"type": "fill", "before": "The game had a slow", "after": ", but it got exciting.", "answer": "start", "bank": ["start", "paint", "wash", "third"], "targetType": "noun", "explanation": "A start is the first part of something. The first part of the game was slow."},
    {"type": "fill", "before": "The doctor's office has a long", "after": ": two hours.", "answer": "wait", "bank": ["wait", "sleep", "washing", "air"], "targetType": "noun", "explanation": "A wait is a time when you stay until something happens. The wait at the office was two hours."},
    {"type": "fill", "before": "After a long trip, I need a good", "after": ".", "answer": "sleep", "bank": ["sleep", "last", "beginning", "start"], "targetType": "noun", "explanation": "Sleep is the rest you get when you close your eyes. After a long trip, you need good sleep."},
    {"type": "fill", "before": "Please give the car a quick", "after": ".", "answer": "wash", "bank": ["wash", "start", "third", "design"], "targetType": "noun", "explanation": "A wash is the act of cleaning something with water. The car needs a quick wash."},
    {"type": "fill", "before": "I could not come to the early class, so I took the", "after": "one at six.", "answer": "later", "bank": ["later", "early", "tired", "everyday"], "targetType": "adjective", "explanation": "Later means after a certain time. The class at six comes after the early class."}
  ],
  "A2|vocabulary|1|tf|easy": [
    {"type": "tf", "prompt": "At a wedding, two people marry and many guests come.", "answer": true, "target": "wedding", "explanation": "True. A wedding is the day when two people marry, and guests come to the party."},
    {"type": "tf", "prompt": "On a holiday like New Year's Day, most people go to work as always.", "answer": false, "target": "holiday", "explanation": "False. A holiday is a special day when people do not work, so most people have a day off."},
    {"type": "tf", "prompt": "You can use a brush to clean your shoes.", "answer": true, "target": "brush", "targetType": "noun", "explanation": "True. A brush is a tool with many small hairs, and you can clean shoes with it."},
    {"type": "tf", "prompt": "A diary is a machine that washes your clothes.", "answer": false, "target": "diary", "explanation": "False. A diary is a book where you write about your days. A machine washes clothes."},
    {"type": "tf", "prompt": "Anna is asleep, so she cannot answer the phone.", "answer": true, "target": "asleep", "explanation": "True. Asleep means sleeping. A person who is sleeping cannot answer the phone."},
    {"type": "tf", "prompt": "People celebrate a birthday by sitting alone and sleeping all day.", "answer": false, "target": "celebrate", "explanation": "False. To celebrate is to do something special on a happy day, for example with a cake and friends."},
    {"type": "tf", "prompt": "A baby's birth is the day the baby comes into the world.", "answer": true, "target": "birth", "explanation": "True. Birth is the time when a baby comes into the world."},
    {"type": "tf", "prompt": "Snow in the middle of summer is normal in a hot, sunny city.", "answer": false, "target": "normal", "explanation": "False. Normal means usual and not strange. Snow in summer is strange in a hot, sunny city."}
  ],
  "A2|vocabulary|1|tf|medium": [
    {"type": "tf", "prompt": "A daily newspaper comes out every day.", "answer": true, "target": "daily", "explanation": "True. Daily means happening every day."},
    {"type": "tf", "prompt": "Usual means very rare and strange.", "answer": false, "target": "usual", "explanation": "False. Usual means what normally happens. It is not something rare and strange."},
    {"type": "tf", "prompt": "A regular customer comes to the same shop again and again.", "answer": true, "target": "regular", "explanation": "True. Regular means happening again and again, so a regular customer comes often."},
    {"type": "tf", "prompt": "A rich film star with a big house is a very ordinary person.", "answer": false, "target": "ordinary", "explanation": "False. Ordinary means not special. A rich star with a big house is special."},
    {"type": "tf", "prompt": "Brushing your teeth every night is a good habit.", "answer": true, "target": "habit", "explanation": "True. A habit is something you do again and again. Brushing your teeth every night is a good one."},
    {"type": "tf", "prompt": "A century is a time of ten years.", "answer": false, "target": "century", "explanation": "False. A century is a time of one hundred years. Ten years is a decade."},
    {"type": "tf", "prompt": "People who live in the same area and help each other are a community.", "answer": true, "target": "community", "explanation": "True. A community is a group of people who live in the same area."},
    {"type": "tf", "prompt": "You put washing in the oven to cook it.", "answer": false, "target": "washing", "explanation": "False. Washing is clothes that you wash. You cook food in the oven, not clothes."}
  ],
  "A2|vocabulary|1|tf|hard": [
    {"type": "tf", "prompt": "You arrange a meeting when you choose the time and the place.", "answer": true, "target": "arrange", "explanation": "True. To arrange is to plan something before it happens. You choose the time and place of the meeting."},
    {"type": "tf", "prompt": "To organize your room is to put everything on the floor in a mess.", "answer": false, "target": "organize", "explanation": "False. To organize is to put things in good order. A mess on the floor is the opposite."},
    {"type": "tf", "prompt": "A school schedule shows which lessons you have at which times.", "answer": true, "target": "schedule", "targetType": "noun", "explanation": "True. A schedule is a list of times when things happen, such as lessons."},
    {"type": "tf", "prompt": "Your lifestyle is the color of your eyes and hair.", "answer": false, "target": "lifestyle", "explanation": "False. Lifestyle is the way a person lives, not how a person looks."},
    {"type": "tf", "prompt": "You make an arrangement with a friend when you plan to meet at six.", "answer": true, "target": "arrangement", "explanation": "True. An arrangement is a plan that you make with someone before something happens."},
    {"type": "tf", "prompt": "Everyday clothes are only for weddings and other special days.", "answer": false, "target": "everyday", "explanation": "False. Everyday means used on normal days. Clothes for weddings are for special days."},
    {"type": "tf", "prompt": "A typical breakfast in the U.S. has eggs, toast and juice.", "answer": true, "target": "typical", "explanation": "True. Typical means showing what something is usually like. Many American breakfasts have eggs, toast and juice."},
    {"type": "tf", "prompt": "A recent movie is a movie from fifty years ago.", "answer": false, "target": "recent", "explanation": "False. Recent means from a short time ago. Fifty years is not a short time."}
  ],
  "A2|vocabulary|1|tf|veryhard": [
    {"type": "tf", "prompt": "New Year's Day is on the first of January.", "answer": true, "target": "first", "targetType": "noun", "explanation": "True. The first is the day number one of a month. New Year's Day is on January 1."},
    {"type": "tf", "prompt": "The third of May comes before the second of May.", "answer": false, "target": "third", "targetType": "noun", "explanation": "False. The third comes after the second, so the third of May comes after the second of May."},
    {"type": "tf", "prompt": "A two-hour movie lasts longer than a one-hour class.", "answer": true, "target": "last", "targetType": "verb", "explanation": "True. To last is to go on for a time. Two hours is longer than one hour."},
    {"type": "tf", "prompt": "The start of a race is the last part, after everybody finishes.", "answer": false, "target": "start", "targetType": "noun", "explanation": "False. The start is the first part of something. After everybody finishes, the race is over."},
    {"type": "tf", "prompt": "A long wait at a bus stop can make people tired.", "answer": true, "target": "wait", "targetType": "noun", "explanation": "True. A wait is a time when you stay until something happens. A long wait can make people tired."},
    {"type": "tf", "prompt": "A good sleep means that you stay awake all night.", "answer": false, "target": "sleep", "targetType": "noun", "explanation": "False. Sleep is the rest you get when you close your eyes. A good sleep is the opposite of staying awake."},
    {"type": "tf", "prompt": "A quick wash can clean your hands.", "answer": true, "target": "wash", "targetType": "noun", "explanation": "True. A wash is the act of cleaning something with water. A quick wash can clean your hands."},
    {"type": "tf", "prompt": "A later bus leaves before an earlier bus.", "answer": false, "target": "later", "targetType": "adjective", "explanation": "False. Later means coming after a certain time. A later bus leaves after the earlier one."}
  ],
  "A2|vocabulary|1|match|easy": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "wedding", "right": "the day when the bride and groom marry in a church"},
      {"left": "brush", "right": "a tool you use to clean your shoes", "type": "noun"},
      {"left": "asleep", "right": "the baby's eyes are closed and he does not hear you"},
      {"left": "birth", "right": "the day a baby comes into the world"}
    ], "explanation": "A wedding is the day two people marry. A brush cleans shoes. Asleep means sleeping, and birth is when a baby comes into the world." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "holiday", "right": "New Year's Day, when schools and banks are closed"},
      {"left": "diary", "right": "a book where you write about your day every night"},
      {"left": "celebrate", "right": "to have a cake and songs on your birthday"},
      {"left": "normal", "right": "a cat that sleeps sixteen hours a day, as cats should"}
    ], "explanation": "On a holiday schools are closed. A diary is a book for your days. To celebrate is to do something special, and normal means as it should be." }
  ],
  "A2|vocabulary|1|match|medium": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "daily", "right": "a newspaper that comes out every day"},
      {"left": "regular", "right": "a customer who comes to the same shop every Saturday"},
      {"left": "habit", "right": "biting your nails again and again without thinking"},
      {"left": "community", "right": "the neighbors who live in the same area and help each other"}
    ], "explanation": "A daily paper comes every day. A regular customer comes again and again. A habit is something you do without thinking, and a community is a group of neighbors." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "usual", "right": "your seat on the bus, the same one every day"},
      {"left": "ordinary", "right": "not rich and not famous, like most people"},
      {"left": "century", "right": "the time from 1901 to 2000"},
      {"left": "washing", "right": "dirty shirts and socks that go into the machine"}
    ], "explanation": "Your usual seat is the one you always take. An ordinary person is not special. A century is one hundred years, and washing is clothes that you wash." }
  ],
  "A2|vocabulary|1|match|hard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "schedule", "right": "a list that shows when each bus leaves", "type": "noun"},
      {"left": "arrangement", "right": "a plan with a friend to meet at six"},
      {"left": "typical", "right": "a day that shows what a school day is usually like"},
      {"left": "active", "right": "a grandfather who walks, swims and plays tennis"}
    ], "explanation": "A schedule lists times. An arrangement is a plan with someone. Typical shows what something is usually like, and active means full of energy." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "lifestyle", "right": "living on a farm, not in a big city"},
      {"left": "everyday", "right": "jeans that you wear on normal days, not at parties"},
      {"left": "recent", "right": "news about a game that was yesterday"},
      {"left": "arrange", "right": "to choose the time and room for a meeting"}
    ], "explanation": "Lifestyle is the way you live. Everyday clothes are for normal days. Recent means from a short time ago, and to arrange is to plan something before it happens." }
  ],
  "A2|vocabulary|1|match|veryhard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "first", "right": "the day number one of a month, like January 1", "type": "noun"},
      {"left": "last", "right": "to go on for two hours, like a movie", "type": "verb"},
      {"left": "wait", "right": "a long time at a bus stop until the bus comes", "type": "noun"},
      {"left": "wash", "right": "something quick you do with water to make your hands clean", "type": "noun"}
    ], "explanation": "The first is day number one. A movie lasts for a time. A wait is time spent until something happens, and a wash is cleaning with water." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "third", "right": "the date after the second of June", "type": "noun"},
      {"left": "start", "right": "the first part of a race", "type": "noun"},
      {"left": "sleep", "right": "a short rest after lunch with your eyes closed", "type": "noun"},
      {"left": "later", "right": "a bus at ten, after the bus at nine", "type": "adjective"}
    ], "explanation": "The third comes after the second. The start is the first part. Sleep is rest with your eyes closed, and later means after a certain time." }
  ]
});
