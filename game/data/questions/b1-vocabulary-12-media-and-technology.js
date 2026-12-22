/* Questions: B1 Vocabulary, theme 12 Media and Technology (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|12|mc|easy": [
    {"type": "mc", "prompt": "Before the video starts, you have to watch a short ___ for a new car.", "options": ["ad", "robot", "shelf", "coin"], "explanation": "An ad tries to sell something."},
    {"type": "mc", "prompt": "My laptop's ___ is broken: some letters don't work.", "options": ["keyboard", "channel", "ring", "curtain"], "explanation": "You type on a keyboard."},
    {"type": "mc", "prompt": "Please ___ in your secret code on the screen.", "options": ["key", "release", "promote", "contact"], "explanation": "To key in something is to type it into a computer or a machine."},
    {"type": "mc", "prompt": "Just ___ on the green button to join the game.", "options": ["click", "program", "update", "access"], "explanation": "To click is to press the mouse button.", "targetType": "verb"},
    {"type": "mc", "prompt": "My phone is off because the ___ has no power left.", "options": ["battery", "bell", "pipe", "alarm"], "explanation": "A phone needs a battery."},
    {"type": "mc", "prompt": "You need a long ___ to connect the TV to the computer.", "options": ["cable", "keyboard", "account", "container"], "explanation": "A cable carries power from one thing to another."},
    {"type": "mc", "prompt": "The cafe has free ___, so you can go online on your phone.", "options": ["Wi-Fi", "cable", "channel", "tent"], "explanation": "Wi-Fi lets you use the internet without a cable.", "target": "Wi-Fi"},
    {"type": "mc", "prompt": "Can you ___ your name here with the keyboard, please?", "options": ["type", "comment", "release", "access"], "explanation": "To type is to write with keys."}
  ],
  "B1|vocabulary|12|mc|medium": [
    {"type": "mc", "prompt": "Only teachers have ___ to the students' grades on the website.", "options": ["access", "software", "version", "function"], "explanation": "To have access is to be able to use something.", "targetType": "noun"},
    {"type": "mc", "prompt": "I saved the photo in a ___ called \"Summer\".", "options": ["file", "software", "shelf", "rent"], "explanation": "A file has information on a computer."},
    {"type": "mc", "prompt": "Engineers ___ the machine so that it stops by itself.", "options": ["program", "type", "announce", "release"], "explanation": "To program is to give instructions."},
    {"type": "mc", "prompt": "Without the right ___, your computer cannot open this kind of file.", "options": ["software", "keyboard", "cable", "battery"], "explanation": "Software means the programs that a computer uses."},
    {"type": "mc", "prompt": "Remember to ___ your phone so that it has the newest safety changes.", "options": ["update", "scan", "promote", "contact"], "explanation": "To update is to make something newer.", "targetType": "verb"},
    {"type": "mc", "prompt": "The old ___ of the game did not work on my new phone.", "options": ["version", "battery", "keyboard", "printing"], "explanation": "A version is one form of something."},
    {"type": "mc", "prompt": "I have downloaded a new ___ that helps me learn English words.", "options": ["application", "security", "printing", "marketing"], "explanation": "An application is a program."},
    {"type": "mc", "prompt": "Please ___ this page so that it can be sent by email.", "options": ["scan", "key", "comment", "contact"], "explanation": "To scan is to make a computer picture of a page."}
  ],
  "B1|vocabulary|12|mc|hard": [
    {"type": "mc", "prompt": "My phone has no ___ in this valley, so I can't call.", "options": ["signal", "editor", "podcast", "headline"], "explanation": "A signal brings calls and internet to your phone.", "targetType": "noun"},
    {"type": "mc", "prompt": "The internet ___ is slow today, so the video keeps stopping.", "options": ["connection", "studio", "episode", "version"], "explanation": "A connection links your device to a network."},
    {"type": "mc", "prompt": "The doctor can check patients by ___ video from another city.", "options": ["remote", "latest", "commercial", "automatic"], "explanation": "Remote work is done from far away."},
    {"type": "mc", "prompt": "The next ___ of the series is on Monday night.", "options": ["episode", "editor", "studio", "viewer"], "explanation": "A series has many episodes."},
    {"type": "mc", "prompt": "The actors have just arrived at the TV ___ to record the show.", "options": ["studio", "episode", "software", "podcast"], "explanation": "Shows are made in a studio."},
    {"type": "mc", "prompt": "Last night we watched a ___ about how bees live.", "options": ["documentary", "viewer", "keyboard", "headline"], "explanation": "A documentary gives facts."},
    {"type": "mc", "prompt": "Every ___ of the show can send a message to the presenter.", "options": ["viewer", "headline", "signal", "connection"], "explanation": "A viewer watches a program."},
    {"type": "mc", "prompt": "The newspaper's ___ was \"Snow closes all schools\".", "options": ["headline", "editor", "studio", "signal"], "explanation": "A headline is a big title."}
  ],
  "B1|vocabulary|12|mc|veryhard": [
    {"type": "mc", "prompt": "The ___ team made new posters, and soon more people bought our juice.", "options": ["marketing", "security", "connection", "access"], "explanation": "Marketing is the work of telling people about a product so that they buy it.", "target": "marketing"},
    {"type": "mc", "prompt": "The soccer game is ___ on TV, so we can watch it now.", "options": ["live", "commercial", "remote", "automatic"], "explanation": "Live means at the same time as it happens.", "targetType": "adjective"},
    {"type": "mc", "prompt": "Have you seen the ___ news about the bus drivers?", "options": ["latest", "automatic", "advanced", "technical"], "explanation": "The latest news is the newest."},
    {"type": "mc", "prompt": "The singer will ___ her new song on Friday.", "options": ["release", "click", "type", "program"], "explanation": "To release is to put something new out.", "targetType": "verb"},
    {"type": "mc", "prompt": "This show is a ___; I saw it last year.", "options": ["repeat", "campaign", "channel", "version"], "explanation": "A repeat is a program shown again."},
    {"type": "mc", "prompt": "A ___ has been started in our city to make people recycle more.", "options": ["campaign", "repeat", "password", "signal"], "explanation": "A campaign is a plan of actions with a goal.", "targetType": "noun"},
    {"type": "mc", "prompt": "Public TV is not a ___ channel, so it has no ads between programs.", "options": ["commercial", "remote", "latest", "technical"], "explanation": "A commercial channel earns money from ads.", "targetType": "adjective"},
    {"type": "mc", "prompt": "The website has interesting ___ for children, such as games and videos.", "options": ["content", "campaign", "marketing", "communication"], "explanation": "Content is what you find on a website."}
  ],
  "B1|vocabulary|12|fill|easy": [
    {"type": "fill", "before": "The little ", "after": " can move its arms and say \"hello\".", "answer": "robot", "bank": ["robot", "cable", "rope"], "explanation": "A robot is a machine."},
    {"type": "fill", "before": "Change the ", "after": "; I don't want to watch the news.", "answer": "channel", "bank": ["channel", "keyboard", "curtain"], "explanation": "A channel is a TV station."},
    {"type": "fill", "before": "I opened a new ", "after": " at the bank and got a new card.", "answer": "account", "bank": ["account", "ad", "coin"], "explanation": "An account holds your money."},
    {"type": "fill", "before": "I have her number in my ", "after": " list.", "answer": "contact", "bank": ["contact", "battery", "cable"], "explanation": "A contact is someone you can reach.", "targetType": "noun"},
    {"type": "fill", "before": "I heard the ", "after": " of my phone, but I could not find it.", "answer": "ring", "bank": ["ring", "account", "frame"], "explanation": "A ring is the sound that a phone or a bell makes."},
    {"type": "fill", "before": "We lost ", "after": " after school, but now we write again.", "answer": "touch", "bank": ["touch", "agreement", "occasion"], "explanation": "If you lose touch, you stop writing or talking.", "target": "touch"},
    {"type": "fill", "before": "I saw a big ", "after": " for the new phone on a bus.", "answer": "ad", "bank": ["ad", "label", "rent"], "explanation": "An ad advertises a product."},
    {"type": "fill", "before": "This ", "after": " has number keys on the right side.", "answer": "keyboard", "bank": ["keyboard", "robot", "announcement"], "explanation": "A keyboard has keys."}
  ],
  "B1|vocabulary|12|fill|medium": [
    {"type": "fill", "before": "For your own ", "after": ", never tell anyone your secret code.", "answer": "security", "bank": ["security", "setting", "function"], "explanation": "Security keeps you safe."},
    {"type": "fill", "before": "You can change the ", "after": " so that the screen is brighter.", "answer": "setting", "bank": ["setting", "security", "frame"], "explanation": "A setting changes how a device works."},
    {"type": "fill", "before": "The doors are ", "after": "; they open when you come near.", "answer": "automatic", "bank": ["automatic", "live", "calm"], "explanation": "Automatic doors work by themselves."},
    {"type": "fill", "before": "This camera has a ", "after": " that makes the picture bigger.", "answer": "function", "bank": ["function", "file", "comment"], "explanation": "A function is something a device can do."},
    {"type": "fill", "before": "We had a ", "after": " problem, so the website was down.", "answer": "technical", "bank": ["technical", "calm", "frozen"], "explanation": "A technical problem is about machines."},
    {"type": "fill", "before": "The lab uses ", "after": " technology that did not exist ten years ago.", "answer": "advanced", "bank": ["advanced", "remote", "frozen"], "explanation": "Advanced means very modern."},
    {"type": "fill", "before": "You need a secret code to ", "after": " your email.", "answer": "access", "bank": ["access", "feature", "promote"], "explanation": "To access your email is to get into it.", "targetType": "verb"},
    {"type": "fill", "before": "I can't open this ", "after": "; it may be broken.", "answer": "file", "bank": ["file", "signal", "profit"], "explanation": "A file has saved information."}
  ],
  "B1|vocabulary|12|fill|hard": [
    {"type": "fill", "before": "My article was checked by the ", "after": " of the magazine before it was printed.", "answer": "editor", "bank": ["editor", "episode", "viewer", "battery"], "explanation": "An editor checks writing."},
    {"type": "fill", "before": "I listen to a history ", "after": " on my way to work.", "answer": "podcast", "bank": ["podcast", "connection", "software", "file"], "explanation": "A podcast is a program that you can listen to."},
    {"type": "fill", "before": "The school will ", "after": " the exam dates next week.", "answer": "announce", "bank": ["announce", "click", "program", "scan"], "explanation": "To announce is to tell people news."},
    {"type": "fill", "before": "The airport made a short ", "after": ": our flight was late.", "answer": "announcement", "bank": ["announcement", "version", "podcast", "ad"], "explanation": "An announcement tells many people."},
    {"type": "fill", "before": "Many people want to ", "after": " on the new video.", "answer": "comment", "bank": ["comment", "scan", "key", "program"], "explanation": "To comment is to give your opinion."},
    {"type": "fill", "before": "A radio ", "after": " travels through the air from the tower to your phone.", "answer": "signal", "bank": ["signal", "connection", "viewer", "file"], "explanation": "A signal is what the phone needs.", "targetType": "noun"},
    {"type": "fill", "before": "If the storm gets worse, we will lose the internet ", "after": ".", "answer": "connection", "bank": ["connection", "episode", "studio", "headline"], "explanation": "The connection links you to the net."},
    {"type": "fill", "before": "She uses a ", "after": " control to turn off the TV.", "answer": "remote", "bank": ["remote", "live", "latest", "commercial"], "explanation": "A remote control works from far away."}
  ],
  "B1|vocabulary|12|fill|veryhard": [
    {"type": "fill", "before": "Good ", "after": " is important in any team: people must talk.", "answer": "communication", "bank": ["communication", "production", "repeat", "content"], "explanation": "Communication is sharing information."},
    {"type": "fill", "before": "The new phones ", "after": " a better camera and a longer battery life.", "answer": "feature", "bank": ["feature", "comment", "announce", "key"], "explanation": "To feature something is to have it as an important part."},
    {"type": "fill", "before": "She studies ", "after": " to learn how to sell products.", "answer": "marketing", "bank": ["marketing", "content", "repeat", "printing"], "explanation": "Marketing is the work of selling."},
    {"type": "fill", "before": "We want to ", "after": " our new shop with ads.", "answer": "promote", "bank": ["promote", "comment", "key", "update"], "explanation": "To promote is to help something sell."},
    {"type": "fill", "before": "The machines are slow, so the ", "after": " of 5,000 copies will take two weeks.", "answer": "printing", "bank": ["printing", "marketing", "content", "campaign"], "explanation": "Printing puts words on paper."},
    {"type": "fill", "before": "Our school's new website is still empty, so the ", "after": " for it must be written.", "answer": "content", "bank": ["content", "security", "setting", "access"], "explanation": "Content is the words, pictures and videos that people find on a website.", "target": "content"},
    {"type": "fill", "before": "We are watching a ", "after": " concert from London on TV.", "answer": "live", "bank": ["live", "latest", "commercial", "technical"], "explanation": "A live concert is shown as it happens.", "targetType": "adjective"},
    {"type": "fill", "before": "The shop sells the ", "after": " phones with the best cameras.", "answer": "latest", "bank": ["latest", "live", "remote", "technical"], "explanation": "The latest products are the newest."}
  ],
  "B1|vocabulary|12|tf|easy": [
    {"type": "tf", "prompt": "To key in a number is to type it into a computer or a machine.", "answer": true, "target": "key", "explanation": "We say \"key in\" when we put information in with keys."},
    {"type": "tf", "prompt": "A click is a long walk in the park.", "answer": false, "target": "click", "explanation": "A click is one press on a mouse.", "targetType": "verb"},
    {"type": "tf", "prompt": "You can type a letter on a computer.", "answer": true, "target": "type", "explanation": "Typing is writing with keys."},
    {"type": "tf", "prompt": "A battery gives power to a phone.", "answer": true, "target": "battery", "explanation": "Batteries store power."},
    {"type": "tf", "prompt": "A cable is a kind of soft cake.", "answer": false, "target": "cable", "explanation": "A cable carries power or information."},
    {"type": "tf", "prompt": "Wi-Fi is a way to get online without a cable.", "answer": true, "target": "Wi-Fi", "explanation": "Wi-Fi needs no cable."},
    {"type": "tf", "prompt": "A robot is a person who writes books.", "answer": false, "target": "robot", "explanation": "A robot is a machine."},
    {"type": "tf", "prompt": "A channel is a kind of vegetable.", "answer": false, "target": "channel", "explanation": "A channel is a TV station."}
  ],
  "B1|vocabulary|12|tf|medium": [
    {"type": "tf", "prompt": "To program a computer is to give it instructions.", "answer": true, "target": "program", "explanation": "Programs tell computers what to do."},
    {"type": "tf", "prompt": "Software is the part of a computer that you can touch, such as the screen.", "answer": false, "target": "software", "explanation": "Software means programs."},
    {"type": "tf", "prompt": "Updating an app makes it newer.", "answer": true, "target": "update", "explanation": "Updates bring new changes.", "targetType": "verb"},
    {"type": "tf", "prompt": "A version is a kind of video game player.", "answer": false, "target": "version", "explanation": "A version is a form of something."},
    {"type": "tf", "prompt": "An application can be a program on your phone.", "answer": true, "target": "application", "explanation": "Apps are applications."},
    {"type": "tf", "prompt": "To scan a page is to tear it into pieces.", "answer": false, "target": "scan", "explanation": "Scanning makes a computer picture."},
    {"type": "tf", "prompt": "A secret code helps with the security of an account.", "answer": true, "target": "security", "explanation": "A secret code keeps it safe."},
    {"type": "tf", "prompt": "A setting is something that you cannot change.", "answer": false, "target": "setting", "explanation": "You can change settings."}
  ],
  "B1|vocabulary|12|tf|hard": [
    {"type": "tf", "prompt": "An episode is one part of a series.", "answer": true, "target": "episode", "explanation": "A series has many episodes."},
    {"type": "tf", "prompt": "A studio is a room where TV programs can be made.", "answer": true, "target": "studio", "explanation": "Studios are for making shows."},
    {"type": "tf", "prompt": "A documentary is a story about space heroes that is not true.", "answer": false, "target": "documentary", "explanation": "A documentary is about real facts."},
    {"type": "tf", "prompt": "A viewer is a person who sells tickets.", "answer": false, "target": "viewer", "explanation": "A viewer watches."},
    {"type": "tf", "prompt": "A headline is the title of a news story.", "answer": true, "target": "headline", "explanation": "A headline is at the top."},
    {"type": "tf", "prompt": "An editor is someone who checks writing for a newspaper.", "answer": true, "target": "editor", "explanation": "Editors check texts."},
    {"type": "tf", "prompt": "A podcast is a kind of newspaper that you hold in your hand.", "answer": false, "target": "podcast", "explanation": "A podcast is something you listen to."},
    {"type": "tf", "prompt": "When you announce something, you keep it a secret.", "answer": false, "target": "announce", "explanation": "To announce is to tell people."}
  ],
  "B1|vocabulary|12|tf|veryhard": [
    {"type": "tf", "prompt": "A new release is something that has just come out.", "answer": true, "target": "release", "explanation": "A release is something new made available.", "targetType": "verb"},
    {"type": "tf", "prompt": "A repeat is a show that has never been on TV before.", "answer": false, "target": "repeat", "explanation": "A repeat is shown again."},
    {"type": "tf", "prompt": "A campaign can try to change people's habits.", "answer": true, "target": "campaign", "explanation": "Campaigns have goals.", "targetType": "noun"},
    {"type": "tf", "prompt": "A commercial company is one that wants to earn money.", "answer": true, "target": "commercial", "explanation": "Commercial means about business.", "targetType": "adjective"},
    {"type": "tf", "prompt": "Content means the pictures, words and videos on a site.", "answer": true, "target": "content", "explanation": "Content is what is on a site."},
    {"type": "tf", "prompt": "Communication is a kind of food from the sea.", "answer": false, "target": "communication", "explanation": "Communication is sharing information."},
    {"type": "tf", "prompt": "If a new phone features a good camera, the camera is not there.", "answer": false, "target": "feature", "explanation": "To feature something is to have it as an important part."},
    {"type": "tf", "prompt": "People who work in IT usually make the ads for a company.", "answer": false, "explanation": "IT means looking after computers and the information on them.", "target": "IT"}
  ],
  "B1|vocabulary|12|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "account", "right": "you open it with your name and a secret code"}, {"left": "contact", "right": "a name and number saved in your phone", "type": "noun"}, {"left": "ring", "right": "the sound that a phone or a bell makes"}, {"left": "touch", "right": "you stay in it when you write to old friends"}], "explanation": "I heard a ring, so I opened my account. An old contact wanted to get in touch."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "ad", "right": "a short message that tries to sell something"}, {"left": "keyboard", "right": "you type on it"}, {"left": "key", "right": "to type a number into a machine (we add \"in\")"}, {"left": "click", "right": "to press the mouse button once", "type": "verb"}], "explanation": "Do not click on the ad; use the keyboard to key in your secret code."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "type", "right": "to write on a keyboard"}, {"left": "battery", "right": "it gives your phone its power"}, {"left": "cable", "right": "a thick line that connects the TV to the wall"}, {"left": "Wi-Fi", "right": "internet that comes through the air"}], "explanation": "I cannot type: my laptop battery is dead, I lost the cable, and the Wi-Fi is off."}
  ],
  "B1|vocabulary|12|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "automatic", "right": "doing the job without your help"}, {"left": "function", "right": "one job that your phone can do"}, {"left": "technical", "right": "connected with machines and how they work"}, {"left": "advanced", "right": "very modern, with the newest ideas"}], "explanation": "This advanced phone has an automatic function, but fixing it is a technical job."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "access", "right": "permission to use a room or a system", "type": "noun"}, {"left": "file", "right": "a document saved on your computer"}, {"left": "program", "right": "to write instructions for a computer"}, {"left": "software", "right": "all the apps and systems inside your computer"}], "explanation": "She can program new software, but even she needs access to the file first."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "update", "right": "to make something newer", "type": "verb"}, {"left": "version", "right": "a new form of an app, such as 2.0"}, {"left": "application", "right": "an app that you download"}, {"left": "scan", "right": "to make a digital copy of a page"}], "explanation": "Update the application first; the new version can scan your tickets."}
  ],
  "B1|vocabulary|12|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "announcement", "right": "a message at the airport about your flight"}, {"left": "comment", "right": "to write your opinion under a post"}, {"left": "signal", "right": "your phone shows bars for it", "type": "noun"}, {"left": "connection", "right": "a link to the internet"}], "explanation": "After the announcement about the weak signal, many people went online to comment on their poor connection."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "remote", "right": "done from a distance"}, {"left": "episode", "right": "one program of a series"}, {"left": "studio", "right": "a room where people make TV shows"}, {"left": "documentary", "right": "a program that shows how real animals live, for example"}], "explanation": "This episode of the documentary uses a remote camera, so the team can watch from the studio."}
  ],
  "B1|vocabulary|12|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "promote", "right": "to help a product become popular"}, {"left": "printing", "right": "making paper copies of a text"}, {"left": "IT", "right": "the department that fixes computers"}, {"left": "live", "right": "happening right now on TV", "type": "adjective"}], "explanation": "Our team will promote the live show. Printing the posters starts today, and IT will check the computers."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "latest", "right": "the newest of all"}, {"left": "release", "right": "to put out a new game", "type": "verb"}, {"left": "repeat", "right": "a TV program that you can see again"}, {"left": "campaign", "right": "ads and events with one goal", "type": "noun"}], "explanation": "The latest campaign tells people when the company will release its new game. You can see a repeat of the ad tonight."}
  ]
});
