/* Questions: C1 Vocabulary, theme 1 Feelings and Reactions (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|1|mc|easy": [
    {"type": "mc", "prompt": "My grandmother was ___ to see us and gave each of us a big hug at the door.", "options": ["delighted", "encouraging", "frustrating", "awkward"], "explanation": "Someone who is very pleased is delighted."},
    {"type": "mc", "prompt": "After an hour of trying to open the lock, Ben felt ___ and kicked the door.", "options": ["frustrated", "frustrating", "delighted", "thrilled"], "explanation": "You feel frustrated when you cannot do what you want."},
    {"type": "mc", "prompt": "The team is still ___ that it can win, because there is one more game to play.", "options": ["hopeful", "delighted", "disturbing", "cautious"], "explanation": "Believing that something good may happen makes people hopeful."},
    {"type": "mc", "prompt": "The little girl showed her ___ for the old dog by hugging it every morning.", "options": ["affection", "hatred", "optimism", "restraint"], "explanation": "Affection is a warm feeling of love or liking."},
    {"type": "mc", "prompt": "He felt such ___ about the broken window that he told the truth the same evening.", "options": ["guilt", "appreciation", "assurance", "rage"], "explanation": "The bad feeling after doing something wrong is guilt."},
    {"type": "mc", "prompt": "Years of war left a deep ___ between the two villages, and nobody would speak to the other side.", "options": ["hatred", "distress", "encouragement", "frustration"], "explanation": "Very strong dislike is hatred."},
    {"type": "mc", "prompt": "Please do not ___ at me from the kitchen; come here and speak in a normal voice.", "options": ["yell", "stun", "haunt", "indulge"], "explanation": "To yell is to shout loudly."},
    {"type": "mc", "prompt": "When I asked if he wanted some tea, he did not speak but started to ___ with a smile.", "options": ["nod", "sigh", "yell", "haunt"], "explanation": "You nod by moving your head up and down, often to say yes."}
  ],
  "C1|vocabulary|1|mc|medium": [
    {"type": "mc", "prompt": "You could hear the ___ in his voice when the printer stopped for the third time.", "options": ["frustration", "embarrassment", "encouragement", "loyalty"], "explanation": "The anger you feel when things go wrong is frustration."},
    {"type": "mc", "prompt": "It is so ___ to wait an hour for a bus that never comes.", "options": ["frustrating", "delighted", "encouraging", "cautious"], "explanation": "Something that stops you from doing what you want is frustrating."},
    {"type": "mc", "prompt": "The doctor gave us some ___ news: the treatment is already working.", "options": ["encouraging", "disturbing", "devastating", "humble"], "explanation": "News that gives hope is encouraging."},
    {"type": "mc", "prompt": "To show our ___ for her years of service, we gave her a beautiful clock.", "options": ["appreciation", "encouragement", "grief", "suspicion"], "explanation": "Appreciation is being grateful and showing it."},
    {"type": "mc", "prompt": "After her husband died, she was full of ___ and did not want to see anyone for weeks.", "options": ["grief", "aggression", "compassion", "optimism"], "explanation": "A very deep sad feeling after a death is grief."},
    {"type": "mc", "prompt": "Without clean water or food, the people in the camp lived in ___ for months.", "options": ["misery", "affection", "chill", "sensation"], "explanation": "Great suffering that lasts a long time is misery."},
    {"type": "mc", "prompt": "The guard became ___ when a man kept walking around the closed shop at night.", "options": ["suspicious", "delighted", "disturbing", "awkward"], "explanation": "A person who thinks something may be wrong is suspicious."},
    {"type": "mc", "prompt": "He has a small house and a garden, and he is perfectly ___ with his life.", "options": ["content", "troubled", "suspicious", "frustrated"], "explanation": "Content people are happy with what they have."}
  ],
  "C1|vocabulary|1|mc|hard": [
    {"type": "mc", "prompt": "I have a strong ___ that someone has been reading my messages, but I cannot prove it.", "options": ["suspicion", "frustration", "outrage", "curiosity"], "explanation": "A feeling that something is wrong, without proof, is suspicion."},
    {"type": "mc", "prompt": "His face turned red with ___, and he threw the chair against the wall.", "options": ["rage", "aggression", "contempt", "loyalty"], "explanation": "Violent anger that is hard to control is rage."},
    {"type": "mc", "prompt": "I will not ___ rude behavior in my classroom, so please stop now.", "options": ["tolerate", "tempt", "evoke", "betray"], "explanation": "A teacher who will not tolerate something will not accept it."},
    {"type": "mc", "prompt": "On the mountain, our team had to ___ three nights of bitter cold before help arrived.", "options": ["endure", "tempt", "glance", "reassure"], "explanation": "To endure is to suffer something hard without giving up."},
    {"type": "mc", "prompt": "Raising taxes may ___ angry protests in several cities.", "options": ["provoke", "glance", "tolerate", "overwhelm"], "explanation": "Something that causes a strong reaction can provoke it."},
    {"type": "mc", "prompt": "News of his sudden resignation will ___ everyone who works with him.", "options": ["stun", "tempt", "indulge", "evoke"], "explanation": "To stun is to surprise someone so much that they cannot react."},
    {"type": "mc", "prompt": "Too many choices can ___ a new student and make it hard to pick a course.", "options": ["overwhelm", "betray", "endure", "provoke"], "explanation": "Choices that are too much to handle overwhelm a person."},
    {"type": "mc", "prompt": "We sat on the hill to ___ at the stars until midnight.", "options": ["gaze", "endure", "stun", "haunt"], "explanation": "To gaze at something is to look at it for a long time.", "targetType": "verb"}
  ],
  "C1|vocabulary|1|mc|veryhard": [
    {"type": "mc", "prompt": "Some dogs show ___ toward strangers, so keep your distance and do not touch them.", "options": ["aggression", "outrage", "sentiment", "trauma"], "explanation": "Angry, attacking behavior is aggression."},
    {"type": "mc", "prompt": "He spoke with such ___ for his rivals that even his friends felt he had no respect for anyone.", "options": ["contempt", "grief", "trauma", "optimism"], "explanation": "Having no respect for someone is contempt."},
    {"type": "mc", "prompt": "Just one fire could ___ the whole forest within a few days.", "options": ["devastate", "haunt", "tolerate", "betray"], "explanation": "To devastate is to destroy completely."},
    {"type": "mc", "prompt": "Our neighbor's dog was in great ___ and cried until the vet arrived.", "options": ["distress", "chill", "guilt", "compassion"], "explanation": "Someone who is in distress feels great worry or pain.", "targetType": "noun"},
    {"type": "mc", "prompt": "For me, the smell of fresh bread can ___ memories of my childhood.", "options": ["evoke", "reassure", "overwhelm", "betray"], "explanation": "To evoke is to bring something into your mind."},
    {"type": "mc", "prompt": "The memory of that accident will ___ him for the rest of his life.", "options": ["haunt", "reassure", "provoke", "betray"], "explanation": "Memories that keep returning and upset you haunt you."},
    {"type": "mc", "prompt": "Try not to ___ about one small mistake, or you will think of nothing else.", "options": ["obsess", "overwhelm", "devastate", "indulge"], "explanation": "To obsess about something is to think about it all the time."},
    {"type": "mc", "prompt": "Last year, the decision to close the only library caused public ___.", "options": ["outrage", "sensitivity", "sentiment", "restraint"], "explanation": "Widespread anger and shock is outrage.", "targetType": "noun"}
  ],
  "C1|vocabulary|1|fill|easy": [
    {"type": "fill", "before": "A sudden ", "after": "  ran down my back when I heard steps in the empty house.", "answer": "chill", "bank": ["chill", "embarrassment", "hatred"], "explanation": "A cold feeling caused by fear is a chill.", "targetType": "noun"},
    {"type": "fill", "before": "We were ", "after": "  to hear that our daughter had won first prize.", "answer": "thrilled", "bank": ["thrilled", "hopeful", "awkward"], "explanation": "Thrilled means extremely happy and excited."},
    {"type": "fill", "before": "To my great ", "after": ", I called my new teacher \"Mom\" in front of the whole class.", "answer": "embarrassment", "bank": ["embarrassment", "appreciation", "outrage"], "explanation": "Embarrassment is the feeling of being ashamed in front of others."},
    {"type": "fill", "before": "With a little ", "after": "  from her friends, Nina decided to enter the singing competition.", "answer": "encouragement", "bank": ["encouragement", "contempt", "suspicion"], "explanation": "Encouragement gives you the confidence to try."},
    {"type": "fill", "before": "I heard him ", "after": "  with relief when the doctor said that the test was fine.", "answer": "sigh", "bank": ["sigh", "tolerate", "provoke"], "explanation": "People often sigh with relief when a worry is over.", "targetType": "verb"},
    {"type": "fill", "before": "She was ", "after": "  with her birthday present and showed it to everyone in the office.", "answer": "delighted", "bank": ["delighted", "frustrated", "suspicious"], "explanation": "A person who is delighted is very pleased."},
    {"type": "fill", "before": "Many drivers get ", "after": "  when they sit in traffic for two hours.", "answer": "frustrated", "bank": ["frustrated", "hopeful", "troubled"], "explanation": "Being unable to move as you want can make you frustrated."},
    {"type": "fill", "before": "We remain ", "after": "  that the lost cat will come home before winter.", "answer": "hopeful", "bank": ["hopeful", "overwhelming", "humble"], "explanation": "Hopeful people believe that a good result is possible."}
  ],
  "C1|vocabulary|1|fill|medium": [
    {"type": "fill", "before": "The smell from the bakery may ", "after": "  you to buy more bread than you need.", "answer": "tempt", "bank": ["tempt", "sigh", "endure"], "explanation": "To tempt someone to do something is to make them want to do it."},
    {"type": "fill", "before": "I saw her ", "after": "  at the clock again and again during the long speech.", "answer": "glance", "bank": ["glance", "yell", "reassure"], "explanation": "A glance is a very quick look.", "targetType": "verb"},
    {"type": "fill", "before": "The number of letters from our fans was ", "after": ", and we could not answer them all.", "answer": "overwhelming", "bank": ["overwhelming", "troubled", "hostile"], "explanation": "Something too great to deal with is overwhelming."},
    {"type": "fill", "before": "The nurse tried to ", "after": "  the worried parents that their baby was safe.", "answer": "reassure", "bank": ["reassure", "devastate", "evoke"], "explanation": "When you reassure someone that all is well, they worry less."},
    {"type": "fill", "before": "He threw down his phone in pure ", "after": "  after losing ten times in a row.", "answer": "frustration", "bank": ["frustration", "trauma", "curiosity"], "explanation": "Failing again and again causes frustration."},
    {"type": "fill", "before": "The new phone is very ", "after": ", because the battery dies after two hours.", "answer": "frustrating", "bank": ["frustrating", "encouraging", "thrilled"], "explanation": "Things that do not work as you want are frustrating."},
    {"type": "fill", "before": "The first results of the study are very ", "after": " and show that the medicine may work.", "answer": "encouraging", "bank": ["encouraging", "frustrating", "content"], "explanation": "An encouraging result gives hope for success."},
    {"type": "fill", "before": "The audience stood up and cheered to show its ", "after": "  for the wonderful concert.", "answer": "appreciation", "bank": ["appreciation", "assurance", "guilt"], "explanation": "People cheer and clap to show their appreciation when they are grateful for something good."}
  ],
  "C1|vocabulary|1|fill|hard": [
    {"type": "fill", "before": "The photographs of the burned forest were deeply ", "after": ", and I could not stop thinking about them.", "answer": "disturbing", "bank": ["disturbing", "encouraging", "hopeful", "awkward"], "explanation": "Disturbing pictures make you feel worried or upset."},
    {"type": "fill", "before": "The flood had a ", "after": "  effect on the farms, and many families lost everything.", "answer": "devastating", "bank": ["devastating", "hopeful", "cautious", "humble"], "explanation": "Devastating events cause very great damage."},
    {"type": "fill", "before": "Soldiers often need help to deal with the ", "after": "  of what they have seen.", "answer": "trauma", "bank": ["trauma", "affection", "rage", "curiosity"], "explanation": "The lasting effect of a terrible experience is trauma."},
    {"type": "fill", "before": "The manager gave me his personal ", "after": "  that nobody would lose a job this year.", "answer": "assurance", "bank": ["assurance", "affection", "distress", "loyalty"], "explanation": "An assurance that something will happen is a firm promise."},
    {"type": "fill", "before": "The police arrested him on ", "after": "  of stealing money from the company.", "answer": "suspicion", "bank": ["suspicion", "guilt", "misery", "curiosity"], "explanation": "The words \"on suspicion of\" mean that someone may have done it."},
    {"type": "fill", "before": "She was shaking with ", "after": "  when she saw that someone had broken her mother's favorite bowl on purpose.", "answer": "rage", "bank": ["rage", "aggression", "contempt", "compassion"], "explanation": "Strong anger that can make you shake is rage."},
    {"type": "fill", "before": "I can ", "after": "  a little noise, but this music is far too loud.", "answer": "tolerate", "bank": ["tolerate", "haunt", "evoke", "betray"], "explanation": "If you tolerate something, you accept it although you do not like it."},
    {"type": "fill", "before": "Many runners have to ", "after": "  a lot of pain in the last miles of a long race.", "answer": "endure", "bank": ["endure", "reassure", "evoke", "indulge"], "explanation": "Endure means to go on although something hurts."}
  ],
  "C1|vocabulary|1|fill|veryhard": [
    {"type": "fill", "before": "The first man on the moon caused a great ", "after": "  all over the world.", "answer": "sensation", "bank": ["sensation", "affection", "embarrassment", "sensitivity"], "explanation": "Great excitement among many people is a sensation."},
    {"type": "fill", "before": "This is a subject that must be handled with great ", "after": ", because some families are still very sad.", "answer": "sensitivity", "bank": ["sensitivity", "chill", "rage", "sensation"], "explanation": "Sensitivity means care for other people's feelings."},
    {"type": "fill", "before": "The ", "after": "  among the people is that the government has not done enough.", "answer": "sentiment", "bank": ["sentiment", "appreciation", "distress", "sensitivity"], "explanation": "A sentiment is a general opinion based on feelings."},
    {"type": "fill", "before": "He looked ", "after": "  and admitted that he had not slept for three nights.", "answer": "troubled", "bank": ["troubled", "content", "hostile", "cautious"], "explanation": "Someone troubled is worried about something."},
    {"type": "fill", "before": "The coach warned the players that any act of ", "after": "  on the field would end their game.", "answer": "aggression", "bank": ["aggression", "grief", "misery", "compassion"], "explanation": "Aggression is angry behavior that may lead to a fight."},
    {"type": "fill", "before": "She has nothing but ", "after": "  for people who are cruel to animals, and she will not speak to them.", "answer": "contempt", "bank": ["contempt", "aggression", "sensation", "restraint"], "explanation": "Contempt is the feeling that someone deserves no respect."},
    {"type": "fill", "before": "A long war can ", "after": "  a country and leave its cities in ruins.", "answer": "devastate", "bank": ["devastate", "tempt", "reassure", "evoke"], "explanation": "Wars that destroy almost everything devastate a country."},
    {"type": "fill", "before": "The parents' ", "after": "  was clear while they waited for news of their missing son.", "answer": "distress", "bank": ["distress", "hatred", "sentiment", "restraint"], "explanation": "Their great worry and pain is called distress.", "targetType": "noun"}
  ],
  "C1|vocabulary|1|tf|easy": [
    {"type": "tf", "prompt": "A hug and a gentle word can be signs of affection.", "answer": true, "target": "affection", "explanation": "Affection is a warm, loving feeling that people often show in this way."},
    {"type": "tf", "prompt": "You feel guilt after doing something kind and honest.", "answer": false, "target": "guilt", "explanation": "Guilt comes after doing something wrong."},
    {"type": "tf", "prompt": "Hatred is a mild liking for something.", "answer": false, "target": "hatred", "explanation": "It is a very strong feeling against someone or something."},
    {"type": "tf", "prompt": "People often yell when they are very angry or want to be heard far away.", "answer": true, "target": "yell", "explanation": "To yell means to shout loudly."},
    {"type": "tf", "prompt": "To nod, you move your head from side to side to say no.", "answer": false, "target": "nod", "explanation": "A nod moves the head up and down."},
    {"type": "tf", "prompt": "A chill is a warm, comfortable feeling that helps you fall asleep.", "answer": false, "target": "chill", "explanation": "A chill is a cold feeling.", "targetType": "noun"},
    {"type": "tf", "prompt": "If you are thrilled about a trip, you are very excited about it.", "answer": true, "target": "thrilled", "explanation": "Thrilled people are extremely happy and excited."},
    {"type": "tf", "prompt": "Embarrassment may make your face turn red.", "answer": true, "target": "embarrassment", "explanation": "Feeling ashamed in front of others can do this."}
  ],
  "C1|vocabulary|1|tf|medium": [
    {"type": "tf", "prompt": "People usually feel grief when someone they love dies.", "answer": true, "target": "grief", "explanation": "Grief is a very deep sad feeling, especially after a death."},
    {"type": "tf", "prompt": "A life of misery is comfortable, happy and full of fun.", "answer": false, "target": "misery", "explanation": "Misery means great suffering and unhappiness."},
    {"type": "tf", "prompt": "If you are suspicious of a message, you do not fully trust it.", "answer": true, "target": "suspicious", "explanation": "Suspicious people think that something may be wrong."},
    {"type": "tf", "prompt": "A content person is always angry about what other people have.", "answer": false, "target": "content", "explanation": "Someone content is satisfied with what they have."},
    {"type": "tf", "prompt": "To tempt someone is to stop them from wanting something.", "answer": false, "target": "tempt", "explanation": "Tempting makes people want a thing more."},
    {"type": "tf", "prompt": "When you glance at a page, you study every word of it for an hour.", "answer": false, "target": "glance", "explanation": "A glance is only a quick look.", "targetType": "verb"},
    {"type": "tf", "prompt": "An overwhelming feeling is very strong and hard to control.", "answer": true, "target": "overwhelming", "explanation": "Overwhelming things are too great to deal with easily."},
    {"type": "tf", "prompt": "To reassure a friend, you might say that there is nothing to worry about.", "answer": true, "target": "reassure", "explanation": "Reassuring words make someone less worried."}
  ],
  "C1|vocabulary|1|tf|hard": [
    {"type": "tf", "prompt": "To provoke someone is to try to make them angry or upset.", "answer": true, "target": "provoke", "explanation": "Provoking means causing a strong reaction."},
    {"type": "tf", "prompt": "News that will stun you is so ordinary that you hardly notice it.", "answer": false, "target": "stun", "explanation": "To stun is to shock or greatly surprise."},
    {"type": "tf", "prompt": "If problems overwhelm you, you can easily manage all of them.", "answer": false, "target": "overwhelm", "explanation": "Being overwhelmed means that it is too much for you."},
    {"type": "tf", "prompt": "People gaze when they give something a very quick look and turn away.", "answer": false, "target": "gaze", "explanation": "To gaze is to look for a long time.", "targetType": "verb"},
    {"type": "tf", "prompt": "A disturbing film may make viewers feel worried.", "answer": true, "target": "disturbing", "explanation": "Disturbing things make people worried or upset."},
    {"type": "tf", "prompt": "A devastating storm causes very little damage.", "answer": false, "target": "devastating", "explanation": "Devastating means causing great damage."},
    {"type": "tf", "prompt": "A trauma can affect a person for many years.", "answer": true, "target": "trauma", "explanation": "A trauma is a deeply upsetting experience with lasting effects."},
    {"type": "tf", "prompt": "An assurance is a promise that is meant to remove doubt.", "answer": true, "target": "assurance", "explanation": "Someone gives an assurance to show that something is certain."}
  ],
  "C1|vocabulary|1|tf|veryhard": [
    {"type": "tf", "prompt": "A song can evoke a memory that you thought you had forgotten.", "answer": true, "target": "evoke", "explanation": "To evoke is to bring a memory or feeling into the mind."},
    {"type": "tf", "prompt": "If a thought haunts you, it leaves your mind at once and never returns.", "answer": false, "target": "haunt", "explanation": "A haunting thought keeps coming back."},
    {"type": "tf", "prompt": "People who obsess over their health hardly ever think about it.", "answer": false, "target": "obsess", "explanation": "To obsess is to think about something all the time."},
    {"type": "tf", "prompt": "Outrage is calm approval of a decision.", "answer": false, "target": "outrage", "explanation": "Outrage is strong anger and shock.", "targetType": "noun"},
    {"type": "tf", "prompt": "A warm sensation in your hands is something that you feel in your body.", "answer": true, "target": "sensation", "explanation": "A sensation can be a physical feeling."},
    {"type": "tf", "prompt": "A person with sensitivity never notices how other people feel.", "answer": false, "target": "sensitivity", "explanation": "Sensitivity is the ability to understand feelings."},
    {"type": "tf", "prompt": "A sentiment is a view that comes partly from feelings.", "answer": true, "target": "sentiment", "explanation": "Sentiments are attitudes or opinions based on feelings."},
    {"type": "tf", "prompt": "A troubled person has worries or problems.", "answer": true, "target": "troubled", "explanation": "Troubled means worried or full of problems."}
  ],
  "C1|vocabulary|1|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "encouragement", "right": "a friend saying that you can do it"}, {"left": "sigh", "right": "to breathe out loudly when you are tired of waiting", "type": "verb"}, {"left": "delighted", "right": "how you feel when a friend you have missed appears at your door"}, {"left": "frustrated", "right": "annoyed because the thing will not work however often you try"}], "explanation": "I was frustrated with my painting, but my sister gave me encouragement. When it was finally done, I was delighted and sighed with relief."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "hopeful", "right": "expecting that there is still a good chance"}, {"left": "affection", "right": "the warm feeling shown by a hug or a kind word"}, {"left": "guilt", "right": "what you carry after hurting someone and knowing it was your fault"}, {"left": "hatred", "right": "the opposite of deep love"}], "explanation": "She spoke with affection and was hopeful that he would stop feeling guilt. For years, hatred had kept the two families apart."}
  ],
  "C1|vocabulary|1|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "frustration", "right": "the annoyed feeling when you cannot finish a puzzle, however long you try"}, {"left": "grief", "right": "the pain of losing someone you loved"}, {"left": "encouraging", "right": "showing that things are going the right way"}, {"left": "appreciation", "right": "a warm thank you that shows you noticed the effort"}], "explanation": "After months of grief, the family slowly found peace. Later, encouraging news ended their frustration at work, and they showed their appreciation to the team."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "frustrating", "right": "like a computer that stops working again and again"}, {"left": "misery", "right": "a long period when life is very unhappy"}, {"left": "suspicious", "right": "not ready to trust, because something seems wrong"}, {"left": "content", "right": "satisfied with a quiet, simple life"}], "explanation": "It is frustrating to live next to a suspicious neighbor. Still, we are content, not in misery."}
  ],
  "C1|vocabulary|1|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "suspicion", "right": "an idea that someone is hiding the truth, without proof"}, {"left": "rage", "right": "anger so strong that a person may lose control"}, {"left": "tolerate", "right": "to allow noise or habits that you do not like"}, {"left": "endure", "right": "to live through months of pain or cold without giving in"}], "explanation": "I will not tolerate his rage any more. It is hard to endure constant suspicion at home."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "provoke", "right": "to push someone until he or she reacts in an angry way"}, {"left": "stun", "right": "to leave someone unable to speak from shock"}, {"left": "overwhelm", "right": "to give someone far more work or emotion than they can handle"}, {"left": "gaze", "right": "to keep your eyes on the sea for many minutes", "type": "verb"}], "explanation": "We could only gaze as the news began to stun the crowd. It did not provoke anger, but it did overwhelm us."}
  ],
  "C1|vocabulary|1|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "aggression", "right": "behavior that starts fights"}, {"left": "contempt", "right": "the feeling that someone or something deserves no respect at all"}, {"left": "devastate", "right": "to ruin a town or a family completely"}, {"left": "distress", "right": "the state of someone who is crying and badly upset", "type": "noun"}], "explanation": "The boy's aggression and contempt for rules caused his parents great distress. They feared it would devastate the family."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "evoke", "right": "to bring back a memory of summer, as an old song does"}, {"left": "haunt", "right": "to come back again and again in your dreams"}, {"left": "obsess", "right": "to fill your mind so that you can think of little else"}, {"left": "outrage", "right": "the public anger that follows a shocking unfair decision", "type": "noun"}], "explanation": "The pictures still haunt me and evoke memories of the public outrage of that year. Some people even obsess over them."}
  ]
});
