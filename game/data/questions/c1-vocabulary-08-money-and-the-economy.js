/* Questions: C1 Vocabulary, theme 8 Money and the Economy (16 quizzes: 4 types x 4 difficulties). One entry per quiz.
   Key: "level|category|topicIndex|type|difficulty" (e.g. "C1|vocabulary|0|mc|easy"). Value: an array of question
   objects; shapes in README.md "Question types". The correct answer is stored first (options[0], bank[0]); the
   game shuffles. A key that is missing gets lorem ipsum questions.
   The part between "Object.assign(GAME_DATA.questions, " and the closing ");" must stay valid JSON: it is read by
   .gitignore/tools/check_questions.py. The file name is level, category, topic number and topic name in lower case. */
Object.assign(GAME_DATA.questions, {
  "C1|vocabulary|8|mc|easy": [
    {"type": "mc", "prompt": "He parked in front of the fire station, so he had to pay a heavy ___.", "options": ["fine", "bankruptcy", "scam", "calculation"], "explanation": "A fine is paid as a punishment for breaking a rule.", "targetType": "noun"},
    {"type": "mc", "prompt": "Together, the three bills ___ almost five hundred dollars.", "options": ["total", "compensate", "allocate", "slash"], "explanation": "To total an amount is to add up to it."},
    {"type": "mc", "prompt": "The painting was sold at ___ for much more than anyone expected.", "options": ["auction", "toll", "fine", "bankruptcy"], "explanation": "At auction, the best offer wins."},
    {"type": "mc", "prompt": "\"You have won a prize; just send us your bank details\" is a common ___.", "options": ["scam", "toll", "auction", "donor"], "explanation": "A scam is a trick to take money.", "targetType": "noun"},
    {"type": "mc", "prompt": "The new hospital wing was paid for by one generous ___ who did not give a name.", "options": ["donor", "toll", "calculation", "earnings"], "explanation": "A donor gives money to help others."},
    {"type": "mc", "prompt": "Drivers have to pay a ___ each time they cross the new bridge.", "options": ["toll", "donor", "scam", "calculation"], "explanation": "A toll is a charge for using a road or bridge."},
    {"type": "mc", "prompt": "This year her ___ from the bread shop were higher than last year.", "options": ["earnings", "fines", "tolls", "taxpayers"], "explanation": "Earnings are the money that you make."},
    {"type": "mc", "prompt": "After months without customers, the travel company filed for ___.", "options": ["bankruptcy", "auction", "taxpayer", "fine"], "explanation": "A firm files for bankruptcy when it cannot pay its debts."}
  ],
  "C1|vocabulary|8|mc|medium": [
    {"type": "mc", "prompt": "During the building ___ of the last decade, new towers appeared all over the city.", "options": ["boom", "allowance", "compensation", "fundraising"], "explanation": "A boom is a period of fast growth."},
    {"type": "mc", "prompt": "My salary is 3,000 dollars, but my ___ pay is much lower because of tax.", "options": ["net", "costly", "nonprofit", "fiscal"], "explanation": "Net pay is what is left after tax."},
    {"type": "mc", "prompt": "When our flight was canceled, the airline offered us ___ for the trouble.", "options": ["compensation", "deficit", "boom", "surge"], "explanation": "Compensation makes up for a loss or a problem."},
    {"type": "mc", "prompt": "On top of his salary, he receives a travel ___ of fifty dollars a month.", "options": ["allowance", "deficit", "boom", "withdrawal"], "explanation": "An allowance is money given for a purpose."},
    {"type": "mc", "prompt": "Years of peace and trade brought great ___ to the region.", "options": ["prosperity", "deficit", "compensation", "withdrawal"], "explanation": "Prosperity means wealth and success."},
    {"type": "mc", "prompt": "You can make a ___ from this machine at any time of day.", "options": ["withdrawal", "prosperity", "surge", "quota"], "explanation": "A withdrawal takes money out of your account."},
    {"type": "mc", "prompt": "Last week the heat caused a sudden ___ in the demand for electricity.", "options": ["surge", "withdrawal", "allowance", "compensation"], "explanation": "A surge is a fast, large rise.", "targetType": "noun"},
    {"type": "mc", "prompt": "The company has agreed to ___ the families for the damage to their homes.", "options": ["compensate", "soar", "yield", "incur"], "explanation": "To compensate people is to pay them for a loss."}
  ],
  "C1|vocabulary|8|mc|hard": [
    {"type": "mc", "prompt": "Good soil and enough rain help these fields ___ two harvests a year.", "options": ["yield", "plunge", "allocate", "incur"], "explanation": "To yield a harvest is to produce it.", "targetType": "verb"},
    {"type": "mc", "prompt": "To bring in more customers, the store decided to ___ its prices by seventy percent.", "options": ["slash", "plunge", "compensate", "incur"], "explanation": "To slash prices is to cut them by a very large amount."},
    {"type": "mc", "prompt": "The bank took the house after the owners went into ___ on their loan.", "options": ["default", "surplus", "ratio", "cryptocurrency"], "explanation": "Default means failing to pay a debt."},
    {"type": "mc", "prompt": "Share prices began to ___ when the company reported huge losses.", "options": ["plunge", "compensate", "slash", "incur"], "explanation": "To plunge is to fall fast and far."},
    {"type": "mc", "prompt": "The fishing ___ limits how many tons each boat may catch in a year.", "options": ["quota", "dividend", "cryptocurrency", "remainder"], "explanation": "A quota is a fixed limit on an amount."},
    {"type": "mc", "prompt": "All the ___ from the concert will go to the children's hospital.", "options": ["proceeds", "ratios", "remainders", "dividends"], "explanation": "The proceeds are the money raised."},
    {"type": "mc", "prompt": "The country sold more goods than it bought and ended the year with a trade ___.", "options": ["surplus", "default", "quota", "subsidy"], "explanation": "A surplus is more than what is needed."},
    {"type": "mc", "prompt": "In this class the ___ of students to teachers is twenty to one.", "options": ["ratio", "proceeds", "default", "remainder"], "explanation": "A ratio compares two amounts."}
  ],
  "C1|vocabulary|8|mc|veryhard": [
    {"type": "mc", "prompt": "Gold, like oil and coffee, is counted as one ___ on world markets.", "options": ["commodity", "stimulus", "concession", "beneficiary"], "explanation": "A commodity is a product that can be traded."},
    {"type": "mc", "prompt": "To end the strike, the management had to make a major ___ on working hours.", "options": ["concession", "commodity", "expenditure", "allocation"], "explanation": "A concession is something that you give up in a disagreement."},
    {"type": "mc", "prompt": "Because their house is worth more than the loan, they have some ___ in it.", "options": ["equity", "levy", "concession", "expenditure"], "explanation": "Equity is the value that you really own."},
    {"type": "mc", "prompt": "The city placed a special ___ on plastic bags to reduce waste.", "options": ["levy", "equity", "stimulus", "expenditure"], "explanation": "A levy is a tax that must be paid.", "targetType": "noun"},
    {"type": "mc", "prompt": "On television, the minister explained the government's ___ policy, including its plans for taxes.", "options": ["fiscal", "medieval", "net", "nonprofit"], "explanation": "Fiscal matters are about public money and taxes."},
    {"type": "mc", "prompt": "The tax cut was meant to give the weak economy some ___.", "options": ["stimulus", "concession", "beneficiary", "allocation"], "explanation": "A stimulus makes an economy more active."},
    {"type": "mc", "prompt": "Each school was given its ___ of money for new books this year.", "options": ["allocation", "commodity", "equity", "levy"], "explanation": "An allocation is a share that is given to someone."},
    {"type": "mc", "prompt": "According to the report, public ___ on schools has fallen for three years in a row.", "options": ["expenditure", "beneficiary", "stimulus", "commodity"], "explanation": "Expenditure is money that is spent."}
  ],
  "C1|vocabulary|8|fill|easy": [
    {"type": "fill", "before": "Repairing an old house can be very ", "after": ", especially if the roof is damaged.", "answer": "costly", "bank": ["costly", "medieval", "coastal"], "explanation": "Something costly takes a lot of money."},
    {"type": "fill", "before": "Every summer, ticket prices ", "after": " because everyone wants to travel.", "answer": "soar", "bank": ["soar", "total", "allocate"], "explanation": "Prices that soar go up very fast."},
    {"type": "fill", "before": "Every ", "after": " has a right to know how the city spends public money.", "answer": "taxpayer", "bank": ["taxpayer", "toll", "auction"], "explanation": "A taxpayer helps to pay for public services."},
    {"type": "fill", "before": "According to my ", "after": ", we will have enough money for the trip if we save until June.", "answer": "calculation", "bank": ["calculation", "taxpayer", "bankruptcy"], "explanation": "A calculation uses numbers to find an answer."},
    {"type": "fill", "before": "If you return the book late, you pay the library a small ", "after": ".", "answer": "fine", "bank": ["fine", "donor", "taxpayer"], "explanation": "A library fine is paid for breaking the rule.", "targetType": "noun"},
    {"type": "fill", "before": "Your expenses for the month ", "after": " three thousand dollars.", "answer": "total", "bank": ["total", "allocate", "soar"], "explanation": "This word tells what a sum comes to."},
    {"type": "fill", "before": "Next Saturday the old furniture will be sold at ", "after": ".", "answer": "auction", "bank": ["auction", "fine", "earnings"], "explanation": "People at an auction offer prices one after another."},
    {"type": "fill", "before": "Police warned people about a telephone ", "after": " that asked for their card numbers.", "answer": "scam", "bank": ["scam", "auction", "earnings"], "explanation": "A scam uses lies to steal money.", "targetType": "noun"}
  ],
  "C1|vocabulary|8|fill|medium": [
    {"type": "fill", "before": "Last year our city spent far more than it received, so it now has a large ", "after": ".", "answer": "deficit", "bank": ["deficit", "dividend", "quota"], "explanation": "A deficit is money that is missing."},
    {"type": "fill", "before": "Our school's ", "after": " for a new library has already reached half of its goal.", "answer": "fundraising", "bank": ["fundraising", "surge", "prosperity"], "explanation": "Fundraising means collecting money."},
    {"type": "fill", "before": "It is a ", "after": " organization, so any extra money goes back into its projects.", "answer": "nonprofit", "bank": ["nonprofit", "net", "fiscal"], "explanation": "A nonprofit group does not share out profit."},
    {"type": "fill", "before": "Next year we must ", "after": " more money to staff training.", "answer": "allocate", "bank": ["allocate", "yield", "plunge"], "explanation": "To allocate money is to set it aside for a purpose."},
    {"type": "fill", "before": "The tourism ", "after": " brought many jobs, but it also made rents rise.", "answer": "boom", "bank": ["boom", "allowance", "remainder"], "explanation": "A boom brings fast growth."},
    {"type": "fill", "before": "After costs and taxes, the ", "after": " profit was only a few thousand dollars.", "answer": "net", "bank": ["net", "nonprofit", "medieval"], "explanation": "The net amount is what remains."},
    {"type": "fill", "before": "By order of the court, the factory must pay ", "after": " to the injured worker.", "answer": "compensation", "bank": ["compensation", "prosperity", "fundraising"], "explanation": "Money for an injury is compensation."},
    {"type": "fill", "before": "Each student receives a weekly meal ", "after": " from the college.", "answer": "allowance", "bank": ["allowance", "boom", "ratio"], "explanation": "An allowance is given regularly for a purpose."}
  ],
  "C1|vocabulary|8|fill|hard": [
    {"type": "fill", "before": "Pay half now and the ", "after": " when the work is finished.", "answer": "remainder", "bank": ["remainder", "dividend", "quota", "default"], "explanation": "The remainder is what is left to pay."},
    {"type": "fill", "before": "Without a government ", "after": ", bus tickets would cost much more.", "answer": "subsidy", "bank": ["subsidy", "ratio", "remainder", "proceeds"], "explanation": "A subsidy keeps a price low."},
    {"type": "fill", "before": "In April, shareholders received their ", "after": " for the year.", "answer": "dividend", "bank": ["dividend", "subsidy", "quota", "surplus"], "explanation": "A dividend is a share of the profit."},
    {"type": "fill", "before": "He lost most of his savings when the value of his ", "after": " fell overnight.", "answer": "cryptocurrency", "bank": ["cryptocurrency", "subsidy", "ratio", "default"], "explanation": "Cryptocurrency is digital money."},
    {"type": "fill", "before": "We hope that the research will ", "after": " useful results within a year.", "answer": "yield", "bank": ["yield", "slash", "plunge", "soar"], "explanation": "To yield results is to produce them.", "targetType": "verb"},
    {"type": "fill", "before": "The airline had to ", "after": " hundreds of jobs to survive.", "answer": "slash", "bank": ["slash", "plunge", "total", "incur"], "explanation": "To slash jobs is to cut very many of them."},
    {"type": "fill", "before": "Missing three payments puts your loan in ", "after": ".", "answer": "default", "bank": ["default", "surplus", "dividend", "proceeds"], "explanation": "A loan in default is one that is not being paid."},
    {"type": "fill", "before": "When the heating broke, the temperature in the office started to ", "after": ".", "answer": "plunge", "bank": ["plunge", "slash", "compensate", "yield"], "explanation": "To plunge is to drop quickly."}
  ],
  "C1|vocabulary|8|fill|veryhard": [
    {"type": "fill", "before": "If you cancel after Friday, you will ", "after": " an extra charge.", "answer": "incur", "bank": ["incur", "yield", "slash", "total"], "explanation": "To incur a charge is to have to pay it."},
    {"type": "fill", "before": "My aunt left me nothing, because her only ", "after": " was an animal charity.", "answer": "beneficiary", "bank": ["beneficiary", "allocation", "concession", "stimulus"], "explanation": "A beneficiary receives money from a will."},
    {"type": "fill", "before": "Each department has received its ", "after": " and must not spend more than that.", "answer": "allocation", "bank": ["allocation", "commodity", "concession", "beneficiary"], "explanation": "An allocation is the share given to someone."},
    {"type": "fill", "before": "Wheat is an important ", "after": ", and its price affects the cost of bread.", "answer": "commodity", "bank": ["commodity", "allocation", "equity", "levy"], "explanation": "Wheat is bought and sold as a raw material."},
    {"type": "fill", "before": "The other side refused to make any ", "after": ", so the talks failed.", "answer": "concession", "bank": ["concession", "commodity", "equity", "levy"], "explanation": "To make a concession is to give something up."},
    {"type": "fill", "before": "She sold the apartment and used her ", "after": " to start a business.", "answer": "equity", "bank": ["equity", "levy", "concession", "stimulus"], "explanation": "The equity was the money left after the loan."},
    {"type": "fill", "before": "The new ", "after": " on flights will pay for measures to protect the climate.", "answer": "levy", "bank": ["levy", "equity", "beneficiary", "allocation"], "explanation": "A levy is an official charge or tax.", "targetType": "noun"},
    {"type": "fill", "before": "The government's ", "after": " health can be judged by its debt and its budget.", "answer": "fiscal", "bank": ["fiscal", "costly", "nonprofit", "medieval"], "explanation": "Fiscal health is the state of public money."}
  ],
  "C1|vocabulary|8|tf|easy": [
    {"type": "tf", "prompt": "A donor is someone who gives help, often money.", "answer": true, "target": "donor", "explanation": "Charities depend on donors."},
    {"type": "tf", "prompt": "Loyal customers receive a toll as a present from a shop.", "answer": false, "target": "toll", "explanation": "A toll is money that you pay."},
    {"type": "tf", "prompt": "Earnings are the money that you make, for example from your job.", "answer": true, "target": "earnings", "explanation": "Wages are part of your earnings."},
    {"type": "tf", "prompt": "When a firm is in bankruptcy, it has more than enough money to pay everyone.", "answer": false, "target": "bankruptcy", "explanation": "It cannot pay what it owes."},
    {"type": "tf", "prompt": "A costly mistake is one that makes you lose a lot of money.", "answer": true, "target": "costly", "explanation": "Costly means expensive."},
    {"type": "tf", "prompt": "If prices soar, things become much cheaper.", "answer": false, "target": "soar", "explanation": "To soar is to rise quickly."},
    {"type": "tf", "prompt": "A taxpayer is a person who collects coins as a hobby.", "answer": false, "target": "taxpayer", "explanation": "A taxpayer pays tax."},
    {"type": "tf", "prompt": "Adding up the cost of a trip is a kind of calculation.", "answer": true, "target": "calculation", "explanation": "You use numbers to find the answer."}
  ],
  "C1|vocabulary|8|tf|medium": [
    {"type": "tf", "prompt": "A time of prosperity is one when many people are doing well.", "answer": true, "target": "prosperity", "explanation": "There is enough money and work for people."},
    {"type": "tf", "prompt": "You make a withdrawal when you put money into your account.", "answer": false, "target": "withdrawal", "explanation": "A withdrawal is money that you take out."},
    {"type": "tf", "prompt": "If there is a surge in sales, sales have gone up very fast.", "answer": true, "target": "surge", "explanation": "The rise is sudden and large.", "targetType": "noun"},
    {"type": "tf", "prompt": "To compensate someone is to charge them for your mistake.", "answer": false, "target": "compensate", "explanation": "You pay the person who suffered."},
    {"type": "tf", "prompt": "With a deficit, a budget has money left over at the end.", "answer": false, "target": "deficit", "explanation": "A deficit means that money is missing."},
    {"type": "tf", "prompt": "Fundraising is the work of collecting money for a cause.", "answer": true, "target": "fundraising", "explanation": "Charities often depend on it."},
    {"type": "tf", "prompt": "The main aim of a nonprofit group is to make its owners rich.", "answer": false, "target": "nonprofit", "explanation": "It uses its money for its aims."},
    {"type": "tf", "prompt": "If you allocate two hours to a task, you set that time aside for it.", "answer": true, "target": "allocate", "explanation": "The time is reserved for the task."}
  ],
  "C1|vocabulary|8|tf|hard": [
    {"type": "tf", "prompt": "A quota may set the largest amount of fish that a boat can catch.", "answer": true, "target": "quota", "explanation": "It is a fixed limit."},
    {"type": "tf", "prompt": "When we speak of the proceeds of a sale, we mean the costs of organizing it.", "answer": false, "target": "proceeds", "explanation": "The proceeds are the money that comes in."},
    {"type": "tf", "prompt": "If a country has a grain surplus, it has less grain than it needs.", "answer": false, "target": "surplus", "explanation": "A surplus is more than enough."},
    {"type": "tf", "prompt": "With a ratio of two to one, one amount is double the other.", "answer": true, "target": "ratio", "explanation": "The ratio compares the two amounts."},
    {"type": "tf", "prompt": "The remainder of a bill is the part that you have already paid.", "answer": false, "target": "remainder", "explanation": "It is the part still left."},
    {"type": "tf", "prompt": "Governments use a subsidy as an extra tax to make goods expensive.", "answer": false, "target": "subsidy", "explanation": "A subsidy is support that lowers the price."},
    {"type": "tf", "prompt": "Part of a company's profit may go to shareholders as a dividend.", "answer": true, "target": "dividend", "explanation": "Owners of shares receive it."},
    {"type": "tf", "prompt": "Cryptocurrency exists in digital form rather than as coins and notes.", "answer": true, "target": "cryptocurrency", "explanation": "It is kept and moved by computer."}
  ],
  "C1|vocabulary|8|tf|veryhard": [
    {"type": "tf", "prompt": "A commodity is a feeling of comfort at home.", "answer": false, "target": "commodity", "explanation": "A commodity is a product that is traded."},
    {"type": "tf", "prompt": "Each side makes a concession when they give up part of what they wanted.", "answer": true, "target": "concession", "explanation": "It helps them to reach an agreement."},
    {"type": "tf", "prompt": "A beneficiary is a person who has to pay for a plan.", "answer": false, "target": "beneficiary", "explanation": "A beneficiary receives something from it."},
    {"type": "tf", "prompt": "An allocation is money that you borrow and must pay back.", "answer": false, "target": "allocation", "explanation": "An allocation is given for a purpose."},
    {"type": "tf", "prompt": "A stimulus is designed to slow an economy down.", "answer": false, "target": "stimulus", "explanation": "It is meant to make activity grow."},
    {"type": "tf", "prompt": "If costs have risen substantially, they have risen by a lot.", "answer": true, "target": "substantially", "explanation": "The change is large."},
    {"type": "tf", "prompt": "Expenditure is the money that is spent.", "answer": true, "target": "expenditure", "explanation": "It is the opposite of income."},
    {"type": "tf", "prompt": "When you incur a debt, you become responsible for paying it.", "answer": true, "target": "incur", "explanation": "The debt is now yours."}
  ],
  "C1|vocabulary|8|match|easy": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "fine", "right": "what you pay for parking in the wrong place", "type": "noun"}, {"left": "auction", "right": "a sale where people offer money for paintings"}, {"left": "donor", "right": "someone who gives to a charity"}, {"left": "earnings", "right": "what you make from your job over a year"}], "explanation": "A generous donor sold an old clock at auction. She used the money, and part of her earnings, to pay the club's fine."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "total", "right": "to come to a certain sum"}, {"left": "scam", "right": "a trick that steals your savings", "type": "noun"}, {"left": "toll", "right": "the charge for driving across some bridges"}, {"left": "bankruptcy", "right": "when a firm cannot pay its debts and may have to close"}], "explanation": "Road tolls now total hundreds of dollars a month for the small delivery firm. After losing money to a scam, it faced bankruptcy."}
  ],
  "C1|vocabulary|8|match|medium": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "boom", "right": "years when jobs and sales grow fast"}, {"left": "net", "right": "describes pay after taxes are gone"}, {"left": "compensation", "right": "money for a person hurt at work"}, {"left": "withdrawal", "right": "taking cash out of your account"}], "explanation": "During the boom, his net income doubled. Later he lost his job, received some compensation and made a large withdrawal from the bank."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "allowance", "right": "a sum that you get each month for meals or travel"}, {"left": "prosperity", "right": "a good life with plenty of money for a whole society"}, {"left": "surge", "right": "a sudden jump in demand", "type": "noun"}, {"left": "compensate", "right": "to make up for someone's loss with money"}], "explanation": "The town enjoyed prosperity until a surge in prices. Now the council pays an allowance to compensate poor families."}
  ],
  "C1|vocabulary|8|match|hard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "yield", "right": "to bring in a profit or a crop", "type": "verb"}, {"left": "default", "right": "not paying back a loan when you should"}, {"left": "quota", "right": "the largest number that a country may import"}, {"left": "surplus", "right": "what is left over when you have more than you need"}], "explanation": "The farm had surplus fruit because of a new import quota abroad. The land did not yield enough profit, and the owner was soon in default."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "slash", "right": "to take a very big part off a price"}, {"left": "plunge", "right": "to drop fast, as share prices may"}, {"left": "proceeds", "right": "the cash raised by selling something"}, {"left": "ratio", "right": "two teachers for every forty students, for example"}], "explanation": "When orders began to plunge, the firm had to slash costs. It used the proceeds of a building sale to improve its debt ratio."}
  ],
  "C1|vocabulary|8|match|veryhard": [
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "equity", "right": "the part of your house that is really yours"}, {"left": "fiscal", "right": "describes a government's tax and spending policy"}, {"left": "expenditure", "right": "everything that is spent in a year"}, {"left": "incur", "right": "to end up owing a fee or cost"}], "explanation": "The new fiscal rules limit public expenditure. Families who incur large debts may lose the equity in their homes."},
    {"type": "match", "prompt": "Match each word with its meaning.", "pairs": [{"left": "levy", "right": "an extra tax that the city collects", "type": "noun"}, {"left": "stimulus", "right": "government money meant to get the economy moving"}, {"left": "substantially", "right": "very much, not just a little"}, {"left": "beneficiary", "right": "the person named to receive money"}], "explanation": "The stimulus helped the building industry substantially. One beneficiary now pays a small levy to support job training."}
  ]
});
