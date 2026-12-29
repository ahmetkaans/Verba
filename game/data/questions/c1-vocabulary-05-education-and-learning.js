/* Questions: C1 Vocabulary, theme 5 Education and Learning (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|5|mc|easy": [
    {"type": "mc", "prompt": "Before he became a writer, Tom had a short ___ as a math teacher.", "options": ["spell", "absence", "attendance", "literacy"], "explanation": "A spell is a period of time doing something."},
    {"type": "mc", "prompt": "Every morning the ___ of our school stands at the front door and welcomes us.", "options": ["principal", "absence", "literacy", "correction"], "explanation": "The principal is the head of a school."},
    {"type": "mc", "prompt": "During her ___, another teacher took care of the class.", "options": ["absence", "academy", "principal", "equation"], "explanation": "Her absence means that she was not there."},
    {"type": "mc", "prompt": "At sixteen, Ken joined a famous music ___ to learn the piano.", "options": ["academy", "tuition", "spell", "reasoning"], "explanation": "An academy trains people in a special skill."},
    {"type": "mc", "prompt": "To find the area of a circle, you need to know the right ___.", "options": ["formula", "academy", "principal", "spell"], "explanation": "A formula shows how to work something out."},
    {"type": "mc", "prompt": "With the ___ of her teacher, Maria chose the courses that suited her best.", "options": ["guidance", "absence", "freshman", "equation"], "explanation": "Guidance is help in deciding what to do."},
    {"type": "mc", "prompt": "As a young teacher, I had a ___ who gave me advice every week.", "options": ["mentor", "formula", "spell", "correction"], "explanation": "A mentor shares what they know with a newer person."},
    {"type": "mc", "prompt": "Many students work in the evenings so that they can pay their ___.", "options": ["tuition", "guidance", "module", "correction"], "explanation": "Tuition is the money that you pay to be taught."}
  ],
  "C1|vocabulary|5|mc|medium": [
    {"type": "mc", "prompt": "Our students all went to the gym for the morning ___, where the principal spoke.", "options": ["assembly", "equation", "literacy", "tuition"], "explanation": "A school meeting for everyone is an assembly."},
    {"type": "mc", "prompt": "Good grades alone do not guarantee ___ to a top university.", "options": ["admission", "assembly", "sophomore", "module"], "explanation": "Admission means being accepted as a student."},
    {"type": "mc", "prompt": "To solve the ___, you have to find the value of x.", "options": ["equation", "sophomore", "excellence", "attendance"], "explanation": "An equation has two equal sides."},
    {"type": "mc", "prompt": "My aunt learned to read at three and has had a ___ love of books ever since.", "options": ["lifelong", "mathematical", "theoretical", "preliminary"], "explanation": "A lifelong interest stays with you all your life."},
    {"type": "mc", "prompt": "Last year the college gave her a prize for ___ in teaching.", "options": ["excellence", "module", "admission", "correction"], "explanation": "Excellence means doing something extremely well."},
    {"type": "mc", "prompt": "Evening classes help adults with basic ___, so they can read signs and fill out forms.", "options": ["literacy", "excellence", "assembly", "admission"], "explanation": "Literacy is about reading and writing."},
    {"type": "mc", "prompt": "He finished his first year last spring, so now he is a college ___.", "options": ["sophomore", "assembly", "admission", "formula"], "explanation": "A student in the second year is a sophomore."},
    {"type": "mc", "prompt": "Our course has six parts, and each ___ ends with a short test.", "options": ["module", "sophomore", "literacy", "reasoning"], "explanation": "A module is one part of a course."}
  ],
  "C1|vocabulary|5|mc|hard": [
    {"type": "mc", "prompt": "My uncle is a serious ___ who reads and writes about big ideas all day.", "options": ["intellectual", "reasoning", "formula", "methodology"], "explanation": "An intellectual spends much time on ideas."},
    {"type": "mc", "prompt": "These are only ___ results, and the final ones will come next month.", "options": ["preliminary", "lifelong", "permanent", "coastal"], "explanation": "Preliminary results come before the final ones."},
    {"type": "mc", "prompt": "More than two thousand years ago, this ___ taught young people by asking questions.", "options": ["philosopher", "transcript", "module", "analogy"], "explanation": "A philosopher asks deep questions."},
    {"type": "mc", "prompt": "When I applied, they asked for an official ___ that listed all my grades.", "options": ["transcript", "supervision", "equation", "methodology"], "explanation": "A transcript records your courses and grades."},
    {"type": "mc", "prompt": "She has great ___ talent and can work with huge numbers in her head.", "options": ["mathematical", "preliminary", "artistic", "coastal"], "explanation": "Mathematical talent is talent with numbers."},
    {"type": "mc", "prompt": "I agree with your answer, but I cannot follow the ___ that led you to it.", "options": ["reasoning", "transcript", "freshman", "module"], "explanation": "Reasoning is the chain of thought behind an answer."},
    {"type": "mc", "prompt": "It took me weeks to ___ the idea, but now I understand it well.", "options": ["grasp", "enroll", "enrich", "attain"], "explanation": "To grasp an idea is to understand it.", "targetType": "verb"},
    {"type": "mc", "prompt": "Young drivers must practice under the ___ of an adult.", "options": ["supervision", "reasoning", "tuition", "methodology"], "explanation": "Under supervision means that someone is watching."}
  ],
  "C1|vocabulary|5|mc|veryhard": [
    {"type": "mc", "prompt": "His knowledge of swimming is purely ___: he has read about it but never tried.", "options": ["theoretical", "lifelong", "practical", "coastal"], "explanation": "Theoretical knowledge does not come from practice."},
    {"type": "mc", "prompt": "To explain how the heart works, our teacher used the ___ of a water pump.", "options": ["analogy", "realization", "competence", "reasoning"], "explanation": "An analogy compares two things to make one clear."},
    {"type": "mc", "prompt": "With hard work, most students can ___ a high level of English.", "options": ["attain", "devise", "instruct", "grasp"], "explanation": "To attain a level is to reach it."},
    {"type": "mc", "prompt": "I sometimes sit by the window and ___ what I will do after college.", "options": ["contemplate", "attain", "enrich", "supervise"], "explanation": "To contemplate is to think about something at length."},
    {"type": "mc", "prompt": "Tom felt sick at the sudden ___ that he had studied the wrong chapter.", "options": ["realization", "competence", "educator", "supervision"], "explanation": "A realization is the moment when you understand something."},
    {"type": "mc", "prompt": "Our teachers had to ___ a new way to test speaking skills.", "options": ["devise", "attain", "enroll", "enrich"], "explanation": "To devise a way is to think it up."},
    {"type": "mc", "prompt": "Nobody doubts her ___ as a teacher, because her classes learn so much.", "options": ["competence", "realization", "analogy", "equation"], "explanation": "Competence is the ability to do a job well."},
    {"type": "mc", "prompt": "Reading books from other countries can ___ your view of the world.", "options": ["enrich", "devise", "supervise", "grasp"], "explanation": "To enrich your view is to make it fuller."}
  ],
  "C1|vocabulary|5|fill|easy": [
    {"type": "fill", "before": "My teacher made one small ", "after": " in red pen next to my spelling mistake.", "answer": "correction", "bank": ["correction", "principal", "academy"], "explanation": "A correction shows the right form."},
    {"type": "fill", "before": "Our school takes ", "after": " every morning to see which students are there.", "answer": "attendance", "bank": ["attendance", "academy", "freshman"], "explanation": "To take attendance is to check who is present."},
    {"type": "fill", "before": "This is my first year at college, so I am still a ", "after": ".", "answer": "freshman", "bank": ["freshman", "formula", "correction"], "explanation": "A student in the first year is called a freshman."},
    {"type": "fill", "before": "After a short ", "after": " of bad grades, Ali started to study harder.", "answer": "spell", "bank": ["spell", "formula", "principal"], "explanation": "Here, a spell means a short time."},
    {"type": "fill", "before": "Students who seriously break the rules must go to see the ", "after": ".", "answer": "principal", "bank": ["principal", "spell", "tuition"], "explanation": "The principal deals with serious problems at school."},
    {"type": "fill", "before": "Please send a note to explain your child's ", "after": " from class on Monday.", "answer": "absence", "bank": ["absence", "academy", "tuition"], "explanation": "A parent explains why the child was not in class."},
    {"type": "fill", "before": "He wants to be a police officer, so he is training at the police ", "after": ".", "answer": "academy", "bank": ["academy", "absence", "spell"], "explanation": "Police officers learn their job at an academy."},
    {"type": "fill", "before": "Water has a simple chemical ", "after": " that every student learns.", "answer": "formula", "bank": ["formula", "freshman", "attendance"], "explanation": "The formula for water is H2O."}
  ],
  "C1|vocabulary|5|fill|medium": [
    {"type": "fill", "before": "Our new coach will ", "after": " the players on how to warm up before a game.", "answer": "instruct", "bank": ["instruct", "contemplate", "devise"], "explanation": "To instruct people is to tell them how to do something."},
    {"type": "fill", "before": "Two adults must ", "after": " the children while they use the science equipment.", "answer": "supervise", "bank": ["supervise", "enroll", "enrich"], "explanation": "To supervise is to watch and keep control."},
    {"type": "fill", "before": "You should ", "after": " in the art class early, because places fill up fast.", "answer": "enroll", "bank": ["enroll", "instruct", "grasp"], "explanation": "To enroll is to sign up for a course."},
    {"type": "fill", "before": "On Friday the principal announced the winners at the school ", "after": ".", "answer": "assembly", "bank": ["assembly", "literacy", "module"], "explanation": "Schools often share news at an assembly."},
    {"type": "fill", "before": "She sent her form in May and is still waiting for ", "after": " to the law program.", "answer": "admission", "bank": ["admission", "excellence", "sophomore"], "explanation": "You need admission before you can begin to study."},
    {"type": "fill", "before": "x + 2 = 5 is a very simple ", "after": ".", "answer": "equation", "bank": ["equation", "sophomore", "literacy"], "explanation": "Two sides that are equal make an equation."},
    {"type": "fill", "before": "They met in kindergarten and became ", "after": " friends.", "answer": "lifelong", "bank": ["lifelong", "mathematical", "preliminary"], "explanation": "Lifelong friends stay friends for all their lives."},
    {"type": "fill", "before": "This school is famous for academic ", "after": ", and many of its students go to top universities.", "answer": "excellence", "bank": ["excellence", "assembly", "equation"], "explanation": "A high standard of study is academic excellence."}
  ],
  "C1|vocabulary|5|fill|hard": [
    {"type": "fill", "before": "Finishing college at fifty was a great ", "after": ", and her family was very proud.", "answer": "accomplishment", "bank": ["accomplishment", "supervision", "reasoning", "admission"], "explanation": "An accomplishment is something hard that you achieve."},
    {"type": "fill", "before": "The ", "after": " is in charge of all the schools in our district.", "answer": "superintendent", "bank": ["superintendent", "philosopher", "transcript", "freshman"], "explanation": "One person above the principals is the superintendent."},
    {"type": "fill", "before": "She is more of an ", "after": " than an athlete and spends her evenings with books.", "answer": "intellectual", "bank": ["intellectual", "assembly", "analogy", "attendance"], "explanation": "An intellectual enjoys thinking about serious ideas."},
    {"type": "fill", "before": "After some ", "after": " talks, the two schools agreed to work together.", "answer": "preliminary", "bank": ["preliminary", "mathematical", "lifelong", "medieval"], "explanation": "Preliminary talks prepare the way for an agreement."},
    {"type": "fill", "before": "The ancient ", "after": " wrote about what makes a good life and how people should behave.", "answer": "philosopher", "bank": ["philosopher", "transcript", "analogy", "attendance"], "explanation": "A philosopher studies questions about what makes a good life."},
    {"type": "fill", "before": "My ", "after": " shows that I passed every course last year.", "answer": "transcript", "bank": ["transcript", "philosopher", "supervision", "superintendent"], "explanation": "The official list of grades is a transcript."},
    {"type": "fill", "before": "This problem looks simple, but it needs careful ", "after": " thinking.", "answer": "mathematical", "bank": ["mathematical", "lifelong", "medieval", "coastal"], "explanation": "Thinking with numbers is mathematical thinking."},
    {"type": "fill", "before": "Her ", "after": " was clear: a smaller class would give each child more time.", "answer": "reasoning", "bank": ["reasoning", "transcript", "sophomore", "formula"], "explanation": "Her reasoning explains why she decided this."}
  ],
  "C1|vocabulary|5|fill|veryhard": [
    {"type": "fill", "before": "As an ", "after": ", she cares more about how children think than about their test scores.", "answer": "educator", "bank": ["educator", "analogy", "admission", "assembly"], "explanation": "An educator is a professional teacher."},
    {"type": "fill", "before": "Experts did not trust the study because its ", "after": " was weak and only five students took part.", "answer": "methodology", "bank": ["methodology", "educator", "transcript", "tuition"], "explanation": "The methodology is the way that a study is done."},
    {"type": "fill", "before": "This course is very ", "after": ", with hardly any practical work.", "answer": "theoretical", "bank": ["theoretical", "practical", "medieval", "coastal"], "explanation": "A theoretical course deals with ideas."},
    {"type": "fill", "before": "In her book, she draws an ", "after": " between a school and a garden, where each child is a plant.", "answer": "analogy", "bank": ["analogy", "admission", "accomplishment", "educator"], "explanation": "To draw an analogy is to compare two things."},
    {"type": "fill", "before": "She trained for years to ", "after": " her goal of becoming a professor.", "answer": "attain", "bank": ["attain", "supervise", "enrich", "devise"], "explanation": "You attain a goal when you reach it."},
    {"type": "fill", "before": "Before he decided what to study, Ali took a week to ", "after": " his future.", "answer": "contemplate", "bank": ["contemplate", "attain", "supervise", "enrich"], "explanation": "He needed time to think carefully."},
    {"type": "fill", "before": "Slowly came the ", "after": " that learning a language takes far more than learning lists of words.", "answer": "realization", "bank": ["realization", "analogy", "competence", "attendance"], "explanation": "The learner slowly began to understand this."},
    {"type": "fill", "before": "Our team must ", "after": " a plan to help students who miss many classes.", "answer": "devise", "bank": ["devise", "enroll", "attain", "instruct"], "explanation": "New plans have to be thought up."}
  ],
  "C1|vocabulary|5|tf|easy": [
    {"type": "tf", "prompt": "If students need guidance, a good teacher can offer them advice.", "answer": true, "target": "guidance", "explanation": "Guidance and advice help people decide."},
    {"type": "tf", "prompt": "A mentor is a child who has just started elementary school.", "answer": false, "target": "mentor", "explanation": "A mentor is an experienced person who helps others."},
    {"type": "tf", "prompt": "When you pay tuition, you pay money to be taught.", "answer": true, "target": "tuition", "explanation": "Colleges and private teachers charge tuition."},
    {"type": "tf", "prompt": "Teachers make a correction to turn a right answer into a wrong one.", "answer": false, "target": "correction", "explanation": "A correction puts a mistake right."},
    {"type": "tf", "prompt": "Good attendance means that a student is usually in class.", "answer": true, "target": "attendance", "explanation": "It shows that the student comes regularly."},
    {"type": "tf", "prompt": "A freshman is a teacher who will soon retire.", "answer": false, "target": "freshman", "explanation": "A freshman is in the first year of study."},
    {"type": "tf", "prompt": "Someone who had a short spell as a waiter did that job for many years.", "answer": false, "target": "spell", "explanation": "A spell is only a limited time."},
    {"type": "tf", "prompt": "Parents can speak to the principal about a problem at school.", "answer": true, "target": "principal", "explanation": "The principal is responsible for the whole school."}
  ],
  "C1|vocabulary|5|tf|medium": [
    {"type": "tf", "prompt": "Literacy includes the ability to read and write.", "answer": true, "target": "literacy", "explanation": "These two skills are the basis of literacy."},
    {"type": "tf", "prompt": "A sophomore is a student in the first year of college.", "answer": false, "target": "sophomore", "explanation": "A sophomore is in the second year."},
    {"type": "tf", "prompt": "Each module is one separate part of a longer course.", "answer": true, "target": "module", "explanation": "Several modules make up the course."},
    {"type": "tf", "prompt": "If you instruct someone, you ask them to teach you.", "answer": false, "target": "instruct", "explanation": "The person who instructs is the one who teaches."},
    {"type": "tf", "prompt": "People who supervise an exam make sure that the rules are followed.", "answer": true, "target": "supervise", "explanation": "They keep an eye on the students."},
    {"type": "tf", "prompt": "When you enroll in a course, you leave it before the end.", "answer": false, "target": "enroll", "explanation": "To enroll is to join a course."},
    {"type": "tf", "prompt": "At a school assembly, each student takes a test alone.", "answer": false, "target": "assembly", "explanation": "An assembly brings many people together."},
    {"type": "tf", "prompt": "If a college refuses you admission, you cannot study there.", "answer": true, "target": "admission", "explanation": "Without admission you cannot join the college."}
  ],
  "C1|vocabulary|5|tf|hard": [
    {"type": "tf", "prompt": "If you grasp a new idea, it remains a complete mystery to you.", "answer": false, "target": "grasp", "explanation": "To grasp an idea is to understand it well.", "targetType": "verb"},
    {"type": "tf", "prompt": "In a science lab, children usually work under the supervision of a teacher.", "answer": true, "target": "supervision", "explanation": "The teacher watches to keep them safe."},
    {"type": "tf", "prompt": "An accomplishment is a plan that still waits for someone to start it.", "answer": false, "target": "accomplishment", "explanation": "It is something that you have already done well."},
    {"type": "tf", "prompt": "Students who help to clean classrooms are called superintendents.", "answer": false, "target": "superintendent", "explanation": "A superintendent manages schools."},
    {"type": "tf", "prompt": "An intellectual enjoys thinking about and discussing serious ideas.", "answer": true, "target": "intellectual", "explanation": "Ideas are central to an intellectual."},
    {"type": "tf", "prompt": "The last and complete report is called the preliminary one.", "answer": false, "target": "preliminary", "explanation": "Preliminary means coming first, before the final one."},
    {"type": "tf", "prompt": "Someone who writes books about how we know things may be called a philosopher.", "answer": true, "target": "philosopher", "explanation": "Knowledge is one of the great topics of philosophers."},
    {"type": "tf", "prompt": "Your school transcript can show which courses you have passed.", "answer": true, "target": "transcript", "explanation": "It is a record of your studies."}
  ],
  "C1|vocabulary|5|tf|veryhard": [
    {"type": "tf", "prompt": "A nurse who does every task correctly shows competence.", "answer": true, "target": "competence", "explanation": "Doing a job well shows the ability to do it."},
    {"type": "tf", "prompt": "To enrich a lesson is to take the interesting parts out of it.", "answer": false, "target": "enrich", "explanation": "To enrich it is to add something good."},
    {"type": "tf", "prompt": "People who build school buildings are called educators.", "answer": false, "target": "educator", "explanation": "An educator teaches people."},
    {"type": "tf", "prompt": "A report on a study usually explains the methodology that was used.", "answer": true, "target": "methodology", "explanation": "Readers need to know how the work was done."},
    {"type": "tf", "prompt": "Theoretical knowledge comes mainly from doing things with your hands.", "answer": false, "target": "theoretical", "explanation": "That is practical knowledge."},
    {"type": "tf", "prompt": "The sentence \"The brain is like a computer\" is an example of an analogy.", "answer": true, "target": "analogy", "explanation": "It compares one thing with another."},
    {"type": "tf", "prompt": "If you attain a goal, you give up just before reaching it.", "answer": false, "target": "attain", "explanation": "To attain it is to reach it."},
    {"type": "tf", "prompt": "If you contemplate a question, you may sit and think about it for a long while.", "answer": true, "target": "contemplate", "explanation": "This word describes slow, careful thought."}
  ],
  "C1|vocabulary|5|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "absence", "right": "not being where you are expected to be"}, {"left": "academy", "right": "a special school for music, art or the police"}, {"left": "formula", "right": "a short rule that you use to work out an answer"}, {"left": "mentor", "right": "an older worker who helps a new one learn"}], "explanation": "My mentor at the math academy explains every formula slowly. She noticed my absence at once and called me."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "guidance", "right": "help that shows you which way to go"}, {"left": "tuition", "right": "what colleges charge for their classes"}, {"left": "correction", "right": "the red mark that puts your mistake right"}, {"left": "attendance", "right": "how often a student comes to class"}], "explanation": "Students who pay tuition expect good guidance. Our teacher checks attendance and writes each correction with care."}
  ],
  "C1|vocabulary|5|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "equation", "right": "x + 4 = 9, for example"}, {"left": "lifelong", "right": "describes a habit that you keep until you die"}, {"left": "sophomore", "right": "a student who has one year of college behind them"}, {"left": "instruct", "right": "to show someone how to do a task"}], "explanation": "Every sophomore has to solve this equation. Our teacher has a lifelong love of math and likes to instruct us slowly."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "excellence", "right": "the highest quality in your work"}, {"left": "literacy", "right": "knowing how to use written language"}, {"left": "module", "right": "one unit of a longer course"}, {"left": "supervise", "right": "to be in charge while others work"}], "explanation": "Our school aims for excellence in literacy. Older students supervise the young ones during the reading module."}
  ],
  "C1|vocabulary|5|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "mathematical", "right": "describes skill with numbers and shapes"}, {"left": "grasp", "right": "to get a full idea of something", "type": "verb"}, {"left": "superintendent", "right": "the boss of the school principals in a district"}, {"left": "preliminary", "right": "describes a first test before the real one"}], "explanation": "At a preliminary meeting, the superintendent showed us some mathematical results. It took us a while to grasp why they mattered."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "reasoning", "right": "the steps of thought behind a choice"}, {"left": "supervision", "right": "keeping an eye on someone who is working"}, {"left": "accomplishment", "right": "running your first marathon, for example"}, {"left": "intellectual", "right": "someone who lives for books and serious talk"}], "explanation": "Under the supervision of a known intellectual, I improved my reasoning. Finishing that long essay was a real accomplishment."}
  ],
  "C1|vocabulary|5|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "realization", "right": "the moment when you suddenly see the truth"}, {"left": "devise", "right": "to think up a clever new method"}, {"left": "educator", "right": "a professional who works in teaching"}, {"left": "theoretical", "right": "describes what you know from books only"}], "explanation": "We came to the realization that our plan was too theoretical. Then an experienced educator helped us devise a better one."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "competence", "right": "being good enough to do a job properly"}, {"left": "enrich", "right": "to make an experience fuller and better"}, {"left": "methodology", "right": "the system that a researcher follows"}, {"left": "analogy", "right": "saying that the heart is like a pump"}], "explanation": "Time abroad can enrich a teacher's lessons and build competence. My professor used the analogy of a recipe to explain research methodology."}
  ]
});
