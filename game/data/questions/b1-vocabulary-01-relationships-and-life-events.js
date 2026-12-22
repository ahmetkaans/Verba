/* Questions: B1 Vocabulary, theme 1 Relationships and Life Events (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|1|mc|easy": [
    {"type": "mc", "prompt": "They became husband and wife in 1995, and their ___ has been very happy ever since.", "options": ["marriage", "ceremony", "childhood", "belief"], "explanation": "A marriage is the life of a husband and wife together."},
    {"type": "mc", "prompt": "At the wedding, everyone stood up when the ___ walked in wearing her white dress.", "options": ["bride", "candidate", "enemy", "prisoner"], "explanation": "The woman who is getting married is the bride."},
    {"type": "mc", "prompt": "Dad gave my little sister a ___ on her head before bed.", "options": ["kiss", "favor", "custom", "duty"], "explanation": "A kiss is a touch with the lips.", "targetType": "noun"},
    {"type": "mc", "prompt": "Our ___ started at school when we were six, and we're still best friends today.", "options": ["friendship", "appointment", "campaign", "celebration"], "explanation": "Friendship is what friends share."},
    {"type": "mc", "prompt": "My grandmother spent her ___ on a farm, playing with the animals all day.", "options": ["childhood", "generation", "profession", "employment"], "explanation": "Childhood is the time when you are a child."},
    {"type": "mc", "prompt": "I did not know the man at all, but this ___ asked me the way to the station.", "options": ["stranger", "relative", "client", "supporter"], "explanation": "A stranger is a person you don't know."},
    {"type": "mc", "prompt": "The whole street joined the ___ when our team won the final game.", "options": ["celebration", "appointment", "agreement", "election"], "explanation": "A celebration is a happy event for something good."},
    {"type": "mc", "prompt": "He cooked a ___ dinner with flowers and soft music for his wife.", "options": ["romantic", "retired", "qualified", "shy"], "explanation": "Something romantic makes people think of love."}
  ],
  "B1|vocabulary|1|mc|medium": [
    {"type": "mc", "prompt": "After his friends moved away, the old man felt very ___ in the big house.", "options": ["lonely", "engaged", "qualified", "royal"], "explanation": "A lonely person is sad because they are alone."},
    {"type": "mc", "prompt": "I have lost ___ with my old school friends since we moved to another city.", "options": ["contact", "respect", "agreement", "impression"], "explanation": "To lose contact means that you stop talking or writing.", "targetType": "noun"},
    {"type": "mc", "prompt": "Could you do me a ___ and look after my cat this weekend?", "options": ["favor", "duty", "custom", "union"], "explanation": "\"Do me a favor\" is a way to ask for help."},
    {"type": "mc", "prompt": "The new students got their prizes at a special ___ at the end of the school year.", "options": ["ceremony", "campaign", "belief", "vote"], "explanation": "A ceremony is a serious public event."},
    {"type": "mc", "prompt": "We were welcomed at the door by our ___, who offered us something to drink.", "options": ["host", "prisoner", "generation", "belief"], "explanation": "The host is the person who invites the guests."},
    {"type": "mc", "prompt": "Ali asked Maria to marry him and she said yes, so now they are ___.", "options": ["engaged", "retired", "unemployed", "injured"], "explanation": "Engaged people have promised to marry each other."},
    {"type": "mc", "prompt": "She is a ___ of mine: her father and my mother are brother and sister.", "options": ["relative", "servant", "supporter", "competitor"], "explanation": "A relative is a member of your family.", "targetType": "noun"},
    {"type": "mc", "prompt": "My grandfather plans to ___ next year because he is tired of working every day.", "options": ["retire", "qualify", "graduate", "vote"], "explanation": "To retire is to stop working."}
  ],
  "B1|vocabulary|1|mc|hard": [
    {"type": "mc", "prompt": "People who spend too much time in the strong sun may ___ faster than others.", "options": ["age", "qualify", "graduate", "educate"], "explanation": "To age is to become older."},
    {"type": "mc", "prompt": "Please don't ___ me like a child. I'm old enough to decide for myself.", "options": ["treat", "hire", "promote", "qualify"], "explanation": "The way you treat someone is how you behave toward them."},
    {"type": "mc", "prompt": "The students stood up to show their ___ when the old teacher came in.", "options": ["respect", "influence", "achievement", "belief"], "explanation": "Standing up can show respect.", "targetType": "noun"},
    {"type": "mc", "prompt": "Although she has moved to another country, we have stayed in ___ by email.", "options": ["touch", "friendship", "respect", "favor"], "explanation": "To stay in touch is to keep writing or talking."},
    {"type": "mc", "prompt": "My parents' ___ grew up without the internet or cell phones.", "options": ["generation", "nation", "youth", "marriage"], "explanation": "People of about the same age are a generation."},
    {"type": "mc", "prompt": "Mom wears her best dress only for a very special ___, such as a wedding.", "options": ["occasion", "appointment", "achievement", "nation"], "explanation": "An occasion is a special time or event."},
    {"type": "mc", "prompt": "My uncle is ___ now, so he has plenty of time for his garden.", "options": ["retired", "engaged", "royal", "official"], "explanation": "A retired person no longer works."},
    {"type": "mc", "prompt": "I hope to ___ from college in June and start my first job.", "options": ["graduate", "retire", "hire", "arrest"], "explanation": "You graduate from a college or a school when you finish your studies.", "targetType": "verb"}
  ],
  "B1|vocabulary|1|mc|veryhard": [
    {"type": "mc", "prompt": "The old lady's lawyer helped her write a ___ that leaves the house to her sister.", "options": ["will", "quotation", "reference", "custom"], "explanation": "A will says who gets your things after you die."},
    {"type": "mc", "prompt": "In his ___, at about eighteen, my grandfather was a fast runner.", "options": ["youth", "friendship", "marriage", "contact"], "explanation": "Your youth is the time when you are young."},
    {"type": "mc", "prompt": "The mother bird flew around all day to find food for her ___.", "options": ["young", "youth", "host", "client"], "explanation": "The young of an animal are its babies.", "target": "young"},
    {"type": "mc", "prompt": "We asked a ___ for directions, because he lived in the village and knew every street.", "options": ["local", "stranger", "prisoner", "generation"], "explanation": "A local is a person who lives in that place."},
    {"type": "mc", "prompt": "Our dog digs a hole to ___ his bone, so no other dog can find it.", "options": ["bury", "examine", "decorate", "exchange"], "explanation": "To bury something is to put it under the ground."},
    {"type": "mc", "prompt": "In my country, it is a ___ to take off your shoes before you enter a home.", "options": ["custom", "campaign", "complaint", "protest"], "explanation": "A custom is something people have done for a long time."},
    {"type": "mc", "prompt": "___ between the two neighbors improved after they started talking to each other.", "options": ["Relations", "Customs", "Celebrations", "Wills"], "explanation": "Relations are the way that two people or groups behave toward each other.", "target": "relation"},
    {"type": "mc", "prompt": "I really ___ my aunt for the way she looks after sick animals.", "options": ["admire", "convince", "admit", "hire"], "explanation": "You admire a person when you think what they do is very good."}
  ],
  "B1|vocabulary|1|fill|easy": [
    {"type": "fill", "before": "You should ", "after": " to your sister for breaking her favorite toy.", "answer": "apologize", "bank": ["apologize", "qualify", "educate"], "explanation": "To apologize to someone is to say sorry to them."},
    {"type": "fill", "before": "Their ", "after": " has been very happy ever since the wedding day.", "answer": "marriage", "bank": ["marriage", "childhood", "influence"], "explanation": "A marriage is life as husband and wife."},
    {"type": "fill", "before": "The ", "after": " and her new husband cut the big white cake together.", "answer": "bride", "bank": ["bride", "ceremony", "employment"], "explanation": "The bride is the woman who is getting married."},
    {"type": "fill", "before": "My grandfather gave his wife a goodbye ", "after": " at the door, and she smiled.", "answer": "kiss", "bank": ["kiss", "influence", "union"], "explanation": "A kiss is a touch with the lips.", "targetType": "noun"},
    {"type": "fill", "before": "A true ", "after": " can last for your whole life, even when friends live far apart.", "answer": "friendship", "bank": ["friendship", "employment", "childhood"], "explanation": "Friendship is the feeling between friends."},
    {"type": "fill", "before": "This old photo reminds me of my ", "after": ", when I was only five.", "answer": "childhood", "bank": ["childhood", "profession", "generation"], "explanation": "Childhood is the time when you were a child."},
    {"type": "fill", "before": "Children should never get into a car with a ", "after": ".", "answer": "stranger", "bank": ["stranger", "supporter", "candidate"], "explanation": "A stranger is someone you do not know."},
    {"type": "fill", "before": "We are having a big ", "after": " for my parents' wedding day on Saturday.", "answer": "celebration", "bank": ["celebration", "complaint", "election"], "explanation": "A celebration is a party for something special."}
  ],
  "B1|vocabulary|1|fill|medium": [
    {"type": "fill", "before": "The little boy felt ", "after": " at his new school because he had no friends yet.", "answer": "lonely", "bank": ["lonely", "engaged", "official"], "explanation": "Lonely means sad because you are alone."},
    {"type": "fill", "before": "I have had no ", "after": " with him since he moved: no calls and no messages.", "answer": "contact", "bank": ["contact", "impression", "union"], "explanation": "If you have no contact, you do not call or write.", "targetType": "noun"},
    {"type": "fill", "before": "Can I ask you a ", "after": "? I need a ride to the airport.", "answer": "favor", "bank": ["favor", "custom", "nation"], "explanation": "A favor is a kind thing you do for someone."},
    {"type": "fill", "before": "The opening ", "after": " of the new bridge began with music and speeches.", "answer": "ceremony", "bank": ["ceremony", "agreement", "protest"], "explanation": "A ceremony is a serious public event."},
    {"type": "fill", "before": "The person who invites guests to a party and looks after them is the ", "after": ".", "answer": "host", "bank": ["host", "enemy", "competitor"], "explanation": "A host invites guests and looks after them."},
    {"type": "fill", "before": "Tom and Anna got ", "after": " last week, and Anna showed us her new ring.", "answer": "engaged", "bank": ["engaged", "retired", "qualified"], "explanation": "Engaged people plan to get married."},
    {"type": "fill", "before": "My father and this man, who have the same grandfather, are cousins, so he is our ", "after": ".", "answer": "relative", "bank": ["relative", "client", "champion"], "explanation": "A relative is someone in your family.", "targetType": "noun"},
    {"type": "fill", "before": "Many people want to ", "after": " at sixty and travel around the world.", "answer": "retire", "bank": ["retire", "persuade", "hire"], "explanation": "To retire is to stop working."}
  ],
  "B1|vocabulary|1|fill|hard": [
    {"type": "fill", "before": "Fruit and good sleep may help us to ", "after": " more slowly.", "answer": "age", "bank": ["age", "graduate", "promote", "persuade"], "explanation": "To age is to become older."},
    {"type": "fill", "before": "Please ", "after": " our books with care. They are very old.", "answer": "treat", "bank": ["treat", "warn", "arrest", "persuade"], "explanation": "To treat something with care is to be careful with it."},
    {"type": "fill", "before": "I have great ", "after": " for nurses because their job is so hard.", "answer": "respect", "bank": ["respect", "influence", "impression", "duty"], "explanation": "To have respect for someone is to think well of them.", "targetType": "noun"},
    {"type": "fill", "before": "Please keep in ", "after": " with us when you go to college.", "answer": "touch", "bank": ["touch", "friendship", "favor", "respect"], "explanation": "\"Keep in touch\" means keep writing or calling."},
    {"type": "fill", "before": "The younger ", "after": " uses the internet much more than older people do.", "answer": "generation", "bank": ["generation", "identity", "marriage", "employment"], "explanation": "A generation is a group of people of about the same age."},
    {"type": "fill", "before": "His birthday party was a happy ", "after": " that we will never forget.", "answer": "occasion", "bank": ["occasion", "agreement", "achievement", "impression"], "explanation": "An occasion is a special event."},
    {"type": "fill", "before": "My grandfather has stopped working. Now that he is ", "after": ", he never has to get up early.", "answer": "retired", "bank": ["retired", "engaged", "royal", "official"], "explanation": "A retired person no longer has to go to work."},
    {"type": "fill", "before": "Students who ", "after": " this year will have a big ceremony in June.", "answer": "graduate", "bank": ["graduate", "retire", "arrest", "convince"], "explanation": "To graduate is to finish your studies.", "targetType": "verb"}
  ],
  "B1|vocabulary|1|fill|veryhard": [
    {"type": "fill", "before": "The old man wrote a ", "after": " to give his money to a children's hospital.", "answer": "will", "bank": ["will", "complaint", "protest", "campaign"], "explanation": "A will says who gets your money after you die."},
    {"type": "fill", "before": "She spent her ", "after": " in a small town and moved to the city at thirty.", "answer": "youth", "bank": ["youth", "identity", "application", "election"], "explanation": "Youth is the time when you are young."},
    {"type": "fill", "before": "We saw a lion that was watching over her ", "after": " while they played in the grass.", "answer": "young", "bank": ["young", "youth", "host", "champion"], "explanation": "Her young are her babies.", "target": "young"},
    {"type": "fill", "before": "Ask a ", "after": " where to eat, because they know the town best.", "answer": "local", "bank": ["local", "stranger", "candidate", "prisoner"], "explanation": "A local lives in that place."},
    {"type": "fill", "before": "Let's dig a hole and ", "after": " a box of old toys under the tree and open it in ten years.", "answer": "bury", "bank": ["bury", "decorate", "examine", "exchange"], "explanation": "To bury a box is to put it under the ground."},
    {"type": "fill", "before": "Giving small presents to guests is an old ", "after": " in this part of the country.", "answer": "custom", "bank": ["custom", "application", "election", "appointment"], "explanation": "A custom is something people have always done."},
    {"type": "fill", "before": "The ", "after": " between the two countries have been friendly for many years.", "answer": "relations", "bank": ["relations", "customs", "celebrations", "wills"], "explanation": "Relations are the way that two people or groups behave toward each other.", "target": "relation"},
    {"type": "fill", "before": "We all ", "after": " the way she stayed calm and helped everyone.", "answer": "admire", "bank": ["admire", "warn", "educate", "persuade"], "explanation": "To admire something is to think it is very good."}
  ],
  "B1|vocabulary|1|tf|easy": [
    {"type": "tf", "prompt": "A romantic movie is usually a story about love.", "answer": true, "target": "romantic", "explanation": "Romantic stories are about love."},
    {"type": "tf", "prompt": "People usually apologize when they are very proud of what they did.", "answer": false, "target": "apologize", "explanation": "People apologize when they are sorry."},
    {"type": "tf", "prompt": "A marriage usually begins on the day of a wedding.", "answer": true, "target": "marriage", "explanation": "After the wedding, two people are married."},
    {"type": "tf", "prompt": "At a wedding, the bride is the man who is getting married.", "answer": false, "target": "bride", "explanation": "The bride is the woman who is getting married."},
    {"type": "tf", "prompt": "You can show love by giving someone a kiss.", "answer": true, "target": "kiss", "explanation": "People kiss to show love.", "targetType": "noun"},
    {"type": "tf", "prompt": "A friendship is a long fight between two people who hate each other.", "answer": false, "target": "friendship", "explanation": "Friendship is a close, good feeling."},
    {"type": "tf", "prompt": "Your childhood comes after you finish your working life.", "answer": false, "target": "childhood", "explanation": "Childhood is at the start of your life."},
    {"type": "tf", "prompt": "When you meet a person for the first time, that person is a stranger.", "answer": true, "target": "stranger", "explanation": "You do not know a stranger."}
  ],
  "B1|vocabulary|1|tf|medium": [
    {"type": "tf", "prompt": "Lonely people often wish they had someone to talk to.", "answer": true, "target": "lonely", "explanation": "Lonely people want company."},
    {"type": "tf", "prompt": "If you are in contact with a friend, you stop hearing from each other.", "answer": false, "target": "contact", "explanation": "Contact means talking or writing to each other.", "targetType": "noun"},
    {"type": "tf", "prompt": "When you do someone a favor, you help them in a kind way.", "answer": true, "target": "favor", "explanation": "A favor is kind help."},
    {"type": "tf", "prompt": "A ceremony is a quick, silent breakfast that you eat alone at home.", "answer": false, "target": "ceremony", "explanation": "A ceremony is a serious public event."},
    {"type": "tf", "prompt": "At a party, the host is the person who invites the guests.", "answer": true, "target": "host", "explanation": "The host gives the party."},
    {"type": "tf", "prompt": "An engaged couple has already been married for many years.", "answer": false, "target": "engaged", "explanation": "Engaged people are not married yet."},
    {"type": "tf", "prompt": "Your uncle and your cousin are both your relatives.", "answer": true, "target": "relative", "explanation": "Relatives are members of your family.", "targetType": "noun"},
    {"type": "tf", "prompt": "When people retire, they start their very first job.", "answer": false, "target": "retire", "explanation": "People retire at the end of their working life."}
  ],
  "B1|vocabulary|1|tf|hard": [
    {"type": "tf", "prompt": "Everyone will age, even people who stay healthy and active.", "answer": true, "target": "age", "explanation": "Everybody becomes older."},
    {"type": "tf", "prompt": "If you treat people badly, they will usually feel very happy.", "answer": false, "target": "treat", "explanation": "Bad treatment makes people unhappy."},
    {"type": "tf", "prompt": "Listening carefully when others speak is one way to show respect.", "answer": true, "target": "respect", "explanation": "Careful listening shows that you think well of them.", "targetType": "noun"},
    {"type": "tf", "prompt": "If you lose touch with a friend, you talk to that friend every day.", "answer": false, "target": "touch", "explanation": "To lose touch is to stop talking or writing."},
    {"type": "tf", "prompt": "Your grandparents and you belong to the same generation.", "answer": false, "target": "generation", "explanation": "Grandparents are two generations older than you."},
    {"type": "tf", "prompt": "For most families, a wedding is a very special occasion.", "answer": true, "target": "occasion", "explanation": "A wedding is a special event."},
    {"type": "tf", "prompt": "Someone who is retired has stopped working at their job.", "answer": true, "target": "retired", "explanation": "Retired people no longer work."},
    {"type": "tf", "prompt": "Students graduate on the first day of their studies.", "answer": false, "target": "graduate", "explanation": "People graduate at the end of their studies.", "targetType": "verb"}
  ],
  "B1|vocabulary|1|tf|veryhard": [
    {"type": "tf", "prompt": "People write a will to say who should get their things after they die.", "answer": true, "target": "will", "explanation": "That is the purpose of a will."},
    {"type": "tf", "prompt": "Youth is the time of life that comes after old age.", "answer": false, "target": "youth", "explanation": "Youth comes before old age."},
    {"type": "tf", "prompt": "The young of an animal are its babies.", "answer": true, "target": "young", "explanation": "Young means the babies of animals."},
    {"type": "tf", "prompt": "A local is a tourist who has just arrived for the very first time.", "answer": false, "target": "local", "explanation": "A local lives in the place."},
    {"type": "tf", "prompt": "If you bury something, you hang it high on a wall.", "answer": false, "target": "bury", "explanation": "To bury is to put under the ground."},
    {"type": "tf", "prompt": "Parents often pass an old custom down to their children.", "answer": true, "target": "custom", "explanation": "Customs are old habits of a group."},
    {"type": "tf", "prompt": "Good relations between neighbors mean that they fight all the time.", "answer": false, "target": "relation", "explanation": "Good relations mean that people get along."},
    {"type": "tf", "prompt": "When you admire a painting, you think that it is very good.", "answer": true, "target": "admire", "explanation": "To admire is to think well of something."}
  ],
  "B1|vocabulary|1|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "celebration", "right": "a party for good news or a special day"}, {"left": "romantic", "right": "full of love, like a dinner with candles"}, {"left": "apologize", "right": "to say sorry"}, {"left": "marriage", "right": "life together as husband and wife"}], "explanation": "Their romantic story ended in a big celebration. He only had to apologize for one thing: a very long speech about their marriage."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "bride", "right": "a woman on her wedding day"}, {"left": "kiss", "right": "a touch with the lips to show love", "type": "noun"}, {"left": "friendship", "right": "a close, warm feeling between two people who like each other"}, {"left": "childhood", "right": "the early years of your life"}], "explanation": "The bride gave her oldest friend a kiss. Their friendship began in childhood."}
  ],
  "B1|vocabulary|1|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "lonely", "right": "unhappy without company"}, {"left": "contact", "right": "calls, messages or letters between people", "type": "noun"}, {"left": "favor", "right": "a kind thing you do for someone"}, {"left": "ceremony", "right": "a serious event with special actions"}], "explanation": "My neighbor was lonely until she did me a favor. Now we are in contact every day, and I invited her to my school ceremony."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "host", "right": "the person who gives a party"}, {"left": "engaged", "right": "planning to get married"}, {"left": "relative", "right": "a person in your family", "type": "noun"}, {"left": "retire", "right": "to stop working at an older age"}], "explanation": "The host introduced everyone. One relative just got engaged, and another said that he would retire in May."}
  ],
  "B1|vocabulary|1|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "age", "right": "to get older"}, {"left": "treat", "right": "to act toward someone in a certain way"}, {"left": "respect", "right": "a high and polite opinion of someone", "type": "noun"}, {"left": "touch", "right": "messages or calls from time to time"}], "explanation": "People age, but the way you treat others stays important. Keep in touch with older people and show them respect."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "generation", "right": "people born at about the same time"}, {"left": "occasion", "right": "a special event"}, {"left": "retired", "right": "not working anymore after many years"}, {"left": "graduate", "right": "to complete your college studies", "type": "verb"}], "explanation": "For every generation, there is some special occasion to remember: the day you graduate, or the party for a retired teacher."}
  ],
  "B1|vocabulary|1|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "will", "right": "a lawyer reads it to the family after a death"}, {"left": "youth", "right": "the early part of a person's life"}, {"left": "young", "right": "what a mother bird feeds and keeps safe"}, {"left": "local", "right": "someone who lives in that place"}], "explanation": "In her youth, my aunt often watched birds and their young with a local. Years later, the will of that local left her an old camera."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "bury", "right": "to hide a box of gold under the earth in a garden"}, {"left": "custom", "right": "an old habit of a group of people"}, {"left": "relation", "right": "how two sides get along with each other"}, {"left": "admire", "right": "to have a very high opinion of someone"}], "explanation": "We admire the good relations between the two villages. They share one custom: to bury a box of letters for the future."}
  ]
});
