/* Questions: B2 Vocabulary, theme 9 Work and Careers (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B2|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B2|vocabulary|9|mc|easy": [
    {"type": "mc", "prompt": "My ___ is only ten minutes from home, so I walk there every morning.", "options": ["workplace", "workforce", "manager", "reduction"], "explanation": "The place where you work is your workplace."},
    {"type": "mc", "prompt": "She has a ___ job from Monday to Friday, nine hours a day.", "options": ["full-time", "part-time", "useful", "sincere"], "explanation": "A job for the whole week is full-time.", "targetType": "adjective"},
    {"type": "mc", "prompt": "My brother is a student, so he has a ___ job in a shop on Saturdays.", "options": ["part-time", "full-time", "permanent", "sincere"], "explanation": "A job for only some of the week is part-time.", "targetType": "adjective"},
    {"type": "mc", "prompt": "We must finish the report today, because the ___ is at six this evening.", "options": ["deadline", "negotiation", "team", "concept"], "explanation": "The last time for finishing is the deadline."},
    {"type": "mc", "prompt": "Read every page of the ___ carefully before you sign your name.", "options": ["contract", "business", "aspect", "preference"], "explanation": "A written agreement that you sign is a contract.", "targetType": "noun"},
    {"type": "mc", "prompt": "After five years of good work, her ___ came, and she became a manager.", "options": ["promotion", "worker", "innovation", "selection"], "explanation": "A move to a higher job is a promotion."},
    {"type": "mc", "prompt": "Our newest ___ started on Monday and still does not know everyone's name.", "options": ["hire", "concept", "preference", "preparation"], "explanation": "A person who has just been given a job is a hire."},
    {"type": "mc", "prompt": "At the photo ___ on Saturday, we learned how to use light.", "options": ["workshop", "hire", "report", "approach"], "explanation": "A meeting where you learn by doing is a workshop."}
  ],
  "B2|vocabulary|9|mc|medium": [
    {"type": "mc", "prompt": "Our ___ checks the money records of the shop every month.", "options": ["accountant", "experience", "approach", "concept"], "explanation": "The job of checking money records belongs to an accountant."},
    {"type": "mc", "prompt": "We found our cleaner through the ___ in the town center.", "options": ["agency", "applicant", "workplace", "innovation"], "explanation": "A business that provides a service is an agency."},
    {"type": "mc", "prompt": "Each ___ for the job had to send a letter and a photo.", "options": ["applicant", "contract", "hire", "meeting"], "explanation": "Someone asking for a job is an applicant."},
    {"type": "mc", "prompt": "The old man, who could not carry his bags any more, had to ask for ___.", "options": ["assistance", "entrepreneur", "workshop", "company"], "explanation": "Help is assistance."},
    {"type": "mc", "prompt": "She works for a law ___ that has offices in three cities.", "options": ["firm", "occupation", "workshop", "task"], "explanation": "A company is a firm.", "targetType": "noun"},
    {"type": "mc", "prompt": "If your tooth hurts badly, you should see a ___ and not try to fix it yourself.", "options": ["professional", "deadline", "workshop", "meeting"], "explanation": "A trained person is a professional."},
    {"type": "mc", "prompt": "My uncle, who has worked at the bank for forty years, is looking forward to his ___.", "options": ["retirement", "expertise", "firm", "staff"], "explanation": "The time after you stop working is retirement."},
    {"type": "mc", "prompt": "He had been so unhappy with his boss for months that he finally decided to ___.", "options": ["resign", "consult", "dismiss", "accept"], "explanation": "To say that you will leave your job is to resign."}
  ],
  "B2|vocabulary|9|mc|hard": [
    {"type": "mc", "prompt": "Before you change your diet completely, you should ___ a doctor.", "options": ["consult", "dismiss", "resign", "commission"], "explanation": "To ask an expert for advice is to consult."},
    {"type": "mc", "prompt": "The company may ___ any worker who steals from the office.", "options": ["dismiss", "consult", "ask", "generate"], "explanation": "To tell someone to leave a job is to dismiss."},
    {"type": "mc", "prompt": "Our workers want to ___ with the manager about their pay and hours.", "options": ["negotiate", "dismiss", "recruit", "preserve"], "explanation": "To talk in order to agree is to negotiate."},
    {"type": "mc", "prompt": "This year, the army wants to ___ two hundred young people.", "options": ["recruit", "dismiss", "organize", "retain"], "explanation": "To find new people to join is to recruit.", "targetType": "verb"},
    {"type": "mc", "prompt": "After a long ___, the two companies agreed on a price.", "options": ["negotiation", "executive", "expertise", "placement"], "explanation": "Talks that try to reach an agreement are a negotiation."},
    {"type": "mc", "prompt": "On the form, write your name, your age and your ___.", "options": ["occupation", "accountant", "headquarters", "promotion"], "explanation": "A job is an occupation."},
    {"type": "mc", "prompt": "As a ___ member of the team, he gets the easy tasks first.", "options": ["junior", "full-time", "local", "sincere"], "explanation": "Lower in rank is junior."},
    {"type": "mc", "prompt": "The most ___ teacher at our school has worked here for thirty years.", "options": ["senior", "full-time", "part-time", "private"], "explanation": "Higher in rank is senior."}
  ],
  "B2|vocabulary|9|mc|veryhard": [
    {"type": "mc", "prompt": "Our city will ___ a local artist to paint a picture for the new station.", "options": ["commission", "recruit", "resign", "reinforce"], "explanation": "To ask someone to do a piece of work is to commission.", "targetType": "verb"},
    {"type": "mc", "prompt": "My aunt is the kind of ___ who starts new businesses with her own money.", "options": ["entrepreneur", "firm", "labor", "occupation"], "explanation": "Starting a business makes someone an entrepreneur."},
    {"type": "mc", "prompt": "Each ___ at the top of the company has a large office and a driver.", "options": ["executive", "workforce", "plan", "expansion"], "explanation": "A top manager is an executive.", "targetType": "noun"},
    {"type": "mc", "prompt": "We have asked her to help because her ___ in old buildings is famous.", "options": ["expertise", "accountant", "executive", "professional"], "explanation": "Special knowledge is expertise."},
    {"type": "mc", "prompt": "This company has many shops here, but its ___ is in another country.", "options": ["headquarters", "agency", "promotion", "workforce"], "explanation": "The main office is the headquarters."},
    {"type": "mc", "prompt": "Before machines, farm work needed a lot of hard ___.", "options": ["labor", "entrepreneur", "negotiation", "retirement"], "explanation": "Hard work is labor."},
    {"type": "mc", "prompt": "As part of her course, she has just done a short ___ at a newspaper.", "options": ["placement", "firm", "headquarters", "professional"], "explanation": "A short time of work for a student is a placement."},
    {"type": "mc", "prompt": "The factory will cut its ___ from nine hundred people to six hundred.", "options": ["workforce", "applicant", "placement", "retirement"], "explanation": "All the workers of a company are its workforce."}
  ],
  "B2|vocabulary|9|fill|easy": [
    {"type": "fill", "before": "Smoking is not allowed in the ", "after": "  , so people go outside.", "answer": "workplace", "bank": ["workplace", "executive", "preference"], "explanation": "The place where people work is the workplace."},
    {"type": "fill", "before": "After he left his ", "after": "  job, he worked only two days a week instead of five.", "answer": "full-time", "bank": ["full-time", "capable", "eager"], "explanation": "A job for the whole week is full-time.", "targetType": "adjective"},
    {"type": "fill", "before": "She does ", "after": "  work in the mornings and studies in the afternoons.", "answer": "part-time", "bank": ["part-time", "senior", "impatient"], "explanation": "Work for some of the week is part-time.", "targetType": "adjective"},
    {"type": "fill", "before": "If you miss the ", "after": "  , the magazine will not print your story.", "answer": "deadline", "bank": ["deadline", "professional", "phase"], "explanation": "The last time for finishing is the deadline."},
    {"type": "fill", "before": "The singer signed a new ", "after": "  with a big record company.", "answer": "contract", "bank": ["contract", "workshop", "preparation"], "explanation": "A written agreement is a contract.", "targetType": "noun"},
    {"type": "fill", "before": "My father is hoping for his first ", "after": "  at work, because he wants a higher salary.", "answer": "promotion", "bank": ["promotion", "retirement", "selection"], "explanation": "A move to a higher job is a promotion."},
    {"type": "fill", "before": "Our manager showed the new ", "after": "  where to sit on the first morning.", "answer": "hire", "bank": ["hire", "assistance", "placement"], "explanation": "A new worker is a hire."},
    {"type": "fill", "before": "Last week, the teachers went to a ", "after": "  about using computers in class.", "answer": "workshop", "bank": ["workshop", "preparation", "selection"], "explanation": "A meeting for learning a skill is a workshop."}
  ],
  "B2|vocabulary|9|fill|medium": [
    {"type": "fill", "before": "Ask your ", "after": "  about your taxes if you do not understand the numbers.", "answer": "accountant", "bank": ["accountant", "deadline", "expertise"], "explanation": "Money records are the work of an accountant."},
    {"type": "fill", "before": "The model found work through her ", "after": "  in the capital.", "answer": "agency", "bank": ["agency", "applicant", "entrepreneur"], "explanation": "A business that provides a service is an agency."},
    {"type": "fill", "before": "The company chose the best ", "after": "  after three interviews.", "answer": "applicant", "bank": ["applicant", "labor", "contract"], "explanation": "Someone asking for a job is an applicant."},
    {"type": "fill", "before": "With the ", "after": "  of a friend, I moved all my furniture in one day.", "answer": "assistance", "bank": ["assistance", "firm", "occupation"], "explanation": "Help is assistance."},
    {"type": "fill", "before": "My mother started her own small ", "after": "  and now employs six people.", "answer": "firm", "bank": ["firm", "workforce", "workplace"], "explanation": "A company is a firm.", "targetType": "noun"},
    {"type": "fill", "before": "Painting this house is not easy, so we should give the job to a ", "after": ".", "answer": "professional", "bank": ["professional", "headquarters", "promotion"], "explanation": "A trained person is a professional."},
    {"type": "fill", "before": "My grandmother has taken up gardening since her ", "after": " from the school.", "answer": "retirement", "bank": ["retirement", "labor", "negotiation"], "explanation": "The time after work stops is retirement."},
    {"type": "fill", "before": "If the company does not change, several managers will ", "after": "  next month.", "answer": "resign", "bank": ["resign", "consult", "recruit"], "explanation": "To leave your job by your own choice is to resign."}
  ],
  "B2|vocabulary|9|fill|hard": [
    {"type": "fill", "before": "You should ", "after": "  a lawyer before you sign such a big agreement.", "answer": "consult", "bank": ["consult", "negotiate", "resign", "transform"], "explanation": "To ask an expert for advice is to consult."},
    {"type": "fill", "before": "The driver had crashed the van for the third time, so they had to ", "after": " him.", "answer": "dismiss", "bank": ["dismiss", "negotiate", "commission", "check"], "explanation": "To tell someone to leave a job is to dismiss."},
    {"type": "fill", "before": "It is possible to ", "after": "  a lower rent if you stay for two years.", "answer": "negotiate", "bank": ["negotiate", "recruit", "commission", "consult"], "explanation": "To talk in order to agree is to negotiate."},
    {"type": "fill", "before": "The club wants to ", "after": "  new members, so it is giving free lessons.", "answer": "recruit", "bank": ["recruit", "negotiate", "commission", "extend"], "explanation": "To find new people is to recruit.", "targetType": "verb"},
    {"type": "fill", "before": "The peace ", "after": "  between the two countries lasted for eleven days.", "answer": "negotiation", "bank": ["negotiation", "expertise", "headquarters", "workplace"], "explanation": "Talks for an agreement are a negotiation."},
    {"type": "fill", "before": "Teaching is a hard but interesting ", "after": "  , and many people love it.", "answer": "occupation", "bank": ["occupation", "applicant", "assistance", "promotion"], "explanation": "A job is an occupation."},
    {"type": "fill", "before": "A ", "after": "  doctor must ask an older one before making a big decision.", "answer": "junior", "bank": ["junior", "full-time", "useful", "capable"], "explanation": "Lower in rank is junior."},
    {"type": "fill", "before": "These secret plans may only be seen by ", "after": " managers, not by new workers.", "answer": "senior", "bank": ["senior", "public", "eager", "sensitive"], "explanation": "Higher in rank is senior."}
  ],
  "B2|vocabulary|9|fill|veryhard": [
    {"type": "fill", "before": "Our museum decided to ", "after": "  a new statue from a young artist.", "answer": "commission", "bank": ["commission", "negotiate", "resign", "manage"], "explanation": "To ask someone to do a piece of work is to commission.", "targetType": "verb"},
    {"type": "fill", "before": "He was only twenty when he became the youngest ", "after": "  in town, with his own online shop.", "answer": "entrepreneur", "bank": ["entrepreneur", "agency", "contract", "deadline"], "explanation": "Starting a business makes someone an entrepreneur."},
    {"type": "fill", "before": "She works as a bank ", "after": "  , so her salary is very high.", "answer": "executive", "bank": ["executive", "aspect", "phase", "reduction"], "explanation": "A top manager is an executive.", "targetType": "noun"},
    {"type": "fill", "before": "We do not have the ", "after": "  to repair this machine, so we must call the maker.", "answer": "expertise", "bank": ["expertise", "agency", "assistance", "deadline"], "explanation": "Special knowledge is expertise."},
    {"type": "fill", "before": "Last year, the bank moved its ", "after": "  from the capital to a smaller city.", "answer": "headquarters", "bank": ["headquarters", "hire", "occupation", "retirement"], "explanation": "The main office is the headquarters."},
    {"type": "fill", "before": "The price of the house is high because of the cost of materials and ", "after": "  .", "answer": "labor", "bank": ["labor", "retirement", "negotiation", "workplace"], "explanation": "Work is labor."},
    {"type": "fill", "before": "This university helps each student to find the right ", "after": "  in a real company.", "answer": "placement", "bank": ["placement", "accountant", "contract", "labor"], "explanation": "A short time of work for a student is a placement."},
    {"type": "fill", "before": "Half of the ", "after": "  stayed at home during the storm, so the factory stopped.", "answer": "workforce", "bank": ["workforce", "entrepreneur", "hire", "office"], "explanation": "All the workers are the workforce."}
  ],
  "B2|vocabulary|9|tf|easy": [
    {"type": "tf", "prompt": "Your workplace is the bed where you sleep at night.", "answer": false, "target": "workplace", "explanation": "Workplace means the building or the room where people work."},
    {"type": "tf", "prompt": "People with a full-time job work for all of the normal week.", "answer": true, "target": "full-time", "explanation": "Full-time means for all of the normal working week.", "targetType": "adjective"},
    {"type": "tf", "prompt": "Someone with a part-time job works only some hours of the week.", "answer": true, "target": "part-time", "explanation": "Part-time means for only some of the normal working week.", "targetType": "adjective"},
    {"type": "tf", "prompt": "If there is a deadline, you can finish the work at any time you like.", "answer": false, "target": "deadline", "explanation": "Deadline means the last time or date by which something must be finished."},
    {"type": "tf", "prompt": "Before you sign a contract, you should read it.", "answer": true, "target": "contract", "explanation": "Contract means a written agreement that the law supports.", "targetType": "noun"},
    {"type": "tf", "prompt": "Getting a promotion means losing your job.", "answer": false, "target": "promotion", "explanation": "Promotion means a move to a more important job in a company."},
    {"type": "tf", "prompt": "Every new hire has worked in the company for twenty years.", "answer": false, "target": "hire", "explanation": "Hire means a person who has just been given a job."},
    {"type": "tf", "prompt": "In a workshop, people usually learn by doing things.", "answer": true, "target": "workshop", "explanation": "Workshop means a meeting where people learn a skill by doing things."}
  ],
  "B2|vocabulary|9|tf|medium": [
    {"type": "tf", "prompt": "Accountants are people who repair cars.", "answer": false, "target": "accountant", "explanation": "Accountant means a person whose job is to keep and check money records."},
    {"type": "tf", "prompt": "An agency is a business that provides a service for others.", "answer": true, "target": "agency", "explanation": "Agency means a business that provides a service for other people or companies."},
    {"type": "tf", "prompt": "Every applicant has already gotten the job.", "answer": false, "target": "applicant", "explanation": "Applicant means a person who asks for a job or a place by writing or filling in a form."},
    {"type": "tf", "prompt": "If you give someone assistance, you help that person.", "answer": true, "target": "assistance", "explanation": "Assistance means help."},
    {"type": "tf", "prompt": "A firm is a kind of company.", "answer": true, "target": "firm", "explanation": "Firm means a company or a business.", "targetType": "noun"},
    {"type": "tf", "prompt": "Professionals are people with no training at all.", "answer": false, "target": "professional", "explanation": "Professional means a person who does a job that needs special training."},
    {"type": "tf", "prompt": "Retirement is the time when people start their first job.", "answer": false, "target": "retirement", "explanation": "Retirement means the time of life after you stop working."},
    {"type": "tf", "prompt": "People who resign decide to leave their jobs.", "answer": true, "target": "resign", "explanation": "Resign means to say that you will leave your job."}
  ],
  "B2|vocabulary|9|tf|hard": [
    {"type": "tf", "prompt": "To consult an expert means to ask for advice.", "answer": true, "target": "consult", "explanation": "Consult means to ask an expert for information or advice."},
    {"type": "tf", "prompt": "When a company dismisses you, it gives you a better job.", "answer": false, "target": "dismiss", "explanation": "Dismiss means to tell someone to leave a job."},
    {"type": "tf", "prompt": "People negotiate when they want to reach an agreement.", "answer": true, "target": "negotiate", "explanation": "Negotiate means to talk with someone in order to reach an agreement."},
    {"type": "tf", "prompt": "To recruit workers means to send them away.", "answer": false, "target": "recruit", "explanation": "Recruit means to find new people to work or to join.", "targetType": "verb"},
    {"type": "tf", "prompt": "A negotiation is a set of talks between two sides.", "answer": true, "target": "negotiation", "explanation": "Negotiation means talks that try to reach an agreement."},
    {"type": "tf", "prompt": "Your occupation is the street where you live.", "answer": false, "target": "occupation", "explanation": "Occupation means a job."},
    {"type": "tf", "prompt": "Junior workers have a higher position than their bosses.", "answer": false, "target": "junior", "explanation": "Junior means lower in position or rank."},
    {"type": "tf", "prompt": "Senior staff have a high position in a company.", "answer": true, "target": "senior", "explanation": "Senior means higher in position or rank."}
  ],
  "B2|vocabulary|9|tf|veryhard": [
    {"type": "tf", "prompt": "To commission a song means to ask someone to write it for you.", "answer": true, "target": "commission", "explanation": "Commission means to ask someone to do a piece of work for you.", "targetType": "verb"},
    {"type": "tf", "prompt": "Entrepreneurs never take any risk with money.", "answer": false, "target": "entrepreneur", "explanation": "Entrepreneur means a person who starts a business and takes money risks."},
    {"type": "tf", "prompt": "Executives are people with important positions in a company.", "answer": true, "target": "executive", "explanation": "Executive means a manager with an important position in a company.", "targetType": "noun"},
    {"type": "tf", "prompt": "If you have expertise in something, you know nothing about it.", "answer": false, "target": "expertise", "explanation": "Expertise means special skill or knowledge."},
    {"type": "tf", "prompt": "The headquarters of a company is its main office.", "answer": true, "target": "headquarters", "explanation": "Headquarters means the main office of an organization."},
    {"type": "tf", "prompt": "Labor means a long vacation by the sea.", "answer": false, "target": "labor", "explanation": "Labor means work, or all the people who work."},
    {"type": "tf", "prompt": "On a placement, a student gets experience of real work.", "answer": true, "target": "placement", "explanation": "Placement means a short period of work for a student, in order to get experience."},
    {"type": "tf", "prompt": "The workforce of a factory is the machines and nothing else.", "answer": false, "target": "workforce", "explanation": "Workforce means all the people who work in a company or a country."}
  ],
  "B2|vocabulary|9|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "workplace", "right": "where you go to do your job, such as an office or a factory"}, {"left": "deadline", "right": "Friday at five, if your report must be ready by then"}, {"left": "promotion", "right": "a step up, for example from worker to manager"}, {"left": "part-time", "right": "only three mornings a week", "type": "adjective"}], "explanation": "At her workplace, she met every deadline, so her part-time job soon brought a promotion."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "full-time", "right": "from Monday to Friday, all day", "type": "adjective"}, {"left": "contract", "right": "a paper that you sign before you start a job", "type": "noun"}, {"left": "hire", "right": "the new person who started last Monday"}, {"left": "workshop", "right": "a practical lesson where a group tries a new skill"}], "explanation": "Our new hire signed a full-time contract and then joined a workshop."}
  ],
  "B2|vocabulary|9|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "accountant", "right": "the person who looks after the money records of a shop"}, {"left": "agency", "right": "a business that finds actors, singers or waiters for others"}, {"left": "assistance", "right": "the help that you give to a person in trouble"}, {"left": "retirement", "right": "the years when a person of seventy no longer goes to work"}], "explanation": "Our accountant found an agency that gave my father assistance before his retirement."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "applicant", "right": "someone who sends a form because he or she wants the job"}, {"left": "firm", "right": "a company, such as a small business that builds houses", "type": "noun"}, {"left": "professional", "right": "a doctor or a lawyer, for example, with long training"}, {"left": "resign", "right": "to write to your boss that you will leave"}], "explanation": "One applicant was a professional who had to resign from another firm first."}
  ],
  "B2|vocabulary|9|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "consult", "right": "to go to a lawyer for advice"}, {"left": "negotiation", "right": "long talks between two sides about pay"}, {"left": "occupation", "right": "the word that you write after \"Job\" on a form"}, {"left": "junior", "right": "at the bottom level of the team"}], "explanation": "The junior lawyer likes negotiation and chose this occupation, but he still has to consult an older lawyer."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "dismiss", "right": "to send a worker away from the job"}, {"left": "negotiate", "right": "to talk about the price until both sides agree"}, {"left": "recruit", "right": "to look for new people for the team", "type": "verb"}, {"left": "senior", "right": "at a high level, with many years in the company"}], "explanation": "A senior manager can recruit and dismiss workers, and she can also negotiate their pay."}
  ],
  "B2|vocabulary|9|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "commission", "right": "to order a painting from an artist", "type": "verb"}, {"left": "entrepreneur", "right": "someone who opens a new business with their own money"}, {"left": "expertise", "right": "deep knowledge that few people have"}, {"left": "labor", "right": "hard work, such as building a road by hand"}], "explanation": "The entrepreneur will commission a report from a person with expertise in farm labor."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "executive", "right": "a top manager who makes big decisions", "type": "noun"}, {"left": "headquarters", "right": "the central building of a global company"}, {"left": "placement", "right": "a month of work that a student does to learn"}, {"left": "workforce", "right": "everybody who is employed by one factory"}], "explanation": "One executive at the headquarters said that a placement is a good way to join the workforce."}
  ]
});
