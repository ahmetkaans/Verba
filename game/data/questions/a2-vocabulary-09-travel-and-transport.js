/* Questions: A2 Vocabulary, theme 9 Travel and Transport (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "A2|vocabulary|9|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "A2|vocabulary|9|mc|easy": [
    {"type": "mc", "prompt": "This very big ___ carries cars and people across the ocean.", "options": ["ship", "railroad", "wheel", "engine"], "explanation": "A ship is a very big boat. It can carry cars and people across the ocean."},
    {"type": "mc", "prompt": "Tom takes the ___ under the city, so traffic is not a problem.", "options": ["subway", "bus", "gate", "engine"], "explanation": "The subway is a city train under the ground. Cars on the streets can't stop it."},
    {"type": "mc", "prompt": "The bus is full, and there is no ___ for my grandmother.", "options": ["seat", "subway", "parking", "wheel"], "explanation": "In a full bus, every seat has a person on it, so some people stand."},
    {"type": "mc", "prompt": "Our ___ flies the plane and talks to us from the front.", "options": ["pilot", "subway", "passenger", "tourist"], "explanation": "Flying the plane is the pilot's job. Passengers and tourists only travel in it."},
    {"type": "mc", "prompt": "Let's ___ two rooms at the hotel before our trip in July.", "options": ["book", "pack", "cross", "reach"], "explanation": "You book a room when you ask the hotel to keep it for you."},
    {"type": "mc", "prompt": "We don't know this city and we have no map. Are we ___?", "options": ["lost", "fast", "international", "ancient"], "explanation": "When you don't know where you are or how to go home, you are lost."},
    {"type": "mc", "prompt": "Two cars hit each other, and the police came to the ___.", "options": ["accident", "adventure", "stay", "flying"], "explanation": "Cars that hit each other have an accident. It is something bad that happens by chance."},
    {"type": "mc", "prompt": "A car goes on four round things. Each one is a ___.", "options": ["wheel", "door", "ship", "guide"], "explanation": "A car has four wheels. A car has doors too, but it does not go on them."}
  ],
  "A2|vocabulary|9|mc|medium": [
    {"type": "mc", "prompt": "After dinner, we went for a long ___ in my uncle's new car.", "options": ["drive", "transportation", "speed", "parking"], "explanation": "Going out in a car just for fun is a drive. We say \"go for a drive.\""},
    {"type": "mc", "prompt": "Can I have a ___ on your horse? I want to try it.", "options": ["ride", "flying", "passenger", "holiday"], "explanation": "You have a ride when you sit on a horse or a bike and go somewhere."},
    {"type": "mc", "prompt": "The plane will ___ in Tokyo at nine, after a long flight.", "options": ["land", "catch", "cross", "enter"], "targetType": "verb", "explanation": "At the end of a flight, a plane comes down to the ground. We say it lands."},
    {"type": "mc", "prompt": "I need to ___ my bag tonight because we leave early tomorrow.", "options": ["pack", "catch", "book", "cycle"], "explanation": "When you pack a bag, you put your clothes and things in it for a trip."},
    {"type": "mc", "prompt": "We took a ___ of the old palace and saw ten of its rooms.", "options": ["tour", "holiday", "distance", "speed"], "explanation": "On a tour, you walk around a place and see its different parts."},
    {"type": "mc", "prompt": "The ___ makes a loud noise when Dad starts the car.", "options": ["engine", "ship", "seat", "tourist"], "explanation": "The engine is the part that makes the car move. It starts with a noise."},
    {"type": "mc", "prompt": "Our flight to Rome leaves from ___ 12. Let's walk there now.", "options": ["gate", "vehicle", "world", "platform"], "explanation": "At an airport, each flight leaves from a gate. Trains use platforms."},
    {"type": "mc", "prompt": "Our ___ knew every room of the museum and explained the paintings.", "options": ["guide", "passenger", "pilot", "tourist"], "targetType": "noun", "explanation": "A guide shows visitors a place and tells them about it."}
  ],
  "A2|vocabulary|9|mc|hard": [
    {"type": "mc", "prompt": "Please don't ___ the road here. Walk to the traffic lights first.", "options": ["cross", "pack", "reach", "book"], "targetType": "verb", "explanation": "To cross a road is to go from one side to the other side. It is safer near the lights."},
    {"type": "mc", "prompt": "The fast train reached a ___ of 300 kilometers an hour.", "options": ["speed", "tour", "holiday", "distance"], "explanation": "\"300 kilometers an hour\" tells how fast the train went. That is its speed."},
    {"type": "mc", "prompt": "I'm not driving today. I'm just a ___ in my friend's car.", "options": ["passenger", "driver", "guide", "pilot"], "explanation": "A passenger travels in a car, but another person drives it."},
    {"type": "mc", "prompt": "Please stand on the ___ and wait until the train stops.", "options": ["platform", "gas", "vehicle", "track"], "explanation": "People wait for trains on the platform. The track is only for the trains."},
    {"type": "mc", "prompt": "This ___ to school is longer, but it goes past a nice park.", "options": ["route", "adventure", "airline", "kilometer"], "explanation": "A route is the way you take to a place. You can often choose between two."},
    {"type": "mc", "prompt": "No ___ can go on this street, so people only walk here.", "options": ["vehicle", "railroad", "wheel", "engine"], "explanation": "Cars, trucks and buses are each a vehicle. None of them can use this street."},
    {"type": "mc", "prompt": "We don't want to change planes, so we booked a ___ flight.", "options": ["direct", "narrow", "foreign", "cheap"], "explanation": "A direct flight goes straight to the place, so you stay on one plane."},
    {"type": "mc", "prompt": "When you visit a ___ country, remember to take your passport.", "options": ["foreign", "local", "direct", "narrow"], "explanation": "A foreign country is not your own country. You need a passport to enter it."}
  ],
  "A2|vocabulary|9|mc|veryhard": [
    {"type": "mc", "prompt": "I love ___ because I can see the clouds below me.", "options": ["flying", "driving", "sailing", "cycling"], "targetType": "noun", "explanation": "You see clouds below you when you travel by plane. That is flying."},
    {"type": "mc", "prompt": "Asia is the largest ___ in the world.", "options": ["continent", "country", "route", "airline"], "explanation": "Asia is a very large part of the land in the world, with many countries in it."},
    {"type": "mc", "prompt": "Ken works ___, so he flies across the ocean to see his family.", "options": ["overseas", "suddenly", "immediately", "together"], "explanation": "Someone who works overseas has a job in another country, far across the ocean."},
    {"type": "mc", "prompt": "People from Japan, France and ten more countries came to the ___ meeting.", "options": ["international", "direct", "underground", "lost"], "explanation": "People came from many countries, so the meeting was international."},
    {"type": "mc", "prompt": "The ___ sold me a cheap ticket and flew me to Rome.", "options": ["airline", "adventure", "vehicle", "continent"], "explanation": "An airline is a company with planes. It sells tickets and carries your bags."},
    {"type": "mc", "prompt": "My aunt loves being a ___. Seeing new places isn't her job, just her hobby.", "options": ["traveler", "pilot", "guide", "waiter"], "explanation": "A traveler goes to other places. Pilots, guides and waiters are doing a job."},
    {"type": "mc", "prompt": "The city has good public ___, with a bus every five minutes.", "options": ["transportation", "flying", "tourism", "parking"], "explanation": "Public transportation moves people around a city, for example by bus or subway."},
    {"type": "mc", "prompt": "Leave your car in the ___ parking area below the store.", "options": ["underground", "foreign", "direct", "lost"], "targetType": "adjective", "explanation": "A parking area below a building is under the ground, so we call it underground."}
  ],
  "A2|vocabulary|9|fill|easy": [
    {"type": "fill", "before": "My brother rides a ", "after": " to work. It has two wheels.", "answer": "motorcycle", "bank": ["motorcycle", "wheel", "seat"], "explanation": "You ride a motorcycle like a bike, but it has an engine."},
    {"type": "fill", "before": "Please sit down. This ", "after": " next to the window is free.", "answer": "seat", "bank": ["seat", "motorcycle", "gas"], "explanation": "A seat is the place where you sit, for example on a train."},
    {"type": "fill", "before": "Please ", "after": " our room early. The hotel is always full.", "answer": "book", "bank": ["book", "enter", "land"], "explanation": "When you book a room, the hotel keeps it for you."},
    {"type": "fill", "before": "The little boy is ", "after": ". He can't find his way home.", "answer": "lost", "bank": ["lost", "narrow", "present"], "explanation": "\"Lost\" tells us that he doesn't know where he is."},
    {"type": "fill", "before": "The ", "after": " happened when a truck hit a tree.", "answer": "accident", "bank": ["accident", "ride", "transportation"], "explanation": "A truck that hits a tree is an example of an accident."},
    {"type": "fill", "before": "The back ", "after": " on my bike is broken, so it can't turn.", "answer": "wheel", "bank": ["wheel", "ship", "seat"], "explanation": "A bike has two wheels, and they turn when you ride."},
    {"type": "fill", "before": "Is there free ", "after": " near the museum for our car?", "answer": "parking", "bank": ["parking", "drive", "track"], "explanation": "Parking is a place where you can leave your car."},
    {"type": "fill", "before": "We must buy ", "after": " for the car before our long trip.", "answer": "gas", "bank": ["gas", "tourism", "driving"], "explanation": "Cars need gas to go, so people buy it before a long trip."}
  ],
  "A2|vocabulary|9|fill|medium": [
    {"type": "fill", "before": "From our house, it's only a short ", "after": " to the beach by car.", "answer": "drive", "bank": ["drive", "airline", "continent"], "explanation": "A short drive means you get there quickly by car."},
    {"type": "fill", "before": "The children had a fun ", "after": " on the horses at the farm.", "answer": "ride", "bank": ["ride", "route", "traveler"], "targetType": "noun", "explanation": "Sitting on a horse and going somewhere is a ride."},
    {"type": "fill", "before": "How long was your ", "after": " at the hotel?", "answer": "stay", "bank": ["stay", "platform", "track"], "targetType": "noun", "explanation": "The days that you spend at a hotel are your stay."},
    {"type": "fill", "before": "We watched a small bird ", "after": " on our garden table.", "answer": "land", "bank": ["land", "book", "cross"], "targetType": "verb", "explanation": "Birds and planes land when they come down from the sky."},
    {"type": "fill", "before": "It will be cold there, so ", "after": " a warm sweater in your bag.", "answer": "pack", "bank": ["pack", "reach", "land"], "explanation": "To pack something is to put it in a bag before you go."},
    {"type": "fill", "before": "Her job is to be a ", "after": ". She shows visitors the city and tells its history.", "answer": "guide", "bank": ["guide", "pilot", "passenger"], "targetType": "noun", "explanation": "Showing a city to visitors is what a guide does."},
    {"type": "fill", "before": "The school is only one ", "after": " from our house, so I walk.", "answer": "kilometer", "bank": ["kilometer", "drive", "distance"], "explanation": "One kilometer is 1,000 meters, so you can walk it."},
    {"type": "fill", "before": "Next Monday is a ", "after": ", so schools and banks will be closed.", "answer": "holiday", "bank": ["holiday", "tour", "traveler"], "explanation": "On a holiday, many schools and banks are closed."}
  ],
  "A2|vocabulary|9|fill|hard": [
    {"type": "fill", "before": "A new bridge helps people ", "after": " the river without a boat.", "answer": "cross", "bank": ["cross", "book", "cycle", "enter"], "targetType": "verb", "explanation": "A bridge lets you cross water, from one side to the other."},
    {"type": "fill", "before": "Cars must drive at a low ", "after": " near the school.", "answer": "speed", "bank": ["speed", "tour", "kilometer", "distance"], "explanation": "A low speed means that the cars go slowly."},
    {"type": "fill", "before": "At the station, many people wait for their trains on the ", "after": ".", "answer": "platform", "bank": ["platform", "motorcycle", "track", "gate"], "explanation": "At a station, you wait on the platform, next to the trains."},
    {"type": "fill", "before": "It is dangerous to walk on the railroad ", "after": " because a train can come.", "answer": "track", "bank": ["track", "ship", "gate", "platform"], "explanation": "Trains move on the track, so people should stay away from it."},
    {"type": "fill", "before": "The bus has a new ", "after": ", so now it goes down our street.", "answer": "route", "bank": ["route", "ride", "kilometer", "seat"], "explanation": "A new route means a new way, so the bus passes new streets."},
    {"type": "fill", "before": "The ", "after": " between the two towns is about 20 kilometers.", "answer": "distance", "bank": ["distance", "airline", "speed", "continent"], "explanation": "Distance tells how far one place is from another."},
    {"type": "fill", "before": "I want to learn a ", "after": " language, such as French or Japanese.", "answer": "foreign", "bank": ["foreign", "cheap", "lost", "narrow"], "explanation": "A foreign language comes from another country."},
    {"type": "fill", "before": "Our long trip across the desert was a great ", "after": " with many surprises.", "answer": "adventure", "bank": ["adventure", "stay", "accident", "tourism"], "explanation": "An exciting trip with new things is an adventure."}
  ],
  "A2|vocabulary|9|fill|veryhard": [
    {"type": "fill", "before": "My mom says that ", "after": " at night is hard when you can't see the road well.", "answer": "driving", "bank": ["driving", "stay", "flying", "transportation"], "targetType": "noun", "explanation": "The road tells us that this is about driving a car."},
    {"type": "fill", "before": "They built a new ", "after": " across the mountains, so trains can carry wood to the city.", "answer": "railroad", "bank": ["railroad", "subway", "platform", "gate"], "explanation": "A railroad has the tracks that trains need to carry things."},
    {"type": "fill", "before": "Next year she wants to study ", "after": ", maybe in Canada or Italy.", "answer": "overseas", "bank": ["overseas", "suddenly", "immediately", "tomorrow"], "explanation": "Studying overseas means studying in another country far away."},
    {"type": "fill", "before": "We have many ", "after": " students at our college, from more than 20 countries.", "answer": "international", "bank": ["international", "direct", "lost", "underground"], "explanation": "Students from many countries are international students."},
    {"type": "fill", "before": "The flight was fine, but the ", "after": " sent my bag to the wrong city.", "answer": "airline", "bank": ["airline", "drive", "route", "railroad"], "explanation": "The airline takes care of your bags on a flight."},
    {"type": "fill", "before": "Many people here work in ", "after": ", for example in hotels and tour companies.", "answer": "tourism", "bank": ["tourism", "kilometer", "parking", "continent"], "explanation": "Hotels and tour companies are part of tourism."},
    {"type": "fill", "before": "Trucks, ships and trains are kinds of ", "after": " for food and other things.", "answer": "transportation", "bank": ["transportation", "ride", "driving", "tourism"], "explanation": "All three carry things from place to place. That is transportation."},
    {"type": "fill", "before": "I usually ", "after": " to school because I love riding on two wheels.", "answer": "cycle", "bank": ["cycle", "pack", "land", "cross"], "targetType": "verb", "explanation": "To cycle means to ride a bicycle."}
  ],
  "A2|vocabulary|9|tf|easy": [
    {"type": "tf", "prompt": "Ships can carry many people across the sea.", "answer": true, "target": "ship", "explanation": "Ships are big boats, so many people can travel on one."},
    {"type": "tf", "prompt": "A motorcycle has four wheels and goes under the water.", "answer": false, "target": "motorcycle", "explanation": "A motorcycle has two wheels, and people ride it on the road."},
    {"type": "tf", "prompt": "You can take the subway from one part of a big city to another.", "answer": true, "target": "subway", "explanation": "The subway has many stations in different parts of a city."},
    {"type": "tf", "prompt": "On a plane, the pilot cooks the food for the passengers.", "answer": false, "target": "pilot", "explanation": "A pilot flies the plane. Cooking is not the pilot's job."},
    {"type": "tf", "prompt": "If a bus hits a wall by mistake, people call it an accident.", "answer": true, "target": "accident", "explanation": "Nobody plans a thing like that. It happens by chance."},
    {"type": "tf", "prompt": "When you drive, the wheels of your car are square and stay still.", "answer": false, "target": "wheel", "explanation": "Wheels are round and they turn when the car moves."},
    {"type": "tf", "prompt": "In a busy city, it can be hard to find parking for your car.", "answer": true, "target": "parking", "explanation": "Many cars need a place, so there is often little parking."},
    {"type": "tf", "prompt": "People put gas in a car to make it clean.", "answer": false, "target": "gas", "explanation": "Gas makes a car go. We use water to clean it."}
  ],
  "A2|vocabulary|9|tf|medium": [
    {"type": "tf", "prompt": "When a friend takes you to school in a car, they give you a ride.", "answer": true, "target": "ride", "explanation": "We say \"give someone a ride\" for this."},
    {"type": "tf", "prompt": "A stay is the car that takes you to a hotel.", "answer": false, "target": "stay", "targetType": "noun", "explanation": "A stay is the time you spend in a place, such as a hotel."},
    {"type": "tf", "prompt": "On a tour of a city, you can visit many famous places.", "answer": true, "target": "tour", "explanation": "A city tour takes visitors from one famous place to the next."},
    {"type": "tf", "prompt": "You can put your bags inside the engine of a car.", "answer": false, "target": "engine", "explanation": "The engine makes the car move. Bags go in a different place."},
    {"type": "tf", "prompt": "At an airport, you can wait near your gate before you get on the plane.", "answer": true, "target": "gate", "explanation": "Passengers sit near the gate until it is time to get on."},
    {"type": "tf", "prompt": "Guides drive subway trains as their job.", "answer": false, "target": "guide", "targetType": "noun", "explanation": "A guide shows visitors places and talks about them."},
    {"type": "tf", "prompt": "One kilometer is the same as one thousand meters.", "answer": true, "target": "kilometer", "explanation": "1,000 meters make one kilometer."},
    {"type": "tf", "prompt": "A holiday is a day when everyone works more hours than usual.", "answer": false, "target": "holiday", "explanation": "On a holiday, many people do not work at all."}
  ],
  "A2|vocabulary|9|tf|hard": [
    {"type": "tf", "prompt": "Taxi drivers can have one passenger or more in their cars.", "answer": true, "target": "passenger", "explanation": "People who ride in a taxi are the driver's passengers."},
    {"type": "tf", "prompt": "A track is a long line of people who wait for a train.", "answer": false, "target": "track", "explanation": "A track has two long metal lines, and trains move on it."},
    {"type": "tf", "prompt": "If one road is closed, a driver can look for another route.", "answer": true, "target": "route", "explanation": "There is often more than one way to get to a place."},
    {"type": "tf", "prompt": "A vehicle is a place where people leave their cars.", "answer": false, "target": "vehicle", "explanation": "That place is parking. A car itself is a vehicle."},
    {"type": "tf", "prompt": "London is a long distance from Tokyo.", "answer": true, "target": "distance", "explanation": "The two cities are very far from each other."},
    {"type": "tf", "prompt": "On a direct flight, you stop in another city and change planes.", "answer": false, "target": "direct", "explanation": "A direct flight takes you there without a stop."},
    {"type": "tf", "prompt": "For a person from Japan, Spanish is a foreign language.", "answer": true, "target": "foreign", "explanation": "Spanish comes from another country, so it is foreign there."},
    {"type": "tf", "prompt": "When you do the same thing every day, you are having an adventure.", "answer": false, "target": "adventure", "explanation": "An adventure is new and exciting. It is not your usual day."}
  ],
  "A2|vocabulary|9|tf|veryhard": [
    {"type": "tf", "prompt": "Good driving means you watch the road and choose a safe speed.", "answer": true, "target": "driving", "targetType": "noun", "explanation": "A good driver looks carefully and does not go too fast."},
    {"type": "tf", "prompt": "You are flying when a train takes you over a high bridge.", "answer": false, "target": "flying", "targetType": "noun", "explanation": "When you are flying, you are in the air, for example in a plane."},
    {"type": "tf", "prompt": "A railroad can carry heavy goods from one city to another.", "answer": true, "target": "railroad", "explanation": "Trains on a railroad can move very heavy things."},
    {"type": "tf", "prompt": "France is one of the continents of the world.", "answer": false, "target": "continent", "explanation": "France is a country in Europe, and Europe is a continent."},
    {"type": "tf", "prompt": "Travelers can learn new words in every country that they visit.", "answer": true, "target": "traveler", "explanation": "People who travel often hear many different languages."},
    {"type": "tf", "prompt": "Tourism is the work of people who drive city buses.", "answer": false, "target": "tourism", "explanation": "Tourism is the business of hotels, tours and other things for visitors."},
    {"type": "tf", "prompt": "Underground stations are below the streets of a city.", "answer": true, "target": "underground", "targetType": "adjective", "explanation": "\"Underground\" means below the ground, so the streets are above it."},
    {"type": "tf", "prompt": "To cycle means to go somewhere on a motorcycle.", "answer": false, "target": "cycle", "targetType": "verb", "explanation": "You cycle on a bicycle. A motorcycle has an engine."}
  ],
  "A2|vocabulary|9|match|easy": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "ship", "right": "it takes people and cars across the sea"},
      {"left": "pilot", "right": "the person at the front of a plane who flies it"},
      {"left": "book", "right": "to get your ticket before the day you travel"},
      {"left": "parking", "right": "a place where you can leave your car"}
    ], "explanation": "We want to book a trip by plane and ship. We leave our car in the airport parking, and the pilot flies us away." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "motorcycle", "right": "you ride it, and it has two wheels and an engine"},
      {"left": "subway", "right": "city trains that go below the streets"},
      {"left": "seat", "right": "you sit on it in a bus or on a plane"},
      {"left": "lost", "right": "not knowing which way to go"}
    ], "explanation": "I got lost on my motorcycle in the new city. The next day, I took the subway and found a seat." }
  ],
  "A2|vocabulary|9|match|medium": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "drive", "right": "a trip that you take in a car"},
      {"left": "pack", "right": "to put your clothes in a bag before you leave"},
      {"left": "engine", "right": "the part that gives a car its power to move"},
      {"left": "kilometer", "right": "1,000 meters"}
    ], "explanation": "We will pack the car in the morning. It is a drive of 300 kilometers, so Dad wants to check the engine first." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "stay", "right": "the days that you spend at a hotel", "type": "noun"},
      {"left": "land", "right": "what a plane does at the end of a flight", "type": "verb"},
      {"left": "tour", "right": "a visit to many places, often with a guide"},
      {"left": "gate", "right": "where people wait at an airport just before they get on"}
    ], "explanation": "After we land, we start our stay at a hotel near the beach. On the next day we take a tour, and on the last day we wait at the gate again." }
  ],
  "A2|vocabulary|9|match|hard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "cross", "right": "to walk from one side of a street to the other", "type": "verb"},
      {"left": "passenger", "right": "someone who sits in a car while another person drives"},
      {"left": "vehicle", "right": "a truck or a bus is one example of this"},
      {"left": "distance", "right": "the number of kilometers between two places"}
    ], "explanation": "A bus is a big vehicle, and it can carry many passengers over a long distance. Look carefully before you cross the street behind it." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "speed", "right": "it tells you how fast a car goes"},
      {"left": "platform", "right": "you wait here at the station before you get on"},
      {"left": "track", "right": "the two long metal lines that a train goes on"},
      {"left": "direct", "right": "with no stops on the way"}
    ], "explanation": "The train comes in on its track and stops next to the platform. A direct train often arrives sooner, even at the same speed." }
  ],
  "A2|vocabulary|9|match|veryhard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "continent", "right": "Africa is one, but Italy is not"},
      {"left": "airline", "right": "a company with planes that carry people"},
      {"left": "tourism", "right": "it gives jobs to a city that many visitors come to see"},
      {"left": "underground", "right": "below a city street, as some trains are", "type": "adjective"}
    ], "explanation": "Tourism brings people from every continent to big cities. Many fly there with an airline and then use underground trains." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "railroad", "right": "long metal lines and the trains that use them"},
      {"left": "international", "right": "to do with many countries"},
      {"left": "traveler", "right": "someone with a bag and a ticket who goes to many countries"},
      {"left": "transportation", "right": "buses, trains and planes are kinds of this"}
    ], "explanation": "A traveler uses many kinds of transportation, for example a railroad through the mountains. At international stations you can hear many languages." }
  ]
});
