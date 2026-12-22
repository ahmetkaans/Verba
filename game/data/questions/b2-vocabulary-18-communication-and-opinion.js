/* Questions: B2 Vocabulary, theme 18 Communication and Opinion (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B2|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B2|vocabulary|18|mc|easy": [
    {"type": "mc", "prompt": "In the library, you must ___ so that the other readers can study in peace.", "options": ["whisper", "declare", "inform", "agree"], "explanation": "To speak very quietly is to whisper.", "targetType": "verb"},
    {"type": "mc", "prompt": "From the garden, we heard a loud ___, and then we saw the little boy on the ground.", "options": ["cry", "appeal", "notion", "remark"], "explanation": "A loud sound with your voice is a cry."},
    {"type": "mc", "prompt": "Our break was so ___ that we had no time to eat our sandwiches.", "options": ["brief", "controversial", "silly", "impatient"], "explanation": "Lasting only a short time is brief."},
    {"type": "mc", "prompt": "At twelve, the mayor will ___ the crowd in the square, and he will speak for ten minutes.", "options": ["address", "approve", "scream", "call"], "explanation": "To speak to a group is to address it."},
    {"type": "mc", "prompt": "He gave a long ___ for being late, but the teacher did not believe a word of it.", "options": ["excuse", "feedback", "tone", "word"], "explanation": "A reason that you give for a mistake is an excuse.", "targetType": "noun"},
    {"type": "mc", "prompt": "Our team has a new ___ on its shirts: \"Never give up!\"", "options": ["slogan", "approval", "controversy", "answer"], "explanation": "A short phrase that people remember is a slogan."},
    {"type": "mc", "prompt": "Before they could plan the school party, the students needed the principal's ___.", "options": ["approval", "metaphor", "cry", "remark"], "explanation": "Agreeing that something is good is approval."},
    {"type": "mc", "prompt": "When she saw the spider on the wall, she began to ___ loudly and ran out of the room.", "options": ["scream", "address", "reveal", "argue"], "explanation": "To shout in a high voice because of fear is to scream.", "targetType": "verb"}
  ],
  "B2|vocabulary|18|mc|medium": [
    {"type": "mc", "prompt": "On TV, there was a long ___ between the two candidates, and each one gave a different opinion.", "options": ["debate", "concern", "interpretation", "report"], "explanation": "A discussion with different opinions is a debate.", "targetType": "noun"},
    {"type": "mc", "prompt": "That writer did not like the ___ in the newspaper, because it said that his book was boring.", "options": ["criticism", "approval", "slogan", "word"], "explanation": "A statement about what is bad is criticism."},
    {"type": "mc", "prompt": "If you ___ on paying for dinner, I will say thank you, but next time I will pay.", "options": ["insist", "dare", "whisper", "promise"], "explanation": "To say firmly that something must be done is to insist on it."},
    {"type": "mc", "prompt": "Her father is very ___ of her music, and he always says that it is too loud.", "options": ["critical", "brief", "honest", "sensitive"], "explanation": "Saying what is wrong with something is being critical of it."},
    {"type": "mc", "prompt": "I ___ that I did not take your phone, and I will say the same to the teacher.", "options": ["swear", "criticize", "inform", "demand"], "explanation": "To make a serious promise is to swear."},
    {"type": "mc", "prompt": "On the radio, the ___ for help reached thousands of people, and many came to look for the lost child.", "options": ["appeal", "debate", "emphasis", "opinion"], "explanation": "A strong request for help is an appeal.", "targetType": "noun"},
    {"type": "mc", "prompt": "Last week, the council did not ___ the plan, so the new road will not be built.", "options": ["approve", "reveal", "swear", "tell"], "explanation": "To agree that something can happen is to approve it."},
    {"type": "mc", "prompt": "Nobody would ___ to speak first, because the teacher looked very strict.", "options": ["dare", "declare", "insist", "support"], "explanation": "To be brave enough is to dare."}
  ],
  "B2|vocabulary|18|mc|hard": [
    {"type": "mc", "prompt": "Do not ___ that the shop is open on Sunday, because many shops close on that day.", "options": ["assume", "assure", "oppose", "discuss"], "explanation": "To think that something is true without checking is to assume it."},
    {"type": "mc", "prompt": "The company had to ___ that the phone had a problem and offered to give back the money.", "options": ["acknowledge", "convey", "pose", "suggest"], "explanation": "To accept that something is true is to acknowledge it."},
    {"type": "mc", "prompt": "She has no ___ of how much the concert tickets cost, because she never buys them.", "options": ["notion", "interpretation", "judgment", "message"], "explanation": "A small idea about something is a notion."},
    {"type": "mc", "prompt": "Many parents ___ the plan to close the school, and they wrote a letter to the mayor.", "options": ["oppose", "imply", "submit", "warn"], "explanation": "To disagree and try to stop something is to oppose it."},
    {"type": "mc", "prompt": "This film is very ___, because some people love it and others say it should be stopped.", "options": ["controversial", "rude", "concerned", "sincere"], "explanation": "Causing a lot of disagreement is controversial."},
    {"type": "mc", "prompt": "The mayor's ___ on the new airport is well known: he has said many times that he is against it.", "options": ["stance", "insight", "metaphor", "answer"], "explanation": "The opinion that a person has about a subject is a stance."},
    {"type": "mc", "prompt": "Next week, the teacher will ___ the main points of the lesson, so that students remember them.", "options": ["emphasize", "assure", "speculate", "imply"], "explanation": "To show that something is important is to emphasize it."},
    {"type": "mc", "prompt": "From the farmer's ___, the rain is good news, but the tourists do not like it.", "options": ["viewpoint", "insight", "interpretation", "message"], "explanation": "A particular way of thinking about something is a viewpoint."}
  ],
  "B2|vocabulary|18|mc|veryhard": [
    {"type": "mc", "prompt": "Each student can ___ this poem in a different way, because it has no clear meaning.", "options": ["interpret", "acknowledge", "oppose", "refuse"], "explanation": "To explain what something means is to interpret it."},
    {"type": "mc", "prompt": "When he says that he is \"fine\", his sad face seems to ___ the opposite.", "options": ["imply", "emphasize", "interpret", "accept"], "explanation": "To suggest without saying it is to imply."},
    {"type": "mc", "prompt": "Our old teacher gave us a clear ___ into how people lived in the past.", "options": ["insight", "assumption", "viewpoint", "speech"], "explanation": "A clear understanding of something is an insight into it."},
    {"type": "mc", "prompt": "A good song can ___ strong feelings, even if the listener does not know the words.", "options": ["convey", "acknowledge", "regard", "explain"], "explanation": "To let people know feelings is to convey them."},
    {"type": "mc", "prompt": "You must ___ your homework by email before midnight, or you will lose points.", "options": ["submit", "emphasize", "speculate", "say"], "explanation": "To give a document to someone to check is to submit it."},
    {"type": "mc", "prompt": "When the poet calls the sea \"a blue blanket\", that ___ makes us imagine a quiet bed.", "options": ["metaphor", "assumption", "excuse", "perspective"], "explanation": "Describing something as something else is a metaphor."},
    {"type": "mc", "prompt": "Before the operation, the doctor wanted to ___ the patient that it was safe.", "options": ["assure", "convey", "interpret", "shout"], "explanation": "To tell someone that things are fine is to assure him."},
    {"type": "mc", "prompt": "Reporters like to ___ about the winner, but nobody knows the result before the final.", "options": ["speculate", "acknowledge", "pose", "promise"], "explanation": "To guess without the facts is to speculate."}
  ],
  "B2|vocabulary|18|fill|easy": [
    {"type": "fill", "before": "Please ", "after": "  the school if your child is ill and cannot come to class.", "answer": "inform", "bank": ["inform", "assume", "oppose"], "explanation": "To tell someone about something is to inform him."},
    {"type": "fill", "before": "Her funny ", "after": "  made everybody in the room laugh, even the teacher.", "answer": "remark", "bank": ["remark", "debate", "emphasis"], "explanation": "A short comment is a remark.", "targetType": "noun"},
    {"type": "fill", "before": "After the test, the teacher gave each student some ", "after": "  on his or her writing.", "answer": "feedback", "bank": ["feedback", "remark", "slogan"], "explanation": "Comments about how well you did are feedback."},
    {"type": "fill", "before": "Do not use that angry ", "after": "  with your mother, because it hurts her feelings.", "answer": "tone", "bank": ["tone", "feedback", "notion"], "explanation": "The quality of a voice that shows a feeling is its tone."},
    {"type": "fill", "before": "He ", "after": "  told us about his trip, in only a few words.", "answer": "briefly", "bank": ["briefly", "deliberately", "desperately"], "explanation": "For a short time, or in a few words, is briefly."},
    {"type": "fill", "before": "Please ", "after": "  when you talk on the phone in the hospital, because other people are sleeping.", "answer": "whisper", "bank": ["whisper", "convey", "interpret"], "explanation": "To speak very quietly is to whisper.", "targetType": "verb"},
    {"type": "fill", "before": "A loud ", "after": "  for help came from the river, and two men ran to the water.", "answer": "cry", "bank": ["cry", "insight", "tone"], "explanation": "A loud shout is a cry."},
    {"type": "fill", "before": "The speaker gave a very ", "after": "  answer, only two words, and then he sat down.", "answer": "brief", "bank": ["brief", "critical", "convincing"], "explanation": "Lasting only a short time is brief."}
  ],
  "B2|vocabulary|18|fill|medium": [
    {"type": "fill", "before": "Your doctor said that there is no ", "after": "  about your health, because all tests were good.", "answer": "concern", "bank": ["concern", "controversy", "excuse"], "explanation": "A feeling of worry is concern.", "targetType": "noun"},
    {"type": "fill", "before": "At the end of the game, the referee will ", "after": "  the winner in front of everyone.", "answer": "declare", "bank": ["declare", "approve", "assure"], "explanation": "To say something in a clear way is to declare it."},
    {"type": "fill", "before": "This new law has caused a big ", "after": " in the country, and people have argued about it for weeks.", "answer": "controversy", "bank": ["controversy", "approval", "cry"], "explanation": "A lot of disagreement and anger is a controversy."},
    {"type": "fill", "before": "On Friday, the magazine will ", "after": "  the name of the winner, and until then it is a secret.", "answer": "reveal", "bank": ["reveal", "swear", "whisper"], "explanation": "To let people know a secret is to reveal it."},
    {"type": "fill", "before": "Our teacher put special ", "after": "  on the last word of the sentence by saying it louder.", "answer": "emphasis", "bank": ["emphasis", "appeal", "speculation"], "explanation": "Special importance given to something is emphasis."},
    {"type": "fill", "before": "At school, there was a long ", "after": "  about the idea of a longer lunch break, and many students joined in.", "answer": "debate", "bank": ["debate", "criticism", "metaphor"], "explanation": "A discussion with different opinions is a debate.", "targetType": "noun"},
    {"type": "fill", "before": "He felt hurt by the ", "after": " of his teacher, who had said that his work was careless.", "answer": "criticism", "bank": ["criticism", "recognition", "viewpoint"], "explanation": "A statement about what is bad is criticism."},
    {"type": "fill", "before": "If the waiter does not bring the right food, I will ", "after": "  that he take it back.", "answer": "insist", "bank": ["insist", "dare", "speculate"], "explanation": "To say firmly that something must be done is to insist."}
  ],
  "B2|vocabulary|18|fill|hard": [
    {"type": "fill", "before": "She has received public ", "after": " for her work with sick children, and a prize has been given to her.", "answer": "recognition", "bank": ["recognition", "criticism", "cry", "stance"], "explanation": "Praise or thanks for work is recognition."},
    {"type": "fill", "before": "Traveling to other countries gave me a new ", "after": "  on my own life.", "answer": "perspective", "bank": ["perspective", "assumption", "recognition", "speech"], "explanation": "A way of thinking about something is a perspective."},
    {"type": "fill", "before": "It is easy to ", "after": "  other people, but it is harder to find a better way.", "answer": "criticize", "bank": ["criticize", "assume", "imply", "ask"], "explanation": "To say what is wrong with someone is to criticize."},
    {"type": "fill", "before": "The judge's ", "after": "  was fair, and both sides accepted the decision of the court.", "answer": "judgment", "bank": ["judgment", "criticism", "speculation", "stance"], "explanation": "A decision after thinking is a judgment."},
    {"type": "fill", "before": "It is a wrong ", "after": "  that all old people dislike new technology, because many love it.", "answer": "assumption", "bank": ["assumption", "insight", "question", "concern"], "explanation": "Something that you think without checking is an assumption."},
    {"type": "fill", "before": "You have been working all day without lunch, so I ", "after": " that you are hungry.", "answer": "assume", "bank": ["assume", "address", "regard", "submit"], "explanation": "To think that something is true is to assume it."},
    {"type": "fill", "before": "Having heard the facts, the mayor was ready to ", "after": " his mistake and say sorry.", "answer": "acknowledge", "bank": ["acknowledge", "emphasize", "scream", "submit"], "explanation": "To admit that something is true is to acknowledge it."},
    {"type": "fill", "before": "The ", "after": "  that money makes people happy is not always true, and many studies show it.", "answer": "notion", "bank": ["notion", "recognition", "concern", "criticism"], "explanation": "An idea or a belief about something is a notion."}
  ],
  "B2|vocabulary|18|fill|veryhard": [
    {"type": "fill", "before": "A very clever student can ", "after": "  a question that even the teacher cannot answer.", "answer": "pose", "bank": ["pose", "imply", "regard", "assume"], "explanation": "To ask a question is to pose it."},
    {"type": "fill", "before": "Many people ", "after": "  him as a hero, because he saved three children from the water.", "answer": "regard", "bank": ["regard", "criticize", "speculate", "say"], "explanation": "To think of someone in a certain way is to regard him so.", "targetType": "verb"},
    {"type": "fill", "before": "Every reader has a different ", "after": "  of this poem, so there is no right answer.", "answer": "interpretation", "bank": ["interpretation", "judgment", "viewpoint", "report"], "explanation": "An explanation of what something means is an interpretation."},
    {"type": "fill", "before": "There is a lot of ", "after": "  about who will be the next coach, but nothing is certain.", "answer": "speculation", "bank": ["speculation", "metaphor", "stance", "question"], "explanation": "Guessing without the facts is speculation."},
    {"type": "fill", "before": "Can you ", "after": "  this sign for me? I do not understand what the symbol means.", "answer": "interpret", "bank": ["interpret", "criticize", "pose", "refuse"], "explanation": "To explain what a sign means is to interpret it."},
    {"type": "fill", "before": "I have been working every day, even on Sundays, so do not ", "after": " that I am lazy.", "answer": "imply", "bank": ["imply", "oppose", "regard", "talk"], "explanation": "To suggest something without saying it is to imply it."},
    {"type": "fill", "before": "Her book gives a lot of ", "after": "  into the life of poor families a hundred years ago.", "answer": "insight", "bank": ["insight", "assumption", "perspective", "idea"], "explanation": "A clear understanding of something is an insight into it."},
    {"type": "fill", "before": "It is hard to ", "after": "  the beauty of the mountains in words, so you must see them yourself.", "answer": "convey", "bank": ["convey", "acknowledge", "assume", "argue"], "explanation": "To let people know a feeling is to convey it."}
  ],
  "B2|vocabulary|18|tf|easy": [
    {"type": "tf", "prompt": "To address a crowd means to speak to a group of people.", "answer": true, "target": "address", "explanation": "To address is to speak to a group."},
    {"type": "tf", "prompt": "An excuse is a gift that you give to your teacher on her birthday.", "answer": false, "target": "excuse", "explanation": "An excuse is a reason for a mistake.", "targetType": "noun"},
    {"type": "tf", "prompt": "Posters often have a slogan, which is a short phrase that people remember.", "answer": true, "target": "slogan", "explanation": "A slogan is a short phrase."},
    {"type": "tf", "prompt": "Approval means that you are very angry and do not agree.", "answer": false, "target": "approval", "explanation": "Approval means agreeing."},
    {"type": "tf", "prompt": "When people scream, they shout loudly in a high voice.", "answer": true, "target": "scream", "explanation": "To scream is to shout in a high voice.", "targetType": "verb"},
    {"type": "tf", "prompt": "To inform someone means to hide something from that person.", "answer": false, "target": "inform", "explanation": "To inform is to tell."},
    {"type": "tf", "prompt": "A remark is a short comment that you say about something.", "answer": true, "target": "remark", "explanation": "A remark is a short comment.", "targetType": "noun"},
    {"type": "tf", "prompt": "Feedback is the money that a teacher gets for each lesson.", "answer": false, "target": "feedback", "explanation": "Feedback is comments about your work."}
  ],
  "B2|vocabulary|18|tf|medium": [
    {"type": "tf", "prompt": "A critical person only says nice things about everything.", "answer": false, "target": "critical", "explanation": "A critical person says what is wrong."},
    {"type": "tf", "prompt": "When you swear that something is true, you make a serious promise.", "answer": true, "target": "swear", "explanation": "To swear is to make a serious promise."},
    {"type": "tf", "prompt": "People make an appeal to ask strongly for help, money or support.", "answer": true, "target": "appeal", "explanation": "An appeal is a strong request.", "targetType": "noun"},
    {"type": "tf", "prompt": "To approve a plan means to say that it must stop at once.", "answer": false, "target": "approve", "explanation": "To approve is to agree."},
    {"type": "tf", "prompt": "If you dare to do something, you are brave enough to do it.", "answer": true, "target": "dare", "explanation": "To dare is to be brave enough."},
    {"type": "tf", "prompt": "Concern is the feeling that you have when everything is perfect.", "answer": false, "target": "concern", "explanation": "Concern is a feeling of worry.", "targetType": "noun"},
    {"type": "tf", "prompt": "To declare something means to say it in a clear and official way.", "answer": true, "target": "declare", "explanation": "To declare is to say clearly."},
    {"type": "tf", "prompt": "In a controversy, people agree and say nothing.", "answer": false, "target": "controversy", "explanation": "A controversy is a lot of disagreement."}
  ],
  "B2|vocabulary|18|tf|hard": [
    {"type": "tf", "prompt": "If you oppose a plan, you disagree with it and want to stop it.", "answer": true, "target": "oppose", "explanation": "To oppose is to disagree and try to stop."},
    {"type": "tf", "prompt": "A controversial idea is one that everybody agrees about.", "answer": false, "target": "controversial", "explanation": "Controversial causes disagreement."},
    {"type": "tf", "prompt": "Your stance on a subject is the opinion that you show in public.", "answer": true, "target": "stance", "explanation": "A stance is an opinion that you show in public."},
    {"type": "tf", "prompt": "To emphasize a word means to say it very quietly so that nobody hears it.", "answer": false, "target": "emphasize", "explanation": "To emphasize is to show importance."},
    {"type": "tf", "prompt": "A viewpoint is a particular way of thinking about something.", "answer": true, "target": "viewpoint", "explanation": "A viewpoint is a way of thinking."},
    {"type": "tf", "prompt": "Recognition is the money that a company must pay to the government.", "answer": false, "target": "recognition", "explanation": "Recognition is praise or thanks."},
    {"type": "tf", "prompt": "Perspective means a way of thinking about something.", "answer": true, "target": "perspective", "explanation": "A perspective is a way of thinking."},
    {"type": "tf", "prompt": "To criticize someone means to say only good things about that person.", "answer": false, "target": "criticize", "explanation": "To criticize is to say what is wrong."}
  ],
  "B2|vocabulary|18|tf|veryhard": [
    {"type": "tf", "prompt": "To submit a paper means to give it to a person so that he can check it.", "answer": true, "target": "submit", "explanation": "To submit is to hand in for checking."},
    {"type": "tf", "prompt": "A metaphor is a long list of numbers on a bank card.", "answer": false, "target": "metaphor", "explanation": "A metaphor describes something as something else."},
    {"type": "tf", "prompt": "When you assure someone, you tell him that everything is fine so that he does not worry.", "answer": true, "target": "assure", "explanation": "To assure is to calm someone with a promise."},
    {"type": "tf", "prompt": "Someone who speculates knows every fact before speaking.", "answer": false, "target": "speculate", "explanation": "To speculate is to guess."},
    {"type": "tf", "prompt": "To pose a question means to ask it.", "answer": true, "target": "pose", "explanation": "To pose a question is to ask it."},
    {"type": "tf", "prompt": "If you regard someone as a friend, you stop talking to that person.", "answer": false, "target": "regard", "explanation": "To regard is to think of someone in a way.", "targetType": "verb"},
    {"type": "tf", "prompt": "An interpretation is an explanation of what something means.", "answer": true, "target": "interpretation", "explanation": "An interpretation explains a meaning."},
    {"type": "tf", "prompt": "Speculation is a loud noise that a machine makes.", "answer": false, "target": "speculation", "explanation": "Speculation is guessing."}
  ],
  "B2|vocabulary|18|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "whisper", "right": "to talk very quietly so that only one person hears you", "type": "verb"}, {"left": "tone", "right": "the way a voice sounds that shows if you are angry or kind"}, {"left": "cry", "right": "a loud shout, such as one for help"}, {"left": "briefly", "right": "for only a minute or in a few words"}], "explanation": "When the baby gives a cry, her mother will stay briefly and whisper in a soft tone."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "brief", "right": "very short, such as a short visit"}, {"left": "address", "right": "to speak to a crowd or to a group of people"}, {"left": "excuse", "right": "the reason you give when you are late", "type": "noun"}, {"left": "slogan", "right": "a short sentence on a poster that people remember"}], "explanation": "The mayor began to address the crowd with a brief excuse for being late, and he ended with his new slogan."}
  ],
  "B2|vocabulary|18|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "debate", "right": "a discussion on TV where two sides give their opinions", "type": "noun"}, {"left": "criticism", "right": "words that say what someone did badly"}, {"left": "insist", "right": "to keep saying that you want something, and not to change your mind"}, {"left": "swear", "right": "to promise something seriously, with your hand up"}], "explanation": "In the debate, I heard him swear that he would insist on his plan, even after all the criticism."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "reveal", "right": "to show a secret"}, {"left": "emphasis", "right": "extra importance on a word or an idea, by saying it louder"}, {"left": "critical", "right": "quick to say what is wrong with something"}, {"left": "appeal", "right": "a request to the public for help, such as for money", "type": "noun"}], "explanation": "A critical report may reveal problems, so the club will put emphasis on safety in its appeal for money."}
  ],
  "B2|vocabulary|18|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "notion", "right": "a small idea in your mind about how something is"}, {"left": "oppose", "right": "to say no to a plan and work against it"}, {"left": "controversial", "right": "making some people angry and others happy, so that they argue"}, {"left": "assume", "right": "to think that something must be so, although you have no proof"}], "explanation": "Many people oppose the controversial notion, and I assume the vote will fail."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "judgment", "right": "a decision about what is right after thinking"}, {"left": "assumption", "right": "something you believe is true but did not check"}, {"left": "acknowledge", "right": "to say that you accept something, such as a mistake"}, {"left": "stance", "right": "the opinion that a person shows in public"}], "explanation": "The mayor will acknowledge that his judgment was based on a wrong assumption, and he will change his stance."}
  ],
  "B2|vocabulary|18|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "interpret", "right": "to explain what a poem or a dream means"}, {"left": "metaphor", "right": "a phrase such as \"time is money\", which describes one thing as another"}, {"left": "insight", "right": "a sudden clear understanding of how something works"}, {"left": "convey", "right": "to pass an idea or a feeling to another person, for example with music"}], "explanation": "A good reader can interpret the metaphor with insight and see what the poet wants to convey."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "imply", "right": "to show what you mean without saying it in words"}, {"left": "submit", "right": "to give your work to a teacher or a boss so that they can check it"}, {"left": "assure", "right": "to promise someone that everything is fine"}, {"left": "speculate", "right": "to guess about what may happen"}], "explanation": "I can only speculate about what you imply, so please submit a clear plan and assure me that it is ready."}
  ]
});
