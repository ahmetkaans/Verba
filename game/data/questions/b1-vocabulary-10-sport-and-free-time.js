/* Questions: B1 Vocabulary, theme 10 Sport and Free Time (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|10|mc|easy": [
    {"type": "mc", "prompt": "Our team's ___ wears a special band on his arm and speaks for the team.", "options": ["captain", "net", "stadium", "ambition"], "explanation": "The captain is the leader of the team."},
    {"type": "mc", "prompt": "After three losses, the team finally got its first ___ of the season.", "options": ["win", "pot", "announcement", "journey"], "explanation": "A win is a match that your team gets more points in."},
    {"type": "mc", "prompt": "Don't ___ the ball inside the house, or you will break something.", "options": ["kick", "deliver", "donate", "transport"], "explanation": "To kick is to hit with your foot.", "targetType": "verb"},
    {"type": "mc", "prompt": "Each country's ___ flew high above the athletes at the opening.", "options": ["flag", "captain", "coin", "alarm"], "explanation": "A flag shows a country or a team."},
    {"type": "mc", "prompt": "He hit the ball too low, and it went into the ___.", "options": ["net", "captain", "shelf", "profit"], "explanation": "The net stands in the middle of the court."},
    {"type": "mc", "prompt": "We put up our ___ near the lake and slept there for two nights.", "options": ["tent", "stadium", "captain", "curtain"], "explanation": "You sleep in a tent when you camp."},
    {"type": "mc", "prompt": "Fifty thousand people filled the ___ to watch the final.", "options": ["stadium", "pipe", "tax", "rent"], "explanation": "A stadium is a huge place for sports."},
    {"type": "mc", "prompt": "I usually go for a ___ in the pool before breakfast.", "options": ["swim", "cupboard", "ceiling", "label"], "explanation": "A swim is exercise in water."}
  ],
  "B1|vocabulary|10|mc|medium": [
    {"type": "mc", "prompt": "The two players are waiting on the tennis ___ for the game to start.", "options": ["court", "champion", "alarm", "coin"], "explanation": "Tennis is played on a court."},
    {"type": "mc", "prompt": "Having won five races, she was named the ___ of the world.", "options": ["champion", "trainer", "agreement", "custom"], "explanation": "A champion has won a competition."},
    {"type": "mc", "prompt": "My ___ makes me do twenty more exercises every week.", "options": ["trainer", "supporter", "competitor", "racing"], "explanation": "A trainer teaches and pushes you."},
    {"type": "mc", "prompt": "He has been a true ___ of that club since he was a child.", "options": ["supporter", "competitor", "court", "occasion"], "explanation": "A supporter likes a team."},
    {"type": "mc", "prompt": "Each ___ had a number on his shirt before the race began.", "options": ["competitor", "supporter", "racing", "ceremony"], "explanation": "A competitor takes part in the race."},
    {"type": "mc", "prompt": "Car ___ is very popular in some countries.", "options": ["racing", "trainer", "competitor", "court"], "explanation": "Racing is the sport of trying to be fastest."},
    {"type": "mc", "prompt": "In winter, we play on the ___ court because of the snow.", "options": ["indoor", "competitive", "relaxing", "rough"], "explanation": "An indoor court is inside a building."},
    {"type": "mc", "prompt": "In summer, the school holds ___ activities in the park.", "options": ["outdoor", "indoor", "digital", "silent"], "explanation": "Outdoor activities happen outside."}
  ],
  "B1|vocabulary|10|mc|hard": [
    {"type": "mc", "prompt": "It's your ___ now; pick a card.", "options": ["go", "win", "kick", "swim"], "explanation": "Your go is your turn in a game."},
    {"type": "mc", "prompt": "In this board game, a clever ___ can win the whole game.", "options": ["move", "swim", "climb", "kick"], "explanation": "A move is what a player does in a game."},
    {"type": "mc", "prompt": "His long ___ to a player near the goal helped us score.", "options": ["pass", "go", "challenge", "climb"], "explanation": "A pass sends the ball to another player."},
    {"type": "mc", "prompt": "The runner from Kenya took the ___ early and has kept it ever since.", "options": ["lead", "pass", "go", "challenge"], "explanation": "To be in the lead is to be first."},
    {"type": "mc", "prompt": "Don't ___ from so far away; you will never score.", "options": ["shoot", "judge", "qualify", "participate"], "explanation": "To shoot is to send the ball at the goal."},
    {"type": "mc", "prompt": "The ___ gave the dancers a score out of ten.", "options": ["judge", "champion", "trainer", "competitor"], "explanation": "A judge decides who is best.", "targetType": "noun"},
    {"type": "mc", "prompt": "Climbing that mountain was a real ___ for him.", "options": ["challenge", "move", "lead", "pass"], "explanation": "A challenge is something hard that tests you."},
    {"type": "mc", "prompt": "The school will ___ a prize to the best young runner.", "options": ["award", "qualify", "participate", "beat"], "explanation": "To award is to give a prize."}
  ],
  "B1|vocabulary|10|mc|veryhard": [
    {"type": "mc", "prompt": "It was a great ___ to watch our son play his first match.", "options": ["pleasure", "leisure", "fitness", "ambition"], "explanation": "A pleasure is a happy feeling."},
    {"type": "mc", "prompt": "Soccer is his ___; he talks about it every day.", "options": ["passion", "leisure", "collection", "technique"], "explanation": "A passion is a very strong love."},
    {"type": "mc", "prompt": "We spend most of our ___ time walking or reading.", "options": ["leisure", "passion", "technique", "effort"], "explanation": "Leisure time is free time."},
    {"type": "mc", "prompt": "After a busy week, a quiet walk is very ___.", "options": ["relaxing", "competitive", "outdoor", "indoor"], "explanation": "A relaxing thing helps you rest."},
    {"type": "mc", "prompt": "She is so ___ that she hates losing even a board game.", "options": ["competitive", "relaxing", "indoor", "popular"], "explanation": "A competitive person wants to win."},
    {"type": "mc", "prompt": "He has a large ___ of old soccer shirts, some of which are very rare.", "options": ["collection", "photography", "effort", "achievement"], "explanation": "A collection is a group of things that you keep."},
    {"type": "mc", "prompt": "She took a course in ___ because she wants better pictures.", "options": ["photography", "passion", "effort", "achievement"], "explanation": "Photography is the art of taking photos."},
    {"type": "mc", "prompt": "Good ___ is more important than strength in this sport.", "options": ["technique", "pleasure", "photography", "effort"], "explanation": "Technique is the way you do something."}
  ],
  "B1|vocabulary|10|fill|easy": [
    {"type": "fill", "before": "I hurt my knee, so I cannot ", "after": " the ball today.", "answer": "kick", "bank": ["kick", "admire", "explore"], "explanation": "To kick is to hit with the foot.", "targetType": "verb"},
    {"type": "fill", "before": "It was a long ", "after": " to the top of the hill.", "answer": "climb", "bank": ["climb", "coal", "rope"], "explanation": "A climb is going up."},
    {"type": "fill", "before": "The men tied a ", "after": " around their bodies.", "answer": "rope", "bank": ["rope", "tent", "container"], "explanation": "A rope keeps people safe when they climb."},
    {"type": "fill", "before": "Who will be the ", "after": " of the basketball team this year?", "answer": "captain", "bank": ["captain", "tent", "stadium"], "explanation": "A captain leads a team."},
    {"type": "fill", "before": "Our first ", "after": " of the year was against a very strong team.", "answer": "win", "bank": ["win", "net", "curtain"], "explanation": "A win is a good result."},
    {"type": "fill", "before": "We slept in a small ", "after": " in the forest.", "answer": "tent", "bank": ["tent", "battery", "rope"], "explanation": "You sleep in a tent when you camp."},
    {"type": "fill", "before": "Red and white are the colors of our team's ", "after": ".", "answer": "flag", "bank": ["flag", "tent", "attitude"], "explanation": "A flag has team colors."},
    {"type": "fill", "before": "The man who was fishing pulled his ", "after": " out of the water.", "answer": "net", "bank": ["net", "flag", "pan"], "explanation": "A net catches fish."}
  ],
  "B1|vocabulary|10|fill|medium": [
    {"type": "fill", "before": "Our team ", "after": " theirs by two goals.", "answer": "beat", "bank": ["beat", "award", "fry"], "explanation": "To beat is to win against.", "target": "beat"},
    {"type": "fill", "before": "The wind filled the ", "after": ", and the boat moved faster.", "answer": "sail", "bank": ["sail", "racing", "net"], "explanation": "A sail catches the wind."},
    {"type": "fill", "before": "The players are warming up on the basketball ", "after": ".", "answer": "court", "bank": ["court", "trainer", "bell"], "explanation": "A court is for basketball and tennis."},
    {"type": "fill", "before": "He has been the ", "after": " in the swimming competition for three years in a row.", "answer": "champion", "bank": ["champion", "supporter", "ceremony"], "explanation": "A champion wins again and again."},
    {"type": "fill", "before": "My ", "after": " says I should rest on Sundays.", "answer": "trainer", "bank": ["trainer", "racing", "bell"], "explanation": "A trainer gives advice on exercise."},
    {"type": "fill", "before": "Every ", "after": " of our team wore a blue shirt.", "answer": "supporter", "bank": ["supporter", "custom", "occasion"], "explanation": "A supporter wants the team to win."},
    {"type": "fill", "before": "Only one ", "after": " can win the race.", "answer": "competitor", "bank": ["competitor", "court", "agreement"], "explanation": "A competitor is a person in a race."},
    {"type": "fill", "before": "He loves horse ", "after": ".", "answer": "racing", "bank": ["racing", "champion", "flag"], "explanation": "Horse racing is a sport."}
  ],
  "B1|vocabulary|10|fill|hard": [
    {"type": "fill", "before": "If you want to ", "after": " for the final, you must score high.", "answer": "qualify", "bank": ["qualify", "award", "judge", "beat"], "explanation": "To qualify is to get into the next part."},
    {"type": "fill", "before": "Everyone can ", "after": " in the school sports day.", "answer": "participate", "bank": ["participate", "award", "judge", "beat"], "explanation": "To participate is to take part."},
    {"type": "fill", "before": "It is my ", "after": ", so please give me the cards.", "answer": "go", "bank": ["go", "kick", "swim", "climb"], "explanation": "A go is a turn."},
    {"type": "fill", "before": "That was a clever ", "after": "; now I cannot save my king.", "answer": "move", "bank": ["move", "pass", "win", "kick"], "explanation": "A move is an action in a game."},
    {"type": "fill", "before": "He gave a perfect ", "after": " to another player on his team, who scored.", "answer": "pass", "bank": ["pass", "lead", "swim", "climb"], "explanation": "A pass sends the ball to a player."},
    {"type": "fill", "before": "Our runner has a big ", "after": " over the others.", "answer": "lead", "bank": ["lead", "go", "move", "net"], "explanation": "A lead is being in front."},
    {"type": "fill", "before": "Watch him ", "after": "! The ball goes straight into the goal.", "answer": "shoot", "bank": ["shoot", "judge", "qualify", "participate"], "explanation": "To shoot is to kick the ball at the goal."},
    {"type": "fill", "before": "The ", "after": " raised a card with the number eight.", "answer": "judge", "bank": ["judge", "champion", "supporter", "captain"], "explanation": "A judge gives scores.", "targetType": "noun"}
  ],
  "B1|vocabulary|10|fill|veryhard": [
    {"type": "fill", "before": "You need good ", "after": " to run a long race.", "answer": "fitness", "bank": ["fitness", "collection", "photography", "entry"], "explanation": "Fitness is being in good shape."},
    {"type": "fill", "before": "The last date for ", "after": " to the photo competition is Friday.", "answer": "entry", "bank": ["entry", "pleasure", "achievement", "ambition"], "explanation": "An entry is what you send to join."},
    {"type": "fill", "before": "It is a ", "after": " to meet you at last.", "answer": "pleasure", "bank": ["pleasure", "fitness", "collection", "technique"], "explanation": "A pleasure is a happy thing."},
    {"type": "fill", "before": "His ", "after": " for the game is clear when you hear him talk.", "answer": "passion", "bank": ["passion", "fitness", "leisure", "entry"], "explanation": "Passion is strong love."},
    {"type": "fill", "before": "Working long hours leaves little time for ", "after": ".", "answer": "leisure", "bank": ["leisure", "entry", "technique", "collection"], "explanation": "Leisure is free time."},
    {"type": "fill", "before": "A warm bath can be very ", "after": " after training.", "answer": "relaxing", "bank": ["relaxing", "competitive", "indoor", "outdoor"], "explanation": "A relaxing bath helps you rest."},
    {"type": "fill", "before": "This is a highly ", "after": " sport; only the best get a place.", "answer": "competitive", "bank": ["competitive", "relaxing", "outdoor", "frozen"], "explanation": "A competitive sport is one where many try to win."},
    {"type": "fill", "before": "The museum has a famous ", "after": " of paintings, which is visited by many people.", "answer": "collection", "bank": ["collection", "fitness", "entry", "leisure"], "explanation": "A collection is many things kept together."}
  ],
  "B1|vocabulary|10|tf|easy": [
    {"type": "tf", "prompt": "A captain is the leader of a sports team.", "answer": true, "target": "captain", "explanation": "The captain leads the team."},
    {"type": "tf", "prompt": "A win means that you lose a game.", "answer": false, "target": "win", "explanation": "A win means you get more points."},
    {"type": "tf", "prompt": "You can kick a ball with your foot.", "answer": true, "target": "kick", "explanation": "Kicking uses the foot.", "targetType": "verb"},
    {"type": "tf", "prompt": "A flag is something that you eat during a match.", "answer": false, "target": "flag", "explanation": "A flag is cloth with colors."},
    {"type": "tf", "prompt": "A stadium is a very small room in a house.", "answer": false, "target": "stadium", "explanation": "A stadium is a huge place."},
    {"type": "tf", "prompt": "You need water to have a swim.", "answer": true, "target": "swim", "explanation": "A swim happens in water."},
    {"type": "tf", "prompt": "A climb is a way of going down into the sea.", "answer": false, "target": "climb", "explanation": "A climb goes up."},
    {"type": "tf", "prompt": "A rope is a strong string that you can hold.", "answer": true, "target": "rope", "explanation": "Ropes are thick strings."}
  ],
  "B1|vocabulary|10|tf|medium": [
    {"type": "tf", "prompt": "An indoor pool is inside a building.", "answer": true, "target": "indoor", "explanation": "Indoor means inside."},
    {"type": "tf", "prompt": "Outdoor sports are played only in small rooms.", "answer": false, "target": "outdoor", "explanation": "Outdoor means outside."},
    {"type": "tf", "prompt": "If you beat another team, you lose to them.", "answer": false, "target": "beat", "explanation": "Beating them means that you win."},
    {"type": "tf", "prompt": "A sail uses the wind to move a boat.", "answer": true, "target": "sail", "explanation": "The wind pushes a sail."},
    {"type": "tf", "prompt": "A tennis court is a place where people play tennis.", "answer": true, "target": "court", "explanation": "A court is a place for games."},
    {"type": "tf", "prompt": "A champion is the person who finishes last.", "answer": false, "target": "champion", "explanation": "A champion is the winner."},
    {"type": "tf", "prompt": "A trainer can help you become stronger.", "answer": true, "target": "trainer", "explanation": "Trainers help athletes."},
    {"type": "tf", "prompt": "A supporter is someone who wants a team to lose.", "answer": false, "target": "supporter", "explanation": "A supporter wants the team to win."}
  ],
  "B1|vocabulary|10|tf|hard": [
    {"type": "tf", "prompt": "A challenge is something that is very easy to do.", "answer": false, "target": "challenge", "explanation": "A challenge is difficult."},
    {"type": "tf", "prompt": "To award a prize is to give it to someone.", "answer": true, "target": "award", "explanation": "Awarding means giving."},
    {"type": "tf", "prompt": "If you qualify for the final, you can play in it.", "answer": true, "target": "qualify", "explanation": "Qualifying gets you in."},
    {"type": "tf", "prompt": "People who participate in a race only watch it.", "answer": false, "target": "participate", "explanation": "To participate is to take part."},
    {"type": "tf", "prompt": "A go in a board game is your turn to play.", "answer": true, "target": "go", "explanation": "A go is a turn."},
    {"type": "tf", "prompt": "A move in a board game changes the place of a piece.", "answer": true, "target": "move", "explanation": "A move changes the board."},
    {"type": "tf", "prompt": "In soccer, a pass is kicking the ball into your own goal.", "answer": false, "target": "pass", "explanation": "A pass sends the ball to another player."},
    {"type": "tf", "prompt": "The runner in the lead is the last one.", "answer": false, "target": "lead", "explanation": "The lead is first place."}
  ],
  "B1|vocabulary|10|tf|veryhard": [
    {"type": "tf", "prompt": "Photography is the art of making pictures with a camera.", "answer": true, "target": "photography", "explanation": "Photos are made with cameras."},
    {"type": "tf", "prompt": "A technique is a kind of drink for athletes.", "answer": false, "target": "technique", "explanation": "A technique is a way of doing something."},
    {"type": "tf", "prompt": "Exercise helps to build fitness.", "answer": true, "target": "fitness", "explanation": "Fitness grows with exercise."},
    {"type": "tf", "prompt": "An entry to a competition is a reason to leave it.", "answer": false, "target": "entry", "explanation": "An entry joins you to it."},
    {"type": "tf", "prompt": "Doing something for pleasure means that you enjoy it.", "answer": true, "target": "pleasure", "explanation": "Pleasure is a happy feeling."},
    {"type": "tf", "prompt": "A passion is a thing that you find very boring.", "answer": false, "target": "passion", "explanation": "A passion is something you love."},
    {"type": "tf", "prompt": "Leisure time is time for work only.", "answer": false, "target": "leisure", "explanation": "Leisure is free time."},
    {"type": "tf", "prompt": "A relaxing activity can help you feel calm.", "answer": true, "target": "relaxing", "explanation": "Relaxing things calm you."}
  ],
  "B1|vocabulary|10|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "net", "right": "the ball must go over it in tennis"}, {"left": "tent", "right": "you sleep in it on a camping trip"}, {"left": "stadium", "right": "thousands of fans watch soccer there"}, {"left": "swim", "right": "exercise in a pool or the sea"}], "explanation": "Our tent was near the stadium. After a swim, we came back and watched the players hit the ball over the net."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "climb", "right": "going up a hill or a wall"}, {"left": "rope", "right": "a very thick, strong string"}, {"left": "captain", "right": "the player who leads the others"}, {"left": "win", "right": "a good result at the end of a match"}], "explanation": "After a long climb, our captain tied the rope to a tree. \"That's a win for us!\" she said."}
  ],
  "B1|vocabulary|10|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "competitor", "right": "one of the people in the race"}, {"left": "racing", "right": "cars or horses trying to be first"}, {"left": "indoor", "right": "like a pool under a roof"}, {"left": "outdoor", "right": "like a match in a park"}], "explanation": "A competitor in indoor racing trains differently from one in an outdoor event."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "beat", "right": "to win against another team"}, {"left": "sail", "right": "wind pushes it and moves the boat"}, {"left": "court", "right": "where tennis is played"}, {"left": "champion", "right": "the best one, who won the final"}], "explanation": "The champion beat everyone on the court. The next day, she put up the sail on her small boat."}
  ],
  "B1|vocabulary|10|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "shoot", "right": "to send the ball at the goal"}, {"left": "judge", "right": "the person who gives scores in a dance competition", "type": "noun"}, {"left": "challenge", "right": "a hard thing that you try to do"}, {"left": "award", "right": "to give the best player a gold cup at the end"}], "explanation": "The judge will award a prize to the player who can shoot best. It's a hard challenge."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "qualify", "right": "to win enough to reach the final"}, {"left": "participate", "right": "to join in an event"}, {"left": "go", "right": "\"It's your turn now\""}, {"left": "move", "right": "what you make with a piece in a board game"}], "explanation": "To qualify, you must participate in every game, and think before each move when it is your go."}
  ],
  "B1|vocabulary|10|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "competitive", "right": "always trying hard to be the winner"}, {"left": "collection", "right": "many stamps or coins kept together"}, {"left": "photography", "right": "using a camera to make pictures"}, {"left": "technique", "right": "a skill or method"}], "explanation": "He is very competitive about photography. He has a huge collection of photos and works hard on his technique."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "fitness", "right": "being healthy and strong from exercise"}, {"left": "entry", "right": "the way to join a competition"}, {"left": "pleasure", "right": "a nice, happy feeling"}, {"left": "passion", "right": "a very strong interest that you love"}], "explanation": "I joined the running club for my fitness, but now it is my passion and a real pleasure. Today I sent my first race entry."}
  ]
});
