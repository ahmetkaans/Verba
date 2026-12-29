/* Questions: C1 Vocabulary, theme 18 Law and Crime (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|18|mc|easy": [
    {"type": "mc", "prompt": "The neighbors decided to ___ the builder for the damage to their wall.", "options": ["sue", "testify", "stab", "inspect"], "explanation": "To sue is to take someone to court."},
    {"type": "mc", "prompt": "The police cannot search a private house unless a judge has signed the ___.", "options": ["warrant", "custody", "abuse", "confession"], "explanation": "A warrant gives legal permission.", "targetType": "noun"},
    {"type": "mc", "prompt": "The law treats ___ as one of the most serious crimes against a person.", "options": ["rape", "custody", "motive", "scam"], "explanation": "Rape is forced sex and is a serious crime.", "targetType": "noun"},
    {"type": "mc", "prompt": "The man was taken into ___ and will appear before a judge tomorrow.", "options": ["custody", "motive", "assault", "ward"], "explanation": "Custody means being held by the police."},
    {"type": "mc", "prompt": "In court, the ___ sat next to the lawyer and listened without a word.", "options": ["accused", "warrant", "motive", "confession"], "explanation": "The accused is the person charged."},
    {"type": "mc", "prompt": "After two days of questions, the thief decided to ___ to the crime.", "options": ["confess", "sue", "kidnap", "stab"], "explanation": "To confess is to admit what you did."},
    {"type": "mc", "prompt": "A neighbor called the police because a ___ man was looking into parked cars.", "options": ["suspicious", "legitimate", "liable", "judicial"], "explanation": "Suspicious behavior makes you worry."},
    {"type": "mc", "prompt": "The football player was charged with ___ after he hit a fan in the face.", "options": ["assault", "custody", "ward", "inmate"], "explanation": "Assault is attacking someone.", "targetType": "noun"}
  ],
  "C1|vocabulary|18|mc|medium": [
    {"type": "mc", "prompt": "The judge set ___ at ten thousand dollars, so the man could go home until the trial.", "options": ["bail", "raid", "prosecution", "testimony"], "explanation": "Bail lets a person wait at home."},
    {"type": "mc", "prompt": "The ___ of the only witness changed the whole case.", "options": ["testimony", "detention", "enforcement", "verdict"], "explanation": "Testimony is what a witness says."},
    {"type": "mc", "prompt": "The ___ asked the jury to find the man guilty.", "options": ["prosecutor", "investigator", "detention", "plea"], "explanation": "A prosecutor argues against the accused."},
    {"type": "mc", "prompt": "Police found the missing computers during an early morning ___ on the warehouse.", "options": ["raid", "verdict", "breach", "conviction"], "explanation": "A raid is a sudden police visit.", "targetType": "noun"},
    {"type": "mc", "prompt": "Many countries have ended the ___ of prisoners, even for the worst crimes.", "options": ["execution", "testimony", "breach", "inspection"], "explanation": "Execution is killing as a legal punishment."},
    {"type": "mc", "prompt": "After three days of discussion, the jury returned its ___: not guilty.", "options": ["verdict", "raid", "enforcement", "inspection"], "explanation": "A verdict is the court's decision."},
    {"type": "mc", "prompt": "The ___ must prove its case; the defense does not have to prove anything.", "options": ["prosecution", "bail", "breach", "plea"], "explanation": "The prosecution brings the charge."},
    {"type": "mc", "prompt": "Selling the designs to a rival was a clear ___ of the contract.", "options": ["breach", "bail", "plea", "detention"], "explanation": "A breach breaks an agreement.", "targetType": "noun"}
  ],
  "C1|vocabulary|18|mc|hard": [
    {"type": "mc", "prompt": "Driving through a red light is a ___ of traffic rules.", "options": ["violation", "ruling", "felony", "proceeding"], "explanation": "A violation breaks a rule."},
    {"type": "mc", "prompt": "The family filed their ___ against the hospital and asked for money.", "options": ["lawsuit", "violation", "harassment", "precedent"], "explanation": "A lawsuit is a case in court."},
    {"type": "mc", "prompt": "There was not enough evidence to ___ him, so the jury let him go.", "options": ["convict", "comply", "violate", "prosecute"], "explanation": "To convict is to find guilty."},
    {"type": "mc", "prompt": "In its latest ___, the court said that the ban was not legal.", "options": ["ruling", "lawsuit", "violation", "accusation"], "explanation": "A ruling is a court decision."},
    {"type": "mc", "prompt": "In some countries, stealing a car counts as a ___ and can bring years in prison.", "options": ["felony", "lawsuit", "precedent", "harassment"], "explanation": "A felony is a serious crime."},
    {"type": "mc", "prompt": "She reported the ___ after her boss kept sending her messages late at night.", "options": ["harassment", "ruling", "proceeding", "accusation"], "explanation": "Harassment is repeated upsetting behavior."},
    {"type": "mc", "prompt": "It is a crime to ___ a signature on a check.", "options": ["forge", "convict", "violate", "prosecute"], "explanation": "To forge is to make a false copy."},
    {"type": "mc", "prompt": "The company was found ___ for the injuries and had to pay.", "options": ["liable", "credible", "judicial", "constitutional"], "explanation": "Liable means responsible by law."}
  ],
  "C1|vocabulary|18|mc|veryhard": [
    {"type": "mc", "prompt": "The crime took place at sea, so it is not clear which court has ___ over it.", "options": ["jurisdiction", "indictment", "scrutiny", "allegation"], "explanation": "Jurisdiction is the power to judge a case."},
    {"type": "mc", "prompt": "The ___ lists twelve charges of serious fraud against the banker.", "options": ["indictment", "jurisdiction", "compliance", "exploitation"], "explanation": "An indictment is a formal charge."},
    {"type": "mc", "prompt": "It is hard to ___ a law when most people ignore it.", "options": ["enforce", "entitle", "allege", "deem"], "explanation": "To enforce is to make people obey."},
    {"type": "mc", "prompt": "The police may ___ a suspect for one day without a charge.", "options": ["detain", "inflict", "entitle", "compel"], "explanation": "To detain is to hold someone."},
    {"type": "mc", "prompt": "The ___ system must be free from political pressure.", "options": ["judicial", "suspicious", "liable", "credible"], "explanation": "Judicial means of judges and courts."},
    {"type": "mc", "prompt": "The report condemns the ___ of young workers, who are paid almost nothing.", "options": ["exploitation", "jurisdiction", "scrutiny", "justification"], "explanation": "Exploitation is unfair use of people."},
    {"type": "mc", "prompt": "The song is protected by ___, so you need permission to use it.", "options": ["copyright", "indictment", "compliance", "incarceration"], "explanation": "Copyright protects a work."},
    {"type": "mc", "prompt": "The storm was able to ___ serious damage on the coast.", "options": ["inflict", "allege", "enforce", "detain"], "explanation": "To inflict is to cause something bad."}
  ],
  "C1|vocabulary|18|fill|easy": [
    {"type": "fill", "before": "International law bans ", "after": ", even during a war.", "answer": "torture", "bank": ["torture", "custody", "motive"], "explanation": "Torture is causing great pain on purpose.", "targetType": "noun"},
    {"type": "fill", "before": "The man later said that his ", "after": " had been forced and that he was innocent.", "answer": "confession", "bank": ["confession", "inmate", "scam"], "explanation": "A confession admits a crime."},
    {"type": "fill", "before": "The police could not find any ", "after": ", since the victim had no money and no enemies.", "answer": "motive", "bank": ["motive", "ward", "inmate"], "explanation": "A motive is the reason for a crime."},
    {"type": "fill", "before": "With both parents gone, the child became the ", "after": " of the court until the age of eighteen.", "answer": "ward", "bank": ["ward", "warrant", "abuse"], "explanation": "A ward is under the court's protection."},
    {"type": "fill", "before": "The detective has worked for years on ", "after": " cases.", "answer": "homicide", "bank": ["homicide", "warrant", "verdict"], "explanation": "Homicide is the killing of a person."},
    {"type": "fill", "before": "Two witnesses agreed to ", "after": " at the trial next month.", "answer": "testify", "bank": ["testify", "stab", "adhere"], "explanation": "To testify is to speak in court."},
    {"type": "fill", "before": "The new law protects children against ", "after": " at home.", "answer": "abuse", "bank": ["abuse", "ward", "confession"], "explanation": "Abuse is cruel treatment.", "targetType": "noun"},
    {"type": "fill", "before": "The man tried to ", "after": " the guard with a kitchen knife.", "answer": "stab", "bank": ["stab", "sue", "confess"], "explanation": "To stab is to push in a knife."}
  ],
  "C1|vocabulary|18|fill|medium": [
    {"type": "fill", "before": "The lawyer advised her client to ", "after": " not guilty.", "answer": "plead", "bank": ["plead", "inspect", "forge"], "explanation": "To plead is to answer the charge."},
    {"type": "fill", "before": "The police want to know whether the money came from some ", "after": " business.", "answer": "legitimate", "bank": ["legitimate", "liable", "institutional"], "explanation": "Legitimate means legal."},
    {"type": "fill", "before": "The judge accepted his ", "after": " of guilty and set a date for the sentence.", "answer": "plea", "bank": ["plea", "bail", "verdict"], "explanation": "A plea is the answer to a charge."},
    {"type": "fill", "before": "One official was so ", "after": " that building permits went only to people who paid cash.", "answer": "corrupt", "bank": ["corrupt", "judicial", "regulatory"], "explanation": "Corrupt means dishonest with power."},
    {"type": "fill", "before": "The insurance company sent its own ", "after": " to look at the burned house.", "answer": "investigator", "bank": ["investigator", "raid", "inspection"], "explanation": "An investigator finds the facts."},
    {"type": "fill", "before": "The new government promised to fight ", "after": " in the police and in public offices.", "answer": "corruption", "bank": ["corruption", "inspection", "detention"], "explanation": "Corruption is dishonest use of power."},
    {"type": "fill", "before": "The soldiers were ordered to ", "after": " the plan at dawn.", "answer": "execute", "bank": ["execute", "testify", "adhere"], "explanation": "To execute a plan is to carry it out."},
    {"type": "fill", "before": "The restaurant was closed after a health ", "after": " found mice in the kitchen.", "answer": "inspection", "bank": ["inspection", "corruption", "breach"], "explanation": "An inspection checks the rules."}
  ],
  "C1|vocabulary|18|fill|hard": [
    {"type": "fill", "before": "Police in many countries work together to stop the ", "after": " of human beings.", "answer": "trafficking", "bank": ["trafficking", "ruling", "proceeding", "violation"], "explanation": "Trafficking is illegal trade."},
    {"type": "fill", "before": "He denied the ", "after": " that he had taken money from the club.", "answer": "accusation", "bank": ["accusation", "lawsuit", "felony", "precedent"], "explanation": "An accusation says someone did wrong."},
    {"type": "fill", "before": "The store will ", "after": " anyone who steals from it.", "answer": "prosecute", "bank": ["prosecute", "comply", "forge", "violate"], "explanation": "To prosecute is to take to court."},
    {"type": "fill", "before": "Officers came to ", "after": " the factory and check the machines.", "answer": "inspect", "bank": ["inspect", "adhere", "convict", "plead"], "explanation": "To inspect is to check carefully."},
    {"type": "fill", "before": "All drivers must ", "after": " with the new safety rules.", "answer": "comply", "bank": ["comply", "inspect", "forge", "prosecute"], "explanation": "To comply is to obey."},
    {"type": "fill", "before": "Companies that ", "after": " the law on private data can be fined.", "answer": "violate", "bank": ["violate", "comply", "forge", "plead"], "explanation": "To violate is to break a law."},
    {"type": "fill", "before": "The judge did not think that the witness was ", "after": ", because the story kept changing.", "answer": "credible", "bank": ["credible", "liable", "judicial", "legitimate"], "explanation": "Credible means that we can believe it."},
    {"type": "fill", "before": "The court ", "after": " lasted for more than two years.", "answer": "proceeding", "bank": ["proceeding", "felony", "harassment", "accusation"], "explanation": "A proceeding is a legal action."}
  ],
  "C1|vocabulary|18|fill|veryhard": [
    {"type": "fill", "before": "The law cannot ", "after": " a husband or wife to speak against the other.", "answer": "compel", "bank": ["compel", "inflict", "deem", "enforce"], "explanation": "To compel is to force."},
    {"type": "fill", "before": "The bank's accounts came under close ", "after": " after the scandal.", "answer": "scrutiny", "bank": ["scrutiny", "jurisdiction", "indictment", "copyright"], "explanation": "Scrutiny is careful checking."},
    {"type": "fill", "before": "There is no ", "after": " for treating animals in this way.", "answer": "justification", "bank": ["justification", "scrutiny", "compliance", "incarceration"], "explanation": "A justification is a good reason."},
    {"type": "fill", "before": "The minister strongly denied the ", "after": " that he had received gifts.", "answer": "allegation", "bank": ["allegation", "copyright", "exploitation", "incarceration"], "explanation": "An allegation is a claim without proof."},
    {"type": "fill", "before": "The court may ", "after": " the contract unfair if one side was forced to sign.", "answer": "deem", "bank": ["deem", "compel", "detain", "incarcerate"], "explanation": "To deem is to consider."},
    {"type": "fill", "before": "We check the factory every month to make sure of ", "after": " with safety law.", "answer": "compliance", "bank": ["compliance", "indictment", "copyright", "justification"], "explanation": "Compliance means obeying."},
    {"type": "fill", "before": "Long ", "after": " does not always stop people from committing new crimes.", "answer": "incarceration", "bank": ["incarceration", "jurisdiction", "scrutiny", "allegation"], "explanation": "Incarceration is time in prison."},
    {"type": "fill", "before": "The workers ", "after": " that the company did not pay them for extra hours.", "answer": "allege", "bank": ["allege", "enforce", "inflict", "incarcerate"], "explanation": "To allege is to claim without proof yet."}
  ],
  "C1|vocabulary|18|tf|easy": [
    {"type": "tf", "prompt": "To kidnap someone means to take that person away by force.", "answer": true, "target": "kidnap", "explanation": "It is a serious crime."},
    {"type": "tf", "prompt": "A scam is a charity that gives money to poor people.", "answer": false, "target": "scam", "explanation": "A scam cheats people.", "targetType": "noun"},
    {"type": "tf", "prompt": "An inmate is a person who lives in a prison.", "answer": true, "target": "inmate", "explanation": "Inmates are prisoners."},
    {"type": "tf", "prompt": "When you sue a shop, you thank it for good service.", "answer": false, "target": "sue", "explanation": "Suing means going to court against someone."},
    {"type": "tf", "prompt": "A warrant can allow the police to arrest someone.", "answer": true, "target": "warrant", "explanation": "A judge issues it.", "targetType": "noun"},
    {"type": "tf", "prompt": "Rape is a serious crime that courts can punish with prison.", "answer": true, "target": "rape", "explanation": "It is a very serious crime.", "targetType": "noun"},
    {"type": "tf", "prompt": "A person in police custody is completely free to go home.", "answer": false, "target": "custody", "explanation": "Custody means being held."},
    {"type": "tf", "prompt": "The accused is the judge who leads the court.", "answer": false, "target": "accused", "explanation": "The accused is the person charged with the crime."}
  ],
  "C1|vocabulary|18|tf|medium": [
    {"type": "tf", "prompt": "A conviction means that the court has found a person guilty.", "answer": true, "target": "conviction", "explanation": "The court decides guilt."},
    {"type": "tf", "prompt": "Law enforcement is the work of making sure that laws are obeyed.", "answer": true, "target": "enforcement", "explanation": "Police do this work."},
    {"type": "tf", "prompt": "A person in detention is free to travel wherever he likes.", "answer": false, "target": "detention", "explanation": "Detention means being held."},
    {"type": "tf", "prompt": "Bail is a kind of prison sentence that lasts for life.", "answer": false, "target": "bail", "explanation": "Bail lets a person wait outside prison."},
    {"type": "tf", "prompt": "Testimony is given by a witness in court.", "answer": true, "target": "testimony", "explanation": "A witness says what happened."},
    {"type": "tf", "prompt": "A prosecutor defends the person who is charged.", "answer": false, "target": "prosecutor", "explanation": "The defense lawyer does that."},
    {"type": "tf", "prompt": "In a police raid, officers give weeks of warning before they arrive.", "answer": false, "target": "raid", "explanation": "A raid is sudden.", "targetType": "noun"},
    {"type": "tf", "prompt": "An execution is a punishment that ends a prisoner's life.", "answer": true, "target": "execution", "explanation": "It is the death penalty carried out."}
  ],
  "C1|vocabulary|18|tf|hard": [
    {"type": "tf", "prompt": "A precedent is an earlier decision that judges can follow.", "answer": true, "target": "precedent", "explanation": "It guides later cases."},
    {"type": "tf", "prompt": "To adhere to a rule is to write a new version of it.", "answer": false, "target": "adhere", "explanation": "To adhere is to follow it."},
    {"type": "tf", "prompt": "A violation is a fine that you pay to the police.", "answer": false, "target": "violation", "explanation": "A violation breaks the law."},
    {"type": "tf", "prompt": "A lawsuit is a new law that a parliament is planning.", "answer": false, "target": "lawsuit", "explanation": "A lawsuit is a court case."},
    {"type": "tf", "prompt": "To convict a person is to say in court that the person is guilty.", "answer": true, "target": "convict", "explanation": "It is the decision of guilt."},
    {"type": "tf", "prompt": "A ruling is a decision made by a court.", "answer": true, "target": "ruling", "explanation": "Judges give rulings."},
    {"type": "tf", "prompt": "A felony is a small fault, such as parking in the wrong place.", "answer": false, "target": "felony", "explanation": "A felony is a serious crime."},
    {"type": "tf", "prompt": "Harassment can make a person feel afraid.", "answer": true, "target": "harassment", "explanation": "It is threatening behavior."}
  ],
  "C1|vocabulary|18|tf|veryhard": [
    {"type": "tf", "prompt": "A season ticket may entitle you to see every home game.", "answer": true, "target": "entitle", "explanation": "It gives you the right."},
    {"type": "tf", "prompt": "To incarcerate someone is to make that person pay a fine.", "answer": false, "target": "incarcerate", "explanation": "It means to put in prison."},
    {"type": "tf", "prompt": "A court's jurisdiction is the area where it has power.", "answer": true, "target": "jurisdiction", "explanation": "It limits the court's power."},
    {"type": "tf", "prompt": "An indictment is the final decision that a person is guilty.", "answer": false, "target": "indictment", "explanation": "It is a charge of a crime."},
    {"type": "tf", "prompt": "To enforce a rule is to make sure that people obey it.", "answer": true, "target": "enforce", "explanation": "It puts the rule into effect."},
    {"type": "tf", "prompt": "When police detain a man, they send him to prison for years after a trial.", "answer": false, "target": "detain", "explanation": "To detain is to hold."},
    {"type": "tf", "prompt": "Judicial decisions are made by courts.", "answer": true, "target": "judicial", "explanation": "Judges make them."},
    {"type": "tf", "prompt": "Exploitation means training young workers for a better job.", "answer": false, "target": "exploitation", "explanation": "It is unfair use of people."}
  ],
  "C1|vocabulary|18|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "confess", "right": "to admit that you broke the window"}, {"left": "suspicious", "right": "like a stranger trying every car door"}, {"left": "assault", "right": "hitting a person in the street, in law", "type": "noun"}, {"left": "torture", "right": "causing great pain to force someone to speak, banned by law", "type": "noun"}], "explanation": "A suspicious man was arrested for assault. He refused to confess, and the judge said that torture is never allowed."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "confession", "right": "the signed words that say I did it"}, {"left": "motive", "right": "the police ask who gains from it"}, {"left": "ward", "right": "a young person under the care of a court"}, {"left": "homicide", "right": "what a police team looks into after a killing"}], "explanation": "In the homicide case, there was a confession but no clear motive. The only witness was a ward of the court."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "testify", "right": "to tell the court what you saw"}, {"left": "abuse", "right": "cruel treatment of a person or animal", "type": "noun"}, {"left": "stab", "right": "to wound with a knife"}, {"left": "kidnap", "right": "to seize a person and ask money for their return"}], "explanation": "She will testify that the two men tried to kidnap her. They did not stab anyone, but their abuse was shocking."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "scam", "right": "a false message that asks for your bank details", "type": "noun"}, {"left": "inmate", "right": "someone living behind prison walls"}, {"left": "sue", "right": "to take a company to court for money"}, {"left": "warrant", "right": "the paper the police show before they search a house", "type": "noun"}], "explanation": "An inmate ran a phone scam from prison. Now the victims want to sue, and the police have a warrant to search."}
  ],
  "C1|vocabulary|18|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "verdict", "right": "guilty or not guilty, announced at the end"}, {"left": "prosecution", "right": "the side that brings the case"}, {"left": "breach", "right": "a broken contract", "type": "noun"}, {"left": "plead", "right": "to tell the judge guilty or not guilty"}], "explanation": "The prosecution said it was a breach of the law. The man chose to plead guilty before the verdict."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "legitimate", "right": "fully within the law"}, {"left": "plea", "right": "the answer to the charge that is given in court"}, {"left": "corrupt", "right": "like an officer who takes money to look away"}, {"left": "investigator", "right": "someone who collects clues for a case"}], "explanation": "An investigator showed that the firm was not legitimate. A corrupt manager then changed his plea."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "corruption", "right": "money taken in secret by officials"}, {"left": "execute", "right": "to carry out a plan step by step"}, {"left": "inspection", "right": "an officer checks the kitchen of a restaurant"}, {"left": "conviction", "right": "a jury finds the person guilty"}], "explanation": "An inspection found signs of corruption, and the police had to execute a warrant. A conviction followed."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "enforcement", "right": "police making sure the parking rules are obeyed"}, {"left": "detention", "right": "being held at a station or a camp"}, {"left": "bail", "right": "money that lets you go home before the trial"}, {"left": "testimony", "right": "the words of a witness"}], "explanation": "After her testimony, the court refused bail. The officers of law enforcement took the man back into detention."}
  ],
  "C1|vocabulary|18|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "forge", "right": "to copy another person's signature"}, {"left": "liable", "right": "the one who must pay for the damage"}, {"left": "trafficking", "right": "a criminal trade that moves people or goods"}, {"left": "accusation", "right": "saying a colleague took the money"}], "explanation": "He faced an accusation of trafficking and of helping to forge passports. The company was also liable for damages."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "prosecute", "right": "to bring a shop thief before a court"}, {"left": "inspect", "right": "to check an elevator carefully"}, {"left": "comply", "right": "to do as the order says"}, {"left": "violate", "right": "to break the speed limit law"}], "explanation": "Officers inspect the site often. They will prosecute firms that violate the rules and do not comply with orders."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "credible", "right": "like a witness whose story fits the facts"}, {"left": "proceeding", "right": "a case moving through the court"}, {"left": "precedent", "right": "last year's case that guides this one"}, {"left": "adhere", "right": "to stick closely to the safety rules"}], "explanation": "The proceeding was short. The judge found the witness credible and chose to adhere to an old precedent."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "violation", "right": "parking where it is not allowed"}, {"left": "lawsuit", "right": "a neighbor takes the matter to court"}, {"left": "convict", "right": "to find the accused guilty"}, {"left": "ruling", "right": "what the judge has decided"}], "explanation": "A lawsuit about a rights violation ended with a ruling for the workers, but the court did not convict anyone."}
  ],
  "C1|vocabulary|18|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "copyright", "right": "why you cannot sell another writer's book as yours"}, {"left": "inflict", "right": "to cause harm to others"}, {"left": "compel", "right": "to force a witness to appear"}, {"left": "scrutiny", "right": "a close look at every receipt"}], "explanation": "The scrutiny showed that copying songs without permission can inflict real loss. The copyright law can compel payment."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "justification", "right": "the reason given for a strict measure"}, {"left": "allegation", "right": "a claim not yet proved"}, {"left": "deem", "right": "to judge a building dangerous"}, {"left": "compliance", "right": "a company following the regulations"}], "explanation": "The firm gave a long justification, but judges deem the allegation serious and will check its compliance."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "incarceration", "right": "years spent locked up"}, {"left": "allege", "right": "to claim before there is proof"}, {"left": "entitle", "right": "to let a ticket holder claim a free meal"}, {"left": "incarcerate", "right": "to lock someone in a jail"}], "explanation": "Some allege that long incarceration does not work. The law may entitle a court to incarcerate or to fine."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "jurisdiction", "right": "a court can only judge cases from its own area"}, {"left": "indictment", "right": "the written list of serious charges"}, {"left": "enforce", "right": "to make sure a ban is obeyed"}, {"left": "detain", "right": "to hold a traveler at the border"}], "explanation": "The indictment says the court has jurisdiction. Officers can enforce the order and detain the suspect."}
  ]
});
