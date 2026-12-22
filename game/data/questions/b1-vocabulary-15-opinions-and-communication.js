/* Questions: B1 Vocabulary, theme 15 Opinions and Communication (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|15|mc|easy": [
    {"type": "mc", "prompt": "You should always tell the ___, even when it is hard.", "options": ["truth", "favor", "translation", "rent"], "explanation": "People should hear what is real: the truth."},
    {"type": "mc", "prompt": "I have no ___ that she will pass the test; she studied hard.", "options": ["doubt", "favor", "translation", "curtain"], "explanation": "If you have no doubt, you are sure.", "targetType": "noun"},
    {"type": "mc", "prompt": "Could you do me a ___ and open the window?", "options": ["favor", "doubt", "battery", "pipe"], "explanation": "Opening the window is a kind thing to do for someone: a favor."},
    {"type": "mc", "prompt": "In the end, he had to ___ that he broke the cup.", "options": ["admit", "translate", "donate", "fry"], "explanation": "When you admit it, you say that you did it."},
    {"type": "mc", "prompt": "You should ___ to your friend if you hurt their feelings.", "options": ["apologize", "translate", "donate", "fry"], "explanation": "To apologize is to say that you are sorry."},
    {"type": "mc", "prompt": "There was no ___ of the party in his long message.", "options": ["mention", "agreement", "favor", "influence"], "explanation": "A mention is a few words about something."},
    {"type": "mc", "prompt": "We had a ___ test first, and then a speaking test.", "options": ["written", "spoken", "frozen", "spicy"], "explanation": "This test uses paper, so it is written."},
    {"type": "mc", "prompt": "She answers well in ___ English, but writing is harder for her.", "options": ["spoken", "written", "frozen", "calm"], "explanation": "Spoken English is what people say."}
  ],
  "B1|vocabulary|15|mc|medium": [
    {"type": "mc", "prompt": "He has a very positive ___ toward his work.", "options": ["attitude", "ambition", "emotion", "talent"], "explanation": "Your attitude is how you think and feel about something."},
    {"type": "mc", "prompt": "It is my ___ that every child can learn to swim.", "options": ["belief", "reaction", "issue", "custom"], "explanation": "You feel that it is true: it is your belief."},
    {"type": "mc", "prompt": "She made a very good ___ on her first day at work.", "options": ["impression", "intention", "custom", "occasion"], "explanation": "The first impression is what people feel about you."},
    {"type": "mc", "prompt": "What was her ___ when she heard the good news?", "options": ["reaction", "issue", "intention", "custom"], "explanation": "Good news brings a reaction, such as a smile."},
    {"type": "mc", "prompt": "I have no ___ of moving to another city.", "options": ["intention", "belief", "impression", "alarm"], "explanation": "If you have no intention of doing something, you do not plan to do it."},
    {"type": "mc", "prompt": "Pollution is an important ___ that many people discuss.", "options": ["issue", "impression", "reaction", "belief"], "explanation": "An issue is a subject that people discuss."},
    {"type": "mc", "prompt": "A customer made a ___ about the cold food.", "options": ["complaint", "belief", "coin", "tax"], "explanation": "The customer was not happy and made a complaint."},
    {"type": "mc", "prompt": "It is ___ that only one of us has to wash the dishes.", "options": ["unfair", "written", "definite", "tiny"], "explanation": "Unfair things are not equal for everyone."}
  ],
  "B1|vocabulary|15|mc|hard": [
    {"type": "mc", "prompt": "Tell me your ___ and dislikes, so I can plan the trip.", "options": ["likes", "beliefs", "issues", "reactions"], "explanation": "Likes are things that you enjoy.", "target": "like"},
    {"type": "mc", "prompt": "The pictures ___ that he was not at home that night.", "options": ["prove", "request", "reject", "comment"], "explanation": "Pictures can prove where a person was."},
    {"type": "mc", "prompt": "The company will ___ more information from the customers.", "options": ["request", "claim", "comment", "announce"], "explanation": "To request is to ask for something."},
    {"type": "mc", "prompt": "Some people ___ that they have seen a ghost, but nobody believes them.", "options": ["claim", "reject", "persuade", "translate"], "explanation": "To claim is to say that something is true.", "targetType": "verb"},
    {"type": "mc", "prompt": "If you don't call the hotel to ___ your reservation, you may lose your room.", "options": ["confirm", "announce", "persuade", "advise"], "explanation": "To confirm is to say that something is certainly right."},
    {"type": "mc", "prompt": "Many people ___ on the video, saying that it was funny.", "options": ["comment", "prove", "request", "claim"], "explanation": "When you comment on something, you say what you think about it."},
    {"type": "mc", "prompt": "If your idea costs too much, the manager may ___ it.", "options": ["reject", "comment", "announce", "persuade"], "explanation": "To reject is to say no to an idea."},
    {"type": "mc", "prompt": "The mayor will ___ the new plan tomorrow.", "options": ["announce", "comment", "claim", "prove"], "explanation": "To announce is to tell the public."}
  ],
  "B1|vocabulary|15|mc|veryhard": [
    {"type": "mc", "prompt": "The result of the survey will ___ what people really think.", "options": ["reflect", "quote", "admit", "apologize"], "explanation": "To reflect is to show an opinion or a feeling."},
    {"type": "mc", "prompt": "Can I ___ you word for word in my article?", "options": ["quote", "reflect", "conclude", "summarize"], "explanation": "To quote is to repeat someone's exact words.", "targetType": "verb"},
    {"type": "mc", "prompt": "This ___ from a famous poet is very popular.", "options": ["quotation", "conclusion", "recommendation", "summary"], "explanation": "These words come from a poet, so they are a quotation."},
    {"type": "mc", "prompt": "After reading the report, we can ___ that the plan works.", "options": ["conclude", "quote", "reflect", "request"], "explanation": "To conclude is to decide after thinking."},
    {"type": "mc", "prompt": "The report studies all the facts, and then gives our ___: the plan will work.", "options": ["conclusion", "complaint", "quotation", "translation"], "explanation": "The conclusion is your final idea."},
    {"type": "mc", "prompt": "No time to read ten pages? The ___ gives the main points in a few lines.", "options": ["summary", "complaint", "quotation", "intention"], "explanation": "Only the main points are in a summary."},
    {"type": "mc", "prompt": "I missed yesterday's meeting. Could you ___ what was said in three sentences?", "options": ["summarize", "quote", "conclude", "admit"], "explanation": "To summarize is to give the main points."},
    {"type": "mc", "prompt": "On my friend's ___, I tried the new restaurant.", "options": ["recommendation", "summary", "conclusion", "complaint"], "explanation": "My friend's recommendation told me that the place is good."}
  ],
  "B1|vocabulary|15|fill|easy": [
    {"type": "fill", "before": "Can you ", "after": " this letter from Spanish into English?", "answer": "translate", "bank": ["translate", "apologize", "hang"], "explanation": "To translate is to change the language."},
    {"type": "fill", "before": "The English ", "after": " of this novel is easy to read.", "answer": "translation", "bank": ["translation", "truth", "bell"], "explanation": "A translation is words in another language."},
    {"type": "fill", "before": "After a long talk, the two sides reached an ", "after": ".", "answer": "agreement", "bank": ["agreement", "ingredient", "occasion"], "explanation": "An agreement is a shared decision."},
    {"type": "fill", "before": "Please tell me the ", "after": "; I want to know what really happened.", "answer": "truth", "bank": ["truth", "agreement", "attitude"], "explanation": "The truth is what really happened."},
    {"type": "fill", "before": "There is some ", "after": " about the time of the train, so let's check.", "answer": "doubt", "bank": ["doubt", "favor", "agreement"], "explanation": "Doubt is not being sure.", "targetType": "noun"},
    {"type": "fill", "before": "My neighbor asked me a ", "after": ": to feed his cat for a week.", "answer": "favor", "bank": ["favor", "truth", "comment"], "explanation": "A favor is help for someone."},
    {"type": "fill", "before": "He will not ", "after": " that he is wrong.", "answer": "admit", "bank": ["admit", "explore", "bake"], "explanation": "To admit is to accept that something is true."},
    {"type": "fill", "before": "You do not need to ", "after": "; you did nothing wrong.", "answer": "apologize", "bank": ["apologize", "hang", "transport"], "explanation": "To apologize is to say sorry."}
  ],
  "B1|vocabulary|15|fill|medium": [
    {"type": "fill", "before": "Doctors ", "after": " people to sleep at least eight hours a night.", "answer": "advise", "bank": ["advise", "confirm", "deliver"], "explanation": "To advise is to say what someone should do."},
    {"type": "fill", "before": "We tried to ", "after": " him to come to the party, but he wanted to stay home.", "answer": "persuade", "bank": ["persuade", "admire", "donate"], "explanation": "To persuade is to make someone agree to do something."},
    {"type": "fill", "before": "It was hard to ", "after": " her that the story was true.", "answer": "convince", "bank": ["convince", "admire", "donate"], "explanation": "To convince is to make someone believe something."},
    {"type": "fill", "before": "A good teacher can change a child's ", "after": " toward math.", "answer": "attitude", "bank": ["attitude", "emotion", "talent"], "explanation": "An attitude is the way you feel about something."},
    {"type": "fill", "before": "She has a strong ", "after": " in the goodness of people.", "answer": "belief", "bank": ["belief", "impression", "pan"], "explanation": "You feel that it is true: it is your belief."},
    {"type": "fill", "before": "My first ", "after": " of the town was that it was very quiet.", "answer": "impression", "bank": ["impression", "ceiling", "container"], "explanation": "An impression is the idea that you get."},
    {"type": "fill", "before": "His ", "after": " to the news was a big smile.", "answer": "reaction", "bank": ["reaction", "attitude", "agreement"], "explanation": "A reaction is what you do after something."},
    {"type": "fill", "before": "It was never my ", "after": " to hurt you.", "answer": "intention", "bank": ["intention", "reaction", "belief"], "explanation": "Your intention is what you plan to do."}
  ],
  "B1|vocabulary|15|fill|hard": [
    {"type": "fill", "before": "Everyone loved it, but I ", "after": " thought the film was too long.", "answer": "personally", "bank": ["personally", "directly", "rarely", "equally"], "explanation": "\"Personally\" shows that this is your own opinion."},
    {"type": "fill", "before": "My older sister had a big ", "after": " on my choice of job.", "answer": "influence", "bank": ["influence", "reaction", "attitude", "emotion"], "explanation": "To have an influence on someone is to change what they do.", "targetType": "noun"},
    {"type": "fill", "before": "Tell us your ", "after": "; do you enjoy pop or jazz?", "answer": "likes", "bank": ["likes", "intentions", "complaints", "beliefs"], "explanation": "Likes are things that you enjoy.", "target": "like"},
    {"type": "fill", "before": "Anyone who says that a bike is theirs should be able to ", "after": " it.", "answer": "prove", "bank": ["prove", "claim", "request", "reject"], "explanation": "To prove is to show that it is true."},
    {"type": "fill", "before": "I would like to ", "after": " a copy of my school report.", "answer": "request", "bank": ["request", "prove", "convince", "advise"], "explanation": "To request is to ask for something."},
    {"type": "fill", "before": "I still ", "after": " that the car was blue, but he says it was green.", "answer": "claim", "bank": ["claim", "persuade", "advise", "translate"], "explanation": "To claim is to say that something is true.", "targetType": "verb"},
    {"type": "fill", "before": "Please ", "after": " the time of your flight with the airline before you leave.", "answer": "confirm", "bank": ["confirm", "convince", "announce", "summarize"], "explanation": "When you confirm something, you check that it is certainly right."},
    {"type": "fill", "before": "Did anyone ", "after": " on your photo?", "answer": "comment", "bank": ["comment", "confirm", "prove", "reject"], "explanation": "When you comment on a photo, you write what you think about it."}
  ],
  "B1|vocabulary|15|fill|veryhard": [
    {"type": "fill", "before": "She has emailed and phoned us, but we still have no ", "after": " answer: maybe yes, maybe no.", "answer": "definite", "bank": ["definite", "written", "spoken", "unfair"], "explanation": "Definite means certain."},
    {"type": "fill", "before": "Good ", "after": " between teachers and parents helps children.", "answer": "communication", "bank": ["communication", "quotation", "recommendation", "conclusion"], "explanation": "Communication is sharing information."},
    {"type": "fill", "before": "Your choice of clothes can ", "after": " your mood.", "answer": "reflect", "bank": ["reflect", "quote", "conclude", "admit"], "explanation": "To reflect is to show a feeling."},
    {"type": "fill", "before": "The newspaper decided to ", "after": " the mayor word for word in the headline.", "answer": "quote", "bank": ["quote", "reflect", "summarize", "confirm"], "explanation": "To quote is to repeat exact words.", "targetType": "verb"},
    {"type": "fill", "before": "The speaker ended with a ", "after": " from a famous writer.", "answer": "quotation", "bank": ["quotation", "complaint", "translation", "belief"], "explanation": "A quotation is words from someone else."},
    {"type": "fill", "before": "What can we ", "after": " from these results?", "answer": "conclude", "bank": ["conclude", "admit", "apologize", "reflect"], "explanation": "To conclude is to decide after you think."},
    {"type": "fill", "before": "We came to the ", "after": " that the old house was not safe.", "answer": "conclusion", "bank": ["conclusion", "summary", "communication", "attitude"], "explanation": "After looking at the facts, we came to a conclusion."},
    {"type": "fill", "before": "At the end of the book, there is a short ", "after": " of each chapter.", "answer": "summary", "bank": ["summary", "quotation", "recommendation", "intention"], "explanation": "A summary gives the main points."}
  ],
  "B1|vocabulary|15|tf|easy": [
    {"type": "tf", "prompt": "A mention of something is a long talk with a lot of details about it.", "answer": false, "target": "mention", "explanation": "A mention is only a few words about something."},
    {"type": "tf", "prompt": "A written message uses words that you can read.", "answer": true, "target": "written", "explanation": "Written messages are on paper or a screen."},
    {"type": "tf", "prompt": "Spoken language is what people say with their mouths.", "answer": true, "target": "spoken", "explanation": "We speak it."},
    {"type": "tf", "prompt": "To translate a sentence is to change it into another language.", "answer": true, "target": "translate", "explanation": "Translating changes the language."},
    {"type": "tf", "prompt": "A translation is a text in the same language as the first one.", "answer": false, "target": "translation", "explanation": "A translation is in another language."},
    {"type": "tf", "prompt": "An agreement means that two sides have decided the same thing.", "answer": true, "target": "agreement", "explanation": "Both sides accept it."},
    {"type": "tf", "prompt": "The truth is a story that you make up.", "answer": false, "target": "truth", "explanation": "People should hear what is real: the truth."},
    {"type": "tf", "prompt": "If you have a doubt, you are completely sure.", "answer": false, "target": "doubt", "explanation": "Doubt means not being sure.", "targetType": "noun"}
  ],
  "B1|vocabulary|15|tf|medium": [
    {"type": "tf", "prompt": "An issue is a topic that people discuss and may disagree about.", "answer": true, "target": "issue", "explanation": "People talk about issues."},
    {"type": "tf", "prompt": "A complaint is a way of saying that you are very happy.", "answer": false, "target": "complaint", "explanation": "Complaints show you are not happy."},
    {"type": "tf", "prompt": "Something unfair gives everyone the same chance.", "answer": false, "target": "unfair", "explanation": "Unfair things are not equal."},
    {"type": "tf", "prompt": "If you advise someone, you tell them what you think they should do.", "answer": true, "target": "advise", "explanation": "Advising is giving an opinion on action."},
    {"type": "tf", "prompt": "To persuade a person is to stop talking to them.", "answer": false, "target": "persuade", "explanation": "Persuading uses talking."},
    {"type": "tf", "prompt": "To convince someone is to make them believe you.", "answer": true, "target": "convince", "explanation": "Convincing changes minds."},
    {"type": "tf", "prompt": "Your attitude is the way you feel about something.", "answer": true, "target": "attitude", "explanation": "Attitude is how you think and feel."},
    {"type": "tf", "prompt": "A belief is a thing that you can eat for lunch.", "answer": false, "target": "belief", "explanation": "A belief is an idea."}
  ],
  "B1|vocabulary|15|tf|hard": [
    {"type": "tf", "prompt": "To reject an offer is to accept it happily.", "answer": false, "target": "reject", "explanation": "To reject is to say no."},
    {"type": "tf", "prompt": "When a company announces a new product, it keeps it secret.", "answer": false, "target": "announce", "explanation": "To announce is to tell the public."},
    {"type": "tf", "prompt": "\"Personally\" shows that you are talking about your own view.", "answer": true, "target": "personally", "explanation": "It marks your own opinion."},
    {"type": "tf", "prompt": "Good friends can have an influence on our choices.", "answer": true, "target": "influence", "explanation": "Influence changes what people do.", "targetType": "noun"},
    {"type": "tf", "prompt": "Your likes are things that you hate.", "answer": false, "target": "like", "explanation": "Likes are things you enjoy."},
    {"type": "tf", "prompt": "To prove something is to show that it is true.", "answer": true, "target": "prove", "explanation": "When you prove it, people see the truth."},
    {"type": "tf", "prompt": "If you request a room, you ask for it.", "answer": true, "target": "request", "explanation": "Requesting is asking."},
    {"type": "tf", "prompt": "A person who claims something has already shown that it is true.", "answer": false, "target": "claim", "explanation": "A claim may not be true yet.", "targetType": "verb"}
  ],
  "B1|vocabulary|15|tf|veryhard": [
    {"type": "tf", "prompt": "To summarize a text is to write all of it again.", "answer": false, "target": "summarize", "explanation": "Summarizing keeps only the main points."},
    {"type": "tf", "prompt": "A recommendation tells people that something is good.", "answer": true, "target": "recommendation", "explanation": "It advises people to try it."},
    {"type": "tf", "prompt": "A definite plan can change at any minute.", "answer": false, "target": "definite", "explanation": "Definite means certain."},
    {"type": "tf", "prompt": "Communication can happen with words, signs or pictures.", "answer": true, "target": "communication", "explanation": "We share information in many ways."},
    {"type": "tf", "prompt": "Survey results can reflect what people think.", "answer": true, "target": "reflect", "explanation": "They show opinions."},
    {"type": "tf", "prompt": "To quote someone is to use their exact words.", "answer": true, "target": "quote", "explanation": "Quoting repeats the words.", "targetType": "verb"},
    {"type": "tf", "prompt": "A quotation is a new text that you write yourself.", "answer": false, "target": "quotation", "explanation": "A quotation is from someone else."},
    {"type": "tf", "prompt": "To conclude is to forget what you read.", "answer": false, "target": "conclude", "explanation": "To conclude is to decide after thinking."}
  ],
  "B1|vocabulary|15|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "favor", "right": "help that a friend asks you for"}, {"left": "admit", "right": "to say \"Yes, I did it\""}, {"left": "apologize", "right": "to say \"I am so sorry\""}, {"left": "mention", "right": "a few words about something"}], "explanation": "I had to admit that I forgot her birthday and apologize. She made no mention of it later and even did me a favor."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "written", "right": "on paper, like a letter"}, {"left": "spoken", "right": "said out loud, like a talk"}, {"left": "translate", "right": "to say it again in a different language"}, {"left": "translation", "right": "the English form of a French book"}], "explanation": "The written test was easy. In the spoken test, I had to translate a short story, and my translation was good."}
  ],
  "B1|vocabulary|15|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "impression", "right": "the idea you get about a person or a place"}, {"left": "reaction", "right": "what you say, do or feel when something happens"}, {"left": "intention", "right": "what you plan to do"}, {"left": "issue", "right": "a hot topic that people talk about"}], "explanation": "My first impression was that he was angry, because his reaction was loud. But his intention was only to discuss the issue."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "complaint", "right": "\"This soup is cold,\" said to a waiter"}, {"left": "unfair", "right": "not the same rules for everyone"}, {"left": "advise", "right": "to say \"You should see a doctor\""}, {"left": "persuade", "right": "to get a friend to join you by talking"}], "explanation": "I think the new rule is unfair, so my friends advise me to make a complaint. They may even persuade me to do it today."}
  ],
  "B1|vocabulary|15|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "confirm", "right": "to say \"Yes, that is right\""}, {"left": "comment", "right": "to write what you think under a post"}, {"left": "reject", "right": "to say no to an offer"}, {"left": "announce", "right": "to tell the public about a new thing"}], "explanation": "The school will announce its new plan on Friday. Parents can comment online, and the principal may confirm or reject their ideas."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "personally", "right": "\"For me\", \"in my view\""}, {"left": "influence", "right": "the way friends can change your choices", "type": "noun"}, {"left": "like", "right": "something that you enjoy, such as music"}, {"left": "prove", "right": "to show facts that make it certain"}], "explanation": "Personally, I think friends have a big influence on our likes, but I cannot prove it."}
  ],
  "B1|vocabulary|15|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "conclusion", "right": "the last part, with your final idea"}, {"left": "summary", "right": "a short form with the big ideas"}, {"left": "summarize", "right": "to tell the main points in a few words"}, {"left": "recommendation", "right": "\"I think you should try this cafe\""}], "explanation": "I did not read the whole report, so a friend had to summarize it. Her summary said that the conclusion was a clear recommendation."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "definite", "right": "completely certain"}, {"left": "communication", "right": "talking and writing to each other"}, {"left": "reflect", "right": "to show what people think or feel"}, {"left": "quote", "right": "to repeat someone's exact words", "type": "verb"}], "explanation": "Good communication matters at work. Our emails should reflect what we think, quote people correctly and give a definite date."}
  ]
});
