/* Questions: B1 Vocabulary, theme 2 Home and Cooking (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|2|mc|easy": [
    {"type": "mc", "prompt": "When the school ___ made a sound, all the children ran out of the building.", "options": ["bell", "curtain", "nail", "lamp"], "explanation": "A school bell rings to tell children the time."},
    {"type": "mc", "prompt": "My dad keeps his car in the ___ next to the house.", "options": ["garage", "cupboard", "kitchen", "iron"], "explanation": "A garage is a building for a car."},
    {"type": "mc", "prompt": "Mom used a hot ___ to make my shirt smooth before the interview.", "options": ["iron", "bell", "spoon", "cupboard"], "explanation": "An iron makes clothes smooth.", "targetType": "noun"},
    {"type": "mc", "prompt": "She filled a big ___ with water and put it on the stove to boil some rice.", "options": ["pot", "fence", "plate", "cupboard"], "explanation": "You boil food in a deep pot."},
    {"type": "mc", "prompt": "He broke two eggs into the hot ___ and fried them in a little oil.", "options": ["pan", "garage", "fence", "bowl"], "explanation": "A pan is used for frying."},
    {"type": "mc", "prompt": "I put my books on the ___ above my desk.", "options": ["shelf", "garage", "floor", "pan"], "explanation": "A shelf is a good place for books."},
    {"type": "mc", "prompt": "A big lamp hangs from the middle of the ___, high above our heads.", "options": ["ceiling", "shelf", "floor", "pot"], "explanation": "The ceiling is the top of a room."},
    {"type": "mc", "prompt": "Please close the ___, because the bright sun is shining on my computer.", "options": ["curtain", "shelf", "box", "pan"], "explanation": "A curtain keeps light out of a window."}
  ],
  "B1|vocabulary|2|mc|medium": [
    {"type": "mc", "prompt": "The old library has not been cleaned for years, so every book is covered in ___.", "options": ["dust", "flour", "iron", "grain"], "explanation": "Old things that nobody cleans collect dust."},
    {"type": "mc", "prompt": "After playing in the garden, the boys had ___ all over their knees.", "options": ["dirt", "pipe", "cloth", "string"], "explanation": "Playing outside can leave dirt on your skin."},
    {"type": "mc", "prompt": "My brother's room is a complete ___, with clothes and cups all over the floor.", "options": ["mess", "dust", "flour", "string"], "explanation": "A room with nothing in its place is a mess.", "targetType": "noun"},
    {"type": "mc", "prompt": "You can ___ your wet coat on the back of the door.", "options": ["hang", "pour", "mix", "measure"], "explanation": "You hang a coat to keep it off the floor."},
    {"type": "mc", "prompt": "Could you ___ some more orange juice into my glass, please?", "options": ["pour", "hang", "freeze", "weigh"], "explanation": "You pour a liquid into a glass."},
    {"type": "mc", "prompt": "We ___ the extra soup so that we can eat it next month.", "options": ["freeze", "fry", "bake", "weigh"], "explanation": "Freezing food keeps it for a long time."},
    {"type": "mc", "prompt": "In summer, I like eating ___ fruit because it is nice and cold.", "options": ["frozen", "spicy", "alcoholic", "dry"], "explanation": "Frozen fruit is very cold."},
    {"type": "mc", "prompt": "My grandmother, who loves cooking, is going to ___ a chocolate cake in the oven.", "options": ["bake", "hang", "freeze", "measure"], "explanation": "Cakes are baked in an oven."}
  ],
  "B1|vocabulary|2|mc|hard": [
    {"type": "mc", "prompt": "When the fire ___ went off, the building was emptied very quickly.", "options": ["alarm", "knock", "bite", "pipe"], "explanation": "A fire alarm warns people of danger."},
    {"type": "mc", "prompt": "The apple was so good that I finished it after only one big ___.", "options": ["bite", "repair", "shake", "pin"], "explanation": "One bite is what you cut off with your teeth once.", "targetType": "noun"},
    {"type": "mc", "prompt": "He gave the bottle a good ___ before he opened it, to mix the juice.", "options": ["shake", "knock", "bite", "slice"], "explanation": "Shaking a bottle mixes what is inside."},
    {"type": "mc", "prompt": "I heard a loud ___ at the door, but nobody was there when I opened it.", "options": ["knock", "bite", "cover", "alarm"], "explanation": "A knock is the sound of a hand hitting a door."},
    {"type": "mc", "prompt": "Our ___ to the new house took the whole weekend, and there are still boxes everywhere.", "options": ["move", "alarm", "repair", "rent"], "explanation": "A move is a change to a new home."},
    {"type": "mc", "prompt": "Leave the cake on the table to ___ before you cut it; it is too hot now.", "options": ["cool", "measure", "bake", "fry"], "explanation": "Hot food needs time to cool."},
    {"type": "mc", "prompt": "Put the ___ on the pot so that the soup stays warm.", "options": ["cover", "move", "string", "pin"], "explanation": "A cover goes on top of a pot to keep in heat."},
    {"type": "mc", "prompt": "We pay the ___ to the owner of our apartment on the first day of every month.", "options": ["rent", "repair", "move", "knock"], "explanation": "Rent is the money you pay for a home.", "targetType": "noun"}
  ],
  "B1|vocabulary|2|mc|veryhard": [
    {"type": "mc", "prompt": "The old house and the land around it are my uncle's ___.", "options": ["property", "heating", "powder", "cloth"], "explanation": "Property means land and buildings that someone owns."},
    {"type": "mc", "prompt": "This drink contains no ___, so children can have it too.", "options": ["alcohol", "container", "liquid", "bubble"], "explanation": "A drink with no alcohol is safe for children."},
    {"type": "mc", "prompt": "Wine is ___, so it cannot be sold to children.", "options": ["alcoholic", "neat", "frozen", "spicy"], "explanation": "Wine is alcoholic because it contains alcohol."},
    {"type": "mc", "prompt": "If you break sugar into very small pieces, you get a fine white ___.", "options": ["powder", "liquid", "property", "grain"], "explanation": "Very fine dry pieces make a powder."},
    {"type": "mc", "prompt": "Ice is solid, but when it gets warm it becomes ___.", "options": ["liquid", "powder", "grain", "alcohol"], "explanation": "Warm ice becomes a liquid.", "targetType": "noun"},
    {"type": "mc", "prompt": "Her writing is very ___, so everyone can read it easily.", "options": ["neat", "romantic", "frozen", "spicy"], "explanation": "Neat writing is clear and careful."},
    {"type": "mc", "prompt": "The baby laughed when a big soap ___ landed on her nose and then broke.", "options": ["bubble", "powder", "mixture", "alcohol"], "explanation": "Water with soap can make a bubble."},
    {"type": "mc", "prompt": "Clean the table with a wet ___ after you finish eating.", "options": ["cloth", "heating", "container", "mixture"], "explanation": "You clean things with a cloth."}
  ],
  "B1|vocabulary|2|fill|easy": [
    {"type": "fill", "before": "We keep the cups and plates in the kitchen ", "after": ".", "answer": "cupboard", "bank": ["cupboard", "fence", "battery"], "explanation": "A cupboard is where you keep cups and plates."},
    {"type": "fill", "before": "A tall wooden ", "after": " stops the dog from running into the street.", "answer": "fence", "bank": ["fence", "shelf", "curtain"], "explanation": "A fence keeps animals and people in or out."},
    {"type": "fill", "before": "He hit the ", "after": " into the wall and put the picture on it.", "answer": "nail", "bank": ["nail", "bell", "pot"], "explanation": "A nail can hold a picture on a wall."},
    {"type": "fill", "before": "This toy car does not move because its ", "after": " is dead.", "answer": "battery", "bank": ["battery", "iron", "ceiling"], "explanation": "Many toys need a battery to work."},
    {"type": "fill", "before": "First ", "after": " the flour and the eggs together in a large bowl.", "answer": "mix", "bank": ["mix", "fry", "pour"], "explanation": "To mix things is to put them together.", "targetType": "verb"},
    {"type": "fill", "before": "You ", "after": " the fish in a little oil until it turns brown.", "answer": "fry", "bank": ["fry", "mix", "weigh"], "explanation": "To fry is to cook in hot oil."},
    {"type": "fill", "before": "You could hear the church ", "after": " ringing from the other side of the town.", "answer": "bell", "bank": ["bell", "pan", "battery"], "explanation": "Church bells ring to tell people the time."},
    {"type": "fill", "before": "Dad opens the ", "after": " door and drives his car inside.", "answer": "garage", "bank": ["garage", "ceiling", "nail"], "explanation": "A garage is a place for a car."}
  ],
  "B1|vocabulary|2|fill|medium": [
    {"type": "fill", "before": "Cut me a thin ", "after": " of bread for my sandwich, please.", "answer": "slice", "bank": ["slice", "flour", "dust"], "explanation": "A slice is one thin piece of bread.", "targetType": "noun"},
    {"type": "fill", "before": "To make the bread, you need ", "after": ", water, salt and a little sugar.", "answer": "flour", "bank": ["flour", "dirt", "frame"], "explanation": "Bread is made from flour."},
    {"type": "fill", "before": "This soup is very ", "after": "; my mouth is still burning.", "answer": "spicy", "bank": ["spicy", "frozen", "alcoholic"], "explanation": "Spicy food has a hot taste."},
    {"type": "fill", "before": "The whole kitchen floor was flooded by a broken water ", "after": ".", "answer": "pipe", "bank": ["pipe", "frame", "dust"], "explanation": "Water runs through a pipe."},
    {"type": "fill", "before": "She put the family photo in a silver ", "after": ".", "answer": "frame", "bank": ["frame", "pipe", "mess"], "explanation": "A frame goes around a photo.", "targetType": "noun"},
    {"type": "fill", "before": "We keep our windows shut because the wind brings in a lot of ", "after": " from the road.", "answer": "dust", "bank": ["dust", "frame", "mess"], "explanation": "Wind from a road brings dust."},
    {"type": "fill", "before": "Wash your hands. They are covered in ", "after": " from working in the garden.", "answer": "dirt", "bank": ["dirt", "slice", "mess"], "explanation": "Working in the soil leaves dirt on your hands."},
    {"type": "fill", "before": "If you drop the paint, you will make a terrible ", "after": " on the carpet.", "answer": "mess", "bank": ["mess", "pipe", "dust"], "explanation": "Paint on the floor makes a mess.", "targetType": "noun"}
  ],
  "B1|vocabulary|2|fill|hard": [
    {"type": "fill", "before": "A man at the shop said that the ", "after": " to our washing machine will take only an hour.", "answer": "repair", "bank": ["repair", "move", "alarm", "rent"], "explanation": "A repair fixes something that is broken."},
    {"type": "fill", "before": "Use a ruler to ", "after": " the length of the table before you buy a cloth.", "answer": "measure", "bank": ["measure", "cool", "pour", "bake"], "explanation": "To measure is to find the size of something.", "targetType": "verb"},
    {"type": "fill", "before": "Can you ", "after": " this box for me? I want to know how heavy it is.", "answer": "weigh", "bank": ["weigh", "cool", "fry", "bake"], "explanation": "To weigh is to find how heavy something is."},
    {"type": "fill", "before": "Tie the package with a strong piece of ", "after": " so that it stays closed.", "answer": "string", "bank": ["string", "pin", "rent", "cover"], "explanation": "You tie things with string."},
    {"type": "fill", "before": "Be careful! There is still a sharp ", "after": " in the new shirt.", "answer": "pin", "bank": ["pin", "string", "move", "cover"], "explanation": "New shirts often have pins in them.", "targetType": "noun"},
    {"type": "fill", "before": "I set my ", "after": " for six o'clock so that I would not miss the train.", "answer": "alarm", "bank": ["alarm", "knock", "repair", "shake"], "explanation": "An alarm can wake you at the right time."},
    {"type": "fill", "before": "The dog gave my shoe a ", "after": ", and now there are tooth marks on it.", "answer": "bite", "bank": ["bite", "shake", "pin", "slice"], "explanation": "Teeth leave marks when they bite.", "targetType": "noun"},
    {"type": "fill", "before": "Give the can a good ", "after": " so the paint inside mixes well.", "answer": "shake", "bank": ["shake", "rent", "bite", "slice"], "explanation": "Shaking the can mixes the paint."}
  ],
  "B1|vocabulary|2|fill|veryhard": [
    {"type": "fill", "before": "Rice and corn are two kinds of ", "after": ".", "answer": "grain", "bank": ["grain", "powder", "liquid", "ingredient"], "explanation": "Rice and corn are grains."},
    {"type": "fill", "before": "Put the rest of the soup in a plastic ", "after": " and close it well.", "answer": "container", "bank": ["container", "grain", "cloth", "property"], "explanation": "A closed container keeps food fresh."},
    {"type": "fill", "before": "It is cold in here. Can you turn on the ", "after": ", please?", "answer": "heating", "bank": ["heating", "property", "ingredient", "alcohol"], "explanation": "Heating warms a building."},
    {"type": "fill", "before": "Beat the eggs and sugar until the ", "after": " is smooth and light.", "answer": "mixture", "bank": ["mixture", "heating", "bubble", "alcohol"], "explanation": "A mixture is what you get when you mix things."},
    {"type": "fill", "before": "Flour is the most important ", "after": " in this bread recipe.", "answer": "ingredient", "bank": ["ingredient", "bubble", "mixture", "cloth"], "explanation": "Each food in a recipe is an ingredient."},
    {"type": "fill", "before": "Every house in this street is private ", "after": ", so you are not allowed to walk through the gardens.", "answer": "property", "bank": ["property", "ingredient", "container", "heating"], "explanation": "Private property belongs to its owner."},
    {"type": "fill", "before": "The doctor told my uncle to stop drinking ", "after": " for his health.", "answer": "alcohol", "bank": ["alcohol", "property", "mixture", "container"], "explanation": "Doctors know that too much alcohol is bad for you."},
    {"type": "fill", "before": "At our hotel, ", "after": " drinks such as beer cost extra.", "answer": "alcoholic", "bank": ["alcoholic", "neat", "spicy", "frozen"], "explanation": "Beer and wine are alcoholic drinks."}
  ],
  "B1|vocabulary|2|tf|easy": [
    {"type": "tf", "prompt": "An iron is a tool that makes clothes smooth.", "answer": true, "target": "iron", "explanation": "You use a hot iron on clothes.", "targetType": "noun"},
    {"type": "tf", "prompt": "A pot is a thin thing that you use to cut paper.", "answer": false, "target": "pot", "explanation": "A pot is a deep container for cooking."},
    {"type": "tf", "prompt": "People often use a pan to fry eggs or meat.", "answer": true, "target": "pan", "explanation": "A pan is used for frying."},
    {"type": "tf", "prompt": "A shelf is a hole in the floor where you put old things.", "answer": false, "target": "shelf", "explanation": "A shelf is a board for keeping things."},
    {"type": "tf", "prompt": "The ceiling is the part of a room that you walk on.", "answer": false, "target": "ceiling", "explanation": "You walk on the floor; the ceiling is above you."},
    {"type": "tf", "prompt": "A curtain can stop the light from coming into a room.", "answer": true, "target": "curtain", "explanation": "You close curtains to keep out light."},
    {"type": "tf", "prompt": "A cupboard is a kind of food that you eat for breakfast.", "answer": false, "target": "cupboard", "explanation": "A cupboard is furniture with doors."},
    {"type": "tf", "prompt": "A fence can mark the edge of a garden or a field.", "answer": true, "target": "fence", "explanation": "Fences go around land."}
  ],
  "B1|vocabulary|2|tf|medium": [
    {"type": "tf", "prompt": "You hang a coat by putting it on the floor under the bed.", "answer": false, "target": "hang", "explanation": "To hang something is to put it up."},
    {"type": "tf", "prompt": "When you pour tea, it goes from the pot into the cup.", "answer": true, "target": "pour", "explanation": "Pouring moves a liquid from one thing to another."},
    {"type": "tf", "prompt": "If you freeze water, it turns into ice.", "answer": true, "target": "freeze", "explanation": "Very cold water becomes hard ice."},
    {"type": "tf", "prompt": "Frozen food is food that is very hot and ready to eat.", "answer": false, "target": "frozen", "explanation": "Frozen food is very cold and hard."},
    {"type": "tf", "prompt": "People usually bake bread and cakes in an oven.", "answer": true, "target": "bake", "explanation": "Baking uses an oven."},
    {"type": "tf", "prompt": "A slice of cake is the whole cake before anyone cuts it.", "answer": false, "target": "slice", "explanation": "A slice is one thin piece.", "targetType": "noun"},
    {"type": "tf", "prompt": "Flour is a dark liquid that you drink with breakfast.", "answer": false, "target": "flour", "explanation": "Flour is a white powder used in cooking."},
    {"type": "tf", "prompt": "Spicy food can make your mouth feel hot.", "answer": true, "target": "spicy", "explanation": "Spicy food has a strong hot taste."}
  ],
  "B1|vocabulary|2|tf|hard": [
    {"type": "tf", "prompt": "A knock on the door tells you that someone may be outside.", "answer": true, "target": "knock", "explanation": "People knock to ask you to open."},
    {"type": "tf", "prompt": "A move means staying in the same home all your life.", "answer": false, "target": "move", "explanation": "A move is going to a new home."},
    {"type": "tf", "prompt": "If you want your soup to cool, you put it on a hot fire.", "answer": false, "target": "cool", "explanation": "To cool something, you take it away from the heat."},
    {"type": "tf", "prompt": "A cover can protect your phone from small marks.", "answer": true, "target": "cover", "explanation": "A cover goes over a thing to protect it."},
    {"type": "tf", "prompt": "People who rent a home usually pay money for it every month.", "answer": true, "target": "rent", "explanation": "Rent is regular payment for a home.", "targetType": "noun"},
    {"type": "tf", "prompt": "A repair breaks a machine so that it stops working.", "answer": false, "target": "repair", "explanation": "A repair fixes something broken."},
    {"type": "tf", "prompt": "You can measure a window with a long ruler.", "answer": true, "target": "measure", "explanation": "Measuring tells you the size.", "targetType": "verb"},
    {"type": "tf", "prompt": "To weigh a bag is to find out how old it is.", "answer": false, "target": "weigh", "explanation": "Weighing tells you how heavy something is."}
  ],
  "B1|vocabulary|2|tf|veryhard": [
    {"type": "tf", "prompt": "Powder is made of very small dry pieces.", "answer": true, "target": "powder", "explanation": "Powder is dry and very fine."},
    {"type": "tf", "prompt": "Oil is a kind of liquid.", "answer": true, "target": "liquid", "explanation": "You can pour oil, so it is a liquid.", "targetType": "noun"},
    {"type": "tf", "prompt": "A neat room has clothes and old food all over the floor.", "answer": false, "target": "neat", "explanation": "In a neat room, everything is in its place."},
    {"type": "tf", "prompt": "Soap and water can make bubbles.", "answer": true, "target": "bubble", "explanation": "Soap and water make small balls of air."},
    {"type": "tf", "prompt": "A cloth is a hard metal tool that you use to cut wood.", "answer": false, "target": "cloth", "explanation": "A cloth is soft material for cleaning."},
    {"type": "tf", "prompt": "Grain is a kind of drink that comes from cows.", "answer": false, "target": "grain", "explanation": "Grain is the seeds of plants such as rice."},
    {"type": "tf", "prompt": "A container is something that you can keep things inside.", "answer": true, "target": "container", "explanation": "A container holds things."},
    {"type": "tf", "prompt": "People turn on the heating to make a house cooler.", "answer": false, "target": "heating", "explanation": "Heating makes a house warmer."}
  ],
  "B1|vocabulary|2|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "nail", "right": "you hit it into wood to hang a picture"}, {"left": "battery", "right": "it gives power to a remote control"}, {"left": "mix", "right": "to put things together into one", "type": "verb"}, {"left": "fry", "right": "to cook in hot oil"}], "explanation": "On Sunday, we all had jobs. Dad hit a nail into the wall and changed a battery, while I learned to mix and fry eggs."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "bell", "right": "it rings when you pull or press it"}, {"left": "garage", "right": "a place to keep a car"}, {"left": "iron", "right": "it makes your shirts smooth", "type": "noun"}, {"left": "pot", "right": "you boil soup in it"}], "explanation": "I was looking for the iron in the garage when I heard the bell. Then I remembered the pot of soup on the stove!"},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "pan", "right": "you fry an egg in it"}, {"left": "shelf", "right": "a long board on a wall for books"}, {"left": "ceiling", "right": "it is above your head in a room"}, {"left": "curtain", "right": "you close it over a window"}], "explanation": "I put the pan back on the shelf. Then I closed the curtain and looked up at the ceiling."}
  ],
  "B1|vocabulary|2|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "pipe", "right": "water runs through it"}, {"left": "frame", "right": "it goes around a photo", "type": "noun"}, {"left": "dust", "right": "it collects on old books"}, {"left": "dirt", "right": "earth or mud on your shoes"}], "explanation": "We cleaned the whole house: there was dust on the frame, dirt on the pipe, and an awful mess on the floor."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "mess", "right": "a room where nothing is in its place", "type": "noun"}, {"left": "hang", "right": "to put a coat up on the door"}, {"left": "pour", "right": "to move milk from a bottle into a glass"}, {"left": "freeze", "right": "to turn water into ice"}], "explanation": "The kitchen was a mess after the party. I had to hang up the towels, pour out old juice and freeze the extra cake."}
  ],
  "B1|vocabulary|2|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "string", "right": "you tie a package with it"}, {"left": "pin", "right": "a tiny sharp thing that holds cloth", "type": "noun"}, {"left": "alarm", "right": "it wakes you or warns you of danger"}, {"left": "bite", "right": "your teeth leave a mark in an apple after one", "type": "noun"}], "explanation": "Tie a string around the package and fix the note to it with a pin. When the alarm rang, I took one bite of my bread and ran."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "shake", "right": "going quickly up and down, like a juice bottle before you open it"}, {"left": "knock", "right": "a sound at the door"}, {"left": "move", "right": "going to live in a new home"}, {"left": "cool", "right": "to become less hot, like soup on the table"}], "explanation": "The move took all day. We were waiting for our tea to cool when we heard a knock. \"More boxes?\" Dad asked, with a shake of his head."}
  ],
  "B1|vocabulary|2|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "mixture", "right": "flour, eggs and milk together in one bowl"}, {"left": "ingredient", "right": "one food in a recipe"}, {"left": "property", "right": "the house or land that someone owns"}, {"left": "alcohol", "right": "it is in beer and wine"}], "explanation": "My uncle grows fruit on his property and makes juice with it. He checks every ingredient, so no alcohol gets into the mixture."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "alcoholic", "right": "with wine or beer in it, for example"}, {"left": "powder", "right": "dry stuff like very small sand"}, {"left": "liquid", "right": "something you can pour", "type": "noun"}, {"left": "neat", "right": "clean and well arranged"}], "explanation": "Put the powder into a liquid that is not alcoholic, such as milk. Do it slowly, so the table stays neat."}
  ]
});
