/* Academic Word List questions, Stage 1 (sublist 1). Key "<stage>.<round>"; the correct answer is stored first. Built from the
   private drafts: do not edit by hand. */
Object.assign(GAME_DATA.awl.rounds, {
  "1.1": {
    "easy": [
      {"type": "mc", "prompt": "Before writing a report, researchers ___ the results of their experiment.", "options": ["analyze", "export", "finance", "consume"], "explanation": "To analyze results is to study them carefully."},
      {"type": "mc", "prompt": "Most earthquakes ___ where two parts of the earth's surface meet.", "options": ["occur", "proceed", "cooperate", "respond"], "explanation": "To occur is to happen, as earthquakes often do in certain places."},
      {"type": "mc", "prompt": "The invention of the internet brought ___ changes to daily life.", "options": ["significant", "legal", "annual", "final"], "explanation": "Significant changes are large and important ones."},
      {"type": "mc", "prompt": "Farmers in this ___ depend on the river for water.", "options": ["area", "method", "theory", "percent"], "explanation": "An area is a part of a place, such as a part of a country."},
      {"type": "fill", "before": "Large factories often ", "after": " jobs for local people.", "answer": "create", "bank": ["create", "analyze", "assume"], "explanation": "To create jobs is to make new work for people."},
      {"type": "fill", "before": "Price is a key ", "after": " when people decide what to buy.", "answer": "factor", "bank": ["factor", "income", "economy"], "explanation": "A factor is one of the things that affect a decision or a result."},
      {"type": "fill", "before": "Many schools have a clear ", "after": " on the use of phones.", "answer": "policy", "bank": ["policy", "source", "formula"], "explanation": "A policy is a plan or rule that an organization decides to follow."},
      {"type": "fill", "before": "Families with a low ", "after": " often spend most of it on basic needs.", "answer": "income", "bank": ["income", "structure", "section"], "explanation": "Income is the money that a person or family receives."},
      {"type": "tf", "prompt": "Data are facts and numbers that can be collected and studied.", "answer": true, "target": "data", "explanation": "Collected facts and numbers are called data, and researchers study them."},
      {"type": "tf", "prompt": "If an action is legal, it is against the law.", "answer": false, "target": "legal", "explanation": "Legal means allowed by the law."}
    ],
    "hard": [
      {"type": "mc", "prompt": "Economists argue that investment in public transport can ___ jobs while also reducing traffic in large cities.", "options": ["create", "assess", "define", "estimate"], "explanation": "Here, to create jobs is to make new work possible."},
      {"type": "mc", "prompt": "Genes influence health, but diet is another important ___ that affects the risk of heart disease.", "options": ["factor", "method", "section", "process"], "explanation": "Diet is one factor, or cause among others, that influences the risk of disease."},
      {"type": "mc", "prompt": "Households that earn a higher ___ from their work tend to spend a smaller proportion of it on food.", "options": ["income", "benefit", "output", "ratio"], "explanation": "Income is the money that is earned from work or other sources."},
      {"type": "mc", "prompt": "No law prohibited the company's pricing methods, which were therefore entirely ___, although many consumers considered them unfair.", "options": ["legal", "appropriate", "rational", "accurate"], "explanation": "Something legal is allowed by the law, even if people think that it is unfair."},
      {"type": "fill", "before": "Before quoting any of the recorded interviews, researchers ", "after": " the answers carefully in order to identify common themes.", "answer": "analyze", "bank": ["analyze", "edit", "cite", "publish"], "explanation": "Researchers analyze interviews by examining the answers closely to find patterns."},
      {"type": "fill", "before": "Medical errors are most likely to ", "after": " at the moment when tired staff hand over patients to colleagues.", "answer": "occur", "bank": ["occur", "persist", "vary", "decline"], "explanation": "Errors occur, or take place, most often when information passes between tired people."},
      {"type": "fill", "before": "Even a small rise in global temperature can have a ", "after": " effect on farming, particularly in dry regions.", "answer": "significant", "bank": ["significant", "mutual", "previous", "flexible"], "explanation": "A significant effect is one that is large enough to matter."},
      {"type": "fill", "before": "Without reliable ", "after": " on the number of patients, health authorities cannot plan how many nurses to train.", "answer": "data", "bank": ["data", "income", "labor", "credit"], "explanation": "Planners need data, meaning reliable figures, before they can decide how many nurses to train."},
      {"type": "tf", "prompt": "A policy is a law that a court creates after deciding a particular case.", "answer": false, "target": "policy", "explanation": "A policy is a plan of action agreed by a government or an organization."},
      {"type": "tf", "prompt": "In academic writing, an area of research is a particular subject or field that scholars study.", "answer": true, "target": "area", "explanation": "In study, an area is a field with its own subjects and questions."}
    ]
  },
  "1.2": {
    "easy": [
      {"type": "mc", "prompt": "Doctors need to ___ each patient's health before an operation.", "options": ["assess", "export", "consume", "publish"], "explanation": "To assess health is to examine it and judge its condition."},
      {"type": "mc", "prompt": "Most jobs in modern hospitals ___ special training.", "options": ["require", "invest", "legislate", "construct"], "explanation": "Jobs that require training cannot be done without it."},
      {"type": "mc", "prompt": "The two sisters have very ___ ideas about education.", "options": ["similar", "legal", "annual", "available"], "explanation": "Similar ideas are almost the same, although not exactly the same."},
      {"type": "mc", "prompt": "This is a simple ___ for learning new words.", "options": ["method", "economy", "sector", "income"], "explanation": "A method is a planned way of doing something."},
      {"type": "fill", "before": "Tourism is important for the ", "after": " of many small islands.", "answer": "economy", "bank": ["economy", "formula", "paragraph"], "explanation": "The economy is the system of money, trade and business in a country."},
      {"type": "fill", "before": "Parents play an important ", "after": " in a child's education.", "answer": "role", "bank": ["role", "section", "method"], "explanation": "A role is the part that a person plays in a situation."},
      {"type": "fill", "before": "The local ", "after": " has closed the old bridge for safety reasons.", "answer": "authority", "bank": ["authority", "theory", "percent"], "explanation": "The authority is the official group that has the power to act in that area."},
      {"type": "fill", "before": "Dictionaries ", "after": " words and give examples of their use.", "answer": "define", "bank": ["define", "assume", "occupy"], "explanation": "Dictionaries define words by saying what they mean."},
      {"type": "tf", "prompt": "Countries export goods when they sell them to other countries.", "answer": true, "target": "export", "explanation": "Selling goods to another country is called exporting them."},
      {"type": "tf", "prompt": "The context of a word is the way it is spelled.", "answer": false, "target": "context", "explanation": "The context is the words and situation around it."}
    ],
    "hard": [
      {"type": "mc", "prompt": "A sharp rise in fuel prices can slow the growth of the national ___ for several months.", "options": ["economy", "environment", "theory", "context"], "explanation": "The national economy includes all the business and trade of a country."},
      {"type": "mc", "prompt": "Public libraries continue to play a central ___ in providing people with free access to information.", "options": ["role", "item", "sector", "phase"], "explanation": "Libraries have a central role, or job, in giving people access to information."},
      {"type": "mc", "prompt": "Parking permits are usually issued by the local ___ responsible for roads and public spaces.", "options": ["authority", "formula", "period", "grade"], "explanation": "A local authority is an official body that controls services such as parking."},
      {"type": "mc", "prompt": "Countries with few natural resources often ___ services such as banking in order to earn money from abroad.", "options": ["export", "consume", "locate", "restrict"], "explanation": "To export services is to sell them to customers in other countries."},
      {"type": "fill", "before": "Insurance companies usually send an expert to ", "after": " the damage before they agree to pay.", "answer": "assess", "bank": ["assess", "distribute", "construct", "legislate"], "explanation": "Insurers assess damage to judge how serious and expensive it is."},
      {"type": "fill", "before": "Because the procedures are complex, new employees usually ", "after": " several weeks of careful training and practice.", "answer": "require", "bank": ["require", "export", "manipulate", "publish"], "explanation": "To require something is to need it."},
      {"type": "fill", "before": "Although the two studies used different methods, they reached very ", "after": " conclusions about the importance of sleep.", "answer": "similar", "bank": ["similar", "adjacent", "nuclear", "federal"], "explanation": "Results that are similar are very much alike."},
      {"type": "fill", "before": "The meaning of this expression depends heavily on the ", "after": " in which it is used.", "answer": "context", "bank": ["context", "income", "percent", "labor"], "explanation": "The context is the words and situation around an expression, which help to show its meaning."},
      {"type": "tf", "prompt": "In research, a method is a planned way of collecting and studying information.", "answer": true, "target": "method", "explanation": "A research method describes how information will be collected and studied."},
      {"type": "tf", "prompt": "To define a term is to translate it into another language.", "answer": false, "target": "define", "explanation": "To define a term is to state its meaning."}
    ]
  },
  "1.3": {
    "easy": [
      {"type": "mc", "prompt": "It is wrong to ___ the worst before checking the facts.", "options": ["assume", "export", "finance", "construct"], "explanation": "To assume something is to accept it as true without proof."},
      {"type": "mc", "prompt": "One ___ of walking to school is regular exercise.", "options": ["benefit", "theory", "contract", "formula"], "explanation": "A benefit is a good result that something brings."},
      {"type": "mc", "prompt": "Fresh fruit is a good ___ of energy for children.", "options": ["source", "role", "method", "item"], "explanation": "A source is what something comes from, so food is a source of energy."},
      {"type": "mc", "prompt": "Equal treatment is a basic ___ of a good legal system.", "options": ["principle", "percent", "label", "paragraph"], "explanation": "A principle is a basic rule or idea that a system is built on."},
      {"type": "fill", "before": "Scientists are doing ", "after": " into the causes of the disease.", "answer": "research", "bank": ["research", "labor", "income"], "explanation": "Research is careful study that aims to discover new facts."},
      {"type": "fill", "before": "Building the bridge took months of hard ", "after": ".", "answer": "labor", "bank": ["labor", "data", "index"], "explanation": "Labor means work, especially hard physical work."},
      {"type": "fill", "before": "The answers are in the last ", "after": " of the book.", "answer": "section", "bank": ["section", "source", "benefit"], "explanation": "A section is one of the parts that a book is divided into."},
      {"type": "fill", "before": "A week must always ", "after": " of seven days and nights.", "answer": "consist", "bank": ["consist", "dispose", "conceive"], "explanation": "To consist of seven days means to be made up of them."},
      {"type": "tf", "prompt": "To identify a problem is to recognize what it is.", "answer": true, "target": "identify", "explanation": "To identify something is to find out or show what it is."},
      {"type": "tf", "prompt": "If a room is available, other people are already using it.", "answer": false, "target": "available", "explanation": "An available room is free to use."}
    ],
    "hard": [
      {"type": "mc", "prompt": "Recent ___ into sleep suggests that going to bed at regular times can improve concentration.", "options": ["research", "context", "finance", "job"], "explanation": "Research on sleep is the careful study that scientists carry out to learn more about it."},
      {"type": "mc", "prompt": "In many building projects, the cost of ___ is often higher than the cost of materials.", "options": ["labor", "credit", "consent", "grant"], "explanation": "Labor costs are the money paid to the people who do the work."},
      {"type": "mc", "prompt": "Each ___ of the report deals with a different and important aspect of public health.", "options": ["section", "economy", "theory", "percent"], "explanation": "A section of a report is a separate part that deals with its own subject."},
      {"type": "mc", "prompt": "Blood tests help doctors to ___ the particular virus that is causing a patient's illness.", "options": ["identify", "transport", "consume", "publish"], "explanation": "To identify a virus is to find out exactly which one it is."},
      {"type": "fill", "before": "Researchers cannot simply ", "after": " that a pattern found in one country will appear everywhere else.", "answer": "assume", "bank": ["assume", "respond", "invest", "legislate"], "explanation": "To assume is to believe that something is true before it has been shown."},
      {"type": "fill", "before": "The chief ", "after": " of public transport is that it helps to reduce traffic and pollution in crowded cities.", "answer": "benefit", "bank": ["benefit", "ratio", "phase", "paragraph"], "explanation": "The chief benefit of something is its main advantage."},
      {"type": "fill", "before": "Historians often treat private letters as a valuable ", "after": " of information about daily life in the past.", "answer": "source", "bank": ["source", "formula", "target", "scheme"], "explanation": "A source of information is anything that provides it, such as an old letter."},
      {"type": "fill", "before": "Since last week, the latest figures have been ", "after": " to the public on the official website.", "answer": "available", "bank": ["available", "similar", "adjacent", "mutual"], "explanation": "Available figures can be seen or used by anyone who wants them."},
      {"type": "tf", "prompt": "A principle is a detailed plan that a company makes for the next year.", "answer": false, "target": "principle", "explanation": "A principle is a basic rule or idea."},
      {"type": "tf", "prompt": "If a committee consists of six members, six people make up that committee.", "answer": true, "target": "consist", "explanation": "A group that consists of six people is made up of exactly six."}
    ]
  },
  "1.4": {
    "easy": [
      {"type": "mc", "prompt": "Dark clouds often ___ that rain is coming.", "options": ["indicate", "distribute", "export", "construct"], "explanation": "To indicate something is to be a sign of it."},
      {"type": "mc", "prompt": "Many science projects ___ careful work with numbers and tools.", "options": ["involve", "consume", "locate", "abandon"], "explanation": "Work that involves numbers includes them as a necessary part."},
      {"type": "mc", "prompt": "Scientists often test a new ___ by doing experiments.", "options": ["theory", "phase", "percent", "income"], "explanation": "A theory is an idea that tries to explain why something happens."},
      {"type": "mc", "prompt": "Waste from factories can damage the natural ___.", "options": ["environment", "formula", "approach", "label"], "explanation": "The environment is the natural world of air, water, plants and animals."},
      {"type": "fill", "before": "Most workers sign a written ", "after": " before they start a new job.", "answer": "contract", "bank": ["contract", "theory", "sector"], "explanation": "A contract is a written agreement that the law supports."},
      {"type": "fill", "before": "In mathematics, the word ", "after": " means one part in every hundred.", "answer": "percent", "bank": ["percent", "grant", "credit"], "explanation": "The word percent shows how many parts there are in every hundred."},
      {"type": "fill", "before": "The teacher tried a new ", "after": " to help shy students speak.", "answer": "approach", "bank": ["approach", "section", "item"], "explanation": "An approach is a way of dealing with a task or a problem."},
      {"type": "fill", "before": "Every student learns the chemical ", "after": " for water at school.", "answer": "formula", "bank": ["formula", "index", "job"], "explanation": "A chemical formula uses letters and numbers to show what something is made of."},
      {"type": "tf", "prompt": "To distribute books is to give them to many people.", "answer": true, "target": "distribute", "explanation": "To distribute something is to hand it out to a number of people."},
      {"type": "tf", "prompt": "A specific question is very wide and very general.", "answer": false, "target": "specific", "explanation": "A specific question is exact and detailed."}
    ],
    "hard": [
      {"type": "mc", "prompt": "Both sides must read the ___ carefully, since it sets out their rights and duties.", "options": ["contract", "formula", "environment", "ratio"], "explanation": "A contract sets out what each side has agreed to do."},
      {"type": "mc", "prompt": "In statistics, one ___ represents a single part out of every hundred in a total.", "options": ["percent", "phase", "period", "series"], "explanation": "One percent is one of the hundred equal parts of a whole."},
      {"type": "mc", "prompt": "This study takes a different ___ to the problem by asking the patients for their opinions.", "options": ["approach", "source", "sector", "index"], "explanation": "An approach to a problem is the way in which someone chooses to study or solve it."},
      {"type": "mc", "prompt": "Aid agencies work with local volunteers to ___ clean water to families after natural disasters.", "options": ["distribute", "consume", "compile", "cite"], "explanation": "Volunteers distribute water by taking it to the many families who need it."},
      {"type": "fill", "before": "The results of the survey ", "after": " that many students prefer to study in quiet places.", "answer": "indicate", "bank": ["indicate", "invest", "legislate", "transport"], "explanation": "Results that indicate a preference point to it or show it."},
      {"type": "fill", "before": "Modern medical research projects often ", "after": " close cooperation between teams of scientists in several countries.", "answer": "involve", "bank": ["involve", "publish", "compute", "manipulate"], "explanation": "To involve something is to include it as a necessary part."},
      {"type": "fill", "before": "According to the ", "after": " of evolution, animals and plants gradually change over very long periods of time.", "answer": "theory", "bank": ["theory", "contract", "job", "item"], "explanation": "The theory of evolution is the scientific explanation of how living things change."},
      {"type": "fill", "before": "Patients should be given ", "after": " instructions about how and when to take their new medicine.", "answer": "specific", "bank": ["specific", "annual", "legal", "adjacent"], "explanation": "Specific instructions are exact and detailed, so that no doubt remains."},
      {"type": "tf", "prompt": "The natural environment includes the air, water and land that surround all forms of life.", "answer": true, "target": "environment", "explanation": "The natural surroundings of living creatures are called the environment."},
      {"type": "tf", "prompt": "A formula is a set of general ideas that explains why something happens.", "answer": false, "target": "formula", "explanation": "A formula is a rule or fact written in symbols."}
    ]
  },
  "1.5": {
    "easy": [
      {"type": "mc", "prompt": "Emergency services must ___ quickly to calls for help.", "options": ["respond", "conform", "contribute", "cooperate"], "explanation": "To respond is to answer or act when something happens."},
      {"type": "mc", "prompt": "Climate change is an important ___ for many young people.", "options": ["issue", "structure", "sector", "contract"], "explanation": "An issue is an important subject that people discuss or worry about."},
      {"type": "mc", "prompt": "The museum was closed for a short ___ last year.", "options": ["period", "formula", "index", "income"], "explanation": "A period is a length of time."},
      {"type": "mc", "prompt": "Many people work in the tourism ___ here.", "options": ["sector", "theory", "percent", "label"], "explanation": "A sector is one part of the economy, such as tourism or farming."},
      {"type": "fill", "before": "This old building still has a very strong ", "after": ".", "answer": "structure", "bank": ["structure", "issue", "period"], "explanation": "A structure is something that has been built, for example a building or a bridge."},
      {"type": "fill", "before": "In large companies, one manager is usually head of ", "after": ".", "answer": "finance", "bank": ["finance", "area", "role"], "explanation": "Finance is the management of money."},
      {"type": "fill", "before": "The town plans to ", "after": " a new school next year.", "answer": "establish", "bank": ["establish", "export", "recover"], "explanation": "To establish a school is to start it so that it can continue for a long time."},
      {"type": "fill", "before": "Many useful medicines ", "after": " from plants in forests.", "answer": "derive", "bank": ["derive", "migrate", "collapse"], "explanation": "Medicines that derive from plants are made from something that comes from them."},
      {"type": "tf", "prompt": "To interpret a result is to explain what it shows.", "answer": true, "target": "interpret", "explanation": "To interpret a result is to explain its meaning."},
      {"type": "tf", "prompt": "If something is evident, it is hidden and hard to see.", "answer": false, "target": "evident", "explanation": "Something evident is clear and easy to see."}
    ],
    "hard": [
      {"type": "mc", "prompt": "Engineers carefully examined the ___ of the bridge to make sure that it was still safe.", "options": ["structure", "income", "labor", "percent"], "explanation": "The structure of a bridge is the way in which its parts are built and joined."},
      {"type": "mc", "prompt": "Without adequate ___, many small businesses may find it difficult to buy essential new equipment.", "options": ["finance", "consent", "context", "environment"], "explanation": "Finance is the money that a business needs in order to buy things and grow."},
      {"type": "mc", "prompt": "The charity used public donations to ___ several new health centers in areas far from any large city.", "options": ["establish", "consume", "interpret", "compile"], "explanation": "To establish a center is to set it up so that it can last."},
      {"type": "mc", "prompt": "Doctors must be specially trained to ___ the results of these medical scans quickly and accurately.", "options": ["interpret", "export", "finance", "invest"], "explanation": "Doctors interpret a scan by deciding what the picture shows."},
      {"type": "fill", "before": "Schools are expected to ", "after": " promptly when parents raise concerns about the safety of their children.", "answer": "respond", "bank": ["respond", "proceed", "vary", "persist"], "explanation": "To respond to a concern is to reply to it or take action."},
      {"type": "fill", "before": "Access to clean drinking water remains a serious ", "after": " in many parts of the world.", "answer": "issue", "bank": ["issue", "formula", "ratio", "grant"], "explanation": "An issue such as water supply is a serious problem that needs attention."},
      {"type": "fill", "before": "The study followed the same group of young children over a ", "after": " of ten years.", "answer": "period", "bank": ["period", "sector", "theory", "method"], "explanation": "A period of ten years is the length of time that the study covered."},
      {"type": "fill", "before": "It soon became ", "after": " that the original plan would cost far more than the council had first expected.", "answer": "evident", "bank": ["evident", "legal", "similar", "annual"], "explanation": "Something evident is clear and easy to notice."},
      {"type": "tf", "prompt": "The public sector includes all the services that are run by the government.", "answer": true, "target": "sector", "explanation": "Services paid for and run by the government form the public sector."},
      {"type": "tf", "prompt": "If one word derives from another, it is a translation of that word.", "answer": false, "target": "derive", "explanation": "The word comes from the other one."}
    ]
  },
  "1.6": {
    "easy": [
      {"type": "mc", "prompt": "It is hard to ___ how long the journey will take.", "options": ["estimate", "export", "consume", "construct"], "explanation": "To estimate something is to guess it carefully from what is known."},
      {"type": "mc", "prompt": "Prices often ___ from one shop to another.", "options": ["vary", "derive", "recover", "migrate"], "explanation": "Prices vary when they are different from one place to another."},
      {"type": "mc", "prompt": "Learning a language is a slow ___ for most adults.", "options": ["process", "concept", "area", "topic"], "explanation": "A process is a series of steps that leads to a result."},
      {"type": "mc", "prompt": "Smoking is a ___ cause of heart disease.", "options": ["major", "legal", "similar", "final"], "explanation": "Major means very large or important."},
      {"type": "fill", "before": "Young children often find the ", "after": " of time difficult.", "answer": "concept", "bank": ["concept", "contract", "job"], "explanation": "A concept is a general idea, such as time or freedom."},
      {"type": "fill", "before": "The main ", "after": " of the heart is to move blood.", "answer": "function", "bank": ["function", "ratio", "label"], "explanation": "The function of an organ is the job that it does."},
      {"type": "fill", "before": "Every ", "after": " has the right to a good education.", "answer": "individual", "bank": ["individual", "theory", "policy"], "explanation": "An individual is one single person."},
      {"type": "fill", "before": "Governments can ", "after": " to protect the health of workers.", "answer": "legislate", "bank": ["legislate", "collapse", "coincide"], "explanation": "To legislate is to make new laws."},
      {"type": "tf", "prompt": "To proceed with a plan is to continue with it.", "answer": true, "target": "proceed", "explanation": "To proceed means to go on with something that has been started."},
      {"type": "tf", "prompt": "If students constitute half of a town, they are a tiny part of it.", "answer": false, "target": "constitute", "explanation": "They make up half of the town."}
    ],
    "hard": [
      {"type": "mc", "prompt": "Young children often struggle with the abstract ___ of time until they reach school age.", "options": ["concept", "sector", "item", "income"], "explanation": "A concept is an abstract idea, which is why it can be hard for children."},
      {"type": "mc", "prompt": "The primary ___ of the liver is to remove harmful substances from a person's blood.", "options": ["function", "area", "contract", "formula"], "explanation": "The function of the liver is the work that it does for the body."},
      {"type": "mc", "prompt": "A good legal system should protect the rights of every ___, regardless of age or religion.", "options": ["individual", "concept", "phase", "process"], "explanation": "Every individual, meaning each separate person, should have the same rights."},
      {"type": "mc", "prompt": "Once all the safety checks have been completed, engineers can ___ with the next stage of construction.", "options": ["proceed", "coincide", "cooperate", "respond"], "explanation": "To proceed with construction is to move on to the next part of the work."},
      {"type": "fill", "before": "By studying very old rocks, scientists ", "after": " that the Earth is billions of years old.", "answer": "estimate", "bank": ["estimate", "ensure", "specify", "transmit"], "explanation": "Scientists estimate an age by calculating it as closely as the evidence allows."},
      {"type": "fill", "before": "Opinions about the best way to learn a language ", "after": " widely among teachers and researchers.", "answer": "vary", "bank": ["vary", "consist", "collapse", "function"], "explanation": "Opinions that vary are not the same from one person to another."},
      {"type": "fill", "before": "Recycling paper is a complex ", "after": " that involves several different stages, from collection to drying.", "answer": "process", "bank": ["process", "ratio", "policy", "percent"], "explanation": "A process such as recycling passes through several stages in order."},
      {"type": "fill", "before": "Small family businesses ", "after": " a large proportion of all the companies operating in the region.", "answer": "constitute", "bank": ["constitute", "consume", "locate", "export"], "explanation": "To constitute a part of a group is to make up or form that part."},
      {"type": "tf", "prompt": "In history, a major change is one that is large and important.", "answer": true, "target": "major", "explanation": "A change that is called major has great size or importance."},
      {"type": "tf", "prompt": "To legislate is to decide whether a person accused of a crime is guilty.", "answer": false, "target": "legislate", "explanation": "To legislate is to make laws."}
    ]
  }
});
