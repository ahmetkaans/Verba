/* Questions: C1 Vocabulary, theme 16 Government and Politics (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|16|mc|easy": [
    {"type": "mc", "prompt": "In the old story, the king rules over a small ___ between the mountains and the sea.", "options": ["kingdom", "commissioner", "treaty", "pledge"], "explanation": "A kingdom is ruled by a king."},
    {"type": "mc", "prompt": "During the ceremony, the bishop lifted the golden ___ and placed it on the new queen's head.", "options": ["crown", "liberty", "lobby", "cabinet"], "explanation": "The crown shows royal power."},
    {"type": "mc", "prompt": "The police ___ told reporters that two hundred new officers would be hired.", "options": ["commissioner", "chamber", "constitution", "crown"], "explanation": "A commissioner heads a department."},
    {"type": "mc", "prompt": "Members of the upper ___ voted late into the night.", "options": ["chamber", "liberty", "commissioner", "homeland"], "explanation": "A chamber is a hall of lawmakers."},
    {"type": "mc", "prompt": "The prisoners dreamed of ___: a day when they could walk wherever they pleased.", "options": ["liberty", "chamber", "embassy", "cabinet"], "explanation": "Liberty means freedom."},
    {"type": "mc", "prompt": "The new ___ to Japan presented her letters to the government on Monday.", "options": ["ambassador", "chamber", "constitution", "homeland"], "explanation": "An ambassador represents a country."},
    {"type": "mc", "prompt": "The three nations formed their own ___ and promised to help one another if attacked.", "options": ["alliance", "ambassador", "homeland", "commissioner"], "explanation": "An alliance is an agreement to work together."},
    {"type": "mc", "prompt": "When the last king left, the country turned into one more ___ with an elected president.", "options": ["republic", "crown", "cabinet", "pledge"], "explanation": "A republic has no king."}
  ],
  "C1|vocabulary|16|mc|medium": [
    {"type": "mc", "prompt": "During the long ___ of the queen, the country built its first railroads.", "options": ["reign", "petition", "summit", "poll"], "explanation": "A reign is the time a king or queen rules.", "targetType": "noun"},
    {"type": "mc", "prompt": "The minister handed in his ___ after the newspapers revealed the scandal.", "options": ["resignation", "province", "summit", "capitalism"], "explanation": "A resignation is leaving a post by choice."},
    {"type": "mc", "prompt": "People want a real ___ of the tax system, not just small changes.", "options": ["reform", "reign", "poll", "presidency"], "explanation": "A reform is a change for the better.", "targetType": "noun"},
    {"type": "mc", "prompt": "Historians say that the ___ of the young prince was the spark that started a great war.", "options": ["assassination", "province", "petition", "ballot"], "explanation": "An assassination is a political murder."},
    {"type": "mc", "prompt": "Leaders of twenty nations will meet at a climate ___ in November.", "options": ["summit", "amendment", "capitalism", "ballot"], "explanation": "A summit is a meeting of leaders."},
    {"type": "mc", "prompt": "Each ___ in the country has its own governor and local taxes.", "options": ["province", "resignation", "ballot", "capitalism"], "explanation": "A province is a large region."},
    {"type": "mc", "prompt": "More than fifty thousand people signed the ___ against closing the hospital.", "options": ["petition", "reign", "regime", "presidency"], "explanation": "A petition is a signed request."},
    {"type": "mc", "prompt": "Many writers left the country while the military ___ was in power.", "options": ["regime", "amendment", "petition", "province"], "explanation": "A regime is a government, often a harsh one."}
  ],
  "C1|vocabulary|16|mc|hard": [
    {"type": "mc", "prompt": "The generals seized the palace at night in a ___ that lasted only a few hours.", "options": ["coup", "delegation", "councilor", "mandate"], "explanation": "A coup takes power suddenly."},
    {"type": "mc", "prompt": "The court must decide whether the new law is ___ or breaks our basic rights.", "options": ["constitutional", "communist", "congressional", "electoral"], "explanation": "Constitutional means allowed by the constitution."},
    {"type": "mc", "prompt": "Since no party won a majority, three of them formed a ___ to run the country.", "options": ["coalition", "diplomat", "provision", "sovereignty"], "explanation": "A coalition is a shared government."},
    {"type": "mc", "prompt": "She has spent twenty years as a skilled ___, solving disputes in foreign capitals.", "options": ["diplomat", "coalition", "ideology", "coup"], "explanation": "A diplomat represents a country abroad."},
    {"type": "mc", "prompt": "A small ___ of ten farmers traveled to the capital to speak to the minister.", "options": ["delegation", "legislation", "turnout", "provision"], "explanation": "A delegation speaks for a group."},
    {"type": "mc", "prompt": "Parliament passed ___ that bans smoking in all public buildings.", "options": ["legislation", "diplomat", "nominee", "taxpayer"], "explanation": "Legislation means laws."},
    {"type": "mc", "prompt": "The young ___ chained himself to a tree to stop the road being built.", "options": ["activist", "delegation", "mandate", "turnout"], "explanation": "An activist works for change."},
    {"type": "mc", "prompt": "The party's ___ is based on the belief that the state should be small.", "options": ["ideology", "nominee", "taxpayer", "coup"], "explanation": "An ideology is a system of ideas."}
  ],
  "C1|vocabulary|16|mc|veryhard": [
    {"type": "mc", "prompt": "The government will call a national ___ so that people can say yes or no to the new plan.", "options": ["referendum", "transparency", "autonomy", "governance"], "explanation": "A referendum is a popular vote on one issue."},
    {"type": "mc", "prompt": "The country decided to ___ the death penalty, so no court can order it any more.", "options": ["abolish", "preside", "uphold", "authorize"], "explanation": "To abolish is to end a law."},
    {"type": "mc", "prompt": "To fight corruption we need ___: every contract should be published where anyone can read it.", "options": ["transparency", "referendum", "regulator", "autonomy"], "explanation": "Transparency means being open."},
    {"type": "mc", "prompt": "The ___ system decides how votes are turned into seats.", "options": ["electoral", "congressional", "regulatory", "mandatory"], "explanation": "Electoral means connected with elections."},
    {"type": "mc", "prompt": "The committee voted to ___ the bill by changing two paragraphs.", "options": ["amend", "unify", "empower", "authorize"], "explanation": "To amend is to make changes."},
    {"type": "mc", "prompt": "Passing laws is the job of the ___ branch of government.", "options": ["legislative", "electoral", "mandatory", "unconstitutional"], "explanation": "Legislative means connected with making laws."},
    {"type": "mc", "prompt": "The state ___ will vote on the budget before summer.", "options": ["legislature", "transparency", "governance", "accountability"], "explanation": "A legislature makes laws."},
    {"type": "mc", "prompt": "The region wants more ___, so that it can run its own schools and police.", "options": ["autonomy", "lawmaker", "regulator", "legislature"], "explanation": "Autonomy is the right to govern yourself."}
  ],
  "C1|vocabulary|16|fill|easy": [
    {"type": "fill", "before": "Protesters gathered outside the French ", "after": " with signs and candles.", "answer": "embassy", "bank": ["embassy", "alliance", "pledge"], "explanation": "An embassy is a country's office abroad."},
    {"type": "fill", "before": "The prime minister called a meeting of the ", "after": " to discuss the floods.", "answer": "cabinet", "bank": ["cabinet", "treaty", "crown"], "explanation": "The cabinet is the group of top ministers."},
    {"type": "fill", "before": "In the war, our neighbor was a loyal ", "after": " and sent food and soldiers.", "answer": "ally", "bank": ["ally", "liberty", "treaty"], "explanation": "An ally supports you."},
    {"type": "fill", "before": "The old ", "after": " government owned every factory and farm.", "answer": "communist", "bank": ["communist", "constitutional", "regulatory"], "explanation": "In a communist system the state owns industry."},
    {"type": "fill", "before": "He works for the health ", "after": ", writing rules for hospitals.", "answer": "ministry", "bank": ["ministry", "ally", "rally"], "explanation": "A ministry is a government department."},
    {"type": "fill", "before": "The oil ", "after": " spends a lot of money trying to change the minds of politicians.", "answer": "lobby", "bank": ["lobby", "kingdom", "constitution"], "explanation": "A lobby tries to influence leaders.", "targetType": "noun"},
    {"type": "fill", "before": "After thirty years abroad, she returned to her ", "after": " to live in the village of her birth.", "answer": "homeland", "bank": ["homeland", "ambassador", "pledge"], "explanation": "Your homeland is your native country."},
    {"type": "fill", "before": "Thousands attended the ", "after": " in the main square to support the candidate.", "answer": "rally", "bank": ["rally", "ambassador", "embassy"], "explanation": "A rally is a big political meeting.", "targetType": "noun"}
  ],
  "C1|vocabulary|16|fill|medium": [
    {"type": "fill", "before": "Judges must ", "after": " the law even when they do not like it.", "answer": "uphold", "bank": ["uphold", "overturn", "empower"], "explanation": "To uphold is to support and keep."},
    {"type": "fill", "before": "The club announced the ", "after": " of the club president while the money problems are being examined.", "answer": "suspension", "bank": ["suspension", "capitalism", "ballot"], "explanation": "A suspension is a temporary stop."},
    {"type": "fill", "before": "The radio broadcast nothing but ", "after": " praising the army.", "answer": "propaganda", "bank": ["propaganda", "presidency", "nomination"], "explanation": "Propaganda pushes a political message."},
    {"type": "fill", "before": "The senator proposed one ", "after": " that would add two words to the law.", "answer": "amendment", "bank": ["amendment", "reign", "regime"], "explanation": "An amendment is a change to a text."},
    {"type": "fill", "before": "The ", "after": " party wants the state to own the railroads and the banks.", "answer": "socialist", "bank": ["socialist", "accountable", "unconstitutional"], "explanation": "Socialists favor public ownership."},
    {"type": "fill", "before": "In some countries voting is ", "after": ", and you pay a fine if you stay at home.", "answer": "mandatory", "bank": ["mandatory", "socialist", "communist"], "explanation": "Mandatory means required."},
    {"type": "fill", "before": "Under ", "after": ", private owners invest money in the hope of profit.", "answer": "capitalism", "bank": ["capitalism", "province", "resignation"], "explanation": "Capitalism is based on private business."},
    {"type": "fill", "before": "Her ", "after": " for the post was approved by a large majority.", "answer": "nomination", "bank": ["nomination", "regime", "propaganda"], "explanation": "A nomination is an official suggestion."}
  ],
  "C1|vocabulary|16|fill|hard": [
    {"type": "fill", "before": "Only the head of the department can ", "after": " spending above ten thousand dollars.", "answer": "authorize", "bank": ["authorize", "nominate", "abolish", "empower"], "explanation": "To authorize is to give permission."},
    {"type": "fill", "before": "The ", "after": " committee will question the company's directors next week.", "answer": "congressional", "bank": ["congressional", "communist", "socialist", "institutional"], "explanation": "Congressional means of a congress."},
    {"type": "fill", "before": "Heavy rain kept many people at home, so the ", "after": " was very low.", "answer": "turnout", "bank": ["turnout", "coalition", "ideology", "activist"], "explanation": "Turnout is how many people vote."},
    {"type": "fill", "before": "With sixty percent of the vote, the new mayor has a clear ", "after": " for change.", "answer": "mandate", "bank": ["mandate", "diplomat", "taxpayer", "nominee"], "explanation": "A mandate is power given by an election."},
    {"type": "fill", "before": "The ", "after": " for secretary of defense answered questions for six hours.", "answer": "nominee", "bank": ["nominee", "legislation", "sovereignty", "sanction"], "explanation": "A nominee has been suggested for a job."},
    {"type": "fill", "before": "Ask your local ", "after": " about the broken street lights in your area.", "answer": "councilor", "bank": ["councilor", "turnout", "legislation", "ideology"], "explanation": "A councilor works for a town or city."},
    {"type": "fill", "before": "Members may ", "after": " a colleague for the prize.", "answer": "nominate", "bank": ["nominate", "abolish", "unify", "uphold"], "explanation": "To nominate is to suggest for a position."},
    {"type": "fill", "before": "The island fought to keep its ", "after": " and refused to be ruled from abroad.", "answer": "sovereignty", "bank": ["sovereignty", "councilor", "diplomat", "activist"], "explanation": "Sovereignty is the right of a country to rule itself."}
  ],
  "C1|vocabulary|16|fill|veryhard": [
    {"type": "fill", "before": "A higher court can ", "after": " the decision if it finds a serious error.", "answer": "overturn", "bank": ["overturn", "preside", "nominate", "amend"], "explanation": "To overturn is to reverse a decision."},
    {"type": "fill", "before": "Citizens demand greater ", "after": ", so that officials answer for how they spend money.", "answer": "accountability", "bank": ["accountability", "lawmaker", "legislature", "governance"], "explanation": "Accountability means answering for your actions."},
    {"type": "fill", "before": "The energy ", "after": " can fine companies that charge customers too much.", "answer": "regulator", "bank": ["regulator", "transparency", "referendum", "accountability"], "explanation": "A regulator enforces rules."},
    {"type": "fill", "before": "The problem is not one bad manager but the ", "after": " failure of the whole system.", "answer": "institutional", "bank": ["institutional", "electoral", "socialist", "unconstitutional"], "explanation": "Institutional means of the organization itself."},
    {"type": "fill", "before": "Congress is expected to ", "after": " the new safety law this fall.", "answer": "enact", "bank": ["enact", "unify", "nominate", "preside"], "explanation": "To enact is to make into law."},
    {"type": "fill", "before": "The leader hoped to ", "after": " the divided country under one flag.", "answer": "unify", "bank": ["unify", "preside", "overturn", "enact"], "explanation": "To unify is to make one."},
    {"type": "fill", "before": "The judges ruled that the ban was ", "after": ", since it limited free speech.", "answer": "unconstitutional", "bank": ["unconstitutional", "mandatory", "institutional", "electoral"], "explanation": "Unconstitutional means against the constitution."},
    {"type": "fill", "before": "The oldest member will ", "after": " over the first session of the new council.", "answer": "preside", "bank": ["preside", "enact", "amend", "authorize"], "explanation": "To preside is to lead a meeting."}
  ],
  "C1|vocabulary|16|tf|easy": [
    {"type": "tf", "prompt": "A parliament is a group of elected people who can make laws.", "answer": true, "target": "parliament", "explanation": "Parliaments pass laws."},
    {"type": "tf", "prompt": "When politicians make a pledge, they promise to do something.", "answer": true, "target": "pledge", "explanation": "A pledge is a serious promise.", "targetType": "noun"},
    {"type": "tf", "prompt": "An assembly is a single person who rules a state.", "answer": false, "target": "assembly", "explanation": "An assembly is a group."},
    {"type": "tf", "prompt": "A country's constitution contains its most basic laws.", "answer": true, "target": "constitution", "explanation": "It is the highest law."},
    {"type": "tf", "prompt": "A treaty is a private letter between two school friends.", "answer": false, "target": "treaty", "explanation": "Treaties are agreements between states."},
    {"type": "tf", "prompt": "In a kingdom, the head of state is usually an elected president.", "answer": false, "target": "kingdom", "explanation": "A kingdom has a king or queen."},
    {"type": "tf", "prompt": "A queen may wear a crown on special occasions.", "answer": true, "target": "crown", "explanation": "The crown is a sign of royal power."},
    {"type": "tf", "prompt": "A commissioner is someone without any official duties.", "answer": false, "target": "commissioner", "explanation": "A commissioner is in charge of important work."}
  ],
  "C1|vocabulary|16|tf|medium": [
    {"type": "tf", "prompt": "An assassination is the murder of an important person.", "answer": true, "target": "assassination", "explanation": "It often has political reasons."},
    {"type": "tf", "prompt": "A presidency can last several years.", "answer": true, "target": "presidency", "explanation": "It is the president's period in office."},
    {"type": "tf", "prompt": "In a poll, people choose the government and the result is binding.", "answer": false, "target": "poll", "explanation": "A poll only asks for opinions."},
    {"type": "tf", "prompt": "Public officials who are accountable can do whatever they like without explaining.", "answer": false, "target": "accountable", "explanation": "Accountable people must explain their actions."},
    {"type": "tf", "prompt": "In a secret ballot, the whole town can see how you voted.", "answer": false, "target": "ballot", "explanation": "A ballot keeps your vote secret."},
    {"type": "tf", "prompt": "A queen's reign begins on the day she stops being queen.", "answer": false, "target": "reign", "explanation": "The reign begins when a king or queen starts to rule.", "targetType": "noun"},
    {"type": "tf", "prompt": "A resignation is a decision to give up a job.", "answer": true, "target": "resignation", "explanation": "It is leaving by choice."},
    {"type": "tf", "prompt": "A reform is meant to make a system better.", "answer": true, "target": "reform", "explanation": "Reforms improve things.", "targetType": "noun"}
  ],
  "C1|vocabulary|16|tf|hard": [
    {"type": "tf", "prompt": "Rhetoric is the set of written laws of a country.", "answer": false, "target": "rhetoric", "explanation": "Rhetoric is language designed to persuade."},
    {"type": "tf", "prompt": "A taxpayer gives money to the state.", "answer": true, "target": "taxpayer", "explanation": "Taxes come from citizens."},
    {"type": "tf", "prompt": "A provision of a law is one of its conditions.", "answer": true, "target": "provision", "explanation": "A provision is a part of the text."},
    {"type": "tf", "prompt": "A sanction is a loan that one country gives to another.", "answer": false, "target": "sanction", "explanation": "A sanction is a punishment."},
    {"type": "tf", "prompt": "A coup is a large public meeting against a new law.", "answer": false, "target": "coup", "explanation": "A coup takes power by force."},
    {"type": "tf", "prompt": "A constitutional right is one that the constitution protects.", "answer": true, "target": "constitutional", "explanation": "It comes from the basic law."},
    {"type": "tf", "prompt": "In a coalition, parties share the work of government.", "answer": true, "target": "coalition", "explanation": "They govern together."},
    {"type": "tf", "prompt": "A diplomat is a person who is elected to make the laws at home.", "answer": false, "target": "diplomat", "explanation": "A diplomat handles foreign relations."}
  ],
  "C1|vocabulary|16|tf|veryhard": [
    {"type": "tf", "prompt": "Good governance includes honest decisions and clear rules.", "answer": true, "target": "governance", "explanation": "It is about how things are run."},
    {"type": "tf", "prompt": "To empower citizens is to ask them to pay more for public services.", "answer": false, "target": "empower", "explanation": "To empower is to give power."},
    {"type": "tf", "prompt": "A regulatory body makes sure that companies follow certain rules.", "answer": true, "target": "regulatory", "explanation": "It regulates."},
    {"type": "tf", "prompt": "A lawmaker is a judge who decides cases in court.", "answer": false, "target": "lawmaker", "explanation": "A lawmaker makes laws."},
    {"type": "tf", "prompt": "Electoral districts are areas used in elections.", "answer": true, "target": "electoral", "explanation": "They are voting areas."},
    {"type": "tf", "prompt": "A referendum is an election in which people choose a new president.", "answer": false, "target": "referendum", "explanation": "A referendum is a vote of the people."},
    {"type": "tf", "prompt": "If you abolish a tax, you make it lower for a short time.", "answer": false, "target": "abolish", "explanation": "To abolish a tax is to end it."},
    {"type": "tf", "prompt": "Transparency in government means that information is open to the public.", "answer": true, "target": "transparency", "explanation": "The public can see it."}
  ],
  "C1|vocabulary|16|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "chamber", "right": "the hall where members sit and debate"}, {"left": "liberty", "right": "what a prisoner loses"}, {"left": "ambassador", "right": "one country's top voice in a foreign capital"}, {"left": "alliance", "right": "countries that promise to defend each other"}], "explanation": "The ambassador spoke in the upper chamber. She said that the alliance protects the liberty of both peoples."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "republic", "right": "a state that chooses its head by vote, not by birth"}, {"left": "embassy", "right": "where you go abroad if you lose your passport"}, {"left": "cabinet", "right": "the ministers who meet around the leader's table"}, {"left": "ally", "right": "a friend you can count on in a conflict"}], "explanation": "The young republic opened an embassy in the capital of its ally, and the cabinet approved the budget for it."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "communist", "right": "describes a party that wants the state to own the factories"}, {"left": "ministry", "right": "for example, the department for education"}, {"left": "lobby", "right": "people who push politicians to favor their industry", "type": "noun"}, {"left": "homeland", "right": "the place a family left but still calls home"}], "explanation": "A farm lobby wrote to the ministry. Its leader had left a communist homeland many years before."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "rally", "right": "thousands in a square with flags and speeches", "type": "noun"}, {"left": "parliament", "right": "where elected members pass laws"}, {"left": "pledge", "right": "a promise made in public before an election", "type": "noun"}, {"left": "assembly", "right": "the elected body of a region"}], "explanation": "At the rally, she made a pledge to reform the parliament and give each local assembly more money."}
  ],
  "C1|vocabulary|16|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "summit", "right": "leaders of several nations meet for two days"}, {"left": "province", "right": "a large region with its own local government"}, {"left": "petition", "right": "ten thousand signatures sent to the mayor"}, {"left": "regime", "right": "a harsh government that people did not choose"}], "explanation": "People in the province signed a petition against the regime. They hoped that leaders would discuss it at the summit."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "suspension", "right": "a player or official barred for a month"}, {"left": "propaganda", "right": "posters that praise the leader and blame the enemy"}, {"left": "amendment", "right": "an added sentence that changes a law"}, {"left": "socialist", "right": "favoring public ownership and sharing of wealth"}], "explanation": "A socialist member proposed an amendment to end propaganda in schools, and he got a suspension for it."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "mandatory", "right": "like wearing a seat belt: you have no choice"}, {"left": "capitalism", "right": "the market, profit and private owners"}, {"left": "nomination", "right": "putting a name forward for an award"}, {"left": "uphold", "right": "a higher court agrees with the lower one"}], "explanation": "After her nomination, she said she would uphold mandatory lessons on capitalism."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "presidency", "right": "the four years one person holds the top office"}, {"left": "poll", "right": "asking people by phone whom they prefer"}, {"left": "accountable", "right": "having to answer to the public for decisions"}, {"left": "ballot", "right": "the paper you mark in secret"}], "explanation": "A poll showed that people wanted a presidency that is accountable, and the ballot proved it."}
  ],
  "C1|vocabulary|16|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "delegation", "right": "six officials who fly to the talks"}, {"left": "legislation", "right": "new laws on clean air"}, {"left": "activist", "right": "someone who marches and writes to save forests"}, {"left": "ideology", "right": "the big ideas behind a political movement"}], "explanation": "An activist joined the delegation to argue against the legislation, which did not fit the ideology of her group."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "authorize", "right": "to sign the order that allows a payment"}, {"left": "congressional", "right": "relating to the members who make national laws in some countries"}, {"left": "turnout", "right": "only half of the people came to vote"}, {"left": "mandate", "right": "a big win that gives the right to carry out plans"}], "explanation": "A large turnout gave the winners a mandate. Now a congressional vote can authorize the plan."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "nominee", "right": "the person chosen to run as a party's candidate"}, {"left": "councilor", "right": "a local member who deals with roads and parks"}, {"left": "nominate", "right": "to propose a friend as leader of the club"}, {"left": "sovereignty", "right": "no outside power may tell the nation what to do"}], "explanation": "The councilor will nominate a woman who, as the official nominee, promises to defend the sovereignty of the region."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "rhetoric", "right": "fine words with little action behind them"}, {"left": "taxpayer", "right": "whose money builds public roads"}, {"left": "provision", "right": "one clause in a long agreement"}, {"left": "sanction", "right": "a trade ban to punish a country"}], "explanation": "Behind the rhetoric, one provision would cost every taxpayer money and remove the sanction."}
  ],
  "C1|vocabulary|16|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "amend", "right": "to correct the wording of a bill"}, {"left": "legislative", "right": "the side of government that makes laws"}, {"left": "legislature", "right": "the body that passes or rejects bills"}, {"left": "autonomy", "right": "a region runs its own schools and police"}], "explanation": "The legislature used its legislative power to amend the law and give the islands more autonomy."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "overturn", "right": "a court cancels an earlier ruling"}, {"left": "accountability", "right": "leaders must answer for their mistakes"}, {"left": "regulator", "right": "the agency that watches banks or phone companies"}, {"left": "institutional", "right": "built into big organizations such as courts"}], "explanation": "Activists want accountability: the regulator ignored an institutional problem, and a court may overturn its ruling."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "enact", "right": "to turn a bill into law"}, {"left": "unify", "right": "to bring two divided states together"}, {"left": "unconstitutional", "right": "a law that breaks the country's highest rules"}, {"left": "preside", "right": "to chair a hearing"}], "explanation": "The president hoped to enact a law to unify the schools. The judge who will preside may call it unconstitutional."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "governance", "right": "how a company or state is managed"}, {"left": "empower", "right": "to give local people a real say"}, {"left": "regulatory", "right": "setting rules for an industry"}, {"left": "lawmaker", "right": "a senator, for instance"}], "explanation": "One lawmaker says that better governance and lighter regulatory rules will empower small towns."}
  ]
});
