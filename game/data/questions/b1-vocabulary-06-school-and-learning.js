/* Questions: B1 Vocabulary, theme 6 School and Learning (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|6|mc|easy": [
    {"type": "mc", "prompt": "When the ___ rang, we went into the classroom.", "options": ["bell", "principal", "chapter", "title"], "explanation": "Students hear the bell and know that class starts."},
    {"type": "mc", "prompt": "My sister is very ___. She learned to read when she was four.", "options": ["clever", "primary", "qualified", "secondary"], "explanation": "Learning to read so early shows a clever child."},
    {"type": "mc", "prompt": "I got a good ___ on my math test.", "options": ["grade", "row", "title", "assignment"], "explanation": "Your test work gets a grade."},
    {"type": "mc", "prompt": "We sat in the front ___ so we could see the board.", "options": ["row", "grade", "assignment", "principal"], "explanation": "Seats stand next to each other in a row."},
    {"type": "mc", "prompt": "The ___ of our school spoke to all the students about the new rules.", "options": ["principal", "grade", "bell", "row"], "explanation": "The principal is the head of the school."},
    {"type": "mc", "prompt": "You must not ___ in an exam by looking at your friend's paper.", "options": ["cheat", "revise", "graduate", "participate"], "explanation": "To cheat is to break the rules to get a better result.", "targetType": "verb"},
    {"type": "mc", "prompt": "We had a speaking test and then a ___ test with paper and pen.", "options": ["written", "clever", "scientific", "secondary"], "explanation": "A written test is done on paper."},
    {"type": "mc", "prompt": "People usually learn ___ English from films and conversations.", "options": ["spoken", "written", "scientific", "clever"], "explanation": "Spoken English is the English that people say."}
  ],
  "B1|vocabulary|6|mc|medium": [
    {"type": "mc", "prompt": "Our chemistry class is in the ___ on the third floor.", "options": ["laboratory", "substance", "journal", "presentation"], "explanation": "Science classes often work in a laboratory."},
    {"type": "mc", "prompt": "Scientists often ___ with new materials to make better phones.", "options": ["experiment", "participate", "concentrate", "encourage"], "explanation": "To experiment is to try new things and see what happens.", "targetType": "verb"},
    {"type": "mc", "prompt": "The nurse took a ___ of my blood to test it.", "options": ["sample", "laboratory", "presentation", "diagram"], "explanation": "A little blood is enough: it is a sample."},
    {"type": "mc", "prompt": "Some cleaning products contain a strong ___ that can hurt your skin.", "options": ["chemical", "sample", "presentation", "translation"], "explanation": "A chemical is a substance used in chemistry and in products.", "targetType": "noun"},
    {"type": "mc", "prompt": "No ___ study has shown that this tea can make you taller.", "options": ["scientific", "secondary", "spoken", "frozen"], "explanation": "A scientific study uses careful tests."},
    {"type": "mc", "prompt": "Water is a ___ that we all need every day.", "options": ["substance", "presentation", "theory", "journal"], "explanation": "A substance is a kind of material."},
    {"type": "mc", "prompt": "Can you ___ this letter, which is written in Spanish, into English for me?", "options": ["translate", "concentrate", "experiment", "participate"], "explanation": "To translate is to change words into another language."},
    {"type": "mc", "prompt": "I read the English ___ of a famous French novel.", "options": ["translation", "laboratory", "substance", "effort"], "explanation": "A translation is a text in another language."}
  ],
  "B1|vocabulary|6|mc|hard": [
    {"type": "mc", "prompt": "Scientists have been working on a new ___ about why some birds sing at night.", "options": ["theory", "definition", "achievement", "summary"], "explanation": "Scientists test a theory to see if it is right."},
    {"type": "mc", "prompt": "The ___ of the party was the 1980s, so we wore bright clothes.", "options": ["theme", "reference", "chapter", "paragraph"], "explanation": "The theme is the main idea of an event."},
    {"type": "mc", "prompt": "His high ___ helped him solve the hard problem quickly.", "options": ["intelligence", "reference", "theory", "definition"], "explanation": "Intelligence is the power to learn and understand."},
    {"type": "mc", "prompt": "Can you ___ the word \"friendship\" in one sentence?", "options": ["define", "examine", "educate", "translate"], "explanation": "To define a word is to say what it means."},
    {"type": "mc", "prompt": "The dictionary gives a clear ___ for every word.", "options": ["definition", "theory", "achievement", "qualification"], "explanation": "Dictionaries give a definition of each word."},
    {"type": "mc", "prompt": "The doctor will ___ the child's ears with a small light.", "options": ["examine", "define", "summarize", "translate"], "explanation": "To examine something is to look at it carefully."},
    {"type": "mc", "prompt": "At the end of your essay, add a ___ for each book that you used.", "options": ["reference", "theme", "diagram", "clause"], "explanation": "A reference shows where information comes from."},
    {"type": "mc", "prompt": "She is a ___ nurse who has finished three years of study.", "options": ["qualified", "spoken", "historical", "scientific"], "explanation": "A qualified person has the right training."}
  ],
  "B1|vocabulary|6|mc|veryhard": [
    {"type": "mc", "prompt": "The coach showed us a new ___ for holding the tennis ball when you serve.", "options": ["technique", "analysis", "statistic", "summary"], "explanation": "A technique is a special way of doing something."},
    {"type": "mc", "prompt": "After a careful ___ of the water, they found it was safe to drink.", "options": ["analysis", "technique", "qualification", "summary"], "explanation": "Analysis is careful study of the parts of something."},
    {"type": "mc", "prompt": "This ___ course is only for students who already speak well.", "options": ["advanced", "historical", "secondary", "primary"], "explanation": "An advanced course is at a high level."},
    {"type": "mc", "prompt": "My brother studies ___ because he wants to build bridges.", "options": ["engineering", "analysis", "literature", "journal"], "explanation": "Engineering is the study of how to build things."},
    {"type": "mc", "prompt": "The ___ year starts in September and ends in June.", "options": ["academic", "advanced", "scientific", "educated"], "explanation": "The academic year is the time of study at school or university."},
    {"type": "mc", "prompt": "From the empty plates, we can ___ that the children liked the food.", "options": ["conclude", "specialize", "revise", "educate"], "explanation": "To conclude is to decide something after you think about it."},
    {"type": "mc", "prompt": "At the end of the article, there is a short ___ of the main points.", "options": ["summary", "clause", "statistic", "technique"], "explanation": "Only the main points go into a summary."},
    {"type": "mc", "prompt": "Can you ___ the story in two sentences?", "options": ["summarize", "specialize", "revise", "define"], "explanation": "To summarize is to give the main points."}
  ],
  "B1|vocabulary|6|fill|easy": [
    {"type": "fill", "before": "The last ", "after": " of the book tells us how the story ends.", "answer": "chapter", "bank": ["chapter", "row", "grade"], "explanation": "A chapter is one part of a book."},
    {"type": "fill", "before": "Turn off the TV so that I can ", "after": " on my homework.", "answer": "concentrate", "bank": ["concentrate", "cheat", "graduate"], "explanation": "To concentrate is to give your whole mind to one thing."},
    {"type": "fill", "before": "In many countries, children start ", "after": " school at the age of six.", "answer": "primary", "bank": ["primary", "giant", "qualified"], "explanation": "Primary school is for young children."},
    {"type": "fill", "before": "After primary school, students go to ", "after": " school for several years.", "answer": "secondary", "bank": ["secondary", "clever", "qualified"], "explanation": "Secondary school is for older children."},
    {"type": "fill", "before": "My cousin is a university ", "after": " and now works as a teacher.", "answer": "graduate", "bank": ["graduate", "alarm", "bell"], "explanation": "A graduate has finished university.", "targetType": "noun"},
    {"type": "fill", "before": "Our history teacher gave us one more ", "after": " to write about a famous person.", "answer": "assignment", "bank": ["assignment", "principal", "grade"], "explanation": "An assignment is work that a teacher gives you."},
    {"type": "fill", "before": "We could hear the church ", "after": " from our house.", "answer": "bell", "bank": ["bell", "principal", "row"], "explanation": "A church bell makes a loud sound."},
    {"type": "fill", "before": "That was a very ", "after": " answer. How did you think of it?", "answer": "clever", "bank": ["clever", "calm", "written"], "explanation": "A clever answer shows quick thinking."}
  ],
  "B1|vocabulary|6|fill|medium": [
    {"type": "fill", "before": "In my ", "after": " class, we read famous poems and novels.", "answer": "literature", "bank": ["literature", "substance", "laboratory"], "explanation": "Literature means important books and poems."},
    {"type": "fill", "before": "Every night I write about my day in my ", "after": ".", "answer": "journal", "bank": ["journal", "literature", "sample"], "explanation": "You write about your days in a journal."},
    {"type": "fill", "before": "I have never spoken to the whole class before, so I feel nervous about my ", "after": ".", "answer": "presentation", "bank": ["presentation", "effort", "intelligence"], "explanation": "A presentation is a talk to a group."},
    {"type": "fill", "before": "It takes a lot of ", "after": " to learn a new language.", "answer": "effort", "bank": ["effort", "sample", "bell"], "explanation": "Effort means hard work."},
    {"type": "fill", "before": "My parents always ", "after": " me to try again when I fail.", "answer": "encourage", "bank": ["encourage", "experiment", "concentrate"], "explanation": "To encourage is to give someone hope."},
    {"type": "fill", "before": "All students are welcome to ", "after": " in the school play.", "answer": "participate", "bank": ["participate", "translate", "encourage"], "explanation": "To participate is to take part."},
    {"type": "fill", "before": "Do not eat or drink in the science ", "after": ".", "answer": "laboratory", "bank": ["laboratory", "literature", "bell"], "explanation": "A laboratory has chemicals, so it is not a place for food."},
    {"type": "fill", "before": "Young cooks like to ", "after": " with new ingredients.", "answer": "experiment", "bank": ["experiment", "encourage", "translate"], "explanation": "To experiment with something is to try new things with it.", "targetType": "verb"}
  ],
  "B1|vocabulary|6|fill|hard": [
    {"type": "fill", "before": "My aunt is very ", "after": "; she has two university degrees.", "answer": "educated", "bank": ["educated", "educational", "historical", "written"], "explanation": "An educated person has learned a lot."},
    {"type": "fill", "before": "Good schools ", "after": " children and also teach them to be kind.", "answer": "educate", "bank": ["educate", "conclude", "summarize", "revise"], "explanation": "To educate is to teach."},
    {"type": "fill", "before": "This TV show is ", "after": ": children learn about animals.", "answer": "educational", "bank": ["educational", "educated", "spoken", "advanced"], "explanation": "An educational program teaches you something."},
    {"type": "fill", "before": "Winning the prize has been her greatest ", "after": " so far.", "answer": "achievement", "bank": ["achievement", "theory", "definition", "diagram"], "explanation": "An achievement is something good that you did."},
    {"type": "fill", "before": "The museum has many ", "after": " objects from two hundred years ago.", "answer": "historical", "bank": ["historical", "qualified", "primary", "spoken"], "explanation": "Historical things come from the past."},
    {"type": "fill", "before": "The ", "after": " shows how the water moves through the pipes.", "answer": "diagram", "bank": ["diagram", "theme", "reference", "title"], "explanation": "A diagram is a simple drawing."},
    {"type": "fill", "before": "This ", "after": " changed the way people think about animals.", "answer": "theory", "bank": ["theory", "theme", "reference", "paragraph"], "explanation": "A theory is an idea that explains something."},
    {"type": "fill", "before": "The main ", "after": " of the poem is love between brothers.", "answer": "theme", "bank": ["theme", "theory", "diagram", "chapter"], "explanation": "The theme is the main idea."}
  ],
  "B1|vocabulary|6|fill|veryhard": [
    {"type": "fill", "before": "A ", "after": " has a subject and a verb, like \"when it rains\".", "answer": "clause", "bank": ["clause", "technique", "theme", "title"], "explanation": "In a sentence, a clause has a verb of its own."},
    {"type": "fill", "before": "After medical school, he wants to ", "after": " in heart problems.", "answer": "specialize", "bank": ["specialize", "conclude", "summarize", "define"], "explanation": "To specialize in something is to focus your work on it."},
    {"type": "fill", "before": "Please ", "after": " your essay before you give it to me.", "answer": "revise", "bank": ["revise", "specialize", "define", "educate"], "explanation": "To revise is to change a text to make it better."},
    {"type": "fill", "before": "A university degree is a useful ", "after": " for this job.", "answer": "qualification", "bank": ["qualification", "statistic", "summary", "chapter"], "explanation": "A qualification is a course or exam that you passed."},
    {"type": "fill", "before": "A ", "after": " that was published last week says that many teenagers sleep too little.", "answer": "statistic", "bank": ["statistic", "clause", "technique", "qualification"], "explanation": "A statistic is a number that gives information."},
    {"type": "fill", "before": "A good painter needs both talent and ", "after": ".", "answer": "technique", "bank": ["technique", "statistic", "clause", "diagram"], "explanation": "Technique is the skill of doing something."},
    {"type": "fill", "before": "The computer ", "after": " showed which words appeared most often.", "answer": "analysis", "bank": ["analysis", "paragraph", "engineering", "definition"], "explanation": "Analysis means studying something part by part."},
    {"type": "fill", "before": "The class uses ", "after": " math, so new learners cannot join it.", "answer": "advanced", "bank": ["advanced", "spoken", "historical", "primary"], "explanation": "Advanced math is at a high level."}
  ],
  "B1|vocabulary|6|tf|easy": [
    {"type": "tf", "prompt": "A grade shows how good a student's work is.", "answer": true, "target": "grade", "explanation": "Teachers give grades for work."},
    {"type": "tf", "prompt": "A row is a single seat for one person.", "answer": false, "target": "row", "explanation": "A row is a line of seats or things."},
    {"type": "tf", "prompt": "The principal is the person who leads a school.", "answer": true, "target": "principal", "explanation": "The principal is the head of the school."},
    {"type": "tf", "prompt": "Students who cheat follow all the rules of the exam.", "answer": false, "target": "cheat", "explanation": "Cheating means breaking the rules.", "targetType": "verb"},
    {"type": "tf", "prompt": "A written test uses paper or a screen and words.", "answer": true, "target": "written", "explanation": "In a written test, you write your answers."},
    {"type": "tf", "prompt": "Spoken words are words that you only see on a page.", "answer": false, "target": "spoken", "explanation": "Spoken words are said with the mouth."},
    {"type": "tf", "prompt": "A book is often divided into chapters.", "answer": true, "target": "chapter", "explanation": "Chapters are the parts of a book."},
    {"type": "tf", "prompt": "When you concentrate, you think about many different things at once.", "answer": false, "target": "concentrate", "explanation": "Concentrating means thinking about one thing."}
  ],
  "B1|vocabulary|6|tf|medium": [
    {"type": "tf", "prompt": "A sample is a small part that can show what the whole is like.", "answer": true, "target": "sample", "explanation": "A sample is a small amount to study."},
    {"type": "tf", "prompt": "A chemical is a kind of musical instrument.", "answer": false, "target": "chemical", "explanation": "A chemical is a substance.", "targetType": "noun"},
    {"type": "tf", "prompt": "Scientific work often uses tests and careful notes.", "answer": true, "target": "scientific", "explanation": "Science uses tests and notes."},
    {"type": "tf", "prompt": "A substance is a feeling that you cannot touch.", "answer": false, "target": "substance", "explanation": "Water and salt are substances: they are materials."},
    {"type": "tf", "prompt": "To translate a sentence is to say it in another language.", "answer": true, "target": "translate", "explanation": "Translating changes the language."},
    {"type": "tf", "prompt": "A translation is the same text in the same language.", "answer": false, "target": "translation", "explanation": "A translation is in another language."},
    {"type": "tf", "prompt": "Literature means the numbers and machines of math.", "answer": false, "target": "literature", "explanation": "Literature means books and poems."},
    {"type": "tf", "prompt": "A journal is a book where you write about your own days.", "answer": true, "target": "journal", "explanation": "You can write a journal every day."}
  ],
  "B1|vocabulary|6|tf|hard": [
    {"type": "tf", "prompt": "Intelligence is a person's power to learn and understand.", "answer": true, "target": "intelligence", "explanation": "Intelligence helps us learn."},
    {"type": "tf", "prompt": "To define a word is to hide its meaning.", "answer": false, "target": "define", "explanation": "To define a word is to explain its meaning."},
    {"type": "tf", "prompt": "A definition tells you how a word sounds in a song.", "answer": false, "target": "definition", "explanation": "Dictionaries give a definition of each word."},
    {"type": "tf", "prompt": "To examine something is to look at it quickly and forget it.", "answer": false, "target": "examine", "explanation": "To examine something is to study it carefully."},
    {"type": "tf", "prompt": "A reference can tell the reader where an idea came from.", "answer": true, "target": "reference", "explanation": "References show the source."},
    {"type": "tf", "prompt": "A qualified driver has not yet had any lessons.", "answer": false, "target": "qualified", "explanation": "A qualified person has finished the training."},
    {"type": "tf", "prompt": "An educated person has usually studied for many years.", "answer": true, "target": "educated", "explanation": "Education takes time."},
    {"type": "tf", "prompt": "Schools educate children in subjects like math and history.", "answer": true, "target": "educate", "explanation": "Schools teach children."}
  ],
  "B1|vocabulary|6|tf|veryhard": [
    {"type": "tf", "prompt": "Engineering is about designing things such as roads and machines.", "answer": true, "target": "engineering", "explanation": "Engineers design and build."},
    {"type": "tf", "prompt": "Academic work is mostly about playing sports.", "answer": false, "target": "academic", "explanation": "Academic work is about study."},
    {"type": "tf", "prompt": "When you conclude something, you decide it after thinking.", "answer": true, "target": "conclude", "explanation": "A conclusion comes after thought."},
    {"type": "tf", "prompt": "A summary is much longer than the original text.", "answer": false, "target": "summary", "explanation": "A summary is short."},
    {"type": "tf", "prompt": "When you summarize a film, you tell the main points.", "answer": true, "target": "summarize", "explanation": "Summarizing means keeping only the main points."},
    {"type": "tf", "prompt": "A clause is a very long book about grammar.", "answer": false, "target": "clause", "explanation": "In a sentence, a clause has a verb of its own."},
    {"type": "tf", "prompt": "A doctor who specializes in children works mostly with them.", "answer": true, "target": "specialize", "explanation": "To specialize is to focus on one area."},
    {"type": "tf", "prompt": "To revise a text is to throw it away without reading it.", "answer": false, "target": "revise", "explanation": "To revise is to improve a text."}
  ],
  "B1|vocabulary|6|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "primary", "right": "for a child's first years at school"}, {"left": "secondary", "right": "for the school years of teenagers"}, {"left": "graduate", "right": "a person who has just finished university", "type": "noun"}, {"left": "assignment", "right": "homework or a project from a teacher"}], "explanation": "My aunt is a university graduate now. She still remembers her first assignment at primary school and her hardest at secondary school."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "bell", "right": "it rings to start the first lesson"}, {"left": "clever", "right": "good at learning new things"}, {"left": "grade", "right": "a mark such as A or B on a test"}, {"left": "row", "right": "seats or things in one line"}], "explanation": "When the bell rang, the clever girl in the front row was still smiling about her grade."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "principal", "right": "the head of a school"}, {"left": "cheat", "right": "to copy a friend's answers in an exam", "type": "verb"}, {"left": "written", "right": "put down on paper"}, {"left": "spoken", "right": "used when people talk"}], "explanation": "The principal said that students who cheat will fail both the written and the spoken exam."}
  ],
  "B1|vocabulary|6|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "presentation", "right": "a talk to show a group your work"}, {"left": "effort", "right": "trying hard"}, {"left": "encourage", "right": "to say \"You can do it!\" to a friend"}, {"left": "participate", "right": "to join in an activity"}], "explanation": "Teachers encourage us to participate, and a good presentation takes a lot of effort."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "laboratory", "right": "a room with equipment for science"}, {"left": "experiment", "right": "to try things in order to learn the result", "type": "verb"}, {"left": "sample", "right": "a little piece that scientists study"}, {"left": "chemical", "right": "something that people make or use in chemistry", "type": "noun"}], "explanation": "In the laboratory, we experiment with a small sample of each chemical."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "scientific", "right": "connected with science"}, {"left": "substance", "right": "a material, such as salt or gold"}, {"left": "translate", "right": "to say it again in a different language"}, {"left": "translation", "right": "the English form of a Turkish book, for example"}], "explanation": "I translate scientific texts. My last translation was about a new substance that doctors use."}
  ],
  "B1|vocabulary|6|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "educational", "right": "helping you to learn"}, {"left": "achievement", "right": "a great success after hard work"}, {"left": "historical", "right": "connected with events of the past"}, {"left": "diagram", "right": "a drawing with lines and labels that explains"}], "explanation": "We made a diagram of historical events. It was very educational, and finishing it felt like an achievement."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "theory", "right": "an idea that explains how something may work"}, {"left": "theme", "right": "the big idea that a story is about"}, {"left": "intelligence", "right": "being able to think and learn well"}, {"left": "define", "right": "to give the meaning of a word"}], "explanation": "Her theory about the theme of the story shows intelligence. She also takes time to define each idea."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "definition", "right": "what you find next to a word in a dictionary"}, {"left": "examine", "right": "to check something very carefully"}, {"left": "reference", "right": "a note that tells readers your source"}, {"left": "qualified", "right": "trained and ready for a certain job"}], "explanation": "A qualified editor will examine each definition and check that it has a reference."}
  ],
  "B1|vocabulary|6|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "qualification", "right": "a paper that shows you passed a course"}, {"left": "statistic", "right": "\"60 percent of students\", for example"}, {"left": "technique", "right": "a skill or way to do a task"}, {"left": "analysis", "right": "scientists do this when they study test results very carefully"}], "explanation": "For this qualification, students learn a good technique for the analysis of data, and they explain each statistic."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "advanced", "right": "much higher than the first level"}, {"left": "engineering", "right": "the work of designing bridges and machines"}, {"left": "academic", "right": "like the work of professors, not of factory workers"}, {"left": "conclude", "right": "to decide at the end of your thinking"}], "explanation": "She is taking an advanced engineering course. After a year of academic work, she can conclude that her first bridge design was too weak."}
  ]
});
