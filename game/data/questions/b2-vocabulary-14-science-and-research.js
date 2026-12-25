/* Questions: B2 Vocabulary, theme 14 Science and Research (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B2|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B2|vocabulary|14|mc|easy": [
    {"type": "mc", "prompt": "In the school hall, the fish swim in a big glass ___ filled with clean water.", "options": ["tank", "lens", "observer", "weight"], "explanation": "A large container for water, gas or another liquid is a tank."},
    {"type": "mc", "prompt": "My camera takes clear photos only when the ___ is clean, without any marks from your fingers.", "options": ["lens", "fragment", "volume", "experiment"], "explanation": "The curved glass of a camera is its lens."},
    {"type": "mc", "prompt": "On the map, each red ___ shows a town where we stopped during our trip.", "options": ["dot", "compound", "sensor", "gas"], "explanation": "A very small round mark is a dot."},
    {"type": "mc", "prompt": "Drivers must slow down because the road makes a long ___ to the left.", "options": ["curve", "acid", "sensor", "scientist"], "explanation": "A line that bends, like part of a circle, is a curve.", "targetType": "noun"},
    {"type": "mc", "prompt": "Each corner of the room has two walls that meet at a right ___.", "options": ["angle", "compound", "curve", "scientist"], "explanation": "The space between two lines that meet is an angle."},
    {"type": "mc", "prompt": "In chemistry class, the teacher warned us not to touch the strong ___, because it can burn the skin.", "options": ["acid", "mass", "observer", "machine"], "explanation": "A strong chemical liquid that can burn is an acid."},
    {"type": "mc", "prompt": "Scientists believe that the ___ is so big that it holds billions of stars and planets.", "options": ["universe", "acid", "mass", "battery"], "explanation": "All of space with all its stars and planets is the universe."},
    {"type": "mc", "prompt": "The door opens by itself because a small ___ notices when a person comes near.", "options": ["sensor", "fragment", "motion", "metal"], "explanation": "A tool that finds movement or light is a sensor."}
  ],
  "B2|vocabulary|14|mc|medium": [
    {"type": "mc", "prompt": "In physics, the ___ of an object does not change, even when you carry it to the moon.", "options": ["mass", "motion", "tank", "method"], "explanation": "The amount of matter in an object is its mass.", "targetType": "noun"},
    {"type": "mc", "prompt": "The teacher picked a ___ name from the box, so nobody knew who would be next.", "options": ["random", "genetic", "minimum", "solar"], "explanation": "Chosen without any plan is random."},
    {"type": "mc", "prompt": "At the market, the farmer lets you ___ his cheese before you decide which kind to buy.", "options": ["sample", "absorb", "produce", "join"], "explanation": "To try a small amount of food is to sample it."},
    {"type": "mc", "prompt": "A dark shirt will ___ more heat from the sun than a white one.", "options": ["absorb", "chart", "sample", "compare"], "explanation": "To take in heat is to absorb it."},
    {"type": "mc", "prompt": "Every week, the doctor will ___ the weight of the baby on paper to see how fast it grows.", "options": ["chart", "absorb", "produce", "join"], "explanation": "To follow and write down changes is to chart them."},
    {"type": "mc", "prompt": "In the video, the ___ of the ball slows down as it rolls up the hill.", "options": ["motion", "angle", "universe", "distance"], "explanation": "The act of moving is motion."},
    {"type": "mc", "prompt": "She has found a small ___ of an old plate on the beach, and she is going to take it home.", "options": ["fragment", "angle", "universe", "tool"], "explanation": "A small piece that has broken off is a fragment."},
    {"type": "mc", "prompt": "Water is a ___ that is formed when two gases are joined together.", "options": ["compound", "fragment", "motion", "lens"], "explanation": "A chemical made of joined substances is a compound."}
  ],
  "B2|vocabulary|14|mc|hard": [
    {"type": "mc", "prompt": "Before he bought the wood, the builder had taken an exact ___ of the room with a long ruler.", "options": ["measurement", "extract", "gene", "result"], "explanation": "A number that tells the size of something is a measurement."},
    {"type": "mc", "prompt": "After a week of careful ___, the students understood how the plant turned toward the window.", "options": ["observation", "fraction", "frequency", "energy"], "explanation": "Watching something carefully to learn about it is observation."},
    {"type": "mc", "prompt": "There was a short ___ between the two parts of the concert, and the audience went to get drinks.", "options": ["interval", "fraction", "observation", "temperature"], "explanation": "The time between two things is an interval."},
    {"type": "mc", "prompt": "This soap, which smells so nice, contains a natural ___ from the flowers of a plant.", "options": ["extract", "observation", "tank", "machine"], "explanation": "A strong substance taken out of a plant is an extract."},
    {"type": "mc", "prompt": "Dogs can ___ smells that are too weak for people to notice.", "options": ["detect", "conduct", "specify", "study"], "explanation": "To find something hard to see or feel is to detect it."},
    {"type": "mc", "prompt": "Use a computer to ___ how much money each person must pay, so the bill is fair.", "options": ["calculate", "conduct", "detect", "prove"], "explanation": "To find an answer by using numbers is to calculate."},
    {"type": "mc", "prompt": "Only a small ___ of the students walked to school, and most came by bus.", "options": ["fraction", "frequency", "investigation", "theory"], "explanation": "A part of a whole is a fraction."},
    {"type": "mc", "prompt": "The two roads are ___, so they never cross, however far you walk.", "options": ["parallel", "genetic", "minimum", "whole"], "explanation": "Lines that stay the same distance apart are parallel.", "targetType": "adjective"}
  ],
  "B2|vocabulary|14|mc|veryhard": [
    {"type": "mc", "prompt": "Police began their ___ into the fire at the old factory the next morning.", "options": ["investigation", "formation", "measurement", "metal"], "explanation": "A careful study to find out the facts is an investigation."},
    {"type": "mc", "prompt": "Scientists study the ___ of mountains, which takes millions of years.", "options": ["formation", "gene", "measurement", "distance"], "explanation": "The slow process by which something takes its shape is formation."},
    {"type": "mc", "prompt": "If you send your ___ by email, the office will answer it within two days.", "options": ["inquiry", "formation", "gene", "gas"], "explanation": "A question that asks for information is an inquiry."},
    {"type": "mc", "prompt": "Next week, the class will ___ an experiment in the lab to test how plants grow in the dark.", "options": ["conduct", "calculate", "specify", "improve"], "explanation": "To do something carefully, such as a test, is to conduct it.", "targetType": "verb"},
    {"type": "mc", "prompt": "Some diseases are ___, which means that they can be passed from parents to their children.", "options": ["genetic", "maximum", "thorough", "special"], "explanation": "Passed on through genes is genetic."},
    {"type": "mc", "prompt": "The ___ speed on this road is fifty miles an hour, so you must not drive faster.", "options": ["maximum", "parallel", "thorough", "deep"], "explanation": "The largest amount that is allowed is the maximum.", "targetType": "adjective"},
    {"type": "mc", "prompt": "Our inspector is so ___ that he looks at every window, door and wall of the house.", "options": ["thorough", "genetic", "maximum", "straight"], "explanation": "Careful and complete is thorough."},
    {"type": "mc", "prompt": "On the form, please ___ the exact day and the time of your visit.", "options": ["specify", "calculate", "detect", "mix"], "explanation": "To say exactly what is needed is to specify it."}
  ],
  "B2|vocabulary|14|fill|easy": [
    {"type": "fill", "before": "A big pot and a small cup hold a different ", "after": "  of water, because the pot is much larger.", "answer": "volume", "bank": ["volume", "compound", "frequency"], "explanation": "The amount of space that something fills is its volume."},
    {"type": "fill", "before": "Before the long trip, Dad filled the ", "after": "  of the car with gas at the station.", "answer": "tank", "bank": ["tank", "angle", "observer"], "explanation": "The container for fuel in a car is its tank."},
    {"type": "fill", "before": "She wears glasses, and the left ", "after": "  broke when she dropped them on the floor.", "answer": "lens", "bank": ["lens", "curve", "inquiry"], "explanation": "The curved glass of a pair of glasses is a lens."},
    {"type": "fill", "before": "Do not forget the ", "after": "  over the letter i when you write the word.", "answer": "dot", "bank": ["dot", "fragment", "sensor"], "explanation": "A very small round mark is a dot."},
    {"type": "fill", "before": "The path near the lake has a gentle ", "after": "  in it, so you cannot see the bridge from here.", "answer": "curve", "bank": ["curve", "fraction", "motion"], "explanation": "A line that bends, like part of a circle, is a curve.", "targetType": "noun"},
    {"type": "fill", "before": "To cut the board straight, hold the saw at the correct ", "after": "  and push slowly.", "answer": "angle", "bank": ["angle", "mass", "measurement"], "explanation": "The space between two lines that meet is an angle."},
    {"type": "fill", "before": "Lemons have a strong taste because they contain a weak ", "after": "  that you can find in many fruits.", "answer": "acid", "bank": ["acid", "dot", "mass"], "explanation": "A chemical liquid that is found in some fruits is an acid."},
    {"type": "fill", "before": "Every star and every planet belongs to the ", "after": "  , which seems to have no end.", "answer": "universe", "bank": ["universe", "lens", "volume"], "explanation": "All of space is the universe."}
  ],
  "B2|vocabulary|14|fill|medium": [
    {"type": "fill", "before": "During the experiment, one ", "after": "  wrote down everything but did not touch any of the tools.", "answer": "observer", "bank": ["observer", "formation", "interval"], "explanation": "A person who watches but does not take part is an observer."},
    {"type": "fill", "before": "Two bags can look the same size, but the ", "after": "  of the bag with stones is much bigger.", "answer": "mass", "bank": ["mass", "observation", "tank"], "explanation": "The amount of matter in an object is its mass.", "targetType": "noun"},
    {"type": "fill", "before": "The winner of the game is chosen in a ", "after": "  way, so everyone has the same chance.", "answer": "random", "bank": ["random", "genetic", "maximum"], "explanation": "Chosen without any plan is random."},
    {"type": "fill", "before": "At the party, I want to ", "after": "  every kind of cake before I choose my favorite.", "answer": "sample", "bank": ["sample", "chart", "produce"], "explanation": "To try a small amount of something is to sample it."},
    {"type": "fill", "before": "Use a thick towel, because it can ", "after": "  a lot of water and then give it back when you press it.", "answer": "absorb", "bank": ["absorb", "detect", "sample"], "explanation": "To take in a liquid is to absorb it."},
    {"type": "fill", "before": "For a month, the class will ", "after": "  the temperature outside every day and show it on a poster.", "answer": "chart", "bank": ["chart", "absorb", "calculate"], "explanation": "To write down changes over time is to chart them."},
    {"type": "fill", "before": "In science class, we learned that a ball in ", "after": "  will keep rolling until something stops it.", "answer": "motion", "bank": ["motion", "gene", "universe"], "explanation": "A thing that is moving is in motion."},
    {"type": "fill", "before": "Visitors to the museum can see only a ", "after": " of the old book, the rest of which was lost in a fire.", "answer": "fragment", "bank": ["fragment", "curve", "dot"], "explanation": "A small piece that has broken off is a fragment."}
  ],
  "B2|vocabulary|14|fill|hard": [
    {"type": "fill", "before": "Your eye color comes from a ", "after": " that has been passed to you by one of your parents.", "answer": "gene", "bank": ["gene", "metal", "tank", "universe"], "explanation": "A tiny part of a cell that passes on traits is a gene."},
    {"type": "fill", "before": "Before cutting the cloth, the man in the shop wrote each ", "after": "  on a card.", "answer": "measurement", "bank": ["measurement", "dot", "investigation", "planet"], "explanation": "A number that tells the size of something is a measurement."},
    {"type": "fill", "before": "Her ", "after": "  of the birds in the park showed that they come back at the same time every day.", "answer": "observation", "bank": ["observation", "extract", "fraction", "temperature"], "explanation": "Watching carefully to learn is observation."},
    {"type": "fill", "before": "There is a long ", "after": "  between the two exams, so students can eat lunch.", "answer": "interval", "bank": ["interval", "formation", "observation", "battery"], "explanation": "The time between two things is an interval."},
    {"type": "fill", "before": "To make the cake taste better, the cook added a few drops of lemon ", "after": "  .", "answer": "extract", "bank": ["extract", "inquiry", "interval", "planet"], "explanation": "A strong substance from a plant is an extract."},
    {"type": "fill", "before": "Even at night, the alarm will ", "after": "  smoke and start to ring loudly.", "answer": "detect", "bank": ["detect", "conduct", "specify", "move"], "explanation": "To find something hard to notice is to detect it."},
    {"type": "fill", "before": "Can you ", "after": "  the total price before we go to pay?", "answer": "calculate", "bank": ["calculate", "conduct", "move", "classify"], "explanation": "To find an answer with numbers is to calculate."},
    {"type": "fill", "before": "The ", "after": "  of the cake that is left is one quarter, so only two people can have some.", "answer": "fraction", "bank": ["fraction", "interval", "investigation", "experiment"], "explanation": "A part of a whole is a fraction."}
  ],
  "B2|vocabulary|14|fill|veryhard": [
    {"type": "fill", "before": "The ", "after": "  wage in the city went up this year, so workers earn more.", "answer": "minimum", "bank": ["minimum", "parallel", "thorough", "serious"], "explanation": "The smallest amount that is allowed is the minimum.", "targetType": "adjective"},
    {"type": "fill", "before": "Doctors measure the ", "after": "  of your heartbeat, which is how many times your heart beats in a minute.", "answer": "frequency", "bank": ["frequency", "inquiry", "measurement", "weight"], "explanation": "How often something happens is its frequency."},
    {"type": "fill", "before": "After months of work, the ", "after": " has proved that the fire started in the kitchen.", "answer": "investigation", "bank": ["investigation", "curve", "volume", "planet"], "explanation": "A careful study to find the facts is an investigation."},
    {"type": "fill", "before": "Cold air helps the ", "after": "  of clouds above the mountain.", "answer": "formation", "bank": ["formation", "inquiry", "interval", "theory"], "explanation": "The process of taking shape is formation."},
    {"type": "fill", "before": "The company has already answered the ", "after": " that I sent about the new phone.", "answer": "inquiry", "bank": ["inquiry", "frequency", "lens", "method"], "explanation": "A question that asks for information is an inquiry."},
    {"type": "fill", "before": "Teachers should ", "after": "  the test in a quiet room, so students can think.", "answer": "conduct", "bank": ["conduct", "calculate", "detect", "join"], "explanation": "To carry out a test is to conduct it.", "targetType": "verb"},
    {"type": "fill", "before": "Hair color is ", "after": "  , so it often comes from your parents.", "answer": "genetic", "bank": ["genetic", "minimum", "parallel", "heavy"], "explanation": "Passed on through genes is genetic."},
    {"type": "fill", "before": "The ", "after": "  number of people in this elevator is eight, so please wait for the next one.", "answer": "maximum", "bank": ["maximum", "parallel", "thorough", "basic"], "explanation": "The largest number that is allowed is the maximum.", "targetType": "adjective"}
  ],
  "B2|vocabulary|14|tf|easy": [
    {"type": "tf", "prompt": "Many doors have a sensor, which is a small tool that finds heat, light or movement.", "answer": true, "target": "sensor", "explanation": "A sensor finds heat, light or movement."},
    {"type": "tf", "prompt": "Volume tells you how much space is inside a box or a bottle.", "answer": true, "target": "volume", "explanation": "Volume is the amount of space that something fills."},
    {"type": "tf", "prompt": "Passengers in a car usually sit in the tank.", "answer": false, "target": "tank", "explanation": "The tank holds fuel, not people."},
    {"type": "tf", "prompt": "You press the lens of a camera to take a photo.", "answer": false, "target": "lens", "explanation": "The lens is the glass part, not a button."},
    {"type": "tf", "prompt": "Look at the letter i: the small round mark on top of it is a dot.", "answer": true, "target": "dot", "explanation": "A dot is a very small round mark."},
    {"type": "tf", "prompt": "If a road has a curve, it goes in a straight line all the way.", "answer": false, "target": "curve", "explanation": "A curve is a line that bends.", "targetType": "noun"},
    {"type": "tf", "prompt": "Two lines that meet make an angle.", "answer": true, "target": "angle", "explanation": "An angle is the space between two lines that meet."},
    {"type": "tf", "prompt": "Strong acid is safe to touch with your hands.", "answer": false, "target": "acid", "explanation": "Strong acid can burn the skin."}
  ],
  "B2|vocabulary|14|tf|medium": [
    {"type": "tf", "prompt": "Something made from two or more parts that are joined together is a compound.", "answer": true, "target": "compound", "explanation": "A compound is made of joined parts."},
    {"type": "tf", "prompt": "In an experiment, the observer is the person who builds the machine.", "answer": false, "target": "observer", "explanation": "An observer watches, and does not build."},
    {"type": "tf", "prompt": "On Earth and on the moon, a stone has the same mass.", "answer": true, "target": "mass", "explanation": "Mass does not change with the place.", "targetType": "noun"},
    {"type": "tf", "prompt": "If a choice is random, you always know the answer in advance.", "answer": false, "target": "random", "explanation": "Random means without a plan."},
    {"type": "tf", "prompt": "To sample food means to eat a small amount of it to see what it is like.", "answer": true, "target": "sample", "explanation": "To sample is to try a small amount."},
    {"type": "tf", "prompt": "Like a towel, a metal spoon can absorb a lot of water.", "answer": false, "target": "absorb", "explanation": "A metal spoon cannot take in water."},
    {"type": "tf", "prompt": "To chart the weather means to write down and show it day after day.", "answer": true, "target": "chart", "explanation": "To chart is to follow and write down changes."},
    {"type": "tf", "prompt": "A ball that is still on the floor is in motion.", "answer": false, "target": "motion", "explanation": "Motion means moving."}
  ],
  "B2|vocabulary|14|tf|hard": [
    {"type": "tf", "prompt": "Two lines that are parallel always cross each other somewhere.", "answer": false, "target": "parallel", "explanation": "Parallel lines never cross.", "targetType": "adjective"},
    {"type": "tf", "prompt": "Parents pass a gene to their children, and it is a tiny part of a cell.", "answer": true, "target": "gene", "explanation": "A gene is passed from parents to children."},
    {"type": "tf", "prompt": "A measurement is a number that you get by guessing with your eyes closed.", "answer": false, "target": "measurement", "explanation": "A measurement is read from a tool."},
    {"type": "tf", "prompt": "Observation means watching carefully to learn about something.", "answer": true, "target": "observation", "explanation": "Observation is careful watching."},
    {"type": "tf", "prompt": "The time that you wait between two buses is the interval.", "answer": true, "target": "interval", "explanation": "An interval is the time between two things."},
    {"type": "tf", "prompt": "In a garden, an extract is a whole plant that grows in the soil.", "answer": false, "target": "extract", "explanation": "An extract is taken out of a plant."},
    {"type": "tf", "prompt": "To detect a smell means to notice it, even if it is very weak.", "answer": true, "target": "detect", "explanation": "To detect is to find something hard to notice."},
    {"type": "tf", "prompt": "To calculate a price means to change it without using any numbers.", "answer": false, "target": "calculate", "explanation": "To calculate is to use numbers."}
  ],
  "B2|vocabulary|14|tf|veryhard": [
    {"type": "tf", "prompt": "Someone who is thorough looks at every detail.", "answer": true, "target": "thorough", "explanation": "Thorough means careful and complete."},
    {"type": "tf", "prompt": "To specify something means to hide it from other people.", "answer": false, "target": "specify", "explanation": "To specify is to say exactly."},
    {"type": "tf", "prompt": "Minimum means the largest amount that is allowed.", "answer": false, "target": "minimum", "explanation": "The minimum is the smallest amount.", "targetType": "adjective"},
    {"type": "tf", "prompt": "How often an event happens is its frequency.", "answer": true, "target": "frequency", "explanation": "Frequency is how often something happens."},
    {"type": "tf", "prompt": "In sports, an investigation is a short rest between two parts of a game.", "answer": false, "target": "investigation", "explanation": "An investigation is a careful search for facts."},
    {"type": "tf", "prompt": "Formation is the process in which something takes its shape, such as a cloud.", "answer": true, "target": "formation", "explanation": "Formation is the process of taking shape."},
    {"type": "tf", "prompt": "When you make an inquiry, you tell people something that you already know.", "answer": false, "target": "inquiry", "explanation": "An inquiry asks for information."},
    {"type": "tf", "prompt": "To conduct a test means to organize it and carry it out.", "answer": true, "target": "conduct", "explanation": "To conduct is to carry out.", "targetType": "verb"}
  ],
  "B2|vocabulary|14|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "universe", "right": "everything that exists, from our planet to the stars that are far away"}, {"left": "sensor", "right": "a small part in a phone that notices light or movement"}, {"left": "volume", "right": "how much water a bottle can hold"}, {"left": "tank", "right": "a big container, such as the one for fuel in a car"}], "explanation": "A sensor in the tank shows the volume of fuel that is left. At night, my father likes to read about the universe."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "lens", "right": "the round glass part at the front of a camera"}, {"left": "dot", "right": "the small round mark above the letter i"}, {"left": "curve", "right": "the bent part of a road or of a river", "type": "noun"}, {"left": "angle", "right": "the corner where two lines meet, for example one of the four corners of a square"}], "explanation": "Through the camera lens, a tiny dot on the curve of the road became a car. Then the photographer changed the angle."}
  ],
  "B2|vocabulary|14|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "fragment", "right": "a tiny broken piece of a cup or a plate"}, {"left": "compound", "right": "a material formed when two simple materials join, such as water"}, {"left": "observer", "right": "someone who watches an experiment to learn from it"}, {"left": "mass", "right": "the amount of matter in a stone or a ball, which stays the same on the moon", "type": "noun"}], "explanation": "An observer in the lab studied a fragment of rock. It was a compound, and its mass was very small."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "random", "right": "chosen by luck, with no plan"}, {"left": "sample", "right": "to try or test a small amount to learn about the rest"}, {"left": "absorb", "right": "to take in water, as a towel does"}, {"left": "chart", "right": "to write down changes day after day, often with lines or boxes"}], "explanation": "In class, we sample soil from a random spot and chart how much water it can absorb."}
  ],
  "B2|vocabulary|14|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "fraction", "right": "a part of a pizza or a cake, written with two numbers, such as three over four"}, {"left": "parallel", "right": "like the two rails of a train track, the same distance apart along their whole length", "type": "adjective"}, {"left": "gene", "right": "a tiny part inside a cell that decides, for example, the color of hair"}, {"left": "measurement", "right": "the length, weight or size that you read from a tool"}], "explanation": "In math, we drew two parallel lines and wrote each measurement as a fraction. In science, we learned that a gene helps to decide the color of your hair."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "observation", "right": "careful watching, such as looking at the stars night after night"}, {"left": "interval", "right": "the time between the end of one thing and the start of the next"}, {"left": "extract", "right": "a strong juice or oil taken from a plant"}, {"left": "detect", "right": "to find a signal that is very small or hidden"}], "explanation": "The scientists use careful observation to detect changes in the plant extract at each interval."}
  ],
  "B2|vocabulary|14|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "genetic", "right": "passed from parents to their children through the cells"}, {"left": "maximum", "right": "the biggest number that you can reach", "type": "adjective"}, {"left": "thorough", "right": "done with great care, so nothing is missed"}, {"left": "specify", "right": "to name exactly what you want, such as the size or the color"}], "explanation": "The doctor did a thorough test for genetic problems. The form asks you to specify the maximum time that you can wait for the result."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "minimum", "right": "the smallest number that you must reach", "type": "adjective"}, {"left": "frequency", "right": "the number of times that something happens in a day or a year"}, {"left": "investigation", "right": "the work of police or scientists who search for facts about an event"}, {"left": "formation", "right": "the way that a cloud or a rock becomes what it is over time"}], "explanation": "An investigation into the formation of the cave found that the minimum frequency of floods was twice a year."}
  ]
});
