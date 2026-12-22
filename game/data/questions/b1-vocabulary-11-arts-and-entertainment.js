/* Questions: B1 Vocabulary, theme 11 Arts and Entertainment (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|11|mc|easy": [
    {"type": "mc", "prompt": "The ___ will be king one day, after his mother.", "options": ["prince", "poet", "drum", "coin"], "explanation": "The son of a king or queen is a prince."},
    {"type": "mc", "prompt": "The ___ in the story had long hair and lived in a big house with her father the king.", "options": ["princess", "poet", "drum", "tax"], "explanation": "A princess is a king's daughter."},
    {"type": "mc", "prompt": "In the old story, a white ___ walks through the house at night.", "options": ["ghost", "drum", "album", "journey"], "explanation": "A ghost is a spirit that some people say they see."},
    {"type": "mc", "prompt": "With a little ___, the man made the coin disappear.", "options": ["magic", "statue", "costume", "ceremony"], "explanation": "Magic makes impossible things seem to happen.", "targetType": "noun"},
    {"type": "mc", "prompt": "He plays the ___ in a band, so he practices in the garage.", "options": ["drum", "statue", "ghost", "emotion"], "explanation": "A drum is an instrument that you hit."},
    {"type": "mc", "prompt": "In the town square there is a big ___ of a man on a horse.", "options": ["statue", "poem", "tent", "rent"], "explanation": "A statue is a figure made of stone or metal."},
    {"type": "mc", "prompt": "She wrote a short ___ about the sea for her mother.", "options": ["poem", "ghost", "trick", "occasion"], "explanation": "A poem is writing in short lines."},
    {"type": "mc", "prompt": "My favorite ___ wrote many lines about love and the sea.", "options": ["poet", "prince", "statue", "rope"], "explanation": "A poet writes poems."}
  ],
  "B1|vocabulary|11|mc|medium": [
    {"type": "mc", "prompt": "In the second ___ of the play, the two friends finally meet again.", "options": ["act", "script", "plot", "episode"], "explanation": "A play is divided into acts."},
    {"type": "mc", "prompt": "The ___ by the young dancers was wonderful; everyone stood up and shouted for more.", "options": ["performance", "studio", "script", "episode"], "explanation": "A performance is a show for people."},
    {"type": "mc", "prompt": "The band has spent the whole month in the ___ recording new songs.", "options": ["studio", "plot", "setting", "act"], "explanation": "A studio is a room for recording."},
    {"type": "mc", "prompt": "The actors read the ___ many times to learn their lines.", "options": ["script", "setting", "chapter", "frame"], "explanation": "A script has the words of a play or film."},
    {"type": "mc", "prompt": "The ___ of the film is simple: a boy is looking for a dog that he has lost.", "options": ["plot", "studio", "attitude", "chapter"], "explanation": "The plot is the story."},
    {"type": "mc", "prompt": "I missed the last ___ of my favorite TV series.", "options": ["episode", "chapter", "act", "battery"], "explanation": "A TV series has episodes."},
    {"type": "mc", "prompt": "The ___ of the story is a small village in the 1950s.", "options": ["setting", "plot", "studio", "announcement"], "explanation": "The setting is where and when the story happens."},
    {"type": "mc", "prompt": "I read one ___ of my book every night before I sleep.", "options": ["chapter", "episode", "act", "bell"], "explanation": "Books are divided into chapters."}
  ],
  "B1|vocabulary|11|mc|hard": [
    {"type": "mc", "prompt": "The magazine has a photo of a famous singer on the ___.", "options": ["cover", "row", "host", "album"], "explanation": "The cover is the front page."},
    {"type": "mc", "prompt": "The ___ of the party is \"the ocean\", so we will wear blue.", "options": ["theme", "row", "string", "cover"], "explanation": "A theme is the main idea of an event."},
    {"type": "mc", "prompt": "We got seats in the front ___, so we could see the actors' faces.", "options": ["row", "cover", "theme", "script"], "explanation": "A row is a line of seats."},
    {"type": "mc", "prompt": "One ___ of the guitar broke while he was playing.", "options": ["string", "theme", "row", "host"], "explanation": "A guitar has strings."},
    {"type": "mc", "prompt": "She put the old photo in a silver ___.", "options": ["frame", "string", "theme", "plot"], "explanation": "A frame holds a picture.", "targetType": "noun"},
    {"type": "mc", "prompt": "The ___ of the show asked the guests funny questions.", "options": ["host", "viewer", "poet", "photographer"], "explanation": "The host leads a TV show."},
    {"type": "mc", "prompt": "The ___ of the movie, who paid for the cameras, also found the actors.", "options": ["producer", "viewer", "host", "row"], "explanation": "A producer organizes and pays for a film."},
    {"type": "mc", "prompt": "This is a new ___ of an old play, with young actors.", "options": ["production", "string", "frame", "album"], "explanation": "A production is a play or show that is made."}
  ],
  "B1|vocabulary|11|mc|veryhard": [
    {"type": "mc", "prompt": "The old coffee shop has a warm, friendly ___ that makes people want to stay.", "options": ["atmosphere", "poetry", "literature", "photography"], "explanation": "The atmosphere is the feeling of a place."},
    {"type": "mc", "prompt": "The school will ___ a prize to the best young writer.", "options": ["award", "feature", "entertain", "release"], "explanation": "To award is to give a prize."},
    {"type": "mc", "prompt": "She loves ___, especially short poems about nature.", "options": ["poetry", "entertainment", "photography", "atmosphere"], "explanation": "Poetry means poems in general."},
    {"type": "mc", "prompt": "At a university, she studies ___: mostly old novels and plays.", "options": ["literature", "atmosphere", "photography", "entertainment"], "explanation": "Literature means books, stories and poems of art."},
    {"type": "mc", "prompt": "An article that was written by our doctor has appeared in a medical ___.", "options": ["journal", "chapter", "ghost", "episode"], "explanation": "A journal is a magazine for experts."},
    {"type": "mc", "prompt": "The dancers wore ___ clothes from their region.", "options": ["folk", "imaginary", "educational", "live"], "explanation": "Folk things come from old customs.", "targetType": "adjective"},
    {"type": "mc", "prompt": "The museum organizes ___ events, such as concerts and art talks.", "options": ["cultural", "imaginary", "talented", "historical"], "explanation": "Cultural events are about art and customs."},
    {"type": "mc", "prompt": "The film is about a real ___ event that happened two hundred years ago.", "options": ["historical", "imaginary", "folk", "live"], "explanation": "Historical means about the past."}
  ],
  "B1|vocabulary|11|fill|easy": [
    {"type": "fill", "before": "My sister got the new ", "after": " by her favorite band for her birthday.", "answer": "album", "bank": ["album", "frame", "talent"], "explanation": "An album is a set of songs."},
    {"type": "fill", "before": "For the party, he made a lion ", "after": " from old boxes.", "answer": "costume", "bank": ["costume", "mystery", "label"], "explanation": "A costume makes you look like something else."},
    {"type": "fill", "before": "We saw a ", "after": " at the theater with great songs and dancing.", "answer": "musical", "bank": ["musical", "poem", "talent"], "explanation": "A musical has singing and dancing."},
    {"type": "fill", "before": "Singing like that at age five shows real ", "after": ".", "answer": "talent", "bank": ["talent", "trick", "ambition"], "explanation": "Talent is a natural power to do something well."},
    {"type": "fill", "before": "She is a very ", "after": " painter; her pictures sell all over the world.", "answer": "talented", "bank": ["talented", "educational", "sharp"], "explanation": "A talented person does something very well."},
    {"type": "fill", "before": "I don't watch ", "after": " films because I can't sleep after them.", "answer": "horror", "bank": ["horror", "poem", "trick"], "explanation": "Horror films make people afraid."},
    {"type": "fill", "before": "Where my keys went is a complete ", "after": "!", "answer": "mystery", "bank": ["mystery", "album", "frame"], "explanation": "A mystery is something that nobody can explain."},
    {"type": "fill", "before": "The funny man showed the children a card ", "after": ".", "answer": "trick", "bank": ["trick", "ceiling", "musical"], "explanation": "A trick surprises people.", "targetType": "noun"}
  ],
  "B1|vocabulary|11|fill|medium": [
    {"type": "fill", "before": "The detective found a ", "after": " on the floor that helped him find the thief.", "answer": "clue", "bank": ["clue", "version", "portrait"], "explanation": "A clue helps you find an answer."},
    {"type": "fill", "before": "I prefer the old ", "after": " of that song to the new one.", "answer": "version", "bank": ["version", "clue", "announcement"], "explanation": "A version is a form of something."},
    {"type": "fill", "before": "This painting is only a copy; the ", "after": " is kept in a museum in Paris.", "answer": "original", "bank": ["original", "version", "talent"], "explanation": "The original is the first one."},
    {"type": "fill", "before": "The band will ", "after": " their new album on Friday.", "answer": "release", "bank": ["release", "entertain", "feature"], "explanation": "To release an album is to make it available.", "targetType": "verb"},
    {"type": "fill", "before": "We watched the concert ", "after": " on TV as it happened.", "answer": "live", "bank": ["live", "educational", "frozen"], "explanation": "Live means at the moment it happens.", "targetType": "adjective"},
    {"type": "fill", "before": "There is an ", "after": " of modern art at the city gallery this month.", "answer": "exhibition", "bank": ["exhibition", "episode", "entrance"], "explanation": "An exhibition is a public show."},
    {"type": "fill", "before": "The artist painted a ", "after": " of the queen with a gentle smile.", "answer": "portrait", "bank": ["portrait", "version", "script"], "explanation": "A portrait is a picture of a person."},
    {"type": "fill", "before": "We hired a ", "after": " to take pictures at the wedding.", "answer": "photographer", "bank": ["photographer", "portrait", "producer"], "explanation": "A photographer takes photos."}
  ],
  "B1|vocabulary|11|fill|hard": [
    {"type": "fill", "before": "A funny man can ", "after": " a group of children for an hour.", "answer": "entertain", "bank": ["entertain", "award", "release", "feature"], "explanation": "To entertain is to give people something fun."},
    {"type": "fill", "before": "The city offers many kinds of ", "after": ", such as movie theaters and concerts.", "answer": "entertainment", "bank": ["entertainment", "documentary", "collection", "script"], "explanation": "Entertainment is what people do for fun."},
    {"type": "fill", "before": "We saw a ", "after": " about birds in Antarctica.", "answer": "documentary", "bank": ["documentary", "costume", "collection", "cover"], "explanation": "A documentary gives facts about real life."},
    {"type": "fill", "before": "The program was so good that every ", "after": " who was watching stayed until the end.", "answer": "viewer", "bank": ["viewer", "host", "producer", "poet"], "explanation": "A viewer watches a program."},
    {"type": "fill", "before": "Space is a ", "after": " subject; there is so much to learn.", "answer": "fascinating", "bank": ["fascinating", "romantic", "talented", "live"], "explanation": "Fascinating means very interesting."},
    {"type": "fill", "before": "He wrote her a ", "after": " letter and sent flowers on her birthday.", "answer": "romantic", "bank": ["romantic", "historical", "musical", "talented"], "explanation": "Romantic things show love."},
    {"type": "fill", "before": "My grandfather has a large ", "after": " of old stamps.", "answer": "collection", "bank": ["collection", "documentary", "entertainment", "production"], "explanation": "A collection is many things kept together."},
    {"type": "fill", "before": "The book has a bright red ", "after": " with a picture of a ship.", "answer": "cover", "bank": ["cover", "theme", "setting", "string"], "explanation": "A cover is the outside page."}
  ],
  "B1|vocabulary|11|fill|veryhard": [
    {"type": "fill", "before": "My uncle's hobby is ", "after": "; he spends hours with his camera.", "answer": "photography", "bank": ["photography", "literature", "poetry", "talent"], "explanation": "Photography is taking photos."},
    {"type": "fill", "before": "The film will ", "after": " a famous singer in one of the main parts.", "answer": "feature", "bank": ["feature", "award", "entertain", "release"], "explanation": "To feature someone is to include them as an important part."},
    {"type": "fill", "before": "Children often play with ", "after": " friends who are not real.", "answer": "imaginary", "bank": ["imaginary", "cultural", "historical", "folk"], "explanation": "Imaginary things exist only in the mind."},
    {"type": "fill", "before": "The program is both fun and ", "after": "; kids learn a lot from it.", "answer": "educational", "bank": ["educational", "imaginary", "folk", "romantic"], "explanation": "Educational things teach you."},
    {"type": "fill", "before": "The book has a powerful ", "after": " that keeps you reading.", "answer": "narrative", "bank": ["narrative", "quotation", "organizer", "cover"], "explanation": "The narrative is the story and how it is told.", "targetType": "noun"},
    {"type": "fill", "before": "The festival ", "after": " thanked everyone for coming.", "answer": "organizer", "bank": ["organizer", "narrative", "atmosphere", "journal"], "explanation": "An organizer plans an event."},
    {"type": "fill", "before": "He started his speech with a ", "after": " from a famous writer.", "answer": "quotation", "bank": ["quotation", "narrative", "viewer", "journal"], "explanation": "A quotation is words that you repeat from someone."},
    {"type": "fill", "before": "A wonderful ", "after": " was created in the garden by the lights and music.", "answer": "atmosphere", "bank": ["atmosphere", "narrative", "quotation", "organizer"], "explanation": "The atmosphere is the feeling of the place."}
  ],
  "B1|vocabulary|11|tf|easy": [
    {"type": "tf", "prompt": "A prince is the son of a king or queen.", "answer": true, "target": "prince", "explanation": "Princes are royal sons."},
    {"type": "tf", "prompt": "A princess is a very old man who lives alone.", "answer": false, "target": "princess", "explanation": "A princess is a king's daughter."},
    {"type": "tf", "prompt": "A ghost is a real animal that eats grass.", "answer": false, "target": "ghost", "explanation": "A ghost is a spirit in stories."},
    {"type": "tf", "prompt": "In stories, magic can make impossible things happen.", "answer": true, "target": "magic", "explanation": "Magic is a special power.", "targetType": "noun"},
    {"type": "tf", "prompt": "A drum is a kind of drink.", "answer": false, "target": "drum", "explanation": "A drum is an instrument."},
    {"type": "tf", "prompt": "A statue is a figure made of stone or metal.", "answer": true, "target": "statue", "explanation": "Statues stand in squares and parks."},
    {"type": "tf", "prompt": "A poem is usually written in short lines.", "answer": true, "target": "poem", "explanation": "Poems have lines."},
    {"type": "tf", "prompt": "A poet is a person who repairs cars.", "answer": false, "target": "poet", "explanation": "A poet writes poems."}
  ],
  "B1|vocabulary|11|tf|medium": [
    {"type": "tf", "prompt": "An act is one part of a play.", "answer": true, "target": "act", "explanation": "Plays have acts."},
    {"type": "tf", "prompt": "A performance is a time when actors or singers do their work for people.", "answer": true, "target": "performance", "explanation": "People watch performances."},
    {"type": "tf", "prompt": "A studio is a place where cows are kept.", "answer": false, "target": "studio", "explanation": "A studio is a work room for art or TV."},
    {"type": "tf", "prompt": "A script is the music that people dance to.", "answer": false, "target": "script", "explanation": "A script has the words of a play."},
    {"type": "tf", "prompt": "The plot is the story of a book or film.", "answer": true, "target": "plot", "explanation": "The plot tells what happens."},
    {"type": "tf", "prompt": "An episode is a whole series with many parts.", "answer": false, "target": "episode", "explanation": "An episode is one part."},
    {"type": "tf", "prompt": "The setting of a story is where and when it happens.", "answer": true, "target": "setting", "explanation": "Setting means place and time."},
    {"type": "tf", "prompt": "A chapter is a person who sells books.", "answer": false, "target": "chapter", "explanation": "A chapter is part of a book."}
  ],
  "B1|vocabulary|11|tf|hard": [
    {"type": "tf", "prompt": "A theme can be love, friendship or war in a story.", "answer": true, "target": "theme", "explanation": "A theme is the main idea."},
    {"type": "tf", "prompt": "A row is a kind of fast dance.", "answer": false, "target": "row", "explanation": "A row is a line."},
    {"type": "tf", "prompt": "A guitar has strings that you play with your fingers.", "answer": true, "target": "string", "explanation": "Guitar strings make sounds."},
    {"type": "tf", "prompt": "A frame is the part inside a picture that has the paint.", "answer": false, "target": "frame", "explanation": "A frame goes around the picture.", "targetType": "noun"},
    {"type": "tf", "prompt": "The host of a show is the person who talks to the guests.", "answer": true, "target": "host", "explanation": "Hosts run shows."},
    {"type": "tf", "prompt": "A producer is the person who only watches the film at home.", "answer": false, "target": "producer", "explanation": "A producer makes the film happen."},
    {"type": "tf", "prompt": "A production is a show that has been made for people to see.", "answer": true, "target": "production", "explanation": "A play can be a production."},
    {"type": "tf", "prompt": "To entertain people is to make them bored and sad.", "answer": false, "target": "entertain", "explanation": "To entertain is to give fun."}
  ],
  "B1|vocabulary|11|tf|veryhard": [
    {"type": "tf", "prompt": "To award someone is to take a prize away.", "answer": false, "target": "award", "explanation": "To award is to give a prize."},
    {"type": "tf", "prompt": "Poetry is a general word for poems.", "answer": true, "target": "poetry", "explanation": "Poetry means poems."},
    {"type": "tf", "prompt": "Literature includes novels and plays.", "answer": true, "target": "literature", "explanation": "Literature is writing as art."},
    {"type": "tf", "prompt": "A journal is a kind of musical instrument.", "answer": false, "target": "journal", "explanation": "A journal is a magazine."},
    {"type": "tf", "prompt": "Folk music comes from old customs of a people.", "answer": true, "target": "folk", "explanation": "Folk songs are traditional.", "targetType": "adjective"},
    {"type": "tf", "prompt": "Cultural events are about art and ideas.", "answer": true, "target": "cultural", "explanation": "Culture includes art."},
    {"type": "tf", "prompt": "A historical film is about the future of robots.", "answer": false, "target": "historical", "explanation": "Historical means about the past."},
    {"type": "tf", "prompt": "Photography is the art of making cakes.", "answer": false, "target": "photography", "explanation": "Photography is taking pictures."}
  ],
  "B1|vocabulary|11|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "album", "right": "a set of songs by one band"}, {"left": "costume", "right": "what actors wear on stage"}, {"left": "musical", "right": "a show with songs and dances"}, {"left": "talent", "right": "a natural gift, like singing well"}], "explanation": "The musical had a bright costume for every singer. Their talent was clear, so we bought the album."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "talented", "right": "very good at something by nature"}, {"left": "horror", "right": "films that frighten you"}, {"left": "mystery", "right": "a thing that nobody can explain"}, {"left": "trick", "right": "what a funny man does to surprise children", "type": "noun"}], "explanation": "The horror film was full of mystery. In one part, a talented man did a strange card trick."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "prince", "right": "a king's son"}, {"left": "princess", "right": "a king's daughter"}, {"left": "ghost", "right": "something white that people say walks at night"}, {"left": "magic", "right": "what a person in a story uses to make a frog fly", "type": "noun"}], "explanation": "In the story, a prince and a princess use magic to stop a ghost."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "drum", "right": "you hit it to make a loud beat"}, {"left": "statue", "right": "a stone figure in a park"}, {"left": "poem", "right": "short lines of writing that often sound like a song"}, {"left": "poet", "right": "an artist who works with words, not paint"}], "explanation": "The poet wrote a poem about a statue that plays a drum."}
  ],
  "B1|vocabulary|11|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "clue", "right": "a detective looks for it"}, {"left": "version", "right": "a new form of an old song"}, {"left": "original", "right": "not a copy"}, {"left": "release", "right": "to put out a new film", "type": "verb"}], "explanation": "The studio will release a new version of the old film. One clue shows that it is different from the original."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "live", "right": "not recorded before", "type": "adjective"}, {"left": "exhibition", "right": "paintings shown in a museum"}, {"left": "portrait", "right": "a picture of a person's face"}, {"left": "photographer", "right": "someone with a camera at a wedding"}], "explanation": "The photographer's exhibition opens with a live band tonight, and I love the portrait of the singer."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "act", "right": "part one or part two of a play"}, {"left": "performance", "right": "a show that actors or singers give"}, {"left": "studio", "right": "a room where music is recorded"}, {"left": "script", "right": "the actors learn their lines from it"}], "explanation": "The actors read the script in the studio before the first act of the performance."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "plot", "right": "what happens in a story"}, {"left": "episode", "right": "one part of a TV series"}, {"left": "setting", "right": "where and when the story takes place"}, {"left": "chapter", "right": "one part of a novel"}], "explanation": "In this series, each episode tells one chapter of the book. The plot is the same, and the setting is a small town."}
  ],
  "B1|vocabulary|11|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "entertainment", "right": "games, films and shows for fun"}, {"left": "documentary", "right": "a film about real animals or history"}, {"left": "viewer", "right": "a person in front of the TV"}, {"left": "fascinating", "right": "so interesting that you cannot stop"}], "explanation": "The documentary was fascinating. One viewer wrote that it was better entertainment than any other film."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "romantic", "right": "full of love, like a dinner by soft light"}, {"left": "collection", "right": "many stamps or coins that someone keeps"}, {"left": "cover", "right": "the front of a magazine"}, {"left": "theme", "right": "the big idea of a story"}], "explanation": "I have a collection of romantic novels. This one has a pretty cover, and its theme is first love."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "row", "right": "seats in a line at the theater"}, {"left": "string", "right": "a guitar usually has six"}, {"left": "frame", "right": "it holds a picture", "type": "noun"}, {"left": "host", "right": "the person who greets guests on a TV show"}], "explanation": "From the front row, we saw the host hold up a frame. Inside it was a string from a famous guitar."}
  ],
  "B1|vocabulary|11|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "feature", "right": "to include a famous star in a film"}, {"left": "imaginary", "right": "only in your head"}, {"left": "educational", "right": "helping you learn"}, {"left": "narrative", "right": "the story and how it is told", "type": "noun"}], "explanation": "The educational film will feature an imaginary animal, and its narrative is easy to follow."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "organizer", "right": "someone who plans a festival"}, {"left": "quotation", "right": "the exact words of a writer"}, {"left": "atmosphere", "right": "the feeling you get in a place"}, {"left": "award", "right": "to officially present a winner with a medal"}], "explanation": "The organizer put a quotation on the wall to create a warm atmosphere. The city will award her a prize for the festival."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "poetry", "right": "all kinds of poems"}, {"left": "literature", "right": "great novels, plays and poems"}, {"left": "journal", "right": "a magazine that scientists read"}, {"left": "folk", "right": "from old country customs, like some dances", "type": "adjective"}], "explanation": "The journal prints poetry, folk stories and other literature."}
  ]
});
