/* Questions: A2 Vocabulary, theme 11 Weather, Nature and Environment (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "A2|vocabulary|9|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "A2|vocabulary|11|mc|easy": [
    {"type": "mc", "prompt": "Many fish live in the ___, and its water has a lot of salt in it.", "options": ["sea", "garden", "desert", "grass"], "explanation": "The sea is very large and its water has salt. Fish live in it."},
    {"type": "mc", "prompt": "At night, I can see the round ___ and many small stars.", "options": ["moon", "tree", "hole", "spider"], "explanation": "The moon is the big round thing that we see in the night sky."},
    {"type": "mc", "prompt": "We often swim in a small ___ near our village. Its water has no salt.", "options": ["lake", "garden", "field", "rock"], "explanation": "A lake is water with land all around it, and its water usually has no salt."},
    {"type": "mc", "prompt": "The ___ is very strong today. It blows my hat off!", "options": ["wind", "hole", "flower", "sea"], "explanation": "Wind is air that moves, so a strong wind can take a hat away."},
    {"type": "mc", "prompt": "My grandparents ___ the land and keep cows on it.", "options": ["farm", "blow", "recycle", "reduce"], "targetType": "verb", "explanation": "To farm land means to grow food or keep animals on it."},
    {"type": "mc", "prompt": "We make a hole in the ground and ___ a young tree in it.", "options": ["plant", "recycle", "reduce", "rise"], "targetType": "verb", "explanation": "To plant a tree is to put it in the ground, so that it can grow."},
    {"type": "mc", "prompt": "Look at that big gray ___. Maybe it will rain soon.", "options": ["cloud", "pet", "island", "stone"], "explanation": "Rain comes from a cloud, so a big gray one can mean rain."},
    {"type": "mc", "prompt": "A ___ is climbing the tree with a banana in its hand.", "options": ["monkey", "hill", "wave", "flower"], "explanation": "Monkeys have hands, climb well and like bananas."}
  ],
  "A2|vocabulary|11|mc|medium": [
    {"type": "mc", "prompt": "Our planet, the ___, goes around the sun once every year.", "options": ["earth", "river", "sea", "wind"], "targetType": "noun", "explanation": "The earth is our planet, and it needs one year to go around the sun."},
    {"type": "mc", "prompt": "It was only a ___, not a mountain, but we saw our village from the top.", "options": ["hill", "field", "forest", "coast"], "explanation": "You can walk up a hill and look down from its top."},
    {"type": "mc", "prompt": "There are thousands of tall trees in this ___, so it is dark inside.", "options": ["forest", "sea", "beach", "storm"], "explanation": "A forest has very many trees, and they keep the light out."},
    {"type": "mc", "prompt": "My neighbor grows potatoes in the ___ behind his house.", "options": ["field", "forest", "desert", "river"], "explanation": "Farmers grow food in a field."},
    {"type": "mc", "prompt": "Last night there was a bad ___, with strong wind and heavy rain.", "options": ["storm", "climate", "season", "heat"], "explanation": "Strong wind and heavy rain together make a storm."},
    {"type": "mc", "prompt": "Summer is my favorite ___ of the year.", "options": ["season", "temperature", "heat", "valley"], "explanation": "A year has four seasons, and summer is one of them."},
    {"type": "mc", "prompt": "Don't play on this busy road! You can be in ___ there.", "options": ["danger", "climate", "grass", "rain"], "explanation": "In danger means that something bad can happen to you."},
    {"type": "mc", "prompt": "A brown ___, as heavy as a small car, was catching fish.", "options": ["bear", "monkey", "insect", "rock"], "explanation": "A bear is a big animal, and it can catch fish in a river."}
  ],
  "A2|vocabulary|11|mc|hard": [
    {"type": "mc", "prompt": "My uncle loves ___, so he spends every weekend watching birds and trees.", "options": ["nature", "farming", "pollution", "temperature"], "explanation": "Birds and trees are parts of nature."},
    {"type": "mc", "prompt": "Suddenly, a huge ___ of water knocked Tom over.", "options": ["wave", "rock", "cloud", "island"], "explanation": "A wave is moving sea water, and a big one can knock a person over."},
    {"type": "mc", "prompt": "Our town is on the ___, where the land ends and the sea begins.", "options": ["coast", "continent", "desert", "valley"], "explanation": "The coast is the land next to the sea."},
    {"type": "mc", "prompt": "A ___ is very dry land where it almost never rains.", "options": ["desert", "coast", "forest", "valley"], "explanation": "Very little rain falls in a desert, so the land is dry."},
    {"type": "mc", "prompt": "Don't swim here. The water is too ___, and you can't stand in it.", "options": ["deep", "alive", "wet", "bright"], "targetType": "adjective", "explanation": "Deep water goes a long way down, so your feet can't reach the ground."},
    {"type": "mc", "prompt": "Look, the fish on the ground is moving! It is still ___.", "options": ["alive", "deep", "wild", "bright"], "targetType": "adjective", "explanation": "Alive means living. The fish did not die."},
    {"type": "mc", "prompt": "A heavy ___ broke off the mountain and fell onto the road.", "options": ["rock", "bear", "monkey", "field"], "explanation": "A rock is a very big stone, and it can fall down a mountain."},
    {"type": "mc", "prompt": "We stayed inside because the ___ from the sun was too strong.", "options": ["heat", "climate", "nature", "wave"], "targetType": "noun", "explanation": "The hot feeling that comes from the sun is heat."}
  ],
  "A2|vocabulary|11|mc|veryhard": [
    {"type": "mc", "prompt": "Mars is a red ___ that goes around the sun, like the earth.", "options": ["planet", "mountain", "insect", "coast"], "explanation": "Mars and the earth go around the sun. Both are planets."},
    {"type": "mc", "prompt": "A big fire can ___ a whole forest in a few days.", "options": ["destroy", "plant", "protect", "rise"], "explanation": "To destroy something is to break it or hurt it completely."},
    {"type": "mc", "prompt": "Wind and sun can give us ___ to light our homes.", "options": ["energy", "disaster", "fishing", "garbage"], "explanation": "Energy is the power that gives light and makes machines work."},
    {"type": "mc", "prompt": "Our dog made a deep ___ in the garden and put a bone in it.", "options": ["hole", "valley", "lake", "hill"], "explanation": "A hole is an open space in the ground, and a dog can put things in it."},
    {"type": "mc", "prompt": "Please take the ___ out. The kitchen smells very bad.", "options": ["garbage", "disaster", "environment", "nature"], "explanation": "Old food in the garbage can smell bad, so we take it out."},
    {"type": "mc", "prompt": "The big storm was a terrible ___. Hundreds of people lost their homes.", "options": ["disaster", "environment", "farming", "garbage"], "explanation": "A disaster is something very bad that hurts many people."},
    {"type": "mc", "prompt": "My family has worked in ___ for years, growing corn and keeping cows.", "options": ["farming", "danger", "fishing", "pollution"], "explanation": "Growing food and keeping animals is farming."},
    {"type": "mc", "prompt": "Smoke from cars and factories makes a lot of air ___ in big cities.", "options": ["pollution", "farming", "fishing", "nature"], "explanation": "Smoke makes the air dirty, and this is air pollution."}
  ],
  "A2|vocabulary|11|fill|easy": [
    {"type": "fill", "before": "Our boat is going across the", "after": "to a small island.", "answer": "sea", "bank": ["sea", "grass", "moon"], "explanation": "A boat goes on water, and the sea can have islands in it."},
    {"type": "fill", "before": "The", "after": "is blue today, and I can't see any clouds in it.", "answer": "sky", "bank": ["sky", "grass", "spider"], "explanation": "Clouds are in the sky. On a nice day it looks blue."},
    {"type": "fill", "before": "We walked all the way around the", "after": "and watched the boats on the water.", "answer": "lake", "bank": ["lake", "storm", "moon"], "explanation": "You can walk around a lake, because it has land on every side."},
    {"type": "fill", "before": "Close the window, please. A cold", "after": "is coming in.", "answer": "wind", "bank": ["wind", "stone", "frog"], "explanation": "Wind is moving air, so it can come in through a window."},
    {"type": "fill", "before": "The little boy threw a", "after": "into the water.", "answer": "stone", "bank": ["stone", "cloud", "planet"], "explanation": "You can hold a stone in your hand and throw it."},
    {"type": "fill", "before": "I can't find my keys in the", "after": ". Please turn on the lamp.", "answer": "dark", "bank": ["dark", "moon", "sea"], "targetType": "noun", "explanation": "In the dark there is no light, so a lamp helps."},
    {"type": "fill", "before": "I walked home in the rain, so my clothes are", "after": "now.", "answer": "wet", "bank": ["wet", "bright", "wild"], "targetType": "adjective", "explanation": "Rain is water, so it makes clothes wet."},
    {"type": "fill", "before": "We have a", "after": "at home. It is a small, friendly dog.", "answer": "pet", "bank": ["pet", "lake", "cloud"], "explanation": "A dog that lives with a family is a pet."}
  ],
  "A2|vocabulary|11|fill|medium": [
    {"type": "fill", "before": "From space, the", "after": "looks like a blue and green ball.", "answer": "earth", "bank": ["earth", "pet", "hole"], "targetType": "noun", "explanation": "Our planet, the earth, has a lot of blue water and green land."},
    {"type": "fill", "before": "Don't sit on the", "after": ". It is wet after the rain, so take a chair.", "answer": "ground", "bank": ["ground", "wind", "heat"], "explanation": "The ground is what you walk on, and rain makes it wet."},
    {"type": "fill", "before": "Many wild animals live in the", "after": "among the tall trees.", "answer": "forest", "bank": ["forest", "sky", "storm"], "explanation": "A place with a lot of tall trees is a forest."},
    {"type": "fill", "before": "Our horses are eating in the", "after": "next to the farm.", "answer": "field", "bank": ["field", "season", "wave"], "explanation": "A field is land on a farm, where animals can eat."},
    {"type": "fill", "before": "In the summer, our cows eat green", "after": "all day.", "answer": "grass", "bank": ["grass", "wind", "stone"], "explanation": "Cows eat grass, the short green plant in fields."},
    {"type": "fill", "before": "There is a small", "after": "with eight legs on the bathroom wall.", "answer": "spider", "bank": ["spider", "frog", "monkey"], "explanation": "A spider has eight legs."},
    {"type": "fill", "before": "A little green", "after": "jumped into the lake and swam on four legs.", "answer": "frog", "bank": ["frog", "insect", "bear"], "explanation": "Frogs live near water, and they jump very well."},
    {"type": "fill", "before": "The sun is very", "after": "today, so I can't look up at the sky.", "answer": "bright", "bank": ["bright", "wild", "alive"], "targetType": "adjective", "explanation": "A bright sun has a lot of light. It can hurt your eyes."}
  ],
  "A2|vocabulary|11|fill|hard": [
    {"type": "fill", "before": "We all need to take care of", "after": ": the forests, the rivers and the animals.", "answer": "nature", "bank": ["nature", "climate", "pollution", "energy"], "explanation": "Forests, rivers and animals are parts of nature."},
    {"type": "fill", "before": "These are not farm horses. They are", "after": "horses, and nobody owns them.", "answer": "wild", "bank": ["wild", "alive", "deep", "wet"], "targetType": "adjective", "explanation": "Wild animals live free, without an owner."},
    {"type": "fill", "before": "We drove along the", "after": "and looked at the sea all day.", "answer": "coast", "bank": ["coast", "continent", "field", "desert"], "explanation": "The coast follows the sea, so you can see the water from the road."},
    {"type": "fill", "before": "In the hot", "after": ", we saw no trees and no rivers for hundreds of miles.", "answer": "desert", "bank": ["desert", "forest", "sky", "lake"], "explanation": "A desert is very dry, with few trees and little water."},
    {"type": "fill", "before": "The village is in a", "after": "between two high mountains.", "answer": "valley", "bank": ["valley", "coast", "planet", "stone"], "explanation": "The low land between mountains is a valley."},
    {"type": "fill", "before": "A small", "after": "with six legs is walking across my book.", "answer": "insect", "bank": ["insect", "spider", "frog", "bird"], "explanation": "Small animals with six legs are insects."},
    {"type": "fill", "before": "I can hear a", "after": "going around my head again and again.", "answer": "fly", "bank": ["fly", "spider", "frog", "planet"], "targetType": "noun", "explanation": "A fly is a small, noisy insect that goes around people."},
    {"type": "fill", "before": "The", "after": "today is only two degrees, so wear your coat.", "answer": "temperature", "bank": ["temperature", "heat", "rain", "wind"], "explanation": "We use degrees to say the temperature."}
  ],
  "A2|vocabulary|11|fill|veryhard": [
    {"type": "fill", "before": "Jupiter is the biggest", "after": "that goes around our sun.", "answer": "planet", "bank": ["planet", "cloud", "continent", "moon"], "explanation": "Jupiter and the earth are both planets."},
    {"type": "fill", "before": "We must", "after": "these animals, or soon there will be none left.", "answer": "protect", "bank": ["protect", "recycle", "reduce", "plant"], "targetType": "verb", "explanation": "To protect animals is to keep them safe."},
    {"type": "fill", "before": "This old lamp uses a lot of", "after": ", so we always turn it off.", "answer": "energy", "bank": ["energy", "danger", "disaster", "pollution"], "explanation": "Lamps and machines use energy to work."},
    {"type": "fill", "before": "Throwing plastic into rivers is very bad for the", "after": ".", "answer": "environment", "bank": ["environment", "danger", "energy", "disaster"], "explanation": "Rivers are part of the environment, and plastic hurts it."},
    {"type": "fill", "before": "The fire was a terrible", "after": "for the village. Many houses burned down.", "answer": "disaster", "bank": ["disaster", "energy", "fishing", "garbage"], "explanation": "When something hurts many people and homes, it is a disaster."},
    {"type": "fill", "before": "This country has a warm, dry", "after": "all through the year.", "answer": "climate", "bank": ["climate", "nature", "storm", "wave"], "explanation": "Climate is the weather that a place usually has."},
    {"type": "fill", "before": "Modern", "after": "uses big machines to grow food.", "answer": "farming", "bank": ["farming", "energy", "environment", "garbage"], "explanation": "Growing food is farming."},
    {"type": "fill", "before": "The black smoke from that factory puts a lot of", "after": "into our air.", "answer": "pollution", "bank": ["pollution", "danger", "environment", "farming"], "explanation": "Dirty things in the air are pollution."}
  ],
  "A2|vocabulary|11|tf|easy": [
    {"type": "tf", "prompt": "Sea water has salt in it.", "answer": true, "target": "sea", "explanation": "Sea water has a lot of salt. That is why we don't drink it."},
    {"type": "tf", "prompt": "When you look at the sky, you are looking under your feet.", "answer": false, "target": "sky", "explanation": "The sky is above us, so we look up to see it."},
    {"type": "tf", "prompt": "We can often see the moon at night.", "answer": true, "target": "moon", "explanation": "On many nights, the moon is easy to see."},
    {"type": "tf", "prompt": "When there is a very strong wind, trees stay completely still.", "answer": false, "target": "wind", "explanation": "Wind moves things. A strong one moves trees a lot."},
    {"type": "tf", "prompt": "Most stones are very hard.", "answer": true, "target": "stone", "explanation": "You can't push your finger into a stone."},
    {"type": "tf", "prompt": "In the dark, you can see everything very easily.", "answer": false, "target": "dark", "targetType": "noun", "explanation": "There is no light in the dark, so it is hard to see."},
    {"type": "tf", "prompt": "If you stand in the rain with no umbrella, you get wet.", "answer": true, "target": "wet", "targetType": "adjective", "explanation": "Rain is water, and it falls on your hair and clothes."},
    {"type": "tf", "prompt": "Your pet is a wild animal that lives far from people.", "answer": false, "target": "pet", "explanation": "A pet lives with people, in their home."}
  ],
  "A2|vocabulary|11|tf|medium": [
    {"type": "tf", "prompt": "We live on the earth.", "answer": true, "target": "earth", "targetType": "noun", "explanation": "The earth is the planet where all people live."},
    {"type": "tf", "prompt": "When an apple falls to the ground, it goes up into the sky.", "answer": false, "target": "ground", "explanation": "The ground is under us, so things fall down to it."},
    {"type": "tf", "prompt": "Every small hill is higher than the big mountains.", "answer": false, "target": "hill", "explanation": "Mountains are much higher than hills."},
    {"type": "tf", "prompt": "Farmers can grow food in a field.", "answer": true, "target": "field", "explanation": "Many farmers grow potatoes or corn in their fields."},
    {"type": "tf", "prompt": "Grass is usually red and as hard as stone.", "answer": false, "target": "grass", "explanation": "Grass is usually green and soft."},
    {"type": "tf", "prompt": "Spiders have more legs than dogs.", "answer": true, "target": "spider", "explanation": "A spider has eight legs, and a dog has four."},
    {"type": "tf", "prompt": "Frogs can jump and swim.", "answer": true, "target": "frog", "explanation": "Frogs jump on land and swim in water."},
    {"type": "tf", "prompt": "Your room is very bright when it is completely dark.", "answer": false, "target": "bright", "targetType": "adjective", "explanation": "Bright means full of light."}
  ],
  "A2|vocabulary|11|tf|hard": [
    {"type": "tf", "prompt": "People who love nature often enjoy walking in forests.", "answer": true, "target": "nature", "explanation": "A forest is a good place to see trees, birds and other animals."},
    {"type": "tf", "prompt": "A wild animal usually sleeps on a bed in a family's house.", "answer": false, "target": "wild", "targetType": "adjective", "explanation": "Wild animals live outside, away from people."},
    {"type": "tf", "prompt": "A strong wind can make big waves on the sea.", "answer": true, "target": "wave", "explanation": "Wind moves the water, and the water goes up and down."},
    {"type": "tf", "prompt": "It rains very hard almost every day in a desert.", "answer": false, "target": "desert", "explanation": "A desert gets very little rain."},
    {"type": "tf", "prompt": "A valley is the highest part of a mountain.", "answer": false, "target": "valley", "explanation": "A valley is low land. The highest part is the top."},
    {"type": "tf", "prompt": "Most insects are much smaller than people.", "answer": true, "target": "insect", "explanation": "Insects are very small animals, so a person is much bigger."},
    {"type": "tf", "prompt": "A fly is a very big animal that lives only under water.", "answer": false, "target": "fly", "targetType": "noun", "explanation": "A fly is a small insect that moves in the air."},
    {"type": "tf", "prompt": "When the temperature is very low, people usually wear warm clothes.", "answer": true, "target": "temperature", "explanation": "A low temperature means it is cold."}
  ],
  "A2|vocabulary|11|tf|veryhard": [
    {"type": "tf", "prompt": "A warm coat can protect you from the cold.", "answer": true, "target": "protect", "explanation": "The coat keeps you safe from the cold weather."},
    {"type": "tf", "prompt": "To destroy an old house means to build it again.", "answer": false, "target": "destroy", "explanation": "When you destroy a house, you break it down."},
    {"type": "tf", "prompt": "A hole in your pocket can make you lose your money.", "answer": true, "target": "hole", "explanation": "Your money can fall out through it."},
    {"type": "tf", "prompt": "Cleaning a dirty river is good for the environment.", "answer": true, "target": "environment", "explanation": "Clean water helps the animals and plants around it."},
    {"type": "tf", "prompt": "Garbage is something you keep because it is very useful.", "answer": false, "target": "garbage", "explanation": "People throw garbage away because they don't need it."},
    {"type": "tf", "prompt": "If a store reduces its prices, things cost more.", "answer": false, "target": "reduce", "explanation": "To reduce is to make smaller, so things cost less."},
    {"type": "tf", "prompt": "France is a continent with many countries inside it.", "answer": false, "target": "continent", "explanation": "France is one country. Europe is the continent."},
    {"type": "tf", "prompt": "When people recycle paper, it can become new paper.", "answer": true, "target": "recycle", "explanation": "Recycling uses old things again."}
  ],
  "A2|vocabulary|11|match|easy": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "sky", "right": "you look up to see it, with the sun or the stars in it"},
      {"left": "lake", "right": "a large area of water with land around it"},
      {"left": "farm", "right": "to grow food and keep animals on your land", "type": "verb"},
      {"left": "cloud", "right": "a white or gray thing that can bring rain"}
    ], "explanation": "Dark clouds are coming across the sky. The people who farm near the lake are happy, because their land needs water." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "moon", "right": "you see it at night, and it goes around our world"},
      {"left": "stone", "right": "a small, hard thing that you can find on the ground"},
      {"left": "plant", "right": "to put a young tree in the ground", "type": "verb"},
      {"left": "monkey", "right": "an animal that climbs trees and likes bananas"}
    ], "explanation": "I want to plant a tree here, so I take out a big stone. At night, a monkey sits near it and looks at the moon." }
  ],
  "A2|vocabulary|11|match|medium": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "ground", "right": "what you walk on when you are outside"},
      {"left": "forest", "right": "a large place with very many trees"},
      {"left": "storm", "right": "very bad weather with strong wind and heavy rain"},
      {"left": "danger", "right": "when something bad can easily happen to you"}
    ], "explanation": "A storm in a forest is a real danger. Big trees can fall to the ground." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "hill", "right": "a high place that is smaller than a mountain"},
      {"left": "grass", "right": "the short green plant in a park"},
      {"left": "season", "right": "spring or winter, for example"},
      {"left": "bear", "right": "a big, strong, heavy animal with thick hair"}
    ], "explanation": "In the warm season, the grass on the hill grows fast. Be careful: a hungry bear may walk there, too." }
  ],
  "A2|vocabulary|11|match|hard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "wild", "right": "living free, not in a home or on a farm", "type": "adjective"},
      {"left": "coast", "right": "where a country ends and the sea starts"},
      {"left": "deep", "right": "like water where your feet cannot touch the bottom", "type": "adjective"},
      {"left": "rock", "right": "a bird can sit on this big, hard thing by the sea"}
    ], "explanation": "On this coast, wild birds sit on every rock. Under them, the water is cold and deep." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "wave", "right": "water that goes up and down on the sea"},
      {"left": "valley", "right": "you look down at it from the mountains on both sides"},
      {"left": "alive", "right": "still living"},
      {"left": "heat", "right": "you feel a lot of it in the desert in the afternoon", "type": "noun"}
    ], "explanation": "In the summer heat, the valley turns brown, but the old trees stay alive. People drive to the sea and jump into the waves." }
  ],
  "A2|vocabulary|11|match|veryhard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "planet", "right": "the earth or Mars, for example"},
      {"left": "energy", "right": "the sun and the wind can give it to our homes"},
      {"left": "garbage", "right": "things that you throw away"},
      {"left": "reduce", "right": "to use less water than before, for example", "type": "verb"}
    ], "explanation": "We can all help our planet: reduce garbage at home and use less energy." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "protect", "right": "what a coat does for you in a cold wind"},
      {"left": "hole", "right": "an empty space in the ground or in your sock"},
      {"left": "disaster", "right": "something very bad that hurts many people"},
      {"left": "continent", "right": "Asia or Europe, for example"}
    ], "explanation": "A disaster can hit any continent. People protect their homes and close every hole in the walls." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "destroy", "right": "to break something so that it is gone"},
      {"left": "environment", "right": "forests, rivers and clean air are parts of it"},
      {"left": "climate", "right": "in the desert, it is hot and dry the whole year"},
      {"left": "recycle", "right": "to send old bottles to a place that makes new glass"}
    ], "explanation": "Factories can destroy parts of the environment and change the climate. When we recycle, we help a little." }
  ]
});
