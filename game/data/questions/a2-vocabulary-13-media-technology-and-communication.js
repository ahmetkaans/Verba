/* Questions: A2 Vocabulary, theme 13 Media, Technology and Communication (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "A2|vocabulary|9|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "A2|vocabulary|13|mc|easy": [
    {"type": "mc", "prompt": "Tomorrow our teacher will give a ___ about space to the class.", "options": ["talk", "laptop", "cartoon", "web"], "targetType": "noun", "explanation": "When you give a talk, you speak to a group about a subject."},
    {"type": "mc", "prompt": "Is there any ___ for me today? I am waiting for a letter.", "options": ["mail", "screen", "media", "web"], "targetType": "noun", "explanation": "Letters that come to you are mail."},
    {"type": "mc", "prompt": "Don't touch the ___ of my phone with your dirty fingers.", "options": ["screen", "series", "cartoon", "technology"], "explanation": "You see pictures and words on the screen of a phone."},
    {"type": "mc", "prompt": "To turn on the TV, push the red ___.", "options": ["button", "web", "data", "stamp"], "explanation": "You push a button to start a machine."},
    {"type": "mc", "prompt": "I have a new ___ on my phone that teaches me English.", "options": ["app", "printer", "mail", "code"], "explanation": "An app is a small program on a phone."},
    {"type": "mc", "prompt": "You can ___ the web to find a good hotel.", "options": ["search", "text", "chat", "print"], "targetType": "verb", "explanation": "To search the web is to look for something there."},
    {"type": "mc", "prompt": "My little brother laughs when he watches a ___ about a funny cat.", "options": ["cartoon", "printer", "button", "screen"], "explanation": "A cartoon is a movie made with drawings."},
    {"type": "mc", "prompt": "Please ___ two copies of this letter. I need them on paper.", "options": ["print", "search", "chat", "ring"], "targetType": "verb", "explanation": "To print is to put words on paper with a machine."}
  ],
  "A2|vocabulary|13|mc|medium": [
    {"type": "mc", "prompt": "Every evening, TV programs ___ what happens in the world.", "options": ["report", "push", "reply", "connect"], "targetType": "verb", "explanation": "To report is to tell people about news."},
    {"type": "mc", "prompt": "Did your phone just ___? I think I heard it in your bag.", "options": ["ring", "push", "publish", "pull"], "targetType": "verb", "explanation": "A phone rings to tell you that someone is calling."},
    {"type": "mc", "prompt": "Can you ___ the concert with your phone? I want to watch it again.", "options": ["record", "push", "advertise", "ring"], "targetType": "verb", "explanation": "To record is to save sound and pictures for later."},
    {"type": "mc", "prompt": "You can ___ this game from the internet and play it on your phone.", "options": ["download", "communicate", "pull", "respond"], "targetType": "verb", "explanation": "To download is to get something from the internet and save it."},
    {"type": "mc", "prompt": "This ___ on the internet sells cheap shoes.", "options": ["site", "button", "chip", "cell"], "explanation": "A site is a group of pages on the internet."},
    {"type": "mc", "prompt": "I saw a funny ___ for pizza on TV.", "options": ["advertisement", "cell", "screen", "chip"], "explanation": "An advertisement tries to make people buy something."},
    {"type": "mc", "prompt": "The company wants to ___ its new shoes on TV.", "options": ["advertise", "chat", "respond", "connect"], "targetType": "verb", "explanation": "To advertise is to tell people about a product so they buy it."},
    {"type": "mc", "prompt": "She is a famous ___, and people take photos of her everywhere.", "options": ["celebrity", "app", "code", "site"], "explanation": "A celebrity is a famous person."}
  ],
  "A2|vocabulary|13|mc|hard": [
    {"type": "mc", "prompt": "For grades, our school uses a ___ with numbers from 1 to 5.", "options": ["system", "network", "media", "technology"], "explanation": "A system is a way of doing something, with its own rules."},
    {"type": "mc", "prompt": "Scientists collect ___ about the weather every day and study it.", "options": ["data", "advertising", "invention", "technology"], "explanation": "Data is facts and numbers that people study."},
    {"type": "mc", "prompt": "The ___ on the TV is very clear. I can see every face.", "options": ["image", "comment", "document", "user"], "targetType": "noun", "explanation": "An image is a picture, for example on a TV."},
    {"type": "mc", "prompt": "Newspapers, radio and television are all part of the ___.", "options": ["media", "code", "data", "invention"], "explanation": "The media are the ways that bring news to many people."},
    {"type": "mc", "prompt": "Your phone is a small electronic ___, and so is a camera.", "options": ["device", "stamp", "screen", "chip"], "explanation": "A device is a small machine that does a job."},
    {"type": "mc", "prompt": "Before I buy a book, I read a ___ of it online.", "options": ["review", "document", "mail", "response"], "targetType": "noun", "explanation": "A review says if a book is good or bad."},
    {"type": "mc", "prompt": "You can add a photo and your age to your ___ on this site.", "options": ["profile", "journalist", "listener", "response"], "explanation": "A profile is a page with facts about you."},
    {"type": "mc", "prompt": "Yesterday a ___ asked the mayor questions for a newspaper story.", "options": ["journalist", "celebrity", "listener", "user"], "explanation": "A journalist writes news stories."}
  ],
  "A2|vocabulary|13|mc|veryhard": [
    {"type": "mc", "prompt": "I left my ___ phone at home, so I can't call anyone.", "options": ["cell", "app", "link", "printer"], "explanation": "A cell phone is a phone that you carry with you."},
    {"type": "mc", "prompt": "In this photo, you can see tall mountains in the ___.", "options": ["background", "comment", "response", "review"], "explanation": "Things behind the main people are in the background."},
    {"type": "mc", "prompt": "I sent two emails, but I got no ___ from the company.", "options": ["response", "journalist", "listener", "profile"], "explanation": "A response is an answer."},
    {"type": "mc", "prompt": "Please ___ to my question before Friday.", "options": ["respond", "advertise", "publish", "record"], "targetType": "verb", "explanation": "You respond to a question when you answer it."},
    {"type": "mc", "prompt": "We don't use paper. We send ___ tickets to your phone.", "options": ["electronic", "connected", "foreign", "formal"], "explanation": "Electronic tickets are on a phone or a computer, not on paper."},
    {"type": "mc", "prompt": "The telephone was a great ___. It changed how people talk.", "options": ["invention", "code", "network", "series"], "explanation": "An invention is a new thing that someone makes for the first time."},
    {"type": "mc", "prompt": "Did your uncle really ___ this machine by himself?", "options": ["invent", "chat", "download", "publish"], "targetType": "verb", "explanation": "To invent is to make something new for the first time."},
    {"type": "mc", "prompt": "I'm not on the radio. I'm only a ___ who hears it at home.", "options": ["listener", "speaker", "journalist", "celebrity"], "explanation": "A listener is a person who listens, for example to the radio."}
  ],
  "A2|vocabulary|13|fill|easy": [
    {"type": "fill", "before": "She gave a short", "after": "to the class about her trip to Japan.", "answer": "talk", "bank": ["talk", "web", "series"], "targetType": "noun", "explanation": "A talk is when one person speaks to a group."},
    {"type": "fill", "before": "Please", "after": "me when you get home, so I know you're OK.", "answer": "text", "bank": ["text", "publish", "print"], "targetType": "verb", "explanation": "To text is to send a written message by phone."},
    {"type": "fill", "before": "My phone fell, and now the", "after": "is broken.", "answer": "screen", "bank": ["screen", "talk", "mail"], "explanation": "The screen is the glass part where you see things."},
    {"type": "fill", "before": "I carry my", "after": "in my bag and do my homework on it.", "answer": "laptop", "bank": ["laptop", "cartoon", "mail"], "explanation": "A laptop is a small computer that you can carry."},
    {"type": "fill", "before": "You can find a lot of information on the", "after": ".", "answer": "web", "bank": ["web", "printer", "button"], "explanation": "The web is the pages on the internet."},
    {"type": "fill", "before": "My friends and I", "after": "online every evening about school.", "answer": "chat", "bank": ["chat", "download", "record"], "targetType": "verb", "explanation": "To chat is to talk or write to friends in a friendly way."},
    {"type": "fill", "before": "The", "after": "has no paper, so my homework is still only on the computer.", "answer": "printer", "bank": ["printer", "talk", "data"], "explanation": "A printer puts words on paper."},
    {"type": "fill", "before": "With a", "after": "in your pocket, you can call people and take photos.", "answer": "smartphone", "bank": ["smartphone", "cartoon", "talk"], "explanation": "A smartphone is a phone that can do many things."}
  ],
  "A2|vocabulary|13|fill|medium": [
    {"type": "fill", "before": "Journalists", "after": "the news from many different countries.", "answer": "report", "bank": ["report", "pull", "connect"], "targetType": "verb", "explanation": "To report the news is to tell people about it."},
    {"type": "fill", "before": "The TV", "after": "is standing in the rain and talking to the camera.", "answer": "reporter", "bank": ["reporter", "button", "site"], "explanation": "A reporter tells the news on TV."},
    {"type": "fill", "before": "Can you", "after": "my voice? I want to listen to it later.", "answer": "record", "bank": ["record", "search", "reply"], "targetType": "verb", "explanation": "To record is to save a sound."},
    {"type": "fill", "before": "First,", "after": "your printer to the computer.", "answer": "connect", "bank": ["connect", "reply", "ring"], "targetType": "verb", "explanation": "To connect two things is to join them."},
    {"type": "fill", "before": "This is a", "after": "camera, so you can see your photos at once.", "answer": "digital", "bank": ["digital", "crowded", "formal"], "explanation": "A digital camera has a small screen for the photos."},
    {"type": "fill", "before": "I sent Ken an email, but he didn't", "after": ".", "answer": "reply", "bank": ["reply", "record", "print"], "targetType": "verb", "explanation": "To reply is to answer."},
    {"type": "fill", "before": "Don't forget to put a", "after": "on your letter.", "answer": "stamp", "bank": ["stamp", "speaker", "link"], "explanation": "You need a stamp to mail a letter."},
    {"type": "fill", "before": "I can't hear the music from the left", "after": ". Is it broken?", "answer": "speaker", "bank": ["speaker", "link", "stamp"], "explanation": "A speaker is the thing that the sound comes out of."}
  ],
  "A2|vocabulary|13|fill|hard": [
    {"type": "fill", "before": "We have a new phone", "after": "at work, so every desk has a number.", "answer": "system", "bank": ["system", "advertising", "audio", "data"], "explanation": "A phone system is all the phones that work together."},
    {"type": "fill", "before": "Type the secret", "after": "to open the door.", "answer": "code", "bank": ["code", "speaker", "stamp", "system"], "explanation": "A code is numbers or letters that open something."},
    {"type": "fill", "before": "This TV is very old, and the", "after": "is not clear.", "answer": "image", "bank": ["image", "comment", "document", "review"], "targetType": "noun", "explanation": "The image is the picture that you see."},
    {"type": "fill", "before": "Modern", "after": "helps doctors find an illness early.", "answer": "technology", "bank": ["technology", "advertising", "audio", "media"], "explanation": "Technology is new machines and the science behind them."},
    {"type": "fill", "before": "I can't get on the internet because the", "after": "is down.", "answer": "network", "bank": ["network", "audio", "invention", "media"], "explanation": "A network joins computers and phones."},
    {"type": "fill", "before": "She wrote a nice", "after": "under my photo.", "answer": "comment", "bank": ["comment", "document", "profile", "talk"], "explanation": "A comment is a few words about something."},
    {"type": "fill", "before": "Each new", "after": "of this app has to choose a name and add a photo.", "answer": "user", "bank": ["user", "celebrity", "reporter", "speaker"], "explanation": "A user is a person who uses something."},
    {"type": "fill", "before": "Please save the", "after": "before you close your computer.", "answer": "document", "bank": ["document", "journalist", "listener", "user"], "explanation": "A document is a text that you save on a computer."}
  ],
  "A2|vocabulary|13|fill|veryhard": [
    {"type": "fill", "before": "Please turn off your", "after": "phone in the theater.", "answer": "cell", "bank": ["cell", "app", "chip", "link"], "explanation": "A cell phone is a phone that you carry."},
    {"type": "fill", "before": "Is your computer", "after": "to the printer?", "answer": "connected", "bank": ["connected", "digital", "electronic", "formal"], "explanation": "We say that one machine is connected to another."},
    {"type": "fill", "before": "I asked the class a question, but there was no", "after": ".", "answer": "response", "bank": ["response", "background", "user", "profile"], "explanation": "No response means that nobody answered."},
    {"type": "fill", "before": "This is an old", "after": "of my grandmother singing.", "answer": "recording", "bank": ["recording", "background", "response", "profile"], "explanation": "A recording saves a sound so you can hear it again."},
    {"type": "fill", "before": "People can", "after": "with each other by email or phone.", "answer": "communicate", "bank": ["communicate", "advertise", "download", "record"], "targetType": "verb", "explanation": "People communicate with each other when they share information."},
    {"type": "fill", "before": "Our company pays a lot for", "after": ", so people know its products.", "answer": "advertising", "bank": ["advertising", "audio", "invention", "series"], "explanation": "Advertising tells people about products."},
    {"type": "fill", "before": "The newspaper will", "after": "my story next week.", "answer": "publish", "bank": ["publish", "connect", "download", "ring"], "targetType": "verb", "explanation": "To publish a story is to print it for people to read."},
    {"type": "fill", "before": "The video has no", "after": ", so I can't hear anything.", "answer": "audio", "bank": ["audio", "advertising", "network", "technology"], "targetType": "noun", "explanation": "Audio is the sound of a video or a program."}
  ],
  "A2|vocabulary|13|tf|easy": [
    {"type": "tf", "prompt": "When you text a friend, you send a written message.", "answer": true, "target": "text", "targetType": "verb", "explanation": "People text with their phones."},
    {"type": "tf", "prompt": "Mail is food that people eat in the morning.", "answer": false, "target": "mail", "targetType": "noun", "explanation": "Mail is letters and other things that come to you."},
    {"type": "tf", "prompt": "You can push a button to turn on a machine.", "answer": true, "target": "button", "explanation": "Many machines start when you push a button."},
    {"type": "tf", "prompt": "A laptop is too big to carry, like a house.", "answer": false, "target": "laptop", "explanation": "A laptop is small, so people carry it in a bag."},
    {"type": "tf", "prompt": "You can read and watch videos on a tablet.", "answer": true, "target": "tablet", "explanation": "A tablet is a small, thin computer."},
    {"type": "tf", "prompt": "To chat with someone means to cook a big dinner.", "answer": false, "target": "chat", "targetType": "verb", "explanation": "When people chat, they talk or write to each other."},
    {"type": "tf", "prompt": "People use a printer to wash their clothes.", "answer": false, "target": "printer", "explanation": "A printer puts words and pictures on paper."},
    {"type": "tf", "prompt": "A smartphone can take photos and use apps.", "answer": true, "target": "smartphone", "explanation": "Smartphones can do many things."}
  ],
  "A2|vocabulary|13|tf|medium": [
    {"type": "tf", "prompt": "A reporter finds news and tells people about it.", "answer": true, "target": "reporter", "explanation": "Reporters often work for TV or newspapers."},
    {"type": "tf", "prompt": "When your phone rings, it is completely quiet.", "answer": false, "target": "ring", "targetType": "verb", "explanation": "A ring is a sound."},
    {"type": "tf", "prompt": "When you download a song, you can save it on your phone.", "answer": true, "target": "download", "targetType": "verb", "explanation": "The song goes from the internet to your phone."},
    {"type": "tf", "prompt": "To connect two things is to cut them into small pieces.", "answer": false, "target": "connect", "targetType": "verb", "explanation": "To connect is to join things."},
    {"type": "tf", "prompt": "A link on a web page can take you to another page.", "answer": true, "target": "link", "targetType": "noun", "explanation": "You choose the link, and a new page opens."},
    {"type": "tf", "prompt": "To reply to an email is to throw it away.", "answer": false, "target": "reply", "targetType": "verb", "explanation": "When you reply, you answer."},
    {"type": "tf", "prompt": "In winter, people wear a stamp on each foot.", "answer": false, "target": "stamp", "explanation": "A stamp is a small piece of paper for a letter."},
    {"type": "tf", "prompt": "Music can come out of a speaker.", "answer": true, "target": "speaker", "explanation": "Speakers make the sound of a phone, a TV or a computer."}
  ],
  "A2|vocabulary|13|tf|hard": [
    {"type": "tf", "prompt": "You can open some doors with a code of numbers or letters.", "answer": true, "target": "code", "explanation": "People type the code, and the door opens."},
    {"type": "tf", "prompt": "Data is information that people only keep in their heads.", "answer": false, "target": "data", "explanation": "Computers save a lot of data."},
    {"type": "tf", "prompt": "Newspapers and television are part of the media.", "answer": true, "target": "media", "explanation": "They bring news to many people."},
    {"type": "tf", "prompt": "Technology means only very old things made of wood.", "answer": false, "target": "technology", "explanation": "Technology is often about new machines."},
    {"type": "tf", "prompt": "Most TV series have several parts.", "answer": true, "target": "series", "explanation": "You can watch one part every week."},
    {"type": "tf", "prompt": "When you write a comment, you take a photo.", "answer": false, "target": "comment", "targetType": "noun", "explanation": "A comment is words that say what you think."},
    {"type": "tf", "prompt": "Many apps ask a new user for a name.", "answer": true, "target": "user", "explanation": "The app wants to know who is using it."},
    {"type": "tf", "prompt": "Someone who writes the news is called a document.", "answer": false, "target": "document", "explanation": "A journalist writes news. A document is a text."}
  ],
  "A2|vocabulary|13|tf|veryhard": [
    {"type": "tf", "prompt": "When your phone is connected to the internet, you can send emails.", "answer": true, "target": "connected", "explanation": "Emails travel on the internet."},
    {"type": "tf", "prompt": "In a photo, the background is the part nearest to the camera.", "answer": false, "target": "background", "explanation": "The background is behind the main people or things."},
    {"type": "tf", "prompt": "When you respond to a message, you answer it.", "answer": true, "target": "respond", "targetType": "verb", "explanation": "People respond by writing or calling."},
    {"type": "tf", "prompt": "People can hear a recording only one time.", "answer": false, "target": "recording", "explanation": "You can play a recording again and again."},
    {"type": "tf", "prompt": "There are very small chips inside computers.", "answer": true, "target": "chip", "explanation": "Chips make computers and phones work."},
    {"type": "tf", "prompt": "Advertising tries to stop people from buying a product.", "answer": false, "target": "advertising", "explanation": "Companies use it so that people buy more."},
    {"type": "tf", "prompt": "To publish a book is to hide it from all readers.", "answer": false, "target": "publish", "targetType": "verb", "explanation": "A published book is there for people to read."},
    {"type": "tf", "prompt": "The audio of a video is the part that you hear.", "answer": true, "target": "audio", "targetType": "noun", "explanation": "Audio means sound."}
  ],
  "A2|vocabulary|13|match|easy": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "talk", "right": "when one person speaks to a group about a subject", "type": "noun"},
      {"left": "screen", "right": "the part of a TV or a phone where you see pictures"},
      {"left": "tablet", "right": "a small, thin computer that you can hold"},
      {"left": "search", "right": "to look for something, for example on the internet", "type": "verb"}
    ], "explanation": "Before my talk, I search the internet on my tablet. Then I show some photos on a big screen." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "text", "right": "to send a written message with a phone", "type": "verb"},
      {"left": "button", "right": "a thing that you push to start a machine"},
      {"left": "app", "right": "a small program on a phone"},
      {"left": "cartoon", "right": "a funny movie made with drawings"}
    ], "explanation": "Tom can't stop watching a cartoon on a new app. His mom has to text him, and he pushes the wrong button." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "mail", "right": "letters that people send to you", "type": "noun"},
      {"left": "laptop", "right": "a small computer that you can open like a book"},
      {"left": "web", "right": "the part of the internet with pages of words and pictures"},
      {"left": "print", "right": "to put words on paper with a machine", "type": "verb"}
    ], "explanation": "I don't get much mail now. I read the news on the web with my laptop, and I only print important things." }
  ],
  "A2|vocabulary|13|match|medium": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "report", "right": "to tell people about news", "type": "verb"},
      {"left": "record", "right": "to save sound or pictures for later", "type": "verb"},
      {"left": "link", "right": "words that you choose to go to another web page", "type": "noun"},
      {"left": "advertisement", "right": "a short movie or picture that wants you to buy something"}
    ], "explanation": "A TV team came to record our festival and report on it. You can watch it with this link, after an advertisement." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "reporter", "right": "a person who tells the news on TV or in a newspaper"},
      {"left": "download", "right": "to get a song or a program from the internet and save it", "type": "verb"},
      {"left": "site", "right": "a place on the internet with its own pages"},
      {"left": "advertise", "right": "to tell people about a product so that they buy it", "type": "verb"}
    ], "explanation": "The reporter went to a company site to download some photos. The company wants to advertise a new phone there." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "ring", "right": "to make the sound of a phone", "type": "verb"},
      {"left": "connect", "right": "to join two things so that they work together", "type": "verb"},
      {"left": "digital", "right": "using computers, not paper or old machines"},
      {"left": "celebrity", "right": "a very famous person"}
    ], "explanation": "The celebrity's phone started to ring while she was trying to connect her new digital camera to it." }
  ],
  "A2|vocabulary|13|match|hard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "system", "right": "trains, tickets and stations work together in one"},
      {"left": "image", "right": "a picture, for example on a computer", "type": "noun"},
      {"left": "series", "right": "several TV programs about the same people"},
      {"left": "review", "right": "\"This movie is long but great,\" a person writes on a website", "type": "noun"}
    ], "explanation": "I read a review of a new TV series. It says that each image is beautiful, but the school system in the story is strange." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "code", "right": "secret numbers or letters"},
      {"left": "media", "right": "television, radio and newspapers together"},
      {"left": "device", "right": "a small machine, like a camera"},
      {"left": "profile", "right": "a page with your name, your photo and facts about you"}
    ], "explanation": "The media often tell people: keep the code of your device secret, and be careful with your profile online." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "data", "right": "facts and numbers that a computer saves"},
      {"left": "technology", "right": "new machines and the science that makes them"},
      {"left": "network", "right": "many computers that can share things"},
      {"left": "journalist", "right": "a person whose job is to write for a newspaper"}
    ], "explanation": "A journalist wrote about new technology. A company network lost the data of many people." }
  ],
  "A2|vocabulary|13|match|veryhard": [
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "cell", "right": "a phone that you carry in your pocket"},
      {"left": "response", "right": "an answer to a question or a letter"},
      {"left": "chip", "right": "a very small thing inside your phone or bank card"},
      {"left": "invention", "right": "the first telephone was a famous one"}
    ], "explanation": "The very small chip was a great invention. Without it, my cell could not send my response to you." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "connected", "right": "like a printer when it can get messages from your computer"},
      {"left": "respond", "right": "to send a message back after you get one", "type": "verb"},
      {"left": "electronic", "right": "like a book that you read on a screen"},
      {"left": "invent", "right": "what someone did when they made the first telephone", "type": "verb"}
    ], "explanation": "People invent many electronic things. When these are connected, they can send messages, and we can respond fast." },
    { "type": "match", "prompt": "Match each word with its meaning.", "pairs": [
      {"left": "background", "right": "the part behind the main people in a photo"},
      {"left": "recording", "right": "music or words that you saved and can hear again"},
      {"left": "communicate", "right": "to talk, write or use your hands so people understand you", "type": "verb"},
      {"left": "listener", "right": "a person who hears a radio program"}
    ], "explanation": "A radio listener sent a photo and a recording from his farm. We saw cows in the background. Pictures can communicate a lot." }
  ]
});
