/* Questions: C1 Vocabulary, theme 14 Media and Entertainment (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|14|mc|easy": [
    {"type": "mc", "prompt": "The model was tired after a long photo ___ on the beach that started at six in the morning.", "options": ["shoot", "gig", "trailer", "poll"], "explanation": "A photo shoot is a session for taking pictures."},
    {"type": "mc", "prompt": "The police watched the ___ from the camera over the shop door.", "options": ["footage", "spotlight", "poll", "anchor"], "explanation": "Footage is recorded film."},
    {"type": "mc", "prompt": "Weeks before the game came out, there was so much ___ about it online.", "options": ["buzz", "anchor", "trailer", "shoot"], "explanation": "Buzz means excited talk.", "targetType": "noun"},
    {"type": "mc", "prompt": "The band has its first ___ in a small club on Friday night.", "options": ["gig", "rumor", "footage", "tribute"], "explanation": "A gig is a live show."},
    {"type": "mc", "prompt": "I watched the ___ for the new film, and now I can't wait to see the whole thing.", "options": ["trailer", "rumor", "footage", "gig"], "explanation": "A trailer advertises a film."},
    {"type": "mc", "prompt": "People keep repeating the ___ that the two stars are leaving the show, but it is not confirmed.", "options": ["rumor", "anchor", "spotlight", "shoot"], "explanation": "A rumor is a story that may not be true."},
    {"type": "mc", "prompt": "The news ___ looked straight into the camera and read the headlines.", "options": ["anchor", "trailer", "rumor", "poll"], "explanation": "An anchor presents the news."},
    {"type": "mc", "prompt": "The concert hall is where that ___ singer gave a last show many years ago, and fans still visit it.", "options": ["legendary", "viral", "mainstream", "engaging"], "explanation": "Legendary means famous for a long time."}
  ],
  "C1|vocabulary|14|mc|medium": [
    {"type": "mc", "prompt": "The letter to the newspaper was ___, so no one knows who sent it.", "options": ["anonymous", "intriguing", "infamous", "engaging"], "explanation": "Anonymous means without a name."},
    {"type": "mc", "prompt": "Outside the stadium, fans held up their huge ___, which said \"Welcome home.\"", "options": ["banner", "comeback", "debut", "lineup"], "explanation": "A banner carries a message."},
    {"type": "mc", "prompt": "After five years away, the singer made a surprising ___ with a hit album.", "options": ["comeback", "revelation", "spectacle", "debut"], "explanation": "A comeback is a return to success."},
    {"type": "mc", "prompt": "The ___ that the champion had cheated shocked the whole country.", "options": ["revelation", "comeback", "spectacle", "outlet"], "explanation": "A revelation is a surprising fact made known."},
    {"type": "mc", "prompt": "The first page is so ___ that I could not put the book down.", "options": ["intriguing", "prominent", "high-profile", "legendary"], "explanation": "Intriguing means it makes you curious."},
    {"type": "mc", "prompt": "The young actress made her ___ on the New York stage at the age of nineteen.", "options": ["debut", "banner", "revelation", "outlet"], "explanation": "A debut is a first appearance."},
    {"type": "mc", "prompt": "The opening of the games was a great ___ with dancers, drums and fireworks.", "options": ["spectacle", "comeback", "revelation", "banner"], "explanation": "A spectacle is a grand show."},
    {"type": "mc", "prompt": "The video of the singing baby went ___ overnight and was seen around the world.", "options": ["viral", "anonymous", "intriguing", "high-profile"], "explanation": "Viral means spreading fast online."}
  ],
  "C1|vocabulary|14|mc|hard": [
    {"type": "mc", "prompt": "The festival has a strong ___ this year, with three famous bands and many new singers.", "options": ["lineup", "outlet", "filmmaker", "commentary"], "explanation": "A lineup is the list of those who will appear."},
    {"type": "mc", "prompt": "The sports ___ shouted with joy as the ball flew into the net.", "options": ["commentator", "lineup", "ranking", "follow-up"], "explanation": "A commentator describes a match as it happens."},
    {"type": "mc", "prompt": "The story was first reported by a small local news ___ and then picked up by national TV.", "options": ["outlet", "filmmaker", "sequel", "ranking"], "explanation": "A news outlet publishes or broadcasts news."},
    {"type": "mc", "prompt": "The interview was so popular that the magazine printed a ___ one month later.", "options": ["follow-up", "lineup", "commentator", "commentary"], "explanation": "A follow-up continues an earlier story.", "targetType": "noun"},
    {"type": "mc", "prompt": "Our guide was so ___ that the children listened to her for a whole hour.", "options": ["engaging", "anonymous", "viral", "high-profile"], "explanation": "Engaging means able to keep interest."},
    {"type": "mc", "prompt": "Music that was once strange and new is now part of the ___.", "options": ["mainstream", "sequel", "lineup", "commentator"], "explanation": "The mainstream is what most people accept.", "targetType": "noun"},
    {"type": "mc", "prompt": "The young ___ shot her first documentary with a borrowed camera.", "options": ["filmmaker", "commentary", "outlet", "follow-up"], "explanation": "A filmmaker makes films."},
    {"type": "mc", "prompt": "During the match, the radio ___ explains every pass for listeners who cannot see the field.", "options": ["commentary", "filmmaker", "sequel", "follow-up"], "explanation": "Commentary is spoken description."}
  ],
  "C1|vocabulary|14|mc|veryhard": [
    {"type": "mc", "prompt": "During the war, the radio station broadcast only ___ that praised the government and hid its defeats.", "options": ["propaganda", "biography", "enthusiast", "correspondent"], "explanation": "Propaganda pushes one political message."},
    {"type": "mc", "prompt": "The newspaper's daily ___ has fallen from a million copies to half that number.", "options": ["circulation", "backdrop", "enthusiast", "newsletter"], "explanation": "Circulation is the number of copies sold."},
    {"type": "mc", "prompt": "Our ___ in Cairo sends a report every evening about events in the region.", "options": ["correspondent", "propaganda", "circulation", "banner"], "explanation": "A correspondent reports from a place."},
    {"type": "mc", "prompt": "Our professor never met the great scientist, but has written his ___.", "options": ["biography", "correspondent", "newsletter", "columnist"], "explanation": "A biography is a life written by someone else."},
    {"type": "mc", "prompt": "The court case was so ___ that reporters waited outside for weeks.", "options": ["high-profile", "viral", "engaging", "compelling"], "explanation": "High-profile means getting much attention."},
    {"type": "mc", "prompt": "In some countries they ___ foreign films; in others they add text under the picture.", "options": ["dub", "unveil", "circulate", "endorse"], "explanation": "To dub is to record new voices."},
    {"type": "mc", "prompt": "The museum sends a monthly ___ to members about new exhibitions.", "options": ["newsletter", "circulation", "columnist", "biography"], "explanation": "A newsletter is regular news by email or mail."},
    {"type": "mc", "prompt": "The actors stood in front of a painted ___ of a forest in winter.", "options": ["backdrop", "circulation", "correspondent", "enthusiast"], "explanation": "A backdrop hangs behind the stage."}
  ],
  "C1|vocabulary|14|fill|easy": [
    {"type": "fill", "before": "The singer played one song in ", "after": " to her old music teacher.", "answer": "tribute", "bank": ["tribute", "footage", "spotlight"], "explanation": "A tribute shows respect."},
    {"type": "fill", "before": "After the scandal, the young player was suddenly in the media ", "after": ".", "answer": "spotlight", "bank": ["spotlight", "trailer", "gig"], "explanation": "The spotlight means public attention."},
    {"type": "fill", "before": "A new ", "after": " shows that most people want cleaner streets.", "answer": "poll", "bank": ["poll", "gig", "footage"], "explanation": "A poll asks people for their opinions."},
    {"type": "fill", "before": "Thanks to ", "after": ", we can watch the show on a phone without buying a copy.", "answer": "streaming", "bank": ["streaming", "footage", "tribute"], "explanation": "Streaming plays it over the internet."},
    {"type": "fill", "before": "We are on set today for a fashion ", "after": ", so please stay behind the camera.", "answer": "shoot", "bank": ["shoot", "rumor", "tribute"], "explanation": "A shoot is a filming or photo session."},
    {"type": "fill", "before": "The TV station showed dramatic ", "after": " of the flood from a helicopter.", "answer": "footage", "bank": ["footage", "spotlight", "anchor"], "explanation": "Footage is film of an event."},
    {"type": "fill", "before": "There was a lot of ", "after": " around the young director after the festival.", "answer": "buzz", "bank": ["buzz", "trailer", "shoot"], "explanation": "Buzz is excitement and talk.", "targetType": "noun"},
    {"type": "fill", "before": "Our band was paid fifty dollars for one ", "after": " at a wedding.", "answer": "gig", "bank": ["gig", "poll", "tribute"], "explanation": "A gig is one performance."}
  ],
  "C1|vocabulary|14|fill|medium": [
    {"type": "fill", "before": "She is a very ", "after": " scientist, so TV reporters often ask for her opinion.", "answer": "prominent", "bank": ["prominent", "intriguing", "engaging"], "explanation": "Prominent means important and well known."},
    {"type": "fill", "before": "The town became ", "after": " for the worst traffic in the whole region.", "answer": "infamous", "bank": ["infamous", "anonymous", "intriguing"], "explanation": "Infamous means famous for something bad."},
    {"type": "fill", "before": "The lawyer's argument was so ", "after": " that the whole room agreed.", "answer": "compelling", "bank": ["compelling", "viral", "prominent"], "explanation": "Compelling means very convincing or gripping."},
    {"type": "fill", "before": "The person who sent the money wished to remain ", "after": " and gave no name.", "answer": "anonymous", "bank": ["anonymous", "prominent", "compelling"], "explanation": "Anonymous means without a name."},
    {"type": "fill", "before": "Students painted their own ", "after": " that read \"Save our library.\"", "answer": "banner", "bank": ["banner", "revelation", "spectacle"], "explanation": "A banner is a sign of cloth or paper."},
    {"type": "fill", "before": "Nobody expected the old actor's ", "after": " after ten years without a role.", "answer": "comeback", "bank": ["comeback", "debut", "outlet"], "explanation": "A comeback is a return."},
    {"type": "fill", "before": "The book is full of shocking ", "after": " about life behind the scenes.", "answer": "revelation", "bank": ["revelation", "spectacle", "ranking"], "explanation": "A revelation is something made known."},
    {"type": "fill", "before": "Your question is very ", "after": "; I would love to know the answer.", "answer": "intriguing", "bank": ["intriguing", "viral", "legendary"], "explanation": "Intriguing means very interesting."}
  ],
  "C1|vocabulary|14|fill|hard": [
    {"type": "fill", "before": "The end of the film clearly leaves room for more: we expect the ", "after": " soon.", "answer": "sequel", "bank": ["sequel", "commentator", "filmmaker", "commentary"], "explanation": "A sequel continues the story."},
    {"type": "fill", "before": "Our school rose to third place in the national ", "after": " of science programs.", "answer": "ranking", "bank": ["ranking", "filmmaker", "sequel", "follow-up"], "explanation": "A ranking orders them by quality."},
    {"type": "fill", "before": "Old stories about the house still ", "after": " among the neighbors.", "answer": "circulate", "bank": ["circulate", "unveil", "dub", "condemn"], "explanation": "To circulate is to pass from person to person."},
    {"type": "fill", "before": "The director announced the ", "after": " of actors for the new season.", "answer": "lineup", "bank": ["lineup", "commentator", "sequel", "ranking"], "explanation": "A lineup is the group chosen."},
    {"type": "fill", "before": "The ", "after": " lost his voice after describing the whole final.", "answer": "commentator", "bank": ["commentator", "lineup", "ranking", "follow-up"], "explanation": "A commentator talks about the game."},
    {"type": "fill", "before": "Every major news ", "after": " sent a reporter to the trial.", "answer": "outlet", "bank": ["outlet", "lineup", "commentary", "filmmaker"], "explanation": "An outlet is a news organization."},
    {"type": "fill", "before": "The doctor asked him to come back for one ", "after": " visit in two weeks.", "answer": "follow-up", "bank": ["follow-up", "commentator", "ranking", "commentary"], "explanation": "A follow-up visit checks on progress.", "targetType": "noun"},
    {"type": "fill", "before": "His way of telling stories is so ", "after": " that no one looks at their phone.", "answer": "engaging", "bank": ["engaging", "infamous", "prominent", "high-profile"], "explanation": "Engaging means holding attention."}
  ],
  "C1|vocabulary|14|fill|veryhard": [
    {"type": "fill", "before": "My uncle, a great train ", "after": ", travels far just to photograph old engines.", "answer": "enthusiast", "bank": ["enthusiast", "biography", "propaganda", "banner"], "explanation": "An enthusiast is very keen on something."},
    {"type": "fill", "before": "The company will ", "after": " its new phone at a big event in June.", "answer": "unveil", "bank": ["unveil", "circulate", "dub", "disclose"], "explanation": "To unveil is to show for the first time."},
    {"type": "fill", "before": "The ", "after": " writes about city life every Sunday, and many readers agree with her.", "answer": "columnist", "bank": ["columnist", "propaganda", "backdrop", "newsletter"], "explanation": "A columnist writes a regular piece."},
    {"type": "fill", "before": "The posters were pure ", "after": ", showing the enemy as monsters.", "answer": "propaganda", "bank": ["propaganda", "circulation", "biography", "correspondent"], "explanation": "Propaganda tries to push opinions in one direction."},
    {"type": "fill", "before": "The magazine's ", "after": " grew after it put a famous athlete on the cover.", "answer": "circulation", "bank": ["circulation", "biography", "backdrop", "enthusiast"], "explanation": "Circulation means copies sold."},
    {"type": "fill", "before": "As a foreign ", "after": ", he reported from twenty countries.", "answer": "correspondent", "bank": ["correspondent", "propaganda", "newsletter", "banner"], "explanation": "A correspondent sends news from abroad."},
    {"type": "fill", "before": "The actress is writing no memoir; instead, a journalist is preparing her ", "after": ".", "answer": "biography", "bank": ["biography", "circulation", "backdrop", "columnist"], "explanation": "Another person writes a biography."},
    {"type": "fill", "before": "This lawyer is so ", "after": " that every new case is in the news.", "answer": "high-profile", "bank": ["high-profile", "anonymous", "engaging", "compelling"], "explanation": "High-profile people attract public attention."}
  ],
  "C1|vocabulary|14|tf|easy": [
    {"type": "tf", "prompt": "A trailer gives away the whole film from start to finish.", "answer": false, "target": "trailer", "explanation": "A trailer only shows a few short parts."},
    {"type": "tf", "prompt": "A rumor is a fact that has been checked carefully.", "answer": false, "target": "rumor", "explanation": "A rumor may be false."},
    {"type": "tf", "prompt": "A news anchor presents the stories on a TV program.", "answer": true, "target": "anchor", "explanation": "The anchor leads the program."},
    {"type": "tf", "prompt": "A legendary player is remembered for many years.", "answer": true, "target": "legendary", "explanation": "Legendary means very famous."},
    {"type": "tf", "prompt": "A tribute is a way of showing respect.", "answer": true, "target": "tribute", "explanation": "It honors someone."},
    {"type": "tf", "prompt": "To be in the spotlight means to be ignored by the public.", "answer": false, "target": "spotlight", "explanation": "It means everyone is watching."},
    {"type": "tf", "prompt": "In a poll, people are asked what they think.", "answer": true, "target": "poll", "explanation": "Polls collect opinions."},
    {"type": "tf", "prompt": "With streaming, you have to wait for the mail to bring the film.", "answer": false, "target": "streaming", "explanation": "Streaming is online and immediate."}
  ],
  "C1|vocabulary|14|tf|medium": [
    {"type": "tf", "prompt": "A debut is the last show of a long career.", "answer": false, "target": "debut", "explanation": "A debut is the first one."},
    {"type": "tf", "prompt": "Fireworks and parades can make a great spectacle.", "answer": true, "target": "spectacle", "explanation": "A spectacle is something grand to watch."},
    {"type": "tf", "prompt": "A viral video is seen by only a handful of people.", "answer": false, "target": "viral", "explanation": "Viral videos reach huge numbers."},
    {"type": "tf", "prompt": "A prominent writer is well known in the field.", "answer": true, "target": "prominent", "explanation": "Prominent means important and known."},
    {"type": "tf", "prompt": "An infamous person is admired for good deeds.", "answer": false, "target": "infamous", "explanation": "Infamous means known for bad things."},
    {"type": "tf", "prompt": "A compelling story holds your attention.", "answer": true, "target": "compelling", "explanation": "You want to keep reading it."},
    {"type": "tf", "prompt": "An anonymous gift comes with the name of the person who gave it.", "answer": false, "target": "anonymous", "explanation": "Anonymous means no name is given."},
    {"type": "tf", "prompt": "Protesters may carry a banner with a message on it.", "answer": true, "target": "banner", "explanation": "The banner shows their words."}
  ],
  "C1|vocabulary|14|tf|hard": [
    {"type": "tf", "prompt": "The mainstream is the group of ideas that are popular with only a small club.", "answer": false, "target": "mainstream", "explanation": "Mainstream ideas are widely accepted.", "targetType": "noun"},
    {"type": "tf", "prompt": "A filmmaker is a person who makes films.", "answer": true, "target": "filmmaker", "explanation": "The word names the job."},
    {"type": "tf", "prompt": "Live commentary describes events as they happen.", "answer": true, "target": "commentary", "explanation": "The commentator speaks during the event."},
    {"type": "tf", "prompt": "A sequel is a second version of the same film with different actors.", "answer": false, "target": "sequel", "explanation": "A sequel comes after the first story."},
    {"type": "tf", "prompt": "In a ranking, things are listed in a particular order.", "answer": true, "target": "ranking", "explanation": "A ranking compares them."},
    {"type": "tf", "prompt": "To circulate a message is to write it for one person only.", "answer": false, "target": "circulate", "explanation": "To circulate is to pass it around."},
    {"type": "tf", "prompt": "The lineup of a concert is the list of people who will perform.", "answer": true, "target": "lineup", "explanation": "It names who will appear."},
    {"type": "tf", "prompt": "A commentator is a person who trains the players before a match.", "answer": false, "target": "commentator", "explanation": "A commentator describes and discusses events."}
  ],
  "C1|vocabulary|14|tf|veryhard": [
    {"type": "tf", "prompt": "To dub a film is to replace the original voices with new ones.", "answer": true, "target": "dub", "explanation": "The actors' words are recorded again in another language."},
    {"type": "tf", "prompt": "A newsletter is a daily newspaper that is sold in shops.", "answer": false, "target": "newsletter", "explanation": "A newsletter goes to members, often by email."},
    {"type": "tf", "prompt": "A backdrop is found behind the actors on a stage.", "answer": true, "target": "backdrop", "explanation": "It forms the background."},
    {"type": "tf", "prompt": "An enthusiast is a person who is paid to teach a hobby.", "answer": false, "target": "enthusiast", "explanation": "An enthusiast loves it."},
    {"type": "tf", "prompt": "To unveil a new phone is to repair its broken screen.", "answer": false, "target": "unveil", "explanation": "To unveil is to make it known."},
    {"type": "tf", "prompt": "A columnist writes pieces that appear regularly.", "answer": true, "target": "columnist", "explanation": "A column is a regular article."},
    {"type": "tf", "prompt": "Propaganda is any news report that gives the facts about an event.", "answer": false, "target": "propaganda", "explanation": "It pushes one side."},
    {"type": "tf", "prompt": "Circulation can mean the number of copies a paper sells.", "answer": true, "target": "circulation", "explanation": "It measures how widely it is read."}
  ],
  "C1|vocabulary|14|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "shoot", "right": "a day with cameras, lights and models"}, {"left": "footage", "right": "what the security camera recorded"}, {"left": "buzz", "right": "everyone is talking about the new phone", "type": "noun"}, {"left": "gig", "right": "the band plays at a small club tonight"}], "explanation": "The footage from the shoot was posted online before their gig, and it created a real buzz."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "trailer", "right": "two minutes of the best scenes before the film comes out"}, {"left": "rumor", "right": "someone says they heard the star is leaving"}, {"left": "anchor", "right": "the face who reads the evening news from the desk"}, {"left": "legendary", "right": "a singer that even grandparents still talk about"}], "explanation": "The anchor showed the trailer and repeated a rumor that the legendary actor would return."}
  ],
  "C1|vocabulary|14|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "comeback", "right": "an actor returns to the screen after many years"}, {"left": "revelation", "right": "a secret that suddenly comes out"}, {"left": "intriguing", "right": "making you want to find out more"}, {"left": "debut", "right": "a first appearance, such as a first album"}], "explanation": "The singer's comeback began with an intriguing revelation: the new song was first written for her debut."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "spectacle", "right": "fireworks, dancers and huge screens"}, {"left": "viral", "right": "shared by millions in a day"}, {"left": "prominent", "right": "like a leader known to everyone in the field"}, {"left": "infamous", "right": "remembered for a terrible crime"}], "explanation": "A prominent critic called the show a sad spectacle. The clip went viral, and the hall became infamous."}
  ],
  "C1|vocabulary|14|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "outlet", "right": "a news website or a TV channel, for example"}, {"left": "follow-up", "right": "a second article that continues the story", "type": "noun"}, {"left": "engaging", "right": "like a teacher you love to listen to"}, {"left": "mainstream", "right": "not unusual: what most people like", "type": "noun"}], "explanation": "A mainstream news outlet printed the story, and the reporter wrote such an engaging follow-up that sales rose."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "filmmaker", "right": "someone who directs and produces movies"}, {"left": "commentary", "right": "the voice describing each move in a match"}, {"left": "sequel", "right": "film number two with the same heroes"}, {"left": "ranking", "right": "a top ten list"}], "explanation": "The filmmaker recorded a commentary about the sequel. Critics put it near the top of their ranking."}
  ],
  "C1|vocabulary|14|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "correspondent", "right": "a reporter living abroad"}, {"left": "biography", "right": "a book about another person's life"}, {"left": "high-profile", "right": "a trial that fills the front pages"}, {"left": "dub", "right": "to give a foreign cartoon English voices"}], "explanation": "The correspondent wrote a biography of a high-profile director who refused to dub his films."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "newsletter", "right": "monthly news that arrives by email"}, {"left": "backdrop", "right": "the painted mountains behind the actors"}, {"left": "enthusiast", "right": "a person who spends weekends on old cars"}, {"left": "unveil", "right": "to pull the cloth off a new statue"}], "explanation": "In the club newsletter, a theater enthusiast wrote that the director would unveil a new backdrop on opening night."}
  ]
});
