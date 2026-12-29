/* Questions: C1 Vocabulary, theme 10 Nature and Environment (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|10|mc|easy": [
    {"type": "mc", "prompt": "The fire burned all night, and in the morning only gray ___ was left in the stove.", "options": ["ash", "aluminum", "dam", "preservation"], "explanation": "Ash is what stays after wood has burned."},
    {"type": "mc", "prompt": "In ___, the leaves in our park turn red and gold before they fall.", "options": ["autumn", "lawn", "wildfire", "predator"], "explanation": "Leaves change color in autumn."},
    {"type": "mc", "prompt": "The farmer gets up at ___, when the sky is just starting to become light.", "options": ["dawn", "noon", "nest", "predator"], "explanation": "Dawn is when the day begins to get light."},
    {"type": "mc", "prompt": "We meet for lunch at ___, when both hands of the clock point to twelve.", "options": ["noon", "harvest", "cattle", "debris"], "explanation": "Twelve o'clock in the day is noon."},
    {"type": "mc", "prompt": "The bird built its ___ high in the tree and put three blue eggs in it.", "options": ["nest", "harvest", "debris", "mining"], "explanation": "Birds lay their eggs in a nest."},
    {"type": "mc", "prompt": "Children love to watch the frogs jumping into the ___ behind the school.", "options": ["pond", "nest", "noon", "cattle"], "explanation": "A pond is a small piece of still water."},
    {"type": "mc", "prompt": "On Saturdays Dad cuts the ___ in front of our house with a noisy machine.", "options": ["lawn", "well", "aluminum", "prey"], "explanation": "The short grass of a garden is the lawn."},
    {"type": "mc", "prompt": "Every ___ in the flower bed must be pulled out before it takes over.", "options": ["weed", "nest", "lawn", "remains"], "explanation": "A plant that nobody wants in the garden is a weed."}
  ],
  "C1|vocabulary|10|mc|medium": [
    {"type": "mc", "prompt": "In the old story, a terrible ___ lives in the forest and frightens everyone in the village.", "options": ["beast", "pond", "weed", "cattle"], "explanation": "A beast is a large, frightening animal."},
    {"type": "mc", "prompt": "The farmer keeps about two hundred ___ and sells the milk to a local factory.", "options": ["cattle", "dawn", "pond", "tide"], "explanation": "Cows on a farm are called cattle."},
    {"type": "mc", "prompt": "Electric wires are often made of ___, a brown metal that carries power well.", "options": ["copper", "nest", "well", "wildfire"], "explanation": "Copper is brown with an orange color and is good for wires."},
    {"type": "mc", "prompt": "Drink cans are usually made of ___, because it is light and does not turn brown in the rain.", "options": ["aluminum", "timber", "noon", "beast"], "explanation": "Aluminum is a light metal."},
    {"type": "mc", "prompt": "Engineers built a huge ___ across the river, and a lake slowly formed behind it.", "options": ["dam", "nest", "copper", "remains"], "explanation": "A dam holds back the water of a river."},
    {"type": "mc", "prompt": "After the storm, the beach was covered with ___ from broken boats and roofs.", "options": ["debris", "copper", "ash", "pit"], "explanation": "Broken pieces left behind are debris."},
    {"type": "mc", "prompt": "Farmers dig long channels to ___ the water from their fields after heavy rain.", "options": ["drain", "leak", "shrink", "flourish"], "explanation": "To drain land is to take the water away."},
    {"type": "mc", "prompt": "Check the roof before winter, because rain may ___ through the holes into the bedroom.", "options": ["leak", "shrink", "thrive", "shed"], "explanation": "Water that comes in through a hole leaks.", "targetType": "verb"}
  ],
  "C1|vocabulary|10|mc|hard": [
    {"type": "mc", "prompt": "The valley is mostly ___ land, with wheat and corn growing on both sides of the river.", "options": ["agricultural", "ecological", "marine", "indigenous"], "explanation": "Land used for farming is agricultural."},
    {"type": "mc", "prompt": "The ___ villages were the first to notice that the sea was rising.", "options": ["coastal", "agricultural", "ecological", "marine"], "explanation": "Places beside the sea are coastal."},
    {"type": "mc", "prompt": "Coal ___ gave work to most of the men in the town until the last tunnel closed.", "options": ["mining", "preservation", "stem", "sustainability"], "explanation": "Getting coal out of the ground is mining."},
    {"type": "mc", "prompt": "This large bird is a ___ that hunts mice and other small animals.", "options": ["predator", "stem", "terrain", "preservation"], "explanation": "A hunter in the animal world is a predator."},
    {"type": "mc", "prompt": "The mouse did not move, knowing that it was the ___ of the bird above.", "options": ["prey", "predator", "terrain", "preservation"], "explanation": "An animal that is hunted is prey."},
    {"type": "mc", "prompt": "Some farmers ___ horses that are calm enough for children to ride.", "options": ["breed", "shed", "cultivate", "flourish"], "explanation": "To breed animals is to produce young ones with chosen qualities.", "targetType": "verb"},
    {"type": "mc", "prompt": "Cut the ___ of each rose at an angle so that it can take up more water.", "options": ["stem", "terrain", "predator", "sustainability"], "explanation": "The stem holds up the flower.", "targetType": "noun"},
    {"type": "mc", "prompt": "Many trees ___ their leaves before winter in order to save water.", "options": ["shed", "breed", "conserve", "sustain"], "explanation": "To shed leaves is to drop them."}
  ],
  "C1|vocabulary|10|mc|veryhard": [
    {"type": "mc", "prompt": "Please turn off the tap while you brush your teeth, to help ___ water.", "options": ["conserve", "cultivate", "reproduce", "thrive"], "explanation": "To conserve water is to avoid wasting it."},
    {"type": "mc", "prompt": "Farmers here ___ rice on narrow fields cut into the sides of the hills.", "options": ["cultivate", "conserve", "breed", "flourish"], "explanation": "To cultivate a crop is to grow it."},
    {"type": "mc", "prompt": "The oil spill caused serious ___ damage that affected birds, fish and plants for years.", "options": ["ecological", "agricultural", "fragile", "coastal"], "explanation": "Damage to the balance of living things is ecological."},
    {"type": "mc", "prompt": "This animal is ___ to the island; nobody had to bring it there.", "options": ["indigenous", "marine", "seasonal", "fragile"], "explanation": "A species that belongs to a place from the start is indigenous."},
    {"type": "mc", "prompt": "The ___ scientist spends half the year on a boat, studying large sea animals.", "options": ["marine", "coastal", "indigenous", "ecological"], "explanation": "Science about life in the sea is marine science."},
    {"type": "mc", "prompt": "Coffee plants are believed to ___ in one hot country, from where they spread around the world.", "options": ["originate", "reproduce", "conserve", "sustain"], "explanation": "Where something first began is where it originates."},
    {"type": "mc", "prompt": "The club works for the ___ of the old forest, so that no tree there will be cut down.", "options": ["preservation", "mining", "stem", "remains"], "explanation": "Keeping something as it is means preservation."},
    {"type": "mc", "prompt": "Scientists found the ___ of an ancient boat at the bottom of the lake.", "options": ["remains", "mining", "terrain", "sustainability"], "explanation": "What is left of something very old is its remains."}
  ],
  "C1|vocabulary|10|fill|easy": [
    {"type": "fill", "before": "Please carry this box carefully, because the glass plates inside are very ", "after": ".", "answer": "fragile", "bank": ["fragile", "seasonal", "coastal"], "explanation": "Fragile things break easily."},
    {"type": "fill", "before": "If you wash that wool sweater in very hot water, it may ", "after": " and no longer fit you.", "answer": "shrink", "bank": ["shrink", "leak", "flourish"], "explanation": "Clothes that get smaller shrink."},
    {"type": "fill", "before": "The village has had no pipes for years, so people still take water from the ", "after": ".", "answer": "well", "bank": ["well", "debris", "tide"], "explanation": "A well is a deep hole that gives water."},
    {"type": "fill", "before": "This year the apple ", "after": " was so good that we had more fruit than we could eat.", "answer": "harvest", "bank": ["harvest", "ash", "beast"], "explanation": "The crops that are collected are the harvest.", "targetType": "noun"},
    {"type": "fill", "before": "After the fire, we cleaned the gray ", "after": " out of the oven.", "answer": "ash", "bank": ["ash", "well", "dam"], "explanation": "The powder left after burning is ash."},
    {"type": "fill", "before": "The school year starts in ", "after": ", when the days slowly become cooler.", "answer": "autumn", "bank": ["autumn", "dawn", "timber"], "explanation": "Autumn comes after summer."},
    {"type": "fill", "before": "The boat left at ", "after": ", while the town was still asleep and the sky was pink.", "answer": "dawn", "bank": ["dawn", "weed", "beast"], "explanation": "Early light means dawn."},
    {"type": "fill", "before": "The sun is at its highest around ", "after": ", so stay in the shade then.", "answer": "noon", "bank": ["noon", "cattle", "copper"], "explanation": "The sun is strongest in the middle of the day."}
  ],
  "C1|vocabulary|10|fill|medium": [
    {"type": "fill", "before": "The workers made a deep ", "after": " to get the sand out of the ground.", "answer": "pit", "bank": ["pit", "weed", "nest"], "explanation": "A large hole in the earth is a pit."},
    {"type": "fill", "before": "The house is built of ", "after": " from the forests in the north.", "answer": "timber", "bank": ["timber", "tide", "wildfire"], "explanation": "Wood for building is timber."},
    {"type": "fill", "before": "We can only walk across to the island when the ", "after": " is out.", "answer": "tide", "bank": ["tide", "pit", "remains"], "explanation": "The sea goes out and comes back with the tide."},
    {"type": "fill", "before": "The ", "after": " destroyed thousands of trees before the firefighters could stop it.", "answer": "wildfire", "bank": ["wildfire", "ash", "noon"], "explanation": "A fire that spreads through wild land is a wildfire."},
    {"type": "fill", "before": "In the park, the children stared at the huge ", "after": " with long, sharp teeth.", "answer": "beast", "bank": ["beast", "lawn", "harvest"], "explanation": "A big, dangerous animal can be called a beast."},
    {"type": "fill", "before": "The ", "after": " were standing in the field, waiting to be milked.", "answer": "cattle", "bank": ["cattle", "aluminum", "pit"], "explanation": "Cows are one kind of cattle."},
    {"type": "fill", "before": "The pipes in the old building are made of ", "after": ", which has turned brown over the years.", "answer": "copper", "bank": ["copper", "dawn", "pond"], "explanation": "Copper is a soft metal with a color between orange and brown."},
    {"type": "fill", "before": "Bikes made of ", "after": " are light enough to carry up the stairs.", "answer": "aluminum", "bank": ["aluminum", "timber", "dam"], "explanation": "A light metal makes a light bike."}
  ],
  "C1|vocabulary|10|fill|hard": [
    {"type": "fill", "before": "Tomatoes ", "after": " in this warm, sunny spot, and every plant is covered with fruit.", "answer": "thrive", "bank": ["thrive", "originate", "drain", "conserve"], "explanation": "Plants that grow very well thrive."},
    {"type": "fill", "before": "Trade began to ", "after": " after the new harbor opened, and many shops appeared.", "answer": "flourish", "bank": ["flourish", "shed", "breed", "reproduce"], "explanation": "To flourish is to develop successfully."},
    {"type": "fill", "before": "The ", "after": " is too rough for cars, so the guards travel on horses.", "answer": "terrain", "bank": ["terrain", "mining", "prey", "sustainability"], "explanation": "Terrain is the land you have to cross."},
    {"type": "fill", "before": "The government gives loans for ", "after": " machines that farmers need.", "answer": "agricultural", "bank": ["agricultural", "coastal", "marine", "indigenous"], "explanation": "These machines are used in farming."},
    {"type": "fill", "before": "We took the", "after": " road along the cliffs, so we could see the ocean all the way.", "answer": "coastal", "bank": ["coastal", "agricultural", "indigenous", "fragile"], "explanation": "A road by the sea is coastal."},
    {"type": "fill", "before": "The town grew around copper ", "after": ", and the old entrances to the tunnels can still be seen.", "answer": "mining", "bank": ["mining", "prey", "stem", "terrain"], "explanation": "Mining takes metal from under the ground."},
    {"type": "fill", "before": "The lion is a powerful ", "after": " that usually hunts at night.", "answer": "predator", "bank": ["predator", "prey", "stem", "sustainability"], "explanation": "Animals that hunt others are predators."},
    {"type": "fill", "before": "The wolf followed its ", "after": " for miles across the snow.", "answer": "prey", "bank": ["prey", "terrain", "predator", "preservation"], "explanation": "The animal a hunter follows is its prey."}
  ],
  "C1|vocabulary|10|fill|veryhard": [
    {"type": "fill", "before": "Mice ", "after": " very quickly, so their number can double within a few months.", "answer": "reproduce", "bank": ["reproduce", "conserve", "sustain", "originate"], "explanation": "Animals that have many young reproduce fast."},
    {"type": "fill", "before": "Picking fruit is ", "after": " work, so the jobs disappear when the summer ends.", "answer": "seasonal", "bank": ["seasonal", "marine", "ecological", "agricultural"], "explanation": "Work needed only at one time of year is seasonal."},
    {"type": "fill", "before": "There is not enough grass on this dry hill to ", "after": " a large herd.", "answer": "sustain", "bank": ["sustain", "cultivate", "shed", "flourish"], "explanation": "To sustain animals is to give them enough to live on."},
    {"type": "fill", "before": "The new report asks whether cutting so many trees is good for the ", "after": " of the forest.", "answer": "sustainability", "bank": ["sustainability", "remains", "mining", "prey"], "explanation": "Sustainability asks whether something can go on for a long time."},
    {"type": "fill", "before": "We should ", "after": " energy by switching off the lights when we leave a room.", "answer": "conserve", "bank": ["conserve", "cultivate", "reproduce", "originate"], "explanation": "Saving energy means conserving it."},
    {"type": "fill", "before": "The soil is so poor that it is hard to ", "after": " anything here except grass.", "answer": "cultivate", "bank": ["cultivate", "shed", "originate", "reproduce"], "explanation": "To cultivate land is to grow plants on it."},
    {"type": "fill", "before": "The factory was closed after its waste caused ", "after": " problems in the river.", "answer": "ecological", "bank": ["ecological", "seasonal", "agricultural", "fragile"], "explanation": "Problems for living things and their surroundings are ecological."},
    {"type": "fill", "before": "The ", "after": " people of the island have their own language, much older than English.", "answer": "indigenous", "bank": ["indigenous", "seasonal", "fragile", "coastal"], "explanation": "People who lived somewhere first are indigenous."}
  ],
  "C1|vocabulary|10|tf|easy": [
    {"type": "tf", "prompt": "A nest is a place where birds lay their eggs.", "answer": true, "target": "nest", "explanation": "Birds build nests for their eggs and young."},
    {"type": "tf", "prompt": "A pond is a very large sea with high waves.", "answer": false, "target": "pond", "explanation": "A pond is small and its water is still."},
    {"type": "tf", "prompt": "A lawn is usually covered with short grass.", "answer": true, "target": "lawn", "explanation": "People cut a lawn to keep the grass short."},
    {"type": "tf", "prompt": "A weed is a flower that a gardener plants with great care.", "answer": false, "target": "weed", "explanation": "People pull weeds out of their gardens."},
    {"type": "tf", "prompt": "A fragile glass can break if you drop it.", "answer": true, "target": "fragile", "explanation": "Fragile things are easy to damage."},
    {"type": "tf", "prompt": "To shrink means to grow much bigger.", "answer": false, "target": "shrink", "explanation": "To shrink is to become smaller."},
    {"type": "tf", "prompt": "A well can give a village its drinking water.", "answer": true, "target": "well", "explanation": "People draw water from a well."},
    {"type": "tf", "prompt": "The harvest is the time when farmers first put seeds in the ground.", "answer": false, "target": "harvest", "explanation": "The harvest is when crops are collected.", "targetType": "noun"}
  ],
  "C1|vocabulary|10|tf|medium": [
    {"type": "tf", "prompt": "A dam holds back water in a river.", "answer": true, "target": "dam", "explanation": "Behind a dam the water forms a lake."},
    {"type": "tf", "prompt": "Debris is a new product that is still in its box.", "answer": false, "target": "debris", "explanation": "Debris is what is left of broken things."},
    {"type": "tf", "prompt": "To drain a bath is to let the water out of it.", "answer": true, "target": "drain", "explanation": "Draining takes the water away."},
    {"type": "tf", "prompt": "A cup that does not leak has a hole in the bottom.", "answer": false, "target": "leak", "explanation": "A cup with a hole leaks.", "targetType": "verb"},
    {"type": "tf", "prompt": "A pit is a hole that goes down into the ground.", "answer": true, "target": "pit", "explanation": "Pits are deep holes."},
    {"type": "tf", "prompt": "Timber is a kind of soft metal used in wires.", "answer": false, "target": "timber", "explanation": "Timber is wood."},
    {"type": "tf", "prompt": "The tide makes the sea level go up and down.", "answer": true, "target": "tide", "explanation": "The water rises and falls with the tide."},
    {"type": "tf", "prompt": "A wildfire is a small flame on a birthday candle.", "answer": false, "target": "wildfire", "explanation": "A wildfire is large and hard to control."}
  ],
  "C1|vocabulary|10|tf|hard": [
    {"type": "tf", "prompt": "Agricultural workers are people who work in farming.", "answer": true, "target": "agricultural", "explanation": "Farm work is agricultural work."},
    {"type": "tf", "prompt": "A coastal town is one built beside a river, far from the sea.", "answer": false, "target": "coastal", "explanation": "Coastal towns are beside the sea."},
    {"type": "tf", "prompt": "To breed dogs means to teach them to obey orders.", "answer": false, "target": "breed", "explanation": "Breeding is producing young animals.", "targetType": "verb"},
    {"type": "tf", "prompt": "A snake may shed its skin several times in a year.", "answer": true, "target": "shed", "explanation": "The old skin comes off and new skin appears."},
    {"type": "tf", "prompt": "The stem of a plant is the part hidden under the soil that takes up water.", "answer": false, "target": "stem", "explanation": "The stem holds the leaves; the part under the soil is the root.", "targetType": "noun"},
    {"type": "tf", "prompt": "A plant that thrives is only just managing to stay alive.", "answer": false, "target": "thrive", "explanation": "A thriving plant is healthy and strong."},
    {"type": "tf", "prompt": "A business that flourishes is growing and doing well.", "answer": true, "target": "flourish", "explanation": "Success is what flourishing means."},
    {"type": "tf", "prompt": "Even, smooth terrain is usually easy to cross.", "answer": true, "target": "terrain", "explanation": "Easy ground lets people move quickly."}
  ],
  "C1|vocabulary|10|tf|veryhard": [
    {"type": "tf", "prompt": "Marine animals are animals that live in the sea.", "answer": true, "target": "marine", "explanation": "Many large and small marine animals live in the ocean."},
    {"type": "tf", "prompt": "If a custom originates in a village, the village is where it first began.", "answer": true, "target": "originate", "explanation": "The place of its beginning is where it originates."},
    {"type": "tf", "prompt": "Preservation means building a new copy of an old building.", "answer": false, "target": "preservation", "explanation": "Preservation keeps things as they are."},
    {"type": "tf", "prompt": "The remains of a castle are the plans that were drawn before it was built.", "answer": false, "target": "remains", "explanation": "Remains are what is left afterwards."},
    {"type": "tf", "prompt": "When plants reproduce, new plants appear.", "answer": true, "target": "reproduce", "explanation": "Seeds are one way in which plants reproduce."},
    {"type": "tf", "prompt": "A seasonal job is one that you do at the same hour every day.", "answer": false, "target": "seasonal", "explanation": "Seasonal things happen only at certain times of year."},
    {"type": "tf", "prompt": "To sustain a fire is to light it for the first time.", "answer": false, "target": "sustain", "explanation": "To sustain something is to keep it going."},
    {"type": "tf", "prompt": "Sustainability is about meeting needs today without spoiling nature for the future.", "answer": true, "target": "sustainability", "explanation": "It looks at the long term."}
  ],
  "C1|vocabulary|10|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "ash", "right": "what a fire leaves at the bottom of the stove"}, {"left": "dawn", "right": "when the birds wake and the sky turns pink"}, {"left": "nest", "right": "where a mother bird sits on her eggs"}, {"left": "weed", "right": "the plant a gardener pulls out"}], "explanation": "At dawn a bird carried a dry weed to its nest. The ash from our fire was still warm."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "autumn", "right": "when the trees turn yellow and red"}, {"left": "noon", "right": "when the clock shows twelve and the sun is high"}, {"left": "pond", "right": "a quiet spot of water where water birds and frogs live"}, {"left": "lawn", "right": "the green grass you cut in front of a house"}], "explanation": "In autumn the lawn is covered with leaves. At noon we clean them away from the pond."}
  ],
  "C1|vocabulary|10|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "beast", "right": "a wild creature that frightens people in old stories"}, {"left": "copper", "right": "the soft brown metal inside electric wires"}, {"left": "dam", "right": "the wall that turns a river into a lake"}, {"left": "debris", "right": "broken pieces left around after a storm"}], "explanation": "The flood pushed debris against the dam. Children say a beast lives there and guards an old copper bell."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "cattle", "right": "the herd a farmer keeps for milk and meat"}, {"left": "aluminum", "right": "the light metal of drink cans"}, {"left": "drain", "right": "to let the water run out of a field"}, {"left": "leak", "right": "what a cracked pipe does", "type": "verb"}], "explanation": "Water began to leak from the aluminum tank of the cattle. The farmer had to drain it."}
  ],
  "C1|vocabulary|10|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "mining", "right": "digging under the earth for metals"}, {"left": "predator", "right": "the hunter, such as a wolf"}, {"left": "stem", "right": "what holds up the head of a flower", "type": "noun"}, {"left": "thrive", "right": "to do really well, like a plant in rich soil"}], "explanation": "Since the mining stopped, wild flowers thrive on the old site, and a small predator hides among their thick stems."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "prey", "right": "the hunted, such as a mouse"}, {"left": "breed", "right": "to raise young dogs from chosen parents", "type": "verb"}, {"left": "shed", "right": "what a snake does with its old skin"}, {"left": "flourish", "right": "to grow busy and successful, like a town with new trade"}], "explanation": "Snakes shed their skin and breed in these woods. Large birds flourish here too, because there is so much prey."}
  ],
  "C1|vocabulary|10|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "conserve", "right": "to use water carefully so that it lasts"}, {"left": "cultivate", "right": "to dig a field and plant it"}, {"left": "ecological", "right": "to do with the balance between living things"}, {"left": "indigenous", "right": "native to the land, not carried in from abroad"}], "explanation": "Indigenous farmers cultivate the valley with great care. They conserve water and avoid ecological damage."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "marine", "right": "found in the ocean"}, {"left": "originate", "right": "to have its first beginning somewhere"}, {"left": "preservation", "right": "protecting an old forest so that it does not change"}, {"left": "remains", "right": "bones or walls left from long ago"}], "explanation": "The preservation of the remains is a job for marine experts. They think the old ship may originate from Spain."}
  ]
});
