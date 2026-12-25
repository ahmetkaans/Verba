/* Questions: B2 Vocabulary, theme 12 Sport, Leisure and Hobbies (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B2|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B2|vocabulary|12|mc|easy": [
    {"type": "mc", "prompt": "At the birthday party, the children filled a red ___ with air and hit it into the air again and again.", "options": ["balloon", "championship", "tune", "player"], "explanation": "A thin rubber bag that you fill with air or gas is a balloon."},
    {"type": "mc", "prompt": "To hit the ball far, the player took the wooden ___ in both hands.", "options": ["bat", "defense", "league", "stadium"], "explanation": "A wooden stick for hitting a ball is a bat."},
    {"type": "mc", "prompt": "At midnight on New Year's Eve, the town set off every ___ into the sky, and the night turned red and gold.", "options": ["firework", "championship", "parade", "champion"], "explanation": "Something that makes bright light and loud noise in the sky is a firework."},
    {"type": "mc", "prompt": "She won the race and received a gold ___ that she wore around her neck.", "options": ["medal", "pitch", "tune", "match"], "explanation": "A round piece of metal that a winner wears is a medal."},
    {"type": "mc", "prompt": "When it rains, we sit at the table and try to finish a big ___ with a thousand small pieces.", "options": ["puzzle", "balloon", "medal", "song"], "explanation": "A game with many small pieces that you put together is a puzzle."},
    {"type": "mc", "prompt": "Thousands of people stood along the street to watch the ___ with music, dancers and big cars.", "options": ["parade", "balloon", "marathon", "game"], "explanation": "A line of people and cars that goes through the street to celebrate is a parade."},
    {"type": "mc", "prompt": "She has danced since she was five, and her dream is to join a famous ___ company.", "options": ["ballet", "championship", "firework", "cup"], "explanation": "A kind of dance with music that tells a story is ballet."},
    {"type": "mc", "prompt": "More than eighty people play in the ___, and a man in front waves a small stick to lead the music.", "options": ["orchestra", "defender", "puzzle", "team"], "explanation": "A big group of musicians who play together is an orchestra."}
  ],
  "B2|vocabulary|12|mc|medium": [
    {"type": "mc", "prompt": "During the game, the ___ stopped play and gave the player a yellow card for pushing another player.", "options": ["referee", "spectator", "tournament", "music"], "explanation": "The person who makes sure that players follow the rules is the referee."},
    {"type": "mc", "prompt": "After heavy rain, the ___ was so wet that the soccer game had to be stopped.", "options": ["pitch", "firework", "marathon", "champion"], "explanation": "The field where soccer is played is the pitch."},
    {"type": "mc", "prompt": "To finish the ___, you have to run for about forty kilometers, which can take over three hours.", "options": ["marathon", "league", "pitch", "ticket"], "explanation": "A very long running race is a marathon."},
    {"type": "mc", "prompt": "Our team has won the ___ this year, so it will play against the best teams from other countries.", "options": ["league", "defender", "tune", "orchestra"], "explanation": "A group of teams that play against each other for a year is a league."},
    {"type": "mc", "prompt": "On Sunday, the two best teams will play in the ___ final to decide who is the best in the country.", "options": ["championship", "marathon", "puzzle", "stadium"], "explanation": "A competition that decides the best team of the year is a championship."},
    {"type": "mc", "prompt": "More than sixty players came to the tennis ___, and the winner was decided after five days of games.", "options": ["tournament", "bat", "referee", "coach"], "explanation": "A competition of many games with one winner at the end is a tournament."},
    {"type": "mc", "prompt": "Every ___ in the stadium stood up when the home team scored the first goal.", "options": ["spectator", "defender", "tournament", "match"], "explanation": "A person who watches a game is a spectator."},
    {"type": "mc", "prompt": "Just in front of the goal, the ___ stopped the other team's player and kicked the ball away.", "options": ["defender", "opponent", "orchestra", "ticket"], "explanation": "A player who stops the other team from scoring is a defender."}
  ],
  "B2|vocabulary|12|mc|hard": [
    {"type": "mc", "prompt": "In the first game of the tennis final, her ___ hit the ball so hard that she could not reach it.", "options": ["opponent", "hunt", "spectator", "fan"], "explanation": "The person who plays against you is your opponent."},
    {"type": "mc", "prompt": "The biggest ___ of this shop is the one across the street, which sells the same bread for less.", "options": ["rival", "ballet", "beat", "referee"], "explanation": "A person or business that competes with you for the same customers is a rival.", "targetType": "noun"},
    {"type": "mc", "prompt": "Having won a long and hard game, the team celebrated its ___ with songs and dancing in the street.", "options": ["victory", "bat", "contest", "medal"], "explanation": "A win in a game is a victory."},
    {"type": "mc", "prompt": "My brother spends hours every night on ___ with his friends, and he is very good at his favorite game.", "options": ["gaming", "defense", "pursuit", "coach"], "explanation": "The activity of playing video games is gaming."},
    {"type": "mc", "prompt": "In some countries, ___ is allowed only in the fall, and everyone who takes part needs a special license.", "options": ["hunting", "beat", "rival", "champion"], "explanation": "Looking for wild animals to catch them is hunting."},
    {"type": "mc", "prompt": "She entered a cooking ___ and won first prize, and the judges said that her cake was the best.", "options": ["contest", "opponent", "victory", "ticket"], "explanation": "A competition in which people try to win a prize is a contest.", "targetType": "noun"},
    {"type": "mc", "prompt": "The team's ___ was so strong that the other players scored only one goal in ninety minutes.", "options": ["defense", "hunt", "medal", "music"], "explanation": "The part of a team that stops goals is its defense."},
    {"type": "mc", "prompt": "Because he trains every day, he has a very ___ body: strong, fast and quick.", "options": ["athletic", "challenging", "dangerous", "sophisticated"], "explanation": "Someone who is strong, fit and good at sports is athletic."}
  ],
  "B2|vocabulary|12|mc|veryhard": [
    {"type": "mc", "prompt": "Police cars drove through the narrow streets of the town in ___ of the thief.", "options": ["pursuit", "beat", "rival", "player"], "explanation": "The act of following someone to catch him is a pursuit."},
    {"type": "mc", "prompt": "At first, the runner went at a slow ___ to save energy, but at the end she went faster.", "options": ["pace", "pursuit", "victory", "game"], "explanation": "The speed of a runner is the pace.", "targetType": "noun"},
    {"type": "mc", "prompt": "For three days, hundreds of people looked in the woods and fields in a big ___ for the missing child.", "options": ["hunt", "beat", "pace", "song"], "explanation": "A long search for a missing person is a hunt."},
    {"type": "mc", "prompt": "Our band kept a steady ___, and the whole room began to move to the music.", "options": ["beat", "orchestra", "pursuit", "match"], "explanation": "The regular sound in music is the beat."},
    {"type": "mc", "prompt": "One big company wants to ___ the old rules of the market, and it is ready to go to court.", "options": ["challenge", "seek", "track", "run"], "explanation": "To question whether a rule is right is to challenge it."},
    {"type": "mc", "prompt": "This test was very ___, and only five students in the class got a good grade.", "options": ["challenging", "athletic", "fast", "senior"], "explanation": "Difficult in a way that tests you is challenging."},
    {"type": "mc", "prompt": "Nobody had expected the small team to ___ the champions, but it won by two goals.", "options": ["defeat", "drag", "strike", "jump"], "explanation": "To win against someone is to defeat him.", "targetType": "verb"},
    {"type": "mc", "prompt": "Many young people move to big cities to ___ work, because there are more jobs there.", "options": ["seek", "challenge", "dive", "follow"], "explanation": "To try to find something such as work is to seek it."}
  ],
  "B2|vocabulary|12|fill|easy": [
    {"type": "fill", "before": "My little sister sings a happy ", "after": "  all day, and I cannot get it out of my head.", "answer": "tune", "bank": ["tune", "gaming", "medal"], "explanation": "A group of musical notes that you can sing is a tune."},
    {"type": "fill", "before": "Dogs love to ", "after": "  a ball across the grass and then bring it back.", "answer": "chase", "bank": ["chase", "lean", "tackle"], "explanation": "To run after something is to chase it.", "targetType": "verb"},
    {"type": "fill", "before": "The child let go of the ", "after": "  , and it floated up into the blue sky.", "answer": "balloon", "bank": ["balloon", "defender", "league"], "explanation": "A balloon floats in the air when you let it go."},
    {"type": "fill", "before": "He hit the ball so hard that his ", "after": "  almost broke in two.", "answer": "bat", "bank": ["bat", "ballet", "pitch"], "explanation": "A bat is the wooden stick for hitting a ball."},
    {"type": "fill", "before": "The loud ", "after": "  made the dog hide under the bed, and it did not come out until morning.", "answer": "firework", "bank": ["firework", "balloon", "parade"], "explanation": "A firework makes a loud noise in the night sky."},
    {"type": "fill", "before": "He was so proud of his silver ", "after": "  that he never took it off, not even at night.", "answer": "medal", "bank": ["medal", "bat", "referee"], "explanation": "A round piece of metal that you wear for winning is a medal."},
    {"type": "fill", "before": "Every Sunday, grandfather sits at the kitchen table and slowly puts the pieces of the ", "after": "  together.", "answer": "puzzle", "bank": ["puzzle", "defense", "tournament"], "explanation": "A game with small pieces that fit together is a puzzle."},
    {"type": "fill", "before": "Every year, the town holds a big ", "after": "  in the main street, with music and colorful cars.", "answer": "parade", "bank": ["parade", "firework", "spectator"], "explanation": "A happy line of people and cars in the street is a parade."}
  ],
  "B2|vocabulary|12|fill|medium": [
    {"type": "fill", "before": "At the pool, people stood on the edge and began to ", "after": "  into the cold water, one by one.", "answer": "dive", "bank": ["dive", "chase", "strike"], "explanation": "To jump into water head first is to dive.", "targetType": "verb"},
    {"type": "fill", "before": "On the ice, the children like to ", "after": "  for a long way on their shoes.", "answer": "slide", "bank": ["slide", "challenge", "drag"], "explanation": "To move across ice without taking steps is to slide.", "targetType": "verb"},
    {"type": "fill", "before": "The ", "after": "  looked at the video and said that the ball did not cross the line.", "answer": "referee", "bank": ["referee", "championship", "rival"], "explanation": "The person who makes the decisions in a game is the referee."},
    {"type": "fill", "before": "Before every home game, the grass on the ", "after": "  is cut short.", "answer": "pitch", "bank": ["pitch", "contest", "marathon"], "explanation": "The field of a soccer game is the pitch."},
    {"type": "fill", "before": "She trained for six months to run her first ", "after": "  in the city.", "answer": "marathon", "bank": ["marathon", "pitch", "victory"], "explanation": "A very long running race is a marathon."},
    {"type": "fill", "before": "Next season, the best soccer team in the ", "after": "  will play against the best teams of other countries.", "answer": "league", "bank": ["league", "orchestra", "tune"], "explanation": "A group of teams that play each other is a league."},
    {"type": "fill", "before": "For years, the runner trained every day to win the world ", "after": "  and get the gold medal.", "answer": "championship", "bank": ["championship", "pursuit", "puzzle"], "explanation": "A competition for the best in the world is a championship."},
    {"type": "fill", "before": "To play in the ", "after": "  , each team must win four games in four days.", "answer": "tournament", "bank": ["tournament", "hunt", "opponent"], "explanation": "A competition where teams must win games to go on is a tournament."}
  ],
  "B2|vocabulary|12|fill|hard": [
    {"type": "fill", "before": "Please do not ", "after": "  on the door, because it is not very strong and may break.", "answer": "lean", "bank": ["lean", "defeat", "drag", "practice"], "explanation": "To rest your weight against something is to lean on it."},
    {"type": "fill", "before": "The wheel of his bag had broken, so the little boy had to ", "after": " it along the road.", "answer": "drag", "bank": ["drag", "lean", "tackle", "lose"], "explanation": "To pull something heavy along the ground is to drag it."},
    {"type": "fill", "before": "In soccer, a player may ", "after": "  an opponent only to take the ball and not to hurt him.", "answer": "tackle", "bank": ["tackle", "seek", "track", "follow"], "explanation": "To try to take the ball from a player is to tackle him."},
    {"type": "fill", "before": "When the boxer saw the weak ", "after": "  in the ring, he knew that the fight would be easy.", "answer": "opponent", "bank": ["opponent", "contest", "hunting", "coach"], "explanation": "The person who fights against you is your opponent."},
    {"type": "fill", "before": "Because it opened across the street, the new restaurant became a strong ", "after": "  of the old one.", "answer": "rival", "bank": ["rival", "pace", "referee", "player"], "explanation": "A person or business that competes with you is a rival.", "targetType": "noun"},
    {"type": "fill", "before": "The country has just celebrated its first ", "after": " in the World Cup with a party that lasted all night.", "answer": "victory", "bank": ["victory", "hunting", "opponent", "team"], "explanation": "A win in a big game is a victory."},
    {"type": "fill", "before": "Our school will build a new room for ", "after": "  , with twenty computers and big screens.", "answer": "gaming", "bank": ["gaming", "contest", "pace", "goal"], "explanation": "Playing video games is gaming."},
    {"type": "fill", "before": "In winter, ", "after": "  in the forest is dangerous, because people cannot see well in the snow.", "answer": "hunting", "bank": ["hunting", "pace", "rival", "goal"], "explanation": "Looking for wild animals is hunting."}
  ],
  "B2|vocabulary|12|fill|veryhard": [
    {"type": "fill", "before": "From the edge of the area, the player will ", "after": "  the ball hard, and it will go into the goal.", "answer": "strike", "bank": ["strike", "defeat", "lean", "train"], "explanation": "To hit a ball hard is to strike it.", "targetType": "verb"},
    {"type": "fill", "before": "By following the smell of the child's clothes, the dogs could ", "after": "  the lost child through the forest.", "answer": "track", "bank": ["track", "strike", "tackle", "ride"], "explanation": "To follow marks or a smell until you find someone is to track him."},
    {"type": "fill", "before": "She has given up her job in the city in ", "after": " of her dream: to become a famous painter.", "answer": "pursuit", "bank": ["pursuit", "gaming", "victory", "cup"], "explanation": "In pursuit of something means trying to get it."},
    {"type": "fill", "before": "My old uncle, who walks at a very slow ", "after": ", always makes us arrive late at the market.", "answer": "pace", "bank": ["pace", "gaming", "hunting", "cup"], "explanation": "The speed at which someone walks is the pace.", "targetType": "noun"},
    {"type": "fill", "before": "A man has escaped from prison, and the police have now begun a big ", "after": " for him.", "answer": "hunt", "bank": ["hunt", "defense", "gaming", "fan"], "explanation": "A long search for a person is a hunt."},
    {"type": "fill", "before": "This music has a strong ", "after": "  that makes everyone want to dance.", "answer": "beat", "bank": ["beat", "ballet", "parade", "prize"], "explanation": "The regular sound of music is the beat."},
    {"type": "fill", "before": "You must ", "after": "  yourself to learn something new every week if you want to improve.", "answer": "challenge", "bank": ["challenge", "seek", "track", "win"], "explanation": "To test yourself is to challenge yourself."},
    {"type": "fill", "before": "Learning a new language is very ", "after": "  , but it also gives you great joy.", "answer": "challenging", "bank": ["challenging", "athletic", "strong", "capable"], "explanation": "Difficult in a way that tests you is challenging."}
  ],
  "B2|vocabulary|12|tf|easy": [
    {"type": "tf", "prompt": "Ballet is a kind of dance that tells a story with music and without words.", "answer": true, "target": "ballet", "explanation": "Ballet tells a story with dance and music."},
    {"type": "tf", "prompt": "Only one person plays in an orchestra.", "answer": false, "target": "orchestra", "explanation": "An orchestra is a large group of musicians."},
    {"type": "tf", "prompt": "People can sing or play a group of musical notes, and this is called a tune.", "answer": true, "target": "tune", "explanation": "A tune is the notes of a song."},
    {"type": "tf", "prompt": "When you chase someone, you run away from him as fast as you can.", "answer": false, "target": "chase", "explanation": "To chase is to run after someone, not away from him.", "targetType": "verb"},
    {"type": "tf", "prompt": "You can fill a balloon with air so that it floats or can be hit into the air.", "answer": true, "target": "balloon", "explanation": "A balloon is a bag of air or gas."},
    {"type": "tf", "prompt": "In baseball, players use a bat to catch the ball with their hands.", "answer": false, "target": "bat", "explanation": "A bat is used to hit the ball, and players catch with a glove."},
    {"type": "tf", "prompt": "Bright light and loud sounds in the sky come from a firework.", "answer": true, "target": "firework", "explanation": "A firework lights up the sky and is loud."},
    {"type": "tf", "prompt": "You give a medal as a gift to the person who loses the game.", "answer": false, "target": "medal", "explanation": "A medal is given to the winner."}
  ],
  "B2|vocabulary|12|tf|medium": [
    {"type": "tf", "prompt": "Someone who watches a game or an event without taking part is a spectator.", "answer": true, "target": "spectator", "explanation": "A spectator watches and does not play."},
    {"type": "tf", "prompt": "Scoring goals for the team is the main job of a defender.", "answer": false, "target": "defender", "explanation": "A defender stops the other team from scoring."},
    {"type": "tf", "prompt": "To dive means to jump into water with your head going first.", "answer": true, "target": "dive", "explanation": "To dive is to jump into water head first.", "targetType": "verb"},
    {"type": "tf", "prompt": "You slide when you stand in one place and do not move.", "answer": false, "target": "slide", "explanation": "To slide is to move over a surface without taking steps.", "targetType": "verb"},
    {"type": "tf", "prompt": "Every referee watches a game and makes sure that the players follow the rules.", "answer": true, "target": "referee", "explanation": "A referee makes the decisions in a game."},
    {"type": "tf", "prompt": "Players hit the ball with a pitch, which is a long wooden stick.", "answer": false, "target": "pitch", "explanation": "A pitch is a field, and the stick is a bat."},
    {"type": "tf", "prompt": "Every marathon is a very long race of about forty kilometers.", "answer": true, "target": "marathon", "explanation": "A marathon is a long running race."},
    {"type": "tf", "prompt": "Each league is a team with only one player.", "answer": false, "target": "league", "explanation": "A league is a group of teams."}
  ],
  "B2|vocabulary|12|tf|hard": [
    {"type": "tf", "prompt": "In a contest, people try to win a prize.", "answer": true, "target": "contest", "explanation": "A contest has a prize for the winner.", "targetType": "noun"},
    {"type": "tf", "prompt": "In sports, defense means trying to score as many goals as possible.", "answer": false, "target": "defense", "explanation": "Defense means stopping the other team from scoring."},
    {"type": "tf", "prompt": "People who are athletic are usually strong, fit and good at sports.", "answer": true, "target": "athletic", "explanation": "Athletic means good at sports."},
    {"type": "tf", "prompt": "When you lean on a wall, you stand far from it and do not touch it.", "answer": false, "target": "lean", "explanation": "To lean on a wall is to rest your weight against it."},
    {"type": "tf", "prompt": "To drag something is to pull it along the ground with effort.", "answer": true, "target": "drag", "explanation": "To drag is to pull something heavy."},
    {"type": "tf", "prompt": "To tackle an opponent means to stop him and try to take the ball.", "answer": true, "target": "tackle", "explanation": "To tackle is to try to take the ball."},
    {"type": "tf", "prompt": "Your opponent is the person who plays on your side and helps you to win.", "answer": false, "target": "opponent", "explanation": "An opponent plays against you."},
    {"type": "tf", "prompt": "Your rival is a person who never competes with you.", "answer": false, "target": "rival", "explanation": "A rival competes with you.", "targetType": "noun"}
  ],
  "B2|vocabulary|12|tf|veryhard": [
    {"type": "tf", "prompt": "When you defeat someone in a game, you win against that person.", "answer": true, "target": "defeat", "explanation": "To defeat is to win against someone.", "targetType": "verb"},
    {"type": "tf", "prompt": "If you seek help, you refuse to take any help.", "answer": false, "target": "seek", "explanation": "To seek is to look for something."},
    {"type": "tf", "prompt": "You strike a ball when you hit it.", "answer": true, "target": "strike", "explanation": "To strike is to hit.", "targetType": "verb"},
    {"type": "tf", "prompt": "If you track a person, you follow marks or signs until you find him.", "answer": true, "target": "track", "explanation": "To track is to follow signs until you find someone."},
    {"type": "tf", "prompt": "Following someone or something to catch it is a pursuit.", "answer": true, "target": "pursuit", "explanation": "A pursuit is a chase."},
    {"type": "tf", "prompt": "Your pace is the color of your running shoes.", "answer": false, "target": "pace", "explanation": "Pace means speed.", "targetType": "noun"},
    {"type": "tf", "prompt": "Every hunt is a short rest that you take after a long game.", "answer": false, "target": "hunt", "explanation": "A hunt is a long search."},
    {"type": "tf", "prompt": "The words of a song are what we call its beat.", "answer": false, "target": "beat", "explanation": "The beat is the regular sound, and the words are the lyrics."}
  ],
  "B2|vocabulary|12|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "parade", "right": "a happy show in the street, with music and dancers"}, {"left": "orchestra", "right": "about eighty musicians who play together under one leader"}, {"left": "tune", "right": "a few notes that you can sing again and again, such as the start of a song"}, {"left": "balloon", "right": "something that floats on a string at a party"}], "explanation": "At the parade, the orchestra played a happy tune, and a red balloon floated above the street."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "ballet", "right": "dancing on the tips of the toes, usually with soft music, in a theater"}, {"left": "chase", "right": "to run behind a thief or a ball, trying to reach it", "type": "verb"}, {"left": "puzzle", "right": "a game with hundreds of small pieces that you put together on a table"}, {"left": "bat", "right": "a long wooden tool that a baseball player uses to hit the ball"}], "explanation": "My brother likes to hit the ball with his bat and chase it, but my sister prefers ballet and a good puzzle."}
  ],
  "B2|vocabulary|12|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "championship", "right": "a series of games that ends with the best team of the year getting the cup"}, {"left": "spectator", "right": "someone who sits in the stands and watches but does not play"}, {"left": "defender", "right": "a soccer player who stays near his own goal and stops the other team"}, {"left": "dive", "right": "to jump head first into a pool or the sea", "type": "verb"}], "explanation": "After the championship, a spectator saw the happy defender dive into a swimming pool."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "tournament", "right": "an event with many games over several days, where the loser leaves and the winner goes on"}, {"left": "referee", "right": "the person who decides if a player broke a rule"}, {"left": "pitch", "right": "the grass field with lines and goals where a soccer game takes place"}, {"left": "slide", "right": "to go across ice or a wet floor without taking steps", "type": "verb"}], "explanation": "At the tournament, the referee watched a player slide across the wet pitch."}
  ],
  "B2|vocabulary|12|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "victory", "right": "the happy moment when your team wins against the other side"}, {"left": "contest", "right": "a competition, for example for the best song or the best cake", "type": "noun"}, {"left": "defense", "right": "the part of a team that protects its own goal"}, {"left": "athletic", "right": "good at running, jumping and other sports, with a strong body"}], "explanation": "Our athletic neighbor plays in defense, and his team had a big victory on Saturday. His wife was just as happy, because she won a cake contest."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "gaming", "right": "playing computer or video games for fun"}, {"left": "hunting", "right": "going into the forest to find and catch wild animals"}, {"left": "lean", "right": "to stand with your weight resting on a wall or a table"}, {"left": "drag", "right": "to pull a heavy bag or box across the floor without lifting it"}], "explanation": "After hunting, my uncle has to drag a heavy bag home, but I just lean back and enjoy my gaming."}
  ],
  "B2|vocabulary|12|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "challenge", "right": "to ask a person to play against you in a game"}, {"left": "defeat", "right": "to win against a team or a person", "type": "verb"}, {"left": "strike", "right": "to hit a ball or a drum hard", "type": "verb"}, {"left": "pursuit", "right": "the act of running after someone to catch him, as the police do"}], "explanation": "I wanted to challenge my cousin at tennis, but she can strike the ball so hard that nobody can defeat her. On TV, I saw a police car in pursuit of a thief."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "challenging", "right": "hard to do, but interesting, such as a difficult hill walk"}, {"left": "seek", "right": "to try to find something, such as a job"}, {"left": "track", "right": "to find a person or an animal by looking for its marks on the ground"}, {"left": "pace", "right": "how fast a person goes when walking or running", "type": "noun"}], "explanation": "This summer we will seek a challenging path in the forest where we can track wild animals at an easy pace."}
  ]
});
