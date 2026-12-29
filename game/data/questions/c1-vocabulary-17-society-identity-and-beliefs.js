/* Questions: C1 Vocabulary, theme 17 Society, Identity and Beliefs (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|17|mc|easy": [
    {"type": "mc", "prompt": "In old pictures, the ___ is often drawn with horns, a tail and a red face.", "options": ["devil", "bishop", "privilege", "humanity"], "explanation": "The devil is often shown with horns."},
    {"type": "mc", "prompt": "The little girl in the play wore white wings and a gold ring on her head because she was playing the ___.", "options": ["angel", "humanity", "worship", "sacrifice"], "explanation": "An angel is shown with wings."},
    {"type": "mc", "prompt": "Before the ship left the harbor, a priest came to ___ it and its crew.", "options": ["bless", "foster", "amend", "nominate"], "explanation": "To bless is to ask God to protect someone or something."},
    {"type": "mc", "prompt": "The child walked again after such a fall, and the doctors called it a ___.", "options": ["miracle", "bishop", "ritual", "worship"], "explanation": "A miracle is a wonderful, unexpected event."},
    {"type": "mc", "prompt": "Giving up his weekends to care for his sick mother was a real ___.", "options": ["sacrifice", "angel", "demon", "devil"], "explanation": "A sacrifice is something valuable you give up.", "targetType": "noun"},
    {"type": "mc", "prompt": "In many religions, stealing is considered a ___.", "options": ["sin", "miracle", "ritual", "blessing"], "explanation": "A sin breaks a religious law."},
    {"type": "mc", "prompt": "When she first moved to the huge city, everything felt completely ___ to her.", "options": ["alien", "sacred", "collective", "capitalist"], "explanation": "Alien means strange and unknown."},
    {"type": "mc", "prompt": "In the old legend, a ___ lives in the cave and frightens travelers at night.", "options": ["demon", "ritual", "blessing", "worship"], "explanation": "A demon is an evil spirit."}
  ],
  "C1|vocabulary|17|mc|medium": [
    {"type": "mc", "prompt": "Some people believe that it was ___, not chance, that brought them together.", "options": ["fate", "pastor", "asylum", "heritage"], "explanation": "Fate is a power that decides events."},
    {"type": "mc", "prompt": "The novel tells the story of two women in a ___ relationship who open a small shop together.", "options": ["lesbian", "revolutionary", "tribal", "prestigious"], "explanation": "Lesbian describes women who love women."},
    {"type": "mc", "prompt": "The telephone was a ___ invention that changed the way people communicate.", "options": ["revolutionary", "collective", "civic", "prestigious"], "explanation": "Revolutionary means bringing great change."},
    {"type": "mc", "prompt": "The museum shows ___ masks that were made for village ceremonies long ago.", "options": ["tribal", "capitalist", "feminist", "liberal"], "explanation": "Tribal means connected with a tribe."},
    {"type": "mc", "prompt": "The ___ welcomed the families at the church door and led the Sunday service.", "options": ["pastor", "realm", "cult", "heritage"], "explanation": "A pastor leads a church."},
    {"type": "mc", "prompt": "Only a small ___ of athletes ever reaches the final of the big games.", "options": ["elite", "fate", "realm", "slavery"], "explanation": "The elite is the top group."},
    {"type": "mc", "prompt": "Members of the ___ were told to cut all contact with their families.", "options": ["cult", "fate", "asylum", "refuge"], "explanation": "A cult is a small group with unusual beliefs.", "targetType": "noun"},
    {"type": "mc", "prompt": "In the ___ of medicine, the last fifty years have brought enormous progress.", "options": ["realm", "elite", "cult", "identification"], "explanation": "A realm is an area of activity."}
  ],
  "C1|vocabulary|17|mc|hard": [
    {"type": "mc", "prompt": "Her parents were very ___ and let her choose her own religion and way of life.", "options": ["liberal", "alien", "indigenous", "prestigious"], "explanation": "Liberal means open to different ways of life.", "targetType": "adjective"},
    {"type": "mc", "prompt": "The old ___ from Athens never wrote a book, but his questions about truth started a whole school of thought.", "options": ["philosopher", "activist", "diplomat", "extremist"], "explanation": "A philosopher studies big questions."},
    {"type": "mc", "prompt": "As a strong ___ of free school meals, she spoke to the city council many times.", "options": ["advocate", "bishop", "veteran", "extremist"], "explanation": "An advocate openly supports something.", "targetType": "noun"},
    {"type": "mc", "prompt": "Much ___ against new arrivals comes from fear of the unknown.", "options": ["prejudice", "advocate", "equality", "fairness"], "explanation": "Prejudice is an unfair opinion."},
    {"type": "mc", "prompt": "In health class, young people learn about the body, relationships and ___.", "options": ["sexuality", "asylum", "heritage", "hierarchy"], "explanation": "Sexuality is about attraction."},
    {"type": "mc", "prompt": "After the priest's talk, the whole ___ stood up and sang together.", "options": ["congregation", "philosopher", "equality", "solidarity"], "explanation": "A congregation is the group in a church."},
    {"type": "mc", "prompt": "The law aims for full ___ between men and women in pay and promotion.", "options": ["equality", "philosopher", "congregation", "orientation"], "explanation": "Equality means the same rights and chances."},
    {"type": "mc", "prompt": "Thousands of people wore green shirts to show ___ with the victims of the flood.", "options": ["solidarity", "advocate", "prejudice", "orientation"], "explanation": "Solidarity is support for others."}
  ],
  "C1|vocabulary|17|mc|veryhard": [
    {"type": "mc", "prompt": "The charity sent ___ aid to the region, including food, tents and medicine.", "options": ["humanitarian", "inclusive", "sacred", "secular"], "explanation": "Humanitarian means helping people in need."},
    {"type": "mc", "prompt": "The law bans ___ against job applicants because of their age or religion.", "options": ["discrimination", "activist", "citizenship", "doctrine"], "explanation": "Discrimination is unfair treatment."},
    {"type": "mc", "prompt": "The young ___ collected signatures and led marches against the new dam.", "options": ["activist", "hostage", "casualty", "rookie"], "explanation": "An activist campaigns for change."},
    {"type": "mc", "prompt": "The ___ peoples of the region have looked after these forests for thousands of years.", "options": ["indigenous", "humanitarian", "inclusive", "prestigious"], "explanation": "Indigenous means living there from the beginning."},
    {"type": "mc", "prompt": "After ten years in the country, he applied for ___ so that he could vote there.", "options": ["citizenship", "doctrine", "hierarchy", "stereotype"], "explanation": "Citizenship is legal membership of a country."},
    {"type": "mc", "prompt": "The official ___ of this church says that all people are equal before God.", "options": ["doctrine", "activist", "migrant", "integration"], "explanation": "A doctrine is an official teaching."},
    {"type": "mc", "prompt": "Every year, the ___ of small birds takes them thousands of miles south.", "options": ["migration", "hierarchy", "stereotype", "extremist"], "explanation": "Migration is movement from place to place."},
    {"type": "mc", "prompt": "In the army there is a strict ___: every officer knows who is above and below.", "options": ["hierarchy", "activist", "citizenship", "migrant"], "explanation": "A hierarchy has levels of rank."}
  ],
  "C1|vocabulary|17|fill|easy": [
    {"type": "fill", "before": "For many people, this great river is ", "after": ".", "answer": "sacred", "bank": ["sacred", "capitalist", "revolutionary"], "explanation": "Sacred means holy."},
    {"type": "fill", "before": "The ", "after": " visited our town to lead the service in the large church.", "answer": "bishop", "bank": ["bishop", "privilege", "blessing"], "explanation": "A bishop is a senior church leader."},
    {"type": "fill", "before": "Good teachers ", "after": " a love of reading in their students.", "answer": "foster", "bank": ["foster", "bless", "abolish"], "explanation": "To foster is to help something grow."},
    {"type": "fill", "before": "The discovery was a great gift to ", "after": " as a whole.", "answer": "humanity", "bank": ["humanity", "privilege", "devil"], "explanation": "Humanity means all people."},
    {"type": "fill", "before": "The couple asked for her parents' ", "after": " before the wedding.", "answer": "blessing", "bank": ["blessing", "bishop", "demon"], "explanation": "A blessing here means approval."},
    {"type": "fill", "before": "Making tea in Japan can be a careful ", "after": " with every movement planned.", "answer": "ritual", "bank": ["ritual", "angel", "humanity"], "explanation": "A ritual is done in a fixed way."},
    {"type": "fill", "before": "The church is open for ", "after": " every Sunday morning.", "answer": "worship", "bank": ["worship", "angel", "demon"], "explanation": "Worship is the showing of respect to God.", "targetType": "noun"},
    {"type": "fill", "before": "Studying abroad is one ", "after": " that not everyone can enjoy.", "answer": "privilege", "bank": ["privilege", "bishop", "ritual"], "explanation": "A privilege is a special advantage."}
  ],
  "C1|vocabulary|17|fill|medium": [
    {"type": "fill", "before": "Visitors must show some form of ", "after": " before they enter the building.", "answer": "identification", "bank": ["identification", "asylum", "rebellion"], "explanation": "Identification proves who you are."},
    {"type": "fill", "before": "The family left their country and asked for ", "after": " abroad.", "answer": "asylum", "bank": ["asylum", "injustice", "realm"], "explanation": "Asylum is protection given by a state."},
    {"type": "fill", "before": "The king sent his army to end the ", "after": " in the north.", "answer": "rebellion", "bank": ["rebellion", "identification", "fate"], "explanation": "A rebellion is a fight against those in power."},
    {"type": "fill", "before": "During the storm, the travelers found ", "after": " in a small cabin.", "answer": "refuge", "bank": ["refuge", "injustice", "heritage"], "explanation": "A refuge is a safe place."},
    {"type": "fill", "before": "She could not stand ", "after": ", so she spoke up when her colleague was treated badly.", "answer": "injustice", "bank": ["injustice", "refuge", "pastor"], "explanation": "Injustice means something that is not fair."},
    {"type": "fill", "before": "The museum explains how ", "after": " was finally ended and what it cost millions of people.", "answer": "slavery", "bank": ["slavery", "pastor", "realm"], "explanation": "Slavery is the owning of people."},
    {"type": "fill", "before": "The success of the project was the ", "after": " effort of the whole town.", "answer": "collective", "bank": ["collective", "indigenous", "alien"], "explanation": "Collective means shared by all."},
    {"type": "fill", "before": "The old songs are part of our national ", "after": ".", "answer": "heritage", "bank": ["heritage", "rebellion", "refuge"], "explanation": "Heritage is what comes from the past."}
  ],
  "C1|vocabulary|17|fill|hard": [
    {"type": "fill", "before": "New students attend their ", "after": " week to learn their way around the campus.", "answer": "orientation", "bank": ["orientation", "prejudice", "solidarity", "fairness"], "explanation": "Orientation helps new people learn about a place."},
    {"type": "fill", "before": "The documentary follows a ", "after": " man as he talks openly about his life and family.", "answer": "trans", "bank": ["trans", "civic", "prestigious", "collective"], "explanation": "Trans describes gender identity."},
    {"type": "fill", "before": "Voting and helping your neighbors are part of ", "after": " life.", "answer": "civic", "bank": ["civic", "tribal", "capitalist", "indigenous"], "explanation": "Civic means of the town and its citizens."},
    {"type": "fill", "before": "The referee was praised for the ", "after": " of her decisions.", "answer": "fairness", "bank": ["fairness", "philosopher", "orientation", "prejudice"], "explanation": "Fairness means treating people equally."},
    {"type": "fill", "before": "Under the ", "after": " system, most businesses are owned by private individuals.", "answer": "capitalist", "bank": ["capitalist", "alien", "civic", "indigenous"], "explanation": "Capitalist economies rely on private business."},
    {"type": "fill", "before": "The ", "after": " movement fought for women's right to vote.", "answer": "feminist", "bank": ["feminist", "sacred", "prestigious", "capitalist"], "explanation": "Feminists seek equal rights for women.", "targetType": "adjective"},
    {"type": "fill", "before": "She won a place at one very ", "after": " university that accepts very few students.", "answer": "prestigious", "bank": ["prestigious", "tribal", "indigenous", "civic"], "explanation": "Prestigious means highly respected."},
    {"type": "fill", "before": "The state is ", "after": ": it does not favor any religion.", "answer": "secular", "bank": ["secular", "tribal", "collective", "capitalist"], "explanation": "Secular means not religious."}
  ],
  "C1|vocabulary|17|fill|veryhard": [
    {"type": "fill", "before": "The film breaks the ", "after": " that older people cannot learn new skills.", "answer": "stereotype", "bank": ["stereotype", "integration", "inclusion", "migration"], "explanation": "A stereotype is a fixed, simple idea."},
    {"type": "fill", "before": "Language classes help the ", "after": " of new arrivals into local life.", "answer": "integration", "bank": ["integration", "stereotype", "extremist", "discrimination"], "explanation": "Integration means becoming part of society."},
    {"type": "fill", "before": "The police warned that one ", "after": " was spreading angry messages online.", "answer": "extremist", "bank": ["extremist", "casualty", "hostage", "angel"], "explanation": "An extremist holds very strong views."},
    {"type": "fill", "before": "The report describes a growing ", "after": " between the richest and the poorest.", "answer": "inequality", "bank": ["inequality", "stereotype", "migrant", "inclusion"], "explanation": "Inequality is an unfair gap."},
    {"type": "fill", "before": "The ", "after": " of girls from school harms the whole country.", "answer": "exclusion", "bank": ["exclusion", "stereotype", "extremist", "citizenship"], "explanation": "Exclusion means keeping someone out."},
    {"type": "fill", "before": "My grandfather came here as a young ", "after": " worker to pick fruit.", "answer": "migrant", "bank": ["migrant", "integration", "exclusion", "inclusion"], "explanation": "A migrant worker moves to another place to find work.", "targetType": "noun"},
    {"type": "fill", "before": "We want the school to be ", "after": ", so that every child feels welcome.", "answer": "inclusive", "bank": ["inclusive", "humanitarian", "sacred", "secular"], "explanation": "Inclusive means open to all."},
    {"type": "fill", "before": "The ", "after": " of children with disabilities in regular classes is our goal.", "answer": "inclusion", "bank": ["inclusion", "extremist", "inequality", "hierarchy"], "explanation": "Inclusion is making people part of a group."}
  ],
  "C1|vocabulary|17|tf|easy": [
    {"type": "tf", "prompt": "The devil is usually shown as a good and gentle helper.", "answer": false, "target": "devil", "explanation": "The devil stands for evil."},
    {"type": "tf", "prompt": "Angels in stories often carry messages.", "answer": true, "target": "angel", "explanation": "They bring messages."},
    {"type": "tf", "prompt": "To bless someone is to wish them harm.", "answer": false, "target": "bless", "explanation": "To bless is to ask for good."},
    {"type": "tf", "prompt": "A miracle is something very ordinary that happens every day.", "answer": false, "target": "miracle", "explanation": "A miracle is rare and wonderful."},
    {"type": "tf", "prompt": "A sacrifice means giving up something you value.", "answer": true, "target": "sacrifice", "explanation": "You give it up for a reason.", "targetType": "noun"},
    {"type": "tf", "prompt": "In religion, a sin is a good deed that deserves praise.", "answer": false, "target": "sin", "explanation": "A sin is a wrong act."},
    {"type": "tf", "prompt": "An alien custom feels strange to you.", "answer": true, "target": "alien", "explanation": "It is not what you are used to."},
    {"type": "tf", "prompt": "Demons in stories are usually evil.", "answer": true, "target": "demon", "explanation": "They do harm in the stories."}
  ],
  "C1|vocabulary|17|tf|medium": [
    {"type": "tf", "prompt": "People who believe in fate think that the future may already be decided.", "answer": true, "target": "fate", "explanation": "Fate controls what happens."},
    {"type": "tf", "prompt": "The word lesbian describes a woman who is attracted to women.", "answer": true, "target": "lesbian", "explanation": "It is about women who love women."},
    {"type": "tf", "prompt": "A revolutionary idea changes very little.", "answer": false, "target": "revolutionary", "explanation": "Revolutionary means bringing great change."},
    {"type": "tf", "prompt": "Tribal customs belong to a tribe and its way of life.", "answer": true, "target": "tribal", "explanation": "Tribal means of a tribe."},
    {"type": "tf", "prompt": "A pastor is a person who repairs roofs.", "answer": false, "target": "pastor", "explanation": "A pastor leads a church."},
    {"type": "tf", "prompt": "The elite of a sport are its weakest players.", "answer": false, "target": "elite", "explanation": "The elite are the best."},
    {"type": "tf", "prompt": "A cult is a very large and open public organization.", "answer": false, "target": "cult", "explanation": "A cult is small and often closed.", "targetType": "noun"},
    {"type": "tf", "prompt": "In the realm of art, a painter may be famous.", "answer": true, "target": "realm", "explanation": "Realm means a field."}
  ],
  "C1|vocabulary|17|tf|hard": [
    {"type": "tf", "prompt": "A liberal person is usually open to new ideas.", "answer": true, "target": "liberal", "explanation": "Liberal means open to ideas.", "targetType": "adjective"},
    {"type": "tf", "prompt": "A philosopher studies questions about knowledge and life.", "answer": true, "target": "philosopher", "explanation": "Philosophy asks deep questions."},
    {"type": "tf", "prompt": "An advocate of a plan is a person who checks how much it costs.", "answer": false, "target": "advocate", "explanation": "An advocate supports it.", "targetType": "noun"},
    {"type": "tf", "prompt": "Prejudice is a law that treats one group worse than another.", "answer": false, "target": "prejudice", "explanation": "Prejudice is an unfair opinion, not a law."},
    {"type": "tf", "prompt": "Sexuality is about which people a person is attracted to.", "answer": true, "target": "sexuality", "explanation": "It concerns attraction."},
    {"type": "tf", "prompt": "A congregation is the building where a church service takes place.", "answer": false, "target": "congregation", "explanation": "It is the whole group of people."},
    {"type": "tf", "prompt": "Equality means that every person earns exactly the same amount of money.", "answer": false, "target": "equality", "explanation": "Equality gives the same rights."},
    {"type": "tf", "prompt": "Solidarity means standing together with others.", "answer": true, "target": "solidarity", "explanation": "It is mutual support."}
  ],
  "C1|vocabulary|17|tf|veryhard": [
    {"type": "tf", "prompt": "Humanitarian work tries to reduce human suffering.", "answer": true, "target": "humanitarian", "explanation": "It helps people in need."},
    {"type": "tf", "prompt": "Discrimination is any strong disagreement between two people.", "answer": false, "target": "discrimination", "explanation": "Discrimination means treating some people in an unfair way."},
    {"type": "tf", "prompt": "An activist takes action to bring about change.", "answer": true, "target": "activist", "explanation": "Activists campaign."},
    {"type": "tf", "prompt": "An indigenous plant is one that grows only in a garden.", "answer": false, "target": "indigenous", "explanation": "Indigenous things belong to the place."},
    {"type": "tf", "prompt": "Citizenship can give a person the right to vote.", "answer": true, "target": "citizenship", "explanation": "Citizens may vote."},
    {"type": "tf", "prompt": "A doctrine is a set of beliefs that a group teaches.", "answer": true, "target": "doctrine", "explanation": "It is a teaching."},
    {"type": "tf", "prompt": "Migration is a short vacation trip to another country.", "answer": false, "target": "migration", "explanation": "Migration is a move to live in another place."},
    {"type": "tf", "prompt": "A hierarchy is a group of friends who make decisions together as equals.", "answer": false, "target": "hierarchy", "explanation": "A hierarchy has levels."}
  ],
  "C1|vocabulary|17|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "sacred", "right": "a temple where visitors take off their shoes"}, {"left": "bishop", "right": "the church leader in charge of many priests"}, {"left": "foster", "right": "to help trust grow in a team"}, {"left": "humanity", "right": "the whole human race"}], "explanation": "The bishop said that sacred texts can foster respect and remind us of our shared humanity."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "blessing", "right": "the approval a couple asks of their parents"}, {"left": "ritual", "right": "the same steps at every ceremony"}, {"left": "worship", "right": "singing and prayer on a holy day", "type": "noun"}, {"left": "privilege", "right": "a parking space that only senior staff may use"}], "explanation": "The couple asked for a blessing before the ritual. Visitors say it is a privilege to watch the worship."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "devil", "right": "in old stories, the one who tempts people to do evil"}, {"left": "angel", "right": "a kind being with white wings who brings news"}, {"left": "bless", "right": "what a priest does before a meal or a journey"}, {"left": "miracle", "right": "surviving a crash without a scratch"}], "explanation": "In the play, an angel fights the devil and then comes to bless the village. The people call it a miracle."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "sacrifice", "right": "parents who give up vacations to pay for school", "type": "noun"}, {"left": "sin", "right": "a wrong act that a believer may confess"}, {"left": "alien", "right": "so strange that it feels like another world"}, {"left": "demon", "right": "an evil creature from a horror story"}], "explanation": "The story feels alien today: a demon asks for a sacrifice, and refusing is called a sin."}
  ],
  "C1|vocabulary|17|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "identification", "right": "a passport or a license shown at the desk"}, {"left": "asylum", "right": "what a person in danger asks a new country for"}, {"left": "rebellion", "right": "the people rise up against a ruler"}, {"left": "refuge", "right": "a small cabin in the mountains during a storm"}], "explanation": "After the rebellion, she asked for asylum. Her identification was checked, and she was given refuge."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "injustice", "right": "an innocent man sent to prison"}, {"left": "slavery", "right": "the cruel system that denied people their freedom"}, {"left": "collective", "right": "a decision made by the whole team together"}, {"left": "heritage", "right": "old castles, songs and customs"}], "explanation": "Slavery was a terrible injustice. Remembering it is part of our collective heritage."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "fate", "right": "why some say two people were meant to meet"}, {"left": "lesbian", "right": "used about a woman whose partner is a woman"}, {"left": "revolutionary", "right": "like the invention that changed how everyone lives"}, {"left": "tribal", "right": "about the customs of a people led by a chief"}], "explanation": "The author, a lesbian writer, tells how fate led her to a tribal village and a revolutionary idea."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "pastor", "right": "the person who leads the church on Sunday"}, {"left": "elite", "right": "the few at the very top"}, {"left": "cult", "right": "a closed group that follows one leader completely", "type": "noun"}, {"left": "realm", "right": "in the world of science, for example"}], "explanation": "The pastor warned that the cult was not open. Its leaders formed an elite in their own small realm."}
  ],
  "C1|vocabulary|17|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "orientation", "right": "the first week that shows new students around"}, {"left": "trans", "right": "used about a woman who was called a boy at birth"}, {"left": "civic", "right": "like the duty to help your own town"}, {"left": "fairness", "right": "the same rules for every player"}], "explanation": "During orientation, a trans student spoke about fairness and about our civic duty to respect each other."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "capitalist", "right": "an economy where companies compete for profit"}, {"left": "feminist", "right": "a person who fights for women's rights", "type": "adjective"}, {"left": "prestigious", "right": "an award that every scientist dreams of"}, {"left": "secular", "right": "a school where no faith is taught"}], "explanation": "A feminist scholar at a prestigious, secular university wrote a book about capitalist societies."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "liberal", "right": "relaxed about rules and open to change", "type": "adjective"}, {"left": "philosopher", "right": "someone who asks what truth means"}, {"left": "advocate", "right": "a speaker for children's rights", "type": "noun"}, {"left": "prejudice", "right": "judging people before you know them"}], "explanation": "The liberal philosopher was an advocate of free speech and wrote about prejudice."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "sexuality", "right": "a private side of life: whom a person is attracted to"}, {"left": "congregation", "right": "those sitting on the church benches"}, {"left": "equality", "right": "equal pay for equal work"}, {"left": "solidarity", "right": "workers who stop work to support colleagues"}], "explanation": "A speaker asked the congregation to think about equality and solidarity, and about how people speak of sexuality."}
  ],
  "C1|vocabulary|17|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "stereotype", "right": "the idea that old people cannot use computers"}, {"left": "integration", "right": "learning the language and joining local life"}, {"left": "extremist", "right": "someone who rejects any middle way"}, {"left": "inequality", "right": "a huge gap between rich and poor"}], "explanation": "The extremist repeated a stereotype about new arrivals and ignored the inequality that slows their integration."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "exclusion", "right": "being left out of the club on purpose"}, {"left": "migrant", "right": "a worker who moves with the harvest", "type": "noun"}, {"left": "inclusive", "right": "a park designed for children with different abilities"}, {"left": "inclusion", "right": "making sure the new child is part of the game"}], "explanation": "A migrant child felt exclusion at first, but an inclusive teacher made inclusion her goal."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "humanitarian", "right": "food and tents for victims of a flood"}, {"left": "discrimination", "right": "refusing a job because of someone's skin color"}, {"left": "activist", "right": "a person who organizes protests"}, {"left": "indigenous", "right": "peoples who were there before others arrived"}], "explanation": "The activist asked for humanitarian help and an end to discrimination against indigenous families."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "citizenship", "right": "what gives you a passport and a vote"}, {"left": "doctrine", "right": "an official teaching of a church"}, {"left": "migration", "right": "birds flying south, or families moving abroad"}, {"left": "hierarchy", "right": "boss, managers, then everyone else"}], "explanation": "A history class compared how the doctrine of one church and the hierarchy of a state treated migration and citizenship."}
  ]
});
