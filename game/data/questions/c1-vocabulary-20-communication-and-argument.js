/* Questions: C1 Vocabulary, theme 20 Communication and Argument (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|20|mc|easy": [
    {"type": "mc", "prompt": "Every member of the club has some ___ in how the money is spent.", "options": ["say", "hint", "plea", "compromise"], "explanation": "To have a say is to take part in a decision."},
    {"type": "mc", "prompt": "Please do not ___ at me; I can hear you very well.", "options": ["yell", "counter", "dictate", "disclose"], "explanation": "To yell is to shout."},
    {"type": "mc", "prompt": "My only ___ to the plan is that it costs too much.", "options": ["objection", "compromise", "rumor", "testimony"], "explanation": "An objection is a reason against something."},
    {"type": "mc", "prompt": "Calling him a fool in front of everyone was a terrible ___.", "options": ["insult", "logic", "testimony", "confirmation"], "explanation": "Rude words like that are an insult.", "targetType": "noun"},
    {"type": "mc", "prompt": "The jury listened carefully to the ___ of the old man who saw the accident.", "options": ["testimony", "insult", "say", "hint"], "explanation": "Testimony is what a witness says."},
    {"type": "mc", "prompt": "The company tried to ___ the criticism by showing its own research.", "options": ["counter", "applaud", "notify", "boast"], "explanation": "To counter is to argue against."},
    {"type": "mc", "prompt": "People repeat the ___ that the school will close, but nobody knows if it is true.", "options": ["rumor", "consent", "plea", "objection"], "explanation": "A rumor may not be true."},
    {"type": "mc", "prompt": "Doctors need your written ___ before they can operate.", "options": ["consent", "rumor", "hint", "objection"], "explanation": "Consent is permission.", "targetType": "noun"}
  ],
  "C1|vocabulary|20|mc|medium": [
    {"type": "mc", "prompt": "At the wedding, the two of them ___ to stay together for the rest of their lives.", "options": ["vow", "condemn", "recount", "nod"], "explanation": "To vow is to promise seriously."},
    {"type": "mc", "prompt": "The dentist's office sent me the usual ___ the day before my appointment.", "options": ["reminder", "denial", "clarity", "dispute"], "explanation": "A reminder helps you not to forget."},
    {"type": "mc", "prompt": "We collected five hundred names for our ___ to save the old library.", "options": ["petition", "reminder", "declaration", "rejection"], "explanation": "People sign a petition to ask for something."},
    {"type": "mc", "prompt": "In spite of his strong ___, the police still believed that he had been there.", "options": ["denial", "memo", "petition", "advocate"], "explanation": "A denial says that something is not true."},
    {"type": "mc", "prompt": "The manager sent out one ___ to all staff about the new working hours.", "options": ["memo", "denial", "clarity", "advocate"], "explanation": "A memo is an office message."},
    {"type": "mc", "prompt": "His answer was so ___ that nobody could tell whether he meant yes or no.", "options": ["vague", "vocal", "verbal", "explicit"], "explanation": "Vague means not clear."},
    {"type": "mc", "prompt": "She has become the most ___ critic of the plan and speaks at every meeting.", "options": ["vocal", "verbal", "straightforward", "explicit"], "explanation": "Vocal means speaking out."},
    {"type": "mc", "prompt": "The two farmers have had a long ___ about who owns the narrow path.", "options": ["dispute", "reminder", "declaration", "petition"], "explanation": "A dispute is a disagreement.", "targetType": "noun"}
  ],
  "C1|vocabulary|20|mc|hard": [
    {"type": "mc", "prompt": "The manager likes to ___ his letters while his assistant types them.", "options": ["dictate", "denounce", "concede", "proclaim"], "explanation": "To dictate is to speak words to be written."},
    {"type": "mc", "prompt": "The company refused to ___ how much it paid its directors.", "options": ["disclose", "reassure", "inquire", "dictate"], "explanation": "To disclose is to make something known."},
    {"type": "mc", "prompt": "The nurse tried to ___ the worried parents that their baby was healthy.", "options": ["reassure", "disclose", "conceive", "concede"], "explanation": "To reassure is to calm someone."},
    {"type": "mc", "prompt": "It is hard to ___ of a world without computers.", "options": ["conceive", "reassure", "denounce", "proclaim"], "explanation": "To conceive of something is to imagine it."},
    {"type": "mc", "prompt": "I am writing to ___ about the courses that your school offers in summer.", "options": ["inquire", "dictate", "conceive", "denounce"], "explanation": "To inquire is to ask."},
    {"type": "mc", "prompt": "His ___ to wear a helmet cost him his place in the race.", "options": ["refusal", "commentary", "disclosure", "justification"], "explanation": "A refusal is saying no."},
    {"type": "mc", "prompt": "The last date for the ___ of your essays is Friday.", "options": ["submission", "analogy", "consensus", "endorsement"], "explanation": "Submission means handing in."},
    {"type": "mc", "prompt": "The TV ___ on the final was so lively that I enjoyed the match even more.", "options": ["commentary", "disclosure", "justification", "endorsement"], "explanation": "Commentary is spoken description."}
  ],
  "C1|vocabulary|20|mc|veryhard": [
    {"type": "mc", "prompt": "Their ___ sounded attractive: we would share the costs and the profits equally.", "options": ["proposition", "notification", "query", "contention"], "explanation": "A proposition is an offer or plan."},
    {"type": "mc", "prompt": "Good leaders can ___ their ideas so clearly that everyone understands them.", "options": ["articulate", "correspond", "endorse", "formulate"], "explanation": "To articulate is to express clearly."},
    {"type": "mc", "prompt": "Several famous doctors agreed to ___ the health campaign.", "options": ["endorse", "correspond", "recount", "articulate"], "explanation": "To endorse is to support in public."},
    {"type": "mc", "prompt": "The accused may ___ the right to remain silent.", "options": ["invoke", "articulate", "formulate", "yell"], "explanation": "To invoke is to use a right or law."},
    {"type": "mc", "prompt": "The advertisement was ___: the low price was only for the first month.", "options": ["misleading", "oral", "straightforward", "explicit"], "explanation": "Misleading means giving a wrong idea."},
    {"type": "mc", "prompt": "Some historians ___ that the war could have been avoided.", "options": ["contend", "correspond", "articulate", "invoke"], "explanation": "To contend is to argue."},
    {"type": "mc", "prompt": "The witness continued to ___ that she had seen the car leave at ten.", "options": ["assert", "recount", "formulate", "endorse"], "explanation": "To assert is to say firmly."},
    {"type": "mc", "prompt": "Behind all the fine ___, the government has done very little to help the poor.", "options": ["rhetoric", "notification", "query", "critique"], "explanation": "Rhetoric is impressive but empty talk."}
  ],
  "C1|vocabulary|20|fill|easy": [
    {"type": "fill", "before": "If you follow the ", "after": " of the argument, you must agree with the last point.", "answer": "logic", "bank": ["logic", "consent", "confirmation"], "explanation": "Logic is clear reasoning."},
    {"type": "fill", "before": "We found the right ", "after": ": we will paint the room green, not white or blue.", "answer": "compromise", "bank": ["compromise", "hint", "rumor"], "explanation": "Each side gives up something.", "targetType": "noun"},
    {"type": "fill", "before": "She gave me one small ", "after": " about my present, but she would not tell me what it was.", "answer": "hint", "bank": ["hint", "logic", "compromise"], "explanation": "A hint is a small clue.", "targetType": "noun"},
    {"type": "fill", "before": "The mother made an emotional ", "after": " for help in finding her son.", "answer": "plea", "bank": ["plea", "logic", "confirmation"], "explanation": "A plea is a strong request."},
    {"type": "fill", "before": "The bank will ", "after": " you by letter if anything changes.", "answer": "notify", "bank": ["notify", "boast", "counter"], "explanation": "To notify is to tell in a formal way."},
    {"type": "fill", "before": "We are still waiting for ", "after": " that our flights are booked.", "answer": "confirmation", "bank": ["confirmation", "insult", "say"], "explanation": "Confirmation makes something certain."},
    {"type": "fill", "before": "When I asked if she was ready, she only began to ", "after": ".", "answer": "nod", "bank": ["nod", "yell", "formulate"], "explanation": "To nod is to say yes with your head."},
    {"type": "fill", "before": "The audience stood up to ", "after": " the young dancers.", "answer": "applaud", "bank": ["applaud", "notify", "nod"], "explanation": "To applaud is to show that you liked it."}
  ],
  "C1|vocabulary|20|fill|medium": [
    {"type": "fill", "before": "As a busy ", "after": " of clean water, he travels to many countries.", "answer": "advocate", "bank": ["advocate", "reminder", "dispute"], "explanation": "An advocate openly supports a cause.", "targetType": "noun"},
    {"type": "fill", "before": "The leaders signed the ", "after": " that promised peace between the two states.", "answer": "declaration", "bank": ["declaration", "clarity", "denial"], "explanation": "A declaration is a formal statement."},
    {"type": "fill", "before": "Students must pass both a written and one ", "after": " exam in French.", "answer": "oral", "bank": ["oral", "vague", "misleading"], "explanation": "Oral means spoken."},
    {"type": "fill", "before": "People who fish often ", "after": " the size of the fish they nearly got.", "answer": "exaggerate", "bank": ["exaggerate", "notify", "inquire"], "explanation": "To exaggerate is to make something seem bigger."},
    {"type": "fill", "before": "The teacher explained the rule with such ", "after": " that nobody had a question.", "answer": "clarity", "bank": ["clarity", "memo", "petition"], "explanation": "Clarity means being clear."},
    {"type": "fill", "before": "Setting up the printer was quite ", "after": ": just three easy steps.", "answer": "straightforward", "bank": ["straightforward", "vague", "vocal"], "explanation": "Straightforward means simple."},
    {"type": "fill", "before": "After many ", "after": " letters from companies, her book was finally printed.", "answer": "rejection", "bank": ["rejection", "memo", "advocate"], "explanation": "A rejection is a refusal to accept."},
    {"type": "fill", "before": "Many countries were quick to ", "after": " the cruel attack.", "answer": "condemn", "bank": ["condemn", "exaggerate", "nod"], "explanation": "To condemn is to say that something is wrong."}
  ],
  "C1|vocabulary|20|fill|hard": [
    {"type": "fill", "before": "The ", "after": " of the secret report caused a political storm.", "answer": "disclosure", "bank": ["disclosure", "consensus", "commentary", "refusal"], "explanation": "Disclosure makes secrets known."},
    {"type": "fill", "before": "After hours of talks, the committee finally reached full ", "after": ".", "answer": "consensus", "bank": ["consensus", "disclosure", "refusal", "submission"], "explanation": "When all of a group agree, they have a consensus."},
    {"type": "fill", "before": "The new government wants to ", "after": " a day of national celebration.", "answer": "proclaim", "bank": ["proclaim", "inquire", "conceive", "concede"], "explanation": "To proclaim is to announce in public."},
    {"type": "fill", "before": "The product sold well after the ", "after": " of a famous athlete.", "answer": "endorsement", "bank": ["endorsement", "analogy", "refusal", "submission"], "explanation": "An endorsement is public support."},
    {"type": "fill", "before": "To explain how the brain works, the professor used the ", "after": " of a computer.", "answer": "analogy", "bank": ["analogy", "endorsement", "submission", "commentary"], "explanation": "An analogy is a comparison."},
    {"type": "fill", "before": "In the end, even his critics had to ", "after": " that he was right.", "answer": "concede", "bank": ["concede", "reassure", "proclaim", "nod"], "explanation": "To concede is to admit."},
    {"type": "fill", "before": "I gave ", "after": " instructions, so there can be no confusion.", "answer": "explicit", "bank": ["explicit", "oral", "misleading", "verbal"], "explanation": "Explicit means very clear."},
    {"type": "fill", "before": "Several leaders stood up to ", "after": " the violence in strong words.", "answer": "denounce", "bank": ["denounce", "dictate", "concede", "disclose"], "explanation": "To denounce is to criticize in public."}
  ],
  "C1|vocabulary|20|fill|veryhard": [
    {"type": "fill", "before": "You will receive an email ", "after": " when your order is ready.", "answer": "notification", "bank": ["notification", "contention", "proposition", "assertion"], "explanation": "A notification is a short message."},
    {"type": "fill", "before": "The professor wrote a sharp ", "after": " of the new theory.", "answer": "critique", "bank": ["critique", "query", "proposition", "rhetoric"], "explanation": "A critique judges a work."},
    {"type": "fill", "before": "For twenty years the two writers used to ", "after": " by letter.", "answer": "correspond", "bank": ["correspond", "recount", "endorse", "invoke"], "explanation": "To correspond is to write to each other."},
    {"type": "fill", "before": "The old sailor loved to ", "after": " his adventures at sea.", "answer": "recount", "bank": ["recount", "invoke", "assert", "contend"], "explanation": "To recount is to tell a story."},
    {"type": "fill", "before": "It is my ", "after": " that children learn best through play.", "answer": "contention", "bank": ["contention", "notification", "discourse", "rhetoric"], "explanation": "A contention is an opinion you argue for."},
    {"type": "fill", "before": "The book has changed the public ", "after": " on mental health.", "answer": "discourse", "bank": ["discourse", "assertion", "contention", "critique"], "explanation": "Discourse is serious discussion."},
    {"type": "fill", "before": "Please send any ", "after": " about your bill to our office.", "answer": "query", "bank": ["query", "discourse", "rhetoric", "proposition"], "explanation": "A query is a question."},
    {"type": "fill", "before": "We need to ", "after": " a plan before the meeting on Monday.", "answer": "formulate", "bank": ["formulate", "endorse", "assert", "contend"], "explanation": "To formulate is to prepare carefully."}
  ],
  "C1|vocabulary|20|tf|easy": [
    {"type": "tf", "prompt": "To boast is to talk about how great you are or what you have.", "answer": true, "target": "boast", "explanation": "Boasting is showing off."},
    {"type": "tf", "prompt": "If you have a say in something, your opinion counts.", "answer": true, "target": "say", "explanation": "You share in the decision."},
    {"type": "tf", "prompt": "People yell when they want to speak very quietly.", "answer": false, "target": "yell", "explanation": "Yelling is very loud."},
    {"type": "tf", "prompt": "An objection shows that you fully agree.", "answer": false, "target": "objection", "explanation": "An objection is against something."},
    {"type": "tf", "prompt": "An insult is a kind word that makes people happy.", "answer": false, "target": "insult", "explanation": "An insult hurts.", "targetType": "noun"},
    {"type": "tf", "prompt": "Testimony can be heard in a court of law.", "answer": true, "target": "testimony", "explanation": "Witnesses give it."},
    {"type": "tf", "prompt": "To counter an idea is to support it completely.", "answer": false, "target": "counter", "explanation": "To counter is to argue against."},
    {"type": "tf", "prompt": "A rumor can spread quickly, even when it is false.", "answer": true, "target": "rumor", "explanation": "People pass it on."}
  ],
  "C1|vocabulary|20|tf|medium": [
    {"type": "tf", "prompt": "A verbal agreement is made with words, but it may not be written down.", "answer": true, "target": "verbal", "explanation": "Verbal means in words."},
    {"type": "tf", "prompt": "To vow something is to say it as a joke.", "answer": false, "target": "vow", "explanation": "To vow is to promise seriously."},
    {"type": "tf", "prompt": "A reminder helps you remember something.", "answer": true, "target": "reminder", "explanation": "That is its purpose."},
    {"type": "tf", "prompt": "A petition is usually signed by people who want a change.", "answer": true, "target": "petition", "explanation": "They ask for something."},
    {"type": "tf", "prompt": "A denial means admitting that the story is true.", "answer": false, "target": "denial", "explanation": "A denial says it is not true."},
    {"type": "tf", "prompt": "A memo is a long novel that people read on holiday.", "answer": false, "target": "memo", "explanation": "People at work send a memo as a short message."},
    {"type": "tf", "prompt": "Vague directions tell you exactly where to go.", "answer": false, "target": "vague", "explanation": "Vague means not exact."},
    {"type": "tf", "prompt": "A vocal person often shares opinions openly.", "answer": true, "target": "vocal", "explanation": "Vocal people speak out."}
  ],
  "C1|vocabulary|20|tf|hard": [
    {"type": "tf", "prompt": "A justification explains why something was the right thing to do.", "answer": true, "target": "justification", "explanation": "It gives a reason."},
    {"type": "tf", "prompt": "To dictate a letter is to copy it by hand from a book.", "answer": false, "target": "dictate", "explanation": "To dictate is to say it for another to write."},
    {"type": "tf", "prompt": "To disclose a fact is to check that it is true.", "answer": false, "target": "disclose", "explanation": "To disclose is to reveal."},
    {"type": "tf", "prompt": "To reassure someone is to promise that person some money.", "answer": false, "target": "reassure", "explanation": "Reassuring calms people."},
    {"type": "tf", "prompt": "To conceive a plan is to think it up.", "answer": true, "target": "conceive", "explanation": "The idea is born."},
    {"type": "tf", "prompt": "You inquire when you want to find something out.", "answer": true, "target": "inquire", "explanation": "To inquire is to ask."},
    {"type": "tf", "prompt": "A refusal is a delay before an answer is given.", "answer": false, "target": "refusal", "explanation": "A refusal is a no."},
    {"type": "tf", "prompt": "The submission of a form is the act of handing it in.", "answer": true, "target": "submission", "explanation": "You give it to someone."}
  ],
  "C1|vocabulary|20|tf|veryhard": [
    {"type": "tf", "prompt": "An assertion is a firm statement.", "answer": true, "target": "assertion", "explanation": "It says that something is so."},
    {"type": "tf", "prompt": "A proposition is something offered for others to think about.", "answer": true, "target": "proposition", "explanation": "It is a proposal."},
    {"type": "tf", "prompt": "An articulate speaker is one who talks for a very long time.", "answer": false, "target": "articulate", "explanation": "An articulate person speaks clearly."},
    {"type": "tf", "prompt": "To endorse a plan is to write it for the first time.", "answer": false, "target": "endorse", "explanation": "To endorse is to support."},
    {"type": "tf", "prompt": "To invoke a rule is to mention it to support your case.", "answer": true, "target": "invoke", "explanation": "You rely on it."},
    {"type": "tf", "prompt": "A misleading map is one that is old and hard to open.", "answer": false, "target": "misleading", "explanation": "Misleading things give a wrong idea."},
    {"type": "tf", "prompt": "To contend that something is true is to argue for it.", "answer": true, "target": "contend", "explanation": "It is an argument."},
    {"type": "tf", "prompt": "To assert your rights is to ask a lawyer to explain them.", "answer": false, "target": "assert", "explanation": "To assert is to claim firmly."}
  ],
  "C1|vocabulary|20|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "consent", "right": "a yes that a parent signs before a school trip", "type": "noun"}, {"left": "logic", "right": "step by step reasoning that makes sense"}, {"left": "compromise", "right": "meeting in the middle", "type": "noun"}, {"left": "hint", "right": "a small clue about a surprise", "type": "noun"}], "explanation": "Both sides saw the logic of a compromise. Still, the mayor gave a hint that he would need the council's consent."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "plea", "right": "begging for help for the victims"}, {"left": "notify", "right": "to send an official letter about a change"}, {"left": "confirmation", "right": "the email that says your room is booked"}, {"left": "nod", "right": "to agree without saying a word"}], "explanation": "After her plea, the police promised to notify the family. A confirmation came soon, and the father could only nod."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "applaud", "right": "to use your hands to show that a concert was great"}, {"left": "boast", "right": "to keep saying how rich you are"}, {"left": "say", "right": "a voice in how things are decided"}, {"left": "yell", "right": "what fans do when their team scores"}], "explanation": "The crowd began to applaud and yell. The captain did not boast; he said that every player had a say."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "objection", "right": "a lawyer stands up to protest"}, {"left": "insult", "right": "calling someone a fool", "type": "noun"}, {"left": "testimony", "right": "the words of a witness"}, {"left": "counter", "right": "to reply to a claim with a better argument"}], "explanation": "The lawyer made an objection when the testimony turned into an insult, and then tried to counter the story."}
  ],
  "C1|vocabulary|20|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "dispute", "right": "neighbors argue over a fence", "type": "noun"}, {"left": "advocate", "right": "a voice for the rights of animals", "type": "noun"}, {"left": "declaration", "right": "a public statement of independence"}, {"left": "oral", "right": "like a test where you answer out loud"}], "explanation": "An advocate for the workers helped to end the dispute. First came an oral promise, then a written declaration."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "exaggerate", "right": "to say the fish was as long as a car"}, {"left": "clarity", "right": "why a good map is easy to read"}, {"left": "straightforward", "right": "like a recipe with three easy steps"}, {"left": "rejection", "right": "a letter that says your story will not be printed"}], "explanation": "I do not want to exaggerate, but the clarity of her letter was amazing: a straightforward rejection in two lines."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "condemn", "right": "to call an attack a terrible wrong"}, {"left": "verbal", "right": "a promise made only in words"}, {"left": "vow", "right": "to promise with your heart, as at a wedding"}, {"left": "reminder", "right": "a second note about a bill you have not paid"}], "explanation": "The club decided to condemn verbal abuse, and each of us had to vow to respect the others. A poster serves as a reminder."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "petition", "right": "a list of names asking for a new park"}, {"left": "denial", "right": "the answer I did not do it"}, {"left": "memo", "right": "a note from the boss to the whole staff"}, {"left": "vague", "right": "like an answer such as maybe, sometime"}], "explanation": "The petition asked for the facts, but the memo from the company was only a vague denial."}
  ],
  "C1|vocabulary|20|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "commentary", "right": "the voice over a live match"}, {"left": "disclosure", "right": "the moment hidden papers are made public"}, {"left": "consensus", "right": "when the whole team finally agrees"}, {"left": "proclaim", "right": "to announce a new king to the crowd"}], "explanation": "After the disclosure, the TV commentary spoke of a new consensus, and the mayor was quick to proclaim a change."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "endorsement", "right": "a star's public support for a product"}, {"left": "analogy", "right": "saying the heart is like a pump"}, {"left": "concede", "right": "to admit that the other side had a point"}, {"left": "explicit", "right": "like instructions that leave no doubt"}], "explanation": "The speaker gave an explicit endorsement. With an analogy, she made her opponent concede a point."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "denounce", "right": "to attack a policy in a public speech"}, {"left": "justification", "right": "why the extra cost was needed"}, {"left": "dictate", "right": "to speak a letter while someone types"}, {"left": "disclose", "right": "to reveal a secret deal"}], "explanation": "He began to dictate a speech to denounce the fees. The school must disclose its justification."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "reassure", "right": "to tell a nervous patient that everything is fine"}, {"left": "conceive", "right": "to have the first idea for an invention"}, {"left": "inquire", "right": "to call and ask about ticket prices"}, {"left": "refusal", "right": "saying no"}], "explanation": "When parents inquire, try to reassure them. It is hard to conceive of parents who are happy with a refusal to answer."}
  ],
  "C1|vocabulary|20|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "rhetoric", "right": "grand speeches with little action"}, {"left": "notification", "right": "the sound that says a package has arrived"}, {"left": "critique", "right": "an expert's view of a new play"}, {"left": "correspond", "right": "two friends who write for years"}], "explanation": "A critique of the leader's rhetoric reached me as a notification from a friend with whom I correspond."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "recount", "right": "to tell how the journey went"}, {"left": "contention", "right": "the point a writer tries to prove"}, {"left": "discourse", "right": "the way a society talks about a topic"}, {"left": "query", "right": "a question sent to the help desk"}], "explanation": "Her contention is that public discourse needs real stories. To answer one query, she began to recount her own."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "formulate", "right": "to work out a strategy"}, {"left": "assertion", "right": "a claim stated as fact"}, {"left": "proposition", "right": "an offer put on the table"}, {"left": "articulate", "right": "to put a difficult feeling into words"}], "explanation": "It takes skill to formulate a proposition and articulate it without one empty assertion."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "endorse", "right": "to back a candidate in public"}, {"left": "invoke", "right": "to quote a law in your defense"}, {"left": "misleading", "right": "like a label that says fresh on old food"}, {"left": "contend", "right": "to argue in court that the sign was hidden"}], "explanation": "Lawyers contend that the advertisement was misleading. They invoke a new law that the judge may endorse."}
  ]
});
