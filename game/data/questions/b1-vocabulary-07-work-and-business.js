/* Questions: B1 Vocabulary, theme 7 Work and Business (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|7|mc|easy": [
    {"type": "mc", "prompt": "Our school ___ is small: ten teachers and two cooks.", "options": ["staff", "achievement", "deal", "rent"], "explanation": "Staff means all the people who work in one place.", "target": "staff"},
    {"type": "mc", "prompt": "The two companies made a ___ to share the costs.", "options": ["deal", "pan", "tax", "rent"], "explanation": "A deal is an agreement in business."},
    {"type": "mc", "prompt": "He earns his ___ by teaching music to children.", "options": ["living", "agent", "client", "shelf"], "explanation": "To earn a living is to make money to live.", "targetType": "noun"},
    {"type": "mc", "prompt": "We found our new house through a helpful ___.", "options": ["agent", "staff", "tent", "rope"], "explanation": "An agent helps people to find houses."},
    {"type": "mc", "prompt": "Everyone paid an equal ___ of the bill after dinner.", "options": ["share", "file", "net", "tax"], "explanation": "Your share is your part of the money."},
    {"type": "mc", "prompt": "It is a police officer's ___ to protect people.", "options": ["duty", "deal", "container", "occasion"], "explanation": "A duty is something that you must do in your job."},
    {"type": "mc", "prompt": "After a year of good work, she asked her boss for a ___.", "options": ["raise", "duty", "coin", "pot"], "explanation": "A raise is more pay."},
    {"type": "mc", "prompt": "The lawyer is meeting a new ___ at ten o'clock.", "options": ["client", "share", "duty", "pipe"], "explanation": "A client pays for a service."}
  ],
  "B1|vocabulary|7|mc|medium": [
    {"type": "mc", "prompt": "He is ___ for opening the store every morning.", "options": ["responsible", "experienced", "unemployed", "neat"], "explanation": "If you are responsible for something, it is your job."},
    {"type": "mc", "prompt": "Taking care of a pet is a big ___.", "options": ["responsibility", "appointment", "application", "attitude"], "explanation": "A responsibility is something you must take care of."},
    {"type": "mc", "prompt": "I have an ___ with the manager at four o'clock.", "options": ["appointment", "effort", "application", "income"], "explanation": "An appointment is a planned meeting."},
    {"type": "mc", "prompt": "The train is ___ at six, so we should go to the platform.", "options": ["due", "responsible", "qualified", "smooth"], "explanation": "When a train is due, people expect it then."},
    {"type": "mc", "prompt": "Students often feel a lot of ___ before an important exam.", "options": ["pressure", "effort", "branch", "application"], "explanation": "Pressure is worry caused by a lot of work."},
    {"type": "mc", "prompt": "Learning to cook well takes time and ___.", "options": ["effort", "pressure", "branch", "candidate"], "explanation": "Effort means hard work."},
    {"type": "mc", "prompt": "After a long talk, the two sides reached an ___.", "options": ["agreement", "appointment", "attitude", "employment"], "explanation": "An agreement is a decision that both sides accept."},
    {"type": "mc", "prompt": "The bank is opening a new ___ near the station.", "options": ["branch", "effort", "pressure", "assignment"], "explanation": "A branch is one office of a company."}
  ],
  "B1|vocabulary|7|mc|hard": [
    {"type": "mc", "prompt": "Good ___ before a trip saves you a lot of problems.", "options": ["planning", "policy", "presentation", "production"], "explanation": "Planning means thinking about what to do before you do it."},
    {"type": "mc", "prompt": "The store has a new ___: things can be returned within thirty days.", "options": ["policy", "union", "planning", "management"], "explanation": "A policy is a rule that a company follows."},
    {"type": "mc", "prompt": "The workers joined a ___ to ask for better pay.", "options": ["union", "policy", "presentation", "management"], "explanation": "A union speaks for workers."},
    {"type": "mc", "prompt": "Our ___ wants everyone to start work at nine from next month.", "options": ["management", "planning", "marketing", "union"], "explanation": "The management leads the company."},
    {"type": "mc", "prompt": "My job is in ___: I answer letters and organize files all day.", "options": ["administration", "production", "marketing", "engineering"], "explanation": "Administration means office work."},
    {"type": "mc", "prompt": "The company spends a lot on ___ so that people know its new product.", "options": ["marketing", "production", "administration", "union"], "explanation": "Marketing helps to sell a product."},
    {"type": "mc", "prompt": "The factory increased ___ by 20 percent last year.", "options": ["production", "planning", "policy", "ambition"], "explanation": "Production means the making of goods."},
    {"type": "mc", "prompt": "I gave a short ___ about our plan to the managers.", "options": ["presentation", "policy", "achievement", "ambition"], "explanation": "A presentation is a talk with information."}
  ],
  "B1|vocabulary|7|mc|veryhard": [
    {"type": "mc", "prompt": "They want to ___ the new phone to teenagers with funny videos online.", "options": ["market", "benefit", "hire", "invest"], "explanation": "To market a product is to try to sell it."},
    {"type": "mc", "prompt": "International ___ lets countries buy and sell goods with each other.", "options": ["trade", "employment", "unemployment", "loss"], "explanation": "Trade is buying and selling.", "targetType": "noun"},
    {"type": "mc", "prompt": "The company made a big ___ last year and had to close two stores.", "options": ["loss", "trade", "raise", "employment"], "explanation": "A loss means that the company lost money."},
    {"type": "mc", "prompt": "We sold the old cars for more than we paid, so we made a ___.", "options": ["profit", "loss", "trade", "raise"], "explanation": "A profit is money that you make when you sell something."},
    {"type": "mc", "prompt": "The family went through ___ problems after Dad lost his job.", "options": ["financial", "technical", "leading", "retired"], "explanation": "Financial problems are problems with money."},
    {"type": "mc", "prompt": "The country's ___ situation has improved: more people have jobs.", "options": ["economic", "technical", "leading", "qualified"], "explanation": "Economic means about the economy."},
    {"type": "mc", "prompt": "Many people ___ their money in a new business to earn more later.", "options": ["invest", "market", "hire", "qualify"], "explanation": "To invest money is to put it into something to get more."},
    {"type": "mc", "prompt": "The new park will ___ everyone who lives in this area.", "options": ["benefit", "market", "import", "export"], "explanation": "To benefit someone is to be good for them."}
  ],
  "B1|vocabulary|7|fill|easy": [
    {"type": "fill", "before": "Please put these papers in the blue ", "after": ".", "answer": "file", "bank": ["file", "battery", "announcement"], "explanation": "A file keeps papers together."},
    {"type": "fill", "before": "The hotel ", "after": " were very friendly to all the guests.", "answer": "staff", "bank": ["staff", "file", "shift"], "explanation": "Staff means the people who work there."},
    {"type": "fill", "before": "Nurses often work a night ", "after": ".", "answer": "shift", "bank": ["shift", "raise", "share"], "explanation": "A shift is a period of work time."},
    {"type": "fill", "before": "The store wants to ", "after": " two new workers for the summer.", "answer": "hire", "bank": ["hire", "retire", "bake"], "explanation": "To hire someone is to give them a job."},
    {"type": "fill", "before": "My grandmother will ", "after": " next year after forty years of work.", "answer": "retire", "bank": ["retire", "qualify", "confirm"], "explanation": "To retire is to stop working because of your age."},
    {"type": "fill", "before": "My uncle is ", "after": " now, so he has more time for his garden.", "answer": "retired", "bank": ["retired", "responsible", "rough"], "explanation": "A retired person does not work any more."},
    {"type": "fill", "before": "Teaching is a ", "after": " that needs a lot of care.", "answer": "profession", "bank": ["profession", "shift", "curtain"], "explanation": "A profession is a job that needs training."},
    {"type": "fill", "before": "Dad lost his job in May, and he was ", "after": " and looking for work for six months.", "answer": "unemployed", "bank": ["unemployed", "retired", "qualified"], "explanation": "Unemployed means without a job."}
  ],
  "B1|vocabulary|7|fill|medium": [
    {"type": "fill", "before": "We must choose one ", "after": " for the job after the interviews.", "answer": "candidate", "bank": ["candidate", "label", "emotion"], "explanation": "A candidate is a person who wants a job.", "target": "candidate"},
    {"type": "fill", "before": "Send your ", "after": " before Friday if you want the job.", "answer": "application", "bank": ["application", "agreement", "ceremony"], "explanation": "An application is a written request for a job."},
    {"type": "fill", "before": "Our doctor, who has worked here for twenty years, is very ", "after": ".", "answer": "experienced", "bank": ["experienced", "due", "retired"], "explanation": "An experienced person has done a job for a long time."},
    {"type": "fill", "before": "He is a ", "after": " driver, so he can drive the school bus.", "answer": "qualified", "bank": ["qualified", "due", "spicy"], "explanation": "A qualified worker has the right training."},
    {"type": "fill", "before": "You need to study for three years to ", "after": " as a nurse.", "answer": "qualify", "bank": ["qualify", "retire", "admire"], "explanation": "To qualify is to get the right to do a job."},
    {"type": "fill", "before": "If you do not have the right ", "after": " for this job, you need to take a course.", "answer": "qualification", "bank": ["qualification", "branch", "profit"], "explanation": "A qualification is a course or exam that you passed."},
    {"type": "fill", "before": "My old boss wrote me a very good ", "after": " when I applied for the new job.", "answer": "reference", "bank": ["reference", "bell", "agreement"], "explanation": "A reference is a letter about your work."},
    {"type": "fill", "before": "Who is ", "after": " for locking the doors tonight?", "answer": "responsible", "bank": ["responsible", "experienced", "due"], "explanation": "If you are responsible for something, it is your job."}
  ],
  "B1|vocabulary|7|fill|hard": [
    {"type": "fill", "before": "Her first ", "after": " at the newspaper was to write about a local festival.", "answer": "assignment", "bank": ["assignment", "engineering", "qualification", "raise"], "explanation": "An assignment is a task that you are given."},
    {"type": "fill", "before": "His ", "after": " is to open his own restaurant one day.", "answer": "ambition", "bank": ["ambition", "assignment", "organizer", "qualification"], "explanation": "An ambition is a strong wish to succeed."},
    {"type": "fill", "before": "Winning the award was a great ", "after": " for our small team.", "answer": "achievement", "bank": ["achievement", "ambition", "assignment", "agreement"], "explanation": "An achievement is a success that you worked for."},
    {"type": "fill", "before": "The ", "after": " of the festival thanked all the volunteers.", "answer": "organizer", "bank": ["organizer", "assignment", "planning", "policy"], "explanation": "An organizer plans an event."},
    {"type": "fill", "before": "After medical school, she decided to ", "after": " in children's illnesses.", "answer": "specialize", "bank": ["specialize", "qualify", "retire", "expand"], "explanation": "To specialize in something is to focus your work on it."},
    {"type": "fill", "before": "We have a ", "after": " problem: the printer does not work.", "answer": "technical", "bank": ["technical", "financial", "leading", "retired"], "explanation": "A technical problem is about machines."},
    {"type": "fill", "before": "She studied ", "after": " and now designs bridges.", "answer": "engineering", "bank": ["engineering", "management", "achievement", "deal"], "explanation": "Engineering is about designing machines and roads."},
    {"type": "fill", "before": "We need more careful ", "after": " before we spend money on the event.", "answer": "planning", "bank": ["planning", "achievement", "union", "profit"], "explanation": "Planning means preparing before doing something."}
  ],
  "B1|vocabulary|7|fill|veryhard": [
    {"type": "fill", "before": "No other company in this field sells as much. It is the ", "after": " company in the world.", "answer": "leading", "bank": ["leading", "retired", "technical", "financial"], "explanation": "A leading company is one of the most successful."},
    {"type": "fill", "before": "Our business is doing well, so we plan to ", "after": " into other cities.", "answer": "expand", "bank": ["expand", "promote", "import", "export"], "explanation": "To expand is to become bigger."},
    {"type": "fill", "before": "The boss decided to ", "after": " her to head of the department.", "answer": "promote", "bank": ["promote", "export", "expand", "hire"], "explanation": "To promote a worker is to give a higher job."},
    {"type": "fill", "before": "Many European countries ", "after": " bananas from South America.", "answer": "import", "bank": ["import", "promote", "retire", "expand"], "explanation": "To import is to bring goods in from another country.", "targetType": "verb"},
    {"type": "fill", "before": "Japan can ", "after": " many cars to other parts of the world.", "answer": "export", "bank": ["export", "invest", "benefit", "hire"], "explanation": "To export is to send goods to other countries.", "target": "export", "targetType": "verb"},
    {"type": "fill", "before": "The new factory will provide full-time ", "after": " for 300 workers who need a job.", "answer": "employment", "bank": ["employment", "trade", "profit", "loss"], "explanation": "Employment is paid work."},
    {"type": "fill", "before": "When factories are closed, ", "after": " often goes up in the area.", "answer": "unemployment", "bank": ["unemployment", "trade", "profit", "ambition"], "explanation": "Unemployment means that people do not have jobs."},
    {"type": "fill", "before": "We want to ", "after": " our new app on TV next month.", "answer": "market", "bank": ["market", "invest", "benefit", "import"], "explanation": "To market something is to try to sell it."}
  ],
  "B1|vocabulary|7|tf|easy": [
    {"type": "tf", "prompt": "A person who works in IT often works with computers.", "answer": true, "target": "IT", "explanation": "IT is information technology."},
    {"type": "tf", "prompt": "A deal is a kind of machine for cleaning floors.", "answer": false, "target": "deal", "explanation": "A deal is an agreement."},
    {"type": "tf", "prompt": "To earn a living is to make money that you can live on.", "answer": true, "target": "living", "explanation": "People work to earn a living.", "targetType": "noun"},
    {"type": "tf", "prompt": "An agent is a person who cooks food in a restaurant.", "answer": false, "target": "agent", "explanation": "An agent does business for another person."},
    {"type": "tf", "prompt": "Your share of a cake is the whole cake.", "answer": false, "target": "share", "explanation": "A share is only one part."},
    {"type": "tf", "prompt": "A duty is something that you must do.", "answer": true, "target": "duty", "explanation": "A duty is not a free choice."},
    {"type": "tf", "prompt": "A raise means that you get less money for the same work.", "answer": false, "target": "raise", "explanation": "A raise means more money."},
    {"type": "tf", "prompt": "A client is someone who uses a service and pays for it.", "answer": true, "target": "client", "explanation": "Clients pay for services."}
  ],
  "B1|vocabulary|7|tf|medium": [
    {"type": "tf", "prompt": "A responsibility is a thing that you must take care of.", "answer": true, "target": "responsibility", "explanation": "Feeding a pet is a responsibility."},
    {"type": "tf", "prompt": "An appointment is a time that you agree to see someone.", "answer": true, "target": "appointment", "explanation": "People make appointments."},
    {"type": "tf", "prompt": "If a bus is due now, nobody expects it today.", "answer": false, "target": "due", "explanation": "Due means expected."},
    {"type": "tf", "prompt": "Pressure at work can make people feel worried.", "answer": true, "target": "pressure", "explanation": "Too much work causes pressure."},
    {"type": "tf", "prompt": "Something that takes no effort needs a lot of hard work.", "answer": false, "target": "effort", "explanation": "Effort is hard work."},
    {"type": "tf", "prompt": "An agreement is a fight that never ends.", "answer": false, "target": "agreement", "explanation": "An agreement is a decision that both sides accept."},
    {"type": "tf", "prompt": "A branch of a company can be a store in another city.", "answer": true, "target": "branch", "explanation": "Branches are other offices or stores."},
    {"type": "tf", "prompt": "A candidate for a job is the person who already left it last year.", "answer": false, "target": "candidate", "explanation": "A candidate wants to get the job."}
  ],
  "B1|vocabulary|7|tf|hard": [
    {"type": "tf", "prompt": "A policy is a rule that a company decides to follow.", "answer": true, "target": "policy", "explanation": "Companies have policies."},
    {"type": "tf", "prompt": "A union is a group of workers who work together to protect their rights.", "answer": true, "target": "union", "explanation": "Unions help workers."},
    {"type": "tf", "prompt": "The management of a company is the people who run it.", "answer": true, "target": "management", "explanation": "The management makes big decisions."},
    {"type": "tf", "prompt": "Administration is the work of making movies.", "answer": false, "target": "administration", "explanation": "Administration is office work."},
    {"type": "tf", "prompt": "Marketing is the work of hiding a product so that nobody buys it.", "answer": false, "target": "marketing", "explanation": "Marketing helps to sell products."},
    {"type": "tf", "prompt": "Production is the work of making goods.", "answer": true, "target": "production", "explanation": "Factories do production."},
    {"type": "tf", "prompt": "A presentation is a long sleep after lunch.", "answer": false, "target": "presentation", "explanation": "A presentation is a talk with information."},
    {"type": "tf", "prompt": "An assignment is a vacation that your boss gives you.", "answer": false, "target": "assignment", "explanation": "An assignment is a task."}
  ],
  "B1|vocabulary|7|tf|veryhard": [
    {"type": "tf", "prompt": "Trade is when people buy and sell goods.", "answer": true, "target": "trade", "explanation": "Countries trade with each other.", "targetType": "noun"},
    {"type": "tf", "prompt": "A loss is money that a company earns after paying its costs.", "answer": false, "target": "loss", "explanation": "That is a profit; a loss is the opposite."},
    {"type": "tf", "prompt": "Profit is what is left after you pay your costs.", "answer": true, "target": "profit", "explanation": "Profit is money that you get."},
    {"type": "tf", "prompt": "Financial help means help with money.", "answer": true, "target": "financial", "explanation": "Financial is about money."},
    {"type": "tf", "prompt": "Economic news is mostly about sports and film stars.", "answer": false, "target": "economic", "explanation": "Economic news is about money and business."},
    {"type": "tf", "prompt": "When you invest money, you hope to get more later.", "answer": true, "target": "invest", "explanation": "People invest to earn."},
    {"type": "tf", "prompt": "If something benefits you, it makes your life worse.", "answer": false, "target": "benefit", "explanation": "To benefit is to get something good."},
    {"type": "tf", "prompt": "A leading company is one of the weakest in its field.", "answer": false, "target": "leading", "explanation": "Leading means most successful."}
  ],
  "B1|vocabulary|7|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "file", "right": "a folder of papers about one person"}, {"left": "staff", "right": "the workers of a hotel or a school"}, {"left": "shift", "right": "the hours of work, such as 6 a.m. to 2 p.m."}, {"left": "hire", "right": "to take on a new worker"}], "explanation": "We hire new staff in spring; each one gets a shift and a file."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "retire", "right": "to leave work at an older age"}, {"left": "agent", "right": "a person who finds houses or jobs for other people"}, {"left": "profession", "right": "a job such as doctor or teacher"}, {"left": "unemployed", "right": "wanting to be hired, but still waiting"}], "explanation": "My uncle was unemployed for a year before he became an agent. He likes the profession and does not want to retire."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "IT", "right": "the department that fixes your office computer"}, {"left": "deal", "right": "what two companies make when they agree on a price"}, {"left": "living", "right": "what you earn so that you can pay for food and a home", "type": "noun"}, {"left": "retired", "right": "no longer having a job because of age"}], "explanation": "My retired aunt worked in IT; she made a good living and one big deal."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "share", "right": "your part of a pizza or of the money"}, {"left": "duty", "right": "a thing you must do in your job"}, {"left": "raise", "right": "more money each month than before"}, {"left": "client", "right": "a customer of a lawyer"}], "explanation": "My boss says it is my duty to answer every client. If I do it well, I may get a raise and a share of the profit."}
  ],
  "B1|vocabulary|7|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "application", "right": "the form you send to ask for a job"}, {"left": "experienced", "right": "having done it many times before"}, {"left": "qualified", "right": "trained and with the right papers"}, {"left": "qualify", "right": "to finish the training that a profession asks for"}], "explanation": "Study to qualify, then send your application. Experienced and qualified people often get an interview."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "qualification", "right": "a passed exam that helps you get a job"}, {"left": "reference", "right": "a letter from an old boss that says you work well"}, {"left": "responsible", "right": "in charge of something"}, {"left": "responsibility", "right": "a thing you have to take care of"}], "explanation": "You are responsible for your own papers: sending a reference and your qualification is your responsibility."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "appointment", "right": "a planned meeting at a fixed time"}, {"left": "due", "right": "expected to arrive or happen now"}, {"left": "pressure", "right": "stress at work"}, {"left": "effort", "right": "trying very hard"}], "explanation": "The report is due before our appointment, so there is a lot of pressure, and everyone must make an effort."}
  ],
  "B1|vocabulary|7|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "ambition", "right": "a dream to reach the top"}, {"left": "achievement", "right": "a great success after hard work"}, {"left": "organizer", "right": "a person who arranges a festival"}, {"left": "specialize", "right": "to focus on one field"}], "explanation": "Her ambition was to specialize as a festival organizer. Getting there was a great achievement."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "technical", "right": "connected with machines"}, {"left": "engineering", "right": "the work of building bridges and machines"}, {"left": "planning", "right": "thinking ahead about what to do"}, {"left": "policy", "right": "a rule that a company decides to follow"}], "explanation": "Good planning and a clear safety policy are important in engineering and other technical jobs."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "union", "right": "an organization that protects workers"}, {"left": "management", "right": "the bosses of a company"}, {"left": "administration", "right": "office work such as keeping files and answering letters"}, {"left": "marketing", "right": "ads and campaigns to sell things"}], "explanation": "The union met with management, while administration and marketing worked as usual."}
  ],
  "B1|vocabulary|7|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "expand", "right": "to grow and open more offices"}, {"left": "promote", "right": "to move a worker up to a higher job"}, {"left": "import", "right": "to buy goods from other countries", "type": "verb"}, {"left": "export", "right": "to sell goods to other countries", "type": "verb"}], "explanation": "The company plans to expand. It will promote two workers, then import new machines and export its own goods."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "employment", "right": "what you have when a company pays you to work"}, {"left": "unemployment", "right": "the number of people without jobs"}, {"left": "market", "right": "to advertise something so people buy it"}, {"left": "trade", "right": "buying and selling between countries", "type": "noun"}], "explanation": "When unemployment is high, we market our goods in other countries, because more trade brings employment."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "loss", "right": "less money coming in than going out"}, {"left": "profit", "right": "more money coming in than going out"}, {"left": "financial", "right": "connected with the money of a person or company"}, {"left": "economic", "right": "connected with the trade and industry of a country"}], "explanation": "The financial report shows a profit this year and a loss last year, for economic reasons."}
  ]
});
