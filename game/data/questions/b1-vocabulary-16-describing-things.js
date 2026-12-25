/* Questions: B1 Vocabulary, theme 16 Describing Things (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|16|mc|easy": [
    {"type": "mc", "prompt": "The baby's hand is ___ compared with her father's.", "options": ["tiny", "silent", "shiny", "spicy"], "explanation": "Tiny means very small."},
    {"type": "mc", "prompt": "The ___ tree was taller than our house.", "options": ["giant", "silent", "shiny", "calm"], "explanation": "Giant means very big.", "targetType": "adjective"},
    {"type": "mc", "prompt": "The movie was so ___ that I could not sleep after it.", "options": ["horrible", "pleasant", "frozen", "neat"], "explanation": "Horrible things frighten or upset us."},
    {"type": "mc", "prompt": "We had a ___ walk in the warm evening sun.", "options": ["pleasant", "horrible", "smooth", "spicy"], "explanation": "Pleasant means nice."},
    {"type": "mc", "prompt": "The old fish in the trash gave off an ___ smell, so bad that we held our noses.", "options": ["unpleasant", "impressive", "odd", "empty"], "explanation": "Unpleasant means not nice."},
    {"type": "mc", "prompt": "My new coins are so ___ that they look like silver mirrors.", "options": ["shiny", "rough", "frozen", "giant"], "explanation": "A shiny thing sends light back."},
    {"type": "mc", "prompt": "Be careful with that knife; it is very ___.", "options": ["sharp", "pleasant", "rough", "calm"], "explanation": "A sharp edge cuts easily."},
    {"type": "mc", "prompt": "Years in the sea made the glass so ___ that it felt like soap.", "options": ["smooth", "sharp", "giant", "calm"], "explanation": "Smooth is the opposite of rough."}
  ],
  "B1|vocabulary|16|mc|medium": [
    {"type": "mc", "prompt": "The new engine is very ___, so the boat can go fast.", "options": ["powerful", "practical", "private", "familiar"], "explanation": "A powerful engine is strong."},
    {"type": "mc", "prompt": "The size of the new bridge is really ___.", "options": ["impressive", "basic", "private", "shiny"], "explanation": "Something impressive makes you admire it."},
    {"type": "mc", "prompt": "This course teaches only the ___ rules of the game.", "options": ["basic", "complex", "powerful", "sudden"], "explanation": "Basic rules are the simplest ones."},
    {"type": "mc", "prompt": "The plan is too ___ to explain in one minute.", "options": ["complex", "basic", "familiar", "tiny"], "explanation": "Complex things have many parts."},
    {"type": "mc", "prompt": "A bag with many pockets is more ___ than a fancy one.", "options": ["practical", "impressive", "complex", "odd"], "explanation": "Practical things are useful."},
    {"type": "mc", "prompt": "Shorts are not ___ for a formal dinner.", "options": ["suitable", "familiar", "powerful", "giant"], "explanation": "Suitable means right for the situation."},
    {"type": "mc", "prompt": "Her face looks ___; have we met before?", "options": ["familiar", "private", "sudden", "powerful"], "explanation": "A familiar face is one that you know."},
    {"type": "mc", "prompt": "It is ___ that he has not come yet; he is never late.", "options": ["odd", "suitable", "practical", "frozen"], "explanation": "Odd means strange."}
  ],
  "B1|vocabulary|16|mc|hard": [
    {"type": "mc", "prompt": "Don't sit on the ___ of the table; it may tip over.", "options": ["edge", "spot", "nail", "tube"], "explanation": "The edge is the side of something."},
    {"type": "mc", "prompt": "The ___ of the lake was as even as glass.", "options": ["surface", "layer", "rope", "container"], "explanation": "The surface is the top."},
    {"type": "mc", "prompt": "The cake has a thick ___ of chocolate in the middle.", "options": ["layer", "substance", "tube", "dust"], "explanation": "A layer lies between others."},
    {"type": "mc", "prompt": "Water is a clear ___ that we drink every day.", "options": ["substance", "set", "surface", "sand"], "explanation": "A substance is a kind of material."},
    {"type": "mc", "prompt": "Where has all your ___ gone? The room looks empty.", "options": ["stuff", "layer", "ton", "rope"], "explanation": "Stuff means things."},
    {"type": "mc", "prompt": "Pour the ___ into the glass slowly.", "options": ["liquid", "leather", "surface", "edge"], "explanation": "You can only pour a liquid.", "targetType": "noun"},
    {"type": "mc", "prompt": "Ice is the ___ form of water.", "options": ["solid", "medium", "smooth", "sharp"], "explanation": "Ice is hard, not liquid.", "targetType": "adjective"},
    {"type": "mc", "prompt": "His belt and shoes are made of brown ___.", "options": ["leather", "liquid", "stuff", "tube"], "explanation": "Leather comes from animal skin."}
  ],
  "B1|vocabulary|16|mc|veryhard": [
    {"type": "mc", "prompt": "Please keep ___ while I take the photo.", "options": ["still", "used", "far", "rough"], "explanation": "Still means not moving."},
    {"type": "mc", "prompt": "We bought a ___ car, which was much cheaper than a new one.", "options": ["used", "proper", "liquid", "practical"], "explanation": "A used car had an owner before."},
    {"type": "mc", "prompt": "The shop is at the ___ end of the street.", "options": ["far", "still", "level", "fixed"], "explanation": "Far means a long way from you."},
    {"type": "mc", "prompt": "Put the table on ___ ground so that it does not fall over.", "options": ["level", "still", "used", "silent"], "explanation": "Level ground has no high or low parts."},
    {"type": "mc", "prompt": "You need ___ shoes for a long walk in the mountains.", "options": ["proper", "immediate", "far", "various"], "explanation": "Proper means right."},
    {"type": "mc", "prompt": "We pay a ___ price every month, so we know the cost.", "options": ["fixed", "sudden", "continuous", "various"], "explanation": "A fixed price does not change."},
    {"type": "mc", "prompt": "The broken pipe needed ___ repair, or the whole house would be flooded.", "options": ["immediate", "continuous", "various", "rare"], "explanation": "Immediate means at once."},
    {"type": "mc", "prompt": "The ___ noise from the road kept me up all night.", "options": ["continuous", "immediate", "indirect", "tiny"], "explanation": "A continuous noise never stops."}
  ],
  "B1|vocabulary|16|fill|easy": [
    {"type": "fill", "before": "The road was ", "after": ", so the car moved up and down all the way.", "answer": "rough", "bank": ["rough", "smooth", "pleasant"], "explanation": "A rough road is not even."},
    {"type": "fill", "before": "The library was ", "after": ", so I could study.", "answer": "silent", "bank": ["silent", "horrible", "tiny"], "explanation": "A silent place has no sound."},
    {"type": "fill", "before": "My new shoes are one size too small, so they feel very ", "after": ".", "answer": "uncomfortable", "bank": ["uncomfortable", "rough", "smooth"], "explanation": "Uncomfortable shoes hurt you."},
    {"type": "fill", "before": "Her room is always ", "after": "; every book is on the shelf.", "answer": "neat", "bank": ["neat", "rare", "spicy"], "explanation": "A neat room is in order."},
    {"type": "fill", "before": "Put the rest of the rice in a plastic ", "after": " and close it well.", "answer": "container", "bank": ["container", "bell", "alarm"], "explanation": "A container holds food."},
    {"type": "fill", "before": "I pressed the ", "after": " of cream to get the last bit.", "answer": "tube", "bank": ["tube", "tent", "announcement"], "explanation": "A tube is a soft container."},
    {"type": "fill", "before": "We saw a ", "after": " insect, no bigger than a grain of salt.", "answer": "tiny", "bank": ["tiny", "giant", "neat"], "explanation": "Tiny means very small."},
    {"type": "fill", "before": "There was a ", "after": " vegetable outside the shop, bigger than a dog.", "answer": "giant", "bank": ["giant", "shiny", "solid"], "explanation": "Giant means very big.", "targetType": "adjective"}
  ],
  "B1|vocabulary|16|fill|medium": [
    {"type": "fill", "before": "These bears are ", "after": " animals, so few people see them in the wild.", "answer": "rare", "bank": ["rare", "frozen", "sudden"], "explanation": "Rare things are not often seen."},
    {"type": "fill", "before": "This is a ", "after": " garden; please do not walk in it.", "answer": "private", "bank": ["private", "suitable", "sharp"], "explanation": "A private place belongs to someone."},
    {"type": "fill", "before": "We heard a ", "after": " noise and everyone turned around.", "answer": "sudden", "bank": ["sudden", "practical", "silent"], "explanation": "A sudden noise comes without warning."},
    {"type": "fill", "before": "Do you want a small, ", "after": " or large coffee?", "answer": "medium", "bank": ["medium", "complex", "tiny"], "explanation": "Medium is between small and large."},
    {"type": "fill", "before": "We need to know the ", "after": " of the table before we buy a cloth.", "answer": "length", "bank": ["length", "ambition", "container"], "explanation": "Length is how long something is."},
    {"type": "fill", "before": "That is a very ", "after": " engine for such a small boat.", "answer": "powerful", "bank": ["powerful", "odd", "sharp"], "explanation": "Powerful means very strong."},
    {"type": "fill", "before": "Her speech was really ", "after": "; everyone stood up to show they liked it.", "answer": "impressive", "bank": ["impressive", "basic", "private"], "explanation": "Impressive speeches make people admire the speaker."},
    {"type": "fill", "before": "She only knows ", "after": " English, so she needs more lessons.", "answer": "basic", "bank": ["basic", "complex", "calm"], "explanation": "Basic knowledge is the first part."}
  ],
  "B1|vocabulary|16|fill|hard": [
    {"type": "fill", "before": "They tied the boat to the post with a thick ", "after": ".", "answer": "rope", "bank": ["rope", "ton", "set", "grain"], "explanation": "A rope is a strong string."},
    {"type": "fill", "before": "The elephant weighs more than a ", "after": ".", "answer": "ton", "bank": ["ton", "length", "spot", "level"], "explanation": "A ton is a very heavy weight."},
    {"type": "fill", "before": "I bought a ", "after": " of six cups and plates.", "answer": "set", "bank": ["set", "surface", "length", "powder"], "explanation": "A set is a group that belongs together.", "targetType": "noun"},
    {"type": "fill", "before": "You have got a dark ", "after": " on your white shirt.", "answer": "spot", "bank": ["spot", "ton", "edge", "length"], "explanation": "A spot is a small mark."},
    {"type": "fill", "before": "In winter, the hills are ", "after": " in snow.", "answer": "covered", "bank": ["covered", "fixed", "still", "level"], "explanation": "Something covered has a layer on it."},
    {"type": "fill", "before": "She ran her finger along the ", "after": " of the paper and cut herself.", "answer": "edge", "bank": ["edge", "surface", "spot", "container"], "explanation": "The edge is the thin side."},
    {"type": "fill", "before": "The mirror has a smooth, clear ", "after": ".", "answer": "surface", "bank": ["surface", "layer", "tube", "rope"], "explanation": "The surface is the outside."},
    {"type": "fill", "before": "The old books, which nobody has opened for years, have a thick ", "after": " of dust.", "answer": "layer", "bank": ["layer", "string", "ton", "set"], "explanation": "A layer lies on top."}
  ],
  "B1|vocabulary|16|fill|veryhard": [
    {"type": "fill", "before": "We took a long, ", "after": " route, so the journey was longer.", "answer": "indirect", "bank": ["indirect", "immediate", "proper", "continuous"], "explanation": "An indirect route is not straight."},
    {"type": "fill", "before": "The shop sells ", "after": " kinds of cheese from many countries.", "answer": "various", "bank": ["various", "indirect", "fixed", "sudden"], "explanation": "Various means several different kinds."},
    {"type": "fill", "before": "A mirror can ", "after": " light back into the room.", "answer": "reflect", "bank": ["reflect", "cover", "explore", "admire"], "explanation": "To reflect light is to send it back."},
    {"type": "fill", "before": "Give the door a gentle ", "after": ", and it will open away from you.", "answer": "push", "bank": ["push", "pull", "spot", "edge"], "explanation": "A push moves a thing away."},
    {"type": "fill", "before": "With one strong ", "after": ", he moved the heavy box toward himself.", "answer": "pull", "bank": ["pull", "push", "spot", "layer"], "explanation": "A pull moves a thing toward you."},
    {"type": "fill", "before": "Stay ", "after": " until the nurse finishes.", "answer": "still", "bank": ["still", "used", "far", "rare"], "explanation": "Still means not moving."},
    {"type": "fill", "before": "All our furniture is ", "after": ", since we bought it from another family.", "answer": "used", "bank": ["used", "still", "far", "level"], "explanation": "Used means not new."},
    {"type": "fill", "before": "Our house is on the ", "after": " side of the river.", "answer": "far", "bank": ["far", "fixed", "proper", "level"], "explanation": "The far side is the other side."}
  ],
  "B1|vocabulary|16|tf|easy": [
    {"type": "tf", "prompt": "A horrible smell is one that makes you happy.", "answer": false, "target": "horrible", "explanation": "Horrible things are very bad."},
    {"type": "tf", "prompt": "A pleasant day is a nice day.", "answer": true, "target": "pleasant", "explanation": "Pleasant means nice."},
    {"type": "tf", "prompt": "An unpleasant taste is very nice.", "answer": false, "target": "unpleasant", "explanation": "Unpleasant means not nice."},
    {"type": "tf", "prompt": "A shiny floor can reflect the lamps in the room.", "answer": true, "target": "shiny", "explanation": "Shiny things send light back."},
    {"type": "tf", "prompt": "A sharp knife can cut bread.", "answer": true, "target": "sharp", "explanation": "Sharp things cut."},
    {"type": "tf", "prompt": "A smooth stone feels like broken glass.", "answer": false, "target": "smooth", "explanation": "Smooth stones feel soft and even."},
    {"type": "tf", "prompt": "A rough road is completely even and soft.", "answer": false, "target": "rough", "explanation": "Rough roads are not even."},
    {"type": "tf", "prompt": "A silent room has no noise.", "answer": true, "target": "silent", "explanation": "Silent means no sound."}
  ],
  "B1|vocabulary|16|tf|medium": [
    {"type": "tf", "prompt": "A complex problem has many parts.", "answer": true, "target": "complex", "explanation": "Complex things are not simple."},
    {"type": "tf", "prompt": "A practical present is useful in daily life.", "answer": true, "target": "practical", "explanation": "Practical things help us."},
    {"type": "tf", "prompt": "A suitable dress is a dress that is wrong for the day.", "answer": false, "target": "suitable", "explanation": "Suitable means right."},
    {"type": "tf", "prompt": "A familiar song is one that you have never heard.", "answer": false, "target": "familiar", "explanation": "Familiar means well known."},
    {"type": "tf", "prompt": "An odd sound is a strange one.", "answer": true, "target": "odd", "explanation": "Odd means strange."},
    {"type": "tf", "prompt": "A rare bird can be seen in every street.", "answer": false, "target": "rare", "explanation": "Rare birds are not often seen."},
    {"type": "tf", "prompt": "A private letter is for everyone to read.", "answer": false, "target": "private", "explanation": "Private things are only for some people."},
    {"type": "tf", "prompt": "A sudden storm begins with no warning.", "answer": true, "target": "sudden", "explanation": "Sudden things happen quickly."}
  ],
  "B1|vocabulary|16|tf|hard": [
    {"type": "tf", "prompt": "A substance can be a liquid or a solid.", "answer": true, "target": "substance", "explanation": "Water and salt are substances."},
    {"type": "tf", "prompt": "Stuff is a word for one special tool in a kitchen.", "answer": false, "target": "stuff", "explanation": "Stuff means things in general."},
    {"type": "tf", "prompt": "Water is a liquid at room temperature.", "answer": true, "target": "liquid", "explanation": "You can pour water.", "targetType": "noun"},
    {"type": "tf", "prompt": "A solid object can be poured like milk.", "answer": false, "target": "solid", "explanation": "Solid things keep their shape.", "targetType": "adjective"},
    {"type": "tf", "prompt": "Leather is made from the leaves of a tree.", "answer": false, "target": "leather", "explanation": "Leather comes from animal skin."},
    {"type": "tf", "prompt": "A rope can be used to tie things.", "answer": true, "target": "rope", "explanation": "Ropes tie things."},
    {"type": "tf", "prompt": "A ton is lighter than a small book.", "answer": false, "target": "ton", "explanation": "A ton is a very heavy weight."},
    {"type": "tf", "prompt": "A set is a group of things that go together.", "answer": true, "target": "set", "explanation": "Sets belong together.", "targetType": "noun"}
  ],
  "B1|vocabulary|16|tf|veryhard": [
    {"type": "tf", "prompt": "If something is level, one end is much higher than the other.", "answer": false, "target": "level", "explanation": "Level things have no high or low parts."},
    {"type": "tf", "prompt": "A proper answer is a wrong answer.", "answer": false, "target": "proper", "explanation": "Proper means right."},
    {"type": "tf", "prompt": "A fixed time can change at any moment.", "answer": false, "target": "fixed", "explanation": "A fixed time does not change."},
    {"type": "tf", "prompt": "An immediate answer comes at once.", "answer": true, "target": "immediate", "explanation": "Immediate means now."},
    {"type": "tf", "prompt": "A continuous line has no breaks.", "answer": true, "target": "continuous", "explanation": "Continuous means without a break."},
    {"type": "tf", "prompt": "An indirect flight stops somewhere before it arrives.", "answer": true, "target": "indirect", "explanation": "Indirect means not straight."},
    {"type": "tf", "prompt": "Various means all of the same one kind.", "answer": false, "target": "various", "explanation": "Various means different kinds."},
    {"type": "tf", "prompt": "Mirrors can reflect light.", "answer": true, "target": "reflect", "explanation": "Mirrors send light back."}
  ],
  "B1|vocabulary|16|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "uncomfortable", "right": "like shoes that are too small"}, {"left": "neat", "right": "with everything in its place"}, {"left": "container", "right": "a box or bottle for food"}, {"left": "tube", "right": "you press cream out of it"}], "explanation": "My bag is always neat: the food is in a container, and the cream is in a tube. But when the bag is full, it is uncomfortable to carry."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "tiny", "right": "like a grain of sand"}, {"left": "giant", "right": "as big as a mountain", "type": "adjective"}, {"left": "horrible", "right": "so bad that you feel sick or afraid"}, {"left": "pleasant", "right": "like a warm, quiet evening"}], "explanation": "A tiny mouse and a giant dog look funny together: pleasant for us, horrible for the mouse."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "unpleasant", "right": "like a bad smell"}, {"left": "shiny", "right": "like new silver"}, {"left": "sharp", "right": "like a good knife"}, {"left": "smooth", "right": "like a baby's skin"}], "explanation": "That shiny knife is very sharp, and a cut from it is unpleasant. Hold it by the smooth wooden part."}
  ],
  "B1|vocabulary|16|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "medium", "right": "not big, not small"}, {"left": "length", "right": "what you measure from one end to the other"}, {"left": "powerful", "right": "like a very strong engine"}, {"left": "impressive", "right": "so good that you say \"wow\""}], "explanation": "This car is only medium in length, but its powerful engine is impressive."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "basic", "right": "simple, the first things you learn"}, {"left": "complex", "right": "with many parts that work together"}, {"left": "practical", "right": "useful, not just nice to look at"}, {"left": "suitable", "right": "right for the job"}], "explanation": "A basic design is often more practical and suitable than a complex one."}
  ],
  "B1|vocabulary|16|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "spot", "right": "a small mark on a shirt"}, {"left": "covered", "right": "with something on top"}, {"left": "edge", "right": "the side of a table"}, {"left": "surface", "right": "the top of a lake"}], "explanation": "The table was covered with a cloth, but there was a spot on its surface near the edge."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "layer", "right": "like one level of a cake"}, {"left": "substance", "right": "a material, such as salt or metal"}, {"left": "stuff", "right": "things in general, like the things in a bag"}, {"left": "liquid", "right": "something wet that you can pour", "type": "noun"}], "explanation": "Under a layer of old stuff, he found a bottle with a green liquid. Nobody knew what the substance was."}
  ],
  "B1|vocabulary|16|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "pull", "right": "what you do to open a door toward you"}, {"left": "push", "right": "what you do to move a chair away"}, {"left": "still", "right": "not moving at all"}, {"left": "used", "right": "not new"}], "explanation": "Our used cupboard stayed still. I gave it a pull while Dad gave it a push, but it did not move."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "far", "right": "on the other side, not near you"}, {"left": "level", "right": "even, like a table"}, {"left": "proper", "right": "like real meals at a table, not snacks in bed"}, {"left": "fixed", "right": "the same every time"}], "explanation": "The shop at the far end of the street has fixed prices, a level floor and proper seats."}
  ]
});
