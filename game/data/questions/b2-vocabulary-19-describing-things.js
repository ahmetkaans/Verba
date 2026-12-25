/* Questions: B2 Vocabulary, theme 19 Describing Things (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B2|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B2|vocabulary|19|mc|easy": [
    {"type": "mc", "prompt": "After the storm, the bike wheel was ___, so it could not turn.", "options": ["bent", "smooth", "massive", "shallow"], "explanation": "Not straight is bent."},
    {"type": "mc", "prompt": "Every time you touch it, the table moves, because one leg is ___.", "options": ["loose", "huge", "convincing", "eager"], "explanation": "Not firmly fixed is loose."},
    {"type": "mc", "prompt": "The tree was ___ inside, and a family of birds lived in the empty space.", "options": ["hollow", "shallow", "visible", "tiny"], "explanation": "Empty inside is hollow."},
    {"type": "mc", "prompt": "We got tired quickly on the ___ road up the hill, so we stopped to rest.", "options": ["steep", "deep", "inner", "super"], "explanation": "Rising quickly is steep."},
    {"type": "mc", "prompt": "The knife is so ___ that it cannot cut even a soft tomato.", "options": ["dull", "strong", "impatient", "sincere"], "explanation": "Not sharp or bright is dull."},
    {"type": "mc", "prompt": "At this beach, the water is ___, so small children can play there.", "options": ["shallow", "dull", "super", "ambitious"], "explanation": "Not deep is shallow."},
    {"type": "mc", "prompt": "Her new T-shirt is ___, without any picture or words on it.", "options": ["plain", "rough", "distant", "visible"], "explanation": "Simple, without decoration, is plain."},
    {"type": "mc", "prompt": "I must climb on a chair, because the books I need are on the ___ shelf.", "options": ["upper", "rough", "sensitive", "sophisticated"], "explanation": "Higher than another part is upper."}
  ],
  "B2|vocabulary|19|mc|medium": [
    {"type": "mc", "prompt": "The river is ___ near the sea, and the other side is almost too far to see.", "options": ["broad", "hollow", "steep", "super"], "explanation": "Wide from side to side is broad."},
    {"type": "mc", "prompt": "It took three machines to move the rock that had fallen on the road, because it was so ___.", "options": ["massive", "loose", "spare", "widespread"], "explanation": "Very big and heavy is massive."},
    {"type": "mc", "prompt": "The road will ___ near the bridge, so only one car can pass at a time.", "options": ["narrow", "increase", "stretch", "shape"], "explanation": "To become less wide is to narrow."},
    {"type": "mc", "prompt": "Her ___ feelings were different from what she showed on her face, so nobody knew she was sad.", "options": ["inner", "heavy", "impatient", "capable"], "explanation": "Inside, in the mind, is inner."},
    {"type": "mc", "prompt": "The money had been put in a ___ place under the floor, so the police could not find it.", "options": ["hidden", "smooth", "massive", "pure"], "explanation": "Kept out of sight is hidden."},
    {"type": "mc", "prompt": "From our window, the mountain is ___ on a clear day, but not when it rains.", "options": ["visible", "bent", "hollow", "spare"], "explanation": "Able to be seen is visible."},
    {"type": "mc", "prompt": "In the night, the sound of the ___ train woke her, and then it was quiet again.", "options": ["distant", "bent", "precious", "upper"], "explanation": "Far away is distant."},
    {"type": "mc", "prompt": "I have always kept a ___ key in my bag, in case I lose the first one.", "options": ["spare", "loose", "pure", "deep"], "explanation": "Extra, and not needed now, is spare."}
  ],
  "B2|vocabulary|19|mc|hard": [
    {"type": "mc", "prompt": "The hotel was cheap but ___, with clean beds and a quiet room.", "options": ["decent", "hidden", "sufficient", "vast"], "explanation": "Good enough is decent."},
    {"type": "mc", "prompt": "My aunt loves ___ food, and she often cooks dishes from far away countries.", "options": ["exotic", "rough", "capable", "eager"], "explanation": "Unusual and from far away is exotic."},
    {"type": "mc", "prompt": "She read the ___ book in one night, from the first page to the last.", "options": ["entire", "grand", "eager", "widespread"], "explanation": "The whole of something is entire."},
    {"type": "mc", "prompt": "Our work hours are ___, so I can start at eight or at ten, as I like.", "options": ["flexible", "external", "steep", "vertical"], "explanation": "Able to change easily is flexible."},
    {"type": "mc", "prompt": "In the center of town, the ___ hotel has a big hall with golden lamps.", "options": ["grand", "broad", "inner", "sufficient"], "explanation": "Very big and impressive is grand."},
    {"type": "mc", "prompt": "The problem was ___ to the company, so it had to be solved by the workers themselves.", "options": ["internal", "flexible", "magnificent", "plain"], "explanation": "Inside something is internal."},
    {"type": "mc", "prompt": "She has painted the ___ walls of the house yellow, but not the rooms inside.", "options": ["outer", "numerous", "rapid", "slight"], "explanation": "On the outside is outer."},
    {"type": "mc", "prompt": "We went to the beach as planned, because the change in the weather was only ___.", "options": ["slight", "concrete", "external", "pure"], "explanation": "Small in amount is slight."}
  ],
  "B2|vocabulary|19|mc|veryhard": [
    {"type": "mc", "prompt": "The police need ___ proof, such as a photo or a signed paper, and not only a guess.", "options": ["concrete", "loose", "mysterious", "upper"], "explanation": "Real and specific is concrete.", "targetType": "adjective"},
    {"type": "mc", "prompt": "Her ___ friend has told everybody her secret, so she is not really a friend.", "options": ["so-called", "entire", "external", "massive"], "explanation": "Called a friend, but maybe not one, is so-called."},
    {"type": "mc", "prompt": "The desert is so ___ that you can drive for days and see nothing but sand.", "options": ["vast", "entire", "inner", "so-called"], "explanation": "Extremely large is vast."},
    {"type": "mc", "prompt": "Because it had no name on it, nobody knew who had sent the ___ letter.", "options": ["mysterious", "concrete", "grand", "rapid"], "explanation": "Strange and hard to explain is mysterious."},
    {"type": "mc", "prompt": "There are ___ reasons to learn a language, such as work, travel and friends.", "options": ["numerous", "grand", "rapid", "vertical"], "explanation": "Many is numerous."},
    {"type": "mc", "prompt": "On the old castle, the ___ walls are thick, but the inner rooms are small.", "options": ["external", "decent", "flexible", "precious"], "explanation": "On the outside is external."},
    {"type": "mc", "prompt": "From the top of the hill, the evening sky looked ___, with red and gold clouds.", "options": ["magnificent", "hollow", "outer", "shallow"], "explanation": "Extremely beautiful is magnificent."},
    {"type": "mc", "prompt": "We have ___ food for the party, so nobody will be hungry.", "options": ["sufficient", "broad", "slight", "so-called"], "explanation": "Enough is sufficient."}
  ],
  "B2|vocabulary|19|fill|easy": [
    {"type": "fill", "before": "The river is ", "after": "  after the storm, and nobody can swim in it.", "answer": "rapid", "bank": ["rapid", "magnificent", "sufficient"], "explanation": "Very fast is rapid."},
    {"type": "fill", "before": "Everybody was happy, because the beach party was ", "after": "  .", "answer": "super", "bank": ["super", "mysterious", "so-called"], "explanation": "Very good is super."},
    {"type": "fill", "before": "I could not hit the old nail into the wood, because it was ", "after": "  .", "answer": "bent", "bank": ["bent", "hidden", "inner"], "explanation": "Not straight is bent."},
    {"type": "fill", "before": "My shirt is too ", "after": "  now, because I lost weight last year.", "answer": "loose", "bank": ["loose", "massive", "visible"], "explanation": "Not tight is loose."},
    {"type": "fill", "before": "Our chocolate egg is ", "after": "  inside, so it is lighter than it looks.", "answer": "hollow", "bank": ["hollow", "precious", "vast"], "explanation": "Empty inside is hollow."},
    {"type": "fill", "before": "Be careful on this ", "after": "  path, because it goes down very quickly to the lake.", "answer": "steep", "bank": ["steep", "entire", "external"], "explanation": "Going down quickly is steep."},
    {"type": "fill", "before": "The colors of the old painting look ", "after": "  , so it needs cleaning.", "answer": "dull", "bank": ["dull", "hollow", "numerous"], "explanation": "Not bright is dull."},
    {"type": "fill", "before": "At one end, the pool is ", "after": "  , and a child can stand in it.", "answer": "shallow", "bank": ["shallow", "steep", "widespread"], "explanation": "Not deep is shallow."}
  ],
  "B2|vocabulary|19|fill|medium": [
    {"type": "fill", "before": "The old ring was ", "after": "  to her, because her grandmother gave it to her years ago.", "answer": "precious", "bank": ["precious", "distant", "internal"], "explanation": "Very valuable and loved is precious."},
    {"type": "fill", "before": "This ring is made of ", "after": "  gold, with no other metal inside it.", "answer": "pure", "bank": ["pure", "distant", "exotic"], "explanation": "Not mixed with anything is pure."},
    {"type": "fill", "before": "The ", "after": "  road has four lanes, so many cars can drive side by side.", "answer": "broad", "bank": ["broad", "flexible", "spare"], "explanation": "Wide from side to side is broad."},
    {"type": "fill", "before": "Suddenly, the ", "after": "  wave hit the small boat, and the sailors were afraid.", "answer": "massive", "bank": ["massive", "slight", "vertical"], "explanation": "Very big and heavy is massive."},
    {"type": "fill", "before": "Past the bridge, the path will ", "after": "  , so only one person can walk along it.", "answer": "narrow", "bank": ["narrow", "stretch", "shape"], "explanation": "To become less wide is to narrow."},
    {"type": "fill", "before": "In this house, the ", "after": "  door leads to the kitchen; the outside door is in front.", "answer": "inner", "bank": ["inner", "decent", "pure"], "explanation": "Inside is inner."},
    {"type": "fill", "before": "Nobody ever found the ", "after": "  treasure, because nobody knew the map was in the book.", "answer": "hidden", "bank": ["hidden", "bent", "dull"], "explanation": "Kept out of sight is hidden."},
    {"type": "fill", "before": "On a clear night, the stars are ", "after": "  , and you can see thousands of them.", "answer": "visible", "bank": ["visible", "plain", "super"], "explanation": "Able to be seen is visible."}
  ],
  "B2|vocabulary|19|fill|hard": [
    {"type": "fill", "before": "To draw a house, first make one ", "after": "  line for the wall and one line for the floor.", "answer": "vertical", "bank": ["vertical", "rapid", "shallow", "spare"], "explanation": "Going straight up and down is vertical."},
    {"type": "fill", "before": "The salary is ", "after": "  , not very high, but enough to pay for a small apartment.", "answer": "decent", "bank": ["decent", "grand", "internal", "steep"], "explanation": "Good enough is decent."},
    {"type": "fill", "before": "On the trip, the tourists took many photos of the ", "after": "  birds and flowers in the forest.", "answer": "exotic", "bank": ["exotic", "bent", "flexible", "internal"], "explanation": "Unusual and from far away is exotic."},
    {"type": "fill", "before": "People from the ", "after": "  town came to the party, from children to old people.", "answer": "entire", "bank": ["entire", "dull", "exotic", "mysterious"], "explanation": "The whole of something is entire."},
    {"type": "fill", "before": "With our ", "after": "  plan, you can change what you do if the weather is bad or if somebody is ill.", "answer": "flexible", "bank": ["flexible", "exotic", "hidden", "vast"], "explanation": "Able to change easily is flexible."},
    {"type": "fill", "before": "Thousands of guests had been invited to the royal wedding, which was very ", "after": ", with a long parade.", "answer": "grand", "bank": ["grand", "dull", "outer", "vertical"], "explanation": "Very big and impressive is grand."},
    {"type": "fill", "before": "Doctors use a small camera to look at the ", "after": "  parts of the body.", "answer": "internal", "bank": ["internal", "numerous", "slight", "so-called"], "explanation": "Inside the body is internal."},
    {"type": "fill", "before": "On an onion, the ", "after": "  layer is thin and dry, and you can remove it easily.", "answer": "outer", "bank": ["outer", "exotic", "loose", "mysterious"], "explanation": "On the outside is outer."}
  ],
  "B2|vocabulary|19|fill|veryhard": [
    {"type": "fill", "before": "The flu is ", "after": "  in winter, and many people in the country get it.", "answer": "widespread", "bank": ["widespread", "broad", "concrete", "outer"], "explanation": "Found in many places is widespread."},
    {"type": "fill", "before": "Please give me one ", "after": "  example of what you mean, not only a general idea.", "answer": "concrete", "bank": ["concrete", "decent", "magnificent", "numerous"], "explanation": "Real and specific is concrete.", "targetType": "adjective"},
    {"type": "fill", "before": "The ", "after": "  expert did not know the answer to the easiest question.", "answer": "so-called", "bank": ["so-called", "outer", "plain", "vast"], "explanation": "Called an expert, but maybe not one, is so-called."},
    {"type": "fill", "before": "This ", "after": "  forest covers half of the country, and you can walk for days in it.", "answer": "vast", "bank": ["vast", "concrete", "entire", "visible"], "explanation": "Extremely large is vast."},
    {"type": "fill", "before": "In the old story, the ", "after": "  stranger comes to the village and then disappears.", "answer": "mysterious", "bank": ["mysterious", "internal", "upper", "widespread"], "explanation": "Strange and hard to explain is mysterious."},
    {"type": "fill", "before": "He has written ", "after": " books, most of which I have read.", "answer": "numerous", "bank": ["numerous", "impatient", "capable", "empty"], "explanation": "Many is numerous."},
    {"type": "fill", "before": "Please clean the ", "after": "  surface of the machine, but do not open it.", "answer": "external", "bank": ["external", "broad", "magnificent", "sufficient"], "explanation": "On the outside is external."},
    {"type": "fill", "before": "In the evening light, the palace looked ", "after": "  , and tourists took photos of it.", "answer": "magnificent", "bank": ["magnificent", "distant", "plain", "precious"], "explanation": "Extremely beautiful is magnificent."}
  ],
  "B2|vocabulary|19|tf|easy": [
    {"type": "tf", "prompt": "A plain shirt has no pictures or decoration.", "answer": true, "target": "plain", "explanation": "Plain means simple."},
    {"type": "tf", "prompt": "In a house, the upper floor is the one that is lowest, under the ground.", "answer": false, "target": "upper", "explanation": "Upper means higher."},
    {"type": "tf", "prompt": "A rapid train is a very fast train.", "answer": true, "target": "rapid", "explanation": "Rapid means very fast."},
    {"type": "tf", "prompt": "People say that a film is super when it is very bad and everybody wants to leave.", "answer": false, "target": "super", "explanation": "Super means very good."},
    {"type": "tf", "prompt": "Something that is bent is not straight.", "answer": true, "target": "bent", "explanation": "Bent means not straight."},
    {"type": "tf", "prompt": "Loose ropes are pulled very tight between two trees.", "answer": false, "target": "loose", "explanation": "Loose means not tight."},
    {"type": "tf", "prompt": "Something hollow has nothing inside.", "answer": true, "target": "hollow", "explanation": "Hollow means empty inside."},
    {"type": "tf", "prompt": "Steep hills rise only a little, so they are easy to walk up.", "answer": false, "target": "steep", "explanation": "Steep means rising quickly."}
  ],
  "B2|vocabulary|19|tf|medium": [
    {"type": "tf", "prompt": "A distant town is far away from where you are.", "answer": true, "target": "distant", "explanation": "Distant means far away."},
    {"type": "tf", "prompt": "Spare tires are the ones that are already on the car and are used every day.", "answer": false, "target": "spare", "explanation": "A spare tire is an extra one."},
    {"type": "tf", "prompt": "A precious thing is very valuable, and people love it.", "answer": true, "target": "precious", "explanation": "Precious means very valuable."},
    {"type": "tf", "prompt": "Pure water is a mix of water with sand, salt and mud.", "answer": false, "target": "pure", "explanation": "Pure means not mixed."},
    {"type": "tf", "prompt": "Broad streets are wide from one side to the other.", "answer": true, "target": "broad", "explanation": "Broad means wide."},
    {"type": "tf", "prompt": "If a building is massive, it is very small and light.", "answer": false, "target": "massive", "explanation": "Massive means very big and heavy."},
    {"type": "tf", "prompt": "To narrow a road means to make it less wide.", "answer": true, "target": "narrow", "explanation": "To narrow is to make less wide."},
    {"type": "tf", "prompt": "In an apple, the inner part is the skin on the outside.", "answer": false, "target": "inner", "explanation": "Inner means inside."}
  ],
  "B2|vocabulary|19|tf|hard": [
    {"type": "tf", "prompt": "A slight change is a small change.", "answer": true, "target": "slight", "explanation": "Slight means small."},
    {"type": "tf", "prompt": "On a page, a vertical line goes from the left to the right.", "answer": false, "target": "vertical", "explanation": "A vertical line goes up and down."},
    {"type": "tf", "prompt": "If a meal is decent, it is good enough, though not excellent.", "answer": true, "target": "decent", "explanation": "Decent means good enough."},
    {"type": "tf", "prompt": "Exotic fruits grow in every garden near your home.", "answer": false, "target": "exotic", "explanation": "Exotic means from far away."},
    {"type": "tf", "prompt": "To eat the entire cake means to eat all of it.", "answer": true, "target": "entire", "explanation": "Entire means whole."},
    {"type": "tf", "prompt": "Flexible branches are so hard that they cannot bend at all.", "answer": false, "target": "flexible", "explanation": "Flexible means able to bend."},
    {"type": "tf", "prompt": "A grand palace is big and very impressive.", "answer": true, "target": "grand", "explanation": "Grand means big and impressive."},
    {"type": "tf", "prompt": "Internal doors are on the outside of the building.", "answer": false, "target": "internal", "explanation": "Internal means inside."}
  ],
  "B2|vocabulary|19|tf|veryhard": [
    {"type": "tf", "prompt": "If you have sufficient money, you have enough for what you need.", "answer": true, "target": "sufficient", "explanation": "Sufficient means enough."},
    {"type": "tf", "prompt": "Widespread ideas are believed by only one person in a village.", "answer": false, "target": "widespread", "explanation": "Widespread means found in many places."},
    {"type": "tf", "prompt": "Concrete evidence is based on real facts and not only on guesses.", "answer": true, "target": "concrete", "explanation": "Concrete means real and specific.", "targetType": "adjective"},
    {"type": "tf", "prompt": "A so-called expert is always the best expert in the world.", "answer": false, "target": "so-called", "explanation": "So-called means called that, but maybe not true."},
    {"type": "tf", "prompt": "A vast ocean is extremely large.", "answer": true, "target": "vast", "explanation": "Vast means extremely large."},
    {"type": "tf", "prompt": "Mysterious means easy to explain and easy to understand.", "answer": false, "target": "mysterious", "explanation": "Mysterious means hard to explain."},
    {"type": "tf", "prompt": "Numerous means many.", "answer": true, "target": "numerous", "explanation": "Numerous means a large number."},
    {"type": "tf", "prompt": "External parts of a house are inside, behind the walls.", "answer": false, "target": "external", "explanation": "External means on the outside."}
  ],
  "B2|vocabulary|19|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "shallow", "right": "not deep, so you can stand up in it"}, {"left": "rapid", "right": "very fast, like a river after heavy rain"}, {"left": "plain", "right": "simple, with no pictures or decoration"}, {"left": "bent", "right": "not straight, like an old nail"}], "explanation": "The old fence by the shallow, rapid river is plain and a little bent."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "dull", "right": "not bright, or very boring"}, {"left": "upper", "right": "higher up, like the top shelf"}, {"left": "super", "right": "great, very good"}, {"left": "loose", "right": "not tight, like a button that is about to fall off"}], "explanation": "The button on your coat is loose, and the color is a bit dull. There is a super red coat on the upper floor of the store."}
  ],
  "B2|vocabulary|19|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "hidden", "right": "kept where nobody can see it"}, {"left": "distant", "right": "far away from here"}, {"left": "precious", "right": "worth a lot, and very dear to you"}, {"left": "broad", "right": "wide, with a large space from side to side"}], "explanation": "In a distant cave, a hidden room had a precious stone on a broad table."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "visible", "right": "something that your eyes can see"}, {"left": "spare", "right": "extra, which you keep for when you need it"}, {"left": "pure", "right": "clean, with nothing else mixed in"}, {"left": "massive", "right": "very big and heavy, like a mountain"}], "explanation": "Every visible mark shows on the pure white wall of the massive hall, so keep a spare cloth."}
  ],
  "B2|vocabulary|19|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "outer", "right": "farthest from the center, on the side that faces the street"}, {"left": "vertical", "right": "straight up and down, like a tall tree"}, {"left": "decent", "right": "good enough, not bad"}, {"left": "exotic", "right": "unusual and exciting, from another country"}], "explanation": "From the outer wall of our exotic but decent hotel, we looked up at the vertical rocks."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "slight", "right": "very small, so that you almost do not notice it"}, {"left": "entire", "right": "the whole of something"}, {"left": "flexible", "right": "easy to bend, like a thin branch"}, {"left": "grand", "right": "big and impressive, like a palace"}], "explanation": "The entire team saw a slight bend in the flexible roof of the grand hall."}
  ],
  "B2|vocabulary|19|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "magnificent", "right": "very beautiful and grand, such as a palace"}, {"left": "concrete", "right": "based on facts that you can check", "type": "adjective"}, {"left": "sufficient", "right": "as much as is needed"}, {"left": "mysterious", "right": "puzzling, with no clear reason"}], "explanation": "The mysterious castle looks magnificent, but the concrete proof of its age is not sufficient."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "widespread", "right": "seen in many towns and homes"}, {"left": "so-called", "right": "given a name that may not be true"}, {"left": "vast", "right": "huge, such as a desert"}, {"left": "numerous", "right": "so many that it is hard to count them"}], "explanation": "Numerous people believe the widespread story about the so-called treasure in the vast forest."}
  ]
});
