/* Questions: C1 Vocabulary, theme 11 Science and Research (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|11|mc|easy": [
    {"type": "mc", "prompt": "Far from any planet there is almost no ___, so everything on the ship floats.", "options": ["gravity", "classification", "premise", "liter"], "explanation": "Gravity is the force that pulls things down."},
    {"type": "mc", "prompt": "Just one ___ of sun came through the hole in the curtain.", "options": ["ray", "width", "equation", "ratio"], "explanation": "A ray is a narrow line of light."},
    {"type": "mc", "prompt": "Seen very close, each grain of salt looks like a small clear ___ with smooth, even sides.", "options": ["crystal", "ratio", "radar", "ray"], "explanation": "Salt forms crystals with even sides."},
    {"type": "mc", "prompt": "The airport uses ___ to follow planes, even when thick clouds hide them.", "options": ["radar", "formula", "fluid", "equation"], "explanation": "Radar finds objects with radio waves."},
    {"type": "mc", "prompt": "We watched the ___ from the tall tower move slowly across the black water.", "options": ["beam", "gravity", "specimen", "formula"], "explanation": "A strong lamp sends out a beam of light."},
    {"type": "mc", "prompt": "Lemon juice and some fruits are very ___, so they taste sharp.", "options": ["acid", "magnetic", "optical", "mathematical"], "explanation": "Acid things taste sharp."},
    {"type": "mc", "prompt": "Water has the chemical ___ H2O, which every student learns at school.", "options": ["formula", "specimen", "crystal", "investigator"], "explanation": "A formula shows what something is made of."},
    {"type": "mc", "prompt": "For this eye operation, doctors use ___ light instead of a knife.", "options": ["laser", "equation", "liter", "gravity"], "explanation": "A laser is a narrow, powerful line of light."}
  ],
  "C1|vocabulary|11|mc|medium": [
    {"type": "mc", "prompt": "The treatment is still ___, so only a few patients have tried it.", "options": ["experimental", "magnetic", "statistical", "acid"], "explanation": "Experimental things are still being tested."},
    {"type": "mc", "prompt": "It takes tons of flowers to ___ enough oil to fill just one small bottle.", "options": ["extract", "verify", "constitute", "correlate"], "explanation": "To extract is to take something out."},
    {"type": "mc", "prompt": "Will ___, the lightest gas, one day power cars without smoke?", "options": ["hydrogen", "radar", "simulation", "spectrum"], "explanation": "Hydrogen is the lightest gas."},
    {"type": "mc", "prompt": "The teacher wrote the ___ 2x + 3 = 11 on the board and asked us to find x.", "options": ["equation", "laser", "ray", "crystal"], "explanation": "An equation shows that two amounts are equal."},
    {"type": "mc", "prompt": "Nurses took a blood ___ and sent it to the lab for testing.", "options": ["specimen", "equation", "ratio", "spectrum"], "explanation": "A specimen is a small amount that is studied."},
    {"type": "mc", "prompt": "Cutting glass for a space camera requires great ___, because a tiny mistake ruins the picture.", "options": ["precision", "width", "density", "occurrence"], "explanation": "Precision means being very exact."},
    {"type": "mc", "prompt": "This rose is a new ___ of two older kinds of flower.", "options": ["hybrid", "spectrum", "liter", "hydrogen"], "explanation": "A hybrid is a mix of two different kinds.", "targetType": "noun"},
    {"type": "mc", "prompt": "Solving the puzzle needs no words, only ___ thinking and a good head for numbers.", "options": ["mathematical", "optical", "acid", "evolutionary"], "explanation": "Mathematical thinking works with numbers."}
  ],
  "C1|vocabulary|11|mc|hard": [
    {"type": "mc", "prompt": "Engineers sent a small ___ into space to collect dust and bring it home.", "options": ["probe", "premise", "equation", "deficiency"], "explanation": "A probe is sent to gather information.", "targetType": "noun"},
    {"type": "mc", "prompt": "The latest ___ says that the city will have two million people in thirty years.", "options": ["projection", "deficiency", "attribute", "laser"], "explanation": "A projection is a forecast based on present data."},
    {"type": "mc", "prompt": "Over millions of years, ___ changes turned some sea animals into land animals.", "options": ["evolutionary", "linear", "statistical", "mathematical"], "explanation": "Evolutionary change happens over many generations."},
    {"type": "mc", "prompt": "For now the idea is purely ___, since nobody has ever managed to build such a machine.", "options": ["theoretical", "optical", "linear", "experimental"], "explanation": "Theoretical means based on ideas, not practice."},
    {"type": "mc", "prompt": "Oil floats on water because its ___ is lower.", "options": ["density", "magnitude", "projection", "occurrence"], "explanation": "Density is how much matter is packed."},
    {"type": "mc", "prompt": "When we saw the flooded streets, we finally understood the ___ of the disaster.", "options": ["magnitude", "consistency", "attribute", "occurrence"], "explanation": "Magnitude means great size or importance."},
    {"type": "mc", "prompt": "Your eyes are fooled by this ___ trick: the two lines look different but are equal.", "options": ["optical", "theoretical", "evolutionary", "magnetic"], "explanation": "An optical illusion tricks the eyes."},
    {"type": "mc", "prompt": "A good restaurant wins customers through ___: the soup tastes the same every visit.", "options": ["consistency", "probe", "deficiency", "occurrence"], "explanation": "Consistency means always being the same."}
  ],
  "C1|vocabulary|11|mc|veryhard": [
    {"type": "mc", "prompt": "Some illnesses first ___ themselves as a feeling of being very tired.", "options": ["manifest", "coincide", "differentiate", "extract"], "explanation": "To manifest means to show clearly."},
    {"type": "mc", "prompt": "The whole theory rests on the ___ that people always act in their own interest.", "options": ["premise", "incidence", "classification", "analytics"], "explanation": "A premise is the idea an argument is built on."},
    {"type": "mc", "prompt": "The report gives ___ evidence, based on answers from ten thousand households.", "options": ["statistical", "magnetic", "linear", "evolutionary"], "explanation": "Statistical evidence comes from collected numbers."},
    {"type": "mc", "prompt": "Women now ___ almost half of the university's teaching staff.", "options": ["constitute", "differentiate", "resemble", "manifest"], "explanation": "To constitute means to make up."},
    {"type": "mc", "prompt": "Even experts cannot easily ___ between the original painting and the copy.", "options": ["differentiate", "coincide", "manifest", "resemble"], "explanation": "To differentiate is to tell things apart."},
    {"type": "mc", "prompt": "This year the school trip will ___ with the city festival, so the streets will be busy.", "options": ["coincide", "constitute", "extract", "manifest"], "explanation": "To coincide means to happen at the same time."},
    {"type": "mc", "prompt": "Researchers found a strong ___ between poor sleep and low grades.", "options": ["correlation", "classification", "methodology", "incidence"], "explanation": "A correlation is a link between two changing things."},
    {"type": "mc", "prompt": "Scientists who study plants use ___ to put thousands of species into families.", "options": ["classification", "correlation", "premise", "analytics"], "explanation": "Classification means putting things into groups."}
  ],
  "C1|vocabulary|11|fill|easy": [
    {"type": "fill", "before": "Blood is the ", "after": " that carries oxygen around the body.", "answer": "fluid", "bank": ["fluid", "ratio", "radar"], "explanation": "A fluid is a liquid that can flow."},
    {"type": "fill", "before": "Our fire department has sent an expert ", "after": " to find out how the fire started.", "answer": "investigator", "bank": ["investigator", "hydrogen", "indicator"], "explanation": "An investigator searches for the facts."},
    {"type": "fill", "before": "The door stays shut thanks to small ", "after": " strips that pull on the metal plate.", "answer": "magnetic", "bank": ["magnetic", "linear", "theoretical"], "explanation": "A magnetic strip pulls metal."},
    {"type": "fill", "before": "We know the length and width of the box; its height is the third ", "after": " we must measure.", "answer": "dimension", "bank": ["dimension", "investigator", "laser"], "explanation": "A dimension is a direction you can measure."},
    {"type": "fill", "before": "Before you print the story, please call the hospital to ", "after": " the numbers.", "answer": "verify", "bank": ["verify", "extract", "constitute"], "explanation": "To verify means to check that something is true."},
    {"type": "fill", "before": "After ten years of failure, the team finally made a ", "after": " that could lead to a new medicine.", "answer": "breakthrough", "bank": ["breakthrough", "hydrogen", "width"], "explanation": "A breakthrough is an important discovery."},
    {"type": "fill", "before": "Our cat loves to sleep in the warm ", "after": " that comes through the window.", "answer": "ray", "bank": ["ray", "hydrogen", "specimen"], "explanation": "The sun sends rays of light."},
    {"type": "fill", "before": "In the freezer, water turns into ice, a kind of ", "after": " with a regular pattern.", "answer": "crystal", "bank": ["crystal", "radar", "ray"], "explanation": "Frozen water forms crystals."}
  ],
  "C1|vocabulary|11|fill|medium": [
    {"type": "fill", "before": "When light passes through drops of water, we can see the whole ", "after": " of colors.", "answer": "spectrum", "bank": ["spectrum", "laser", "investigator"], "explanation": "The spectrum is the band of colors in light."},
    {"type": "fill", "before": "Mix the flour and water in a ", "after": " of three to one.", "answer": "ratio", "bank": ["ratio", "beam", "crystal"], "explanation": "A ratio compares two amounts."},
    {"type": "fill", "before": "The two sisters ", "after": " each other so much that people often mix up their names.", "answer": "resemble", "bank": ["resemble", "verify", "differentiate"], "explanation": "To resemble is to look alike."},
    {"type": "fill", "before": "Before flying a real plane, students practice in a computer ", "after": " that feels like the real thing.", "answer": "simulation", "bank": ["simulation", "specimen", "gravity"], "explanation": "A simulation is a safe copy of a real situation."},
    {"type": "fill", "before": "Each person should drink at least one ", "after": " of water during the long hike.", "answer": "liter", "bank": ["liter", "beam", "width"], "explanation": "A liter measures liquids."},
    {"type": "fill", "before": "We measured the ", "after": " of the door to see whether the big table would fit through.", "answer": "width", "bank": ["width", "gravity", "magnitude"], "explanation": "Width is how wide something is."},
    {"type": "fill", "before": "The class will try some ", "after": " methods that nobody has tested before.", "answer": "experimental", "bank": ["experimental", "statistical", "evolutionary"], "explanation": "Experimental methods are new and being tested."},
    {"type": "fill", "before": "Dentists sometimes have to ", "after": " a bad tooth.", "answer": "extract", "bank": ["extract", "verify", "correlate"], "explanation": "To extract a tooth is to pull it out."}
  ],
  "C1|vocabulary|11|fill|hard": [
    {"type": "fill", "before": "The story does not jump around in time; it follows a simple ", "after": " order from birth to old age.", "answer": "linear", "bank": ["linear", "optical", "theoretical", "experimental"], "explanation": "Linear means in one straight order."},
    {"type": "fill", "before": "Snow in May is a rare ", "after": " in this region.", "answer": "occurrence", "bank": ["occurrence", "probe", "density", "indicator"], "explanation": "An occurrence is something that happens."},
    {"type": "fill", "before": "In the experiment, temperature was the only ", "after": " that we changed.", "answer": "variable", "bank": ["variable", "probe", "projection", "density"], "explanation": "A variable is something that can change.", "targetType": "noun"},
    {"type": "fill", "before": "When unemployment falls, this is usually a good ", "after": " of a healthy economy.", "answer": "indicator", "bank": ["indicator", "magnitude", "probe", "consistency"], "explanation": "An indicator is a sign of how things are going."},
    {"type": "fill", "before": "A ", "after": " of vitamin D can make bones weak.", "answer": "deficiency", "bank": ["deficiency", "projection", "density", "variable"], "explanation": "A deficiency is a lack of something needed."},
    {"type": "fill", "before": "Patience is the most important ", "after": " of a good kindergarten teacher.", "answer": "attribute", "bank": ["attribute", "projection", "occurrence", "variable"], "explanation": "An attribute is a quality or feature.", "targetType": "noun"},
    {"type": "fill", "before": "The doctor used a thin metal ", "after": " to check how deep the wound was.", "answer": "probe", "bank": ["probe", "premise", "liter", "deficiency"], "explanation": "A probe can also be a tool for examining.", "targetType": "noun"},
    {"type": "fill", "before": "On the chart, the ", "after": " for next year shows that sales will rise.", "answer": "projection", "bank": ["projection", "deficiency", "attribute", "laser"], "explanation": "A projection shows what is expected."}
  ],
  "C1|vocabulary|11|fill|veryhard": [
    {"type": "fill", "before": "The authors describe their ", "after": " in detail, so that others can repeat the study step by step.", "answer": "methodology", "bank": ["methodology", "prevalence", "parameter", "correlation"], "explanation": "Methodology is the system of methods used."},
    {"type": "fill", "before": "The budget sets one clear ", "after": " for the project: we cannot hire new staff.", "answer": "parameter", "bank": ["parameter", "prevalence", "incidence", "analytics"], "explanation": "A parameter is a limit that shapes what can be done."},
    {"type": "fill", "before": "The ", "after": " of skin cancer has risen fast among people who spend hours in the sun.", "answer": "incidence", "bank": ["incidence", "methodology", "parameter", "correlation"], "explanation": "Incidence is how often a disease appears."},
    {"type": "fill", "before": "The store uses ", "after": " to discover which products customers buy together.", "answer": "analytics", "bank": ["analytics", "premise", "parameter", "prevalence"], "explanation": "Analytics studies data to find patterns."},
    {"type": "fill", "before": "Higher levels of exercise tend to ", "after": " with better moods.", "answer": "correlate", "bank": ["correlate", "differentiate", "constitute", "resemble"], "explanation": "To correlate is to be connected and change together."},
    {"type": "fill", "before": "Surveys show the ", "after": " of smartphones even among very young children.", "answer": "prevalence", "bank": ["prevalence", "classification", "methodology", "analytics"], "explanation": "Prevalence is how common something is."},
    {"type": "fill", "before": "Her worry began to ", "after": " itself in bad dreams and nights without sleep.", "answer": "manifest", "bank": ["manifest", "coincide", "correlate", "extract"], "explanation": "A feeling can manifest itself in behavior."},
    {"type": "fill", "before": "His conclusion is wrong because it starts from a false ", "after": ".", "answer": "premise", "bank": ["premise", "correlation", "classification", "analytics"], "explanation": "A premise is a starting assumption."}
  ],
  "C1|vocabulary|11|tf|easy": [
    {"type": "tf", "prompt": "Ships can use radar to find other ships at night.", "answer": true, "target": "radar", "explanation": "Radar uses radio waves, so darkness does not matter."},
    {"type": "tf", "prompt": "Because of gravity, objects fly away from the Earth.", "answer": false, "target": "gravity", "explanation": "Gravity pulls objects toward the Earth."},
    {"type": "tf", "prompt": "In a room full of dust, you can see a beam of light.", "answer": true, "target": "beam", "explanation": "The dust shows where the light goes."},
    {"type": "tf", "prompt": "When a drink is very acid, it tastes like pure sugar.", "answer": false, "target": "acid", "explanation": "Acid things taste sharp, not sweet."},
    {"type": "tf", "prompt": "Scientists often write a formula with letters and numbers.", "answer": true, "target": "formula", "explanation": "Formulas use letters and numbers."},
    {"type": "tf", "prompt": "With a laser, you get a wide, soft light that fills the whole room.", "answer": false, "target": "laser", "explanation": "A laser makes a very narrow, strong line of light."},
    {"type": "tf", "prompt": "You can pour a fluid from one container into another.", "answer": true, "target": "fluid", "explanation": "Liquids move and take the shape of their container."},
    {"type": "tf", "prompt": "The job of an investigator is to hide facts from people.", "answer": false, "target": "investigator", "explanation": "An investigator tries to discover the facts."}
  ],
  "C1|vocabulary|11|tf|medium": [
    {"type": "tf", "prompt": "There is hydrogen in every glass of water.", "answer": true, "target": "hydrogen", "explanation": "Each bit of water has hydrogen in it."},
    {"type": "tf", "prompt": "An equation says that two sides are different.", "answer": false, "target": "equation", "explanation": "The equals sign shows that the two sides are equal."},
    {"type": "tf", "prompt": "Some museums keep a specimen of a rare insect for study.", "answer": true, "target": "specimen", "explanation": "Scientists keep examples to study them."},
    {"type": "tf", "prompt": "If you work with precision, you make lots of small mistakes.", "answer": false, "target": "precision", "explanation": "Precision means great accuracy."},
    {"type": "tf", "prompt": "To grow a hybrid plant, you need two different kinds of plant.", "answer": true, "target": "hybrid", "explanation": "Hybrid means mixed from two kinds.", "targetType": "noun"},
    {"type": "tf", "prompt": "You solve a mathematical problem with numbers.", "answer": true, "target": "mathematical", "explanation": "Mathematics deals with numbers."},
    {"type": "tf", "prompt": "In the spectrum of white light there is only one color.", "answer": false, "target": "spectrum", "explanation": "White light is made of many colors."},
    {"type": "tf", "prompt": "In a class with a ratio of one teacher to ten students, there are ten teachers for each student.", "answer": false, "target": "ratio", "explanation": "It means one teacher for every ten students."}
  ],
  "C1|vocabulary|11|tf|hard": [
    {"type": "tf", "prompt": "Evolutionary theory is about how living things change over very long periods.", "answer": true, "target": "evolutionary", "explanation": "Evolution is slow change across generations."},
    {"type": "tf", "prompt": "Theoretical knowledge is the skill you get by testing things with your hands in a lab.", "answer": false, "target": "theoretical", "explanation": "Theoretical knowledge is about ideas, not practice."},
    {"type": "tf", "prompt": "In a thick forest, the density of trees is high.", "answer": true, "target": "density", "explanation": "Density means how much is packed into a space."},
    {"type": "tf", "prompt": "The magnitude of a problem is the date when it first appeared.", "answer": false, "target": "magnitude", "explanation": "Magnitude is about great size or importance."},
    {"type": "tf", "prompt": "Glasses are an optical aid, because they work with light.", "answer": true, "target": "optical", "explanation": "Lenses bend light so that we can see better."},
    {"type": "tf", "prompt": "A player with consistency is one who wins every single prize.", "answer": false, "target": "consistency", "explanation": "Consistency means performing the same way each time."},
    {"type": "tf", "prompt": "A linear story is one that is told in only a few lines of text.", "answer": false, "target": "linear", "explanation": "A linear story goes in one order."},
    {"type": "tf", "prompt": "If rain is a daily occurrence in a town, it happens there every day.", "answer": true, "target": "occurrence", "explanation": "An occurrence is something that happens."}
  ],
  "C1|vocabulary|11|tf|veryhard": [
    {"type": "tf", "prompt": "Statistical results are based on collected numbers.", "answer": true, "target": "statistical", "explanation": "Statistics work with data."},
    {"type": "tf", "prompt": "Together, three small parts can constitute one whole.", "answer": true, "target": "constitute", "explanation": "To constitute is to form or make up."},
    {"type": "tf", "prompt": "To differentiate between two things means to measure how long each one lasts.", "answer": false, "target": "differentiate", "explanation": "It means to see or show the difference."},
    {"type": "tf", "prompt": "Two events coincide when one of them causes the other one.", "answer": false, "target": "coincide", "explanation": "Coinciding events happen at the same time."},
    {"type": "tf", "prompt": "A correlation is the proof that one thing is the cause of another.", "answer": false, "target": "correlation", "explanation": "A link does not by itself show a cause."},
    {"type": "tf", "prompt": "Libraries use a classification to put books into groups.", "answer": true, "target": "classification", "explanation": "Classification organizes items into groups."},
    {"type": "tf", "prompt": "The methodology of a study is the money that paid for it.", "answer": false, "target": "methodology", "explanation": "Methodology is how the study was done."},
    {"type": "tf", "prompt": "For a designer, a parameter can set the limits of the work.", "answer": true, "target": "parameter", "explanation": "Parameters are limits or rules."}
  ],
  "C1|vocabulary|11|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "magnetic", "right": "able to hold notes on a metal refrigerator door"}, {"left": "dimension", "right": "height is one of these"}, {"left": "verify", "right": "to make sure a claim is really true"}, {"left": "breakthrough", "right": "the moment a long search for a cure finally works"}], "explanation": "The team wanted to verify the first result before calling it a breakthrough. Their magnetic model showed a new dimension of the problem."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "ray", "right": "a thin line of light from the sun"}, {"left": "crystal", "right": "ice and salt form these shapes with even sides"}, {"left": "radar", "right": "how a tower follows planes it cannot see"}, {"left": "gravity", "right": "why a dropped ball falls down"}], "explanation": "A ray of sun shone through the crystal on the desk. Outside, the radar turned, and an apple fell as gravity pulled it down."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "beam", "right": "what a lamp throws across a dark room"}, {"left": "acid", "right": "how lemon juice tastes on your tongue"}, {"left": "formula", "right": "H2O, for example"}, {"left": "laser", "right": "the tool in an eye operation that cuts with light"}], "explanation": "The laser sent a red beam across the lab. On the board, a student wrote the formula of an acid liquid."}
  ],
  "C1|vocabulary|11|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "resemble", "right": "to look much like your grandmother"}, {"left": "simulation", "right": "how pilots practice an accident with no danger"}, {"left": "liter", "right": "a large bottle of water may hold exactly this"}, {"left": "width", "right": "the distance from one side of a road to the other"}], "explanation": "The simulation was made to resemble a real kitchen. In it, we had to measure the width of a pot that holds one liter."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "experimental", "right": "still being tried out in the lab"}, {"left": "extract", "right": "to get oil out of seeds"}, {"left": "hydrogen", "right": "the first and lightest of the gases"}, {"left": "equation", "right": "x + 4 = 10 is one"}], "explanation": "In an experimental lesson, students wrote an equation to show how we can extract hydrogen from water."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "specimen", "right": "a rock or leaf kept for study"}, {"left": "precision", "right": "what you need to repair a tiny clock"}, {"left": "hybrid", "right": "a car that uses both gas and electricity", "type": "noun"}, {"left": "mathematical", "right": "needing sums and numbers to solve"}], "explanation": "The specimen was a hybrid flower. We measured it with precision and used a mathematical method to compare its parts."}
  ],
  "C1|vocabulary|11|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "variable", "right": "the temperature you change to see what happens", "type": "noun"}, {"left": "indicator", "right": "rising sales that show a company is doing well"}, {"left": "deficiency", "right": "too little iron in the body"}, {"left": "attribute", "right": "patience, for a teacher", "type": "noun"}], "explanation": "In our study, hours of sleep were the variable, and sick days were an indicator of health. We also checked for any deficiency of vitamins, but not for any attribute such as patience."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "probe", "right": "a machine flying to a far planet with cameras", "type": "noun"}, {"left": "projection", "right": "the expected number of people in twenty years"}, {"left": "evolutionary", "right": "about how birds slowly came from older animals"}, {"left": "theoretical", "right": "true on paper but not yet tried"}], "explanation": "The probe confirmed a theoretical idea. Its data helped scientists make a projection about the evolutionary history of the planet."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "density", "right": "why a crowded city feels full"}, {"left": "magnitude", "right": "how very big a disaster was"}, {"left": "optical", "right": "about lenses and what the eye sees"}, {"left": "consistency", "right": "cooking a dish that tastes the same every time"}], "explanation": "Using optical tools, the team measured the density of the cloud. The consistency of the results showed the magnitude of the discovery."}
  ],
  "C1|vocabulary|11|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "incidence", "right": "the number of new cases of a disease"}, {"left": "analytics", "right": "computer tools that study what people buy online"}, {"left": "correlate", "right": "to rise and fall together, like heat and ice cream sales"}, {"left": "prevalence", "right": "how widespread a habit is among people"}], "explanation": "With analytics, the team checked whether the incidence of colds could correlate with the prevalence of smoking."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "manifest", "right": "to show itself, as stress does in headaches"}, {"left": "premise", "right": "the starting idea of an argument"}, {"left": "statistical", "right": "based on figures from many people"}, {"left": "constitute", "right": "to make up a part, as women do in the workforce"}], "explanation": "The premise is that stress can manifest as headaches. Statistical tests show that such cases constitute a large group."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "differentiate", "right": "to tell twins apart"}, {"left": "coincide", "right": "to fall on the same day as another event"}, {"left": "correlation", "right": "a link between hours of study and test scores"}, {"left": "classification", "right": "sorting animals into birds, fish and other groups"}], "explanation": "A good classification helps to differentiate the cases. Two peaks seem to coincide, but that alone is not a correlation."}
  ]
});
