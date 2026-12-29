/* Questions: C1 Vocabulary, theme 19 War and Conflict (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|19|mc|easy": [
    {"type": "mc", "prompt": "The government decided to ___ the farmers so that they could defend their homes.", "options": ["arm", "ensue", "escalate", "displace"], "explanation": "To arm people is to give them weapons."},
    {"type": "mc", "prompt": "After his team lost, he wanted ___ and trained hard to beat them next year.", "options": ["revenge", "patrol", "missile", "battlefield"], "explanation": "Revenge means paying someone back."},
    {"type": "mc", "prompt": "Thousands joined the peace ___ through the center of the city.", "options": ["march", "blade", "surveillance", "blast"], "explanation": "A march is a walk to show support.", "targetType": "noun"},
    {"type": "mc", "prompt": "The ___ sent secret messages to the other side for years, and nobody found out.", "options": ["spy", "blade", "rifle", "battlefield"], "explanation": "A spy collects secrets.", "targetType": "noun"},
    {"type": "mc", "prompt": "When the gas tank exploded, the ___ broke windows two streets away.", "options": ["blast", "spy", "march", "revenge"], "explanation": "A blast is a powerful explosion.", "targetType": "noun"},
    {"type": "mc", "prompt": "With no food or water left, the soldiers had to ___ to the enemy.", "options": ["surrender", "seize", "deploy", "suppress"], "explanation": "To surrender is to give up fighting."},
    {"type": "mc", "prompt": "The building is under police ___, with cameras on every corner.", "options": ["surveillance", "riot", "blast", "spy"], "explanation": "Surveillance means watching closely."},
    {"type": "mc", "prompt": "In the old tales, a brave ___ fights a giant to save the village.", "options": ["warrior", "surveillance", "revenge", "missile"], "explanation": "A warrior is a great fighter."}
  ],
  "C1|vocabulary|19|mc|medium": [
    {"type": "mc", "prompt": "During the occupation, a secret ___ movement printed newspapers and hid refugees.", "options": ["resistance", "hostage", "mob", "raid"], "explanation": "Resistance means fighting back."},
    {"type": "mc", "prompt": "The thieves kept one worker ___ for six hours before releasing him.", "options": ["hostage", "retreat", "raid", "mob"], "explanation": "A hostage is kept by force."},
    {"type": "mc", "prompt": "The young soldier had trained for a year but had never seen ___.", "options": ["combat", "civilian", "rebel", "raid"], "explanation": "Combat is real fighting.", "targetType": "noun"},
    {"type": "mc", "prompt": "Under heavy fire, the general ordered a ___ to the hills.", "options": ["retreat", "hostage", "mob", "resistance"], "explanation": "A retreat is a movement back.", "targetType": "noun"},
    {"type": "mc", "prompt": "An angry ___ gathered outside the gates and threw stones.", "options": ["mob", "resistance", "hostage", "rebel"], "explanation": "A mob is an angry crowd."},
    {"type": "mc", "prompt": "The enemy made a night ___ on the village and burned two houses.", "options": ["raid", "civilian", "rebel", "resistance"], "explanation": "A raid is a sudden attack.", "targetType": "noun"},
    {"type": "mc", "prompt": "The government offered to talk with the ___ leaders who had taken up arms.", "options": ["rebel", "combat", "retreat", "civilian"], "explanation": "A rebel fights the government."},
    {"type": "mc", "prompt": "Doctors treated every ___ who was hurt, whether child, farmer or shop owner.", "options": ["civilian", "resistance", "combat", "retreat"], "explanation": "A civilian is not a soldier.", "targetType": "noun"}
  ],
  "C1|vocabulary|19|mc|hard": [
    {"type": "mc", "prompt": "The police had to ___ the whole building because of a gas leak.", "options": ["evacuate", "ensue", "escalate", "conquer"], "explanation": "To evacuate is to move people out."},
    {"type": "mc", "prompt": "The captain decided to ___ the problem instead of pretending it did not exist.", "options": ["confront", "surrender", "deploy", "escalate"], "explanation": "To confront is to face directly."},
    {"type": "mc", "prompt": "The wall was built for purely ___ reasons: to keep enemies out.", "options": ["defensive", "humanitarian", "hostile", "fierce"], "explanation": "Defensive means for protection."},
    {"type": "mc", "prompt": "The farmers rose in ___ against the high taxes.", "options": ["rebellion", "exile", "veteran", "warfare"], "explanation": "A rebellion is a fight against those who rule."},
    {"type": "mc", "prompt": "The ___ of the president shocked the world and led to a long crisis.", "options": ["assassination", "rebellion", "militia", "warfare"], "explanation": "An assassination is a political murder."},
    {"type": "mc", "prompt": "The museum remembers the ___ in which hundreds of people without weapons were killed.", "options": ["massacre", "drone", "veteran", "surveillance"], "explanation": "A massacre is a cruel mass killing."},
    {"type": "mc", "prompt": "The poet spent twenty years in ___, far from the country of his birth.", "options": ["exile", "militia", "veteran", "warfare"], "explanation": "Exile is forced living abroad."},
    {"type": "mc", "prompt": "One ___ flew over the valley and sent pictures back to the base.", "options": ["drone", "militia", "rebellion", "outbreak"], "explanation": "A drone flies without a pilot inside."}
  ],
  "C1|vocabulary|19|mc|veryhard": [
    {"type": "mc", "prompt": "Police and protesters were involved in a violent ___ near the parliament.", "options": ["clash", "casualty", "firearm", "militant"], "explanation": "A clash is a short fight."},
    {"type": "mc", "prompt": "The government decided to ___ troops along the border.", "options": ["deploy", "flee", "confront", "defy"], "explanation": "To deploy troops is to send them into position."},
    {"type": "mc", "prompt": "The argument between the two groups ended in an open ___ on the street.", "options": ["confrontation", "faction", "militant", "aftermath"], "explanation": "A confrontation is a direct conflict."},
    {"type": "mc", "prompt": "The first ___ of the war was a young soldier from a small village.", "options": ["casualty", "deployment", "firearm", "confrontation"], "explanation": "A casualty is a person hurt or killed."},
    {"type": "mc", "prompt": "The army was sent to ___ the protests by force.", "options": ["suppress", "flee", "evacuate", "displace"], "explanation": "To suppress is to stop something by force."},
    {"type": "mc", "prompt": "Aid agencies asked for more ___ help, such as food and medicine, for the city.", "options": ["humanitarian", "hostile", "fierce", "defensive"], "explanation": "Humanitarian means for helping people."},
    {"type": "mc", "prompt": "In this country you need a license to own any ___.", "options": ["firearm", "faction", "confrontation", "deployment"], "explanation": "A firearm is a gun."},
    {"type": "mc", "prompt": "International law defines ___ as an attempt to destroy a whole people.", "options": ["genocide", "casualty", "militant", "deployment"], "explanation": "Genocide means killing a whole people on purpose."}
  ],
  "C1|vocabulary|19|fill|easy": [
    {"type": "fill", "before": "A military ", "after": " drives along the border every night.", "answer": "patrol", "bank": ["patrol", "blast", "march"], "explanation": "A patrol keeps watch over an area.", "targetType": "noun"},
    {"type": "fill", "before": "The ", "after": " of the old sword was still very sharp.", "answer": "blade", "bank": ["blade", "revenge", "battlefield"], "explanation": "A blade is the cutting part."},
    {"type": "fill", "before": "The soldier cleaned his ", "after": " and put it over his shoulder.", "answer": "rifle", "bank": ["rifle", "surveillance", "patrol"], "explanation": "A rifle is a long gun."},
    {"type": "fill", "before": "The army fired a ", "after": " that hit the target many miles away.", "answer": "missile", "bank": ["missile", "riot", "march"], "explanation": "A missile flies to its target."},
    {"type": "fill", "before": "After the game, a ", "after": " broke out and shop windows were smashed.", "answer": "riot", "bank": ["riot", "rifle", "warrior"], "explanation": "A riot is wild crowd violence."},
    {"type": "fill", "before": "The museum stands on an old ", "after": " where thousands of soldiers died.", "answer": "battlefield", "bank": ["battlefield", "missile", "warrior"], "explanation": "A battlefield is where a battle took place."},
    {"type": "fill", "before": "The king gave orders to ", "after": " every man in the city with a sword.", "answer": "arm", "bank": ["arm", "flee", "surrender"], "explanation": "To arm is to give weapons."},
    {"type": "fill", "before": "She took her ", "after": " by telling the newspapers what the boss had done.", "answer": "revenge", "bank": ["revenge", "blade", "rifle"], "explanation": "Revenge is getting back at someone."}
  ],
  "C1|vocabulary|19|fill|medium": [
    {"type": "fill", "before": "The new manager met with a very ", "after": " reaction from staff who did not trust him.", "answer": "hostile", "bank": ["hostile", "humanitarian", "magnetic"], "explanation": "Hostile means not friendly."},
    {"type": "fill", "before": "The king wanted to ", "after": " all the lands around the sea.", "answer": "conquer", "bank": ["conquer", "flee", "evacuate"], "explanation": "To conquer is to take by force."},
    {"type": "fill", "before": "Thousands of families had to ", "after": " their homes when the fighting began.", "answer": "flee", "bank": ["flee", "seize", "suppress"], "explanation": "To flee is to run from danger."},
    {"type": "fill", "before": "The army tried to ", "after": " power and took over the TV station.", "answer": "seize", "bank": ["seize", "surrender", "evacuate"], "explanation": "To seize is to take by force."},
    {"type": "fill", "before": "The police found some ", "after": " material under the car and cleared the street.", "answer": "explosive", "bank": ["explosive", "hostile", "fierce"], "explanation": "Explosive means able to explode.", "targetType": "adjective"},
    {"type": "fill", "before": "The town put up ", "after": " resistance and held out for three months.", "answer": "fierce", "bank": ["fierce", "defensive", "humanitarian"], "explanation": "Fierce means very strong."},
    {"type": "fill", "before": "Their ", "after": " to the new law took the form of strikes and marches.", "answer": "resistance", "bank": ["resistance", "mob", "rebel"], "explanation": "Resistance is opposition."},
    {"type": "fill", "before": "The driver was taken ", "after": " and forced to drive to the border.", "answer": "hostage", "bank": ["hostage", "resistance", "raid"], "explanation": "To take someone hostage is to hold them by force."}
  ],
  "C1|vocabulary|19|fill|hard": [
    {"type": "fill", "before": "Modern ", "after": " often takes place on computers as well as on land.", "answer": "warfare", "bank": ["warfare", "militia", "drone", "outbreak"], "explanation": "Warfare is the way of fighting a war."},
    {"type": "fill", "before": "My grandfather is one ", "after": " of that war and still marches every year.", "answer": "veteran", "bank": ["veteran", "warfare", "exile", "outbreak"], "explanation": "A veteran served in a war."},
    {"type": "fill", "before": "The soldiers chose to ", "after": " the order and refused to shoot.", "answer": "defy", "bank": ["defy", "ensue", "evacuate", "arm"], "explanation": "To defy is to refuse to obey."},
    {"type": "fill", "before": "A local ", "after": " with old guns tried to protect the village.", "answer": "militia", "bank": ["militia", "drone", "exile", "outbreak"], "explanation": "A militia is an armed group of citizens."},
    {"type": "fill", "before": "At the ", "after": " of war, many visitors from abroad left the country.", "answer": "outbreak", "bank": ["outbreak", "drone", "exile", "warfare"], "explanation": "An outbreak is a sudden start."},
    {"type": "fill", "before": "If the talks fail, chaos may ", "after": ".", "answer": "ensue", "bank": ["ensue", "defy", "confront", "conquer"], "explanation": "To ensue is to follow as a result."},
    {"type": "fill", "before": "Firefighters worked to ", "after": " people from the burning tower.", "answer": "evacuate", "bank": ["evacuate", "defy", "arm", "escalate"], "explanation": "To evacuate is to get people out."},
    {"type": "fill", "before": "He was afraid to ", "after": " his boss about the unfair rule.", "answer": "confront", "bank": ["confront", "ensue", "arm", "deploy"], "explanation": "To confront is to face someone."}
  ],
  "C1|vocabulary|19|fill|veryhard": [
    {"type": "fill", "before": "The ", "after": " of thousands of soldiers to the region began in spring.", "answer": "deployment", "bank": ["deployment", "firearm", "faction", "militant"], "explanation": "Deployment is sending forces."},
    {"type": "fill", "before": "A small ", "after": " inside the party refused to accept the peace plan.", "answer": "faction", "bank": ["faction", "aftermath", "deployment", "clash"], "explanation": "A faction is a group within a group."},
    {"type": "fill", "before": "One ", "after": " group said that it was behind the attack.", "answer": "militant", "bank": ["militant", "firearm", "aftermath", "clash"], "explanation": "Militant means ready to use force.", "targetType": "noun"},
    {"type": "fill", "before": "In the ", "after": " of the storm, volunteers cleared the roads.", "answer": "aftermath", "bank": ["aftermath", "faction", "casualty", "deployment"], "explanation": "The aftermath is the time after an event."},
    {"type": "fill", "before": "A small argument can quickly ", "after": " into a serious fight.", "answer": "escalate", "bank": ["escalate", "displace", "conquer", "evacuate"], "explanation": "To escalate is to get much worse."},
    {"type": "fill", "before": "The dam project will ", "after": " hundreds of families from their villages.", "answer": "displace", "bank": ["displace", "escalate", "ensue", "defy"], "explanation": "To displace is to force people to move."},
    {"type": "fill", "before": "Soldiers on both sides were hurt in a short ", "after": " at dawn near the river.", "answer": "clash", "bank": ["clash", "casualty", "faction", "aftermath"], "explanation": "A clash is a short fight."},
    {"type": "fill", "before": "The general will ", "after": " extra units if the attack continues.", "answer": "deploy", "bank": ["deploy", "surrender", "confront", "defy"], "explanation": "To deploy is to send into action."}
  ],
  "C1|vocabulary|19|tf|easy": [
    {"type": "tf", "prompt": "A protest march is a way for people to show what they think.", "answer": true, "target": "march", "explanation": "People walk together.", "targetType": "noun"},
    {"type": "tf", "prompt": "A spy is someone who openly tells all their secrets.", "answer": false, "target": "spy", "explanation": "A spy works in secret.", "targetType": "noun"},
    {"type": "tf", "prompt": "A blast can be very loud.", "answer": true, "target": "blast", "explanation": "A blast is an explosion.", "targetType": "noun"},
    {"type": "tf", "prompt": "When an army agrees to surrender, it keeps on fighting.", "answer": false, "target": "surrender", "explanation": "Surrender means giving up."},
    {"type": "tf", "prompt": "Surveillance means looking away from what happens.", "answer": false, "target": "surveillance", "explanation": "It means watching carefully."},
    {"type": "tf", "prompt": "A warrior is a person who is afraid of every fight.", "answer": false, "target": "warrior", "explanation": "A warrior is a fighter."},
    {"type": "tf", "prompt": "A patrol moves around an area to watch for danger.", "answer": true, "target": "patrol", "explanation": "A patrol keeps watch as it moves.", "targetType": "noun"},
    {"type": "tf", "prompt": "The blade of a knife is the part that cuts.", "answer": true, "target": "blade", "explanation": "It is the sharp part."}
  ],
  "C1|vocabulary|19|tf|medium": [
    {"type": "tf", "prompt": "Soldiers in combat are fighting.", "answer": true, "target": "combat", "explanation": "Combat is fighting.", "targetType": "noun"},
    {"type": "tf", "prompt": "A retreat is a quick move forward to attack.", "answer": false, "target": "retreat", "explanation": "A retreat moves back.", "targetType": "noun"},
    {"type": "tf", "prompt": "A mob is a small, calm group of friends.", "answer": false, "target": "mob", "explanation": "A mob is a large angry crowd."},
    {"type": "tf", "prompt": "A raid usually takes place suddenly.", "answer": true, "target": "raid", "explanation": "It is a surprise action.", "targetType": "noun"},
    {"type": "tf", "prompt": "A rebel is loyal to the people in power.", "answer": false, "target": "rebel", "explanation": "A rebel fights against them."},
    {"type": "tf", "prompt": "A civilian is a person who is not in the army.", "answer": true, "target": "civilian", "explanation": "Civilians do not fight as soldiers.", "targetType": "noun"},
    {"type": "tf", "prompt": "A hostile act is meant to be friendly.", "answer": false, "target": "hostile", "explanation": "Hostile means not friendly."},
    {"type": "tf", "prompt": "To conquer a country is to take control of it by force.", "answer": true, "target": "conquer", "explanation": "It is done by force."}
  ],
  "C1|vocabulary|19|tf|hard": [
    {"type": "tf", "prompt": "Defensive weapons are used mainly to protect.", "answer": true, "target": "defensive", "explanation": "They protect against attack."},
    {"type": "tf", "prompt": "A rebellion is a war between two different countries.", "answer": false, "target": "rebellion", "explanation": "A rebellion is a fight against the government."},
    {"type": "tf", "prompt": "An assassination is the killing of an important person, often for political reasons.", "answer": true, "target": "assassination", "explanation": "It is a political murder."},
    {"type": "tf", "prompt": "A massacre is the cruel killing of many people.", "answer": true, "target": "massacre", "explanation": "It is a terrible crime."},
    {"type": "tf", "prompt": "A person in exile is kept in a prison in the home country.", "answer": false, "target": "exile", "explanation": "Exile keeps a person away from home."},
    {"type": "tf", "prompt": "A drone is a missile that explodes when it hits a target.", "answer": false, "target": "drone", "explanation": "A drone has no pilot on board."},
    {"type": "tf", "prompt": "Warfare means the activity of fighting a war.", "answer": true, "target": "warfare", "explanation": "Warfare means the way wars are fought."},
    {"type": "tf", "prompt": "A veteran is a doctor who treats soldiers on the battlefield.", "answer": false, "target": "veteran", "explanation": "A veteran is someone who once served in a war."}
  ],
  "C1|vocabulary|19|tf|veryhard": [
    {"type": "tf", "prompt": "A confrontation is a written peace agreement between two sides.", "answer": false, "target": "confrontation", "explanation": "It is a conflict."},
    {"type": "tf", "prompt": "A casualty is someone hurt or killed, for example in a war.", "answer": true, "target": "casualty", "explanation": "The word covers the wounded too."},
    {"type": "tf", "prompt": "To suppress a protest is to report it on the evening news.", "answer": false, "target": "suppress", "explanation": "To suppress a protest is to stop it by force."},
    {"type": "tf", "prompt": "Humanitarian aid is meant to help people in need.", "answer": true, "target": "humanitarian", "explanation": "It relieves suffering."},
    {"type": "tf", "prompt": "A firearm is a knife with a long blade.", "answer": false, "target": "firearm", "explanation": "A firearm is a gun."},
    {"type": "tf", "prompt": "Genocide is an attempt to destroy a whole people.", "answer": true, "target": "genocide", "explanation": "It is a grave crime."},
    {"type": "tf", "prompt": "The deployment of troops means sending them somewhere.", "answer": true, "target": "deployment", "explanation": "They are moved into position."},
    {"type": "tf", "prompt": "A faction is a group of soldiers from another country.", "answer": false, "target": "faction", "explanation": "A faction is a small group inside a larger one."}
  ],
  "C1|vocabulary|19|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "rifle", "right": "the long gun a hunter carries"}, {"left": "missile", "right": "a rocket weapon aimed at a distant target"}, {"left": "riot", "right": "a crowd breaking windows and burning cars"}, {"left": "battlefield", "right": "the ground where two armies met"}], "explanation": "The missile landed far from the battlefield. In the town, a riot broke out, and one man fired a rifle into the air."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "arm", "right": "to hand out guns to new soldiers"}, {"left": "revenge", "right": "paying someone back for an old hurt"}, {"left": "march", "right": "thousands walking to parliament with signs", "type": "noun"}, {"left": "spy", "right": "the person who steals the enemy's secret plans", "type": "noun"}], "explanation": "The spy warned that the rebels planned to arm the crowd and take revenge after the march."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "blast", "right": "the loud bang that broke every window", "type": "noun"}, {"left": "surrender", "right": "to raise a white flag"}, {"left": "surveillance", "right": "cameras that watch a street day and night"}, {"left": "warrior", "right": "a fighter in an old legend"}], "explanation": "After the blast, police surveillance increased. The old warrior in the statue seemed to say that nobody should surrender."}
  ],
  "C1|vocabulary|19|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "flee", "right": "to escape across the border"}, {"left": "seize", "right": "to take over the radio station"}, {"left": "explosive", "right": "so angry that one word could start a fight", "type": "adjective"}, {"left": "fierce", "right": "like a battle that goes on through the night"}], "explanation": "The situation was explosive. After fierce fighting, the rebels tried to seize the capital, and many had to flee."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "resistance", "right": "secret groups that fight the occupying army"}, {"left": "hostage", "right": "a passenger kept by force until money is paid"}, {"left": "combat", "right": "real fighting, not training", "type": "noun"}, {"left": "retreat", "right": "the army pulls back to safety", "type": "noun"}], "explanation": "The soldiers met strong resistance in combat and began to retreat, leaving no hostage behind."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "mob", "right": "an angry crowd at the gates"}, {"left": "raid", "right": "a sudden night attack", "type": "noun"}, {"left": "rebel", "right": "someone who takes up arms against the government"}, {"left": "civilian", "right": "a baker or teacher in a war zone", "type": "noun"}], "explanation": "A rebel raid left one civilian hurt, and later an angry mob gathered in the street."}
  ],
  "C1|vocabulary|19|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "defy", "right": "to say no to a direct order"}, {"left": "militia", "right": "local men with guns who are not in the army"}, {"left": "outbreak", "right": "the first days of the fighting"}, {"left": "ensue", "right": "to happen next as a result, like panic after a blast"}], "explanation": "At the outbreak of war, a militia formed. If its members defy the army, more trouble may ensue."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "evacuate", "right": "to get everyone out before the flood arrives"}, {"left": "confront", "right": "to walk up and face the problem"}, {"left": "defensive", "right": "built to protect, not to attack"}, {"left": "rebellion", "right": "the farmers rise against the king"}], "explanation": "The rebellion grew, so the army took a defensive position. Officers had to evacuate the town before they could confront the enemy."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "assassination", "right": "a leader is shot by a secret enemy"}, {"left": "massacre", "right": "a terrible day when many people without weapons were killed"}, {"left": "exile", "right": "being forced to live far from your own country"}, {"left": "drone", "right": "a plane flown by someone on the ground"}], "explanation": "History books describe an assassination, a massacre and a long exile. A film about them uses a drone to show the places today."}
  ],
  "C1|vocabulary|19|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "militant", "right": "an activist who is willing to use violence", "type": "noun"}, {"left": "aftermath", "right": "the weeks of cleaning up after a disaster"}, {"left": "escalate", "right": "an argument grows into a serious fight"}, {"left": "displace", "right": "war drives families out of their villages"}], "explanation": "In the aftermath of the attack, the police feared that militant groups would escalate the violence and displace families."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "clash", "right": "police and protesters come to blows"}, {"left": "deploy", "right": "to send ships to a region"}, {"left": "confrontation", "right": "two groups face to face, shouting"}, {"left": "casualty", "right": "a name on the list of the wounded"}], "explanation": "The government did not want to deploy more troops, because a clash or confrontation would mean one casualty after another."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "suppress", "right": "to crush a protest with force"}, {"left": "humanitarian", "right": "about food, water and medicine for victims"}, {"left": "firearm", "right": "for example, a hunting gun"}, {"left": "genocide", "right": "a crime that aims to destroy an entire people"}], "explanation": "The court heard how soldiers used firearms to suppress people. Lawyers spoke of genocide, and aid workers of a humanitarian crisis."}
  ]
});
