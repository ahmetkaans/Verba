/* Questions: C1 Vocabulary, theme 13 Arts, Literature and Design (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|13|mc|easy": [
    {"type": "mc", "prompt": "On the old church ceiling, a painted ___ with white wings holds a golden star.", "options": ["angel", "sword", "horn", "bass"], "explanation": "An angel is a spirit with wings."},
    {"type": "mc", "prompt": "The soldier drew his ___ and held the sharp blade high above his head.", "options": ["sword", "angel", "inspiration", "demon"], "explanation": "A sword is a weapon with a long blade."},
    {"type": "mc", "prompt": "The big sheep hit the gate with its left ___ until the wood broke.", "options": ["horn", "crown", "demon", "warrior"], "explanation": "Some sheep have hard horns on their heads."},
    {"type": "mc", "prompt": "In the story, an evil ___ whispers in the king's ear and tells him to be cruel.", "options": ["demon", "bass", "choir", "inspiration"], "explanation": "A demon is an evil spirit."},
    {"type": "mc", "prompt": "At the ceremony, the bishop placed the golden ___ on the young queen's head.", "options": ["crown", "sword", "horn", "warrior"], "explanation": "A crown is worn on the head."},
    {"type": "mc", "prompt": "Long ago, each ___ of the tribe had to prove his courage in battle.", "options": ["warrior", "bass", "angel", "inspiration"], "explanation": "A warrior is a brave fighter."},
    {"type": "mc", "prompt": "Nobody had tried this before; this was a completely ___ way of teaching children to read.", "options": ["novel", "solo", "glorious", "renowned"], "explanation": "Novel means new and different."},
    {"type": "mc", "prompt": "With snow on the trees and lights in every window, the village looked completely ___ that night.", "options": ["magical", "renowned", "subtle", "solo"], "explanation": "Magical means wonderful, as if by magic."}
  ],
  "C1|vocabulary|13|mc|medium": [
    {"type": "mc", "prompt": "I could not get that simple ___ out of my head, so I sang it all day.", "options": ["melody", "reflection", "creator", "verse"], "explanation": "A melody is a tune."},
    {"type": "mc", "prompt": "Before painting the bridge, she made a quick pencil ___ of it in her notebook.", "options": ["sketch", "melody", "irony", "inspiration"], "explanation": "A sketch is a rough drawing."},
    {"type": "mc", "prompt": "The difference between the two shades of white is so ___ that most people do not see it.", "options": ["subtle", "superb", "authentic", "renowned"], "explanation": "Subtle differences are hard to notice."},
    {"type": "mc", "prompt": "Good writers ___ every sentence with care until it says just what they mean.", "options": ["craft", "depict", "embody", "carve"], "explanation": "To craft is to make with skill."},
    {"type": "mc", "prompt": "His goals in that final were so amazing that they became ___ among football fans.", "options": ["legendary", "subtle", "medieval", "architectural"], "explanation": "Legendary things are talked about for years."},
    {"type": "mc", "prompt": "She stared at her own ___ in the dark window of the train.", "options": ["reflection", "melody", "irony", "verse"], "explanation": "A reflection is an image in glass or water."},
    {"type": "mc", "prompt": "The food was ___, and every guest asked the cook for the recipe.", "options": ["superb", "symbolic", "architectural", "medieval"], "explanation": "Superb means excellent."},
    {"type": "mc", "prompt": "The restaurant serves ___ Mexican food, made just as families cook it in Mexico.", "options": ["authentic", "elaborate", "magical", "vibrant"], "explanation": "Authentic means real, not copied."}
  ],
  "C1|vocabulary|13|mc|hard": [
    {"type": "mc", "prompt": "The town square has kept its ___ look, with stone walls and narrow streets from the year 1300.", "options": ["medieval", "distinctive", "vibrant", "elaborate"], "explanation": "Medieval means from the Middle Ages."},
    {"type": "mc", "prompt": "The painter stretched a new ___ over a wooden frame and opened the oil paints.", "options": ["canvas", "composition", "layout", "texture"], "explanation": "Artists paint on canvas."},
    {"type": "mc", "prompt": "The young singer made her ___ last night in front of two thousand people.", "options": ["debut", "canvas", "composition", "layout"], "explanation": "A debut is a first public appearance."},
    {"type": "mc", "prompt": "The student will play her own ___, a piece that took her a year to write.", "options": ["composition", "canvas", "layout", "imagery"], "explanation": "A composition is a piece of music."},
    {"type": "mc", "prompt": "With a small knife, my uncle can ___ a bird out of a piece of wood.", "options": ["carve", "depict", "portray", "weave"], "explanation": "To carve is to cut a shape."},
    {"type": "mc", "prompt": "I love the rough ___ of this wall under my fingers.", "options": ["texture", "debut", "representation", "imagery"], "explanation": "Texture is how a surface feels."},
    {"type": "mc", "prompt": "The new ___ of the magazine puts large photos on the left and short texts on the right.", "options": ["layout", "texture", "canvas", "representation"], "explanation": "Layout is the arrangement on a page."},
    {"type": "mc", "prompt": "The key that the mayor gave her is purely ___; it does not open any door.", "options": ["symbolic", "medieval", "distinctive", "aesthetic"], "explanation": "Symbolic things stand for an idea."}
  ],
  "C1|vocabulary|13|mc|veryhard": [
    {"type": "mc", "prompt": "The singer and the drummer have worked as a ___ for ten years: just the two of them.", "options": ["duo", "trio", "memoir", "choir"], "explanation": "A duo is made of two people."},
    {"type": "mc", "prompt": "Three young cooks, a friendly ___, opened a small restaurant together.", "options": ["trio", "sequel", "critique", "sketch"], "explanation": "A trio is a group of three."},
    {"type": "mc", "prompt": "The market is full of ___ colors: red spices, yellow fruit and bright blue cloth.", "options": ["vibrant", "aesthetic", "architectural", "solo"], "explanation": "Vibrant colors are bright and lively."},
    {"type": "mc", "prompt": "The film was such a success that the studio is already planning a ___ with the same hero.", "options": ["sequel", "duo", "trio", "biography"], "explanation": "A sequel continues the story."},
    {"type": "mc", "prompt": "I am reading a ___ of the great scientist, written by a historian who studied her letters.", "options": ["biography", "memoir", "critique", "debut"], "explanation": "A biography is a life written by another person."},
    {"type": "mc", "prompt": "The bridge was built for trains, but people visit it for its ___ beauty.", "options": ["aesthetic", "medieval", "renowned", "magical"], "explanation": "Aesthetic means connected with beauty."},
    {"type": "mc", "prompt": "The city is famous for its ___ treasures, from old towers to glass museums.", "options": ["architectural", "vibrant", "renowned", "glorious"], "explanation": "Architectural means connected with buildings."},
    {"type": "mc", "prompt": "My teacher wrote a detailed ___ of my story, pointing out both strong and weak parts.", "options": ["critique", "duo", "trio", "sequel"], "explanation": "A critique judges a work carefully."}
  ],
  "C1|vocabulary|13|fill|easy": [
    {"type": "fill", "before": "The band stopped playing while the drummer performed a long ", "after": ".", "answer": "solo", "bank": ["solo", "choir", "sword"], "explanation": "A solo is performed by one person.", "targetType": "noun"},
    {"type": "fill", "before": "After weeks of rain, we woke up to ", "after": " sun and a deep blue sky.", "answer": "glorious", "bank": ["glorious", "medieval", "legendary"], "explanation": "Glorious weather is bright and beautiful."},
    {"type": "fill", "before": "My grandmother's garden has been a great ", "after": " for many of my paintings.", "answer": "inspiration", "bank": ["inspiration", "sword", "warrior"], "explanation": "Inspiration gives an artist new ideas."},
    {"type": "fill", "before": "He sings the ", "after": " part, the lowest one in the group.", "answer": "bass", "bank": ["bass", "sword", "crown"], "explanation": "The bass is the lowest voice."},
    {"type": "fill", "before": "Our school ", "after": " will sing four songs at the winter concert.", "answer": "choir", "bank": ["choir", "inspiration", "horn"], "explanation": "A choir is a group of singers."},
    {"type": "fill", "before": "The child wore white paper wings and played the ", "after": " in the school play.", "answer": "angel", "bank": ["angel", "crown", "bass"], "explanation": "Angels are often shown with wings."},
    {"type": "fill", "before": "A museum case holds an old ", "after": " that a soldier once carried into battle.", "answer": "sword", "bank": ["sword", "angel", "demon"], "explanation": "A sword is a metal weapon."},
    {"type": "fill", "before": "The farmer keeps the sheep with the large curved ", "after": " away from the others.", "answer": "horn", "bank": ["horn", "choir", "angel"], "explanation": "Some animals have horns."}
  ],
  "C1|vocabulary|13|fill|medium": [
    {"type": "fill", "before": "The wedding cake had very ", "after": " decorations, with hundreds of tiny sugar flowers.", "answer": "elaborate", "bank": ["elaborate", "authentic", "legendary"], "explanation": "Elaborate things have many details."},
    {"type": "fill", "before": "Our tea is one special ", "after": " of leaves from three different countries.", "answer": "blend", "bank": ["blend", "creator", "reflection"], "explanation": "A blend is a mix.", "targetType": "noun"},
    {"type": "fill", "before": "The ", "after": " is that the fire station burned down.", "answer": "irony", "bank": ["irony", "melody", "choir"], "explanation": "Irony is when facts are the opposite of what you expect."},
    {"type": "fill", "before": "We all sang the first ", "after": " of the song, but nobody knew the second one.", "answer": "verse", "bank": ["verse", "sketch", "creator"], "explanation": "A verse is a part of a song."},
    {"type": "fill", "before": "The ", "after": " of the cartoon drew the first pictures on the back of an envelope.", "answer": "creator", "bank": ["creator", "irony", "sketch"], "explanation": "The creator is the person who made it."},
    {"type": "fill", "before": "The first guitar plays the ", "after": " while the other instruments stay quiet.", "answer": "melody", "bank": ["melody", "irony", "verse"], "explanation": "The melody is the main tune."},
    {"type": "fill", "before": "The architect showed us a rough ", "after": " of the house on a small piece of paper.", "answer": "sketch", "bank": ["sketch", "melody", "reflection"], "explanation": "A sketch is a simple drawing."},
    {"type": "fill", "before": "The taste of lemon in this cake is so ", "after": " that you hardly notice it.", "answer": "subtle", "bank": ["subtle", "superb", "authentic"], "explanation": "Subtle means not strong or obvious."}
  ],
  "C1|vocabulary|13|fill|hard": [
    {"type": "fill", "before": "The statue is the artist's ", "after": " of peace: a woman holding a small bird.", "answer": "representation", "bank": ["representation", "debut", "imagery", "composition"], "explanation": "A representation shows an idea or thing."},
    {"type": "fill", "before": "Women in the village still ", "after": " baskets from long dry grass.", "answer": "weave", "bank": ["weave", "embody", "portray", "depict"], "explanation": "To weave is to cross threads or stems."},
    {"type": "fill", "before": "Her teacher was the ", "after": " artist whose statues stand in many capitals.", "answer": "renowned", "bank": ["renowned", "distinctive", "aesthetic", "vibrant"], "explanation": "Renowned means famous and respected."},
    {"type": "fill", "before": "His deep, rough voice is so ", "after": " that you know it after one word.", "answer": "distinctive", "bank": ["distinctive", "architectural", "aesthetic", "medieval"], "explanation": "Distinctive means easy to recognize."},
    {"type": "fill", "before": "The poem uses strong ", "after": ": we can almost smell the wet earth and see the black sky.", "answer": "imagery", "bank": ["imagery", "canvas", "debut", "representation"], "explanation": "Imagery creates pictures in the mind."},
    {"type": "fill", "before": "The museum has a room of ", "after": " weapons, used by soldiers in castles.", "answer": "medieval", "bank": ["medieval", "symbolic", "distinctive", "elaborate"], "explanation": "Medieval weapons come from the Middle Ages."},
    {"type": "fill", "before": "He painted the whole sea on one huge ", "after": ".", "answer": "canvas", "bank": ["canvas", "composition", "texture", "representation"], "explanation": "A canvas is the cloth for a painting."},
    {"type": "fill", "before": "After her ", "after": " on stage at sixteen, she never stopped acting.", "answer": "debut", "bank": ["debut", "texture", "layout", "representation"], "explanation": "A debut is the first appearance."}
  ],
  "C1|vocabulary|13|fill|veryhard": [
    {"type": "fill", "before": "The film does not ", "after": " the villain as simply bad; we also see his fear.", "answer": "portray", "bank": ["portray", "carve", "weave", "embody"], "explanation": "To portray is to show someone in a certain way."},
    {"type": "fill", "before": "In her ", "after": ", the former dancer tells us what she remembers about her own childhood.", "answer": "memoir", "bank": ["memoir", "duo", "sequel", "sketch"], "explanation": "A memoir is about the writer's own life."},
    {"type": "fill", "before": "These ancient cave paintings ", "after": " animals and men with weapons.", "answer": "depict", "bank": ["depict", "carve", "embody", "weave"], "explanation": "To depict is to show in a picture."},
    {"type": "fill", "before": "To her students, she seems to ", "after": " patience and a kind heart.", "answer": "embody", "bank": ["embody", "weave", "craft", "depict"], "explanation": "To embody is to be a living example of something."},
    {"type": "fill", "before": "Two sisters play the piano together as a ", "after": ".", "answer": "duo", "bank": ["duo", "trio", "biography", "memoir"], "explanation": "A duo is a pair who perform together."},
    {"type": "fill", "before": "The piece is written for a ", "after": " of guitar, drum and piano.", "answer": "trio", "bank": ["trio", "sequel", "biography", "critique"], "explanation": "Three instruments make a trio."},
    {"type": "fill", "before": "Her paintings are so ", "after": " that they make the gray room feel alive.", "answer": "vibrant", "bank": ["vibrant", "aesthetic", "symbolic", "solo"], "explanation": "Vibrant means full of life and color."},
    {"type": "fill", "before": "Readers waited five years for the ", "after": " to find out what happened next.", "answer": "sequel", "bank": ["sequel", "duo", "memoir", "canvas"], "explanation": "The sequel continues the story."}
  ],
  "C1|vocabulary|13|tf|easy": [
    {"type": "tf", "prompt": "Demons in old stories are kind spirits who help people.", "answer": false, "target": "demon", "explanation": "Demons are evil spirits."},
    {"type": "tf", "prompt": "A king may wear a crown at an important ceremony.", "answer": true, "target": "crown", "explanation": "A crown shows royal power."},
    {"type": "tf", "prompt": "A warrior is someone who stays far away from every fight.", "answer": false, "target": "warrior", "explanation": "A warrior is a fighter."},
    {"type": "tf", "prompt": "When an idea is novel, we have not seen it before.", "answer": true, "target": "novel", "explanation": "Novel means new and unusual."},
    {"type": "tf", "prompt": "A magical evening is dull and easy to forget.", "answer": false, "target": "magical", "explanation": "Magical means wonderful and special."},
    {"type": "tf", "prompt": "In a solo, one performer plays or sings alone.", "answer": true, "target": "solo", "explanation": "Solo means by one person.", "targetType": "noun"},
    {"type": "tf", "prompt": "Glorious weather is cold, gray and wet.", "answer": false, "target": "glorious", "explanation": "Glorious weather is beautiful."},
    {"type": "tf", "prompt": "Artists often find inspiration in nature.", "answer": true, "target": "inspiration", "explanation": "Nature can give them ideas."}
  ],
  "C1|vocabulary|13|tf|medium": [
    {"type": "tf", "prompt": "To craft a table is to break it into pieces.", "answer": false, "target": "craft", "explanation": "To craft is to make with skill."},
    {"type": "tf", "prompt": "A legendary singer is one that hardly anybody has heard of.", "answer": false, "target": "legendary", "explanation": "Legendary means very famous."},
    {"type": "tf", "prompt": "You can see your reflection in a clean mirror.", "answer": true, "target": "reflection", "explanation": "A mirror shows your image."},
    {"type": "tf", "prompt": "If a performance is superb, it is very poor.", "answer": false, "target": "superb", "explanation": "Superb means excellent."},
    {"type": "tf", "prompt": "An authentic signature was written by the person it names.", "answer": true, "target": "authentic", "explanation": "Authentic means real."},
    {"type": "tf", "prompt": "Elaborate decorations are very plain and simple.", "answer": false, "target": "elaborate", "explanation": "Elaborate means full of details."},
    {"type": "tf", "prompt": "When you blend colors, you mix them together.", "answer": true, "target": "blend", "explanation": "Blending is mixing.", "targetType": "noun"},
    {"type": "tf", "prompt": "It is an example of irony to say \"What nice weather!\" during a storm.", "answer": true, "target": "irony", "explanation": "The words mean the opposite."}
  ],
  "C1|vocabulary|13|tf|hard": [
    {"type": "tf", "prompt": "A musical composition is a work that someone has written.", "answer": true, "target": "composition", "explanation": "To compose is to create a piece."},
    {"type": "tf", "prompt": "To carve wood is to draw a picture on it with a pencil.", "answer": false, "target": "carve", "explanation": "Carving means cutting it into shape."},
    {"type": "tf", "prompt": "The texture of a wall is the color that it was painted.", "answer": false, "target": "texture", "explanation": "Texture is how it feels to touch."},
    {"type": "tf", "prompt": "The layout of a page shows where the pictures and texts go.", "answer": true, "target": "layout", "explanation": "It is the arrangement."},
    {"type": "tf", "prompt": "A symbolic gift matters more for its meaning than for its price.", "answer": true, "target": "symbolic", "explanation": "It stands for something."},
    {"type": "tf", "prompt": "A representation of a city could be a small model of it.", "answer": true, "target": "representation", "explanation": "A model shows what something is like."},
    {"type": "tf", "prompt": "To weave a basket is to cut its shape out of one block of wood.", "answer": false, "target": "weave", "explanation": "Weaving puts threads together."},
    {"type": "tf", "prompt": "A renowned doctor is a doctor who has recently started working.", "answer": false, "target": "renowned", "explanation": "Renowned means widely respected."}
  ],
  "C1|vocabulary|13|tf|veryhard": [
    {"type": "tf", "prompt": "A biography is a made-up story about an invented person.", "answer": false, "target": "biography", "explanation": "A biography is written by another person."},
    {"type": "tf", "prompt": "An aesthetic choice is made mainly because of how something looks.", "answer": true, "target": "aesthetic", "explanation": "It is about beauty."},
    {"type": "tf", "prompt": "Architectural drawings show how a building is to be designed.", "answer": true, "target": "architectural", "explanation": "They concern buildings."},
    {"type": "tf", "prompt": "A critique is a short text that simply tells the story of a book.", "answer": false, "target": "critique", "explanation": "A critique is a judgment."},
    {"type": "tf", "prompt": "Actors portray characters on stage.", "answer": true, "target": "portray", "explanation": "They show what the characters are like."},
    {"type": "tf", "prompt": "A memoir is a book in which an author describes the life of a stranger.", "answer": false, "target": "memoir", "explanation": "It is about the writer's own past."},
    {"type": "tf", "prompt": "A map can depict mountains and rivers.", "answer": true, "target": "depict", "explanation": "It shows them."},
    {"type": "tf", "prompt": "To embody an idea is to write a long report about it.", "answer": false, "target": "embody", "explanation": "It means to be an example of it."}
  ],
  "C1|vocabulary|13|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "bass", "right": "the deep notes you feel in your chest at a concert"}, {"left": "choir", "right": "fifty voices singing in a church"}, {"left": "angel", "right": "a being with wings, seen on many church walls"}, {"left": "sword", "right": "what a soldier pulled out to fight long ago"}], "explanation": "In the school play, an angel stops a fight with a sword. The choir sings, and the bass voices sound very deep."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "horn", "right": "some sheep have two of these on their heads"}, {"left": "demon", "right": "an evil spirit that frightens people in old tales"}, {"left": "crown", "right": "what is placed on a new king's head"}, {"left": "warrior", "right": "a person trained to fight in ancient wars"}], "explanation": "The warrior in the story wears a helmet with one horn. He fights a demon to get back the king's crown."}
  ],
  "C1|vocabulary|13|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "verse", "right": "one group of lines in a song"}, {"left": "creator", "right": "the person who invented a cartoon character"}, {"left": "melody", "right": "the tune that stays in your head for the rest of the day"}, {"left": "sketch", "right": "a few pencil lines before the real painting"}], "explanation": "The creator of the song wrote the melody first. Then he drew a sketch for the cover and added one more verse."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "subtle", "right": "like a difference you notice only on a second look"}, {"left": "craft", "right": "to shape a sentence or a chair with great care"}, {"left": "legendary", "right": "so famous that stories are told about it"}, {"left": "reflection", "right": "your face in a calm lake"}], "explanation": "It takes skill to craft such subtle effects. In the legendary painting, you can see the artist's reflection in a spoon."}
  ],
  "C1|vocabulary|13|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "distinctive", "right": "like a voice you know at once"}, {"left": "imagery", "right": "a poem full of rivers, fire and snow"}, {"left": "medieval", "right": "from the age of castles and swords"}, {"left": "canvas", "right": "the surface under an oil painting"}], "explanation": "The artist is known for distinctive medieval imagery. On one canvas, soldiers ride through blue snow."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "debut", "right": "a young singer's very first show"}, {"left": "composition", "right": "a long work for many instruments, for example"}, {"left": "carve", "right": "to cut a face into a block of wood"}, {"left": "texture", "right": "rough like sand or soft like silk"}], "explanation": "For her debut, she played her own composition on a wooden pipe that her father helped to carve. Its texture was as smooth as glass."}
  ],
  "C1|vocabulary|13|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "duo", "right": "two musicians who play together"}, {"left": "trio", "right": "three dancers on one stage"}, {"left": "vibrant", "right": "like a market full of bright colors"}, {"left": "sequel", "right": "part two of a successful story"}], "explanation": "In the sequel, the famous duo becomes a trio. The new friend adds a vibrant energy to the story."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "biography", "right": "a book that tells how a scientist lived, written by another author"}, {"left": "aesthetic", "right": "chosen for how good it looks, not for use"}, {"left": "architectural", "right": "about walls, roofs and towers"}, {"left": "critique", "right": "an expert's opinion on what works and what fails"}], "explanation": "The biography of the builder includes a critique of his architectural style and his aesthetic ideas."}
  ]
});
