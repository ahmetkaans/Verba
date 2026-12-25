/* Questions: B1 Vocabulary, theme 3 Shopping and Money (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "B1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "B1|vocabulary|3|mc|easy": [
    {"type": "mc", "prompt": "I found an old ___ under the bed; it was worth only a few cents.", "options": ["coin", "diamond", "tax", "curtain"], "explanation": "Coins are money made of metal."},
    {"type": "mc", "prompt": "Keep the ___ in case you want to bring the shoes back to the shop.", "options": ["receipt", "coin", "ad", "pipe"], "explanation": "Shops give a receipt when you pay."},
    {"type": "mc", "prompt": "Members get a ten percent ___, so the jacket cost me less.", "options": ["discount", "tax", "diamond", "ceremony"], "explanation": "You pay less when there is a discount."},
    {"type": "mc", "prompt": "I saw that ___ on TV for a new phone that has a better camera.", "options": ["ad", "label", "discount", "shelf"], "explanation": "Companies use ads to sell things."},
    {"type": "mc", "prompt": "She only buys sports shoes of one ___, because she says they fit best.", "options": ["brand", "sample", "ad", "ceiling"], "explanation": "Companies give their products a brand name.", "targetType": "noun"},
    {"type": "mc", "prompt": "The ___ on the jacket says that you should not put it in hot water.", "options": ["label", "coin", "tax", "nail"], "explanation": "Look at the label for facts about clothes.", "targetType": "noun"},
    {"type": "mc", "prompt": "Her ring has a small ___ that shines in the sun.", "options": ["diamond", "label", "ad", "custom"], "explanation": "Diamonds are very bright, hard stones."},
    {"type": "mc", "prompt": "The government uses the money from each ___ to build schools and hospitals.", "options": ["tax", "receipt", "brand", "fence"], "explanation": "Tax money pays for public things.", "targetType": "noun"}
  ],
  "B1|vocabulary|3|mc|medium": [
    {"type": "mc", "prompt": "I opened a bank ___ so that my pay goes there every month.", "options": ["account", "pack", "payment", "range"], "explanation": "An account is where a bank keeps your money."},
    {"type": "mc", "prompt": "Your last ___ is late, so please send the money by Friday.", "options": ["payment", "luxury", "value", "package"], "explanation": "A payment is money that you send for something."},
    {"type": "mc", "prompt": "A large ___ has been left outside my door by someone from the post office.", "options": ["package", "account", "value", "export"], "explanation": "The box that someone sends you is a package."},
    {"type": "mc", "prompt": "She bought a ___ of six pencils at the station.", "options": ["pack", "luxury", "value", "ceremony"], "explanation": "Pencils are often sold in a pack."},
    {"type": "mc", "prompt": "The shop gave out a free ___ of the new cheese: just one small bite for each person.", "options": ["sample", "payment", "currency", "package"], "explanation": "Trying a sample is free."},
    {"type": "mc", "prompt": "The waiter listened to our ___ about the cold soup and brought us a new one.", "options": ["complaint", "pack", "percentage", "chain"], "explanation": "People make a complaint when something is wrong."},
    {"type": "mc", "prompt": "The old painting turned out to be so ___ that it is now kept in a safe place.", "options": ["valuable", "total", "used", "financial"], "explanation": "Valuable things are worth a lot of money."},
    {"type": "mc", "prompt": "The ___ of this house has gone up since the area became popular.", "options": ["value", "account", "package", "range"], "explanation": "The value is what it is worth."}
  ],
  "B1|vocabulary|3|mc|hard": [
    {"type": "mc", "prompt": "I have just bought two shirts for the price of one. It was a great ___!", "options": ["deal", "raise", "cut", "receipt"], "explanation": "Two for the price of one is a great deal."},
    {"type": "mc", "prompt": "There is an extra ___ of five dollars if you want your food brought to your house.", "options": ["charge", "deal", "drop", "spending"], "explanation": "A charge is money that you must pay for a service.", "targetType": "noun"},
    {"type": "mc", "prompt": "We divided the bill, and everyone paid their ___ of it.", "options": ["share", "cut", "set", "rent"], "explanation": "Everyone paid their share of the money."},
    {"type": "mc", "prompt": "After a year of hard work, my boss gave me a ___ of two hundred dollars.", "options": ["raise", "drop", "chain", "deal"], "explanation": "After a raise, you earn more."},
    {"type": "mc", "prompt": "Shops are offering a big price ___ this week, so everything is cheaper.", "options": ["cut", "raise", "charge", "rent"], "explanation": "After a price cut, you pay less."},
    {"type": "mc", "prompt": "There was a sharp ___ in sales after the new shop opened next door.", "options": ["drop", "deal", "raise", "set"], "explanation": "Fewer sales means a drop."},
    {"type": "mc", "prompt": "My apartment is too expensive: the ___ is half of my pay.", "options": ["rent", "share", "balance", "pack"], "explanation": "Rent is the money for a home.", "targetType": "noun"},
    {"type": "mc", "prompt": "Our family has to reduce its ___ this month, so we won't eat out.", "options": ["spending", "share", "complaint", "luxury"], "explanation": "Spending is the money that you use."}
  ],
  "B1|vocabulary|3|mc|veryhard": [
    {"type": "mc", "prompt": "When he died, his ___, a house and some land, was left to his three children.", "options": ["property", "trade", "supply", "rent"], "explanation": "Property is land and buildings that you own."},
    {"type": "mc", "prompt": "The company will ___ its new drink with ads on buses and TV.", "options": ["market", "consume", "export", "afford"], "explanation": "To market a product is to try to sell it."},
    {"type": "mc", "prompt": "The two countries signed an agreement that makes ___ between them much easier.", "options": ["trade", "profit", "export", "rent"], "explanation": "Trade is buying and selling between countries.", "targetType": "noun"},
    {"type": "mc", "prompt": "We have a good ___ of water in the house in case there is a problem.", "options": ["supply", "percentage", "import", "consumer"], "explanation": "Stored water is a supply for later.", "targetType": "noun"},
    {"type": "mc", "prompt": "The company has had ___ problems for months and cannot pay its bills.", "options": ["financial", "valuable", "total", "worth"], "explanation": "Financial means about money."},
    {"type": "mc", "prompt": "He bought the car for 5,000 dollars and sold it for 6,000, so he made a good ___.", "options": ["profit", "supply", "property", "tax"], "explanation": "Profit is the money you make."},
    {"type": "mc", "prompt": "She wants to ___ some of the money she saved in a small new company.", "options": ["invest", "market", "import", "donate"], "explanation": "To invest is to put money in to get more."},
    {"type": "mc", "prompt": "People in my country ___ a lot of coffee at breakfast.", "options": ["consume", "export", "donate", "afford"], "explanation": "To consume is to use or drink something."}
  ],
  "B1|vocabulary|3|fill|easy": [
    {"type": "fill", "before": "If the sweater is too small, you can ", "after": " it for a bigger one.", "answer": "exchange", "bank": ["exchange", "market", "invest"], "explanation": "To exchange is to get a different thing.", "targetType": "verb"},
    {"type": "fill", "before": "The shop will ", "after": " the new bed to your house on Monday.", "answer": "deliver", "bank": ["deliver", "exchange", "invest"], "explanation": "To deliver is to bring goods to you."},
    {"type": "fill", "before": "I can't ", "after": " to buy a new car this year.", "answer": "afford", "bank": ["afford", "deliver", "consume"], "explanation": "To afford is to have enough money."},
    {"type": "fill", "before": "This old stamp is ", "after": " a lot of money today.", "answer": "worth", "bank": ["worth", "used", "total"], "explanation": "Worth shows what something would cost."},
    {"type": "fill", "before": "We couldn't buy a new bike, so we got a ", "after": " one from a neighbor.", "answer": "used", "bank": ["used", "total", "financial"], "explanation": "Used things had an owner before."},
    {"type": "fill", "before": "I need a one dollar ", "after": " for the machine.", "answer": "coin", "bank": ["coin", "ad", "diamond"], "explanation": "A coin is a small piece of money."},
    {"type": "fill", "before": "The shop gave me a paper ", "after": " with the date and prices, but I lost it.", "answer": "receipt", "bank": ["receipt", "brand", "coin"], "explanation": "A receipt is the paper you get after paying."},
    {"type": "fill", "before": "Students get a ", "after": " of twenty percent at this museum.", "answer": "discount", "bank": ["discount", "label", "brand"], "explanation": "A discount makes something cheaper."}
  ],
  "B1|vocabulary|3|fill|medium": [
    {"type": "fill", "before": "The ", "after": " price, including tax, is eighty dollars.", "answer": "total", "bank": ["total", "used", "valuable"], "explanation": "Total means including everything.", "targetType": "adjective"},
    {"type": "fill", "before": "Every month we ", "after": " some food to families who need it.", "answer": "donate", "bank": ["donate", "afford", "consume"], "explanation": "To donate is to give things to help."},
    {"type": "fill", "before": "For us, a hot bath after work is a real ", "after": ".", "answer": "luxury", "bank": ["luxury", "complaint", "payment"], "explanation": "A luxury is a pleasant thing that you do not need."},
    {"type": "fill", "before": "Before our trip, we changed some money into the local ", "after": ".", "answer": "currency", "bank": ["currency", "sample", "percentage"], "explanation": "A currency is the money of a country."},
    {"type": "fill", "before": "My bank ", "after": " is empty until I get paid next week.", "answer": "account", "bank": ["account", "currency", "share"], "explanation": "Banks keep your money in an account."},
    {"type": "fill", "before": "You can make your ", "after": " online or in cash.", "answer": "payment", "bank": ["payment", "account", "package"], "explanation": "You make a payment to pay for something."},
    {"type": "fill", "before": "A ", "after": " that was brought by the mail carrier this morning is waiting for you.", "answer": "package", "bank": ["package", "percentage", "chain"], "explanation": "A package arrives by mail."},
    {"type": "fill", "before": "I bought a ", "after": " of six batteries.", "answer": "pack", "bank": ["pack", "currency", "range"], "explanation": "A pack holds several of the same thing."}
  ],
  "B1|vocabulary|3|fill|hard": [
    {"type": "fill", "before": "The shop offers a wide ", "after": " of shoes in all sizes.", "answer": "range", "bank": ["range", "cut", "sample", "complaint"], "explanation": "A range is a choice of things."},
    {"type": "fill", "before": "He gave me a ", "after": " of pens for my birthday.", "answer": "set", "bank": ["set", "chain", "currency", "sample"], "explanation": "A set is a group of things that belong together.", "targetType": "noun"},
    {"type": "fill", "before": "This coffee shop belongs to a big ", "after": " which has shops all over the world.", "answer": "chain", "bank": ["chain", "set", "balance", "receipt"], "explanation": "A chain is many shops with one owner."},
    {"type": "fill", "before": "My bank ", "after": " shows only fifty dollars.", "answer": "balance", "bank": ["balance", "range", "share", "receipt"], "explanation": "The balance is what is left in the account.", "targetType": "noun"},
    {"type": "fill", "before": "We got a great ", "after": " on our new sofa: it was half the usual price.", "answer": "deal", "bank": ["deal", "charge", "balance", "pack"], "explanation": "A deal is a very good price."},
    {"type": "fill", "before": "The hotel adds a small ", "after": " for using the swimming pool.", "answer": "charge", "bank": ["charge", "deal", "raise", "luxury"], "explanation": "A charge is money for a service.", "targetType": "noun"},
    {"type": "fill", "before": "Each of us paid an equal ", "after": " of the cost of the gift.", "answer": "share", "bank": ["share", "drop", "account", "complaint"], "explanation": "A share is your part."},
    {"type": "fill", "before": "My sister asked her boss for a pay ", "after": ".", "answer": "raise", "bank": ["raise", "cut", "charge", "set"], "explanation": "A raise is more money in your pay."}
  ],
  "B1|vocabulary|3|fill|veryhard": [
    {"type": "fill", "before": "Every ", "after": " has the right to bring back a broken product.", "answer": "consumer", "bank": ["consumer", "supply", "trade", "discount"], "explanation": "A consumer is a person who buys things."},
    {"type": "fill", "before": "Oil is a major ", "after": " for countries that have none of their own.", "answer": "import", "bank": ["import", "profit", "consumer", "payment"], "explanation": "An import is something a country buys from another country.", "targetType": "noun"},
    {"type": "fill", "before": "Coffee is Brazil's most famous ", "after": ": ships take it to other countries.", "answer": "export", "bank": ["export", "supply", "property", "charge"], "explanation": "An export is something a country sells to another country.", "targetType": "noun"},
    {"type": "fill", "before": "What ", "after": " of the students here walk to school?", "answer": "percentage", "bank": ["percentage", "trade", "import", "discount"], "explanation": "A percentage is a part of one hundred."},
    {"type": "fill", "before": "The sign said \"Private ", "after": " \", so we did not walk across the field.", "answer": "property", "bank": ["property", "trade", "consumer", "discount"], "explanation": "Property is land that someone owns."},
    {"type": "fill", "before": "Companies spend a lot of money to ", "after": " their new products to young people.", "answer": "market", "bank": ["market", "import", "donate", "exchange"], "explanation": "To market a product is to try to sell it."},
    {"type": "fill", "before": "The ", "after": " in fruit between the two countries has grown quickly.", "answer": "trade", "bank": ["trade", "profit", "consumer", "property"], "explanation": "Trade is buying and selling.", "targetType": "noun"},
    {"type": "fill", "before": "The village lost its water ", "after": " after the storm broke the pipes.", "answer": "supply", "bank": ["supply", "profit", "property", "balance"], "explanation": "A water supply is the water that comes to people.", "targetType": "noun"}
  ],
  "B1|vocabulary|3|tf|easy": [
    {"type": "tf", "prompt": "An ad is a message that tries to sell you something.", "answer": true, "target": "ad", "explanation": "Ads try to make people buy."},
    {"type": "tf", "prompt": "A brand is a kind of tax that you pay when you shop.", "answer": false, "target": "brand", "explanation": "A brand is the name of a company's product.", "targetType": "noun"},
    {"type": "tf", "prompt": "You can often find the washing instructions on a clothes label.", "answer": true, "target": "label", "explanation": "Labels give facts about clothes.", "targetType": "noun"},
    {"type": "tf", "prompt": "A diamond is a soft food that you eat for lunch.", "answer": false, "target": "diamond", "explanation": "A diamond is a very hard stone."},
    {"type": "tf", "prompt": "Tax is money that people pay to the government.", "answer": true, "target": "tax", "explanation": "Governments collect tax.", "targetType": "noun"},
    {"type": "tf", "prompt": "If you exchange a shirt, you keep it and pay for it twice.", "answer": false, "target": "exchange", "explanation": "You give it back and get another thing.", "targetType": "verb"},
    {"type": "tf", "prompt": "Companies can deliver goods by taking them to people's homes.", "answer": true, "target": "deliver", "explanation": "To deliver is to bring things to your door."},
    {"type": "tf", "prompt": "If you can't afford something, you have too much money for it.", "answer": false, "target": "afford", "explanation": "You do not have enough money."}
  ],
  "B1|vocabulary|3|tf|medium": [
    {"type": "tf", "prompt": "A sample is the whole product that you pay the full price for.", "answer": false, "target": "sample", "explanation": "A sample is a small amount that you try for free."},
    {"type": "tf", "prompt": "People usually make a complaint when they are very happy with a service.", "answer": false, "target": "complaint", "explanation": "A complaint shows that you are unhappy."},
    {"type": "tf", "prompt": "A valuable ring is worth a lot of money.", "answer": true, "target": "valuable", "explanation": "Valuable things cost a lot."},
    {"type": "tf", "prompt": "The value of a car usually goes up as it gets very old and broken.", "answer": false, "target": "value", "explanation": "Old, broken cars are worth less."},
    {"type": "tf", "prompt": "The total of two and three is five.", "answer": true, "target": "total", "explanation": "The total is everything added together.", "targetType": "adjective"},
    {"type": "tf", "prompt": "When you donate clothes, you sell them for a high price.", "answer": false, "target": "donate", "explanation": "To donate is to give for free."},
    {"type": "tf", "prompt": "A luxury is something nice that you can live without.", "answer": true, "target": "luxury", "explanation": "A luxury is a pleasant extra."},
    {"type": "tf", "prompt": "The euro is a currency that many countries use.", "answer": true, "target": "currency", "explanation": "A currency is the money of a country."}
  ],
  "B1|vocabulary|3|tf|hard": [
    {"type": "tf", "prompt": "A cut in prices means that things become more expensive.", "answer": false, "target": "cut", "explanation": "After a price cut, you pay less."},
    {"type": "tf", "prompt": "A drop in sales means that the shop is selling less.", "answer": true, "target": "drop", "explanation": "A drop is a fall."},
    {"type": "tf", "prompt": "Rent is money that you pay to live in a home you do not own.", "answer": true, "target": "rent", "explanation": "Rent goes to the owner.", "targetType": "noun"},
    {"type": "tf", "prompt": "Your spending is the money that you save and never use.", "answer": false, "target": "spending", "explanation": "Spending is money you use to buy things."},
    {"type": "tf", "prompt": "A shop with a wide range has only one thing to sell.", "answer": false, "target": "range", "explanation": "A wide range means many choices."},
    {"type": "tf", "prompt": "A set of plates is a group of plates that go together.", "answer": true, "target": "set", "explanation": "A set belongs together.", "targetType": "noun"},
    {"type": "tf", "prompt": "A chain of shops usually has the same name in many places.", "answer": true, "target": "chain", "explanation": "Chain shops share an owner and a name."},
    {"type": "tf", "prompt": "Your bank balance is the amount of money that you must give back to a friend.", "answer": false, "target": "balance", "explanation": "The balance is the money in your account.", "targetType": "noun"}
  ],
  "B1|vocabulary|3|tf|veryhard": [
    {"type": "tf", "prompt": "Financial advice is advice about money.", "answer": true, "target": "financial", "explanation": "Financial means about money."},
    {"type": "tf", "prompt": "Profit is the money that a company loses when it sells less.", "answer": false, "target": "profit", "explanation": "Profit is money that you make."},
    {"type": "tf", "prompt": "When you invest money, you hope to get more money back later.", "answer": true, "target": "invest", "explanation": "Investing aims to get more."},
    {"type": "tf", "prompt": "If you consume less water, you use more of it.", "answer": false, "target": "consume", "explanation": "To consume less is to use less."},
    {"type": "tf", "prompt": "A consumer is a person who buys and uses products.", "answer": true, "target": "consumer", "explanation": "Consumers buy things."},
    {"type": "tf", "prompt": "An import is something that a country sends away to sell.", "answer": false, "target": "import", "explanation": "Another country is where imports come from.", "targetType": "noun"},
    {"type": "tf", "prompt": "An export is a product that a country sells to another country.", "answer": true, "target": "export", "explanation": "Exports go to other countries.", "targetType": "noun"},
    {"type": "tf", "prompt": "A percentage is a way of saying how heavy something is.", "answer": false, "target": "percentage", "explanation": "A percentage is a part of a hundred."}
  ],
  "B1|vocabulary|3|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "worth", "right": "having a certain value"}, {"left": "used", "right": "not new"}, {"left": "coin", "right": "metal money"}, {"left": "receipt", "right": "it shows what you paid"}], "explanation": "I paid one coin for a used book. It was worth more, and I kept the receipt."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "discount", "right": "a lower price than usual"}, {"left": "ad", "right": "it asks you to buy something"}, {"left": "brand", "right": "the company name on a product", "type": "noun"}, {"left": "label", "right": "a small piece of paper on a product with facts about it", "type": "noun"}], "explanation": "The ad shows a discount on a famous brand. Check the label before you buy."}
  ],
  "B1|vocabulary|3|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "account", "right": "your place for money at a bank"}, {"left": "payment", "right": "money that you pay"}, {"left": "package", "right": "a box that comes by mail"}, {"left": "pack", "right": "several of the same thing sold together"}], "explanation": "She paid for the pencils from her account in one payment. Today a package came with a pack of twelve inside."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "sample", "right": "a free taste or try"}, {"left": "complaint", "right": "words from an unhappy customer"}, {"left": "valuable", "right": "very expensive or important to you"}, {"left": "value", "right": "what something is worth"}], "explanation": "A free sample of hand cream damaged Anna's ring. The ring was very valuable, so she made a complaint and asked the shop to pay its value."}
  ],
  "B1|vocabulary|3|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "deal", "right": "what you get when you buy two shirts for the price of one"}, {"left": "charge", "right": "extra money for a service", "type": "noun"}, {"left": "share", "right": "your part"}, {"left": "raise", "right": "more pay"}], "explanation": "My boss gave me a raise, so I can pay my share of the bill. I also got a good deal on a bike, with no extra charge."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "cut", "right": "money that is taken away from your pay or from a price"}, {"left": "drop", "right": "a fall in a number, for example in sales"}, {"left": "rent", "right": "money for a home each month", "type": "noun"}, {"left": "spending", "right": "money used for buying"}], "explanation": "After a cut in pay and a drop in sales, we must reduce spending, or we cannot pay the rent."}
  ],
  "B1|vocabulary|3|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "property", "right": "land or buildings"}, {"left": "market", "right": "to try to sell with ads"}, {"left": "trade", "right": "what two countries do when one sends coffee and the other sends cars", "type": "noun"}, {"left": "supply", "right": "what is ready to use", "type": "noun"}], "explanation": "Our company owns property near the port. We keep a large supply of coffee there, market it well and trade with other countries."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "financial", "right": "connected with money"}, {"left": "profit", "right": "money you make from selling"}, {"left": "invest", "right": "to put money in to get more back"}, {"left": "consume", "right": "to use up or eat"}], "explanation": "If you consume less, you have more money to invest. A good financial plan can then help you make a profit."}
  ]
});
