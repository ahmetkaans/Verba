/* Glossary for the "Words in this game" pop-up and the Word list: the meanings of every tested word, written once per level.
   A word type may have SEVERAL meanings (2026-11-21), each with "for": [quiz-key prefixes after "A2|vocabulary|"]; the pop-up shows the
   meaning of the quiz first, with a *, and the Word list shows every meaning (docs/DECISIONS.md, "Confirmed decisions"). Shape: { "A2": { "banana": [ { "type": "noun", "meaning": "a long yellow fruit" } ] } }.
   Keys are lower case. The part between "Object.assign(GAME_DATA.glossary, " and the closing ");" must stay valid
   JSON: it is read by .gitignore/tools/check_questions.py. One file per level. */
Object.assign(GAME_DATA.glossary, {
  "A2": {
    "advertise": {"type": "verb", "meaning": "to tell people about a product so that they want to buy it"},
    "advertisement": {"type": "noun", "meaning": "a picture or a text that tells people about a product"},
    "advertising": {"type": "noun", "meaning": "the work of telling people about products so that they buy them"},
    "amount": {"type": "noun", "meaning": "how much of something there is"},
    "appearance": {"type": "noun", "meaning": "the way a person or a thing looks to other people"},
    "attractive": {"type": "adjective", "meaning": "nice to look at, like a pretty place or a nice design"},
    "available": {"type": "adjective", "meaning": "that you can buy, get or use"},
    "bean": {"type": "noun", "meaning": "a small green or brown food that grows in a long plant"},
    "beef": {"type": "noun", "meaning": "meat from a cow"},
    "belt": {"type": "noun", "meaning": "a band that you wear around your middle to keep your pants up"},
    "billion": {"type": "number", "meaning": "a thousand million (1,000,000,000)"},
    "boil": {"type": "verb", "meaning": "to heat water until it is very hot and starts to move"},
    "bowl": {"type": "noun", "meaning": "a dish for soup, rice or fruit"},
    "bright": {"type": "adjective", "meaning": "with a strong, clear color or a lot of light"},
    "broken": {"type": "adjective", "meaning": "not working, or in pieces"},
    "brush": [
      {"type": "verb", "meaning": "to clean something with a tool that has thin hairs, for example your hair or your jacket"},
      {"type": "noun", "meaning": "a tool with many thin hairs on it that you use to clean things"}
    ],
    "button": [
      {
        "type": "noun",
        "meaning": "a small round thing on a shirt or coat that you push through a hole to close it",
        "for": [
          "5"
        ]
      },
      {
        "type": "noun",
        "meaning": "a thing that you push to start a machine",
        "for": [
          "13"
        ]
      }
    ],
    "can": {"type": "noun", "meaning": "a metal container for food or drinks"},
    "candy": {"type": "noun", "meaning": "a small, sweet thing that you eat, made with sugar"},
    "carpet": {"type": "noun", "meaning": "a thick, soft cover for a floor"},
    "cash": {"type": "noun", "meaning": "money that you have in your hand, not on a card"},
    "charity": {"type": "noun", "meaning": "a group that helps people who need help, for example with money or food"},
    "check": {"type": "noun", "meaning": "the paper that shows how much you must pay in a restaurant"},
    "chef": {"type": "noun", "meaning": "a person who cooks food in a restaurant"},
    "chip": [
      {
        "type": "noun",
        "meaning": "a thin piece of potato that people eat from a bag",
        "for": [
          "3"
        ]
      },
      {
        "type": "noun",
        "meaning": "a very small part that makes a computer work",
        "for": [
          "13"
        ]
      }
    ],
    "clerk": [
      {
        "type": "noun",
        "meaning": "a person who works in a store and helps customers",
        "for": [
          "4"
        ]
      },
      {
        "type": "noun",
        "meaning": "a person who works in an office or a bank and does jobs such as writing papers",
        "for": [
          "8"
        ]
      }
    ],
    "closet": {"type": "noun", "meaning": "a place in a wall or room where you keep clothes"},
    "clothing": {"type": "noun", "meaning": "the things that people wear, for example shirts, pants and coats"},
    "comfortable": [
      {"type": "adjective", "meaning": "nice and soft to sit or lie on", "for": ["2"]},
      {"type": "adjective", "meaning": "nice to wear because it is soft and the right size", "for": ["5"]}
    ],
    "complain": {"type": "verb", "meaning": "to say that you are not happy about something"},
    "cook": {"type": "noun", "meaning": "a person who makes food"},
    "cookie": {"type": "noun", "meaning": "a small, sweet food that you eat with milk or tea"},
    "corn": {"type": "noun", "meaning": "a tall plant with yellow food on it, or the yellow food itself"},
    "credit": {"type": "noun", "meaning": "a way to buy something now and pay for it later"},
    "curly": {"type": "adjective", "meaning": "with many small circles, not straight, like some hair"},
    "deal": {"type": "verb", "meaning": "to take care of a problem or a person"},
    "department": [
      {
        "type": "noun",
        "meaning": "a part of a big store, for example for toys or clothes",
        "for": [
          "4"
        ]
      },
      {
        "type": "noun",
        "meaning": "one part of a big company where people do one kind of work",
        "for": [
          "8"
        ]
      }
    ],
    "designer": {"type": "noun", "meaning": "a person who draws ideas for new things, for example clothes or shoes"},
    "dessert": {"type": "noun", "meaning": "sweet food that you eat at the end of a meal"},
    "double": [
      {"type": "adjective", "meaning": "twice as big or twice as much"},
      {"type": "determiner", "meaning": "two times the size or the amount of something"},
      {"type": "pronoun", "meaning": "two times the amount that you have or get"},
      {"type": "verb", "meaning": "to become twice as big or twice as much"}
    ],
    "downstairs": {"type": "adjective", "meaning": "on the lower floor of a house"},
    "dry": [
      {"type": "adjective", "meaning": "not wet"},
      {"type": "verb", "meaning": "to take the water off something, for example with a towel"}
    ],
    "earn": {"type": "verb", "meaning": "to get money for the work that you do"},
    "electric": {"type": "adjective", "meaning": "working with electricity"},
    "electrical": {"type": "adjective", "meaning": "using or about electricity"},
    "electricity": {"type": "noun", "meaning": "the power that makes lights and machines work"},
    "empty": {"type": "adjective", "meaning": "with nothing or nobody inside"},
    "farming": {"type": "noun", "meaning": "the work of growing food or keeping animals on a farm"},
    "fashion": {"type": "noun", "meaning": "the clothes and styles that many people like at one time"},
    "fat": {"type": "noun", "meaning": "the soft part of food, like the white part of meat or butter"},
    "fishing": {"type": "noun", "meaning": "the work or hobby of catching fish"},
    "fit": [
      {"type": "verb", "meaning": "to be the right size and shape for a person or a place"},
      {"type": "adjective", "meaning": "strong and healthy because you do a lot of sport"}
    ],
    "fix": {"type": "verb", "meaning": "to make a broken thing work again"},
    "fork": {"type": "noun", "meaning": "a tool with small points that you use to eat food"},
    "formal": {"type": "adjective", "meaning": "right for an important or serious time, like a job interview"},
    "free": {"type": "adverb", "meaning": "without paying anything"},
    "fresh": {"type": "adjective", "meaning": "new, not old, like bread that someone made today"},
    "furniture": {"type": "noun", "meaning": "tables, chairs, beds and other big things in a home"},
    "garbage": {"type": "noun", "meaning": "things that you do not want and throw away"},
    "gas": [
      {
        "type": "noun",
        "meaning": "something that burns in a stove to cook food",
        "for": [
          "2"
        ]
      },
      {
        "type": "noun",
        "meaning": "what you put in a car to make it go",
        "for": [
          "9"
        ]
      }
    ],
    "gift": {"type": "noun", "meaning": "something nice that you give to a person"},
    "gold": [
      {"type": "noun", "meaning": "a yellow metal that costs a lot"},
      {"type": "adjective", "meaning": "with the yellow color of an expensive metal"}
    ],
    "grocery": {"type": "noun", "meaning": "a store that sells food and other things for the home"},
    "guest": {"type": "noun", "meaning": "a person who visits or stays at your home"},
    "hall": [
      {
        "type": "noun",
        "meaning": "the space just inside the front door of a house",
        "for": [
          "2"
        ]
      },
      {
        "type": "noun",
        "meaning": "a big room or building for meetings or concerts",
        "for": [
          "10"
        ]
      }
    ],
    "heavy": {"type": "adjective", "meaning": "hard to carry or to pick up because it has a lot of weight"},
    "height": {"type": "noun", "meaning": "how tall or how high something is"},
    "home": {"type": "adjective", "meaning": "of the place where you live, like your town or your team"},
    "included": {"type": "adjective", "meaning": "part of the price, so that you do not pay more"},
    "informal": {"type": "adjective", "meaning": "relaxed and not serious, like clothes for a party with friends"},
    "item": {"type": "noun", "meaning": "one thing in a shop or on a list"},
    "jam": {"type": "noun", "meaning": "a sweet food made from fruit and sugar that you put on bread"},
    "jewelry": {"type": "noun", "meaning": "nice things like rings that people wear to look nice, often made of gold or silver"},
    "knife": {"type": "noun", "meaning": "a tool that you use to cut food"},
    "knock": {"type": "verb", "meaning": "to hit a door with your hand to make a noise"},
    "lamp": {"type": "noun", "meaning": "a light that you put on a table or a desk"},
    "lemon": {"type": "noun", "meaning": "a yellow fruit that you can put in water or tea"},
    "light": [
      {"type": "verb", "meaning": "to make a fire or a stove start to burn"},
      {"type": "adjective", "meaning": "not heavy, easy to carry or to hold"}
    ],
    "lock": [
      {"type": "verb", "meaning": "to close a door or a bike with a key"},
      {"type": "noun", "meaning": "the thing on a door that you close with a key"}
    ],
    "look": {"type": "noun", "meaning": "how a person or a thing seems to other people, for example in new clothes"},
    "metal": {"type": "noun", "meaning": "a hard material like gold or silver"},
    "mirror": {"type": "noun", "meaning": "a glass in which you can see your face"},
    "nut": {"type": "noun", "meaning": "a hard food that you break to eat the small part inside it"},
    "offer": [
      {"type": "verb", "meaning": "to say that you will give something to a person"},
      {"type": "noun", "meaning": "a special price in a shop, for example buy one and get one free"}
    ],
    "oil": {"type": "noun", "meaning": "something yellow that you use for cooking; it comes in a bottle"},
    "oven": {"type": "noun", "meaning": "a big metal box in the kitchen that you use to cook cake and bread"},
    "owner": {"type": "noun", "meaning": "the person that a shop or a thing belongs to"},
    "pattern": {"type": "noun", "meaning": "lines, shapes or colors that come back again and again on a thing"},
    "pay": {"type": "noun", "meaning": "the money that you get for your work"},
    "penny": {"type": "noun", "meaning": "a small piece of money that is one cent"},
    "percent": [
      {"type": "noun", "meaning": "a part out of 100: 10% is ten out of 100"},
      {"type": "adjective", "meaning": "out of every 100, as in a 10% sale"},
      {"type": "adverb", "meaning": "by a part out of 100, as in 20% cheaper"}
    ],
    "plastic": [
      {"type": "noun", "meaning": "a light, cheap material that is used to make bottles and bags"},
      {"type": "adjective", "meaning": "made of this light, cheap material"}
    ],
    "plate": {"type": "noun", "meaning": "a dish that you put your food on"},
    "pocket": {"type": "noun", "meaning": "a small bag in your clothes where you can put your phone or keys"},
    "poster": {"type": "noun", "meaning": "a big picture that you put on a wall"},
    "quality": {"type": "noun", "meaning": "how good a thing is"},
    "quantity": {"type": "noun", "meaning": "how much or how many of something there is"},
    "rate": {"type": "noun", "meaning": "the price for one hour, one night or one unit"},
    "recipe": {"type": "noun", "meaning": "words that tell you how to make a kind of food"},
    "refrigerator": {"type": "noun", "meaning": "a big box in the kitchen that keeps food cold"},
    "repair": {"type": "verb", "meaning": "to make something that is broken work again"},
    "roof": {"type": "noun", "meaning": "the top of a house"},
    "salary": {"type": "noun", "meaning": "the money that you get every month or year for your job"},
    "sale": {"type": "noun", "meaning": "a time when a store sells things for less money"},
    "sauce": {"type": "noun", "meaning": "something that you put on rice, meat or other food to give it more taste"},
    "serve": {"type": "verb", "meaning": "to bring food or drinks to people at a table"},
    "service": {"type": "noun", "meaning": "the help that people give you in a restaurant or a store"},
    "sheet": {"type": "noun", "meaning": "a big, thin cover for a bed or for furniture"},
    "silver": [
      {"type": "noun", "meaning": "a gray metal that costs a lot"},
      {"type": "adjective", "meaning": "with the gray color of an expensive metal"}
    ],
    "size": {"type": "noun", "meaning": "how big or small something is, for example the number of your shoes"},
    "sneaker": {"type": "noun", "meaning": "a soft shoe that people wear for sport or every day"},
    "soap": {"type": "noun", "meaning": "a thing you use with water to make your hands or body clean"},
    "sock": {"type": "noun", "meaning": "something soft that you wear on your foot inside a shoe"},
    "soft": {"type": "adjective", "meaning": "nice to touch, not hard"},
    "spoon": {"type": "noun", "meaning": "a small tool that you use to eat soup or to put sugar in tea"},
    "stair": {"type": "noun", "meaning": "one step that you climb to go up in a house"},
    "stove": {"type": "noun", "meaning": "a kitchen machine with hot places on top for cooking"},
    "suit": {"type": "noun", "meaning": "a jacket and pants that are made to be worn together"},
    "sweet": {"type": "adjective", "meaning": "with the taste of sugar"},
    "taste": [
      {"type": "noun", "meaning": "the way that food or drink is in your mouth, for example sweet or good"},
      {"type": "verb", "meaning": "to put a little food in your mouth to find out what it is like"}
    ],
    "thick": {"type": "adjective", "meaning": "with a big distance from one side to the other, not thin"},
    "thin": {"type": "adjective", "meaning": "with a small distance from one side to the other, not thick"},
    "tie": [
      {"type": "noun", "meaning": "a long, thin band that a man wears around his neck with a shirt"},
      {"type": "verb", "meaning": "to close or to hold something with a band"}
    ],
    "tip": {"type": "noun", "meaning": "extra money that you give to a waiter to say thank you"},
    "towel": {"type": "noun", "meaning": "a soft cover for drying your body, hair or hands"},
    "trash": {"type": "noun", "meaning": "things that you do not want and throw away"},
    "uniform": {"type": "noun", "meaning": "the same clothes that all people in a school or a job wear"},
    "upstairs": {"type": "adjective", "meaning": "on the higher floor of a house"},
    "washing": [{"type": "noun", "meaning": "the job of making clothes clean with water", "for": ["2"]}, {"type": "noun", "meaning": "clothes that you wash", "for": ["1"]}],
    "weight": {"type": "noun", "meaning": "how heavy something is"},
    "wide": {"type": "adjective", "meaning": "big from one side to the other, not narrow"},
    "wood": {"type": "noun", "meaning": "the hard material that comes from a tree"},
    "wooden": {"type": "adjective", "meaning": "made of wood"},
    "zero": {"type": "number", "meaning": "the number 0"},
    "accident": {
      "type": "noun",
      "meaning": "something bad that happens by chance, for example when two cars hit each other"
    },
    "active": {
      "type": "adjective",
      "meaning": "doing many things and full of energy"
    },
    "alive": {
      "type": "adjective",
      "meaning": "living, not dead"
    },
    "ankle": {
      "type": "noun",
      "meaning": "the part of the leg just above the foot"
    },
    "birth": {
      "type": "noun",
      "meaning": "the time when a baby comes out of its mother and starts to live"
    },
    "blood": {
      "type": "noun",
      "meaning": "the red thing that goes around inside your body"
    },
    "bone": {
      "type": "noun",
      "meaning": "one of the hard white parts inside your body"
    },
    "brain": {
      "type": "noun",
      "meaning": "the part inside your head that you use to think and remember"
    },
    "care": [
      {
        "type": "noun",
        "meaning": "the work of looking after a person or a thing so that they stay well"
      },
      {
        "type": "verb",
        "meaning": "to think that a person or a thing is important to you"
      }
    ],
    "cell": [
      {
        "type": "noun",
        "meaning": "a very small living part of a person, an animal or a plant",
        "for": [
          "6"
        ]
      },
      {
        "type": "noun",
        "meaning": "a phone that you carry with you",
        "for": [
          "13"
        ]
      }
    ],
    "cigarette": {
      "type": "noun",
      "meaning": "a thin white thing that people smoke"
    },
    "dead": {
      "type": "adjective",
      "meaning": "not living any more"
    },
    "death": {
      "type": "noun",
      "meaning": "the end of a life"
    },
    "dentist": {
      "type": "noun",
      "meaning": "a doctor who looks after your teeth"
    },
    "disease": {
      "type": "noun",
      "meaning": "a serious illness that a person can have for a long time"
    },
    "drug": {
      "type": "noun",
      "meaning": "a medicine that a doctor gives you to make you better"
    },
    "fever": {
      "type": "noun",
      "meaning": "a high temperature of the body when you are ill"
    },
    "finger": {
      "type": "noun",
      "meaning": "one of the five long parts at the end of your hand"
    },
    "flu": {
      "type": "noun",
      "meaning": "an illness like a bad cold, with a fever and pain in the body"
    },
    "headache": {
      "type": "noun",
      "meaning": "a pain in your head"
    },
    "heart": {
      "type": "noun",
      "meaning": "the part inside your body that pushes blood around it"
    },
    "hurt": [
      {
        "type": "verb",
        "meaning": "to give someone pain, or to feel pain in a part of the body"
      },
      {
        "type": "adjective",
        "meaning": "sad because of something that another person said or did"
      }
    ],
    "ill": {
      "type": "adjective",
      "meaning": "not well, with a problem in your body"
    },
    "illness": {
      "type": "noun",
      "meaning": "a time when a person is ill, or a problem that makes a person ill"
    },
    "injury": {
      "type": "noun",
      "meaning": "a part of the body that is hurt in an accident, for example by a fall"
    },
    "knee": {
      "type": "noun",
      "meaning": "the part in the middle of your leg"
    },
    "medical": {
      "type": "adjective",
      "meaning": "about doctors and the care of ill people"
    },
    "medicine": {
      "type": "noun",
      "meaning": "something that you take to feel better when you are ill"
    },
    "movement": {
      "type": "noun",
      "meaning": "the act of moving from one place or position to another"
    },
    "neck": {
      "type": "noun",
      "meaning": "the part of the body between the head and the shoulders"
    },
    "pain": {
      "type": "noun",
      "meaning": "the bad feeling in your body when something hurts"
    },
    "patient": {
      "type": "noun",
      "meaning": "a person that a doctor or a hospital looks after"
    },
    "physical": {
      "type": "adjective",
      "meaning": "about the body, not the mind"
    },
    "rest": [
      {
        "type": "noun",
        "meaning": "a time when you stop work or sport and do nothing",
        "for": [
          "6"
        ]
      },
      {
        "type": "verb",
        "meaning": "to stop work or sport and sit or lie down for a time",
        "for": [
          "6"
        ]
      },
      {
        "type": "noun",
        "meaning": "the part that is left",
        "for": [
          "14"
        ]
      }
    ],
    "shoulder": {
      "type": "noun",
      "meaning": "the part of the body where the arm joins the body"
    },
    "skin": {
      "type": "noun",
      "meaning": "the outside of your body"
    },
    "smell": [
      {
        "type": "verb",
        "meaning": "to give a nice or a bad feeling to your nose, or to notice something with your nose"
      },
      {
        "type": "noun",
        "meaning": "the thing that your nose notices, for example from flowers or food"
      }
    ],
    "smoke": [
      {
        "type": "verb",
        "meaning": "to take the gray air of a cigarette into your mouth and out again"
      },
      {
        "type": "noun",
        "meaning": "the gray air that comes from a fire or a cigarette"
      }
    ],
    "smoking": {
      "type": "noun",
      "meaning": "the act of taking the smoke of a cigarette into your mouth"
    },
    "stomach": {
      "type": "noun",
      "meaning": "the part inside your body where food goes after you eat"
    },
    "stress": [
      {
        "type": "noun",
        "meaning": "a worried and tired feeling that you have when you have too much to do"
      },
      {
        "type": "verb",
        "meaning": "to say that something is very important"
      }
    ],
    "virus": {
      "type": "noun",
      "meaning": "a very small living thing that can make people ill"
    },
    "weak": {
      "type": "adjective",
      "meaning": "not strong"
    },
    "achieve": {
      "type": "verb",
      "meaning": "to do or get something good after trying hard"
    },
    "analyze": {
      "type": "verb",
      "meaning": "to look at something very carefully to understand it"
    },
    "ancient": {
      "type": "adjective",
      "meaning": "very, very old, from a time long ago"
    },
    "attend": {
      "type": "verb",
      "meaning": "to go to a school, a class or an event"
    },
    "attention": {
      "type": "noun",
      "meaning": "the act of watching or listening with care"
    },
    "author": {
      "type": "noun",
      "meaning": "a person who writes a book or a story"
    },
    "biology": {
      "type": "noun",
      "meaning": "the subject about living things, such as plants and animals"
    },
    "board": {
      "type": "noun",
      "meaning": "a big thing on the wall of a classroom where the teacher writes"
    },
    "campus": {
      "type": "noun",
      "meaning": "the land and the buildings of a university or a school"
    },
    "chemistry": {
      "type": "noun",
      "meaning": "the subject about water, air and other things, and how they change when you put them together"
    },
    "column": {
      "type": "noun",
      "meaning": "one of the long parts of a page, with a line of words going down it"
    },
    "context": {
      "type": "noun",
      "meaning": "the words around a word that help you understand its meaning"
    },
    "copy": [
      {
        "type": "noun",
        "meaning": "a page or a thing that is made to look exactly like another one"
      },
      {
        "type": "verb",
        "meaning": "to make something that is exactly like another thing"
      }
    ],
    "count": {
      "type": "verb",
      "meaning": "to say numbers in order, or to find how many there are"
    },
    "degree": {
      "type": "noun",
      "meaning": "a paper from a university that shows you finished your studies"
    },
    "education": {
      "type": "noun",
      "meaning": "the learning and teaching that happens at school and at university"
    },
    "error": {
      "type": "noun",
      "meaning": "a mistake"
    },
    "essay": {
      "type": "noun",
      "meaning": "a short piece of writing about one subject, written for school"
    },
    "evidence": {
      "type": "noun",
      "meaning": "facts or signs that show that something is true"
    },
    "experiment": {
      "type": "noun",
      "meaning": "a test that you do to learn something new"
    },
    "explanation": {
      "type": "noun",
      "meaning": "words that make something easy to understand"
    },
    "fail": {
      "type": "verb",
      "meaning": "to not pass a test, or to not do something well enough"
    },
    "identify": {
      "type": "verb",
      "meaning": "to say who a person is or what a thing is"
    },
    "instruction": {
      "type": "noun",
      "meaning": "words that tell you how to do something"
    },
    "instructor": {
      "type": "noun",
      "meaning": "a person who teaches a skill, such as swimming or driving"
    },
    "knowledge": {
      "type": "noun",
      "meaning": "what you know about a subject"
    },
    "lab": {
      "type": "noun",
      "meaning": "a room where people do science work"
    },
    "learning": {
      "type": "noun",
      "meaning": "the work of getting new knowledge or a new skill"
    },
    "lecture": [
      {
        "type": "noun",
        "meaning": "a long talk to a class about a subject"
      },
      {
        "type": "verb",
        "meaning": "to give a long talk to a class about a subject"
      }
    ],
    "level": {
      "type": "noun",
      "meaning": "a step in how easy or hard something is"
    },
    "mark": [
      {
        "type": "noun",
        "meaning": "the number or letter a teacher gives for your work"
      },
      {
        "type": "verb",
        "meaning": "to write on something, or to check work and give it a number or letter"
      }
    ],
    "math": {
      "type": "noun",
      "meaning": "the school subject about numbers and shapes"
    },
    "mathematics": {
      "type": "noun",
      "meaning": "the subject about numbers, shapes and how to count them"
    },
    "memory": {
      "type": "noun",
      "meaning": "the power to remember things"
    },
    "method": {
      "type": "noun",
      "meaning": "a way of doing something"
    },
    "number": {
      "type": "verb",
      "meaning": "to put 1, 2, 3 and so on on each thing in a list"
    },
    "pass": {
      "type": "verb",
      "meaning": "to do well enough in a test to move on"
    },
    "physics": {
      "type": "noun",
      "meaning": "the subject about things such as light, sound and how things move"
    },
    "predict": {
      "type": "verb",
      "meaning": "to say what will happen in the future before it happens"
    },
    "present": {
      "type": "verb",
      "meaning": "to show or tell something to a group of people"
    },
    "professor": {
      "type": "noun",
      "meaning": "a teacher at a university"
    },
    "progress": [
      {
        "type": "noun",
        "meaning": "the change to a better skill over time"
      },
      {
        "type": "verb",
        "meaning": "to get better, or to move forward"
      }
    ],
    "pronounce": {
      "type": "verb",
      "meaning": "to say a word with the right sounds"
    },
    "question": {
      "type": "verb",
      "meaning": "to ask a person many things to find facts"
    },
    "realize": {
      "type": "verb",
      "meaning": "to understand something suddenly"
    },
    "recognize": {
      "type": "verb",
      "meaning": "to know who a person is or what a thing is when you see it again"
    },
    "refer": {
      "type": "verb",
      "meaning": "to talk about a person or a thing, or to look at a book for facts"
    },
    "research": [
      {
        "type": "noun",
        "meaning": "the work of looking for facts about a subject"
      },
      {
        "type": "verb",
        "meaning": "to look for facts about a subject"
      }
    ],
    "researcher": {
      "type": "noun",
      "meaning": "a person whose job is to find new facts about a subject"
    },
    "solution": {
      "type": "noun",
      "meaning": "an answer to a problem"
    },
    "solve": {
      "type": "verb",
      "meaning": "to find the answer to a problem"
    },
    "source": {
      "type": "noun",
      "meaning": "the book or place where you found a fact"
    },
    "speaker": [
      {
        "type": "noun",
        "meaning": "a person who gives a talk to a group of people",
        "for": [
          "7"
        ]
      },
      {
        "type": "noun",
        "meaning": "the thing that the sound comes out of, for example on a computer",
        "for": [
          "13"
        ]
      }
    ],
    "speech": {
      "type": "noun",
      "meaning": "a talk that a person gives to a group of people"
    },
    "structure": {
      "type": "noun",
      "meaning": "the way the parts of something are put together"
    },
    "survey": {
      "type": "noun",
      "meaning": "a list of questions that you ask many people to learn what they think"
    },
    "symbol": {
      "type": "noun",
      "meaning": "a picture or a sign that stands for an idea"
    },
    "teaching": {
      "type": "noun",
      "meaning": "the work of a teacher: helping people learn"
    },
    "term": {
      "type": "noun",
      "meaning": "one of the parts of the school year"
    },
    "thinking": {
      "type": "noun",
      "meaning": "the work your mind does when you try to find an answer"
    },
    "thought": {
      "type": "noun",
      "meaning": "an idea in your head"
    },
    "understanding": {
      "type": "noun",
      "meaning": "knowing how something works or what it means"
    },
    "unit": {
      "type": "noun",
      "meaning": "one part of a book or a course"
    },
    "apply": {
      "type": "verb",
      "meaning": "to ask for a job in a letter or on a form"
    },
    "architect": {
      "type": "noun",
      "meaning": "a person who draws plans for houses and other buildings"
    },
    "assistant": [
      {
        "type": "noun",
        "meaning": "a person whose job is to help another person at work"
      },
      {
        "type": "adjective",
        "meaning": "helping the main person at work, for example the second manager of a shop"
      }
    ],
    "boss": {
      "type": "noun",
      "meaning": "the person who tells workers what to do and checks their work"
    },
    "businessman": {
      "type": "noun",
      "meaning": "a man whose work is business, for example buying and selling things"
    },
    "coach": [
      {
        "type": "noun",
        "meaning": "a person who trains a sports player or a team"
      },
      {
        "type": "verb",
        "meaning": "to train a sports player or a team"
      }
    ],
    "colleague": {
      "type": "noun",
      "meaning": "a person who works with you in the same place"
    },
    "conference": {
      "type": "noun",
      "meaning": "a big meeting where many people talk about one subject"
    },
    "detective": {
      "type": "noun",
      "meaning": "a person whose job is to find out who did a crime"
    },
    "director": {
      "type": "noun",
      "meaning": "a person who tells the actors what to do in a film, or who leads a big company"
    },
    "employ": {
      "type": "verb",
      "meaning": "to pay a person to work for you"
    },
    "employee": {
      "type": "noun",
      "meaning": "a person who has a job and is paid to work for someone"
    },
    "employer": {
      "type": "noun",
      "meaning": "a person or a company that pays people to work for them"
    },
    "engineer": {
      "type": "noun",
      "meaning": "a person who plans and checks machines, roads or bridges"
    },
    "equipment": {
      "type": "noun",
      "meaning": "the machines and tools that you need for a job or a sport"
    },
    "experience": [
      {
        "type": "noun",
        "meaning": "what you learn from doing a job for some time",
        "for": [
          "8"
        ]
      },
      {
        "type": "noun",
        "meaning": "something that happens to you",
        "for": [
          "14"
        ]
      }
    ],
    "expert": [
      {
        "type": "noun",
        "meaning": "a person who knows a lot about one subject"
      },
      {
        "type": "adjective",
        "meaning": "knowing a lot about one subject"
      }
    ],
    "factor": {
      "type": "noun",
      "meaning": "one of the things that help you to decide something"
    },
    "factory": {
      "type": "noun",
      "meaning": "a big building where workers use machines to make things"
    },
    "feature": {
      "type": "noun",
      "meaning": "a special or important part of something"
    },
    "fire": {
      "type": "verb",
      "meaning": "to tell a worker that he or she must leave the job"
    },
    "industry": {
      "type": "noun",
      "meaning": "the companies that make or sell one kind of thing, such as cars"
    },
    "journalist": {
      "type": "noun",
      "meaning": "a person who writes news stories for a newspaper or a website"
    },
    "lawyer": {
      "type": "noun",
      "meaning": "a person whose job is to give advice about the law"
    },
    "leader": {
      "type": "noun",
      "meaning": "a person who is in front of a group and shows the others what to do"
    },
    "manage": {
      "type": "verb",
      "meaning": "to look after a shop, a team or a company"
    },
    "manager": {
      "type": "noun",
      "meaning": "a person who looks after a shop, a hotel or a team"
    },
    "material": {
      "type": "noun",
      "meaning": "what you use to make something, such as wood, stone or paper"
    },
    "officer": {
      "type": "noun",
      "meaning": "a person who has an important job in the police or the army"
    },
    "opportunity": {
      "type": "noun",
      "meaning": "a chance to do something good, such as a new job"
    },
    "organization": {
      "type": "noun",
      "meaning": "a big group of people who work together, such as a company or a school"
    },
    "organize": { "type": "verb", "meaning": "to put things in good order, or to plan and prepare an event" },
    "painter": {
      "type": "noun",
      "meaning": "a person whose job is to paint walls, houses or pictures"
    },
    "pilot": {
      "type": "noun",
      "meaning": "a person who flies a plane"
    },
    "power": {
      "type": "noun",
      "meaning": "the energy, such as electricity, that makes machines work"
    },
    "process": {
      "type": "noun",
      "meaning": "a number of steps that you follow to make or do something"
    },
    "produce": {
      "type": "verb",
      "meaning": "to make something, for example food or things in a factory"
    },
    "professional": {
      "type": "adjective",
      "meaning": "doing a job for money, and not just for fun"
    },
    "purpose": {
      "type": "noun",
      "meaning": "the reason why you do something"
    },
    "reception": {
      "type": "noun",
      "meaning": "the place in a hotel or an office where visitors say who they are and ask for help"
    },
    "role": {
      "type": "noun",
      "meaning": "the job or the part that a person has in a team or a company"
    },
    "secretary": {
      "type": "noun",
      "meaning": "a person who writes letters, answers the phone and keeps the papers for a boss"
    },
    "strategy": {
      "type": "noun",
      "meaning": "a plan to get something that you want"
    },
    "succeed": {
      "type": "verb",
      "meaning": "to do what you tried to do"
    },
    "successful": {
      "type": "adjective",
      "meaning": "getting the good result that you wanted, or making a lot of money"
    },
    "target": {
      "type": "noun",
      "meaning": "a number or an amount that you want to reach"
    },
    "task": {
      "type": "noun",
      "meaning": "a piece of work that you have to do"
    },
    "tool": {
      "type": "noun",
      "meaning": "something you hold in your hand to do a job, such as a knife or a brush"
    },
    "training": {
      "type": "noun",
      "meaning": "lessons that teach you how to do a job well"
    },
    "working": {
      "type": "adjective",
      "meaning": "to do with your job, for example the days or the hours when you work"
    },
    "adventure": {
      "type": "noun",
      "meaning": "something new and exciting that you do, sometimes a little dangerous"
    },
    "airline": {
      "type": "noun",
      "meaning": "a company that takes people to places by plane"
    },
    "book": {
      "type": "verb",
      "meaning": "to buy a ticket or keep a room before you need it"
    },
    "continent": {
      "type": "noun",
      "meaning": "one of the very large parts of land in the world, with many countries"
    },
    "cross": [
      {
        "type": "verb",
        "meaning": "to go from one side of something to the other"
      },
      {
        "type": "noun",
        "meaning": "a mark made of two lines, one over the other"
      }
    ],
    "cycle": {
      "type": "verb",
      "meaning": "to ride a bicycle"
    },
    "direct": [
      {
        "type": "adjective",
        "meaning": "going straight to a place, without a stop",
        "for": [
          "9"
        ]
      },
      {
        "type": "adjective",
        "meaning": "saying clearly what you think",
        "for": [
          "14"
        ]
      }
    ],
    "distance": {
      "type": "noun",
      "meaning": "how far it is from one place to another"
    },
    "drive": {
      "type": "noun",
      "meaning": "a trip in a car"
    },
    "driving": {
      "type": "noun",
      "meaning": "the act of making a car or a truck go"
    },
    "engine": {
      "type": "noun",
      "meaning": "the part of a car or a plane that makes it move"
    },
    "flying": [
      {
        "type": "noun",
        "meaning": "going from place to place by plane"
      },
      {
        "type": "adjective",
        "meaning": "able to move through the air"
      }
    ],
    "foreign": {
      "type": "adjective",
      "meaning": "from another country"
    },
    "gate": [
      {
        "type": "noun",
        "meaning": "the door at an airport where you go to get on your plane",
        "for": [
          "9"
        ]
      },
      {
        "type": "noun",
        "meaning": "a door in a garden wall or another wall outside",
        "for": [
          "10"
        ]
      }
    ],
    "guide": [
      {
        "type": "noun",
        "meaning": "a person who shows visitors a place and tells them about it"
      },
      {
        "type": "verb",
        "meaning": "to show someone the way"
      }
    ],
    "holiday": {
      "type": "noun",
      "meaning": "a special day when many people do not work or go to school"
    },
    "international": {
      "type": "adjective",
      "meaning": "to do with two or more countries"
    },
    "kilometer": {
      "type": "noun",
      "meaning": "a distance of 1,000 meters"
    },
    "land": {
      "type": "verb",
      "meaning": "to come down to the ground after flying"
    },
    "lost": {
      "type": "adjective",
      "meaning": "not knowing where you are or how to find the way"
    },
    "motorcycle": {
      "type": "noun",
      "meaning": "a vehicle with two wheels and an engine"
    },
    "overseas": {
      "type": "adverb",
      "meaning": "in or to a country across the ocean"
    },
    "pack": {
      "type": "verb",
      "meaning": "to put clothes and things into a bag before a trip"
    },
    "parking": {
      "type": "noun",
      "meaning": "a place where you can leave a car"
    },
    "passenger": {
      "type": "noun",
      "meaning": "a person who travels in a car, bus or plane but does not drive it"
    },
    "platform": {
      "type": "noun",
      "meaning": "the place in a station where you wait for a train"
    },
    "railroad": {
      "type": "noun",
      "meaning": "the system of tracks and trains that carries people and things"
    },
    "ride": {
      "type": "noun",
      "meaning": "a trip on a bike or a horse, or in a car"
    },
    "route": {
      "type": "noun",
      "meaning": "the way that you go from one place to another"
    },
    "seat": {
      "type": "noun",
      "meaning": "a place to sit, for example in a bus or a theater"
    },
    "ship": {
      "type": "noun",
      "meaning": "a very big boat"
    },
    "speed": {
      "type": "noun",
      "meaning": "how fast something moves"
    },
    "stay": {
      "type": "noun",
      "meaning": "the time that you spend in a place, such as a hotel"
    },
    "subway": {
      "type": "noun",
      "meaning": "a train that goes under the ground in a city"
    },
    "tour": {
      "type": "noun",
      "meaning": "a visit to see many places or the parts of a building"
    },
    "tourism": {
      "type": "noun",
      "meaning": "the business of giving visitors places to stay and things to do"
    },
    "track": {
      "type": "noun",
      "meaning": "the two long metal lines that a train moves on"
    },
    "transportation": {
      "type": "noun",
      "meaning": "ways to move people or things, such as buses and trains"
    },
    "traveler": {
      "type": "noun",
      "meaning": "a person who is on a trip or often goes on trips"
    },
    "underground": [
      {
        "type": "adjective",
        "meaning": "below the ground"
      },
      {
        "type": "adverb",
        "meaning": "below the ground"
      }
    ],
    "vehicle": {
      "type": "noun",
      "meaning": "a machine that takes people or things on roads, such as a car or a truck"
    },
    "wheel": {
      "type": "noun",
      "meaning": "a round thing that turns and helps a car or a bike move"
    },
    "architecture": {
      "type": "noun",
      "meaning": "the art of planning buildings, or the way buildings look"
    },
    "army": {
      "type": "noun",
      "meaning": "a very large group of people who protect their country or fight for it"
    },
    "attack": [
      {
        "type": "verb",
        "meaning": "to try to hurt someone or to get a place by fighting"
      },
      {
        "type": "noun",
        "meaning": "an act of trying to hurt someone or to get a place by fighting"
      }
    ],
    "back": {
      "type": "adjective",
      "meaning": "behind, not at the front"
    },
    "block": {
      "type": "noun",
      "meaning": "the part of a city between one street and the next"
    },
    "bottom": [
      {
        "type": "noun",
        "meaning": "the lowest part of something"
      },
      {
        "type": "adjective",
        "meaning": "in the lowest place"
      }
    ],
    "bridge": {
      "type": "noun",
      "meaning": "a thing over a river or a road that you use to cross it"
    },
    "church": {
      "type": "noun",
      "meaning": "a building where people go to sing and to think about God"
    },
    "close": {
      "type": "adjective",
      "meaning": "near, not far away"
    },
    "closed": {
      "type": "adjective",
      "meaning": "not open"
    },
    "community": {
      "type": "noun",
      "meaning": "all the people who live in one place or share an interest"
    },
    "corner": {
      "type": "noun",
      "meaning": "the place where two streets, walls or sides meet"
    },
    "crime": {
      "type": "noun",
      "meaning": "something bad that the law does not allow"
    },
    "criminal": {
      "type": "noun",
      "meaning": "a person who does something that the law does not allow"
    },
    "crowd": {
      "type": "noun",
      "meaning": "a very large group of people in one place"
    },
    "crowded": {
      "type": "adjective",
      "meaning": "full of people"
    },
    "direction": {
      "type": "noun",
      "meaning": "the way that someone or something goes"
    },
    "downtown": [
      {
        "type": "adverb",
        "meaning": "in or to the center of a city"
      },
      {
        "type": "noun",
        "meaning": "the center of a city"
      },
      {
        "type": "adjective",
        "meaning": "in the center of a city"
      }
    ],
    "elevator": {
      "type": "noun",
      "meaning": "a machine that takes people up and down inside a building"
    },
    "fight": [{"type": "verb", "meaning": "to hit or shout at someone because you are angry, or to try hard to win against someone"}, {"type": "noun", "meaning": "a time when people are angry and hit or shout at each other"}],
    "flat": {
      "type": "adjective",
      "meaning": "level, with no hills or high parts"
    },
    "forward": {
      "type": "adverb",
      "meaning": "in the direction that is in front of you"
    },
    "further": {
      "type": "adjective",
      "meaning": "more, or extra"
    },
    "gallery": {
      "type": "noun",
      "meaning": "a building or room where people look at art"
    },
    "government": {
      "type": "noun",
      "meaning": "the group of people who control a country"
    },
    "gun": {
      "type": "noun",
      "meaning": "a thing that soldiers carry and that can kill"
    },
    "hole": {
      "type": "noun",
      "meaning": "an empty space or an opening in something"
    },
    "kill": {
      "type": "verb",
      "meaning": "to make a person, an animal or a plant die"
    },
    "king": {
      "type": "noun",
      "meaning": "a man who is the leader of a country because of his family"
    },
    "law": {
      "type": "noun",
      "meaning": "a rule that everyone in a country must follow"
    },
    "mayor": {
      "type": "noun",
      "meaning": "the person who is the leader of a town or city"
    },
    "middle": [
      {
        "type": "noun",
        "meaning": "the part that is the same distance from both ends or all sides"
      },
      {
        "type": "adjective",
        "meaning": "in the center, between two others"
      }
    ],
    "narrow": {
      "type": "adjective",
      "meaning": "small from one side to the other"
    },
    "national": {
      "type": "adjective",
      "meaning": "to do with a whole country"
    },
    "noise": {
      "type": "noun",
      "meaning": "a loud sound, often one that you do not like"
    },
    "noisy": {
      "type": "adjective",
      "meaning": "making a lot of loud sound"
    },
    "palace": {
      "type": "noun",
      "meaning": "a very large house where a king or a queen lives"
    },
    "peace": {
      "type": "noun",
      "meaning": "a time when there is no war"
    },
    "population": {
      "type": "noun",
      "meaning": "the number of people who live in a place"
    },
    "president": {
      "type": "noun",
      "meaning": "the leader of a country or a big organization"
    },
    "prison": {
      "type": "noun",
      "meaning": "a building where people must stay because they did something against the law"
    },
    "public": [
      {
        "type": "adjective",
        "meaning": "for everyone to use, not just for one person"
      },
      {
        "type": "noun",
        "meaning": "people in general"
      }
    ],
    "queen": {
      "type": "noun",
      "meaning": "a woman who is the leader of a country, or the wife of a king"
    },
    "region": {
      "type": "noun",
      "meaning": "a large part of a country or of the world"
    },
    "side": {
      "type": "noun",
      "meaning": "one of the left or right parts of something, or one of its outside parts"
    },
    "sign": [
      {
        "type": "noun",
        "meaning": "a board with words or pictures that gives information"
      },
      {
        "type": "verb",
        "meaning": "to write your name on something"
      }
    ],
    "soldier": {
      "type": "noun",
      "meaning": "a person who is in an army"
    },
    "square": [
      {
        "type": "noun",
        "meaning": "an open place in a town with buildings around it"
      },
      {
        "type": "adjective",
        "meaning": "having four sides that are the same size"
      }
    ],
    "state": {
      "type": "noun",
      "meaning": "one of the parts of a country that has some of its own laws"
    },
    "straight": [
      {
        "type": "adverb",
        "meaning": "in one direction, without turning"
      },
      {
        "type": "adjective",
        "meaning": "not curly and not turning"
      }
    ],
    "thief": {
      "type": "noun",
      "meaning": "a person who takes things that are not theirs"
    },
    "top": [
      {
        "type": "noun",
        "meaning": "the highest part of something"
      },
      {
        "type": "adjective",
        "meaning": "in the highest place"
      }
    ],
    "tower": {
      "type": "noun",
      "meaning": "a tall, narrow building or part of a building"
    },
    "united": {
      "type": "adjective",
      "meaning": "joined together as one group"
    },
    "village": {
      "type": "noun",
      "meaning": "a very small town in the country"
    },
    "war": {
      "type": "noun",
      "meaning": "a time when countries or groups fight each other"
    },
    "bear": {
      "type": "noun",
      "meaning": "a big, strong, heavy animal with thick hair"
    },
    "climate": {
      "type": "noun",
      "meaning": "the weather that a place usually has"
    },
    "cloud": {
      "type": "noun",
      "meaning": "a white or gray thing in the sky that can bring rain"
    },
    "coast": {
      "type": "noun",
      "meaning": "the land next to the sea"
    },
    "danger": {
      "type": "noun",
      "meaning": "when something bad can happen to someone"
    },
    "dark": {
      "type": "noun",
      "meaning": "a time or a place with no light"
    },
    "deep": {
      "type": "adjective",
      "meaning": "going a long way down from the top"
    },
    "desert": {
      "type": "noun",
      "meaning": "a large, dry piece of land with very little rain"
    },
    "destroy": {
      "type": "verb",
      "meaning": "to break or hurt something completely, so it is gone"
    },
    "disaster": {
      "type": "noun",
      "meaning": "something very bad that happens and hurts many people"
    },
    "earth": {
      "type": "noun",
      "meaning": "the planet that we live on"
    },
    "energy": {
      "type": "noun",
      "meaning": "the power that makes machines work and gives light and heat"
    },
    "environment": {
      "type": "noun",
      "meaning": "the air, water and land around us"
    },
    "farm": {
      "type": "verb",
      "meaning": "to grow food or keep animals on land"
    },
    "field": [
      {
        "type": "noun",
        "meaning": "a piece of land on a farm where food grows or animals eat",
        "for": [
          "11"
        ]
      },
      {
        "type": "noun",
        "meaning": "a piece of ground where people play a sport",
        "for": [
          "12"
        ]
      }
    ],
    "fly": {
      "type": "noun",
      "meaning": "a small black insect that often comes into houses"
    },
    "forest": {
      "type": "noun",
      "meaning": "a large place with very many trees"
    },
    "frog": {
      "type": "noun",
      "meaning": "a small animal that lives near water and jumps"
    },
    "grass": {
      "type": "noun",
      "meaning": "the short green plant that covers fields and parks"
    },
    "ground": {
      "type": "noun",
      "meaning": "the land that you walk on outside"
    },
    "heat": [
      {
        "type": "noun",
        "meaning": "the feeling of something very hot"
      },
      {
        "type": "verb",
        "meaning": "to make something hot"
      }
    ],
    "hill": {
      "type": "noun",
      "meaning": "a high piece of land, smaller than a mountain"
    },
    "insect": {
      "type": "noun",
      "meaning": "a very small animal with six legs"
    },
    "lake": {
      "type": "noun",
      "meaning": "a large area of water with land all around it"
    },
    "monkey": {
      "type": "noun",
      "meaning": "an animal with hands that can climb trees very well"
    },
    "moon": {
      "type": "noun",
      "meaning": "the big round thing that you see in the sky at night"
    },
    "nature": {
      "type": "noun",
      "meaning": "animals, plants, rivers and everything that people did not make"
    },
    "pet": {
      "type": "noun",
      "meaning": "an animal that you keep at home"
    },
    "planet": {
      "type": "noun",
      "meaning": "a very large round thing that goes around a sun"
    },
    "plant": {
      "type": "verb",
      "meaning": "to put a flower or a tree in the ground so that it can grow"
    },
    "pollution": {
      "type": "noun",
      "meaning": "dirty things in the air, water or land"
    },
    "protect": {
      "type": "verb",
      "meaning": "to keep someone or something safe"
    },
    "recycle": {
      "type": "verb",
      "meaning": "to use old things again to make new ones"
    },
    "reduce": {
      "type": "verb",
      "meaning": "to make something smaller in size, number or amount"
    },
    "rock": [
      {
        "type": "noun",
        "meaning": "a very big, hard piece of stone",
        "for": [
          "11"
        ]
      },
      {
        "type": "noun",
        "meaning": "a kind of loud music with electric guitars",
        "for": [
          "12"
        ]
      }
    ],
    "sea": {
      "type": "noun",
      "meaning": "the large area of water with salt in it"
    },
    "season": {
      "type": "noun",
      "meaning": "one of the four parts of the year, for example summer"
    },
    "sky": {
      "type": "noun",
      "meaning": "the space above the earth where you see the sun and the stars"
    },
    "spider": {
      "type": "noun",
      "meaning": "a small animal with eight legs"
    },
    "stone": {
      "type": "noun",
      "meaning": "a small, hard thing that you often find on the ground"
    },
    "storm": {
      "type": "noun",
      "meaning": "very bad weather with strong wind and a lot of rain"
    },
    "temperature": {
      "type": "noun",
      "meaning": "how hot or cold something is"
    },
    "valley": {
      "type": "noun",
      "meaning": "low land between hills or mountains"
    },
    "wave": {
      "type": "noun",
      "meaning": "water that moves up and down on the sea"
    },
    "wet": {
      "type": "adjective",
      "meaning": "with water on it or in it"
    },
    "wild": {
      "type": "adjective",
      "meaning": "living in nature, not with people"
    },
    "wind": {
      "type": "noun",
      "meaning": "air that moves"
    },
    "act": {
      "type": "verb",
      "meaning": "to play a part in a play or a movie"
    },
    "athlete": {
      "type": "noun",
      "meaning": "a person who is very good at sports"
    },
    "audience": {
      "type": "noun",
      "meaning": "the people who watch or listen to a show"
    },
    "award": {
      "type": "noun",
      "meaning": "a prize for very good work"
    },
    "camp": [
      {
        "type": "verb",
        "meaning": "to sleep outside, for example in a forest"
      },
      {
        "type": "noun",
        "meaning": "a place where people stay outside for a short time"
      }
    ],
    "camping": {
      "type": "noun",
      "meaning": "sleeping outside on a trip, often close to nature"
    },
    "cartoon": {
      "type": "noun",
      "meaning": "a movie made with drawings that move"
    },
    "celebrate": {
      "type": "verb",
      "meaning": "to do something special on a happy day"
    },
    "celebrity": {
      "type": "noun",
      "meaning": "a famous person"
    },
    "character": [{"type": "noun", "meaning": "a person in a story, a movie or a play", "for": ["12"]}, {"type": "noun", "meaning": "the kind of person you are, for example kind or strong", "for": ["0"]}],
    "classical": {
      "type": "adjective",
      "meaning": "about old, serious music, from long ago"
    },
    "collect": {
      "type": "verb",
      "meaning": "to get and keep many things of one kind"
    },
    "comedy": {
      "type": "noun",
      "meaning": "a funny movie or play"
    },
    "compete": {
      "type": "verb",
      "meaning": "to try to win against other people"
    },
    "competition": {
      "type": "noun",
      "meaning": "an event where people try to win"
    },
    "drama": {
      "type": "noun",
      "meaning": "a serious story that people watch in a theater or on TV"
    },
    "drawing": {
      "type": "noun",
      "meaning": "a picture that you make with a pencil or a pen"
    },
    "ending": {
      "type": "noun",
      "meaning": "the last part of a story or a movie"
    },
    "fan": {
      "type": "noun",
      "meaning": "a person who loves a team, a band or a star very much"
    },
    "fiction": {
      "type": "noun",
      "meaning": "stories about people and things that are not real"
    },
    "film": [
      {
        "type": "noun",
        "meaning": "a movie"
      },
      {
        "type": "verb",
        "meaning": "to make a movie of something"
      }
    ],
    "final": {
      "type": "noun",
      "meaning": "the last game of a competition, which decides who wins"
    },
    "finish": {
      "type": "noun",
      "meaning": "the end of a race, or the place where it ends"
    },
    "fish": {
      "type": "verb",
      "meaning": "to try to catch animals that live in water"
    },
    "fun": {
      "type": "adjective",
      "meaning": "making you have a good time"
    },
    "goal": {
      "type": "noun",
      "meaning": "a point that you get in a game when the ball goes in"
    },
    "golf": {
      "type": "noun",
      "meaning": "a game where you hit a small ball into holes"
    },
    "hero": {
      "type": "noun",
      "meaning": "a person who does something great to help others"
    },
    "hike": [
      {
        "type": "verb",
        "meaning": "to walk a long way in the country"
      },
      {
        "type": "noun",
        "meaning": "a long walk in the country"
      }
    ],
    "hockey": {
      "type": "noun",
      "meaning": "a team game where players hit a small thing with long pieces of wood"
    },
    "instrument": {
      "type": "noun",
      "meaning": "a thing that you use to play music, like a piano"
    },
    "jazz": {
      "type": "noun",
      "meaning": "a kind of music in which players often make up new parts"
    },
    "joke": [
      {
        "type": "noun",
        "meaning": "a short, funny story that makes people laugh"
      },
      {
        "type": "verb",
        "meaning": "to say funny things"
      }
    ],
    "jump": [
      {
        "type": "verb",
        "meaning": "to push yourself up from the ground"
      },
      {
        "type": "noun",
        "meaning": "when you push yourself up from the ground"
      }
    ],
    "loud": [
      {
        "type": "adjective",
        "meaning": "with a very big sound"
      },
      {
        "type": "adverb",
        "meaning": "with a very big sound"
      }
    ],
    "musical": {
      "type": "adjective",
      "meaning": "good at music, or about music"
    },
    "musician": {
      "type": "noun",
      "meaning": "a person who plays or writes music"
    },
    "novel": {
      "type": "noun",
      "meaning": "a long book that tells a story"
    },
    "perform": {
      "type": "verb",
      "meaning": "to sing, dance, act or play music for people"
    },
    "photograph": {
      "type": "verb",
      "meaning": "to take a picture of someone or something"
    },
    "pop": [
      {
        "type": "noun",
        "meaning": "popular music with easy songs"
      },
      {
        "type": "adjective",
        "meaning": "about popular music"
      }
    ],
    "prize": {
      "type": "noun",
      "meaning": "something that you get when you win"
    },
    "race": [
      {
        "type": "noun",
        "meaning": "a competition to see who is the fastest"
      },
      {
        "type": "verb",
        "meaning": "to try to be faster than others"
      }
    ],
    "run": {
      "type": "noun",
      "meaning": "when you move fast on your feet for exercise"
    },
    "runner": {
      "type": "noun",
      "meaning": "a person who moves fast on foot, often in races"
    },
    "running": {
      "type": "noun",
      "meaning": "the sport of moving fast on foot"
    },
    "sail": {
      "type": "verb",
      "meaning": "to travel on water in a boat that uses the wind"
    },
    "sailing": {
      "type": "noun",
      "meaning": "the sport of traveling in a boat that uses the wind"
    },
    "scene": {
      "type": "noun",
      "meaning": "one part of a play, a movie or a book"
    },
    "score": [
      {
        "type": "verb",
        "meaning": "to get a point in a game"
      },
      {
        "type": "noun",
        "meaning": "the number of points in a game"
      }
    ],
    "singing": {
      "type": "noun",
      "meaning": "making music with your voice"
    },
    "ski": [
      {
        "type": "verb",
        "meaning": "to move on snow with long, thin things on your feet"
      },
      {
        "type": "noun",
        "meaning": "one of the two long, thin things for moving on snow"
      },
      {
        "type": "adjective",
        "meaning": "used for moving on snow"
      }
    ],
    "skiing": {
      "type": "noun",
      "meaning": "the sport of moving on snow on two long, thin things"
    },
    "soccer": {
      "type": "noun",
      "meaning": "a team game where players move a ball with their feet"
    },
    "stage": {
      "type": "noun",
      "meaning": "the part of a theater where actors or singers stand to perform"
    },
    "star": {
      "type": "verb",
      "meaning": "to have the main part in a movie or a play"
    },
    "toy": [
      {
        "type": "noun",
        "meaning": "a thing that a child plays with"
      },
      {
        "type": "adjective",
        "meaning": "made as a small thing to play with"
      }
    ],
    "train": {
      "type": "verb",
      "meaning": "to practice a sport to get better"
    },
    "voice": {
      "type": "noun",
      "meaning": "the sound that you make when you speak or sing"
    },
    "wedding": {
      "type": "noun",
      "meaning": "the day when two people marry, with a party"
    },
    "winner": {
      "type": "noun",
      "meaning": "the person or team that wins"
    },
    "app": {
      "type": "noun",
      "meaning": "a small program on a phone or a tablet"
    },
    "audio": [
      {
        "type": "noun",
        "meaning": "the sound of a video, a movie or a program"
      },
      {
        "type": "adjective",
        "meaning": "about sound"
      }
    ],
    "background": [
      {
        "type": "noun",
        "meaning": "the part behind the main people or things in a picture",
        "for": [
          "13"
        ]
      },
      {
        "type": "noun",
        "meaning": "where a person comes from and what they did before",
        "for": [
          "14"
        ]
      }
    ],
    "chat": [
      {
        "type": "verb",
        "meaning": "to talk or write to someone in a friendly way"
      },
      {
        "type": "noun",
        "meaning": "a friendly talk"
      }
    ],
    "code": {
      "type": "noun",
      "meaning": "numbers or letters that you need to open or use something"
    },
    "comment": {
      "type": "noun",
      "meaning": "a few words that say what you think about something"
    },
    "communicate": {
      "type": "verb",
      "meaning": "to share information with other people"
    },
    "connect": {
      "type": "verb",
      "meaning": "to join two things so that they work together"
    },
    "connected": {
      "type": "adjective",
      "meaning": "joined to something"
    },
    "data": {
      "type": "noun",
      "meaning": "facts and numbers, often on a computer"
    },
    "device": {
      "type": "noun",
      "meaning": "a small machine that does a job"
    },
    "digital": {
      "type": "adjective",
      "meaning": "using computers"
    },
    "document": {
      "type": "noun",
      "meaning": "a paper or a computer text with information"
    },
    "download": [
      {
        "type": "verb",
        "meaning": "to get something from the internet and save it"
      },
      {
        "type": "noun",
        "meaning": "something that you get from the internet and save"
      }
    ],
    "electronic": {
      "type": "adjective",
      "meaning": "using electricity and small computer parts"
    },
    "image": {
      "type": "noun",
      "meaning": "a picture, for example on a screen"
    },
    "invent": {
      "type": "verb",
      "meaning": "to make something new for the first time"
    },
    "invention": {
      "type": "noun",
      "meaning": "a new thing that someone makes for the first time"
    },
    "laptop": {
      "type": "noun",
      "meaning": "a small computer that you can carry"
    },
    "link": [
      {
        "type": "noun",
        "meaning": "words or a picture on a web page that take you to another page"
      },
      {
        "type": "verb",
        "meaning": "to join two things"
      }
    ],
    "listener": {
      "type": "noun",
      "meaning": "a person who listens, for example to the radio"
    },
    "mail": [
      {
        "type": "noun",
        "meaning": "letters and other things that people send to you"
      },
      {
        "type": "verb",
        "meaning": "to send a letter"
      }
    ],
    "media": {
      "type": "noun",
      "meaning": "television, radio, newspapers and the internet"
    },
    "network": {
      "type": "noun",
      "meaning": "computers or phones that are joined and can share things"
    },
    "print": {
      "type": "verb",
      "meaning": "to put words or pictures on paper with a machine"
    },
    "printer": {
      "type": "noun",
      "meaning": "a machine that puts words or pictures on paper"
    },
    "profile": {
      "type": "noun",
      "meaning": "a page with facts about you on a website"
    },
    "publish": {
      "type": "verb",
      "meaning": "to make a book or a story ready for people to buy or read"
    },
    "record": [
      {
        "type": "verb",
        "meaning": "to save sound or pictures so that you can use them later"
      },
      {
        "type": "noun",
        "meaning": "facts that someone writes down and keeps"
      }
    ],
    "recording": {
      "type": "noun",
      "meaning": "sound or pictures that someone saved"
    },
    "reply": [
      {
        "type": "verb",
        "meaning": "to answer"
      },
      {
        "type": "noun",
        "meaning": "an answer"
      }
    ],
    "report": {
      "type": "verb",
      "meaning": "to tell people about news or about something that happened"
    },
    "reporter": {
      "type": "noun",
      "meaning": "a person who tells the news on TV or in a newspaper"
    },
    "respond": {
      "type": "verb",
      "meaning": "to answer"
    },
    "response": {
      "type": "noun",
      "meaning": "an answer"
    },
    "review": [
      {
        "type": "noun",
        "meaning": "a text that says if a book or a movie is good"
      },
      {
        "type": "verb",
        "meaning": "to say what you think about a book or a movie"
      }
    ],
    "ring": [
      {
        "type": "verb",
        "meaning": "to make the sound of a telephone"
      },
      {
        "type": "noun",
        "meaning": "the sound that a telephone makes",
        "for": [
          "13"
        ]
      },
      {
        "type": "noun",
        "meaning": "a circle shape, or a round thing that you wear on a finger",
        "for": [
          "14"
        ]
      }
    ],
    "screen": {
      "type": "noun",
      "meaning": "the part of a TV, a phone or a computer where you see things"
    },
    "search": [
      {
        "type": "verb",
        "meaning": "to look for something"
      },
      {
        "type": "noun",
        "meaning": "when you look for something"
      }
    ],
    "series": {
      "type": "noun",
      "meaning": "several things of the same kind, like TV programs about the same people"
    },
    "site": {
      "type": "noun",
      "meaning": "a group of pages on the internet"
    },
    "smartphone": {
      "type": "noun",
      "meaning": "a phone that can use the internet and apps"
    },
    "stamp": {
      "type": "noun",
      "meaning": "a small piece of paper that you put on a letter before you mail it"
    },
    "system": {
      "type": "noun",
      "meaning": "a group of things or rules that work together"
    },
    "tablet": {
      "type": "noun",
      "meaning": "a small, thin computer that you hold in your hands"
    },
    "talk": {
      "type": "noun",
      "meaning": "when one person speaks to a group about a subject"
    },
    "technology": {
      "type": "noun",
      "meaning": "new machines and the science that people use to make them"
    },
    "text": {
      "type": "verb",
      "meaning": "to send a written message with a phone"
    },
    "user": {
      "type": "noun",
      "meaning": "a person who uses something"
    },
    "web": {
      "type": "noun",
      "meaning": "the part of the internet with pages of words and pictures"
    },
    "ability": {
      "type": "noun",
      "meaning": "being able to do something"
    },
    "advantage": {
      "type": "noun",
      "meaning": "something that helps you do better than others"
    },
    "affect": {
      "type": "verb",
      "meaning": "to change someone or something"
    },
    "ah": {
      "type": "exclamation",
      "meaning": "a word that you say when you understand or are surprised"
    },
    "alternative": {
      "type": "noun",
      "meaning": "a different thing that you can choose"
    },
    "appear": {
      "type": "verb",
      "meaning": "to start to be seen"
    },
    "average": [
      {
        "type": "adjective",
        "meaning": "usual, or in the middle"
      },
      {
        "type": "noun",
        "meaning": "the number in the middle of a group of numbers"
      }
    ],
    "avoid": {
      "type": "verb",
      "meaning": "to stay away from something"
    },
    "awful": {
      "type": "adjective",
      "meaning": "very bad"
    },
    "based": {
      "type": "adjective",
      "meaning": "using something as its start"
    },
    "belong": {
      "type": "verb",
      "meaning": "to be someone's thing"
    },
    "benefit": {
      "type": "noun",
      "meaning": "a good thing that you get from something"
    },
    "brilliant": {
      "type": "adjective",
      "meaning": "very good or very smart"
    },
    "careful": {
      "type": "adjective",
      "meaning": "thinking about what you do, so nothing bad happens"
    },
    "case": {
      "type": "noun",
      "meaning": "a problem or a situation that someone works on"
    },
    "cause": [
      {
        "type": "verb",
        "meaning": "to make something happen"
      },
      {
        "type": "noun",
        "meaning": "the reason why something happens"
      }
    ],
    "certain": {
      "type": "adjective",
      "meaning": "very sure"
    },
    "chance": {
      "type": "noun",
      "meaning": "when something can happen"
    },
    "choice": {
      "type": "noun",
      "meaning": "when you can choose, or the thing that you choose"
    },
    "circle": [
      {
        "type": "noun",
        "meaning": "a round shape"
      },
      {
        "type": "verb",
        "meaning": "to draw a round line around something"
      }
    ],
    "clear": {
      "type": "adjective",
      "meaning": "easy to understand or see"
    },
    "condition": {
      "type": "noun",
      "meaning": "how good or bad something is"
    },
    "consider": {
      "type": "verb",
      "meaning": "to think about something carefully"
    },
    "contain": {
      "type": "verb",
      "meaning": "to have something inside"
    },
    "control": [
      {
        "type": "verb",
        "meaning": "to make someone or something do what you want"
      },
      {
        "type": "noun",
        "meaning": "the power to make someone or something do what you want"
      }
    ],
    "cover": {
      "type": "verb",
      "meaning": "to put something over a thing"
    },
    "decision": {
      "type": "noun",
      "meaning": "what you choose after you think"
    },
    "depend": {
      "type": "verb",
      "meaning": "to need someone or something"
    },
    "develop": {
      "type": "verb",
      "meaning": "to grow or change into something bigger or better"
    },
    "disagree": {
      "type": "verb",
      "meaning": "to think that someone is not right"
    },
    "disappear": {
      "type": "verb",
      "meaning": "to go away, so that people can't see it"
    },
    "discover": {
      "type": "verb",
      "meaning": "to find something for the first time"
    },
    "discovery": {
      "type": "noun",
      "meaning": "when someone finds something for the first time"
    },
    "discussion": {
      "type": "noun",
      "meaning": "when people talk about a subject"
    },
    "dream": [
      {
        "type": "noun",
        "meaning": "what you see in your head when you sleep"
      },
      {
        "type": "verb",
        "meaning": "to see things in your head when you sleep"
      }
    ],
    "drop": {
      "type": "verb",
      "meaning": "to let something fall"
    },
    "effect": {
      "type": "noun",
      "meaning": "a change that happens because of something"
    },
    "enormous": {
      "type": "adjective",
      "meaning": "very, very big"
    },
    "exact": {
      "type": "adjective",
      "meaning": "completely right, to the smallest detail"
    },
    "excellent": {
      "type": "adjective",
      "meaning": "very, very good"
    },
    "exist": {
      "type": "verb",
      "meaning": "to be real"
    },
    "express": {
      "type": "verb",
      "meaning": "to show a feeling or an idea with words"
    },
    "expression": {
      "type": "noun",
      "meaning": "the look on your face, or words that you use"
    },
    "extreme": {
      "type": "adjective",
      "meaning": "much more than usual"
    },
    "fair": {
      "type": "adjective",
      "meaning": "right and the same for everyone"
    },
    "figure": {
      "type": "noun",
      "meaning": "a number"
    },
    "focus": [
      {
        "type": "verb",
        "meaning": "to give all your attention to something"
      },
      {
        "type": "noun",
        "meaning": "the thing that gets the most attention"
      }
    ],
    "following": {
      "type": "adjective",
      "meaning": "that comes next"
    },
    "future": {
      "type": "adjective",
      "meaning": "that will happen later"
    },
    "gap": {
      "type": "noun",
      "meaning": "an empty space between two things"
    },
    "general": {
      "type": "adjective",
      "meaning": "about most things or people"
    },
    "god": {
      "type": "noun",
      "meaning": "a being that some people believe in and that has great power"
    },
    "good": {
      "type": "noun",
      "meaning": "what is right and helps people"
    },
    "hope": {
      "type": "noun",
      "meaning": "the feeling that something good can happen"
    },
    "huge": {
      "type": "adjective",
      "meaning": "very, very big"
    },
    "ideal": {
      "type": "adjective",
      "meaning": "the best possible"
    },
    "impossible": {
      "type": "adjective",
      "meaning": "that nobody can do"
    },
    "increase": [
      {
        "type": "verb",
        "meaning": "to become bigger, or to make something bigger"
      },
      {
        "type": "noun",
        "meaning": "when something becomes bigger"
      }
    ],
    "incredible": {
      "type": "adjective",
      "meaning": "very hard to believe"
    },
    "introduction": {
      "type": "noun",
      "meaning": "the first part of a book or a talk"
    },
    "involve": {
      "type": "verb",
      "meaning": "to have something as a part"
    },
    "last": {
      "type": "verb",
      "meaning": "to go on for a time"
    },
    "likely": {
      "type": "adjective",
      "meaning": "that will probably happen"
    },
    "low": [
      {
        "type": "adjective",
        "meaning": "close to the ground"
      },
      {
        "type": "adverb",
        "meaning": "close to the ground"
      }
    ],
    "major": {
      "type": "adjective",
      "meaning": "very important or big"
    },
    "matter": [
      {
        "type": "verb",
        "meaning": "to be important"
      },
      {
        "type": "noun",
        "meaning": "a subject or a problem"
      }
    ],
    "mind": [
      {
        "type": "verb",
        "meaning": "to not like something, or to feel that it is a problem"
      },
      {
        "type": "noun",
        "meaning": "the part of you that thinks"
      }
    ],
    "missing": {
      "type": "adjective",
      "meaning": "not there, when it should be there"
    },
    "necessary": {
      "type": "adjective",
      "meaning": "that you really need"
    },
    "need": {
      "type": "noun",
      "meaning": "when you must have something"
    },
    "option": {
      "type": "noun",
      "meaning": "something that you can choose"
    },
    "original": {
      "type": "adjective",
      "meaning": "the first one, not a copy"
    },
    "own": {
      "type": "verb",
      "meaning": "to have something that is yours"
    },
    "particular": {
      "type": "adjective",
      "meaning": "one special thing, not just any"
    },
    "permission": {
      "type": "noun",
      "meaning": "when someone says that you can do something"
    },
    "position": {
      "type": "noun",
      "meaning": "the place where someone or something is"
    },
    "possession": {
      "type": "noun",
      "meaning": "a thing that you have"
    },
    "possibility": {
      "type": "noun",
      "meaning": "something that can happen"
    },
    "prevent": {
      "type": "verb",
      "meaning": "to stop something before it happens"
    },
    "promise": [
      {
        "type": "verb",
        "meaning": "to say that you will really do something"
      },
      {
        "type": "noun",
        "meaning": "when you say that you will really do something"
      }
    ],
    "provide": {
      "type": "verb",
      "meaning": "to give people what they need"
    },
    "raise": {
      "type": "verb",
      "meaning": "to move something to a higher place"
    },
    "react": {
      "type": "verb",
      "meaning": "to do or say something because of what happened"
    },
    "recommend": {
      "type": "verb",
      "meaning": "to say that something is good"
    },
    "refuse": {
      "type": "verb",
      "meaning": "to say no to something"
    },
    "remove": {
      "type": "verb",
      "meaning": "to take something away"
    },
    "replace": {
      "type": "verb",
      "meaning": "to put a new thing or person where the old one was"
    },
    "request": {
      "type": "noun",
      "meaning": "when you ask for something in a polite way"
    },
    "safe": {
      "type": "adjective",
      "meaning": "away from danger"
    },
    "secret": [
      {
        "type": "adjective",
        "meaning": "that other people must not know"
      },
      {
        "type": "noun",
        "meaning": "something that you don't tell other people"
      }
    ],
    "sense": {
      "type": "noun",
      "meaning": "a good reason or meaning, or one of the ways that you see, hear or feel"
    },
    "separate": {
      "type": "adjective",
      "meaning": "not together"
    },
    "shape": {
      "type": "noun",
      "meaning": "the form of a thing, like a square or a circle"
    },
    "simple": {
      "type": "adjective",
      "meaning": "easy to understand or do"
    },
    "society": {
      "type": "noun",
      "meaning": "all the people who live together in a country"
    },
    "sort": {
      "type": "noun",
      "meaning": "a kind or type"
    },
    "specific": {
      "type": "adjective",
      "meaning": "clear and exact"
    },
    "step": {
      "type": "noun",
      "meaning": "one movement of your foot when you walk"
    },
    "strange": {
      "type": "adjective",
      "meaning": "not usual, and hard to understand"
    },
    "suggestion": {
      "type": "noun",
      "meaning": "an idea that you give to others"
    },
    "support": [
      {
        "type": "verb",
        "meaning": "to help someone and agree with them"
      },
      {
        "type": "noun",
        "meaning": "help that you give to someone"
      }
    ],
    "surprising": {
      "type": "adjective",
      "meaning": "that you did not think would happen"
    },
    "tradition": {
      "type": "noun",
      "meaning": "something that people do in the same way for many years"
    },
    "traditional": {
      "type": "adjective",
      "meaning": "done in the same way for many years"
    },
    "trouble": {
      "type": "noun",
      "meaning": "problems or difficult things"
    },
    "unusual": {
      "type": "adjective",
      "meaning": "that does not happen often"
    },
    "use": {
      "type": "noun",
      "meaning": "what you can do with a thing"
    },
    "variety": {
      "type": "noun",
      "meaning": "many different kinds"
    },
    "view": {
      "type": "noun",
      "meaning": "what you think about something, or what you can see from a place"
    },
    "whole": {
      "type": "adjective",
      "meaning": "complete, with every part"
    },
    "wow": {
      "type": "exclamation",
      "meaning": "a word that you say when something is very good or surprising"
    },
    "adult": { "type": "adjective", "meaning": "grown up; not a child" },
    "alone": [
      { "type": "adjective", "meaning": "with no other people" },
      { "type": "adverb", "meaning": "without other people" }
    ],
    "argue": { "type": "verb", "meaning": "to talk with someone who does not agree with you, in an angry way" },
    "argument": { "type": "noun", "meaning": "an angry talk between people who do not agree" },
    "behave": { "type": "verb", "meaning": "to act in a certain way, good or bad" },
    "behavior": { "type": "noun", "meaning": "the way a person acts" },
    "couple": { "type": "noun", "meaning": "two people who are together" },
    "crazy": { "type": "adjective", "meaning": "very strange; not normal" },
    "creative": { "type": "adjective", "meaning": "good at making new things and having new ideas" },
    "cry": { "type": "verb", "meaning": "to let water come from your eyes because you are sad or hurt" },
    "divorced": { "type": "adjective", "meaning": "no longer married because the husband and wife ended it" },
    "fear": { "type": "noun", "meaning": "the feeling of being afraid" },
    "female": [
      { "type": "adjective", "meaning": "of a woman or a girl, not male" },
      { "type": "noun", "meaning": "a woman or a girl" }
    ],
    "greet": { "type": "verb", "meaning": "to say hello when you meet someone" },
    "guy": { "type": "noun", "meaning": "a man" },
    "helpful": { "type": "adjective", "meaning": "ready to help other people" },
    "human": [
      { "type": "noun", "meaning": "a person" },
      { "type": "adjective", "meaning": "of people, not of animals or machines" }
    ],
    "independent": { "type": "adjective", "meaning": "able to live without help from other people" },
    "individual": [
      { "type": "noun", "meaning": "one person, not a group" },
      { "type": "adjective", "meaning": "for one person, not for a group" }
    ],
    "intelligent": { "type": "adjective", "meaning": "good at learning and understanding things" },
    "invitation": { "type": "noun", "meaning": "a card or message that asks you to come to an event" },
    "invite": { "type": "verb", "meaning": "to ask someone to come to an event" },
    "kid": { "type": "noun", "meaning": "a child" },
    "lady": { "type": "noun", "meaning": "a woman, often an older one" },
    "laughter": { "type": "noun", "meaning": "the sound that people make when something is funny" },
    "lazy": { "type": "adjective", "meaning": "not wanting to work or to do anything" },
    "luck": { "type": "noun", "meaning": "good or bad things that happen to you by chance" },
    "lucky": { "type": "adjective", "meaning": "having good things happen to you by chance" },
    "male": [
      { "type": "adjective", "meaning": "of a man or a boy, not female" },
      { "type": "noun", "meaning": "a man or a boy" }
    ],
    "manner": { "type": "noun", "meaning": "the way you do something or act" },
    "marry": { "type": "verb", "meaning": "to become husband and wife" },
    "nervous": { "type": "adjective", "meaning": "a little afraid or worried about something that will happen" },
    "personality": { "type": "noun", "meaning": "all the things that make a person special, for example kind or funny" },
    "please": { "type": "verb", "meaning": "to make someone happy" },
    "pleased": { "type": "adjective", "meaning": "happy about something" },
    "polite": { "type": "adjective", "meaning": "kind and with good manners, for example saying please and thank you" },
    "relationship": { "type": "noun", "meaning": "the way two people feel and act with each other" },
    "rude": { "type": "adjective", "meaning": "not polite and not nice to other people" },
    "scared": { "type": "adjective", "meaning": "afraid" },
    "scary": { "type": "adjective", "meaning": "making you afraid" },
    "serious": { "type": "adjective", "meaning": "not smiling or joking, or very important" },
    "shout": [
      { "type": "verb", "meaning": "to say something very loudly" },
      { "type": "noun", "meaning": "a very loud word or sound from a person" }
    ],
    "single": [
      { "type": "adjective", "meaning": "not married and with no partner" },
      { "type": "noun", "meaning": "a person who is not married and has no partner" }
    ],
    "sir": { "type": "noun", "meaning": "a polite word that you use for a man" },
    "social": { "type": "adjective", "meaning": "liking to be with other people" },
    "stupid": { "type": "adjective", "meaning": "showing bad thinking; not a good idea" },
    "surprise": [
      { "type": "verb", "meaning": "to do something that a person does not expect" },
      { "type": "noun", "meaning": "something that you did not expect" }
    ],
    "surprised": { "type": "adjective", "meaning": "feeling that something was not expected" },
    "teenage": { "type": "adjective", "meaning": "of people who are between thirteen and nineteen years old" },
    "twin": [
      { "type": "noun", "meaning": "one of two children born to the same mother at the same time" },
      { "type": "adjective", "meaning": "used for two things that match, for example two beds" }
    ],
    "unhappy": { "type": "adjective", "meaning": "not happy; sad" },
    "welcome": { "type": "noun", "meaning": "the friendly way you greet people who arrive" },
    "worried": { "type": "adjective", "meaning": "afraid that something bad will happen" },
    "arrange": { "type": "verb", "meaning": "to plan something before it happens, or to put things in a certain order" },
    "arrangement": { "type": "noun", "meaning": "a plan that you make with someone before something happens" },
    "asleep": { "type": "adjective", "meaning": "sleeping" },
    "century": { "type": "noun", "meaning": "a time of one hundred years" },
    "daily": { "type": "adjective", "meaning": "happening every day" },
    "diary": { "type": "noun", "meaning": "a book where you write about your days" },
    "everyday": { "type": "adjective", "meaning": "used on normal days, not on special days" },
    "first": { "type": "noun", "meaning": "the day number one of a month" },
    "habit": { "type": "noun", "meaning": "something that you do again and again, often without thinking" },
    "later": { "type": "adjective", "meaning": "coming after a certain time" },
    "lifestyle": { "type": "noun", "meaning": "the way a person lives" },
    "normal": { "type": "adjective", "meaning": "usual and not strange" },
    "ordinary": { "type": "adjective", "meaning": "not special" },
    "recent": { "type": "adjective", "meaning": "from a short time ago" },
    "regular": { "type": "adjective", "meaning": "happening again and again at the same times" },
    "schedule": { "type": "noun", "meaning": "a list of times when things happen" },
    "sleep": { "type": "noun", "meaning": "the rest that you get when you close your eyes" },
    "start": { "type": "noun", "meaning": "the first part of something" },
    "third": { "type": "noun", "meaning": "the day number three of a month" },
    "typical": { "type": "adjective", "meaning": "showing what something is usually like" },
    "usual": { "type": "adjective", "meaning": "normal and happening most of the time" },
    "wait": { "type": "noun", "meaning": "a time when you stay until something happens" },
    "wash": { "type": "noun", "meaning": "the act of cleaning something with water" }
  }
});
