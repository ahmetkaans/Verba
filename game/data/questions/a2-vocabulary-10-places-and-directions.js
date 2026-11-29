/* Questions: A2 Vocabulary, theme 10 Places and Directions (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "A2|vocabulary|9|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "A2|vocabulary|10|mc|easy": [
    {"type": "mc", "prompt": "Turn left at the ___ where Green Street meets Park Street.", "options": ["corner", "thief", "army", "village"], "explanation": "The place where two streets meet is a corner."},
    {"type": "mc", "prompt": "From the ___ of the mountain, you can see the whole city.", "options": ["top", "king", "noise", "criminal"], "targetType": "noun", "explanation": "The top is the highest part, so you can see far from there."},
    {"type": "mc", "prompt": "Why is there a big table in the ___ of the room?", "options": ["middle", "queen", "hall", "law"], "targetType": "noun", "explanation": "In the middle means not near the walls, with space all around."},
    {"type": "mc", "prompt": "We walk over the ___ to get to the other side of the river.", "options": ["bridge", "church", "president", "crime"], "explanation": "A bridge goes over a river, so people can walk across it."},
    {"type": "mc", "prompt": "Your keys are at the ___ of your bag, under all your books.", "options": ["bottom", "king", "noise", "army"], "targetType": "noun", "explanation": "Things under all the other things are at the lowest part, the bottom."},
    {"type": "mc", "prompt": "The ___ and his wife, the queen, live in a beautiful palace.", "options": ["king", "bridge", "corner", "village"], "explanation": "A king's wife is a queen, and they often live in a palace."},
    {"type": "mc", "prompt": "In the story, the king marries a young woman, and she becomes the ___.", "options": ["queen", "soldier", "hole", "village"], "explanation": "The woman who marries a king becomes a queen."},
    {"type": "mc", "prompt": "The store is ___ on Sundays, so we can't buy bread there.", "options": ["closed", "national", "further", "united"], "explanation": "A closed store is not open, so nobody can shop in it."}
  ],
  "A2|vocabulary|10|mc|medium": [
    {"type": "mc", "prompt": "The school concert is in the big ___ next to the library.", "options": ["hall", "gate", "hole", "gun"], "explanation": "A hall is a big room where many people can sit and listen."},
    {"type": "mc", "prompt": "Climb the tall church ___, and you can see the whole village.", "options": ["tower", "gate", "prison", "hall"], "explanation": "A tower is the tall, narrow part of a building, so the view is great."},
    {"type": "mc", "prompt": "The queen's ___ has three hundred rooms and a beautiful garden.", "options": ["palace", "bottom", "bridge", "elevator"], "explanation": "A palace is a very large house for a king or a queen."},
    {"type": "mc", "prompt": "My office is on the twelfth floor, so I usually take the ___.", "options": ["elevator", "tower", "soldier", "direction"], "explanation": "An elevator takes you up and down, so you don't walk up the stairs."},
    {"type": "mc", "prompt": "Look! A big ___ is waiting outside the theater to see the famous singer.", "options": ["crowd", "noise", "block", "tower"], "explanation": "A crowd is a very large group of people in one place."},
    {"type": "mc", "prompt": "We are walking in the wrong ___. The station is behind us.", "options": ["direction", "sign", "hole", "middle"], "explanation": "The direction is the way you go. Here you need to turn around."},
    {"type": "mc", "prompt": "Is the bank far? No, it is only one ___ past the next street.", "options": ["block", "direction", "noise", "side"], "explanation": "In a city, a block is the part between one street and the next."},
    {"type": "mc", "prompt": "Last night a ___ broke our window and took our TV.", "options": ["thief", "mayor", "tower", "bridge"], "explanation": "A thief takes things that belong to other people."}
  ],
  "A2|vocabulary|10|mc|hard": [
    {"type": "mc", "prompt": "After school, Ali joined the ___ and became a soldier.", "options": ["army", "government", "community", "palace"], "explanation": "Soldiers are the people in an army."},
    {"type": "mc", "prompt": "My brother is a young ___, so he wears an army uniform.", "options": ["soldier", "criminal", "president", "mayor"], "explanation": "A soldier is in an army, wears its uniform and has officers."},
    {"type": "mc", "prompt": "After many years of war, people were happy to live in ___.", "options": ["peace", "war", "crime", "prison"], "explanation": "Peace is the time when there is no war."},
    {"type": "mc", "prompt": "He stole from a bank, so he will spend two years in ___.", "options": ["prison", "government", "church", "college"], "explanation": "People who do a serious crime often go to prison."},
    {"type": "mc", "prompt": "Wear your seat belt in the car. In this country, it is the ___.", "options": ["law", "government", "community", "gallery"], "explanation": "A law is a rule for everyone in a country, so we say \"it is the law.\""},
    {"type": "mc", "prompt": "The line is moving. Please take one step ___ now.", "options": ["forward", "downtown", "overseas", "suddenly"], "explanation": "A step forward is a step to the front."},
    {"type": "mc", "prompt": "All the big stores are ___, in the center of the city.", "options": ["downtown", "forward", "immediately", "overseas"], "targetType": "adverb", "explanation": "Downtown means in the center of a city."},
    {"type": "mc", "prompt": "There are no hills here at all. The land is completely ___.", "options": ["flat", "narrow", "noisy", "united"], "targetType": "adjective", "explanation": "Flat land is level, with no high parts."}
  ],
  "A2|vocabulary|10|mc|veryhard": [
    {"type": "mc", "prompt": "In the second half of the game, our team will ___ and try to score.", "options": ["attack", "reach", "publish", "laugh"], "targetType": "verb", "explanation": "In sport, to attack is to move forward and try to score."},
    {"type": "mc", "prompt": "In this museum, you can see an old ___ that soldiers carried in their hands.", "options": ["gun", "gate", "tower", "elevator"], "explanation": "A gun is a thing a soldier can carry. A gate or a tower is much too big."},
    {"type": "mc", "prompt": "The ___ made a new law, so all schools in the country are free now.", "options": ["government", "architecture", "region", "crowd"], "explanation": "The government is the group that controls a country and makes its laws."},
    {"type": "mc", "prompt": "Texas is a very big ___ in America, and summers there are hot.", "options": ["state", "square", "middle", "block"], "explanation": "America has many large parts, and each one is a state."},
    {"type": "mc", "prompt": "Soccer is our ___ sport, and people all over the country love it.", "options": ["national", "public", "wide", "closed"], "targetType": "adjective", "explanation": "Something national belongs to the whole country."},
    {"type": "mc", "prompt": "The two small countries joined and became one ___ country.", "options": ["united", "national", "narrow", "public"], "explanation": "United means joined together as one."},
    {"type": "mc", "prompt": "This ___ of Italy is famous for its cheese and its green hills.", "options": ["region", "block", "square", "direction"], "explanation": "A region is a large part of a country."},
    {"type": "mc", "prompt": "My sister studies ___ because she wants to plan beautiful buildings.", "options": ["architecture", "peace", "population", "government"], "explanation": "Architecture is the art of planning buildings."}
  ],
  "A2|vocabulary|10|fill|easy": [
    {"type": "fill", "before": "Put the lamp in the ", "after": " of the room, where two walls meet.", "answer": "corner", "bank": ["corner", "top", "king"], "explanation": "Two walls meet in a corner of a room."},
    {"type": "fill", "before": "Please write your name on the other ", "after": " of the paper.", "answer": "side", "bank": ["side", "gun", "village"], "explanation": "A piece of paper has two sides. Turn it over to write on the other one."},
    {"type": "fill", "before": "In this photo, Mom is in the ", "after": ", between Dad and me.", "answer": "middle", "bank": ["middle", "queen", "sign"], "targetType": "noun", "explanation": "Someone between two people is in the middle."},
    {"type": "fill", "before": "My grandparents live in a small ", "after": " with only fifty houses.", "answer": "village", "bank": ["village", "sign", "peace"], "explanation": "A village is much smaller than a town or a city."},
    {"type": "fill", "before": "Don't turn left or right. Go ", "after": " until you see the station.", "answer": "straight", "bank": ["straight", "upstairs", "suddenly"], "targetType": "adverb", "explanation": "Go straight means go on in the same direction."},
    {"type": "fill", "before": "The front door is broken, so please use the ", "after": " door.", "answer": "back", "bank": ["back", "closed", "top"], "targetType": "adjective", "explanation": "The back door is behind the house, not at the front."},
    {"type": "fill", "before": "Anna and Tom got married in a small ", "after": " in their village.", "answer": "church", "bank": ["church", "gate", "hole"], "explanation": "Some people get married in a church."},
    {"type": "fill", "before": "The school is very ", "after": " to my house, so I walk there.", "answer": "close", "bank": ["close", "wide", "noisy"], "targetType": "adjective", "explanation": "When a place is near, we can say it is close."}
  ],
  "A2|vocabulary|10|fill|medium": [
    {"type": "fill", "before": "We need a very large ", "after": " for a party with 200 guests.", "answer": "hall", "bank": ["hall", "sign", "elevator"], "explanation": "A hall is a big room, so many guests can be there together."},
    {"type": "fill", "before": "Close the garden ", "after": ", or the dog will run into the street.", "answer": "gate", "bank": ["gate", "corner", "region"], "targetType": "noun", "explanation": "A gate is the door in a garden wall."},
    {"type": "fill", "before": "For 300 years, this ", "after": " was the home of kings and queens.", "answer": "palace", "bank": ["palace", "elevator", "bottom"], "explanation": "Kings and queens live in a palace."},
    {"type": "fill", "before": "I can't sleep because of the ", "after": " from the street.", "answer": "noise", "bank": ["noise", "population", "side"], "explanation": "A loud sound from the street is noise, and it can wake you."},
    {"type": "fill", "before": "Why is the bus so ", "after": " today? I can't find a seat.", "answer": "crowded", "bank": ["crowded", "public", "wide"], "explanation": "A crowded bus is full of people."},
    {"type": "fill", "before": "My money fell through the ", "after": " in my pocket.", "answer": "hole", "bank": ["hole", "direction", "army"], "explanation": "A hole is an opening, so small things can fall out."},
    {"type": "fill", "before": "Look! Children are playing in the open ", "after": " in the middle of town.", "answer": "square", "bank": ["square", "state", "middle"], "targetType": "noun", "explanation": "A square is an open place in a town."},
    {"type": "fill", "before": "The river is too ", "after": " to swim across.", "answer": "wide", "bank": ["wide", "further", "noisy"], "explanation": "Wide means big from one side to the other."}
  ],
  "A2|vocabulary|10|fill|hard": [
    {"type": "fill", "before": "Our country's ", "after": " has many thousands of soldiers.", "answer": "army", "bank": ["army", "crowd", "mayor", "law"], "explanation": "Soldiers belong to the army."},
    {"type": "fill", "before": "My grandfather's father was a soldier in a ", "after": " long ago.", "answer": "war", "bank": ["war", "gallery", "law", "president"], "explanation": "Soldiers fight in a war."},
    {"type": "fill", "before": "The two countries stopped fighting, and now they live in ", "after": ".", "answer": "peace", "bank": ["peace", "war", "fight", "gun"], "explanation": "When the fighting stops, there is peace."},
    {"type": "fill", "before": "Taking things from a store without paying is a ", "after": ".", "answer": "crime", "bank": ["crime", "president", "corner", "prison"], "explanation": "The law does not allow it, so it is a crime."},
    {"type": "fill", "before": "Last month, people chose a new ", "after": " for their country.", "answer": "president", "bank": ["president", "army", "thief", "queen"], "explanation": "People can choose a president. A queen gets her place from her family."},
    {"type": "fill", "before": "Kids, please don't ", "after": " over the last cookie!", "answer": "fight", "bank": ["fight", "enter", "lead", "laugh"], "targetType": "verb", "explanation": "Kids who want the same thing may fight over it."},
    {"type": "fill", "before": "We saw many beautiful paintings at an art ", "after": " yesterday.", "answer": "gallery", "bank": ["gallery", "state", "prison", "bridge"], "explanation": "A gallery is a place for looking at art."},
    {"type": "fill", "before": "This road is too ", "after": " for a big truck.", "answer": "narrow", "bank": ["narrow", "united", "public", "noisy"], "explanation": "A narrow road does not have much room from side to side."}
  ],
  "A2|vocabulary|10|fill|veryhard": [
    {"type": "fill", "before": "A mother bear may ", "after": " you if you go near her babies.", "answer": "attack", "bank": ["attack", "lead", "publish", "celebrate"], "targetType": "verb", "explanation": "An animal can attack to keep its babies safe."},
    {"type": "fill", "before": "Very cold weather can ", "after": " these flowers in one night.", "answer": "kill", "bank": ["kill", "lead", "celebrate", "publish"], "explanation": "Cold can make plants die, so we say it can kill them."},
    {"type": "fill", "before": "The ", "after": " of a country makes its laws.", "answer": "government", "bank": ["government", "community", "architecture", "hall"], "explanation": "Making laws is a job of the government."},
    {"type": "fill", "before": "This is a ", "after": " park, so everyone can use it for free.", "answer": "public", "bank": ["public", "closed", "further", "united"], "targetType": "adjective", "explanation": "A public place is for everyone."},
    {"type": "fill", "before": "We must stay ", "after": " and work together as one team.", "answer": "united", "bank": ["united", "national", "closed", "narrow"], "explanation": "United people stay together and help each other."},
    {"type": "fill", "before": "The ", "after": " of our town opened the new library today.", "answer": "mayor", "bank": ["mayor", "soldier", "king", "thief"], "explanation": "The mayor is the leader of a town."},
    {"type": "fill", "before": "Farmers in this mountain ", "after": " grow apples and potatoes.", "answer": "region", "bank": ["region", "square", "hall", "block"], "explanation": "A region is a large part of a country, with many villages."},
    {"type": "fill", "before": "I love the ", "after": " of this old city, especially its churches.", "answer": "architecture", "bank": ["architecture", "crime", "population", "law"], "explanation": "Architecture is the way buildings look."}
  ],
  "A2|vocabulary|10|tf|easy": [
    {"type": "tf", "prompt": "Most boxes have a top, a bottom and four sides.", "answer": true, "target": "side", "explanation": "A box has parts on the left, right, front and back. These are its sides."},
    {"type": "tf", "prompt": "On a mountain, the top is the lowest part.", "answer": false, "target": "top", "targetType": "noun", "explanation": "The top is the highest part. The lowest part is the bottom."},
    {"type": "tf", "prompt": "You can walk across a river on a bridge.", "answer": true, "target": "bridge", "explanation": "A bridge takes people from one side of the water to the other."},
    {"type": "tf", "prompt": "A village is a very big city with millions of people.", "answer": false, "target": "village", "explanation": "A village is very small, much smaller than a city."},
    {"type": "tf", "prompt": "When you see an \"Open\" sign on a door, you can go into the store.", "answer": true, "target": "sign", "targetType": "noun", "explanation": "A sign gives people information, for example that a store is open."},
    {"type": "tf", "prompt": "The back door of a house is at the front, next to the street.", "answer": false, "target": "back", "targetType": "adjective", "explanation": "The back door is behind the house, far from the front."},
    {"type": "tf", "prompt": "Some people get married in a church.", "answer": true, "target": "church", "explanation": "A church is a place where some people have their wedding."},
    {"type": "tf", "prompt": "If your school is close to your home, you need a plane to get there.", "answer": false, "target": "close", "targetType": "adjective", "explanation": "Close means near, so you can often walk there."}
  ],
  "A2|vocabulary|10|tf|medium": [
    {"type": "tf", "prompt": "You can open a gate and walk into a garden.", "answer": true, "target": "gate", "explanation": "A gate is a door outside, for example in a garden wall."},
    {"type": "tf", "prompt": "Every tower is a very low building with only one floor.", "answer": false, "target": "tower", "explanation": "A tower is tall and narrow."},
    {"type": "tf", "prompt": "You can go from the first floor to the tenth floor in an elevator.", "answer": true, "target": "elevator", "explanation": "An elevator moves up and down inside a building."},
    {"type": "tf", "prompt": "People usually want a lot of noise when they are trying to sleep.", "answer": false, "target": "noise", "explanation": "Loud sounds can wake people, so they want it to be quiet."},
    {"type": "tf", "prompt": "With thirty children singing, a room can be very noisy.", "answer": true, "target": "noisy", "explanation": "Many people singing together make a lot of sound."},
    {"type": "tf", "prompt": "If a bottle has a hole in the bottom, the water stays inside.", "answer": false, "target": "hole", "explanation": "Water goes out through a hole."},
    {"type": "tf", "prompt": "People can meet their friends and walk in a town square.", "answer": true, "target": "square", "targetType": "noun", "explanation": "A town square is an open place for everyone."},
    {"type": "tf", "prompt": "On a wide road, there is space for only one bicycle.", "answer": false, "target": "wide", "explanation": "A wide road has a lot of space from one side to the other."}
  ],
  "A2|vocabulary|10|tf|hard": [
    {"type": "tf", "prompt": "In a war, countries or large groups fight each other.", "answer": true, "target": "war", "explanation": "War means a long time of fighting."},
    {"type": "tf", "prompt": "Every person who wears a uniform is a soldier.", "answer": false, "target": "soldier", "explanation": "Nurses and police officers wear uniforms too. A soldier is in an army."},
    {"type": "tf", "prompt": "People who break the law may have to stay in prison.", "answer": true, "target": "prison", "explanation": "Prison is one thing that can happen after a serious crime."},
    {"type": "tf", "prompt": "Reading a book in a public library is a crime.", "answer": false, "target": "crime", "explanation": "A crime is something the law does not allow. Reading there is fine."},
    {"type": "tf", "prompt": "Someone who steals cars is a criminal.", "answer": true, "target": "criminal", "explanation": "Taking a car is against the law."},
    {"type": "tf", "prompt": "When two people fight, they agree about everything.", "answer": false, "target": "fight", "targetType": "verb", "explanation": "People often fight because they don't agree."},
    {"type": "tf", "prompt": "You can look at paintings in an art gallery.", "answer": true, "target": "gallery", "explanation": "Galleries show paintings and other art."},
    {"type": "tf", "prompt": "Ten trucks can drive next to each other on a narrow bridge.", "answer": false, "target": "narrow", "explanation": "Narrow means small from side to side, so ten trucks can't fit."}
  ],
  "A2|vocabulary|10|tf|veryhard": [
    {"type": "tf", "prompt": "Very hot weather without any water can kill a plant.", "answer": true, "target": "kill", "explanation": "Plants need water. Without it, they die."},
    {"type": "tf", "prompt": "Farmers use a gun to cut grass.", "answer": false, "target": "gun", "explanation": "Farmers cut grass with other tools. A gun does not cut."},
    {"type": "tf", "prompt": "Florida and Texas are states in America.", "answer": true, "target": "state", "targetType": "noun", "explanation": "America has many states, and each has some of its own laws."},
    {"type": "tf", "prompt": "Only one family can use a public beach.", "answer": false, "target": "public", "targetType": "adjective", "explanation": "Public means for everyone."},
    {"type": "tf", "prompt": "On a national holiday, people across the country may stay home from work.", "answer": true, "target": "national", "explanation": "A national holiday is for the whole country, not just one town."},
    {"type": "tf", "prompt": "A community is only one person who lives alone.", "answer": false, "target": "community", "explanation": "A community is a group of people, often in the same place."},
    {"type": "tf", "prompt": "The population of a city is the number of people who live there.", "answer": true, "target": "population", "explanation": "When we count the people in a place, we find its population."},
    {"type": "tf", "prompt": "If you ask for further information, you want less than before.", "answer": false, "target": "further", "explanation": "Further information means more information."}
  ],
  "A2|vocabulary|10|match|easy": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "corner", "right": "the point where two walls meet"},
      {"left": "middle", "right": "the part that is far from every side", "type": "noun"},
      {"left": "sign", "right": "a board that tells you which way to go", "type": "noun"},
      {"left": "king", "right": "in a story, the husband of a queen"}
    ], "explanation": "In an old story, a king lost his way. At a corner he found a sign, and it took him to the middle of the city." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "side", "right": "a box has a left one and a right one"},
      {"left": "bridge", "right": "you cross it to get over a river"},
      {"left": "bottom", "right": "the lowest part of a glass or a bag", "type": "noun"},
      {"left": "queen", "right": "a woman who may live in a palace with a king"}
    ], "explanation": "The queen stood on one side of the bridge and looked down. Far under her was the bottom of the river." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "top", "right": "the highest point of a tree or a hill", "type": "noun"},
      {"left": "village", "right": "a very small place in the country with a few houses"},
      {"left": "straight", "right": "without turning left or right", "type": "adverb"},
      {"left": "closed", "right": "you can't go in because the door is locked"}
    ], "explanation": "Walk straight past the village store. It is closed today, but you can still climb to the top of the hill." }
  ],
  "A2|vocabulary|10|match|medium": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "hall", "right": "a big room where many people can have a meeting"},
      {"left": "palace", "right": "a very large and beautiful home for a king"},
      {"left": "noisy", "right": "very loud, like a place where you can't hear a friend"},
      {"left": "direction", "right": "north or south, for example"}
    ], "explanation": "The palace has a big hall. When it is full of guests, it gets noisy, and it is hard to know which direction the music comes from." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "gate", "right": "the door in the wall around a garden"},
      {"left": "elevator", "right": "it carries you up to a high floor"},
      {"left": "crowd", "right": "hundreds of people standing together"},
      {"left": "block", "right": "the buildings between two streets"}
    ], "explanation": "A crowd waited at the gate of the tall building. Inside, people took the elevator, and some walked around the block." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "tower", "right": "a tall, thin building, often with a clock"},
      {"left": "noise", "right": "a loud sound that you don't like"},
      {"left": "crowded", "right": "with too many people in a small space"},
      {"left": "thief", "right": "someone who takes your bag and runs away"}
    ], "explanation": "The street near the old tower was crowded. In all that noise, a thief took a woman's bag." }
  ],
  "A2|vocabulary|10|match|hard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "army", "right": "thousands of people who are ready to fight for their country"},
      {"left": "peace", "right": "a quiet time with no fighting between countries"},
      {"left": "criminal", "right": "a person who steals or does other things against the law"},
      {"left": "forward", "right": "toward the front"}
    ], "explanation": "A country wants peace, but it keeps an army. The police move forward slowly to catch a criminal." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "war", "right": "a long fight between countries"},
      {"left": "prison", "right": "a locked place for people who did very bad things"},
      {"left": "law", "right": "it says that drivers must stop at a red light"},
      {"left": "downtown", "right": "where the big stores and offices of a city are", "type": "adverb"}
    ], "explanation": "During the war, many laws changed, and some people went to prison. Today we can walk downtown and read about it in a museum." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "soldier", "right": "a person who wears an army uniform"},
      {"left": "crime", "right": "something like taking money that is not yours"},
      {"left": "president", "right": "the person who leads a country for some years"},
      {"left": "flat", "right": "like a field where nothing goes up or down", "type": "adjective"}
    ], "explanation": "The president visited a young soldier on a flat piece of land. They talked about how to stop crime." }
  ],
  "A2|vocabulary|10|match|veryhard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "attack", "right": "to run at someone and try to hurt them", "type": "verb"},
      {"left": "government", "right": "the group of leaders who make new laws"},
      {"left": "national", "right": "for or from the whole country"},
      {"left": "community", "right": "neighbors who live in one place and help each other"}
    ], "explanation": "Wild animals sometimes attack farm animals. The government has a national plan to stop this, and every community can help." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "kill", "right": "to make something die"},
      {"left": "state", "right": "one part of a large country, such as Florida", "type": "noun"},
      {"left": "united", "right": "working together as one"},
      {"left": "population", "right": "how many people live in a place"}
    ], "explanation": "Our state has a small population. Cold weather can kill the fruit trees, so all the farmers stay united." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "gun", "right": "something a police officer or a soldier may carry"},
      {"left": "public", "right": "open to everyone, like a city park", "type": "adjective"},
      {"left": "mayor", "right": "the leader of a town or a city"},
      {"left": "further", "right": "added to what you already have, like new information"}
    ], "explanation": "The mayor opened a public museum with an old gun in it. For further information, visitors can ask a guide." }
  ]
});
