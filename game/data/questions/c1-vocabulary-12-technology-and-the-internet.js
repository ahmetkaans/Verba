/* Questions: C1 Vocabulary, theme 12 Technology and the Internet (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|12|mc|easy": [
    {"type": "mc", "prompt": "Thanks to ___ devices, you can answer messages while you are walking to the bus stop.", "options": ["mobile", "hybrid", "interactive", "accessible"], "explanation": "A mobile device can be used on the move."},
    {"type": "mc", "prompt": "My laptop broke, but my files were safe, because I had a ___ on another drive.", "options": ["backup", "browser", "plug", "domain"], "explanation": "A backup is a second copy kept for safety."},
    {"type": "mc", "prompt": "Old photos and videos take up so much ___ that my phone keeps warning me.", "options": ["storage", "notification", "transmission", "loop"], "explanation": "Storage is the space for keeping data."},
    {"type": "mc", "prompt": "Before you switch on the printer, you must ___ it in.", "options": ["plug", "retrieve", "deploy", "verify"], "explanation": "To plug a machine in is to connect it to electricity.", "targetType": "verb"},
    {"type": "mc", "prompt": "Criminals tried to ___ into the bank's system, but the alarm stopped them.", "options": ["hack", "compile", "verify", "deploy"], "explanation": "To hack is to get in without permission.", "targetType": "verb"},
    {"type": "mc", "prompt": "A storm cut the ___ of the game, and the screen went black for a minute.", "options": ["transmission", "storage", "capability", "specification"], "explanation": "A transmission is the sending of a signal."},
    {"type": "mc", "prompt": "The program kept going round in a ___ and showed the same message again and again.", "options": ["loop", "browser", "desktop", "processor"], "explanation": "A loop repeats the same steps."},
    {"type": "mc", "prompt": "Our new office ___ has two screens, a camera and a much better chair.", "options": ["setup", "broadband", "newsletter", "domain"], "explanation": "A setup is the way equipment is arranged."}
  ],
  "C1|vocabulary|12|mc|medium": [
    {"type": "mc", "prompt": "Experts managed to ___ the lost messages from the damaged phone.", "options": ["retrieve", "compile", "embed", "plug"], "explanation": "To retrieve is to get something back."},
    {"type": "mc", "prompt": "Last week, one short video of a dancing dog went ___: ten million people watched it.", "options": ["viral", "functional", "mobile", "hybrid"], "explanation": "Something viral spreads very fast online."},
    {"type": "mc", "prompt": "Their work model is ___: two days at home and three in the office.", "options": ["hybrid", "viral", "functional", "generic"], "explanation": "A hybrid model mixes two kinds of working.", "targetType": "adjective"},
    {"type": "mc", "prompt": "Our old web address was gone, so for the company site we had to register another ___.", "options": ["domain", "algorithm", "module", "drone"], "explanation": "A domain is the name in a web address."},
    {"type": "mc", "prompt": "What you see first is chosen by the site's ___, based on what you clicked before.", "options": ["algorithm", "drone", "module", "interface"], "explanation": "An algorithm follows steps to make choices."},
    {"type": "mc", "prompt": "Next month, the company plans to ___ the new system in all its stores.", "options": ["deploy", "retrieve", "compile", "embed"], "explanation": "To deploy is to put into use."},
    {"type": "mc", "prompt": "Our course has six parts, and each ___ ends with a short test.", "options": ["module", "algorithm", "conversion", "transmission"], "explanation": "A module is one unit of a course."},
    {"type": "mc", "prompt": "My camera looks very old, but it is still fully ___ and takes sharp pictures.", "options": ["functional", "viral", "generic", "exclusive"], "explanation": "Functional means it works properly."}
  ],
  "C1|vocabulary|12|mc|hard": [
    {"type": "mc", "prompt": "This new phone has the ___ to translate a conversation while you are still speaking.", "options": ["capability", "documentation", "notification", "streaming"], "explanation": "A capability is a power to do something."},
    {"type": "mc", "prompt": "These days, music ___ has almost replaced the old habit of buying records.", "options": ["streaming", "hardware", "integration", "capability"], "explanation": "Streaming plays music directly from the internet."},
    {"type": "mc", "prompt": "After months of testing, the ___ of the new software to all hospitals began on Monday.", "options": ["deployment", "notification", "documentation", "query"], "explanation": "Deployment is putting a system into use."},
    {"type": "mc", "prompt": "Without proper ___, the next programmer will not understand how the code works.", "options": ["documentation", "deployment", "activation", "integration"], "explanation": "Documentation explains a system in writing."},
    {"type": "mc", "prompt": "In this car, the map is ___, so you never need to attach your phone to the window.", "options": ["integrated", "robust", "viral", "mobile"], "explanation": "Integrated means built in as part of the whole."},
    {"type": "mc", "prompt": "Our system must be ___ enough to keep working even when thousands of people join at once.", "options": ["robust", "integrated", "mobile", "interactive"], "explanation": "Robust systems are strong and reliable."},
    {"type": "mc", "prompt": "Thanks to the ___ of the two databases, staff now type each address only once.", "options": ["integration", "streaming", "activation", "documentation"], "explanation": "Integration joins separate parts into one."},
    {"type": "mc", "prompt": "I turned off every ___, because my phone rang each time someone liked a photo.", "options": ["notification", "capability", "query", "deployment"], "explanation": "A notification is a short alert."}
  ],
  "C1|vocabulary|12|mc|veryhard": [
    {"type": "mc", "prompt": "Computers on the network follow the same ___, so that each one can understand the others.", "options": ["protocol", "newsletter", "desktop", "cryptocurrency"], "explanation": "A protocol is a set of rules for communication."},
    {"type": "mc", "prompt": "If there is one wrong setting in the ___, the whole office loses the internet.", "options": ["configuration", "broadband", "desktop", "connectivity"], "explanation": "Configuration means how the settings are arranged."},
    {"type": "mc", "prompt": "Every Friday our club sends a ___ with news about coming events to all members.", "options": ["newsletter", "protocol", "configuration", "specification"], "explanation": "A newsletter is regular news for members."},
    {"type": "mc", "prompt": "In the science museum, ___ screens let children build a bridge and test it.", "options": ["interactive", "integrated", "robust", "functional"], "explanation": "Interactive screens react to the user."},
    {"type": "mc", "prompt": "Volunteers helped to ___ a list of every building damaged by the flood.", "options": ["compile", "embed", "retrieve", "hack"], "explanation": "To compile is to collect into one list."},
    {"type": "mc", "prompt": "I prefer a ___ to a laptop for video work, because its screen is large and it never leaves my desk.", "options": ["desktop", "protocol", "connectivity", "specification"], "explanation": "A desktop computer stays on a desk."},
    {"type": "mc", "prompt": "Since we got ___, films start at once instead of stopping every few seconds.", "options": ["broadband", "newsletter", "desktop", "configuration"], "explanation": "Broadband is a fast internet connection."},
    {"type": "mc", "prompt": "Those new towers have improved ___ in the mountain villages, where phones used to show no signal.", "options": ["connectivity", "cryptocurrency", "protocol", "configuration"], "explanation": "Connectivity is the ability to connect."}
  ],
  "C1|vocabulary|12|fill|easy": [
    {"type": "fill", "before": "My problem is not the program but the ", "after": ": one of the chips inside the computer has burned.", "answer": "hardware", "bank": ["hardware", "broadband", "storage"], "explanation": "Hardware means the physical parts."},
    {"type": "fill", "before": "The farmer sent a small ", "after": " over the fields to take pictures of the crops.", "answer": "drone", "bank": ["drone", "browser", "archive"], "explanation": "A drone is flown without a pilot inside."},
    {"type": "fill", "before": "The new version is free, so install the ", "after": " as soon as you can.", "answer": "upgrade", "bank": ["upgrade", "domain", "archive"], "explanation": "An upgrade gives you a better version.", "targetType": "noun"},
    {"type": "fill", "before": "Sometimes a page does not open, so try another ", "after": ".", "answer": "browser", "bank": ["browser", "drone", "backup"], "explanation": "A browser shows web pages."},
    {"type": "fill", "before": "Workers in our company use ", "after": " phones, so they can be reached on the road.", "answer": "mobile", "bank": ["mobile", "hybrid", "interactive"], "explanation": "Mobile phones move with their owners."},
    {"type": "fill", "before": "Keep ", "after": " copies of your photos, in case someone takes your computer.", "answer": "backup", "bank": ["backup", "loop", "domain"], "explanation": "A backup keeps a copy safe."},
    {"type": "fill", "before": "Our university offers free online ", "after": " for students' files.", "answer": "storage", "bank": ["storage", "conversion", "transmission"], "explanation": "Storage is a place to keep files."},
    {"type": "fill", "before": "Please ", "after": " the hole in the pipe before more water comes out.", "answer": "plug", "bank": ["plug", "hack", "deploy"], "explanation": "To plug a hole is to fill it.", "targetType": "verb"}
  ],
  "C1|vocabulary|12|fill|medium": [
    {"type": "fill", "before": "Every letter from that period has been scanned and added to the museum's digital ", "after": ".", "answer": "archive", "bank": ["archive", "processor", "query"], "explanation": "An archive keeps old records."},
    {"type": "fill", "before": "The ", "after": " of the files from one format to another took the whole afternoon.", "answer": "conversion", "bank": ["conversion", "archive", "module"], "explanation": "Conversion changes the form of something."},
    {"type": "fill", "before": "This app is powerful, but its ", "after": " is so confusing that new users cannot find the menu.", "answer": "interface", "bank": ["interface", "conversion", "specification"], "explanation": "The interface is what the user sees and touches."},
    {"type": "fill", "before": "The police could still ", "after": " the deleted photos from the memory card.", "answer": "retrieve", "bank": ["retrieve", "embed", "plug"], "explanation": "Deleted files can sometimes be got back."},
    {"type": "fill", "before": "Nobody expected the joke to go ", "after": ", but by morning it was all over the internet.", "answer": "viral", "bank": ["viral", "functional", "hybrid"], "explanation": "Viral content spreads quickly."},
    {"type": "fill", "before": "This ", "after": " car runs on electricity in town and on gas on long journeys.", "answer": "hybrid", "bank": ["hybrid", "viral", "generic"], "explanation": "A hybrid car uses two sources of power.", "targetType": "adjective"},
    {"type": "fill", "before": "If you want your own website, first register your ", "after": " name.", "answer": "domain", "bank": ["domain", "interface", "drone"], "explanation": "A domain name is the address people type."},
    {"type": "fill", "before": "Search engines use a secret ", "after": " to decide which results come first.", "answer": "algorithm", "bank": ["algorithm", "archive", "interface"], "explanation": "An algorithm is a set of computer steps."}
  ],
  "C1|vocabulary|12|fill|hard": [
    {"type": "fill", "before": "With a faster ", "after": ", your computer opens large files in seconds.", "answer": "processor", "bank": ["processor", "activation", "query", "integration"], "explanation": "The processor does the main work of a computer."},
    {"type": "fill", "before": "After payment, you will receive a code for the ", "after": " of your account.", "answer": "activation", "bank": ["activation", "documentation", "query", "streaming"], "explanation": "Activation makes an account start working."},
    {"type": "fill", "before": "We got an error because the ", "after": " had a spelling mistake.", "answer": "query", "bank": ["query", "processor", "capability", "activation"], "explanation": "A query asks a database for information."},
    {"type": "fill", "before": "The new software even has the ", "after": " to recognize faces in old photographs.", "answer": "capability", "bank": ["capability", "documentation", "notification", "streaming"], "explanation": "Capability means the ability to do something."},
    {"type": "fill", "before": "With video ", "after": ", you do not need to wait for the whole film to download.", "answer": "streaming", "bank": ["streaming", "hardware", "processor", "capability"], "explanation": "Streaming shows the video while it arrives."},
    {"type": "fill", "before": "Full ", "after": " of the new phone system will take three weeks, so expect some problems.", "answer": "deployment", "bank": ["deployment", "notification", "documentation", "transmission"], "explanation": "Deployment is the process of starting to use it."},
    {"type": "fill", "before": "Please read the ", "after": " before you call the help desk.", "answer": "documentation", "bank": ["documentation", "deployment", "activation", "integration"], "explanation": "Documentation gives written instructions."},
    {"type": "fill", "before": "Our shop offers ", "after": " services: you can order, pay and follow your package in one place.", "answer": "integrated", "bank": ["integrated", "robust", "viral", "mobile"], "explanation": "Integrated services work together."}
  ],
  "C1|vocabulary|12|fill|veryhard": [
    {"type": "fill", "before": "Some shops now accept ", "after": ", although its value can change very fast.", "answer": "cryptocurrency", "bank": ["cryptocurrency", "configuration", "protocol", "newsletter"], "explanation": "A cryptocurrency is digital money."},
    {"type": "fill", "before": "You can ", "after": " the video in your blog so that readers can watch it there.", "answer": "embed", "bank": ["embed", "compile", "retrieve", "hack"], "explanation": "To embed is to put it inside the page."},
    {"type": "fill", "before": "Our engineers checked that the parts met every ", "after": " in the contract.", "answer": "specification", "bank": ["specification", "cryptocurrency", "connectivity", "configuration"], "explanation": "A specification says exactly what is required."},
    {"type": "fill", "before": "Those two machines could not connect, because each used its own ", "after": ".", "answer": "protocol", "bank": ["protocol", "desktop", "cryptocurrency", "configuration"], "explanation": "A protocol is the shared set of rules."},
    {"type": "fill", "before": "After the update, the printer lost its ", "after": ", and we had to set it up again.", "answer": "configuration", "bank": ["configuration", "newsletter", "cryptocurrency", "specification"], "explanation": "Configuration means its settings."},
    {"type": "fill", "before": "Subscribers receive a monthly ", "after": " by email.", "answer": "newsletter", "bank": ["newsletter", "connectivity", "specification", "broadband"], "explanation": "A newsletter is sent regularly."},
    {"type": "fill", "before": "Our lesson is fully ", "after": ": students tap, drag and get an answer at once.", "answer": "interactive", "bank": ["interactive", "integrated", "robust", "viral"], "explanation": "Interactive means it responds to the user."},
    {"type": "fill", "before": "It took weeks to ", "after": " all the data from twenty different offices into one report.", "answer": "compile", "bank": ["compile", "embed", "plug", "hack"], "explanation": "To compile is to put information together."}
  ],
  "C1|vocabulary|12|tf|easy": [
    {"type": "tf", "prompt": "When you hack a computer, you have the owner's permission to use it.", "answer": false, "target": "hack", "explanation": "Hacking is getting in without permission.", "targetType": "verb"},
    {"type": "tf", "prompt": "During a live transmission, people can watch an event as it happens.", "answer": true, "target": "transmission", "explanation": "The signal is sent while the event is taking place."},
    {"type": "tf", "prompt": "In a loop, the program runs a step only once and then stops.", "answer": false, "target": "loop", "explanation": "A loop repeats steps."},
    {"type": "tf", "prompt": "For a video call, your setup may include a camera and a light.", "answer": true, "target": "setup", "explanation": "Setup means how equipment is arranged."},
    {"type": "tf", "prompt": "Computer hardware is a list of rules that you read on the screen.", "answer": false, "target": "hardware", "explanation": "Hardware is the physical equipment."},
    {"type": "tf", "prompt": "While a drone is flying, its pilot sits inside it.", "answer": false, "target": "drone", "explanation": "A drone is controlled from a distance."},
    {"type": "tf", "prompt": "Upgrades often add new features to a program.", "answer": true, "target": "upgrade", "explanation": "An upgrade makes something better or newer.", "targetType": "noun"},
    {"type": "tf", "prompt": "You can use a browser to read a news website.", "answer": true, "target": "browser", "explanation": "Browsers open web pages."}
  ],
  "C1|vocabulary|12|tf|medium": [
    {"type": "tf", "prompt": "To deploy software means to remove it from every computer.", "answer": false, "target": "deploy", "explanation": "To deploy is to put it into use."},
    {"type": "tf", "prompt": "Each module is one part of a bigger whole.", "answer": true, "target": "module", "explanation": "Large systems are built from modules."},
    {"type": "tf", "prompt": "If a machine is functional, it is broken.", "answer": false, "target": "functional", "explanation": "Functional means working."},
    {"type": "tf", "prompt": "In an archive, old documents are kept for the future.", "answer": true, "target": "archive", "explanation": "Researchers use archives to study the past."},
    {"type": "tf", "prompt": "In a conversion, something changes from one form to another.", "answer": true, "target": "conversion", "explanation": "To convert is to change the form."},
    {"type": "tf", "prompt": "The interface of a phone is the metal hidden inside it.", "answer": false, "target": "interface", "explanation": "The interface is the part you use to control it."},
    {"type": "tf", "prompt": "When you retrieve a file, you lose it forever.", "answer": false, "target": "retrieve", "explanation": "To retrieve is to get it back."},
    {"type": "tf", "prompt": "When a post becomes viral, a huge number of people see it quickly.", "answer": true, "target": "viral", "explanation": "It spreads from person to person."}
  ],
  "C1|vocabulary|12|tf|hard": [
    {"type": "tf", "prompt": "A robust network is one that sends data at the highest speed.", "answer": false, "target": "robust", "explanation": "Robust means strong and not likely to fail."},
    {"type": "tf", "prompt": "After the integration of two systems, they work together.", "answer": true, "target": "integration", "explanation": "Integration joins parts into a whole."},
    {"type": "tf", "prompt": "Your phone may show a notification when a message arrives.", "answer": true, "target": "notification", "explanation": "It is a short alert on your device."},
    {"type": "tf", "prompt": "The processor is the part of a computer that keeps your files for years.", "answer": false, "target": "processor", "explanation": "The processor is the chip that does the calculations."},
    {"type": "tf", "prompt": "Activation is the step of downloading a newer version of a program.", "answer": false, "target": "activation", "explanation": "Activation makes something start working."},
    {"type": "tf", "prompt": "When you send a query to a database, you ask for information.", "answer": true, "target": "query", "explanation": "A query asks for certain data."},
    {"type": "tf", "prompt": "If a phone has camera capability, you can take pictures with it.", "answer": true, "target": "capability", "explanation": "It is able to take photos."},
    {"type": "tf", "prompt": "Streaming a film means saving a full copy of it on your own device first.", "answer": false, "target": "streaming", "explanation": "Streaming plays it from the internet."}
  ],
  "C1|vocabulary|12|tf|veryhard": [
    {"type": "tf", "prompt": "A desktop computer is a light computer that you carry around to work on the train.", "answer": false, "target": "desktop", "explanation": "A desktop stays on a desk."},
    {"type": "tf", "prompt": "Broadband is the name of a program for reading web pages.", "answer": false, "target": "broadband", "explanation": "Broadband is fast."},
    {"type": "tf", "prompt": "Good connectivity means that devices can easily join a network.", "answer": true, "target": "connectivity", "explanation": "It is about being able to connect."},
    {"type": "tf", "prompt": "Cryptocurrency is any money that you pay with a bank card.", "answer": false, "target": "cryptocurrency", "explanation": "It exists only in digital form."},
    {"type": "tf", "prompt": "If you embed a map in a page, the map appears inside that page.", "answer": true, "target": "embed", "explanation": "The map becomes part of the page."},
    {"type": "tf", "prompt": "In a specification, you read in detail what a product must be like.", "answer": true, "target": "specification", "explanation": "It lists exact requirements."},
    {"type": "tf", "prompt": "Every network protocol is a set of agreed rules.", "answer": true, "target": "protocol", "explanation": "Devices follow it to communicate."},
    {"type": "tf", "prompt": "The configuration of a system is the written guide that comes in the box.", "answer": false, "target": "configuration", "explanation": "Configuration is how it is arranged."}
  ],
  "C1|vocabulary|12|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "mobile", "right": "like a phone you carry in your pocket"}, {"left": "backup", "right": "the second copy that saves you when a file is gone"}, {"left": "storage", "right": "why a memory card fills up with photos"}, {"left": "plug", "right": "to put the wire of a lamp into the wall", "type": "verb"}], "explanation": "My mobile phone had no storage left, so I decided to plug it into the computer and save a backup."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "hack", "right": "to break into someone else's account", "type": "verb"}, {"left": "transmission", "right": "a radio signal on its way from a tower"}, {"left": "loop", "right": "a part of a program that runs round and round"}, {"left": "setup", "right": "the screen, keys and cables placed just right"}], "explanation": "Someone tried to hack the studio. The transmission stayed in a loop until a worker checked the whole setup."}
  ],
  "C1|vocabulary|12|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "hybrid", "right": "using both gas and electricity, like some cars", "type": "adjective"}, {"left": "domain", "right": "what a company registers to get its own web address"}, {"left": "algorithm", "right": "the steps a program follows to sort names"}, {"left": "deploy", "right": "to start using new software across a company"}], "explanation": "Our library will deploy a new algorithm on its website. It now has a shorter domain and a hybrid service: order online, collect at the desk."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "module", "right": "one unit of a course that you can finish alone"}, {"left": "functional", "right": "still doing its job, even if it looks old"}, {"left": "archive", "right": "where old newspapers are saved for later"}, {"left": "conversion", "right": "turning a paper book into a digital file"}], "explanation": "In one module of the course, we study the conversion of paper records. The old archive is now fully functional online."}
  ],
  "C1|vocabulary|12|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "deployment", "right": "the day the new system goes into use"}, {"left": "documentation", "right": "the guide that tells experts how the code works"}, {"left": "integrated", "right": "with the camera and map built into one app"}, {"left": "robust", "right": "able to survive heavy use without breaking"}], "explanation": "Before the deployment, the team wrote clear documentation for an integrated and robust system."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "integration", "right": "linking the store system with the bank system"}, {"left": "notification", "right": "the little sound that says you have mail"}, {"left": "processor", "right": "the chip that is often called the brain of a computer"}, {"left": "activation", "right": "typing a code so that a new card starts to work"}], "explanation": "You get a notification after activation. The new processor also makes the integration of the two apps much faster."}
  ],
  "C1|vocabulary|12|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "newsletter", "right": "weekly news that arrives for people who sign up"}, {"left": "interactive", "right": "a game that answers when you touch it"}, {"left": "compile", "right": "to gather the results into one table"}, {"left": "desktop", "right": "not a laptop, since it is too big to carry"}], "explanation": "On my desktop, I compile the club news and add an interactive game before I send the newsletter."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "broadband", "right": "what lets films play without stopping at home"}, {"left": "connectivity", "right": "why a village with no signal feels cut off"}, {"left": "cryptocurrency", "right": "digital coins that no bank prints"}, {"left": "embed", "right": "to place a video inside a web page"}], "explanation": "Better broadband improves connectivity. Some sites now embed a box where you can pay with cryptocurrency."}
  ]
});
