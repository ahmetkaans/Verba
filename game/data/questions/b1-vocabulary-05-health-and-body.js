/* Questions: B1 Vocabulary, theme 5 Health and Body (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|5|mc|easy": [
    {"type": "mc", "prompt": "I have a cold, and my ___ hurts every time I eat or drink.", "options": ["throat", "toe", "nail", "shoulder"], "explanation": "The throat is at the back of your mouth."},
    {"type": "mc", "prompt": "Put your hand on your ___ and you can feel your heart.", "options": ["chest", "lip", "knee", "tongue"], "explanation": "Your heart is in your chest."},
    {"type": "mc", "prompt": "The soup was so hot that I burned my ___ when I tasted it.", "options": ["tongue", "toe", "chest", "knee"], "explanation": "We taste food with the tongue."},
    {"type": "mc", "prompt": "I hit my big ___ on the leg of the table.", "options": ["toe", "chest", "lip", "neck"], "explanation": "You have five toes on each foot."},
    {"type": "mc", "prompt": "The tea was very hot, and now my top ___ hurts.", "options": ["lip", "nail", "chest", "knee"], "explanation": "You have a top lip and a bottom lip."},
    {"type": "mc", "prompt": "After the long climb, every ___ in my legs hurt.", "options": ["muscle", "throat", "lip", "skin"], "explanation": "Muscles help you move."},
    {"type": "mc", "prompt": "She broke a ___ while she was opening the box with her fingers.", "options": ["nail", "shoulder", "throat", "tongue"], "explanation": "A nail is at the end of a finger."},
    {"type": "mc", "prompt": "The glass broke, and now I have a small ___ on my hand.", "options": ["cut", "journey", "tongue", "operation"], "explanation": "A cut is a small opening in the skin."}
  ],
  "B1|vocabulary|5|mc|medium": [
    {"type": "mc", "prompt": "I have an ___ with the dentist at three o'clock on Friday.", "options": ["appointment", "emergency", "announcement", "agreement"], "explanation": "An appointment is a planned time to see someone."},
    {"type": "mc", "prompt": "My grandfather had a serious ___ on his knee, and now he can walk again.", "options": ["operation", "appointment", "emergency", "needle"], "explanation": "A doctor does an operation to fix part of the body."},
    {"type": "mc", "prompt": "This new ___ helps people who cannot sleep well.", "options": ["treatment", "emergency", "appointment", "needle"], "explanation": "A treatment is something that helps a health problem."},
    {"type": "mc", "prompt": "Doctors ___ many patients with the flu every winter.", "options": ["treat", "age", "breathe", "suffer"], "explanation": "To treat a patient is to give medical care."},
    {"type": "mc", "prompt": "A high fever is often a ___ of the flu.", "options": ["symptom", "treatment", "scan", "needle"], "explanation": "A symptom is a sign of being sick."},
    {"type": "mc", "prompt": "A bee sting can be very ___, so some children cry.", "options": ["painful", "rough", "mental", "weak"], "explanation": "Something painful hurts."},
    {"type": "mc", "prompt": "The ___ player could not walk, so he had to be helped off the field.", "options": ["injured", "painful", "rare", "physical"], "explanation": "An injured person is hurt."},
    {"type": "mc", "prompt": "Wear a helmet, or you may ___ your head if you fall.", "options": ["injure", "treat", "scan", "weigh"], "explanation": "To injure your head is to hurt it."}
  ],
  "B1|vocabulary|5|mc|hard": [
    {"type": "mc", "prompt": "It was hard to ___ in the small room because there was no fresh air.", "options": ["breathe", "weigh", "scan", "treat"], "explanation": "We need air to breathe."},
    {"type": "mc", "prompt": "The nurse listened to the baby's ___ while he was sleeping.", "options": ["breathing", "weight", "emotion", "strength"], "explanation": "Breathing is air going in and out."},
    {"type": "mc", "prompt": "He did not have the ___ to carry the heavy box alone.", "options": ["strength", "balance", "memory", "talent"], "explanation": "You need strength to carry heavy things."},
    {"type": "mc", "prompt": "Our ___ test checks how fast we can run and how far we can jump.", "options": ["fitness", "pressure", "symptom", "treatment"], "explanation": "Fitness grows when you exercise."},
    {"type": "mc", "prompt": "She lost her ___ while she was riding and fell off the bike.", "options": ["balance", "fitness", "cut", "throat"], "explanation": "You need balance so that you do not fall.", "targetType": "noun"},
    {"type": "mc", "prompt": "How much does your suitcase ___? Let's check before we go to the airport.", "options": ["weigh", "breathe", "scan", "rest"], "explanation": "To weigh is to find out how heavy something is."},
    {"type": "mc", "prompt": "The doctor wants to ___ your eyes carefully with a small light.", "options": ["examine", "suffer", "breathe", "bend"], "explanation": "To examine is to look at something carefully."},
    {"type": "mc", "prompt": "The machine will ___ your leg to show if the bone is broken.", "options": ["scan", "treat", "rest", "weigh"], "explanation": "A scan shows the inside of the body."}
  ],
  "B1|vocabulary|5|mc|veryhard": [
    {"type": "mc", "prompt": "Many people worry about how their bodies change as they ___.", "options": ["age", "breathe", "participate", "concentrate"], "explanation": "To age is to become older."},
    {"type": "mc", "prompt": "Sleep is important for both physical and ___ health.", "options": ["mental", "pale", "weak", "sharp"], "explanation": "Mental health is the health of the mind."},
    {"type": "mc", "prompt": "Students often feel a lot of ___ before important exams.", "options": ["pressure", "fitness", "weight", "talent"], "explanation": "Pressure is the worry that comes with a lot of work."},
    {"type": "mc", "prompt": "His ___ has never been very good, so he has worn glasses since he was six.", "options": ["sight", "strength", "weight", "effort"], "explanation": "Sight is the power to see."},
    {"type": "mc", "prompt": "Please write your name, age and ___ on the form.", "options": ["sex", "chest", "throat", "symptom"], "explanation": "On a form, sex means male or female."},
    {"type": "mc", "prompt": "Jokes about private body parts are not allowed at work: there is a rule against ___ language.", "options": ["sexual", "mental", "pale", "physical"], "explanation": "Sexual language is language about sex."},
    {"type": "mc", "prompt": "You must not drive after you drink ___.", "options": ["alcohol", "grain", "dirt", "powder"], "explanation": "Alcohol makes it dangerous to drive."},
    {"type": "mc", "prompt": "Is this drink ___, or is it just fruit juice?", "options": ["alcoholic", "painful", "mental", "injured"], "explanation": "An alcoholic drink has alcohol in it."}
  ],
  "B1|vocabulary|5|fill|easy": [
    {"type": "fill", "before": "Call this number only if there is a real ", "after": ", such as a fire.", "answer": "emergency", "bank": ["emergency", "cut", "frame"], "explanation": "An emergency needs help at once."},
    {"type": "fill", "before": "He had too many beers, and the police said he was too ", "after": " to drive.", "answer": "drunk", "bank": ["drunk", "rare", "sharp"], "explanation": "A drunk person has had too much alcohol."},
    {"type": "fill", "before": "My ", "after": " hurts, so I am drinking warm tea with honey.", "answer": "throat", "bank": ["throat", "nail", "muscle"], "explanation": "A sore throat often comes with a cold."},
    {"type": "fill", "before": "The baby was sleeping on her father's ", "after": ".", "answer": "chest", "bank": ["chest", "toe", "nail"], "explanation": "The chest is the front of the body above the stomach."},
    {"type": "fill", "before": "The dog was hot, and its long pink ", "after": " was hanging out.", "answer": "tongue", "bank": ["tongue", "muscle", "lip"], "explanation": "The tongue is inside the mouth."},
    {"type": "fill", "before": "Sand got into my shoe and under my little ", "after": ".", "answer": "toe", "bank": ["toe", "curtain", "muscle"], "explanation": "A toe is at the end of your foot."},
    {"type": "fill", "before": "My ", "after": " is dry and it hurts because of the cold wind.", "answer": "lip", "bank": ["lip", "toe", "container"], "explanation": "Cold wind can make your lips dry."},
    {"type": "fill", "before": "Swimming makes every ", "after": " in your body work.", "answer": "muscle", "bank": ["muscle", "ambition", "coin"], "explanation": "Swimming uses many muscles."}
  ],
  "B1|vocabulary|5|fill|medium": [
    {"type": "fill", "before": "Many old people ", "after": " from pain in their backs.", "answer": "suffer", "bank": ["suffer", "age", "bake"], "explanation": "To suffer from pain is to feel it."},
    {"type": "fill", "before": "I need to change my ", "after": " because I can't see the doctor on Monday.", "answer": "appointment", "bank": ["appointment", "symptom", "alcohol"], "explanation": "You can change the time of an appointment."},
    {"type": "fill", "before": "The ", "after": " has taken three hours, but the patient is fine now.", "answer": "operation", "bank": ["operation", "needle", "battery"], "explanation": "An operation is medical work inside the body."},
    {"type": "fill", "before": "He is getting ", "after": " at the hospital for his bad back.", "answer": "treatment", "bank": ["treatment", "strength", "breathing"], "explanation": "Treatment is the care that you get."},
    {"type": "fill", "before": "Nurses ", "after": " sick people day and night.", "answer": "treat", "bank": ["treat", "age", "admire"], "explanation": "Nurses give care to patients."},
    {"type": "fill", "before": "A cough is a common ", "after": " of a cold.", "answer": "symptom", "bank": ["symptom", "operation", "emergency"], "explanation": "A cough shows that you may have a cold."},
    {"type": "fill", "before": "My ankle is still ", "after": " when I walk on it.", "answer": "painful", "bank": ["painful", "rare", "giant"], "explanation": "A painful ankle hurts."},
    {"type": "fill", "before": "Three people were ", "after": " in the bus accident, but they are all right now.", "answer": "injured", "bank": ["injured", "calm", "shiny"], "explanation": "People who are hurt in accidents are injured."}
  ],
  "B1|vocabulary|5|fill|hard": [
    {"type": "fill", "before": "The nurse put the ", "after": " into my arm to take some blood.", "answer": "needle", "bank": ["needle", "muscle", "tongue", "bone"], "explanation": "A nurse uses a needle to take blood."},
    {"type": "fill", "before": "Try to ", "after": " slowly through your nose.", "answer": "breathe", "bank": ["breathe", "suffer", "examine", "bend"], "explanation": "You can breathe through your nose or mouth."},
    {"type": "fill", "before": "Her ", "after": " was loud and fast after the race.", "answer": "breathing", "bank": ["breathing", "balance", "sight", "emotion"], "explanation": "Your breathing gets faster when you run."},
    {"type": "fill", "before": "I had no ", "after": " in my legs after being in bed for two weeks.", "answer": "strength", "bank": ["strength", "sight", "breathing", "pressure"], "explanation": "Strength is the power in your body."},
    {"type": "fill", "before": "He goes to the gym to improve his ", "after": ".", "answer": "fitness", "bank": ["fitness", "cut", "alcohol", "voice"], "explanation": "Exercise improves fitness."},
    {"type": "fill", "before": "It is hard to keep your ", "after": " on ice.", "answer": "balance", "bank": ["balance", "breathing", "pressure", "voice"], "explanation": "Ice makes it easy to fall.", "targetType": "noun"},
    {"type": "fill", "before": "Can you ", "after": " the apples for me? I need two kilos.", "answer": "weigh", "bank": ["weigh", "examine", "rest", "suffer"], "explanation": "You weigh fruit to know how much you have."},
    {"type": "fill", "before": "Let me ", "after": " your hand. I want to see where it hurts.", "answer": "examine", "bank": ["examine", "admire", "weigh", "rest"], "explanation": "To examine a hand is to look at it closely."}
  ],
  "B1|vocabulary|5|fill|veryhard": [
    {"type": "fill", "before": "She looked ", "after": " and tired, so I gave her a chair.", "answer": "pale", "bank": ["pale", "mental", "painful", "physical"], "explanation": "A pale face has less color than usual."},
    {"type": "fill", "before": "Cheese and some wines get better as they ", "after": ".", "answer": "age", "bank": ["age", "freeze", "graduate", "participate"], "explanation": "Some foods change in a good way as they get older."},
    {"type": "fill", "before": "Doing a puzzle is good ", "after": " exercise for your brain.", "answer": "mental", "bank": ["mental", "pale", "rough", "weak"], "explanation": "Mental work is work for the mind."},
    {"type": "fill", "before": "My boss puts a lot of ", "after": " on us to finish quickly.", "answer": "pressure", "bank": ["pressure", "strength", "effort", "sight"], "explanation": "To put pressure on someone is to push them to hurry."},
    {"type": "fill", "before": "The old dog is losing his ", "after": ", so he keeps walking into chairs.", "answer": "sight", "bank": ["sight", "pressure", "breathing", "voice"], "explanation": "A dog that loses its sight cannot see well."},
    {"type": "fill", "before": "We could not tell the ", "after": " of the baby bird: was it male or female?", "answer": "sex", "bank": ["sex", "emotion", "talent", "balance"], "explanation": "The sex of an animal is male or female."},
    {"type": "fill", "before": "Our biology book explains the ", "after": " changes that make a young body ready to have babies one day.", "answer": "sexual", "bank": ["sexual", "pale", "financial", "painful"], "explanation": "Changes that are about sex and having babies are sexual changes."},
    {"type": "fill", "before": "This medicine has no ", "after": ", the thing in wine that can make people drunk.", "answer": "alcohol", "bank": ["alcohol", "iron", "coal", "powder"], "explanation": "A medicine without alcohol is often safer for children."}
  ],
  "B1|vocabulary|5|tf|easy": [
    {"type": "tf", "prompt": "A nail is a soft part inside your mouth.", "answer": false, "target": "nail", "explanation": "A nail is hard and is at the end of a finger or toe."},
    {"type": "tf", "prompt": "A cut can happen when you touch something sharp.", "answer": true, "target": "cut", "explanation": "Sharp things can cut the skin."},
    {"type": "tf", "prompt": "An emergency is a calm time when nobody needs help.", "answer": false, "target": "emergency", "explanation": "In an emergency, people need help quickly."},
    {"type": "tf", "prompt": "A drunk person should not drive a car.", "answer": true, "target": "drunk", "explanation": "Driving after too much alcohol is very dangerous."},
    {"type": "tf", "prompt": "Your throat is a part of your foot.", "answer": false, "target": "throat", "explanation": "The throat is inside your neck."},
    {"type": "tf", "prompt": "Your chest is between your neck and your stomach.", "answer": true, "target": "chest", "explanation": "The chest is the front of the upper body."},
    {"type": "tf", "prompt": "People use the tongue when they taste food.", "answer": true, "target": "tongue", "explanation": "The tongue helps us taste."},
    {"type": "tf", "prompt": "Your toes are at the top of your head.", "answer": false, "target": "toe", "explanation": "Toes are at the end of your feet."}
  ],
  "B1|vocabulary|5|tf|medium": [
    {"type": "tf", "prompt": "If you injure your hand, you hurt it.", "answer": true, "target": "injure", "explanation": "To injure is to hurt."},
    {"type": "tf", "prompt": "People who suffer from headaches feel pain in their heads.", "answer": true, "target": "suffer", "explanation": "To suffer is to feel something bad."},
    {"type": "tf", "prompt": "An appointment is a planned time to see someone.", "answer": true, "target": "appointment", "explanation": "People make appointments with doctors."},
    {"type": "tf", "prompt": "An operation is a short talk with a friend about the weather.", "answer": false, "target": "operation", "explanation": "An operation is medical work on the body."},
    {"type": "tf", "prompt": "A treatment is something that makes people sick.", "answer": false, "target": "treatment", "explanation": "A treatment helps sick people."},
    {"type": "tf", "prompt": "To treat a patient is to give the patient medical care.", "answer": true, "target": "treat", "explanation": "Doctors treat patients."},
    {"type": "tf", "prompt": "A symptom is a kind of medicine that you drink.", "answer": false, "target": "symptom", "explanation": "A symptom is a sign of being sick."},
    {"type": "tf", "prompt": "Something painful feels very pleasant.", "answer": false, "target": "painful", "explanation": "Painful things hurt."}
  ],
  "B1|vocabulary|5|tf|hard": [
    {"type": "tf", "prompt": "When a machine scans your body, it can show what is inside.", "answer": true, "target": "scan", "explanation": "A scan makes a picture of the inside."},
    {"type": "tf", "prompt": "A needle is a thick, soft thing that you sleep on.", "answer": false, "target": "needle", "explanation": "A needle is thin, sharp and made of metal."},
    {"type": "tf", "prompt": "Fish breathe in the same way as people, through the nose.", "answer": false, "target": "breathe", "explanation": "People breathe air through the nose or mouth, but fish breathe in water."},
    {"type": "tf", "prompt": "Fast breathing is common after a long run.", "answer": true, "target": "breathing", "explanation": "Running makes you breathe faster."},
    {"type": "tf", "prompt": "A person with a lot of strength can carry heavy things.", "answer": true, "target": "strength", "explanation": "Strength is body power."},
    {"type": "tf", "prompt": "Fitness gets better when you sit on the sofa all day.", "answer": false, "target": "fitness", "explanation": "Exercise makes fitness better."},
    {"type": "tf", "prompt": "Good balance helps you to stand on one foot.", "answer": true, "target": "balance", "explanation": "Balance stops you from falling.", "targetType": "noun"},
    {"type": "tf", "prompt": "When you weigh a bag, you find out how big its price is.", "answer": false, "target": "weigh", "explanation": "You weigh a bag to find out how heavy it is."}
  ],
  "B1|vocabulary|5|tf|veryhard": [
    {"type": "tf", "prompt": "An alcoholic drink has alcohol in it.", "answer": true, "target": "alcoholic", "explanation": "Beer and wine are alcoholic drinks."},
    {"type": "tf", "prompt": "A pale face is very red and dark.", "answer": false, "target": "pale", "explanation": "A pale face has little color."},
    {"type": "tf", "prompt": "All living things age as time passes.", "answer": true, "target": "age", "explanation": "Living things get older."},
    {"type": "tf", "prompt": "Mental health is about how healthy your body is, not your mind.", "answer": false, "target": "mental", "explanation": "Mental health is about the mind."},
    {"type": "tf", "prompt": "Too much work can put people under pressure.", "answer": true, "target": "pressure", "explanation": "A lot of work can make people worry."},
    {"type": "tf", "prompt": "Sight is the power that lets you hear music.", "answer": false, "target": "sight", "explanation": "Sight lets you see; hearing lets you hear."},
    {"type": "tf", "prompt": "On a form, \"sex\" can ask if you are male or female.", "answer": true, "target": "sex", "explanation": "Forms often ask this."},
    {"type": "tf", "prompt": "The word \"sexual\" is used for everything about the body, even your arms and legs.", "answer": false, "target": "sexual", "explanation": "\"Sexual\" is about sex."}
  ],
  "B1|vocabulary|5|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "lip", "right": "you put cream on it when it is dry in winter"}, {"left": "muscle", "right": "it grows bigger when you exercise"}, {"left": "nail", "right": "you cut it when it gets long"}, {"left": "cut", "right": "a small mark where a knife opened the skin"}], "explanation": "I fell off my bike, so now I have a cut on my lip, a broken nail and a muscle that hurts."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "emergency", "right": "a time to call for help at once"}, {"left": "drunk", "right": "having had much too much beer or wine"}, {"left": "throat", "right": "it hurts when you have a cold and try to eat"}, {"left": "chest", "right": "your heart is inside this part of the body"}], "explanation": "A drunk man at the station said that his chest and throat hurt, so we called the emergency number."}
  ],
  "B1|vocabulary|5|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "injured", "right": "hurt, for example after a fall in a game"}, {"left": "treat", "right": "to care for a sick person, as a doctor does"}, {"left": "suffer", "right": "to feel bad for a long time"}, {"left": "appointment", "right": "a planned time to see the dentist"}], "explanation": "The injured player may suffer for weeks, so he made an appointment with a doctor who can treat him."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "operation", "right": "work that a doctor does inside your body"}, {"left": "treatment", "right": "medical care for a health problem"}, {"left": "injure", "right": "to do damage to a leg or an arm"}, {"left": "symptom", "right": "a high fever can be one of the flu"}], "explanation": "A bad fall can injure your knee. If one symptom is strong pain, you may need treatment or even an operation."}
  ],
  "B1|vocabulary|5|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "examine", "right": "to study every small part of a thing"}, {"left": "scan", "right": "to use a machine to see inside someone"}, {"left": "needle", "right": "a nurse uses it to take a little blood"}, {"left": "breathe", "right": "to get air through your nose or mouth"}], "explanation": "The doctor will examine you and may scan your back. If you see a needle, breathe slowly."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "breathing", "right": "air going in and out of the body"}, {"left": "strength", "right": "what you need to carry a heavy box"}, {"left": "fitness", "right": "you have a lot of it when you can run far without stopping"}, {"left": "balance", "right": "you need it to ride a bike", "type": "noun"}], "explanation": "In this class, people breathe slowly and listen to their breathing. It builds strength, fitness and balance."}
  ],
  "B1|vocabulary|5|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "alcohol", "right": "it is in beer and wine"}, {"left": "alcoholic", "right": "like some drinks that only adults buy"}, {"left": "pale", "right": "how your face looks when you have been ill for days"}, {"left": "age", "right": "to get older as years pass"}], "explanation": "Too much alcohol can make you age faster. People who have many alcoholic drinks often look pale and tired."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "mental", "right": "of the mind, not of the body"}, {"left": "pressure", "right": "stress from too much work"}, {"left": "sight", "right": "your eyes give you this"}, {"left": "sex", "right": "male or female, on a form"}], "explanation": "The health center form asks for your sex. It also asks about your sight and if work pressure hurts your mental health."}
  ]
});
