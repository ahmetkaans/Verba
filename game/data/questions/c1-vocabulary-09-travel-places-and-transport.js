/* Questions: C1 Vocabulary, theme 9 Travel, Places and Transport (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|9|mc|easy": [
    {"type": "mc", "prompt": "The company sells spare parts for cars and other goods to the ___ industry.", "options": ["auto", "embassy", "landmark", "boundary"], "explanation": "The auto industry makes and sells cars."},
    {"type": "mc", "prompt": "We made a ___ online, so a table for four will be waiting for us at eight.", "options": ["booking", "cargo", "pole", "reconstruction"], "explanation": "You make a booking to keep a table, room or seat for later."},
    {"type": "mc", "prompt": "The storm led to the ___ of our flight, so we had to sleep at the airport.", "options": ["cancellation", "outing", "trail", "landmark"], "explanation": "When a flight does not happen, that is a cancellation."},
    {"type": "mc", "prompt": "The ship carried a ___ of coffee and bananas from Brazil.", "options": ["cargo", "trail", "province", "terrain"], "explanation": "Goods carried by a ship are its cargo."},
    {"type": "mc", "prompt": "The captain saw a black flag and knew that a ___ ship was coming to rob them.", "options": ["pirate", "cancellation", "horizon", "pole"], "explanation": "A pirate steals from ships at sea."},
    {"type": "mc", "prompt": "I lost my passport in Spain, so I went to my country's ___ for help.", "options": ["embassy", "cancellation", "outing", "descent"], "explanation": "An embassy helps its own citizens in a foreign country."},
    {"type": "mc", "prompt": "On Sunday the whole family went on an ___ to the lake with sandwiches and a ball.", "options": ["outing", "embassy", "auto", "interior"], "explanation": "A short trip for fun is an outing."},
    {"type": "mc", "prompt": "We followed a narrow ___ through the forest until we came to a small lake.", "options": ["trail", "cargo", "boundary", "grid"], "explanation": "A trail is a path that people follow outdoors.", "targetType": "noun"}
  ],
  "C1|vocabulary|9|mc|medium": [
    {"type": "mc", "prompt": "The river forms a natural ___ between the two farms, and neither farmer crosses it.", "options": ["boundary", "collision", "carriage", "pirate"], "explanation": "A boundary marks where one area ends."},
    {"type": "mc", "prompt": "Nobody was hurt in the ___ between the bus and the truck, but both were badly damaged.", "options": ["collision", "cargo", "pirate", "restoration"], "explanation": "When two vehicles hit each other, it is a collision."},
    {"type": "mc", "prompt": "In the old film, the princess arrives at the palace in a golden ___ pulled by six white horses.", "options": ["carriage", "intersection", "horizon", "collision"], "explanation": "A carriage is pulled by horses."},
    {"type": "mc", "prompt": "Unlike towns far from the sea, ___ towns depend on fishing and on visitors who come for the beaches.", "options": ["coastal", "medieval", "neighboring", "provincial"], "explanation": "Coastal places are beside the sea."},
    {"type": "mc", "prompt": "The group began to ___ the steep slope before it became too dark to see the path.", "options": ["descend", "assemble", "divert", "erect"], "explanation": "To descend is to go down."},
    {"type": "mc", "prompt": "The long ___ from the top of the hill took us two hours, and our knees hurt.", "options": ["descent", "auto", "booking", "vessel"], "explanation": "Going down is a descent."},
    {"type": "mc", "prompt": "The delivery company has a ___ of forty vans that leave the yard every morning.", "options": ["fleet", "descent", "province", "pathway"], "explanation": "A fleet is a group of vehicles with one owner."},
    {"type": "mc", "prompt": "Turn left at the next ___, where the main road crosses Station Street.", "options": ["intersection", "province", "terrain", "vessel"], "explanation": "Roads cross at an intersection."}
  ],
  "C1|vocabulary|9|mc|hard": [
    {"type": "mc", "prompt": "Our hotel is ___ to the station, so close that the two buildings share a wall.", "options": ["adjacent", "sacred", "medieval", "situated"], "explanation": "A building that touches or nearly touches another is adjacent to it."},
    {"type": "mc", "prompt": "Police had to ___ traffic through the side streets while the bridge was being repaired.", "options": ["divert", "erect", "assemble", "descend"], "explanation": "To divert traffic is to send it another way."},
    {"type": "mc", "prompt": "The city plans to ___ a statue of the writer in front of the public library.", "options": ["erect", "divert", "descend", "depart"], "explanation": "To erect a statue is to put it up."},
    {"type": "mc", "prompt": "The streets form a perfect ___, with every road crossing the others at a right angle.", "options": ["grid", "pathway", "boundary", "terrain"], "explanation": "Streets that cross at right angles form a grid."},
    {"type": "mc", "prompt": "With flights to ninety countries, the airport has become the main ___ for travel in the region.", "options": ["hub", "landmark", "embassy", "pole"], "explanation": "A hub is the central place of an activity."},
    {"type": "mc", "prompt": "The house looks plain from the street, but its ___ is full of light and color.", "options": ["interior", "grid", "heritage", "quest"], "explanation": "The inside of a building is its interior.", "targetType": "noun"},
    {"type": "mc", "prompt": "The island has no hospital, so seriously ill patients are flown to the ___.", "options": ["mainland", "embassy", "landmark", "horizon"], "explanation": "The mainland is the large part of a country, away from its islands."},
    {"type": "mc", "prompt": "My grandfather was a ___ who left his village to look for work in a northern city.", "options": ["migrant", "pirate", "hub", "tourist"], "explanation": "A person who moves to find work is a migrant.", "targetType": "noun"}
  ],
  "C1|vocabulary|9|mc|veryhard": [
    {"type": "mc", "prompt": "The old station is of great ___ interest because of its tall windows and glass roof.", "options": ["architectural", "suburban", "sacred", "coastal"], "explanation": "Something architectural is connected with the design of buildings."},
    {"type": "mc", "prompt": "These songs and dances are part of our ___, and we want our children to learn them.", "options": ["heritage", "quest", "transit", "hub"], "explanation": "What a society passes on from the past is its heritage."},
    {"type": "mc", "prompt": "Better buses and lower fares would improve the ___ of people who do not own a car.", "options": ["mobility", "interior", "mainland", "migrant"], "explanation": "Being able to get around easily is mobility."},
    {"type": "mc", "prompt": "The ___ council is responsible for street cleaning, parks and the town library.", "options": ["municipal", "provincial", "suburban", "adjacent"], "explanation": "A council that runs a town is municipal."},
    {"type": "mc", "prompt": "A stone ___ leads through the rose garden from the back door to the bench.", "options": ["pathway", "boundary", "pole", "landmark"], "explanation": "A narrow way for people on foot is a pathway."},
    {"type": "mc", "prompt": "Laws passed by the ___ government apply only in this region, not in the whole country.", "options": ["provincial", "architectural", "coastal", "adjacent"], "explanation": "A provincial government runs one region, not the whole country."},
    {"type": "mc", "prompt": "After a ___ that lasted eleven years, she finally found the village where her mother was born.", "options": ["quest", "province", "reconstruction", "grid"], "explanation": "A long, difficult search is a quest."},
    {"type": "mc", "prompt": "The ___ of the bridge will take two years, because the flood carried away the whole structure.", "options": ["reconstruction", "transit", "fleet", "quest"], "explanation": "Building something again after it is destroyed is reconstruction."}
  ],
  "C1|vocabulary|9|fill|easy": [
    {"type": "fill", "before": "We were only ", "after": " to the village when it started to rain, with five more kilometers to walk.", "answer": "halfway", "bank": ["halfway", "neighboring", "offshore"], "explanation": "Halfway to a place means at the middle point of the way there."},
    {"type": "fill", "before": "The sun slowly disappeared below the ", "after": ", and the sea turned orange.", "answer": "horizon", "bank": ["horizon", "pathway", "reconstruction"], "explanation": "The sun seems to sink below the horizon."},
    {"type": "fill", "before": "A flag was flying at the top of a tall metal ", "after": " in front of the school.", "answer": "pole", "bank": ["pole", "boundary", "intersection"], "explanation": "A tall straight post is a pole."},
    {"type": "fill", "before": "The old clock tower is a famous ", "after": ", so nobody gets lost in the town.", "answer": "landmark", "bank": ["landmark", "cancellation", "restoration"], "explanation": "A landmark helps people find their way."},
    {"type": "fill", "before": "The fire spread quickly from our town to the ", "after": " village across the river.", "answer": "neighboring", "bank": ["neighboring", "offshore", "architectural"], "explanation": "The next village is the neighboring one."},
    {"type": "fill", "before": "The news from the ", "after": " industry is good: more electric cars were sold this year.", "answer": "auto", "bank": ["auto", "fleet", "vessel"], "explanation": "Car companies belong to the auto industry."},
    {"type": "fill", "before": "I have a ", "after": " for two nights at a small hotel near the station.", "answer": "booking", "bank": ["booking", "pole", "terrain"], "explanation": "A booking means a room is kept for you."},
    {"type": "fill", "before": "Heavy snow caused the ", "after": " of every train, so the station was closed.", "answer": "cancellation", "bank": ["cancellation", "landmark", "province"], "explanation": "When a planned train does not run, that is a cancellation."}
  ],
  "C1|vocabulary|9|fill|medium": [
    {"type": "fill", "before": "Each ", "after": " in the country has its own regional government and its own tax on hotels.", "answer": "province", "bank": ["province", "collision", "trail"], "explanation": "A province is a large part of a country."},
    {"type": "fill", "before": "They left the noisy city center for a quiet ", "after": " street with yards and family houses.", "answer": "suburban", "bank": ["suburban", "offshore", "situated"], "explanation": "Areas at the edge of a city where people live are suburban."},
    {"type": "fill", "before": "The ", "after": " was steep and full of rocks, so we had to push our bikes.", "answer": "terrain", "bank": ["terrain", "carriage", "horizon"], "explanation": "Terrain is the kind of ground you travel over."},
    {"type": "fill", "before": "When the bell rings, all the guests ", "after": " in the hall before the tour begins.", "answer": "assemble", "bank": ["assemble", "descend", "erect"], "explanation": "To assemble is to come together."},
    {"type": "fill", "before": "The coast guard stopped the ", "after": " and checked what it was carrying.", "answer": "vessel", "bank": ["vessel", "auto", "descent"], "explanation": "Vessel is a formal word for a ship."},
    {"type": "fill", "before": "Workers painted a white line to show the ", "after": " of the parking area.", "answer": "boundary", "bank": ["boundary", "booking", "cargo"], "explanation": "The edge of an area is its boundary."},
    {"type": "fill", "before": "The driver braked hard and barely avoided a ", "after": " with a sheep.", "answer": "collision", "bank": ["collision", "pirate", "carriage"], "explanation": "A collision happens when something moving hits another thing."},
    {"type": "fill", "before": "In the museum you can sit in a ", "after": " that once carried guests from the station to the hotel.", "answer": "carriage", "bank": ["carriage", "collision", "boundary"], "explanation": "Before cars, people traveled in a carriage behind horses."}
  ],
  "C1|vocabulary|9|fill|hard": [
    {"type": "fill", "before": "Every fall the ", "after": " of thousands of birds fills the sky above the lake.", "answer": "migration", "bank": ["migration", "reconstruction", "mainland", "migrant"], "explanation": "The regular movement of many animals is their migration."},
    {"type": "fill", "before": "The company builds ", "after": " wind farms that stand in deep water, far from the beaches.", "answer": "offshore", "bank": ["offshore", "suburban", "neighboring", "sacred"], "explanation": "Things out in the sea, away from the coast, are offshore."},
    {"type": "fill", "before": "Visitors must take off their shoes because the ground of the temple is ", "after": " to local people.", "answer": "sacred", "bank": ["sacred", "adjacent", "offshore", "architectural"], "explanation": "If a place is sacred to people, they see it as holy and respect it deeply."},
    {"type": "fill", "before": "The ", "after": " castle was built in the year 1150 and still has its thick stone walls.", "answer": "medieval", "bank": ["medieval", "offshore", "suburban", "municipal"], "explanation": "The year 1150 belongs to the medieval period."},
    {"type": "fill", "before": "The ticket office is ", "after": " to the main entrance, so you will see it as you walk in.", "answer": "adjacent", "bank": ["adjacent", "offshore", "coastal", "provincial"], "explanation": "Something that is adjacent to a place is right next to it."},
    {"type": "fill", "before": "Workers had to ", "after": " the river for a few weeks so that they could repair the old dam.", "answer": "divert", "bank": ["divert", "erect", "assemble", "descend"], "explanation": "You divert a river by making it flow another way."},
    {"type": "fill", "before": "It took the volunteers only an hour to ", "after": " the big tent on the school field.", "answer": "erect", "bank": ["erect", "descend", "divert", "depart"], "explanation": "To erect a tent is to put it up."},
    {"type": "fill", "before": "On the map the new town looks like a ", "after": ", with long straight streets crossing each other.", "answer": "grid", "bank": ["grid", "hub", "quest", "sphere"], "explanation": "Lines that cross to make squares form a grid."}
  ],
  "C1|vocabulary|9|fill|veryhard": [
    {"type": "fill", "before": "The ", "after": " of the old painting took months, as experts removed dirt and repaired small cracks.", "answer": "restoration", "bank": ["restoration", "grid", "migration", "sphere"], "explanation": "Careful repair that brings back the original look is restoration."},
    {"type": "fill", "before": "The hotel is ", "after": " on a hill above the lake, with views in every direction.", "answer": "situated", "bank": ["situated", "architectural", "neighboring", "adjacent"], "explanation": "A building that is situated on a hill is located there."},
    {"type": "fill", "before": "The artist placed a large glass ", "after": " in the square, and the sun shines through it like a lamp.", "answer": "sphere", "bank": ["sphere", "horizon", "trail", "collision"], "explanation": "An object shaped like a ball is a sphere."},
    {"type": "fill", "before": "Several boxes were damaged in ", "after": " somewhere between the factory and the shop.", "answer": "transit", "bank": ["transit", "mobility", "restoration", "migration"], "explanation": "Goods on their way are in transit."},
    {"type": "fill", "before": "The city is famous for its ", "after": " styles, from plain stone churches to tall glass towers.", "answer": "architectural", "bank": ["architectural", "municipal", "coastal", "medieval"], "explanation": "Styles of building are architectural styles."},
    {"type": "fill", "before": "The government wants to protect the national ", "after": ", including old farms and folk music.", "answer": "heritage", "bank": ["heritage", "restoration", "mobility", "transit"], "explanation": "Old buildings and traditions make up a nation's heritage."},
    {"type": "fill", "before": "A broken leg can seriously limit your ", "after": " for several weeks.", "answer": "mobility", "bank": ["mobility", "heritage", "interior", "migrant"], "explanation": "Mobility is the ability to move around."},
    {"type": "fill", "before": "The ", "after": " swimming pool is cheaper than the private club, as the town pays part of the cost.", "answer": "municipal", "bank": ["municipal", "architectural", "medieval", "sacred"], "explanation": "A pool run by the town is municipal."}
  ],
  "C1|vocabulary|9|tf|easy": [
    {"type": "tf", "prompt": "The cargo of a plane is the goods that it carries.", "answer": true, "target": "cargo", "explanation": "Goods that a plane carries for a company are cargo."},
    {"type": "tf", "prompt": "A pirate is someone who protects ships and helps sailors.", "answer": false, "target": "pirate", "explanation": "Pirates attack and rob ships."},
    {"type": "tf", "prompt": "An embassy represents its country in a foreign state.", "answer": true, "target": "embassy", "explanation": "Officials from home work at an embassy abroad."},
    {"type": "tf", "prompt": "An outing is a long stay in a hospital.", "answer": false, "target": "outing", "explanation": "An outing is a short trip made for fun."},
    {"type": "tf", "prompt": "People can walk along a trail through the hills.", "answer": true, "target": "trail", "explanation": "A trail is a path for people on foot.", "targetType": "noun"},
    {"type": "tf", "prompt": "If you are halfway home, you have already arrived.", "answer": false, "target": "halfway", "explanation": "Halfway means that half of the way is still in front of you."},
    {"type": "tf", "prompt": "The horizon is the wall at the back of a theater.", "answer": false, "target": "horizon", "explanation": "The horizon is the far line between the sky and the land or sea."},
    {"type": "tf", "prompt": "A pole can hold a flag or a street light.", "answer": true, "target": "pole", "explanation": "A pole is a long post that can carry things."}
  ],
  "C1|vocabulary|9|tf|medium": [
    {"type": "tf", "prompt": "A coastal village lies near the sea.", "answer": true, "target": "coastal", "explanation": "Coastal means beside the sea."},
    {"type": "tf", "prompt": "To descend a ladder is to climb up it.", "answer": false, "target": "descend", "explanation": "To descend is to go down, not up."},
    {"type": "tf", "prompt": "A descent is the opposite of a climb.", "answer": true, "target": "descent", "explanation": "A descent goes down and a climb goes up."},
    {"type": "tf", "prompt": "A fleet is a single old boat that nobody uses.", "answer": false, "target": "fleet", "explanation": "A fleet is a whole group of ships or vehicles."},
    {"type": "tf", "prompt": "Traffic lights are often found at an intersection.", "answer": true, "target": "intersection", "explanation": "Where roads cross, lights control the traffic."},
    {"type": "tf", "prompt": "A province is a small room in a government office.", "answer": false, "target": "province", "explanation": "A province is a large region of a country."},
    {"type": "tf", "prompt": "A suburban home is usually on a farm far from any city.", "answer": false, "target": "suburban", "explanation": "Suburban homes are at the edge of a city."},
    {"type": "tf", "prompt": "Rough terrain can make a walk much slower.", "answer": true, "target": "terrain", "explanation": "Ground that is hard to cross slows people down."}
  ],
  "C1|vocabulary|9|tf|hard": [
    {"type": "tf", "prompt": "A port where many shipping routes meet can be called a hub.", "answer": true, "target": "hub", "explanation": "A hub is where activity comes together."},
    {"type": "tf", "prompt": "The interior of a car is the paint that you see from the road.", "answer": false, "target": "interior", "explanation": "The interior is the inside, not the outside paint.", "targetType": "noun"},
    {"type": "tf", "prompt": "People on an island may take a boat to the mainland to go shopping.", "answer": true, "target": "mainland", "explanation": "The mainland is the larger land near an island."},
    {"type": "tf", "prompt": "A migrant is a tourist who spends one weekend in a city.", "answer": false, "target": "migrant", "explanation": "A migrant moves to live or work, not for a short vacation.", "targetType": "noun"},
    {"type": "tf", "prompt": "Migration describes the movement of large groups from one area to another.", "answer": true, "target": "migration", "explanation": "Birds and people can both take part in migration."},
    {"type": "tf", "prompt": "An offshore wind farm stands on the beach, just above the water line.", "answer": false, "target": "offshore", "explanation": "Offshore things are out in the sea, not on the shore."},
    {"type": "tf", "prompt": "A place that is sacred to a group is treated with special respect.", "answer": true, "target": "sacred", "explanation": "People treat holy places as sacred."},
    {"type": "tf", "prompt": "A medieval building is one that was built about a hundred years ago.", "answer": false, "target": "medieval", "explanation": "The Middle Ages ended about five hundred years ago."}
  ],
  "C1|vocabulary|9|tf|veryhard": [
    {"type": "tf", "prompt": "A garden pathway is meant for people to walk along.", "answer": true, "target": "pathway", "explanation": "A pathway is a narrow way for walking."},
    {"type": "tf", "prompt": "A provincial newspaper is one that is mainly read in the capital.", "answer": false, "target": "provincial", "explanation": "Provincial refers to one region, outside the capital."},
    {"type": "tf", "prompt": "A quest is a search that may take a long time and much effort.", "answer": true, "target": "quest", "explanation": "People on a quest look hard for something."},
    {"type": "tf", "prompt": "Reconstruction means repairing small cracks without building anything again.", "answer": false, "target": "reconstruction", "explanation": "Reconstruction is building again after damage."},
    {"type": "tf", "prompt": "The restoration of an old chair aims to bring it close to its original condition.", "answer": true, "target": "restoration", "explanation": "Restoring means repairing something so that it looks as it did before."},
    {"type": "tf", "prompt": "A building situated in a valley stands on top of a high hill.", "answer": false, "target": "situated", "explanation": "A valley is low land, and situated tells us where something is."},
    {"type": "tf", "prompt": "A soccer ball is roughly the shape of a sphere.", "answer": true, "target": "sphere", "explanation": "A sphere is round like a ball."},
    {"type": "tf", "prompt": "Goods in transit are being stored in the shop until someone buys them.", "answer": false, "target": "transit", "explanation": "In transit means still on the way."}
  ],
  "C1|vocabulary|9|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "landmark", "right": "something easy to see, such as a tower, that helps you find your way"}, {"left": "neighboring", "right": "just next door, like the village over the hill"}, {"left": "auto", "right": "what a car factory builds for drivers"}, {"left": "booking", "right": "what you make so that a room will be waiting for you"}], "explanation": "The museum, a famous landmark, is on the neighboring street. You need a booking to see the cars that a local auto company gave to it."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "cancellation", "right": "the news that a trip or an event will not take place"}, {"left": "cargo", "right": "boxes and goods loaded into a ship or plane"}, {"left": "pirate", "right": "a robber who sails the sea"}, {"left": "embassy", "right": "where you go abroad if you lose your passport"}], "explanation": "The cancellation of the trip left the cargo in the port. The embassy warned that a pirate group was active near the coast."}
  ],
  "C1|vocabulary|9|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "assemble", "right": "to gather in the square or the hall"}, {"left": "vessel", "right": "a formal word for a ship"}, {"left": "boundary", "right": "where your land stops and mine starts"}, {"left": "descend", "right": "to come down from a mountain"}], "explanation": "Before the vessel crosses the sea boundary, the crew must assemble on deck. Afterwards they descend to their rooms."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "carriage", "right": "what people rode in behind horses before there were cars"}, {"left": "coastal", "right": "describes towns where you can smell the sea"}, {"left": "collision", "right": "two cars crashing into each other"}, {"left": "descent", "right": "the trip down, often harder on the knees than the climb"}], "explanation": "On the coastal road the carriage began a steep descent. The driver slowed down to avoid a collision."}
  ],
  "C1|vocabulary|9|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "adjacent", "right": "sharing a wall with the next room"}, {"left": "divert", "right": "to make traffic go around by another road"}, {"left": "erect", "right": "to put up a tent, a fence or a statue"}, {"left": "grid", "right": "streets planned in straight lines, like squares on paper"}], "explanation": "The workers will erect a fence on the land adjacent to the school. They may divert cars around the grid of narrow streets."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "hub", "right": "the busy airport where many routes meet"}, {"left": "interior", "right": "what you see once you step inside", "type": "noun"}, {"left": "mainland", "right": "what people on an island reach by boat"}, {"left": "migrant", "right": "someone who leaves home to earn money elsewhere", "type": "noun"}], "explanation": "The port is a busy hub on the mainland. Many a migrant has found work painting the interior of ships there."}
  ],
  "C1|vocabulary|9|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "architectural", "right": "connected with how a church or a tower is designed"}, {"left": "heritage", "right": "what a nation receives from the people of its past"}, {"left": "mobility", "right": "how freely people can get around"}, {"left": "municipal", "right": "run by the town, like its swimming pool"}], "explanation": "The municipal museum shows the architectural heritage of the town. Free buses have improved the mobility of older visitors."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "pathway", "right": "a narrow path through a garden"}, {"left": "provincial", "right": "belonging to the region rather than the capital"}, {"left": "quest", "right": "a long hunt for treasure or truth"}, {"left": "reconstruction", "right": "putting up a bridge again after a flood destroyed it"}], "explanation": "A narrow pathway leads to the provincial archive. Her quest for old plans helped with the reconstruction of the church."}
  ]
});
