/* Questions: B1 Vocabulary, theme 4 Clothes and Appearance (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|4|mc|easy": [
    {"type": "mc", "prompt": "It was very sunny, so he put on a ___ to keep the sun out of his eyes.", "options": ["cap", "label", "pin", "coat"], "explanation": "A cap is a hat that keeps the sun out of your eyes."},
    {"type": "mc", "prompt": "My right hand is cold because I have lost one ___.", "options": ["glove", "cap", "jacket", "attitude"], "explanation": "A glove is the thing that covers one hand."},
    {"type": "mc", "prompt": "That blue color will really ___ you. You should wear it more often.", "options": ["suit", "attach", "pour", "fasten"], "explanation": "When a color suits you, you look good in it.", "target": "suit"},
    {"type": "mc", "prompt": "This T-shirt is made of ___, which comes from a plant.", "options": ["cotton", "wool", "powder", "mud"], "explanation": "Cotton is a material from a plant."},
    {"type": "mc", "prompt": "His shoes and belt are made of real ___ from a cow.", "options": ["leather", "cotton", "dust", "soil"], "explanation": "Leather is made from animal skin."},
    {"type": "mc", "prompt": "My grandmother made me a warm sweater from the ___ of her sheep.", "options": ["wool", "leather", "flour", "grain"], "explanation": "Wool comes from sheep."},
    {"type": "mc", "prompt": "These jeans are too ___. I can't even sit down in them.", "options": ["tight", "ugly", "pale", "shiny"], "explanation": "Tight clothes are very close to your body."},
    {"type": "mc", "prompt": "Wait a minute! I'm not ___ yet; I'm still in my night clothes.", "options": ["dressed", "frozen", "cream", "shiny"], "explanation": "Dressed means that you have your clothes on."}
  ],
  "B1|vocabulary|4|mc|medium": [
    {"type": "mc", "prompt": "People travel to the island to enjoy the ___ of its beaches.", "options": ["beauty", "lip", "chain", "trend"], "explanation": "The beauty of a place is how nice it looks."},
    {"type": "mc", "prompt": "The old building was so ___ that nobody wanted to take a photo of it.", "options": ["ugly", "smooth", "cream", "dressed"], "explanation": "Something ugly is not nice to look at."},
    {"type": "mc", "prompt": "After the sea washed it for many years, the stone felt very ___.", "options": ["smooth", "ugly", "cream", "rough"], "explanation": "A smooth stone has nothing rough on it."},
    {"type": "mc", "prompt": "You look very ___. Are you feeling sick?", "options": ["pale", "dressed", "cream", "neat"], "explanation": "A pale face has little color and can be a sign of feeling sick."},
    {"type": "mc", "prompt": "I have cut my ___, so it hurts when I drink.", "options": ["lip", "chest", "toe", "muscle"], "explanation": "Your lips are the soft edges of your mouth."},
    {"type": "mc", "prompt": "His writing is so ___ that every word is easy to read.", "options": ["neat", "tiny", "ugly", "calm"], "explanation": "Neat writing is clear and careful."},
    {"type": "mc", "prompt": "She wore a ___ dress, almost white but a little yellow.", "options": ["cream", "tight", "smooth", "formal"], "explanation": "Cream is a color between white and light yellow."},
    {"type": "mc", "prompt": "The children drew the picture with ___ pencils: red, green and blue.", "options": ["colored", "odd", "familiar", "rare"], "explanation": "Colored pencils draw in different colors."}
  ],
  "B1|vocabulary|4|mc|hard": [
    {"type": "mc", "prompt": "For the play, Tom wore a lion ___ that covered his whole body.", "options": ["costume", "glove", "cap", "brand"], "explanation": "A costume makes you look like someone or something else."},
    {"type": "mc", "prompt": "Pack clean socks and ___ for each day of the trip.", "options": ["underwear", "costume", "glove", "wool"], "explanation": "Underwear is what you wear next to your skin."},
    {"type": "mc", "prompt": "To put the button back on his shirt, Dad needs a ___.", "options": ["needle", "chain", "nail", "ring"], "explanation": "You use a needle to fix clothes."},
    {"type": "mc", "prompt": "She used a ___ to hold the two pieces together before the dress was fixed.", "options": ["pin", "cap", "ring", "diamond"], "explanation": "A pin keeps cloth in place for a short time.", "targetType": "noun"},
    {"type": "mc", "prompt": "We need two meters of blue ___ to make the new curtains.", "options": ["cloth", "needle", "chain", "layer"], "explanation": "Cloth is the material that you use to make clothes."},
    {"type": "mc", "prompt": "My black sweater was covered in the soft ___ of our cat.", "options": ["fur", "cloth", "leather", "cotton"], "explanation": "Fur is the thick hair on animals."},
    {"type": "mc", "prompt": "The ___ inside the shirt says that you should wash it in cold water.", "options": ["label", "pin", "chain", "rope"], "explanation": "A label gives information about a product.", "targetType": "noun"},
    {"type": "mc", "prompt": "It's cold outside, so ___ all the buttons on your coat.", "options": ["fasten", "suit", "fold", "pour"], "explanation": "To fasten a coat is to close it."}
  ],
  "B1|vocabulary|4|mc|veryhard": [
    {"type": "mc", "prompt": "He gave her a ring with a small, clear ___ that is hard and costs a lot.", "options": ["diamond", "coal", "shell", "bubble"], "explanation": "A diamond is a very expensive clear stone."},
    {"type": "mc", "prompt": "She wears a thin gold ___, made of many small rings, around her neck.", "options": ["chain", "string", "rope", "frame"], "explanation": "A chain is made of small rings joined together."},
    {"type": "mc", "prompt": "Which ___ of sneakers do you usually buy?", "options": ["brand", "trend", "fur", "beauty"], "explanation": "A brand is the company name of a product.", "targetType": "noun"},
    {"type": "mc", "prompt": "Their ___ phone, which came out only yesterday, is the newest one they have made.", "options": ["latest", "old-fashioned", "formal", "uncomfortable"], "explanation": "The latest thing is the newest one."},
    {"type": "mc", "prompt": "We ate at a ___ restaurant with silver forks and white flowers on the tables.", "options": ["fancy", "latest", "tight", "dressed"], "explanation": "A fancy place is special and often expensive."},
    {"type": "mc", "prompt": "Short hair for men is a ___ that started to grow last summer.", "options": ["trend", "brand", "beauty", "lip"], "explanation": "A trend is a style that more and more people follow."},
    {"type": "mc", "prompt": "Big sunglasses are very ___ this year, so you see them everywhere.", "options": ["fashionable", "old-fashioned", "latest", "practical"], "explanation": "Something fashionable is popular now."},
    {"type": "mc", "prompt": "My grandfather's black telephone, which he still uses, looks ___ next to modern phones.", "options": ["old-fashioned", "fashionable", "popular", "colored"], "explanation": "Old-fashioned things are from a past time."}
  ],
  "B1|vocabulary|4|fill|easy": [
    {"type": "fill", "before": "My brother always wears a baseball ", "after": " backward.", "answer": "cap", "bank": ["cap", "glove", "pin"], "explanation": "A baseball cap is a hat with a hard part at the front."},
    {"type": "fill", "before": "I can't find my left ", "after": ", so one hand is still cold.", "answer": "glove", "bank": ["glove", "announcement", "ambition"], "explanation": "You wear a glove on your hand."},
    {"type": "fill", "before": "Try the red jacket; I think it will ", "after": " you.", "answer": "suit", "bank": ["suit", "fasten", "fold"], "explanation": "A jacket that suits you looks good on you."},
    {"type": "fill", "before": "In hot weather, a light ", "after": " shirt feels cool on your skin.", "answer": "cotton", "bank": ["cotton", "wool", "dust"], "explanation": "Cotton is light and cool."},
    {"type": "fill", "before": "She carries her books in a brown ", "after": " bag made from cow skin.", "answer": "leather", "bank": ["leather", "cotton", "powder"], "explanation": "Leather comes from animal skin."},
    {"type": "fill", "before": "These warm socks are made of ", "after": " from sheep.", "answer": "wool", "bank": ["wool", "leather", "sand"], "explanation": "Sheep give us wool."},
    {"type": "fill", "before": "My shoes are very ", "after": " and they hurt my feet.", "answer": "tight", "bank": ["tight", "spicy", "colored"], "explanation": "Tight shoes press on your feet."},
    {"type": "fill", "before": "Please get ", "after": " quickly; the bus comes in ten minutes.", "answer": "dressed", "bank": ["dressed", "silent", "neat"], "explanation": "Get dressed means put your clothes on."}
  ],
  "B1|vocabulary|4|fill|medium": [
    {"type": "fill", "before": "The painter wanted to show the ", "after": " of the mountains at sunrise.", "answer": "beauty", "bank": ["beauty", "lip", "label"], "explanation": "Beauty is what makes something lovely to see."},
    {"type": "fill", "before": "It was a gray, ", "after": " building with broken windows.", "answer": "ugly", "bank": ["ugly", "rare", "sharp"], "explanation": "An ugly building is not nice to look at."},
    {"type": "fill", "before": "Use this cream if you want soft, ", "after": " skin.", "answer": "smooth", "bank": ["smooth", "familiar", "odd"], "explanation": "Smooth skin is soft and not rough."},
    {"type": "fill", "before": "He went ", "after": " when he heard the bad news.", "answer": "pale", "bank": ["pale", "giant", "neat"], "explanation": "People can go pale when they get bad news."},
    {"type": "fill", "before": "She put one finger on her bottom ", "after": " and thought about the question.", "answer": "lip", "bank": ["lip", "label", "alarm"], "explanation": "You have a top and a bottom lip."},
    {"type": "fill", "before": "Her room, where every book is kept on the shelf, is always ", "after": ".", "answer": "neat", "bank": ["neat", "odd", "giant"], "explanation": "A neat room has everything in its place."},
    {"type": "fill", "before": "They painted the walls a soft ", "after": " color, not pure white.", "answer": "cream", "bank": ["cream", "tight", "odd"], "explanation": "Cream walls are a little yellow."},
    {"type": "fill", "before": "We made a card from ", "after": " paper: pink, green and orange.", "answer": "colored", "bank": ["colored", "calm", "frozen"], "explanation": "Colored paper is not white."}
  ],
  "B1|vocabulary|4|fill|hard": [
    {"type": "fill", "before": "At the party, my friend wore a full pirate ", "after": ".", "answer": "costume", "bank": ["costume", "button", "ring", "string"], "explanation": "A pirate costume makes you look like a pirate."},
    {"type": "fill", "before": "In winter, I put on warm ", "after": " first, and then my shirt and pants.", "answer": "underwear", "bank": ["underwear", "fur", "cloth", "paper"], "explanation": "Underwear is the clothes next to your skin."},
    {"type": "fill", "before": "It is hard to see the very small hole at one end of the ", "after": ".", "answer": "needle", "bank": ["needle", "button", "ring", "nail"], "explanation": "A needle has a small hole at one end."},
    {"type": "fill", "before": "Be careful! There is still a sharp ", "after": " in the new shirt.", "answer": "pin", "bank": ["pin", "cloth", "string", "button"], "explanation": "New shirts often have pins in them.", "targetType": "noun"},
    {"type": "fill", "before": "This red ", "after": " is soft, so it will be good for a summer dress.", "answer": "cloth", "bank": ["cloth", "string", "nail", "diamond"], "explanation": "Dresses are made from cloth."},
    {"type": "fill", "before": "In winter, the rabbit grows thick white ", "after": ".", "answer": "fur", "bank": ["fur", "cloth", "plastic", "cotton"], "explanation": "Fur keeps animals warm."},
    {"type": "fill", "before": "Read the ", "after": " on the bottle before you use it.", "answer": "label", "bank": ["label", "pin", "costume", "nail"], "explanation": "The label tells you how to use a product.", "targetType": "noun"},
    {"type": "fill", "before": "Please ", "after": " your seat belt before we start to drive.", "answer": "fasten", "bank": ["fasten", "suit", "fry", "hang"], "explanation": "You fasten a seat belt to close it."}
  ],
  "B1|vocabulary|4|fill|veryhard": [
    {"type": "fill", "before": "In the middle of the queen's crown there was a huge ", "after": " that shone like a star.", "answer": "diamond", "bank": ["diamond", "brand", "button", "layer"], "explanation": "A diamond shines brightly."},
    {"type": "fill", "before": "The key hangs from a metal ", "after": " on his belt.", "answer": "chain", "bank": ["chain", "trend", "diamond", "brand"], "explanation": "A chain is a line of metal rings."},
    {"type": "fill", "before": "I don't care about the ", "after": " on a T-shirt; I only look at the price.", "answer": "brand", "bank": ["brand", "leather", "needle", "wool"], "explanation": "A brand is the name of the maker.", "targetType": "noun"},
    {"type": "fill", "before": "Our website always has the ", "after": " news, only minutes after each game.", "answer": "latest", "bank": ["latest", "old-fashioned", "former", "previous"], "explanation": "The latest news is the newest news."},
    {"type": "fill", "before": "We don't need a ", "after": " dinner; a simple meal at home is fine.", "answer": "fancy", "bank": ["fancy", "latest", "colored", "pale"], "explanation": "A fancy dinner is the opposite of a simple one."},
    {"type": "fill", "before": "Wearing sneakers with a suit is a new ", "after": " among young office workers.", "answer": "trend", "bank": ["trend", "diamond", "costume", "layer"], "explanation": "A trend is a new way that many people follow."},
    {"type": "fill", "before": "This shop sells ", "after": " clothes that all the young people want right now.", "answer": "fashionable", "bank": ["fashionable", "old-fashioned", "pale", "dressed"], "explanation": "Fashionable clothes are popular now."},
    {"type": "fill", "before": "Some people think that writing letters by hand is ", "after": ".", "answer": "old-fashioned", "bank": ["old-fashioned", "fashionable", "latest", "colored"], "explanation": "Old-fashioned habits belong to the past."}
  ],
  "B1|vocabulary|4|tf|easy": [
    {"type": "tf", "prompt": "A cap is something that you wear on your feet.", "answer": false, "target": "cap", "explanation": "You wear a cap on your head."},
    {"type": "tf", "prompt": "People often wear gloves when their hands are cold.", "answer": true, "target": "glove", "explanation": "Gloves keep your hands warm."},
    {"type": "tf", "prompt": "If a dress suits you, it looks very bad on you.", "answer": false, "target": "suit", "explanation": "If a dress suits you, it looks good on you."},
    {"type": "tf", "prompt": "Cotton is a kind of metal that we get from under the ground.", "answer": false, "target": "cotton", "explanation": "Cotton is a soft material from a plant."},
    {"type": "tf", "prompt": "Shoes can be made of leather.", "answer": true, "target": "leather", "explanation": "Leather is strong and good for shoes."},
    {"type": "tf", "prompt": "Wool can keep you warm in winter.", "answer": true, "target": "wool", "explanation": "Wool clothes are warm."},
    {"type": "tf", "prompt": "Tight clothes are very big on your body.", "answer": false, "target": "tight", "explanation": "Tight clothes are very close to your body."},
    {"type": "tf", "prompt": "A person who is dressed is wearing clothes.", "answer": true, "target": "dressed", "explanation": "Dressed means with clothes on."}
  ],
  "B1|vocabulary|4|tf|medium": [
    {"type": "tf", "prompt": "People often take photos of places because of their beauty.", "answer": true, "target": "beauty", "explanation": "Beauty makes us want to look at something."},
    {"type": "tf", "prompt": "Something ugly is very nice to look at.", "answer": false, "target": "ugly", "explanation": "Ugly is the opposite of beautiful."},
    {"type": "tf", "prompt": "A smooth table feels rough when you touch it.", "answer": false, "target": "smooth", "explanation": "Smooth is the opposite of rough."},
    {"type": "tf", "prompt": "A person who is pale has less color in their face than usual.", "answer": true, "target": "pale", "explanation": "A pale face looks white."},
    {"type": "tf", "prompt": "Your lips are the soft parts at the end of your fingers.", "answer": false, "target": "lip", "explanation": "Your lips are around your mouth."},
    {"type": "tf", "prompt": "A neat desk has papers and cups all over it.", "answer": false, "target": "neat", "explanation": "A neat desk is clean and in order."},
    {"type": "tf", "prompt": "The color cream is close to white.", "answer": true, "target": "cream", "explanation": "Cream is white with a little yellow."},
    {"type": "tf", "prompt": "You can draw a blue sky with colored pencils.", "answer": true, "target": "colored", "explanation": "Colored pencils have different colors."}
  ],
  "B1|vocabulary|4|tf|hard": [
    {"type": "tf", "prompt": "An actor can wear a costume to look like a king.", "answer": true, "target": "costume", "explanation": "A costume helps you look like another person."},
    {"type": "tf", "prompt": "Underwear is the thick clothing that you wear over your coat.", "answer": false, "target": "underwear", "explanation": "Underwear is worn under your other clothes."},
    {"type": "tf", "prompt": "You use a needle to cut cloth into two pieces.", "answer": false, "target": "needle", "explanation": "A needle is used to join cloth, not to cut it."},
    {"type": "tf", "prompt": "A pin has a sharp point, so you should be careful with it.", "answer": true, "target": "pin", "explanation": "A pin can hurt your finger.", "targetType": "noun"},
    {"type": "tf", "prompt": "Cloth can be used to make shirts and curtains.", "answer": true, "target": "cloth", "explanation": "Cloth is a material for clothes and other things."},
    {"type": "tf", "prompt": "Fur is the hard outside part of a fish.", "answer": false, "target": "fur", "explanation": "Fur is the soft hair of some animals."},
    {"type": "tf", "prompt": "A label can tell you the price or the size of something.", "answer": true, "target": "label", "explanation": "Labels give information.", "targetType": "noun"},
    {"type": "tf", "prompt": "When you fasten your bag, you open it and take everything out.", "answer": false, "target": "fasten", "explanation": "To fasten something is to close it."}
  ],
  "B1|vocabulary|4|tf|veryhard": [
    {"type": "tf", "prompt": "A diamond is a very soft stone that breaks easily.", "answer": false, "target": "diamond", "explanation": "A diamond is one of the hardest stones."},
    {"type": "tf", "prompt": "A chain is made of many parts that are joined one after another.", "answer": true, "target": "chain", "explanation": "The rings of a chain are joined together."},
    {"type": "tf", "prompt": "A brand is the color that a company paints its buildings.", "answer": false, "target": "brand", "explanation": "A brand is the name under which a company sells things.", "targetType": "noun"},
    {"type": "tf", "prompt": "The latest model of a car is the oldest one that you can find.", "answer": false, "target": "latest", "explanation": "The latest model is the newest one."},
    {"type": "tf", "prompt": "A fancy hotel is usually more expensive than a simple one.", "answer": true, "target": "fancy", "explanation": "Fancy places often cost more."},
    {"type": "tf", "prompt": "A trend is something that many people start to do or wear.", "answer": true, "target": "trend", "explanation": "A trend spreads among many people."},
    {"type": "tf", "prompt": "Fashionable clothes are clothes that people stopped wearing long ago.", "answer": false, "target": "fashionable", "explanation": "Fashionable clothes are popular now."},
    {"type": "tf", "prompt": "An old-fashioned idea comes from an earlier time.", "answer": true, "target": "old-fashioned", "explanation": "Old-fashioned means not modern."}
  ],
  "B1|vocabulary|4|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "cap", "right": "you wear it on your head on a sunny day"}, {"left": "glove", "right": "it keeps your hand and fingers warm"}, {"left": "suit", "right": "to look nice on a person"}, {"left": "cotton", "right": "material from a plant, often used for T-shirts"}], "explanation": "That cotton cap really does suit you! Now find your other glove, and we can go out."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "leather", "right": "animal skin used for belts and shoes"}, {"left": "wool", "right": "material from sheep for warm sweaters"}, {"left": "tight", "right": "so small that it is hard to move in"}, {"left": "dressed", "right": "with your clothes on"}], "explanation": "Dad got dressed in a wool sweater, but his leather pants were very tight."}
  ],
  "B1|vocabulary|4|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "beauty", "right": "what makes people stop to look at a flower"}, {"left": "ugly", "right": "making you want to look away"}, {"left": "smooth", "right": "like a baby's skin when you touch it"}, {"left": "pale", "right": "looking white in the face, for example when you feel sick"}], "explanation": "The old picture was not ugly: the smooth, pale face in it had a quiet beauty."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "lip", "right": "you have a top one and a bottom one around your mouth"}, {"left": "neat", "right": "clean and well arranged"}, {"left": "cream", "right": "like milk with a little yellow in it"}, {"left": "colored", "right": "like pencils that draw in red, blue and green"}], "explanation": "With her colored pencils, she drew a neat face with cream skin and a red top lip."}
  ],
  "B1|vocabulary|4|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "costume", "right": "what an actor wears on the stage"}, {"left": "underwear", "right": "what you put on before your other clothes"}, {"left": "needle", "right": "you use it to put a button back on"}, {"left": "pin", "right": "it holds two pieces of cloth together for a short time", "type": "noun"}], "explanation": "The actor was wearing warm underwear under his costume. A button fell off, so we used a pin first and a needle later."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "cloth", "right": "you cut it to make a dress"}, {"left": "fur", "right": "it keeps a bear warm"}, {"left": "label", "right": "it tells you the size of a shirt", "type": "noun"}, {"left": "fasten", "right": "to close a belt or buttons"}], "explanation": "The coat is made of soft cloth, with fur around the neck. Read the label, and then fasten the buttons."}
  ],
  "B1|vocabulary|4|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "diamond", "right": "a bright stone often seen on a ring"}, {"left": "chain", "right": "joined metal rings, often worn around the neck"}, {"left": "brand", "right": "the company name on your sneakers", "type": "noun"}, {"left": "latest", "right": "the most recent one"}], "explanation": "Her latest present is a gold chain with a small diamond, from a famous brand."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "fancy", "right": "like a cake with gold flowers on it, not a simple one"}, {"left": "trend", "right": "a new idea in clothes that many people start to follow"}, {"left": "fashionable", "right": "in style now"}, {"left": "old-fashioned", "right": "from your grandparents' time, not modern"}], "explanation": "Big fancy hats were fashionable when my grandmother was young. Now they look old-fashioned, but the trend may come back."}
  ]
});
