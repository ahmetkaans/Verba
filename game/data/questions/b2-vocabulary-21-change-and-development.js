/* Questions: B2 Vocabulary, theme 21 Change and Development (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B2|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B2|vocabulary|21|mc|easy": [
    {"type": "mc", "prompt": "You can ___ the seat of this chair, so it is high enough for you.", "options": ["adjust", "arise", "enhance", "limit"], "explanation": "To change a little so that it works better is to adjust."},
    {"type": "mc", "prompt": "The soldiers will ___ to the river and then stop for the night.", "options": ["advance", "generate", "incorporate", "grow"], "explanation": "To move forward is to advance.", "targetType": "verb"},
    {"type": "mc", "prompt": "Our teacher uses a new ___ to teach young children to read.", "options": ["approach", "increase", "phase", "aspect"], "explanation": "A way of dealing with something is an approach.", "targetType": "noun"},
    {"type": "mc", "prompt": "In the river, the ___ was too strong, so the boy could not swim forward.", "options": ["current", "extension", "variation", "system"], "explanation": "Water that moves in one direction is a current."},
    {"type": "mc", "prompt": "Prices began to ___ after the shop opened, so we bought more.", "options": ["decrease", "extend", "modify", "raise"], "explanation": "To become less is to decrease.", "targetType": "verb"},
    {"type": "mc", "prompt": "In winter, the number of visitors will ___, because of the cold weather.", "options": ["decline", "adjust", "reinforce", "improve"], "explanation": "To become smaller is to decline.", "targetType": "verb"},
    {"type": "mc", "prompt": "They plan to ___ the road to the next town, so it will be longer.", "options": ["extend", "vary", "limit", "produce"], "explanation": "To make longer is to extend."},
    {"type": "mc", "prompt": "You must ___ your bike in good condition, or it will break.", "options": ["maintain", "decline", "produce", "remove"], "explanation": "To keep in good condition is to maintain."}
  ],
  "B2|vocabulary|21|mc|medium": [
    {"type": "mc", "prompt": "Animals must ___ to the cold, or they will not live through the winter.", "options": ["adapt", "decrease", "fulfill", "maintain"], "explanation": "To change to live in a new place is to adapt."},
    {"type": "mc", "prompt": "The shop will ___ your coat, so it fits you better.", "options": ["alter", "decline", "fulfill", "preserve"], "explanation": "To change a little is to alter."},
    {"type": "mc", "prompt": "Problems often ___ when people do not talk to each other.", "options": ["arise", "adjust", "maintain", "stimulate"], "explanation": "To start to happen is to arise."},
    {"type": "mc", "prompt": "After two hours in the cave, the boys began to ___ into the sun.", "options": ["emerge", "adapt", "extend", "replace"], "explanation": "To come out is to emerge."},
    {"type": "mc", "prompt": "If the plan for the ___ of the airport is accepted, the town will get new jobs.", "options": ["expansion", "approach", "current", "tendency"], "explanation": "The act of becoming bigger is expansion."},
    {"type": "mc", "prompt": "We have had an ___ built at the back of the house, so we now have more room.", "options": ["extension", "emphasis", "innovation", "objective"], "explanation": "A part that is added is an extension."},
    {"type": "mc", "prompt": "Solar panels ___ power from the sun, even on days with many clouds.", "options": ["generate", "advance", "arise", "enhance"], "explanation": "To make power is to generate."},
    {"type": "mc", "prompt": "A museum has been built to ___ the old paintings for the future.", "options": ["preserve", "alter", "arise", "enhance"], "explanation": "To keep safe in its present state is to preserve."}
  ],
  "B2|vocabulary|21|mc|hard": [
    {"type": "mc", "prompt": "It takes the workers two days to ___ this difficult task.", "options": ["accomplish", "modify", "preserve", "stimulate"], "explanation": "To succeed in doing something is to accomplish."},
    {"type": "mc", "prompt": "Young children are ___ on their parents for food and care.", "options": ["dependent", "ongoing", "common", "sincere"], "explanation": "A person who needs others for help is dependent on them."},
    {"type": "mc", "prompt": "Good lighting can ___ the look of a room and make it feel warmer.", "options": ["enhance", "extend", "retain", "trigger"], "explanation": "To make better is to enhance."},
    {"type": "mc", "prompt": "Our company must ___ its promise to deliver the goods on time.", "options": ["fulfill", "emerge", "incorporate", "modify"], "explanation": "To do what you promised is to fulfill."},
    {"type": "mc", "prompt": "The smartphone was a great ___, which has changed how people live.", "options": ["innovation", "extension", "phase", "aspect"], "explanation": "A new idea or method is an innovation."},
    {"type": "mc", "prompt": "Police say that their investigation is ___ and they have no answers yet.", "options": ["ongoing", "dependent", "stable", "ultimate"], "explanation": "Still happening and not finished is ongoing."},
    {"type": "mc", "prompt": "Workers will ___ the old bridge with steel, so it can hold heavy trucks.", "options": ["reinforce", "adjust", "trigger", "unfold"], "explanation": "To make stronger is to reinforce."},
    {"type": "mc", "prompt": "This company hopes to ___ its best workers by paying them more.", "options": ["retain", "accomplish", "adapt", "stimulate"], "explanation": "To keep is to retain."}
  ],
  "B2|vocabulary|21|mc|veryhard": [
    {"type": "mc", "prompt": "Our new phone will ___ the best ideas of the old model and add new features.", "options": ["incorporate", "emerge", "reinforce", "transform"], "explanation": "To include as a part is to incorporate."},
    {"type": "mc", "prompt": "The machine had to be made smaller, so the engineer was asked to ___ the design.", "options": ["modify", "accomplish", "generate", "unite"], "explanation": "To change a little is to modify."},
    {"type": "mc", "prompt": "Games can ___ children's minds and make them curious.", "options": ["stimulate", "decline", "modify", "unite"], "explanation": "To make more active is to stimulate."},
    {"type": "mc", "prompt": "Many people have the ___ to eat more in winter.", "options": ["tendency", "expansion", "innovation", "concept"], "explanation": "A way that people often behave is a tendency."},
    {"type": "mc", "prompt": "Moving from school to work is a hard ___ for many young people.", "options": ["transition", "current", "tendency", "variation"], "explanation": "The change from one stage to another is a transition."},
    {"type": "mc", "prompt": "She has always had one ___ aim, which is to become a doctor.", "options": ["ultimate", "dependent", "stable", "eager"], "explanation": "The final or greatest is ultimate."},
    {"type": "mc", "prompt": "We watched the story ___ slowly, with each scene a surprise.", "options": ["unfold", "alter", "stimulate", "transform"], "explanation": "To happen slowly over time is to unfold."},
    {"type": "mc", "prompt": "Two small parties decided to ___ and become one big party.", "options": ["unite", "adjust", "arise", "develop"], "explanation": "To join together is to unite."}
  ],
  "B2|vocabulary|21|fill|easy": [
    {"type": "fill", "before": "Please ", "after": "  your bag, so that I can sit down next to you.", "answer": "shift", "bank": ["shift", "decline", "unite"], "explanation": "To move something is to shift it."},
    {"type": "fill", "before": "The prices in the shops ", "after": "  from town to town, and some are very cheap.", "answer": "vary", "bank": ["vary", "shift", "trigger"], "explanation": "To be different is to vary."},
    {"type": "fill", "before": "It takes a few days to ", "after": "  to a new school, but then it is easy.", "answer": "adjust", "bank": ["adjust", "emerge", "transform"], "explanation": "To get used to a new place is to adjust to it."},
    {"type": "fill", "before": "If they win this game, our team will ", "after": "  to the next round.", "answer": "advance", "bank": ["advance", "accomplish", "adapt"], "explanation": "To move forward is to advance.", "targetType": "verb"},
    {"type": "fill", "before": "Her ", "after": "  to work is simple, because she plans each day carefully the night before.", "answer": "approach", "bank": ["approach", "concept", "aspect"], "explanation": "A way of dealing with something is an approach to it.", "targetType": "noun"},
    {"type": "fill", "before": "Papers flew around the room because of the strong ", "after": "  of air from the window.", "answer": "current", "bank": ["current", "reduction", "transition"], "explanation": "Air that moves in one direction is a current."},
    {"type": "fill", "before": "Sales will ", "after": "  next month, because there are fewer visitors.", "answer": "decrease", "bank": ["decrease", "incorporate", "unfold"], "explanation": "To become less is to decrease.", "targetType": "verb"},
    {"type": "fill", "before": "Our old shop began to ", "after": "  when the new mall opened, and it closed last year.", "answer": "decline", "bank": ["decline", "extend", "retain"], "explanation": "To become worse is to decline.", "targetType": "verb"}
  ],
  "B2|vocabulary|21|fill|medium": [
    {"type": "fill", "before": "Since the ", "after": " in the price, many more people have been coming to the shop.", "answer": "reduction", "bank": ["reduction", "approach", "extension"], "explanation": "A fall in the amount is a reduction."},
    {"type": "fill", "before": "The table is not ", "after": "  , because one of its legs is shorter than the others.", "answer": "stable", "bank": ["stable", "ongoing", "ultimate"], "explanation": "Firm and not likely to fall is stable."},
    {"type": "fill", "before": "It can be hard to ", "after": "  to a new country, but most people learn quickly.", "answer": "adapt", "bank": ["adapt", "maintain", "reinforce"], "explanation": "To change so that you can live in a new place is to adapt to it."},
    {"type": "fill", "before": "I want to ", "after": "  the date of my flight, because I have a meeting that day.", "answer": "alter", "bank": ["alter", "advance", "fulfill"], "explanation": "To change is to alter."},
    {"type": "fill", "before": "If any questions ", "after": "  during the lesson, please ask me.", "answer": "arise", "bank": ["arise", "generate", "vary"], "explanation": "To start to happen is to arise."},
    {"type": "fill", "before": "The sun began to ", "after": "  from behind the clouds, and it became warm.", "answer": "emerge", "bank": ["emerge", "decrease", "preserve"], "explanation": "To come out is to emerge."},
    {"type": "fill", "before": "There is plenty of space for the ", "after": "  of the school in the next few years.", "answer": "expansion", "bank": ["expansion", "approach", "reduction"], "explanation": "The act of becoming bigger is expansion."},
    {"type": "fill", "before": "You can ask the teacher for more time, but only one ", "after": "  is allowed.", "answer": "extension", "bank": ["extension", "current", "variation"], "explanation": "A part added, or more time, is an extension."}
  ],
  "B2|vocabulary|21|fill|hard": [
    {"type": "fill", "before": "A new coat of paint can ", "after": "  an old room into something fresh and new.", "answer": "transform", "bank": ["transform", "accomplish", "enhance", "vary"], "explanation": "To change completely is to transform."},
    {"type": "fill", "before": "One small mistake in the code can ", "after": "  a big problem in the whole system.", "answer": "trigger", "bank": ["trigger", "alter", "decrease", "shift"], "explanation": "To make something start to happen is to trigger."},
    {"type": "fill", "before": "Together, the team hopes to ", "after": "  all its goals before the end of the year.", "answer": "accomplish", "bank": ["accomplish", "advance", "retain", "unite"], "explanation": "To succeed in doing something is to accomplish."},
    {"type": "fill", "before": "Many small farms are ", "after": "  on rain, because they have no other water.", "answer": "dependent", "bank": ["dependent", "ongoing", "capable", "sensitive"], "explanation": "Someone who needs something for support is dependent on it."},
    {"type": "fill", "before": "Good teachers can ", "after": "  the way students feel about learning.", "answer": "enhance", "bank": ["enhance", "incorporate", "shift", "unfold"], "explanation": "To make better is to enhance."},
    {"type": "fill", "before": "It is not easy to ", "after": "  all the conditions for a new passport.", "answer": "fulfill", "bank": ["fulfill", "preserve", "reinforce", "unfold"], "explanation": "To do what is needed is to fulfill."},
    {"type": "fill", "before": "This company is famous for its ", "after": "  in the field of electric cars.", "answer": "innovation", "bank": ["innovation", "extension", "reduction", "transition"], "explanation": "A new idea or method is an innovation."},
    {"type": "fill", "before": "The two countries have been talking for months, and the talks are still ", "after": ".", "answer": "ongoing", "bank": ["ongoing", "dependent", "stable", "ultimate"], "explanation": "Still happening is ongoing."}
  ],
  "B2|vocabulary|21|fill|veryhard": [
    {"type": "fill", "before": "There is a big ", "after": "  in temperature between day and night in the desert.", "answer": "variation", "bank": ["variation", "expansion", "innovation", "tendency"], "explanation": "A difference in level is a variation."},
    {"type": "fill", "before": "We will ", "after": "  your ideas into the final plan, so they will not be lost.", "answer": "incorporate", "bank": ["incorporate", "adapt", "emerge", "generate"], "explanation": "To include as a part is to incorporate."},
    {"type": "fill", "before": "You may ", "after": "  the recipe by adding more sugar if you like it sweeter.", "answer": "modify", "bank": ["modify", "decrease", "retain", "transform"], "explanation": "To change a little is to modify."},
    {"type": "fill", "before": "Bright colors can ", "after": "  the brain and help babies learn faster.", "answer": "stimulate", "bank": ["stimulate", "advance", "alter", "maintain"], "explanation": "To make more active is to stimulate."},
    {"type": "fill", "before": "His ", "after": "  is to shout when he is angry, and he is trying to stop.", "answer": "tendency", "bank": ["tendency", "innovation", "reduction", "transition"], "explanation": "A way that someone often behaves is a tendency."},
    {"type": "fill", "before": "While she was going through the ", "after": " to a new job, she felt happy and afraid.", "answer": "transition", "bank": ["transition", "expansion", "tendency", "variation"], "explanation": "The change from one stage to another is a transition."},
    {"type": "fill", "before": "The ", "after": "  goal of the training is to prepare the team for the final match.", "answer": "ultimate", "bank": ["ultimate", "dependent", "ongoing", "stable"], "explanation": "The greatest or final is ultimate."},
    {"type": "fill", "before": "As time passes, the story will ", "after": "  and we will see the whole picture.", "answer": "unfold", "bank": ["unfold", "fulfill", "shift", "trigger"], "explanation": "To happen slowly is to unfold."}
  ],
  "B2|vocabulary|21|tf|easy": [
    {"type": "tf", "prompt": "To extend a table means to make it longer.", "answer": true, "target": "extend", "explanation": "Extend means to make something longer or larger."},
    {"type": "tf", "prompt": "You maintain your car when you take care of it so that it stays in good condition.", "answer": true, "target": "maintain", "explanation": "Maintain means to keep something in good condition, or at the same level."},
    {"type": "tf", "prompt": "If you shift a chair, you break it into small pieces.", "answer": false, "target": "shift", "explanation": "Shift means to move something, or to change position."},
    {"type": "tf", "prompt": "Prices vary when they are the same everywhere.", "answer": false, "target": "vary", "explanation": "Vary means to be different, or to change."},
    {"type": "tf", "prompt": "If you adjust something, you change it a little so that it works better.", "answer": true, "target": "adjust", "explanation": "Adjust means to change something a little so that it works better."},
    {"type": "tf", "prompt": "When an army advances, it moves backward.", "answer": false, "target": "advance", "explanation": "Advance means to move forward, or to make progress.", "targetType": "verb"},
    {"type": "tf", "prompt": "An approach is a way of dealing with something.", "answer": true, "target": "approach", "explanation": "Approach means a way of dealing with something.", "targetType": "noun"},
    {"type": "tf", "prompt": "A current is water that never moves.", "answer": false, "target": "current", "explanation": "Current means water or air that moves in one direction."}
  ],
  "B2|vocabulary|21|tf|medium": [
    {"type": "tf", "prompt": "To generate electricity means to produce it.", "answer": true, "target": "generate", "explanation": "Generate means to make or produce something, such as power."},
    {"type": "tf", "prompt": "People who preserve old paintings destroy them.", "answer": false, "target": "preserve", "explanation": "Preserve means to keep something safe or in its present state."},
    {"type": "tf", "prompt": "A reduction in price means that the price is lower.", "answer": true, "target": "reduction", "explanation": "Reduction means a fall in the size or amount of something."},
    {"type": "tf", "prompt": "A stable chair is one that moves and falls easily.", "answer": false, "target": "stable", "explanation": "Stable means not likely to change or fall, and firm."},
    {"type": "tf", "prompt": "Animals adapt to the cold when they change so that they can live in cold weather.", "answer": true, "target": "adapt", "explanation": "Adapt means to change so that you can live in a new place or situation."},
    {"type": "tf", "prompt": "If you alter your clothes, you leave them exactly the same.", "answer": false, "target": "alter", "explanation": "Alter means to change."},
    {"type": "tf", "prompt": "Problems arise when they start to happen.", "answer": true, "target": "arise", "explanation": "Arise means to start to happen."},
    {"type": "tf", "prompt": "Something that emerges goes into a place and hides.", "answer": false, "target": "emerge", "explanation": "Emerge means to come out from a place, or to become clear."}
  ],
  "B2|vocabulary|21|tf|hard": [
    {"type": "tf", "prompt": "To reinforce a wall means to make it stronger.", "answer": true, "target": "reinforce", "explanation": "Reinforce means to make something stronger."},
    {"type": "tf", "prompt": "If you retain something, you give it away at once.", "answer": false, "target": "retain", "explanation": "Retain means to keep something."},
    {"type": "tf", "prompt": "Transform means to change something completely.", "answer": true, "target": "transform", "explanation": "Transform means to change something completely."},
    {"type": "tf", "prompt": "If you trigger an event, you stop it from happening.", "answer": false, "target": "trigger", "explanation": "Trigger means to make something start to happen."},
    {"type": "tf", "prompt": "Workers who accomplish a task fail to finish it.", "answer": false, "target": "accomplish", "explanation": "Accomplish means to succeed in doing something."},
    {"type": "tf", "prompt": "A person who is dependent on others needs them for help.", "answer": true, "target": "dependent", "explanation": "Dependent means needing someone or something for help or support."},
    {"type": "tf", "prompt": "Enhance means to make something worse.", "answer": false, "target": "enhance", "explanation": "Enhance means to make something better."},
    {"type": "tf", "prompt": "When you fulfill a promise, you do what you said you would do.", "answer": true, "target": "fulfill", "explanation": "Fulfill means to do what is needed, or to make a wish or plan come true."}
  ],
  "B2|vocabulary|21|tf|veryhard": [
    {"type": "tf", "prompt": "To unite means to join together as one group.", "answer": true, "target": "unite", "explanation": "Unite means to join together as one group."},
    {"type": "tf", "prompt": "Variation means that something is exactly the same as before.", "answer": false, "target": "variation", "explanation": "Variation means a difference or a change in amount or level."},
    {"type": "tf", "prompt": "When you incorporate an idea, you include it as a part of a plan.", "answer": true, "target": "incorporate", "explanation": "Incorporate means to include something as a part of something bigger."},
    {"type": "tf", "prompt": "If you modify something, you leave it exactly the same.", "answer": false, "target": "modify", "explanation": "Modify means to change something a little."},
    {"type": "tf", "prompt": "Something that stimulates the brain makes it more active.", "answer": true, "target": "stimulate", "explanation": "Stimulate means to make something more active."},
    {"type": "tf", "prompt": "A tendency is a rule that nobody can break.", "answer": false, "target": "tendency", "explanation": "Tendency means a way that someone or something often behaves."},
    {"type": "tf", "prompt": "A transition is the change from one stage to another.", "answer": true, "target": "transition", "explanation": "Transition means the change from one state to another."},
    {"type": "tf", "prompt": "Ultimate goals are the first small steps on the way.", "answer": false, "target": "ultimate", "explanation": "Ultimate means final, or the best or greatest of its kind."}
  ],
  "B2|vocabulary|21|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "decrease", "right": "to become smaller in number, like a crowd that goes home", "type": "verb"}, {"left": "extend", "right": "to make a road longer"}, {"left": "adjust", "right": "to change a mirror or a seat a little so that it is right"}, {"left": "shift", "right": "to move a box to another place"}], "explanation": "The city will extend the road, so drivers must shift their cars and adjust their route until the delays decrease."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "decline", "right": "to become worse, like the quality of a shop", "type": "verb"}, {"left": "maintain", "right": "to take care of a car so that it keeps working"}, {"left": "vary", "right": "to be different, like the weather from day to day"}, {"left": "advance", "right": "to move forward, such as an army", "type": "verb"}], "explanation": "The town will maintain its old buildings, even if the number of visitors continues to decline and tastes vary, but its business must advance."}
  ],
  "B2|vocabulary|21|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "expansion", "right": "the act of becoming bigger, like a growing city"}, {"left": "generate", "right": "to make power, such as with the wind"}, {"left": "adapt", "right": "to change so that you can live in a new place"}, {"left": "reduction", "right": "a fall in the price or in the size"}], "explanation": "The expansion of the factory will generate new jobs, and workers will adapt to the new work, with a reduction in costs."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "extension", "right": "a new part that you add to make a house bigger"}, {"left": "preserve", "right": "to keep old things safe, like a museum"}, {"left": "stable", "right": "firm, not likely to fall or change"}, {"left": "alter", "right": "to change a little, like the length of a coat"}], "explanation": "We will alter the plan for the extension, but we want to preserve the stable walls."}
  ],
  "B2|vocabulary|21|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "innovation", "right": "something new that is made, such as a new kind of phone"}, {"left": "ongoing", "right": "not finished yet, and still going on"}, {"left": "accomplish", "right": "to succeed in doing a hard task"}, {"left": "retain", "right": "to hold on to something that you have"}], "explanation": "The ongoing innovation will help the company accomplish its aims and retain its customers."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "reinforce", "right": "to make a wall or a team stronger"}, {"left": "transform", "right": "to turn something into something very different, like a house into a shop"}, {"left": "trigger", "right": "to make something start, like a loud noise that wakes a baby"}, {"left": "dependent", "right": "not able to manage without help"}], "explanation": "A new rule can trigger a change that will transform a school, and we must reinforce help for students who are dependent on it."}
  ],
  "B2|vocabulary|21|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "unfold", "right": "to happen slowly, like a story"}, {"left": "unite", "right": "to join forces, like two teams that become one"}, {"left": "modify", "right": "to make small changes to something, like a recipe"}, {"left": "tendency", "right": "something that you often do, even if you do not want to"}], "explanation": "As the story unfolds, the two towns unite and modify their old tendency to fight."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "incorporate", "right": "to put something inside a bigger plan"}, {"left": "variation", "right": "a small difference, such as in the weather"}, {"left": "stimulate", "right": "to make something more lively, like a game for the brain"}, {"left": "transition", "right": "the change from one place or stage to another"}], "explanation": "During the transition to the new schedule, the school will incorporate one small variation to stimulate the students."}
  ]
});
