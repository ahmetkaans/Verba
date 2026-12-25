/* Questions: B1 Vocabulary, theme 8 Travel and Places (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|8|mc|easy": [
    {"type": "mc", "prompt": "There is no traffic and no noise here. It is a very ___ place.", "options": ["peaceful", "northern", "central", "southern"], "explanation": "Peaceful means quiet and calm, with no noise."},
    {"type": "mc", "prompt": "Don't stand too close to the ___ of the roof, or you could fall.", "options": ["edge", "highway", "sail", "captain"], "explanation": "The edge is where the roof ends, so it is easy to fall there."},
    {"type": "mc", "prompt": "We must stop at the gas station because the car needs more ___.", "options": ["fuel", "countryside", "entry", "departure"], "explanation": "Gas is a kind of fuel. The engine cannot work without it."},
    {"type": "mc", "prompt": "On our ship, the ___ told all the sailors to get ready.", "options": ["captain", "wing", "path", "package"], "explanation": "The captain is the person in charge of a ship."},
    {"type": "mc", "prompt": "We sat on the ___ of the river and put our feet in the water.", "options": ["bank", "helicopter", "agent", "package"], "explanation": "The ground along the side of a river is its bank."},
    {"type": "mc", "prompt": "Passengers can ___ the plane now. Please have your tickets ready.", "options": ["board", "fasten", "exchange", "transport"], "explanation": "To board a plane means to get on it."},
    {"type": "mc", "prompt": "We walked one by one along a narrow ___ through the forest.", "options": ["path", "sailor", "tent", "wing"], "explanation": "People walk along a path, which is narrow."},
    {"type": "mc", "prompt": "The ___ from Istanbul to Paris by train took us three days.", "options": ["journey", "signal", "currency", "entry"], "explanation": "We call a long trip from one place to another a journey."}
  ],
  "B1|vocabulary|8|mc|medium": [
    {"type": "mc", "prompt": "Be at the station ten minutes before ___, or the train will leave without you.", "options": ["departure", "pass", "exchange", "reservation"], "explanation": "Departure is the time when the train leaves."},
    {"type": "mc", "prompt": "When the wind filled the ___, our little boat started to move.", "options": ["sail", "fuel", "bank", "helicopter"], "explanation": "A sail catches the wind and moves a boat."},
    {"type": "mc", "prompt": "My uncle, who works on a big ship and spends months at sea, is a ___.", "options": ["sailor", "local", "package", "border"], "explanation": "A sailor is a person who works on a ship."},
    {"type": "mc", "prompt": "Ask a ___ about restaurants, because people who live here know the best ones.", "options": ["local", "captain", "tire", "tube"], "explanation": "People who live in a place are its locals."},
    {"type": "mc", "prompt": "At the ___ between the two countries, our passports were checked by the police.", "options": ["border", "bank", "entrance", "district"], "explanation": "Two countries meet at a border."},
    {"type": "mc", "prompt": "The hotel is in a great ___, close to both the beach and the stores.", "options": ["location", "statue", "port", "tube"], "explanation": "The location of a hotel is the place where it is."},
    {"type": "mc", "prompt": "The museum is ___ next to the main station, so you can't miss it.", "options": ["located", "eastern", "peaceful", "northern"], "explanation": "Located next to the station means that it is in that place."},
    {"type": "mc", "prompt": "Our hotel is very ___. It is right in the middle of the city.", "options": ["central", "western", "eastern", "historic"], "explanation": "A central place is in or near the middle."}
  ],
  "B1|vocabulary|8|mc|hard": [
    {"type": "mc", "prompt": "We heard the ___ at the station: all trains to the north were late.", "options": ["announcement", "arrival", "departure", "connection"], "explanation": "An announcement tells many people something important."},
    {"type": "mc", "prompt": "We want to ___ the old town on foot and see what we can discover.", "options": ["explore", "transport", "board", "confirm"], "explanation": "When you explore a place, you go around it to learn about it."},
    {"type": "mc", "prompt": "Big trucks ___ fresh fruit from the farms to the city markets.", "options": ["transport", "board", "explore", "fasten"], "explanation": "To transport things is to carry them from one place to another."},
    {"type": "mc", "prompt": "With a bus ___ for the whole month, you can ride as often as you like.", "options": ["pass", "signal", "currency", "announcement"], "explanation": "A bus pass is a card that lets you travel many times."},
    {"type": "mc", "prompt": "We found a quiet ___ under a tree and had our lunch there.", "options": ["spot", "exit", "entrance", "tire"], "explanation": "Spot means a particular place."},
    {"type": "mc", "prompt": "The old tower is the most famous ___ in our city, and visitors love it.", "options": ["sight", "entrance", "port", "district"], "explanation": "A sight is an interesting place that visitors go to see."},
    {"type": "mc", "prompt": "The train driver waited for the ___ to turn green before he started.", "options": ["signal", "pass", "announcement", "luxury"], "explanation": "A signal is a light or sign that tells a driver what to do.", "targetType": "noun"},
    {"type": "mc", "prompt": "If our first train is late, we will miss our ___ to Rome.", "options": ["connection", "arrival", "entry", "luxury"], "explanation": "A connection is the next train or plane on the same trip."}
  ],
  "B1|vocabulary|8|mc|veryhard": [
    {"type": "mc", "prompt": "The euro is the ___ of many countries in Europe, such as France.", "options": ["currency", "signal", "luxury", "announcement"], "explanation": "Each country's money is called its currency."},
    {"type": "mc", "prompt": "It was a ___ day for both countries when they finally made peace.", "options": ["historic", "remote", "native", "located"], "explanation": "A historic day is important in history."},
    {"type": "mc", "prompt": "You will be asked to ___ your seat belt before the plane takes off.", "options": ["fasten", "confirm", "exchange", "explore"], "explanation": "You fasten a belt when you close its two parts."},
    {"type": "mc", "prompt": "Our travel ___ found us cheap flights and a good hotel.", "options": ["agent", "sailor", "captain", "local"], "explanation": "A travel agent arranges trips for other people."},
    {"type": "mc", "prompt": "The train is ___ at six, so we still have ten minutes to wait.", "options": ["due", "remote", "convenient", "historic"], "explanation": "If a train is due at six, people expect it at six."},
    {"type": "mc", "prompt": "The city is divided into ten ___, and each one has its own police station.", "options": ["districts", "banks", "paths", "edges"], "target": "district", "explanation": "A district is one part of a city."},
    {"type": "mc", "prompt": "I took a ___ of hand cream out of my bag and pressed some onto my fingers.", "options": ["tube", "tent", "statue", "path"], "explanation": "A tube is a soft container that you press."},
    {"type": "mc", "prompt": "Ali's ___ language is Spanish, but he also speaks good English.", "options": ["native", "overseas", "remote", "convenient"], "explanation": "Your native language is the first one you learn, where you were born.", "targetType": "adjective"}
  ],
  "B1|vocabulary|8|fill|easy": [
    {"type": "fill", "before": "We are going to ", "after": " the old city by bus and visit all its famous places.", "answer": "tour", "bank": ["tour", "fasten", "locate"], "explanation": "To tour a city is to travel around it and visit its parts."},
    {"type": "fill", "before": "The main ", "after": " of the museum is on Park Street, so go in there.", "answer": "entrance", "bank": ["entrance", "sail", "border"], "explanation": "The entrance is the door where you go in."},
    {"type": "fill", "before": "When the movie ended, everyone left the theater through the back ", "after": ".", "answer": "exit", "bank": ["exit", "sailor", "district"], "explanation": "An exit is a door that you use to leave."},
    {"type": "fill", "before": "A ", "after": " landed on the roof of the hospital.", "answer": "helicopter", "bank": ["helicopter", "countryside", "path"], "explanation": "A helicopter can come down on a small place, such as a roof."},
    {"type": "fill", "before": "We slept in a small ", "after": " at the camp, next to the lake.", "answer": "tent", "bank": ["tent", "port", "bank"], "explanation": "When you camp, you often sleep in a tent."},
    {"type": "fill", "before": "I love the ", "after": ", with its green fields, small farms and fresh air.", "answer": "countryside", "bank": ["countryside", "helicopter", "wing"], "explanation": "The countryside is the land outside towns and cities."},
    {"type": "fill", "before": "In the middle of the square there is a stone ", "after": " of a king on his horse.", "answer": "statue", "bank": ["statue", "helicopter", "highway"], "explanation": "A statue is a figure made of stone or metal."},
    {"type": "fill", "before": "At night, our village is so ", "after": " that you can only hear the birds.", "answer": "peaceful", "bank": ["peaceful", "eastern", "located"], "explanation": "A peaceful village is very quiet and calm."}
  ],
  "B1|vocabulary|8|fill|medium": [
    {"type": "fill", "before": "We drove north from the capital to see the ", "after": " mountains.", "answer": "northern", "bank": ["northern", "convenient", "overseas"], "explanation": "Northern means in the north."},
    {"type": "fill", "before": "We flew south to enjoy the warm ", "after": " beaches of the country.", "answer": "southern", "bank": ["southern", "due", "native"], "explanation": "Southern means in the south."},
    {"type": "fill", "before": "The sun comes up in the east, so we see it in the ", "after": " sky.", "answer": "eastern", "bank": ["eastern", "central", "northern"], "explanation": "The sun comes up in the east."},
    {"type": "fill", "before": "The sun goes down in the west, so we see it in the ", "after": " sky.", "answer": "western", "bank": ["western", "central", "southern"], "explanation": "Western means in the west."},
    {"type": "fill", "before": "The big ship came into the ", "after": " to take on more boxes.", "answer": "port", "bank": ["port", "statue", "tire"], "explanation": "A port is a place where ships stop."},
    {"type": "fill", "before": "All the way to the next city, we drove fast on the ", "after": ".", "answer": "highway", "bank": ["highway", "fuel", "tent"], "explanation": "A highway is a wide main road for cars."},
    {"type": "fill", "before": "On our ", "after": " at the hotel, a man took our bags to the room.", "answer": "arrival", "bank": ["arrival", "currency", "reservation"], "explanation": "Arrival is the moment when you get to a place."},
    {"type": "fill", "before": "The plane's ", "after": " is at nine: it leaves London then and gets to Rome later.", "answer": "departure", "bank": ["departure", "arrival", "reservation"], "explanation": "Departure is the time when a plane leaves."}
  ],
  "B1|vocabulary|8|fill|hard": [
    {"type": "fill", "before": "You can ", "after": " your dollars for euros at the bank near the station.", "answer": "exchange", "bank": ["exchange", "confirm", "locate", "explore"], "explanation": "To exchange money is to give one kind and get a different kind.", "targetType": "verb"},
    {"type": "fill", "before": "We bought a vacation ", "after": " with the flights and the hotel in one price.", "answer": "package", "bank": ["package", "tent", "tube", "path"], "explanation": "A vacation package puts travel and a hotel together."},
    {"type": "fill", "before": "From my window seat, I could see the long ", "after": " of the plane.", "answer": "wing", "bank": ["wing", "sail", "fuel", "highway"], "explanation": "A plane has two wings, one on each side."},
    {"type": "fill", "before": "One ", "after": " on our car has a hole in it, so Dad is changing it.", "answer": "tire", "bank": ["tire", "sail", "fuel", "statue"], "explanation": "A tire is the black ring around a wheel."},
    {"type": "fill", "before": "The bus driver asked me for my ", "after": ", so I said, \"Rome, please.\"", "answer": "destination", "bank": ["destination", "spot", "sight", "tube"], "explanation": "Your destination is the place where you are going."},
    {"type": "fill", "before": "I have a ", "after": " for a double room for two nights, under the name Smith.", "answer": "reservation", "bank": ["reservation", "departure", "journey", "connection"], "explanation": "A reservation keeps a room for you."},
    {"type": "fill", "before": "Please call the hotel to ", "after": " that our room is still ready for Friday.", "answer": "confirm", "bank": ["confirm", "exchange", "locate", "transport"], "explanation": "To confirm is to make sure that something is really arranged."},
    {"type": "fill", "before": "Listen! The captain is going to make one more ", "after": " about our new arrival time.", "answer": "announcement", "bank": ["announcement", "entry", "journey", "reservation"], "explanation": "People make an announcement to tell everyone something."}
  ],
  "B1|vocabulary|8|fill|veryhard": [
    {"type": "fill", "before": "Look, the sign on the door says \"No ", "after": ",\" so we can't go in.", "answer": "entry", "bank": ["entry", "departure", "journey", "connection"], "explanation": "\"No entry\" means that you must not go in."},
    {"type": "fill", "before": "They live on a ", "after": " farm, hours away from the nearest town.", "answer": "remote", "bank": ["remote", "central", "native", "due"], "explanation": "A remote place is far from other places."},
    {"type": "fill", "before": "I have been looking for our hotel on this map. Can you ", "after": " it for me?", "answer": "locate", "bank": ["locate", "confirm", "fasten", "tour"], "explanation": "To locate something is to find where it is."},
    {"type": "fill", "before": "Our hotel is very ", "after": " because the station is just across the street.", "answer": "convenient", "bank": ["convenient", "remote", "native", "overseas"], "explanation": "Something convenient is easy to get to and saves time."},
    {"type": "fill", "before": "For my family, dinner at an expensive restaurant is a ", "after": ", not something we do every week.", "answer": "luxury", "bank": ["luxury", "currency", "pass", "signal"], "explanation": "A luxury is a pleasant, expensive thing that you do not need."},
    {"type": "fill", "before": "Next year Maria will take her first ", "after": " trip, to a country across the sea.", "answer": "overseas", "bank": ["overseas", "due", "central", "located"], "explanation": "An overseas trip goes to another country across the sea."},
    {"type": "fill", "before": "The new water park is a big ", "after": " for families in the summer.", "answer": "attraction", "bank": ["attraction", "entrance", "port", "district"], "explanation": "An attraction is something that visitors want to see or do."},
    {"type": "fill", "before": "At the airport, you can change your money into the ", "after": " of the country you are visiting.", "answer": "currency", "bank": ["currency", "pass", "luxury", "announcement"], "explanation": "Each country uses its own currency to pay for things."}
  ],
  "B1|vocabulary|8|tf|easy": [
    {"type": "tf", "prompt": "The edge of a table is the part in the middle of it.", "answer": false, "target": "edge", "explanation": "The edge is where the table ends, not the middle."},
    {"type": "tf", "prompt": "A car needs fuel to make its engine work.", "answer": true, "target": "fuel", "explanation": "Without fuel, such as gas, the engine stops."},
    {"type": "tf", "prompt": "The captain of a ship tells the sailors what to do.", "answer": true, "target": "captain", "explanation": "The captain is in charge of the ship."},
    {"type": "tf", "prompt": "The bank of a river is the water in the middle of it.", "answer": false, "target": "bank", "explanation": "The bank is the ground along the side of a river."},
    {"type": "tf", "prompt": "You board a plane before it takes off.", "answer": true, "target": "board", "explanation": "To board is to get on."},
    {"type": "tf", "prompt": "A path is a very wide road for hundreds of fast cars.", "answer": false, "target": "path", "explanation": "A path is narrow and is for people who walk."},
    {"type": "tf", "prompt": "A long journey by train can take a whole day.", "answer": true, "target": "journey", "explanation": "A journey is a trip, and some trips are very long."},
    {"type": "tf", "prompt": "If you tour a country, you stay in one room all the time.", "answer": false, "target": "tour", "explanation": "When you tour, you travel around and visit places."}
  ],
  "B1|vocabulary|8|tf|medium": [
    {"type": "tf", "prompt": "The wind pushes against the sail and moves the boat.", "answer": true, "target": "sail", "explanation": "A sail catches the wind."},
    {"type": "tf", "prompt": "A sailor usually works in an office far from the water.", "answer": false, "target": "sailor", "explanation": "A sailor works on a ship."},
    {"type": "tf", "prompt": "A local often knows good places that visitors do not know.", "answer": true, "target": "local", "explanation": "A local lives there, so they know the area well."},
    {"type": "tf", "prompt": "A border is the road from your house to your school.", "answer": false, "target": "border", "explanation": "A border is the line between two countries."},
    {"type": "tf", "prompt": "A map can show you the location of a museum.", "answer": true, "target": "location", "explanation": "The location is the place where the museum is."},
    {"type": "tf", "prompt": "If a school is located next to a park, it is very far from the park.", "answer": false, "target": "located", "explanation": "Located next to the park means that it is very close to it."},
    {"type": "tf", "prompt": "A central hotel is a long way outside the city.", "answer": false, "target": "central", "explanation": "A central hotel is in or near the middle."},
    {"type": "tf", "prompt": "The northern part of a country is at the top of most maps.", "answer": true, "target": "northern", "explanation": "North is at the top of most maps."}
  ],
  "B1|vocabulary|8|tf|hard": [
    {"type": "tf", "prompt": "When you explore a city, you go around it to learn what is there.", "answer": true, "target": "explore", "explanation": "Exploring is looking around a place to learn about it."},
    {"type": "tf", "prompt": "If a truck transports food, the food stays in the same place.", "answer": false, "target": "transport", "explanation": "To transport food is to carry it to another place."},
    {"type": "tf", "prompt": "A bus pass can let you take many rides without buying new tickets.", "answer": true, "target": "pass", "explanation": "You show the pass each time you ride."},
    {"type": "tf", "prompt": "A good spot for lunch means a good time of day for it.", "answer": false, "target": "spot", "explanation": "A spot is a place, not a time."},
    {"type": "tf", "prompt": "The sights of a city are the sounds that visitors hear there.", "answer": false, "target": "sight", "explanation": "The sights are the places that visitors go to see."},
    {"type": "tf", "prompt": "A red signal can tell a train driver to stop.", "answer": true, "target": "signal", "explanation": "A signal tells people what to do.", "targetType": "noun"},
    {"type": "tf", "prompt": "A connection is the first train you take when you leave home.", "answer": false, "target": "connection", "explanation": "A connection is the next train or plane that you change to."},
    {"type": "tf", "prompt": "You can exchange money before you go to another country.", "answer": true, "target": "exchange", "explanation": "You give your money and get the other country's money.", "targetType": "verb"}
  ],
  "B1|vocabulary|8|tf|veryhard": [
    {"type": "tf", "prompt": "A historic building is one that was finished last week.", "answer": false, "target": "historic", "explanation": "A historic building is important in history."},
    {"type": "tf", "prompt": "You fasten a seat belt to stay safe in your seat.", "answer": true, "target": "fasten", "explanation": "You close the two parts of the belt."},
    {"type": "tf", "prompt": "A travel agent is the person who flies the plane.", "answer": false, "target": "agent", "explanation": "A travel agent arranges trips. A pilot flies the plane."},
    {"type": "tf", "prompt": "If a bus is due at ten, people expect it to come then.", "answer": true, "target": "due", "explanation": "Due means expected at that time."},
    {"type": "tf", "prompt": "A big city can have many districts.", "answer": true, "target": "district", "explanation": "A district is one part of a city."},
    {"type": "tf", "prompt": "A tube is a large square box made of wood.", "answer": false, "target": "tube", "explanation": "A tube is a soft, narrow container that you press."},
    {"type": "tf", "prompt": "Your native language is one that you first learn on a vacation as an adult.", "answer": false, "target": "native", "explanation": "It is the language you learn first, as a child.", "targetType": "adjective"},
    {"type": "tf", "prompt": "A \"No entry\" sign tells you not to go in.", "answer": true, "target": "entry", "explanation": "Entry means going in."}
  ],
  "B1|vocabulary|8|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "captain", "right": "the person in charge on a ship"}, {"left": "entrance", "right": "the door where you go in"}, {"left": "tent", "right": "your cloth bedroom on a camping trip"}, {"left": "journey", "right": "a long trip from one city to another"}], "explanation": "After a long journey, the captain walked through the entrance of the camp and slept in a tent."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "path", "right": "a narrow way to walk through a forest"}, {"left": "exit", "right": "the door where you go out"}, {"left": "statue", "right": "a stone or metal figure in a square"}, {"left": "board", "right": "to get on a train or a plane"}], "explanation": "Walk down the path past the statue, leave by the park exit and board the next bus."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "helicopter", "right": "it flies and can come down on a roof"}, {"left": "countryside", "right": "fields and farms far from the city"}, {"left": "bank", "right": "the ground along the water of a river"}, {"left": "tour", "right": "to travel around and visit many places"}], "explanation": "We will tour the countryside, and from a helicopter we may see people fishing on the river bank."}
  ],
  "B1|vocabulary|8|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "northern", "right": "in the top part of a map"}, {"left": "local", "right": "someone who lives in the area"}, {"left": "port", "right": "ships stop here"}, {"left": "located", "right": "found in a certain place"}], "explanation": "The port is located in the northern part of the island, and any local can show you the way."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "southern", "right": "in the bottom part of a map"}, {"left": "border", "right": "the line where one country ends and the next begins"}, {"left": "location", "right": "the place where something is"}, {"left": "arrival", "right": "the moment you get somewhere"}], "explanation": "On our arrival at the border, we checked our location on a map and then drove into southern France."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "eastern", "right": "on the side where the sun comes up"}, {"left": "highway", "right": "a wide road for fast traffic"}, {"left": "central", "right": "in the middle of a place"}, {"left": "western", "right": "on the side where the sun goes down"}], "explanation": "The highway starts in a central square and goes from the western side of the country to the eastern side."}
  ],
  "B1|vocabulary|8|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "pass", "right": "a card that lets you ride or go in"}, {"left": "wing", "right": "a bird has one on each side"}, {"left": "destination", "right": "the place you are traveling to"}, {"left": "confirm", "right": "to say that something is definitely arranged"}], "explanation": "When you book the flight, confirm your destination and ask for a seat near the wing. After you arrive, you can buy a pass for the city buses."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "spot", "right": "a particular small place"}, {"left": "signal", "right": "a light that tells a driver to stop or go", "type": "noun"}, {"left": "package", "right": "travel and a hotel sold together"}, {"left": "tire", "right": "the black part around a wheel"}], "explanation": "The package included a bus tour, but a hole in a tire stopped us at a lonely spot just after the signal."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "sight", "right": "a famous place that tourists want to see"}, {"left": "connection", "right": "the second train on a journey with a change"}, {"left": "exchange", "right": "to give money and get other money back", "type": "verb"}, {"left": "reservation", "right": "a room or table kept for you"}], "explanation": "We had a hotel reservation, but first we had to exchange some money. We missed our connection, so we saw only one sight."}
  ],
  "B1|vocabulary|8|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "agent", "right": "someone who arranges trips for customers"}, {"left": "remote", "right": "a long way from any town"}, {"left": "tube", "right": "you press it to get cream out"}, {"left": "entry", "right": "permission to go in"}], "explanation": "The travel agent sent us to a remote beach with free entry, so we only had to pack a tent and a tube of cream."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "due", "right": "expected at a certain time"}, {"left": "district", "right": "one area of a big city"}, {"left": "luxury", "right": "a pleasant thing that costs a lot and that you can live without"}, {"left": "locate", "right": "to find where something is"}], "explanation": "In that big district we could not locate our street. The last bus was due at midnight, so we paid for a luxury: a taxi."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "native", "right": "used about the city or the language of your childhood", "type": "adjective"}, {"left": "convenient", "right": "easy to use and good for saving time"}, {"left": "overseas", "right": "in a country across the sea"}, {"left": "attraction", "right": "something that makes visitors want to come"}], "explanation": "Working overseas, Ken misses his native city: its main attraction, the old market, was so convenient for him."}
  ]
});
