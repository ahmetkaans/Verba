/* Questions: C1 Vocabulary, theme 15 Sport and Free Time (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|15|mc|easy": [
    {"type": "mc", "prompt": "Losing their best player one week before the final was a heavy ___ for the team.", "options": ["blow", "squad", "arena", "gear"], "explanation": "Bad news that hurts a team is often called a blow."},
    {"type": "mc", "prompt": "Please do not ___ on the table; the baby is sleeping.", "options": ["bang", "hail", "dip", "toss"], "explanation": "To bang is to hit something loudly.", "targetType": "verb"},
    {"type": "mc", "prompt": "His left ___ came so fast that the other man did not see it.", "options": ["punch", "trophy", "glory", "squad"], "explanation": "You throw a punch with your hand closed.", "targetType": "noun"},
    {"type": "mc", "prompt": "The coach will pick eleven players from a ___ of twenty-five.", "options": ["squad", "blow", "trophy", "spin"], "explanation": "The coach chooses the team from the squad."},
    {"type": "mc", "prompt": "For the winners there was money and ___; for the other team, a long ride home.", "options": ["glory", "arena", "swing", "trophy"], "explanation": "Glory means fame and praise."},
    {"type": "mc", "prompt": "The little girl asked her father to push her higher on the ___.", "options": ["swing", "squad", "gear", "punch"], "explanation": "On a swing you move back and forth.", "targetType": "noun"},
    {"type": "mc", "prompt": "Don't forget your climbing ___: ropes, boots and a helmet.", "options": ["gear", "glory", "arena", "blow"], "explanation": "Gear is equipment."},
    {"type": "mc", "prompt": "In baseball, one team stays in the field while the other team comes in to ___.", "options": ["bat", "hail", "punch", "crawl"], "explanation": "The batting side tries to hit the ball."}
  ],
  "C1|vocabulary|15|mc|medium": [
    {"type": "mc", "prompt": "Some countries allow ___ only for adults and only in licensed places.", "options": ["gambling", "casino", "odds", "momentum"], "explanation": "Gambling is playing for money."},
    {"type": "mc", "prompt": "The boxing ___ lasted only two rounds before the champion won.", "options": ["bout", "bench", "gambling", "roster"], "explanation": "A bout is a single fight."},
    {"type": "mc", "prompt": "The rider did not need to ___ the horse, because it was already running as fast as it could.", "options": ["whip", "stumble", "bounce", "hail"], "explanation": "To whip is to hit something with a long, thin rope."},
    {"type": "mc", "prompt": "Be careful not to ___ the window with that hockey stick.", "options": ["smash", "crawl", "dip", "surpass"], "explanation": "To smash is to break into pieces."},
    {"type": "mc", "prompt": "Tourists in the city can visit the ___, where people play cards and other games for money.", "options": ["casino", "bout", "roster", "momentum"], "explanation": "People go to a casino for gambling."},
    {"type": "mc", "prompt": "Before the match, they ___ a coin to decide who starts.", "options": ["toss", "crawl", "stumble", "dip"], "explanation": "To toss is to throw with little force."},
    {"type": "mc", "prompt": "The player was hurt, so he watched the second half from the ___.", "options": ["bench", "bout", "casino", "gambling"], "explanation": "Waiting players sit on the bench."},
    {"type": "mc", "prompt": "Babies usually learn to ___ on their hands and knees before they walk.", "options": ["crawl", "whip", "smash", "hail"], "explanation": "Babies who crawl use their hands and knees."}
  ],
  "C1|vocabulary|15|mc|hard": [
    {"type": "mc", "prompt": "The team was losing by twenty points, so the ___ of a victory looked very small.", "options": ["odds", "comeback", "rally", "peak"], "explanation": "Odds are chances."},
    {"type": "mc", "prompt": "The tennis players hit the ball back and forth in one long ___ of forty shots.", "options": ["rally", "rookie", "comeback", "peak"], "explanation": "A rally is a long series of hits.", "targetType": "noun"},
    {"type": "mc", "prompt": "Winning the championship after so many injuries was a real ___ for the club.", "options": ["triumph", "odds", "peak", "rookie"], "explanation": "A triumph is a great success."},
    {"type": "mc", "prompt": "The runner reached the ___ of her career at twenty-eight, when she won every race.", "options": ["peak", "rally", "triumph", "rookie"], "explanation": "The peak is the highest point."},
    {"type": "mc", "prompt": "He is only eighteen, but the ___ already starts every game.", "options": ["rookie", "columnist", "diplomat", "commentator"], "explanation": "A rookie is a player in the first season."},
    {"type": "mc", "prompt": "The angry player went into the locker room and began to ___ doors.", "options": ["slam", "stumble", "dip", "surpass"], "explanation": "To slam is to shut with force."},
    {"type": "mc", "prompt": "He gets paid as a doctor, but when he acts on stage, he is strictly ___.", "options": ["amateur", "tactical", "all-time", "prominent"], "explanation": "An amateur does something without being paid.", "targetType": "adjective"},
    {"type": "mc", "prompt": "Just ___ your toes in the water to see how cold it is.", "options": ["dip", "smash", "surpass", "slam"], "explanation": "To dip is to put in briefly."}
  ],
  "C1|vocabulary|15|mc|veryhard": [
    {"type": "mc", "prompt": "After such a hard ___ in the gym, my legs felt like stone.", "options": ["workout", "lineup", "ranking", "contender"], "explanation": "A workout is a session of exercise."},
    {"type": "mc", "prompt": "The opening ceremony was a ___ of light, music and thousands of dancers.", "options": ["spectacle", "momentum", "tactic", "contender"], "explanation": "Something big and exciting to watch is a spectacle."},
    {"type": "mc", "prompt": "Three wins have given the team real ___, and now they seem hard to stop.", "options": ["momentum", "spectacle", "lineup", "contender"], "explanation": "Momentum is growing force."},
    {"type": "mc", "prompt": "Keeping the ball near the corner flag is an old ___ for wasting time.", "options": ["tactic", "premise", "doctrine", "remedy"], "explanation": "A tactic is a method to reach an aim."},
    {"type": "mc", "prompt": "The coach announced the starting ___ one hour before the match.", "options": ["lineup", "spectacle", "tactic", "trophy"], "explanation": "The lineup lists who starts."},
    {"type": "mc", "prompt": "The club has thirty players on its ___, but only eleven can be on the field.", "options": ["roster", "workout", "spectacle", "bout"], "explanation": "The roster has the name of every member."},
    {"type": "mc", "prompt": "She is now number two in the world ___.", "options": ["ranking", "momentum", "workout", "tactic"], "explanation": "In a ranking, players are placed in order."},
    {"type": "mc", "prompt": "He is the club's ___ top scorer; nobody in its history has scored more.", "options": ["all-time", "consecutive", "amateur", "marginal"], "explanation": "All-time means in the whole history."}
  ],
  "C1|vocabulary|15|fill|easy": [
    {"type": "fill", "before": "Critics now ", "after": " the young player as the best in the country.", "answer": "hail", "bank": ["hail", "bounce", "bang"], "explanation": "To hail is to praise in public."},
    {"type": "fill", "before": "Watch the dancer ", "after": " faster and faster on one foot.", "answer": "spin", "bank": ["spin", "crawl", "toss"], "explanation": "To spin is to turn around.", "targetType": "verb"},
    {"type": "fill", "before": "The captain lifted the silver ", "after": " while the crowd cheered.", "answer": "trophy", "bank": ["trophy", "squad", "swing"], "explanation": "A trophy is a prize cup."},
    {"type": "fill", "before": "Fifteen thousand fans filled the ", "after": " for the concert and the game.", "answer": "arena", "bank": ["arena", "gear", "punch"], "explanation": "An arena is a large hall for events."},
    {"type": "fill", "before": "His injury came as one more ", "after": " to our hopes of winning.", "answer": "blow", "bank": ["blow", "squad", "gear"], "explanation": "A blow is something that hurts our chances."},
    {"type": "fill", "before": "The children ran to the door and began to ", "after": " on it with their hands.", "answer": "bang", "bank": ["bang", "spin", "leap"], "explanation": "To bang is to hit loudly.", "targetType": "verb"},
    {"type": "fill", "before": "With one hard ", "after": " to the face, he knocked his opponent down.", "answer": "punch", "bank": ["punch", "gear", "bout"], "explanation": "A punch is a blow with the hand.", "targetType": "noun"},
    {"type": "fill", "before": "The national ", "after": " will train in the mountains for two weeks.", "answer": "squad", "bank": ["squad", "blow", "punch"], "explanation": "A squad is a group of players."}
  ],
  "C1|vocabulary|15|fill|medium": [
    {"type": "fill", "before": "The young player had to ", "after": " high to stop the ball.", "answer": "leap", "bank": ["leap", "hail", "surpass"], "explanation": "To leap is to jump high.", "targetType": "verb"},
    {"type": "fill", "before": "The ball will not ", "after": " well on wet, soft ground.", "answer": "bounce", "bank": ["bounce", "smash", "hail"], "explanation": "A ball bounces when it comes up again."},
    {"type": "fill", "before": "Watch out for that root, or you might ", "after": " and fall.", "answer": "stumble", "bank": ["stumble", "whip", "slam"], "explanation": "To stumble is to trip."},
    {"type": "fill", "before": "She lost a lot of money through ", "after": " and had to sell her car.", "answer": "gambling", "bank": ["gambling", "bout", "casino"], "explanation": "Gambling risks money."},
    {"type": "fill", "before": "The judges stopped the ", "after": " when one fighter could not continue.", "answer": "bout", "bank": ["bout", "bench", "odds"], "explanation": "A bout is a fight."},
    {"type": "fill", "before": "Every morning the players ", "after": " past us so quickly that we cannot see their faces.", "answer": "whip", "bank": ["whip", "crawl", "bounce"], "explanation": "To whip past is to move very fast."},
    {"type": "fill", "before": "Thieves tried to ", "after": " the glass of the case where the cup was kept.", "answer": "smash", "bank": ["smash", "stumble", "bounce"], "explanation": "To smash glass is to break it."},
    {"type": "fill", "before": "The hotel has its own ", "after": ", open to guests over twenty-one.", "answer": "casino", "bank": ["casino", "bench", "gambling"], "explanation": "A casino offers games for money."}
  ],
  "C1|vocabulary|15|fill|hard": [
    {"type": "fill", "before": "My uncle acts with the local ", "after": " theater group, so nobody pays him.", "answer": "amateur", "bank": ["amateur", "tactical", "consecutive", "all-time"], "explanation": "Amateur means done for pleasure, not money.", "targetType": "adjective"},
    {"type": "fill", "before": "The road will ", "after": " down into the valley before it climbs again.", "answer": "dip", "bank": ["dip", "toss", "surpass", "slam"], "explanation": "To dip is to go down a little."},
    {"type": "fill", "before": "The defender's late ", "after": " knocked the striker to the ground.", "answer": "tackle", "bank": ["tackle", "rally", "odds", "comeback"], "explanation": "A tackle tries to win the ball."},
    {"type": "fill", "before": "At the age of forty, the swimmer made a surprising ", "after": " and won a medal.", "answer": "comeback", "bank": ["comeback", "peak", "rookie", "tackle"], "explanation": "A comeback is a return to success."},
    {"type": "fill", "before": "Changing the two players was the ", "after": " decision that won us the game.", "answer": "tactical", "bank": ["tactical", "consecutive", "all-time", "marginal"], "explanation": "Tactical means part of a plan."},
    {"type": "fill", "before": "The ", "after": " are against us, but we will still try.", "answer": "odds", "bank": ["odds", "rookie", "comeback", "rally"], "explanation": "Odds are the chances of success."},
    {"type": "fill", "before": "Both players were out of breath after that long ", "after": " at the net.", "answer": "rally", "bank": ["rally", "odds", "peak", "rookie"], "explanation": "A rally is a long exchange.", "targetType": "noun"},
    {"type": "fill", "before": "The final goal completed the team's ", "after": " over its old rival.", "answer": "triumph", "bank": ["triumph", "odds", "peak", "amateur"], "explanation": "A triumph is a victory."}
  ],
  "C1|vocabulary|15|fill|veryhard": [
    {"type": "fill", "before": "They have won five ", "after": " games, without a single loss in between.", "answer": "consecutive", "bank": ["consecutive", "all-time", "amateur", "marginal"], "explanation": "Consecutive means one after another."},
    {"type": "fill", "before": "After that victory, he is a serious ", "after": " for the world title.", "answer": "contender", "bank": ["contender", "spectacle", "tactic", "roster"], "explanation": "A contender has a chance to win."},
    {"type": "fill", "before": "This year's ticket sales will ", "after": " last year's record.", "answer": "surpass", "bank": ["surpass", "overlook", "coincide", "inquire"], "explanation": "To surpass is to go beyond."},
    {"type": "fill", "before": "I always stretch before and after a ", "after": ".", "answer": "workout", "bank": ["workout", "spectacle", "trophy", "roster"], "explanation": "A workout is exercise."},
    {"type": "fill", "before": "The fireworks over the harbor were an amazing ", "after": ".", "answer": "spectacle", "bank": ["spectacle", "tactic", "ranking", "workout"], "explanation": "A spectacle is something to watch."},
    {"type": "fill", "before": "The campaign started slowly but soon gathered ", "after": ".", "answer": "momentum", "bank": ["momentum", "spectacle", "lineup", "ranking"], "explanation": "To gather momentum is to grow stronger."},
    {"type": "fill", "before": "Our usual ", "after": " is to attack in the first ten minutes.", "answer": "tactic", "bank": ["tactic", "workout", "ranking", "contender"], "explanation": "A tactic is a planned method."},
    {"type": "fill", "before": "The fans were angry when the manager left their hero out of the ", "after": ".", "answer": "lineup", "bank": ["lineup", "tactic", "contender", "trophy"], "explanation": "The lineup is the list of those who start."}
  ],
  "C1|vocabulary|15|tf|easy": [
    {"type": "tf", "prompt": "A day of glory is one that brings great shame.", "answer": false, "target": "glory", "explanation": "Glory is fame and honor."},
    {"type": "tf", "prompt": "A swing moves backward and forward.", "answer": true, "target": "swing", "explanation": "It swings on ropes.", "targetType": "noun"},
    {"type": "tf", "prompt": "Diving gear is the equipment that you use under water.", "answer": true, "target": "gear", "explanation": "Gear means equipment."},
    {"type": "tf", "prompt": "When it is your turn to bat, you throw the ball to the other side.", "answer": false, "target": "bat", "explanation": "The batting side tries to hit the ball."},
    {"type": "tf", "prompt": "To hail a new film is to criticize it strongly.", "answer": false, "target": "hail", "explanation": "To hail is to praise."},
    {"type": "tf", "prompt": "A wheel can spin very fast.", "answer": true, "target": "spin", "explanation": "It turns around.", "targetType": "verb"},
    {"type": "tf", "prompt": "A trophy is a punishment for losing a game.", "answer": false, "target": "trophy", "explanation": "A trophy is a prize."},
    {"type": "tf", "prompt": "An arena is a place where crowds watch events.", "answer": true, "target": "arena", "explanation": "It has many seats."}
  ],
  "C1|vocabulary|15|tf|medium": [
    {"type": "tf", "prompt": "When you toss a ball, you throw it without much force.", "answer": true, "target": "toss", "explanation": "A toss is a light throw."},
    {"type": "tf", "prompt": "A bench can seat several people at once.", "answer": true, "target": "bench", "explanation": "It is a long seat."},
    {"type": "tf", "prompt": "To crawl is to run at full speed.", "answer": false, "target": "crawl", "explanation": "Crawling is slow movement close to the ground."},
    {"type": "tf", "prompt": "If you leap, you move very slowly on the ground.", "answer": false, "target": "leap", "explanation": "To leap is to jump.", "targetType": "verb"},
    {"type": "tf", "prompt": "A rubber ball will bounce when it hits a hard floor.", "answer": true, "target": "bounce", "explanation": "It comes back up."},
    {"type": "tf", "prompt": "To stumble is to walk without any problem at all.", "answer": false, "target": "stumble", "explanation": "To stumble is to almost fall."},
    {"type": "tf", "prompt": "Gambling is a safe way to be sure of earning money.", "answer": false, "target": "gambling", "explanation": "Money can easily be lost."},
    {"type": "tf", "prompt": "A bout is a contest between two people who fight.", "answer": true, "target": "bout", "explanation": "We speak of a boxing bout."}
  ],
  "C1|vocabulary|15|tf|hard": [
    {"type": "tf", "prompt": "A sport at its peak is at its most popular or successful moment.", "answer": true, "target": "peak", "explanation": "The peak is the top."},
    {"type": "tf", "prompt": "A rookie is a player who sits on the bench because of an injury.", "answer": false, "target": "rookie", "explanation": "A rookie is new."},
    {"type": "tf", "prompt": "To slam a door is to lock it with a key.", "answer": false, "target": "slam", "explanation": "Slamming is loud."},
    {"type": "tf", "prompt": "In soccer, a tackle is an attempt to win the ball from an opponent.", "answer": true, "target": "tackle", "explanation": "It is a defensive move."},
    {"type": "tf", "prompt": "A tactical move is one that breaks the rules of the game.", "answer": false, "target": "tactical", "explanation": "Tactical means planned."},
    {"type": "tf", "prompt": "A comeback means that someone returns and does well again.", "answer": true, "target": "comeback", "explanation": "It is a return to success."},
    {"type": "tf", "prompt": "If the odds are good, success is likely.", "answer": true, "target": "odds", "explanation": "Good odds mean a good chance."},
    {"type": "tf", "prompt": "An amateur athlete is a young player in a first professional season.", "answer": false, "target": "amateur", "explanation": "An amateur is not paid.", "targetType": "adjective"}
  ],
  "C1|vocabulary|15|tf|veryhard": [
    {"type": "tf", "prompt": "A roster is a list of the people who belong to a team.", "answer": true, "target": "roster", "explanation": "It names the members."},
    {"type": "tf", "prompt": "A ranking is the list of players who start a match.", "answer": false, "target": "ranking", "explanation": "A ranking is an ordered list."},
    {"type": "tf", "prompt": "An all-time record is the best result in the history of a sport.", "answer": true, "target": "all-time", "explanation": "It covers the whole history."},
    {"type": "tf", "prompt": "Three consecutive days are three Mondays in three different months.", "answer": false, "target": "consecutive", "explanation": "Consecutive days follow each other."},
    {"type": "tf", "prompt": "A contender is someone who may well win.", "answer": true, "target": "contender", "explanation": "A contender has a chance."},
    {"type": "tf", "prompt": "To surpass a rival is to finish with the same result as the rival.", "answer": false, "target": "surpass", "explanation": "To surpass is to do better."},
    {"type": "tf", "prompt": "A workout can make your muscles stronger.", "answer": true, "target": "workout", "explanation": "It is physical exercise."},
    {"type": "tf", "prompt": "A spectacle is a meeting where a team plans its next match.", "answer": false, "target": "spectacle", "explanation": "A spectacle attracts crowds."}
  ],
  "C1|vocabulary|15|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "blow", "right": "losing the star player just before the final"}, {"left": "bang", "right": "to knock loudly on a locked door", "type": "verb"}, {"left": "punch", "right": "what a boxer throws with a gloved hand", "type": "noun"}, {"left": "squad", "right": "the twenty players a coach can choose from"}], "explanation": "The news was a blow to the squad. One player began to bang on the wall, and another gave the door an angry punch."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "glory", "right": "what a gold medal brings"}, {"left": "swing", "right": "children love this in the park", "type": "noun"}, {"left": "gear", "right": "helmets, ropes and boots"}, {"left": "bat", "right": "to take your turn at hitting in baseball"}], "explanation": "With new gear, the young player learned to bat so well that she dreamed of glory. Her little sister preferred the swing in the park."}
  ],
  "C1|vocabulary|15|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "whip", "right": "to move very fast, as a tail does"}, {"left": "smash", "right": "to break a window with a stone"}, {"left": "casino", "right": "a place with card tables and machines that take coins"}, {"left": "toss", "right": "to throw a coin in the air"}], "explanation": "A sudden wind can whip the sand and even smash the windows of the casino. It can toss chairs across the street."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "bench", "right": "where the substitutes sit and watch"}, {"left": "crawl", "right": "how a baby moves before walking"}, {"left": "leap", "right": "to jump over a wide stream", "type": "verb"}, {"left": "bounce", "right": "what a rubber ball does on the floor"}], "explanation": "From the bench, the coach watched his players leap and bounce across the field, then crawl under a net."}
  ],
  "C1|vocabulary|15|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "dip", "right": "to put bread into sauce for a moment"}, {"left": "rally", "right": "the ball goes over the net again and again", "type": "noun"}, {"left": "triumph", "right": "a team wins the title when nobody expected it to"}, {"left": "peak", "right": "the best years of an athlete's career"}], "explanation": "We dip bread in sauce while we watch a long rally. The star's triumph came at the peak of her career."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "slam", "right": "to shut a door with a loud noise"}, {"left": "rookie", "right": "a young player who has only just turned professional"}, {"left": "tackle", "right": "sliding in to win the ball in a soccer match"}, {"left": "tactical", "right": "like a clever change of plan during a match"}], "explanation": "The rookie made a bad tackle, and the coach saw him slam the door. A tactical talk followed."}
  ],
  "C1|vocabulary|15|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "momentum", "right": "a winning team that gets stronger with each game"}, {"left": "tactic", "right": "wasting time when you are ahead, for example"}, {"left": "lineup", "right": "who starts on the field tonight"}, {"left": "roster", "right": "every player's name on the club's list"}], "explanation": "The coach chose a new lineup from the roster. With this tactic the team soon built up momentum."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "ranking", "right": "number one, number two, number three"}, {"left": "all-time", "right": "the best ever, in the whole history of the sport"}, {"left": "consecutive", "right": "three in a row"}, {"left": "contender", "right": "a boxer with a real chance at the title"}], "explanation": "After ten consecutive wins she became a contender for first place in the ranking. Some call her the all-time best."}
  ]
});
