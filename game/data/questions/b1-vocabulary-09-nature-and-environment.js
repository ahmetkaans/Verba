/* Questions: B1 Vocabulary, theme 9 Nature and Environment (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|9|mc|easy": [
    {"type": "mc", "prompt": "In the fall, every ___ on the tree turns yellow or red.", "options": ["leaf", "sand", "dirt", "pan"], "explanation": "Leaves are the thin green parts of a tree."},
    {"type": "mc", "prompt": "A ___ flew from one flower to the next.", "options": ["bee", "mud", "sand", "shell"], "explanation": "A bee is an insect that flies from flower to flower."},
    {"type": "mc", "prompt": "The children built a house out of wet ___ on the beach.", "options": ["sand", "wing", "countryside", "announcement"], "explanation": "Sand is on beaches."},
    {"type": "mc", "prompt": "After the heavy rain, his boots were covered in thick brown ___.", "options": ["mud", "seed", "leaf", "pipe"], "explanation": "Rain turns earth into mud."},
    {"type": "mc", "prompt": "I found a pretty ___ on the beach and put it to my ear.", "options": ["shell", "tail", "countryside", "attitude"], "explanation": "Many sea animals have a shell."},
    {"type": "mc", "prompt": "The dog moved its ___ when it saw its owner.", "options": ["tail", "shell", "path", "net"], "explanation": "A tail is at the back end of an animal."},
    {"type": "mc", "prompt": "The bird has hurt one ___, so it cannot fly.", "options": ["wing", "tail", "path", "journey"], "explanation": "Birds need both wings to fly."},
    {"type": "mc", "prompt": "Follow this narrow ___ through the woods to reach the lake.", "options": ["path", "shell", "seed", "profit"], "explanation": "A path is a way for walking."}
  ],
  "B1|vocabulary|9|mc|medium": [
    {"type": "mc", "prompt": "After a week of rain, the river came into the town, and a ___ covered the streets.", "options": ["flood", "tent", "hurricane", "curtain"], "explanation": "A flood happens when water covers dry land.", "targetType": "noun"},
    {"type": "mc", "prompt": "The ___ shook the buildings, and people ran outside.", "options": ["earthquake", "flood", "coal", "profit"], "explanation": "An earthquake is a shaking of the ground."},
    {"type": "mc", "prompt": "The ___ brought strong winds and heavy rain from the sea.", "options": ["hurricane", "earthquake", "fuel", "coin"], "explanation": "A hurricane is a very strong storm."},
    {"type": "mc", "prompt": "The roofs of many houses have suffered a lot of ___ from the storm.", "options": ["damage", "earthquake", "coal", "fuel"], "explanation": "Damage breaks something or makes it worse.", "targetType": "noun"},
    {"type": "mc", "prompt": "Some desert animals can ___ for a long time without water.", "options": ["survive", "hunt", "consume", "fry"], "explanation": "To survive is to stay alive."},
    {"type": "mc", "prompt": "Lions ___ in groups to catch larger animals.", "options": ["hunt", "freeze", "flow", "donate"], "explanation": "To hunt is to catch animals for food."},
    {"type": "mc", "prompt": "Keep this bottle, which contains ___, away from children.", "options": ["poison", "bite", "coal", "damage"], "explanation": "Poison can hurt people who drink it.", "targetType": "noun"},
    {"type": "mc", "prompt": "Do not eat those red fruits; they are ___.", "options": ["poisonous", "mild", "peaceful", "nuclear"], "explanation": "Poisonous things can make you very sick."}
  ],
  "B1|vocabulary|9|mc|hard": [
    {"type": "mc", "prompt": "We sat on the green ___ of the river and watched the boats.", "options": ["bank", "mine", "layer", "branch"], "explanation": "A bank is the land along a river."},
    {"type": "mc", "prompt": "My dog loves it when I throw a ___ and he runs to get it.", "options": ["stick", "soil", "surface", "mine"], "explanation": "A stick is a small piece of wood.", "targetType": "noun"},
    {"type": "mc", "prompt": "A bird built its home on a high ___ of the old tree.", "options": ["branch", "grain", "surface", "soil"], "explanation": "A branch grows out of a tree."},
    {"type": "mc", "prompt": "Tomatoes grow best in rich, dark ___.", "options": ["soil", "surface", "pack", "branch"], "explanation": "Soil is the earth in which plants grow."},
    {"type": "mc", "prompt": "Rice is the most important ___ in many Asian countries.", "options": ["grain", "soil", "leaf", "shell"], "explanation": "A grain is a seed that people eat."},
    {"type": "mc", "prompt": "A thin ___ of snow covered the whole garden.", "options": ["layer", "stick", "pack", "branch"], "explanation": "A layer lies on top of something else."},
    {"type": "mc", "prompt": "The leaves lie on the ___ of the small lake.", "options": ["surface", "stick", "grain", "branch"], "explanation": "The surface is the top part of water."},
    {"type": "mc", "prompt": "The river water will ___ slowly toward the sea.", "options": ["flow", "hunt", "shine", "survive"], "explanation": "To flow is to move like water.", "target": "flow", "targetType": "verb"}
  ],
  "B1|vocabulary|9|mc|veryhard": [
    {"type": "mc", "prompt": "All ___ things, from trees to people, need water.", "options": ["living", "global", "environmental", "renewable"], "explanation": "Living things are alive.", "targetType": "adjective"},
    {"type": "mc", "prompt": "If we recycle more, we will reduce the amount of ___ that goes into the ground.", "options": ["waste", "impact", "growth", "fur"], "explanation": "Waste is what we throw away.", "targetType": "noun"},
    {"type": "mc", "prompt": "Some countries use ___ power to make electricity.", "options": ["nuclear", "living", "frozen", "rare"], "explanation": "Nuclear power is a very strong kind of energy. It does not come from coal, the sun or the wind."},
    {"type": "mc", "prompt": "Pollution from factories goes into the ___ and changes the weather.", "options": ["atmosphere", "growth", "impact", "resource"], "explanation": "The atmosphere is the air around the Earth."},
    {"type": "mc", "prompt": "The new road had a big ___ on the animals that lived near it.", "options": ["impact", "waste", "atmosphere", "resource"], "explanation": "An impact on something is a strong effect on it.", "targetType": "noun"},
    {"type": "mc", "prompt": "Climate change is a ___ problem that all countries must solve together.", "options": ["global", "nuclear", "renewable", "frozen"], "explanation": "Global means about the whole world."},
    {"type": "mc", "prompt": "Farmers should use less of that strong ___ near rivers.", "options": ["chemical", "impact", "fur", "resource"], "explanation": "A chemical is a substance used in industry or farming.", "targetType": "noun"},
    {"type": "mc", "prompt": "Good soil and sun help the ___ of young plants.", "options": ["growth", "fur", "waste", "atmosphere"], "explanation": "Growth is the process of getting bigger."}
  ],
  "B1|vocabulary|9|fill|easy": [
    {"type": "fill", "before": "The farmer put each ", "after": " into the ground in spring.", "answer": "seed", "bank": ["seed", "leaf", "wing"], "explanation": "A seed grows into a plant."},
    {"type": "fill", "before": "The mother bird feeds her ", "after": " several times an hour.", "answer": "young", "bank": ["young", "agreement", "ceremony"], "explanation": "Young means the babies of an animal.", "target": "young"},
    {"type": "fill", "before": "We left a cup of water outside on a cold night, and now it is ", "after": ".", "answer": "frozen", "bank": ["frozen", "spicy", "calm"], "explanation": "Frozen water is ice."},
    {"type": "fill", "before": "In winter, the water in this lake can ", "after": ".", "answer": "freeze", "bank": ["freeze", "shine", "measure"], "explanation": "To freeze is to turn into ice."},
    {"type": "fill", "before": "Wash your hands; they are covered in ", "after": " from the garden.", "answer": "dirt", "bank": ["dirt", "curtain", "alarm"], "explanation": "Dirt makes things not clean."},
    {"type": "fill", "before": "We moved from the city to the quiet ", "after": ".", "answer": "countryside", "bank": ["countryside", "path", "tent"], "explanation": "The countryside is outside towns."},
    {"type": "fill", "before": "A big green ", "after": " moved down the river.", "answer": "leaf", "bank": ["leaf", "path", "tent"], "explanation": "A leaf is part of a plant."},
    {"type": "fill", "before": "Don't touch that flying ", "after": "; it can hurt you.", "answer": "bee", "bank": ["bee", "shell", "frame"], "explanation": "A bee can hurt you."}
  ],
  "B1|vocabulary|9|fill|medium": [
    {"type": "fill", "before": "My uncle works with ", "after": ", which people get from under the ground and burn.", "answer": "coal", "bank": ["coal", "flood", "bite"], "explanation": "Coal is a black substance that we burn."},
    {"type": "fill", "before": "Cars need ", "after": " to move, and it is often made from oil.", "answer": "fuel", "bank": ["fuel", "damage", "tax"], "explanation": "Fuel gives engines power."},
    {"type": "fill", "before": "These bears are ", "after": " animals, so people try hard to protect them.", "answer": "rare", "bank": ["rare", "rough", "shiny"], "explanation": "Rare animals are not often seen."},
    {"type": "fill", "before": "The weather here is ", "after": " in winter; it is never very cold.", "answer": "mild", "bank": ["mild", "rare", "tiny"], "explanation": "Mild weather is not very cold or very hot."},
    {"type": "fill", "before": "Years ago, a ", "after": " destroyed many bridges along this river.", "answer": "flood", "bank": ["flood", "tax", "bell"], "explanation": "A flood is a lot of water over land.", "targetType": "noun"},
    {"type": "fill", "before": "The snake's ", "after": " can be very dangerous.", "answer": "bite", "bank": ["bite", "bell", "pot"], "explanation": "The bite of a snake can hurt you.", "targetType": "noun"},
    {"type": "fill", "before": "If a very strong ", "after": " hits the city, many buildings will fall.", "answer": "earthquake", "bank": ["earthquake", "bite", "curtain"], "explanation": "An earthquake shakes the ground."},
    {"type": "fill", "before": "Sailors stayed in port because a ", "after": " was coming.", "answer": "hurricane", "bank": ["hurricane", "damage", "tax"], "explanation": "A hurricane is a strong storm at sea."}
  ],
  "B1|vocabulary|9|fill|hard": [
    {"type": "fill", "before": "Did you see the stars ", "after": " in the night sky?", "answer": "shine", "bank": ["shine", "flow", "freeze", "consume"], "explanation": "To shine is to give light."},
    {"type": "fill", "before": "The village is very ", "after": ", with only the sound of birds.", "answer": "peaceful", "bank": ["peaceful", "rare", "mild", "frozen"], "explanation": "A peaceful place is quiet."},
    {"type": "fill", "before": "Everyone was surprised by the ", "after": " of the mountains.", "answer": "beauty", "bank": ["beauty", "seed", "sand", "mud"], "explanation": "Beauty is what makes something nice."},
    {"type": "fill", "before": "A ", "after": " of wild dogs moved quietly through the snow.", "answer": "pack", "bank": ["pack", "mine", "layer", "bank"], "explanation": "A pack is a group of wild dogs."},
    {"type": "fill", "before": "He has worked in a gold ", "after": " for twenty years.", "answer": "mine", "bank": ["mine", "pack", "bank", "grain"], "explanation": "A mine is a hole where people get metal."},
    {"type": "fill", "before": "The men who were fishing waited on the left ", "after": " of the river.", "answer": "bank", "bank": ["bank", "mine", "mud", "stick"], "explanation": "A bank is the side of a river."},
    {"type": "fill", "before": "We used a long ", "after": " to reach the apple on the tree.", "answer": "stick", "bank": ["stick", "bank", "layer", "grain"], "explanation": "A stick is a thin piece of wood.", "targetType": "noun"},
    {"type": "fill", "before": "The wind broke a ", "after": " off the old tree.", "answer": "branch", "bank": ["branch", "bank", "layer", "soil"], "explanation": "A branch is a part of a tree."}
  ],
  "B1|vocabulary|9|fill|veryhard": [
    {"type": "fill", "before": "The cat's soft ", "after": " keeps it warm in winter.", "answer": "fur", "bank": ["fur", "waste", "chemical", "resource"], "explanation": "Fur is thick animal hair."},
    {"type": "fill", "before": "Many people worry about ", "after": " problems such as dirty rivers.", "answer": "environmental", "bank": ["environmental", "nuclear", "living", "rare"], "explanation": "Environmental problems are about nature."},
    {"type": "fill", "before": "Big cities ", "after": " much more energy than small villages.", "answer": "consume", "bank": ["consume", "survive", "hunt", "flow"], "explanation": "To consume is to use up."},
    {"type": "fill", "before": "Water is a ", "after": " that we must not waste.", "answer": "resource", "bank": ["resource", "growth", "layer", "waste"], "explanation": "A resource is something useful that we have."},
    {"type": "fill", "before": "Wind and sun are ", "after": " sources of energy.", "answer": "renewable", "bank": ["renewable", "mild", "frozen", "peaceful"], "explanation": "Renewable energy does not run out."},
    {"type": "fill", "before": "No ", "after": " animal has ever been found on that planet.", "answer": "living", "bank": ["living", "global", "renewable", "environmental"], "explanation": "Living animals are alive.", "targetType": "adjective"},
    {"type": "fill", "before": "Factories must not put their ", "after": " into the river.", "answer": "waste", "bank": ["waste", "growth", "impact", "atmosphere"], "explanation": "Waste is what we throw away.", "targetType": "noun"},
    {"type": "fill", "before": "A ", "after": " power station burns no coal, but its waste is dangerous for many years.", "answer": "nuclear", "bank": ["nuclear", "renewable", "global", "living"], "explanation": "Nuclear power is energy that we get by breaking the very small parts of a special metal."}
  ],
  "B1|vocabulary|9|tf|easy": [
    {"type": "tf", "prompt": "Sand is found on many beaches.", "answer": true, "target": "sand", "explanation": "Beaches often have sand."},
    {"type": "tf", "prompt": "Mud is dry and light like the air.", "answer": false, "target": "mud", "explanation": "Mud is wet earth."},
    {"type": "tf", "prompt": "A shell is the soft hair of an animal.", "answer": false, "target": "shell", "explanation": "A shell is a hard outside part."},
    {"type": "tf", "prompt": "Many animals, such as cats and dogs, have a tail.", "answer": true, "target": "tail", "explanation": "A tail is at the back of the body."},
    {"type": "tf", "prompt": "A wing is a part that helps a bird to fly.", "answer": true, "target": "wing", "explanation": "Birds have wings."},
    {"type": "tf", "prompt": "A path is a very wide road where only trucks can drive.", "answer": false, "target": "path", "explanation": "A path is a narrow way for walking."},
    {"type": "tf", "prompt": "A seed can grow into a new plant.", "answer": true, "target": "seed", "explanation": "A seed is the start of a plant."},
    {"type": "tf", "prompt": "The young of a cat are very old cats.", "answer": false, "target": "young", "explanation": "The young are the babies of an animal."}
  ],
  "B1|vocabulary|9|tf|medium": [
    {"type": "tf", "prompt": "Damage is something that makes a thing better.", "answer": false, "target": "damage", "explanation": "Damage makes things worse.", "targetType": "noun"},
    {"type": "tf", "prompt": "If you survive an accident, you stay alive.", "answer": true, "target": "survive", "explanation": "To survive is to stay alive."},
    {"type": "tf", "prompt": "People who hunt animals try to catch them.", "answer": true, "target": "hunt", "explanation": "People hunt to catch animals."},
    {"type": "tf", "prompt": "Poison is a healthy thing to drink.", "answer": false, "target": "poison", "explanation": "Poison can make you very sick, so you must never drink it.", "targetType": "noun"},
    {"type": "tf", "prompt": "A poisonous snake can hurt people.", "answer": true, "target": "poisonous", "explanation": "Some snakes are poisonous."},
    {"type": "tf", "prompt": "A bite is a mark that wings leave on a tree.", "answer": false, "target": "bite", "explanation": "A bite comes from teeth.", "targetType": "noun"},
    {"type": "tf", "prompt": "Coal is a black rock that people burn for heat.", "answer": true, "target": "coal", "explanation": "Coal gives heat when it burns."},
    {"type": "tf", "prompt": "Fuel is a kind of cloth that people wear in summer.", "answer": false, "target": "fuel", "explanation": "Fuel is something that we burn for power."}
  ],
  "B1|vocabulary|9|tf|hard": [
    {"type": "tf", "prompt": "Many plants take water and food from the soil.", "answer": true, "target": "soil", "explanation": "Plants grow in soil."},
    {"type": "tf", "prompt": "A grain is a large animal that lives in a river.", "answer": false, "target": "grain", "explanation": "Grain is a seed."},
    {"type": "tf", "prompt": "A layer of snow lies on top of the ground.", "answer": true, "target": "layer", "explanation": "Layers lie over something."},
    {"type": "tf", "prompt": "The surface of a lake is the bottom of the water.", "answer": false, "target": "surface", "explanation": "The surface is the top."},
    {"type": "tf", "prompt": "Water in a river can flow toward the sea.", "answer": true, "target": "flow", "explanation": "Rivers flow.", "targetType": "verb"},
    {"type": "tf", "prompt": "To shine is to make a room completely dark.", "answer": false, "target": "shine", "explanation": "To shine is to give light."},
    {"type": "tf", "prompt": "A peaceful place is very noisy and busy.", "answer": false, "target": "peaceful", "explanation": "Peaceful means quiet."},
    {"type": "tf", "prompt": "The beauty of a view makes people want to look at it.", "answer": true, "target": "beauty", "explanation": "Beauty is nice to see."}
  ],
  "B1|vocabulary|9|tf|veryhard": [
    {"type": "tf", "prompt": "The atmosphere is the water at the bottom of the sea.", "answer": false, "target": "atmosphere", "explanation": "The atmosphere is the air around the Earth."},
    {"type": "tf", "prompt": "Something that has a big impact changes things a lot.", "answer": true, "target": "impact", "explanation": "Impact means a strong effect.", "targetType": "noun"},
    {"type": "tf", "prompt": "A global problem affects only one small village.", "answer": false, "target": "global", "explanation": "Global means about the whole world."},
    {"type": "tf", "prompt": "Some chemicals can be dangerous if you breathe them.", "answer": true, "target": "chemical", "explanation": "Some chemicals are dangerous.", "targetType": "noun"},
    {"type": "tf", "prompt": "Growth means that something becomes smaller.", "answer": false, "target": "growth", "explanation": "Growth means becoming bigger."},
    {"type": "tf", "prompt": "Animals with fur are covered with hair.", "answer": true, "target": "fur", "explanation": "Fur is thick hair."},
    {"type": "tf", "prompt": "Environmental work is about protecting nature.", "answer": true, "target": "environmental", "explanation": "Environmental means about nature."},
    {"type": "tf", "prompt": "To consume energy is to make new energy from nothing.", "answer": false, "target": "consume", "explanation": "To consume is to use."}
  ],
  "B1|vocabulary|9|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "frozen", "right": "turned to ice"}, {"left": "freeze", "right": "water does this in very cold weather"}, {"left": "dirt", "right": "you wash it off your hands after gardening"}, {"left": "countryside", "right": "farms and fields far from the city"}], "explanation": "The countryside was frozen this morning. Wash the dirt off your hands inside, or you will freeze."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "leaf", "right": "it falls from a tree in the fall"}, {"left": "bee", "right": "it flies from flower to flower"}, {"left": "sand", "right": "you find it on a beach"}, {"left": "mud", "right": "your boots get covered in it after rain"}], "explanation": "A bee sat on a leaf, far from the wet mud and the sand by the river."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "shell", "right": "it protects a sea animal or an egg"}, {"left": "tail", "right": "a dog moves it when it is happy"}, {"left": "wing", "right": "a bird has two of these"}, {"left": "path", "right": "you walk on it through the forest"}], "explanation": "On the path, we saw a shell, and a bird with a long tail and one white wing."}
  ],
  "B1|vocabulary|9|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "rare", "right": "hard to find"}, {"left": "mild", "right": "not too cold, not too hot"}, {"left": "flood", "right": "water covers the streets", "type": "noun"}, {"left": "earthquake", "right": "the ground shakes and walls may fall"}], "explanation": "The weather here is mild, and a flood or an earthquake is very rare."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "hurricane", "right": "a huge storm from the sea"}, {"left": "damage", "right": "broken windows and roofs", "type": "noun"}, {"left": "survive", "right": "to stay alive in a very hard situation"}, {"left": "hunt", "right": "to run after animals to catch them"}], "explanation": "The hurricane caused a lot of damage, and animals that people hunt had to survive in the hills."}
  ],
  "B1|vocabulary|9|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "pack", "right": "wild dogs live and hunt in one"}, {"left": "mine", "right": "people go down into it to get coal"}, {"left": "bank", "right": "you sit there to watch the river"}, {"left": "stick", "right": "you throw it, and your dog brings it back", "type": "noun"}], "explanation": "We walked along the bank, picked up a stick and a broken branch, and saw a pack of dogs near the old mine."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "branch", "right": "a bird sits on it in a tree"}, {"left": "soil", "right": "farmers grow plants in it"}, {"left": "grain", "right": "corn and rice are this"}, {"left": "layer", "right": "snow lies like this on the ground"}], "explanation": "Under a thin layer of soil, we found a grain of corn next to a fallen branch."}
  ],
  "B1|vocabulary|9|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "resource", "right": "water or forests that a country can use"}, {"left": "renewable", "right": "like wind or sun energy that does not end"}, {"left": "living", "right": "not dead", "type": "adjective"}, {"left": "waste", "right": "trash and things we throw out", "type": "noun"}], "explanation": "Sun and wind are renewable resources. If we use them and make less waste, all living things will be safer."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "nuclear", "right": "about a very powerful kind of energy"}, {"left": "atmosphere", "right": "the air around our planet"}, {"left": "impact", "right": "a big effect", "type": "noun"}, {"left": "global", "right": "worldwide"}], "explanation": "Reports show the global impact of nuclear tests on the atmosphere."}
  ]
});
