/* Questions: B2 Vocabulary, theme 15 Technology and Computers (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B2|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B2|vocabulary|15|mc|easy": [
    {"type": "mc", "prompt": "Three people sat inside the ___ as it carried them into space.", "options": ["rocket", "console", "database", "data"], "explanation": "A tall vehicle that flies into space is a rocket."},
    {"type": "mc", "prompt": "From space, the ___ sends pictures of the weather back to the Earth every hour.", "options": ["satellite", "circuit", "info", "cable"], "explanation": "A machine that goes around the Earth is a satellite."},
    {"type": "mc", "prompt": "My brother connected the new game ___ to the TV and started to play.", "options": ["console", "AI", "database", "signal"], "explanation": "A machine for playing video games on a TV is a console."},
    {"type": "mc", "prompt": "On the website, you can find all the ___ about the opening hours of the museum.", "options": ["info", "monitor", "rocket", "program"], "explanation": "Facts about something are info."},
    {"type": "mc", "prompt": "To open your account, you must type your secret ___ on the screen.", "options": ["password", "motor", "rocket", "website"], "explanation": "A secret word that opens an account is a password."},
    {"type": "mc", "prompt": "She works all day on the computer, and the ___ on her desk is very large.", "options": ["monitor", "info", "rocket", "button"], "explanation": "A screen that shows pictures from a computer is a monitor.", "targetType": "noun"},
    {"type": "mc", "prompt": "When you press the button, the ___ inside the toy car starts to turn the wheels.", "options": ["motor", "circuit", "info", "network"], "explanation": "The part that makes a machine move is a motor.", "targetType": "noun"},
    {"type": "mc", "prompt": "If the wire is broken, electricity cannot flow through the ___ and the lamp stays dark.", "options": ["circuit", "electronics", "AI", "tool"], "explanation": "A closed path for electricity is a circuit."}
  ],
  "B2|vocabulary|15|mc|medium": [
    {"type": "mc", "prompt": "The names of all the library books are kept in a computer ___, so staff can find them fast.", "options": ["database", "AI", "console", "cable"], "explanation": "A large store of information on a computer is a database."},
    {"type": "mc", "prompt": "Please ___ the old photos from your phone, because the memory is full.", "options": ["delete", "install", "transmit", "update"], "explanation": "To remove something from a computer is to delete it."},
    {"type": "mc", "prompt": "If the ___ is wrong, the program gives a wrong answer.", "options": ["input", "satellite", "motor", "phone"], "explanation": "Information that you put into a computer is input."},
    {"type": "mc", "prompt": "Many companies now use a new kind of ___ to answer simple questions from customers.", "options": ["AI", "monitor", "password", "button"], "explanation": "A computer program that can learn is AI."},
    {"type": "mc", "prompt": "Before you can play the game, you must ___ it on your computer.", "options": ["install", "convert", "delete", "search"], "explanation": "To put a program in place is to install it."},
    {"type": "mc", "prompt": "This shop sells phones, cameras and other ___, and it also repairs them.", "options": ["electronics", "mechanic", "password", "keyboard"], "explanation": "Devices that use small electric parts are electronics."},
    {"type": "mc", "prompt": "My car makes a strange noise, so I will take it to the ___ tomorrow.", "options": ["mechanic", "electronics", "monitor", "system"], "explanation": "A person who repairs cars is a mechanic."},
    {"type": "mc", "prompt": "Since the engineer replaced one broken ___ inside the machine, it has worked well again.", "options": ["component", "mechanic", "satellite", "keyboard"], "explanation": "One part of a machine is a component."}
  ],
  "B2|vocabulary|15|mc|hard": [
    {"type": "mc", "prompt": "Before you send the document, check the ___ of the text, such as the size of the letters.", "options": ["format", "infrastructure", "input", "network"], "explanation": "The way that information is arranged is its format."},
    {"type": "mc", "prompt": "To find the word quickly, look in the ___ at the back of the book.", "options": ["index", "component", "mechanism", "engine"], "explanation": "A list of subjects at the end of a book is an index."},
    {"type": "mc", "prompt": "Inside the old clock, a small ___ with many wheels moves the hands.", "options": ["mechanism", "format", "database", "program"], "explanation": "A set of moving parts that does a job is a mechanism."},
    {"type": "mc", "prompt": "The ___ of this hall is five hundred people, so it cannot hold more.", "options": ["capacity", "index", "installation", "tool"], "explanation": "The largest amount that a place can hold is its capacity."},
    {"type": "mc", "prompt": "The ___ of the new heating system has taken two days, and the workers are cleaning up.", "options": ["installation", "index", "infrastructure", "computer"], "explanation": "The act of putting a system in place is installation."},
    {"type": "mc", "prompt": "Press the green button to ___ the alarm before you leave the house.", "options": ["activate", "convert", "integrate", "download"], "explanation": "To make a system start working is to activate it."},
    {"type": "mc", "prompt": "You can ___ this old photo into a new file that is easier to send by email.", "options": ["convert", "activate", "integrate", "connect"], "explanation": "To change something into another form is to convert it."},
    {"type": "mc", "prompt": "My sister has started a ___ course because she wants to build her own games for the phone.", "options": ["programming", "satellite", "signal", "component"], "explanation": "Writing instructions for a computer is programming."}
  ],
  "B2|vocabulary|15|mc|veryhard": [
    {"type": "mc", "prompt": "Good roads, bridges and power lines are part of the ___ that a country needs to grow.", "options": ["infrastructure", "capacity", "installation", "machine"], "explanation": "The basic systems of a country are its infrastructure."},
    {"type": "mc", "prompt": "If you want your money back, you must ___ a complaint at the office before Friday.", "options": ["file", "activate", "convert", "update"], "explanation": "To hand in a paper in an official way is to file it."},
    {"type": "mc", "prompt": "Our company wants to ___ its old computers with the new network, so they work together.", "options": ["integrate", "file", "transmit", "design"], "explanation": "To combine things so that they work together is to integrate them."},
    {"type": "mc", "prompt": "These flowers on the table are ___, and they are made of plastic.", "options": ["artificial", "material", "mechanical", "smart"], "explanation": "Not natural, but made by people, is artificial."},
    {"type": "mc", "prompt": "My old clock is ___, so it works with wheels and not with a battery.", "options": ["mechanical", "artificial", "material", "fast"], "explanation": "Worked by moving parts is mechanical."},
    {"type": "mc", "prompt": "Many people think that happiness is more important than ___ things such as money and cars.", "options": ["material", "technological", "virtual", "digital"], "explanation": "Connected with real things such as money is material."},
    {"type": "mc", "prompt": "Next month, the tower will ___ the radio signal to all the houses in the valley.", "options": ["transmit", "activate", "convert", "copy"], "explanation": "To send out a signal is to transmit it."},
    {"type": "mc", "prompt": "Thanks to fast ___ change, phones have become much smaller than they used to be.", "options": ["technological", "mechanical", "virtual", "advanced"], "explanation": "Connected with new machines from science is technological."}
  ],
  "B2|vocabulary|15|fill|easy": [
    {"type": "fill", "before": "Scientists built a huge ", "after": "  to send a small robot to the moon.", "answer": "rocket", "bank": ["rocket", "capacity", "circuit"], "explanation": "A tall vehicle that flies into space is a rocket."},
    {"type": "fill", "before": "TV programs from other countries arrive through a ", "after": "  high above the Earth.", "answer": "satellite", "bank": ["satellite", "console", "tank"], "explanation": "A machine that goes around the Earth is a satellite."},
    {"type": "fill", "before": "Dad bought a new ", "after": "  , so we can play games on the big TV.", "answer": "console", "bank": ["console", "mechanic", "rocket"], "explanation": "A machine for video games is a console."},
    {"type": "fill", "before": "Please send me the ", "after": "  about the price of the trip.", "answer": "info", "bank": ["info", "circuit", "password"], "explanation": "Facts about something are info."},
    {"type": "fill", "before": "I forgot my ", "after": "  , so I could not open my email.", "answer": "password", "bank": ["password", "console", "mechanic"], "explanation": "A secret word that opens an account is a password."},
    {"type": "fill", "before": "In the hospital, the doctor watched the ", "after": "  to see how fast the heart was beating.", "answer": "monitor", "bank": ["monitor", "input", "mechanism"], "explanation": "A screen that shows information is a monitor.", "targetType": "noun"},
    {"type": "fill", "before": "Our washing machine stopped because the ", "after": "  inside it was too hot.", "answer": "motor", "bank": ["motor", "programming", "satellite"], "explanation": "The part that makes a machine move is a motor.", "targetType": "noun"},
    {"type": "fill", "before": "Yesterday, the worker fixed the ", "after": "  so the lights in the kitchen could work again.", "answer": "circuit", "bank": ["circuit", "database", "infrastructure"], "explanation": "A closed path for electricity is a circuit."}
  ],
  "B2|vocabulary|15|fill|medium": [
    {"type": "fill", "before": "Banks store the details of their customers in a large ", "after": "  on their computers.", "answer": "database", "bank": ["database", "AI", "installation"], "explanation": "A large store of information is a database."},
    {"type": "fill", "before": "If you ", "after": "  the message by mistake, it can be hard to get it back.", "answer": "delete", "bank": ["delete", "file", "install"], "explanation": "To remove a message is to delete it."},
    {"type": "fill", "before": "Type your ", "after": "  into the box, and the program will show the result.", "answer": "input", "bank": ["input", "format", "motor"], "explanation": "Information that you put in is input."},
    {"type": "fill", "before": "Software that uses ", "after": " can learn to find diseases in hospital scans very quickly.", "answer": "AI", "bank": ["AI", "material", "infrastructure"], "explanation": "A program that can learn is AI."},
    {"type": "fill", "before": "Before winter, the company will ", "after": "  new lights in all the classrooms.", "answer": "install", "bank": ["install", "delete", "transmit"], "explanation": "To put a machine in place is to install it."},
    {"type": "fill", "before": "He studied ", "after": "  at university, so he can repair radios and small machines.", "answer": "electronics", "bank": ["electronics", "mechanism", "motor"], "explanation": "The study of small electric parts and devices is electronics."},
    {"type": "fill", "before": "After the accident, the engine and the brakes of the truck were checked by a ", "after": ".", "answer": "mechanic", "bank": ["mechanic", "component", "satellite"], "explanation": "A person who repairs vehicles is a mechanic."},
    {"type": "fill", "before": "My radio did not work because one small ", "after": "  was missing.", "answer": "component", "bank": ["component", "capacity", "info"], "explanation": "One part of a machine is a component."}
  ],
  "B2|vocabulary|15|fill|hard": [
    {"type": "fill", "before": "The picture was saved in a different ", "after": ", so that every phone could open it.", "answer": "format", "bank": ["format", "installation", "programming", "phone"], "explanation": "The way that information is saved is its format."},
    {"type": "fill", "before": "Use the ", "after": "  to see on which page the chapter about space begins.", "answer": "index", "bank": ["index", "component", "programming", "camera"], "explanation": "A list with page numbers is an index."},
    {"type": "fill", "before": "Our front door has a simple ", "after": "  that locks it when you close it.", "answer": "mechanism", "bank": ["mechanism", "capacity", "electronics", "battery"], "explanation": "A set of moving parts is a mechanism."},
    {"type": "fill", "before": "This new battery has a larger ", "after": ", so the phone works for two days.", "answer": "capacity", "bank": ["capacity", "infrastructure", "mechanism", "engine"], "explanation": "The largest amount that something can hold is its capacity."},
    {"type": "fill", "before": "The ", "after": "  of the new lights in the street will start next week.", "answer": "installation", "bank": ["installation", "format", "index", "website"], "explanation": "The act of putting something in place is installation."},
    {"type": "fill", "before": "Your new card cannot be used until you ", "after": " it by calling the number on the paper.", "answer": "activate", "bank": ["activate", "file", "integrate", "build"], "explanation": "To make something start working is to activate it."},
    {"type": "fill", "before": "Next year, the team will ", "after": "  the old garage into a small office for the company.", "answer": "convert", "bank": ["convert", "delete", "install", "control"], "explanation": "To change something into another use is to convert it."},
    {"type": "fill", "before": "He studied ", "after": "  at college, and now he writes code for a bank.", "answer": "programming", "bank": ["programming", "format", "input", "data"], "explanation": "Writing instructions for a computer is programming."}
  ],
  "B2|vocabulary|15|fill|veryhard": [
    {"type": "fill", "before": "Because of the storm, the students used the ", "after": "  classroom on their laptops.", "answer": "virtual", "bank": ["virtual", "material", "technological", "simple"], "explanation": "Made by a computer, but only on a screen, is virtual."},
    {"type": "fill", "before": "Cities spend a lot of money on ", "after": "  , such as bridges, roads and water pipes.", "answer": "infrastructure", "bank": ["infrastructure", "input", "programming", "battery"], "explanation": "The basic systems of a city are its infrastructure."},
    {"type": "fill", "before": "Citizens have until April to ", "after": "  their tax forms with the government.", "answer": "file", "bank": ["file", "delete", "install", "save"], "explanation": "To hand in a paper to an office is to file it."},
    {"type": "fill", "before": "Our new school wants to ", "after": "  students from different countries into one big class.", "answer": "integrate", "bank": ["integrate", "activate", "transmit", "design"], "explanation": "To combine people into one group is to integrate them."},
    {"type": "fill", "before": "This drink tastes of orange because it contains ", "after": "  flavors, not real fruit.", "answer": "artificial", "bank": ["artificial", "mechanical", "technological", "automatic"], "explanation": "Not natural, but made by people, is artificial."},
    {"type": "fill", "before": "My old toy, which is ", "after": ", will only walk if you turn a key.", "answer": "mechanical", "bank": ["mechanical", "artificial", "material", "online"], "explanation": "Worked by moving parts is mechanical."},
    {"type": "fill", "before": "This old radio station can ", "after": "  music across the whole country.", "answer": "transmit", "bank": ["transmit", "file", "integrate", "start"], "explanation": "To send out a signal is to transmit it."},
    {"type": "fill", "before": "Prizes can be ", "after": "  , such as money or a new car, or they can be kind words.", "answer": "material", "bank": ["material", "mechanical", "virtual", "electronic"], "explanation": "Connected with real things such as money is material."}
  ],
  "B2|vocabulary|15|tf|easy": [
    {"type": "tf", "prompt": "People and machines can travel into space in a rocket.", "answer": true, "target": "rocket", "explanation": "A rocket flies into space."},
    {"type": "tf", "prompt": "Each satellite is a small boat that travels across the ocean.", "answer": false, "target": "satellite", "explanation": "A satellite goes around the Earth."},
    {"type": "tf", "prompt": "Every game console is a large store where people buy video games.", "answer": false, "target": "console", "explanation": "A console is a machine for playing games."},
    {"type": "tf", "prompt": "Info is a short word for facts about something.", "answer": true, "target": "info", "explanation": "Info means facts."},
    {"type": "tf", "prompt": "You should tell your password to every friend, so they can use your account.", "answer": false, "target": "password", "explanation": "A password is secret."},
    {"type": "tf", "prompt": "Look at the monitor, and you can see the words and pictures from the computer.", "answer": true, "target": "monitor", "explanation": "A monitor shows pictures from a computer.", "targetType": "noun"},
    {"type": "tf", "prompt": "In a toy car, the motor is the part that makes the wheels turn.", "answer": true, "target": "motor", "explanation": "A motor makes a machine move.", "targetType": "noun"},
    {"type": "tf", "prompt": "In a lamp, the circuit is the glass part that you see on the outside.", "answer": false, "target": "circuit", "explanation": "A circuit is a path for electricity."}
  ],
  "B2|vocabulary|15|tf|medium": [
    {"type": "tf", "prompt": "You can find information easily in a database, which stores a large amount of it.", "answer": true, "target": "database", "explanation": "A database stores information."},
    {"type": "tf", "prompt": "When you delete a file, you make a second copy of it.", "answer": false, "target": "delete", "explanation": "To delete is to remove."},
    {"type": "tf", "prompt": "Input is the information that you put into a computer.", "answer": true, "target": "input", "explanation": "Input is information that you put in."},
    {"type": "tf", "prompt": "Inside a computer, the AI is the part that you can touch, such as the keyboard.", "answer": false, "target": "ai", "explanation": "AI is a program, not a part."},
    {"type": "tf", "prompt": "To install a program means to put it on your computer so that you can use it.", "answer": true, "target": "install", "explanation": "To install is to put in place."},
    {"type": "tf", "prompt": "Chairs and tables are good examples of electronics.", "answer": false, "target": "electronics", "explanation": "Electronics work with electric parts."},
    {"type": "tf", "prompt": "Cars are often repaired by a mechanic, a person who works with machines.", "answer": true, "target": "mechanic", "explanation": "A mechanic repairs machines."},
    {"type": "tf", "prompt": "Every component is a whole machine, such as a car or a phone.", "answer": false, "target": "component", "explanation": "A component is one part."}
  ],
  "B2|vocabulary|15|tf|hard": [
    {"type": "tf", "prompt": "How a document is arranged and shaped on the page is its format.", "answer": true, "target": "format", "explanation": "Format is the way something is arranged."},
    {"type": "tf", "prompt": "At the back of a book, a list that shows where to find each subject is an index.", "answer": true, "target": "index", "explanation": "An index lists subjects with page numbers."},
    {"type": "tf", "prompt": "Every mechanism is a kind of food that you cook in a pot.", "answer": false, "target": "mechanism", "explanation": "A mechanism is a set of moving parts."},
    {"type": "tf", "prompt": "How much water a bottle can hold at most is its capacity.", "answer": true, "target": "capacity", "explanation": "Capacity is the largest amount that something can hold."},
    {"type": "tf", "prompt": "Installation means taking a machine away from a place.", "answer": false, "target": "installation", "explanation": "Installation means putting a machine in place."},
    {"type": "tf", "prompt": "To activate a system means to turn it off so that it stops working.", "answer": false, "target": "activate", "explanation": "To activate is to make something start."},
    {"type": "tf", "prompt": "To convert a file means to change it into another form.", "answer": true, "target": "convert", "explanation": "To convert is to change into another form."},
    {"type": "tf", "prompt": "Programming is the job of repairing the engines of cars.", "answer": false, "target": "programming", "explanation": "Programming is writing instructions for a computer."}
  ],
  "B2|vocabulary|15|tf|veryhard": [
    {"type": "tf", "prompt": "Technological change means that new machines and ideas from science change how we live.", "answer": true, "target": "technological", "explanation": "Technological means connected with new machines."},
    {"type": "tf", "prompt": "A virtual meeting is one in which all the people sit in the same room.", "answer": false, "target": "virtual", "explanation": "A virtual meeting happens on a computer."},
    {"type": "tf", "prompt": "Roads, bridges and power lines belong to the infrastructure of a country.", "answer": true, "target": "infrastructure", "explanation": "Infrastructure means the basic systems of a country."},
    {"type": "tf", "prompt": "To file a report means to throw it away without reading it.", "answer": false, "target": "file", "explanation": "To file is to hand in a paper to an office."},
    {"type": "tf", "prompt": "To integrate two systems means to join them so that they work together.", "answer": true, "target": "integrate", "explanation": "To integrate is to combine so that they work together."},
    {"type": "tf", "prompt": "Artificial flowers are real plants that grow in the garden.", "answer": false, "target": "artificial", "explanation": "Artificial means made by people."},
    {"type": "tf", "prompt": "A mechanical toy works with wheels and moving parts.", "answer": true, "target": "mechanical", "explanation": "Mechanical means worked by moving parts."},
    {"type": "tf", "prompt": "Material things are feelings and ideas, such as love and hope.", "answer": false, "target": "material", "explanation": "Material things are real objects such as money."}
  ],
  "B2|vocabulary|15|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "rocket", "right": "a tall machine with fire at the bottom that takes people or machines into space"}, {"left": "satellite", "right": "a machine that goes around the Earth and sends back pictures"}, {"left": "console", "right": "a box that you connect to a television to play video games"}, {"left": "info", "right": "the facts on a sign at the station, such as the times of trains"}], "explanation": "He used his console to play a game with a rocket and a satellite, and he read the info on the screen."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "password", "right": "a secret word that you must type before you can open your account"}, {"left": "monitor", "right": "a screen on a desk that shows the pictures of a computer", "type": "noun"}, {"left": "motor", "right": "the part inside a fan or a toy car that makes it turn", "type": "noun"}, {"left": "circuit", "right": "the path that an electric current follows, for example inside a small lamp"}], "explanation": "The motor stopped, so the engineer checked the circuit, looked at the monitor and typed his password."}
  ],
  "B2|vocabulary|15|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "database", "right": "a big store of names and numbers on a computer that you can search"}, {"left": "delete", "right": "to remove a photo or a message so that it is gone from your phone"}, {"left": "input", "right": "the words or numbers that you type into a computer"}, {"left": "AI", "right": "a computer program that can learn and answer questions like a person"}], "explanation": "The AI saves your input in a database, but you can delete it later."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "install", "right": "to put a new program on a computer so that it is ready to use"}, {"left": "electronics", "right": "devices such as phones and televisions that have tiny parts inside and use power"}, {"left": "mechanic", "right": "a person who repairs engines in a garage"}, {"left": "component", "right": "one small part that fits into a bigger machine, such as a battery in a phone"}], "explanation": "The mechanic knows a lot about electronics and can install a new component in the car."}
  ],
  "B2|vocabulary|15|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "installation", "right": "the work of putting a new machine or system in its place"}, {"left": "mechanism", "right": "the small moving parts inside a clock that make it work"}, {"left": "activate", "right": "to switch on a system so that it starts to work"}, {"left": "capacity", "right": "how much a bottle or a hall can hold at most"}], "explanation": "After the installation, the workers activate the mechanism and test the capacity of the machine."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "format", "right": "the form in which a document or a file is saved"}, {"left": "index", "right": "a list at the back of a book that tells you on which page to find each subject"}, {"left": "convert", "right": "to change a file into another kind so that another computer can open it"}, {"left": "programming", "right": "the job of making apps and games with code"}], "explanation": "In programming class, we convert the text into a new format and build an index."}
  ],
  "B2|vocabulary|15|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "infrastructure", "right": "roads, power lines and networks that a city needs to work"}, {"left": "transmit", "right": "to send a radio or television signal from one place to another"}, {"left": "technological", "right": "connected with new machines and ideas from science"}, {"left": "virtual", "right": "existing only on a computer screen, as in a game or a meeting online"}], "explanation": "New infrastructure lets towers transmit signals, so technological change now brings virtual meetings to every village."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "file", "right": "to send a complaint to an office so that it is on record"}, {"left": "integrate", "right": "to put separate programs or machines together as one system"}, {"left": "artificial", "right": "not real or natural, like a plastic flower"}, {"left": "mechanical", "right": "working with wheels and moving parts, such as an old clock"}], "explanation": "The engineers integrate artificial parts into a mechanical arm, and they file a report about it."}
  ]
});
