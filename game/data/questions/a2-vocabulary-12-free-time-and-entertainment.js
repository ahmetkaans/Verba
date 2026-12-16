/* Questions: A2 Vocabulary, theme 12 Free Time and Entertainment (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "A2|vocabulary|9|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "A2|vocabulary|12|mc|easy": [
    {"type": "mc", "prompt": "The party was really ___, and we laughed all night.", "options": ["fun", "narrow", "classical", "wet"], "targetType": "adjective", "explanation": "A party where you laugh a lot is fun."},
    {"type": "mc", "prompt": "I go for a ___ in the park every morning before breakfast.", "options": ["run", "film", "winner", "voice"], "targetType": "noun", "explanation": "When you go for a run, you move fast for exercise."},
    {"type": "mc", "prompt": "The race is 5 kilometers long, and the ___ is next to our school.", "options": ["finish", "joke", "holiday", "toy"], "explanation": "The finish is the place where a race ends."},
    {"type": "mc", "prompt": "Can you ___ over this small box with your two feet?", "options": ["jump", "photograph", "sail", "fish"], "targetType": "verb", "explanation": "To jump is to push yourself up from the ground."},
    {"type": "mc", "prompt": "We play ___ on the grass, and we move the ball with our feet.", "options": ["soccer", "wedding", "joke", "camping"], "explanation": "In soccer, players use their feet to move the ball."},
    {"type": "mc", "prompt": "We want to ___ Mom's birthday with a big cake.", "options": ["celebrate", "ski", "camp", "jump"], "explanation": "To celebrate is to do something special on a happy day."},
    {"type": "mc", "prompt": "Monday is a ___, so there is no school that day.", "options": ["holiday", "race", "finish", "voice"], "explanation": "On a holiday, many people do not work or go to school."},
    {"type": "mc", "prompt": "Maria came first in the game, so she is the ___.", "options": ["winner", "film", "wedding", "joke"], "explanation": "The winner is the person who comes first."}
  ],
  "A2|vocabulary|12|mc|medium": [
    {"type": "mc", "prompt": "___ is good exercise. You only need good sneakers and a road.", "options": ["Running", "Fishing", "Skiing", "Singing"], "explanation": "For running, good shoes and a road are enough."},
    {"type": "mc", "prompt": "Our team must ___ hard every week before the big match.", "options": ["train", "sail", "fish", "camp"], "targetType": "verb", "explanation": "To train is to practice a sport to get better."},
    {"type": "mc", "prompt": "This music is too ___. I can't hear you!", "options": ["loud", "empty", "musical", "fun"], "targetType": "adjective", "explanation": "Loud sounds make it hard to hear a person."},
    {"type": "mc", "prompt": "My sister is a big ___ of this band and has all their posters.", "options": ["fan", "winner", "runner", "prize"], "explanation": "A fan loves a band, a team or a star very much."},
    {"type": "mc", "prompt": "Tom wants to ___ a goal in the last minute of the game.", "options": ["score", "ski", "jump", "train"], "targetType": "verb", "explanation": "To score a goal is to get a point in a game."},
    {"type": "mc", "prompt": "We take a small boat and go ___, but we never catch anything big.", "options": ["fishing", "running", "drawing", "singing"], "explanation": "People go fishing to catch fish."},
    {"type": "mc", "prompt": "In winter, we go to the mountains and ___ on the white snow.", "options": ["ski", "hold", "throw", "catch"], "targetType": "verb", "explanation": "People ski on snow, often down a mountain."},
    {"type": "mc", "prompt": "He is a very fast ___, so he wins many races.", "options": ["runner", "score", "fan", "toy"], "explanation": "A runner moves fast on foot in races."}
  ],
  "A2|vocabulary|12|mc|hard": [
    {"type": "mc", "prompt": "She wants to ___ in a play at the theater one day.", "options": ["act", "collect", "photograph", "sail"], "targetType": "verb", "explanation": "To act is to play a part in a play or a movie."},
    {"type": "mc", "prompt": "The singer climbed up onto the ___ of the theater and started to sing.", "options": ["stage", "ending", "field", "scene"], "explanation": "The stage is where singers and actors stand in a theater."},
    {"type": "mc", "prompt": "A famous actor will ___ in this new movie as a police officer.", "options": ["star", "compete", "hike", "jump"], "targetType": "verb", "explanation": "To star in a movie is to have the main part."},
    {"type": "mc", "prompt": "He saved a child from a fire, and now people call him a ___.", "options": ["hero", "director", "musician", "runner"], "explanation": "A hero does something great to help others."},
    {"type": "mc", "prompt": "Our school has a singing ___ every year, and the best singer wins.", "options": ["competition", "goal", "holiday", "race"], "explanation": "In a competition, people try to win."},
    {"type": "mc", "prompt": "We saw a two-hour ___ at the theater about a poor family.", "options": ["drama", "ending", "instrument", "stage"], "explanation": "A drama is a serious story that actors play."},
    {"type": "mc", "prompt": "My aunt is a very good ___. She plays the piano and the guitar.", "options": ["musician", "audience", "character", "runner"], "explanation": "A musician plays or writes music."},
    {"type": "mc", "prompt": "My sister listens to ___ all day: new songs by young singers.", "options": ["pop", "adventure", "fiction", "comedy"], "targetType": "noun", "explanation": "Pop is popular music, with many new songs."}
  ],
  "A2|vocabulary|12|mc|veryhard": [
    {"type": "mc", "prompt": "The ___ tells the actors where to stand in each scene.", "options": ["director", "athlete", "audience", "celebrity"], "explanation": "A director leads the people who make a movie or a play."},
    {"type": "mc", "prompt": "I won't tell you the ___ of the story. Read the book yourself!", "options": ["ending", "field", "jazz", "novel"], "explanation": "The ending is the last part of a story."},
    {"type": "mc", "prompt": "Climbing that high mountain was a real ___ for us.", "options": ["adventure", "drawing", "instrument", "novel"], "explanation": "An adventure is something exciting, new and a little dangerous."},
    {"type": "mc", "prompt": "This band doesn't play rock or pop. They play old American ___.", "options": ["jazz", "adventure", "drama", "fiction"], "explanation": "Jazz is a kind of music that started in America."},
    {"type": "mc", "prompt": "She is reading a long ___ about a family in Paris.", "options": ["novel", "instrument", "jazz", "stage"], "explanation": "A novel is a long book that tells a story."},
    {"type": "mc", "prompt": "Tom has great ___ ability: he can play three instruments.", "options": ["musical", "classical", "fun", "loud"], "targetType": "adjective", "explanation": "Someone with musical ability is good at music."},
    {"type": "mc", "prompt": "These stories are ___: the people in them never lived.", "options": ["fiction", "jazz", "scene", "stage"], "explanation": "Fiction is stories about people and things that are not real."},
    {"type": "mc", "prompt": "The soccer players run onto the green ___, and the game begins.", "options": ["field", "ending", "finish", "stage"], "explanation": "A field is the piece of ground where teams play."}
  ],
  "A2|vocabulary|12|fill|easy": [
    {"type": "fill", "before": "The game was really", "after": ", so we played it again.", "answer": "fun", "bank": ["fun", "classical", "empty"], "targetType": "adjective", "explanation": "A game that you enjoy is fun."},
    {"type": "fill", "before": "We watched a long", "after": "on TV about a lost dog.", "answer": "film", "bank": ["film", "wedding", "drawing"], "targetType": "noun", "explanation": "A film is a story that you watch on a screen."},
    {"type": "fill", "before": "The first runner is almost at the", "after": ".", "answer": "finish", "bank": ["finish", "voice", "toy"], "targetType": "noun", "explanation": "A race ends at the finish."},
    {"type": "fill", "before": "My uncle likes to", "after": "from his small boat all morning.", "answer": "fish", "bank": ["fish", "celebrate", "score"], "targetType": "verb", "explanation": "To fish is to try to catch fish."},
    {"type": "fill", "before": "We", "after": "by the lake, so we sleep outside at night.", "answer": "camp", "bank": ["camp", "collect", "hit"], "targetType": "verb", "explanation": "When you camp, you sleep outside on a trip."},
    {"type": "fill", "before": "Tom told a funny", "after": ", and everyone laughed.", "answer": "joke", "bank": ["joke", "holiday", "voice"], "targetType": "noun", "explanation": "A joke is a short, funny story."},
    {"type": "fill", "before": "She has a beautiful", "after": "when she sings.", "answer": "voice", "bank": ["voice", "race", "finish"], "explanation": "You use your voice to speak and to sing."},
    {"type": "fill", "before": "My son made a", "after": "of our house with a pencil.", "answer": "drawing", "bank": ["drawing", "winner", "joke"], "explanation": "A drawing is a picture that you make with a pencil."}
  ],
  "A2|vocabulary|12|fill|medium": [
    {"type": "fill", "before": "He goes", "after": "before work and does five kilometers in half an hour.", "answer": "running", "bank": ["running", "cartoon", "drawing"], "explanation": "Five kilometers in half an hour is a good time for running."},
    {"type": "fill", "before": "Our class is practicing its", "after": "for the school concert.", "answer": "singing", "bank": ["singing", "camping", "skiing"], "explanation": "A concert has music, and singing is making music with your voice."},
    {"type": "fill", "before": "The TV is too", "after": ". The baby can't sleep.", "answer": "loud", "bank": ["loud", "broken", "lazy"], "targetType": "adjective", "explanation": "A loud sound can wake a baby."},
    {"type": "fill", "before": "For the best drawing, there is a", "after": ": a box of new pencils.", "answer": "prize", "bank": ["prize", "fan", "goal"], "explanation": "A prize is something you get when you win."},
    {"type": "fill", "before": "In", "after": ", you hit a very small white ball into a hole.", "answer": "golf", "bank": ["golf", "soccer", "hockey"], "explanation": "Golf players hit a small ball into holes in the grass."},
    {"type": "fill", "before": "We watched an ice", "after": "game last night.", "answer": "hockey", "bank": ["hockey", "golf", "soccer"], "explanation": "Ice hockey is a team game on ice."},
    {"type": "fill", "before": "There is a lot of snow, so let's go", "after": "down the mountain.", "answer": "skiing", "bank": ["skiing", "cartoon", "fishing"], "explanation": "Skiing is moving on snow with long, thin things on your feet."},
    {"type": "fill", "before": "Our children are watching a", "after": "with a talking mouse.", "answer": "cartoon", "bank": ["cartoon", "prize", "runner"], "explanation": "In a cartoon, drawings move and can talk."}
  ],
  "A2|vocabulary|12|fill|hard": [
    {"type": "fill", "before": "He can", "after": "very well, so he got the main part in our play.", "answer": "act", "bank": ["act", "compete", "photograph", "train"], "targetType": "verb", "explanation": "To act is to play a part in a play."},
    {"type": "fill", "before": "In the last", "after": "of the play, the king returns home.", "answer": "scene", "bank": ["scene", "field", "instrument", "toy"], "explanation": "A scene is one part of a play or a movie."},
    {"type": "fill", "before": "Many young actors want to", "after": "in a big movie one day.", "answer": "star", "bank": ["star", "camp", "collect", "photograph"], "targetType": "verb", "explanation": "To star is to have the main part in a movie."},
    {"type": "fill", "before": "Alice is the main", "after": "in this story. She is a smart little girl.", "answer": "character", "bank": ["character", "director", "fan", "musician"], "explanation": "A character is a person in a story."},
    {"type": "fill", "before": "Next month, twenty runners will", "after": "for the gold prize.", "answer": "compete", "bank": ["compete", "camp", "fish", "hike"], "explanation": "To compete is to try to win against others."},
    {"type": "fill", "before": "The band will", "after": "at the school party on Friday.", "answer": "perform", "bank": ["perform", "catch", "hike", "sail"], "targetType": "verb", "explanation": "To perform is to play music or act for people."},
    {"type": "fill", "before": "Do you play a musical", "after": ", like the piano?", "answer": "instrument", "bank": ["instrument", "adventure", "cartoon", "novel"], "explanation": "A piano and a guitar are instruments."},
    {"type": "fill", "before": "May I", "after": "your family in front of the old church?", "answer": "photograph", "bank": ["photograph", "collect", "compete", "perform"], "targetType": "verb", "explanation": "To photograph someone is to take a picture of them."}
  ],
  "A2|vocabulary|12|fill|veryhard": [
    {"type": "fill", "before": "The", "after": "of the film wants us to repeat the scene.", "answer": "director", "bank": ["director", "athlete", "audience", "fan"], "explanation": "The director tells the actors what to do."},
    {"type": "fill", "before": "Our team won many games, and now we are in the", "after": ".", "answer": "final", "bank": ["final", "goal", "holiday", "wedding"], "targetType": "noun", "explanation": "The final is the last game of a competition."},
    {"type": "fill", "before": "My uncle loves", "after": ", so he climbs mountains and sails to far islands.", "answer": "adventure", "bank": ["adventure", "cartoon", "fiction", "jazz"], "explanation": "Someone who loves adventure likes new and exciting things."},
    {"type": "fill", "before": "The actor got a special", "after": "for his work in this film.", "answer": "award", "bank": ["award", "competition", "goal", "race"], "explanation": "An award is a prize for very good work."},
    {"type": "fill", "before": "Ben is very", "after": ": he can play a new song after he hears it one time.", "answer": "musical", "bank": ["musical", "broken", "classical", "loud"], "targetType": "adjective", "explanation": "Someone who is good at music is musical."},
    {"type": "fill", "before": "We want to", "after": "to the island in our small boat.", "answer": "sail", "bank": ["sail", "fish", "hike", "jump"], "targetType": "verb", "explanation": "To sail is to travel on water in a boat."},
    {"type": "fill", "before": "Mozart is a famous name in", "after": "music.", "answer": "classical", "bank": ["classical", "fun", "loud", "musical"], "explanation": "Mozart's music is classical music."},
    {"type": "fill", "before": "We often", "after": "for hours in the mountains with heavy bags.", "answer": "hike", "bank": ["hike", "compete", "throw", "catch"], "targetType": "verb", "explanation": "To hike is to walk a long way in the country."}
  ],
  "A2|vocabulary|12|tf|easy": [
    {"type": "tf", "prompt": "You can watch a film at a movie theater.", "answer": true, "target": "film", "targetType": "noun", "explanation": "A movie theater shows films on a big screen."},
    {"type": "tf", "prompt": "When you go for a run, you sit still in a chair.", "answer": false, "target": "run", "targetType": "noun", "explanation": "On a run, you move fast on your feet."},
    {"type": "tf", "prompt": "When you jump, your two feet can leave the ground.", "answer": true, "target": "jump", "targetType": "verb", "explanation": "A jump takes you up into the air."},
    {"type": "tf", "prompt": "People fish to catch birds in tall trees.", "answer": false, "target": "fish", "targetType": "verb", "explanation": "To fish is to catch animals that live in water."},
    {"type": "tf", "prompt": "A small car can be a child's toy.", "answer": true, "target": "toy", "targetType": "noun", "explanation": "Children often play with small cars."},
    {"type": "tf", "prompt": "A wedding is a party for the end of the school year.", "answer": false, "target": "wedding", "explanation": "A wedding is for two people who get married."},
    {"type": "tf", "prompt": "In a race, people try to be the fastest.", "answer": true, "target": "race", "targetType": "noun", "explanation": "The fastest person wins a race."},
    {"type": "tf", "prompt": "You need a washing machine to make a drawing.", "answer": false, "target": "drawing", "explanation": "To make a drawing, you need paper and a pencil."}
  ],
  "A2|vocabulary|12|tf|medium": [
    {"type": "tf", "prompt": "Singing is making music with your voice.", "answer": true, "target": "singing", "explanation": "People sing with their voices."},
    {"type": "tf", "prompt": "To train for a sport means to rest in bed all day.", "answer": false, "target": "train", "targetType": "verb", "explanation": "People who train practice to get better."},
    {"type": "tf", "prompt": "A soccer fan often watches matches on TV.", "answer": true, "target": "fan", "explanation": "A fan loves a team and likes to watch it."},
    {"type": "tf", "prompt": "A prize is money that you pay when you lose.", "answer": false, "target": "prize", "explanation": "You get a prize when you win."},
    {"type": "tf", "prompt": "In soccer, you score a goal with the ball.", "answer": true, "target": "goal", "explanation": "The ball goes in, and the team gets one goal."},
    {"type": "tf", "prompt": "Camping means sleeping in an expensive hotel.", "answer": false, "target": "camping", "explanation": "On a camping trip, people sleep outside."},
    {"type": "tf", "prompt": "People who collect stamps often keep many of them.", "answer": true, "target": "collect", "explanation": "To collect is to get and keep many things of one kind."},
    {"type": "tf", "prompt": "In a cartoon, you only see real actors.", "answer": false, "target": "cartoon", "explanation": "A cartoon shows drawings that move."}
  ],
  "A2|vocabulary|12|tf|hard": [
    {"type": "tf", "prompt": "Most plays have more than one scene.", "answer": true, "target": "scene", "explanation": "A scene is one part, and a play usually has many parts."},
    {"type": "tf", "prompt": "People in the audience sit on the stage.", "answer": false, "target": "stage", "explanation": "Actors stand on the stage. The audience sits in front of it."},
    {"type": "tf", "prompt": "In many stories, the hero helps people who are in danger.", "answer": true, "target": "hero", "explanation": "A hero does great things for others."},
    {"type": "tf", "prompt": "A character is a building where actors work.", "answer": false, "target": "character", "explanation": "A character is a person in a story."},
    {"type": "tf", "prompt": "The audience of a show can laugh at a good joke.", "answer": true, "target": "audience", "explanation": "The audience is the people who watch."},
    {"type": "tf", "prompt": "When you watch a comedy, you cry all through the movie.", "answer": false, "target": "comedy", "explanation": "A comedy is funny and makes people laugh."},
    {"type": "tf", "prompt": "Rock music is always completely quiet.", "answer": false, "target": "rock", "targetType": "noun", "explanation": "Rock is loud music with guitars."},
    {"type": "tf", "prompt": "You can photograph your friends with a phone.", "answer": true, "target": "photograph", "targetType": "verb", "explanation": "Most phones have a camera, so you can take pictures."}
  ],
  "A2|vocabulary|12|tf|veryhard": [
    {"type": "tf", "prompt": "Usually, the two best teams play in the final.", "answer": true, "target": "final", "targetType": "noun", "explanation": "The final is the last match, and it decides who wins."},
    {"type": "tf", "prompt": "You find the ending on the first page of a story.", "answer": false, "target": "ending", "explanation": "The ending comes last."},
    {"type": "tf", "prompt": "Jazz is a kind of music that started in America.", "answer": true, "target": "jazz", "explanation": "Jazz began in America more than a hundred years ago."},
    {"type": "tf", "prompt": "An award is a kind of machine in an office.", "answer": false, "target": "award", "explanation": "People get an award for very good work."},
    {"type": "tf", "prompt": "A novel is a very short song for children.", "answer": false, "target": "novel", "explanation": "A novel is a long book that tells a story."},
    {"type": "tf", "prompt": "Many people know the face of a celebrity.", "answer": true, "target": "celebrity", "explanation": "A celebrity is a famous person."},
    {"type": "tf", "prompt": "Sailing is a sport that people do on top of dry mountains.", "answer": false, "target": "sailing", "explanation": "Boats sail on water, for example on a lake or the sea."},
    {"type": "tf", "prompt": "Good athletes usually train a lot.", "answer": true, "target": "athlete", "explanation": "People who are very good at sports practice often."}
  ],
  "A2|vocabulary|12|match|easy": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "fun", "right": "what a good party or a good game is", "type": "adjective"},
      {"left": "jump", "right": "to push yourself up so your feet leave the ground", "type": "verb"},
      {"left": "camp", "right": "to sleep outside, for example in a forest", "type": "verb"},
      {"left": "holiday", "right": "a special day when many people don't work"}
    ], "explanation": "On a holiday, some families camp by a lake. The children jump into the water, and it is really fun." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "film", "right": "a story that you watch on a screen", "type": "noun"},
      {"left": "fish", "right": "to try to catch animals that live in water", "type": "verb"},
      {"left": "joke", "right": "a short, funny story that makes people laugh", "type": "noun"},
      {"left": "voice", "right": "what you use when you sing or speak"}
    ], "explanation": "My uncle likes to fish. We watched a film about him, and he told a joke in a loud voice." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "run", "right": "when you move fast on your feet for exercise", "type": "noun"},
      {"left": "toy", "right": "a thing that a child plays with", "type": "noun"},
      {"left": "wedding", "right": "the day when two people get married"},
      {"left": "race", "right": "a game to see who is the fastest", "type": "noun"}
    ], "explanation": "Before the wedding, her little brother had a race with his toy cars. His father went for a run." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "finish", "right": "the place where people stop at the end", "type": "noun"},
      {"left": "soccer", "right": "a team sport where players move a ball with their feet"},
      {"left": "celebrate", "right": "to do something special for a happy day"},
      {"left": "winner", "right": "the person who comes first"}
    ], "explanation": "After we finish the soccer game, the winner will celebrate with a cake." }
  ],
  "A2|vocabulary|12|match|medium": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "running", "right": "moving fast on foot as a sport"},
      {"left": "fan", "right": "a person who loves a team or a singer very much"},
      {"left": "golf", "right": "a game with a small white ball and holes in the grass"},
      {"left": "ski", "right": "to move on snow with long, thin things on your feet", "type": "verb"}
    ], "explanation": "Dad is a big golf fan. In winter he can't play, so he goes to the mountains to ski, and Mom goes running." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "singing", "right": "making music with your voice"},
      {"left": "prize", "right": "something that you get when you win"},
      {"left": "hockey", "right": "a team game where players hit a small thing with long pieces of wood"},
      {"left": "skiing", "right": "a winter sport, often down a mountain"}
    ], "explanation": "My cousin won a prize for skiing. We were very happy and started singing. Then we watched hockey." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "train", "right": "to practice a sport to get better", "type": "verb"},
      {"left": "goal", "right": "a point in soccer, when the ball goes in"},
      {"left": "camping", "right": "sleeping outside on a trip, close to nature"},
      {"left": "collect", "right": "to find and keep many things of one kind"}
    ], "explanation": "The team will train for a week on a camping trip. They collect wood at night and play soccer all day, and everyone wants to score a goal." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "loud", "right": "with a very big sound", "type": "adjective"},
      {"left": "score", "right": "to get a point in a game", "type": "verb"},
      {"left": "fishing", "right": "the hobby of catching animals that live in water"},
      {"left": "runner", "right": "a person who moves fast on foot in a competition"}
    ], "explanation": "The runner stopped by the river, where two old men were fishing. Behind them, a loud crowd saw a player score." }
  ],
  "A2|vocabulary|12|match|hard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "act", "right": "what you do when you are the king in a school play", "type": "verb"},
      {"left": "hero", "right": "a man who saves a child from a fire, for example"},
      {"left": "compete", "right": "to run in a race and try to come first"},
      {"left": "musician", "right": "someone who plays the guitar in a band, for example"}
    ], "explanation": "My friend is a musician, but she also wants to act. She will compete for the part of the hero." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "scene", "right": "one short part of a play or a movie"},
      {"left": "character", "right": "the hero of a movie, for example"},
      {"left": "perform", "right": "what a band does on a stage on Saturday night", "type": "verb"},
      {"left": "instrument", "right": "a piano or a guitar, for example"}
    ], "explanation": "In my favorite scene, one character takes an old instrument and starts to perform for the whole village." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "stage", "right": "actors stand on it and act in a theater"},
      {"left": "audience", "right": "the people who watch a show"},
      {"left": "comedy", "right": "you laugh a lot when you watch this"},
      {"left": "rock", "right": "a band with loud guitars often plays it", "type": "noun"}
    ], "explanation": "The comedy started with rock music. Actors ran onto the stage, and the audience laughed." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "star", "right": "to be the most important actor in a new movie", "type": "verb"},
      {"left": "competition", "right": "ten teams play, and only one gets the prize"},
      {"left": "drama", "right": "a serious story about people and their problems"},
      {"left": "pop", "right": "new music with easy songs that many young people like", "type": "noun"}
    ], "explanation": "The winner of the singing competition sang a pop song, and now she will star in a TV drama." }
  ],
  "A2|vocabulary|12|match|veryhard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "director", "right": "the person who tells the actors what to do"},
      {"left": "jazz", "right": "American music that people often play at night in small clubs"},
      {"left": "sail", "right": "to go across the sea in a boat with no engine", "type": "verb"},
      {"left": "classical", "right": "like the old, serious music of Mozart"}
    ], "explanation": "The director wants to sail to a small island and film a concert there with jazz and classical music." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "final", "right": "the last game that decides who wins", "type": "noun"},
      {"left": "award", "right": "something you get for very good work, for example in movies"},
      {"left": "celebrity", "right": "people on the street know this person from TV"},
      {"left": "hike", "right": "to spend a day on foot in the mountains", "type": "verb"}
    ], "explanation": "A celebrity will give an award after the final. Tomorrow she will hike in the hills, far from cameras." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "ending", "right": "the part of a movie where you find out who did it"},
      {"left": "novel", "right": "you read hundreds of pages, and the people in it are not real"},
      {"left": "sailing", "right": "a sport with boats that the wind moves"},
      {"left": "athlete", "right": "someone who runs or swims in big races"}
    ], "explanation": "She is reading a novel about an athlete who loves sailing. The ending is a big surprise." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "adventure", "right": "something exciting and new, maybe a little dangerous"},
      {"left": "musical", "right": "like a child who sings well and learns songs fast", "type": "adjective"},
      {"left": "fiction", "right": "the kind of books with stories that a writer made up"},
      {"left": "field", "right": "a piece of grass where teams play"}
    ], "explanation": "My brother likes fiction about adventure, but he is also musical. He plays his guitar next to the sports field." }
  ]
});
