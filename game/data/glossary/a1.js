/* Glossary for the "Words in this game" pop-up and the Word list: the meanings of every tested word, written once per level.
   A word type may have SEVERAL meanings (2026-11-21), each with "for": [quiz-key prefixes after "A1|vocabulary|"]; the pop-up shows the
   meaning of the quiz first, with a *, an optional "example" (a sentence; the Dictionary shows it, 2026-12-05), and the Word list shows every meaning (docs/DECISIONS.md, "Confirmed decisions"). Shape: { "A1": { "banana": [ { "type": "noun", "meaning": "a long yellow fruit" } ] } }.
   Keys are lower case. The part between "Object.assign(GAME_DATA.glossary, " and the closing ");" must stay valid
   JSON: it is read by .gitignore/tools/check_questions.py. One file per level. */
Object.assign(GAME_DATA.glossary, {
  "A1": {
    "hello": [
      { "type": "exclamation", "meaning": "you say it when you meet someone", "tr": "merhaba" },
      { "type": "noun", "meaning": "the word people say when they meet", "tr": "merhaba" }
    ],
    "hi": { "type": "exclamation", "meaning": "you say it when you meet a friend", "tr": "selam" },
    "hey": { "type": "exclamation", "meaning": "you say it to a friend when you meet them or want them to listen", "tr": "hey" },
    "bye": { "type": "exclamation", "meaning": "you say it to a friend when you leave", "tr": "bay bay" },
    "goodbye": [
      { "type": "exclamation", "meaning": "you say it when you leave someone", "tr": "hoşça kal" },
      { "type": "noun", "meaning": "the word people say when they leave", "tr": "hoşça kal" }
    ],
    "thanks": [
      { "type": "exclamation", "meaning": "you say it when someone gives you something or helps you", "tr": "teşekkürler" },
      { "type": "noun", "meaning": "words that tell someone you are happy about their help", "tr": "teşekkür" }
    ],
    "please": { "type": "exclamation", "meaning": "you say it when you ask for something in a nice way", "tr": "lütfen" },
    "sorry": [
      { "type": "adjective", "meaning": "sad about something you did", "tr": "üzgün" },
      { "type": "exclamation", "meaning": "you say it when you do something wrong", "tr": "özür dilerim" }
    ],
    "fine": { "type": "adjective", "meaning": "well or OK; not sick and not sad", "tr": "iyi" },
    "ok": [
      { "type": "exclamation", "meaning": "you say it when you agree", "tr": "tamam" },
      { "type": "adjective", "meaning": "good enough, not bad", "tr": "fena değil" },
      { "type": "adverb", "meaning": "in a way that is good enough", "tr": "fena değil" }
    ],
    "yeah": { "type": "exclamation", "meaning": "yes (you say it to friends)", "tr": "evet" },
    "oh": { "type": "exclamation", "meaning": "you say it when you hear something new, good or bad", "tr": "aa" },
    "welcome": [
      { "type": "exclamation", "meaning": "you say it to someone when they arrive", "tr": "hoş geldin" },
      { "type": "verb", "meaning": "to be nice to someone who comes to your home or a new place", "tr": "hoş karşılamak" },
      { "type": "adjective", "meaning": "people are happy to see you or have you with them", "tr": "hoş karşılanan" }
    ],
    "hungry": { "type": "adjective", "meaning": "needing food", "tr": "aç" },
    "thirsty": { "type": "adjective", "meaning": "needing a drink", "tr": "susamış" },
    "tired": { "type": "adjective", "meaning": "needing to sleep or sit down", "tr": "yorgun" },
    "sad": { "type": "adjective", "meaning": "not happy", "tr": "üzgün" },
    "angry": { "type": "adjective", "meaning": "not happy with someone because of something bad they did", "tr": "kızgın" },
    "afraid": { "type": "adjective", "meaning": "you think something bad can happen to you", "tr": "korkmuş" },
    "bored": { "type": "adjective", "meaning": "not interested, because there is nothing to do", "tr": "sıkılmış" },
    "excited": { "type": "adjective", "meaning": "very happy because something good is going to happen", "tr": "heyecanlı" },
    "interested": { "type": "adjective", "meaning": "you want to know more about something", "tr": "ilgili" },
    "sure": { "type": "adjective", "meaning": "you know something is true", "tr": "emin" },
    "thank": { "type": "verb", "meaning": "to tell someone you are happy about their help or about something they gave you", "tr": "teşekkür etmek" },
    "dear": { "type": "adjective", "meaning": "a word before a name at the start of a letter or email", "tr": "sevgili" },
    "laugh": [
      { "type": "verb", "meaning": "to make a happy sound when something is funny", "tr": "gülmek" },
      { "type": "noun", "meaning": "the happy sound people make when something is funny", "tr": "gülüş" }
    ],
    "boring": { "type": "adjective", "meaning": "not interesting at all", "tr": "sıkıcı" },
    "exciting": { "type": "adjective", "meaning": "it makes you feel very happy and interested", "tr": "heyecan verici" },
    "interesting": { "type": "adjective", "meaning": "it makes you want to know more", "tr": "ilginç" },
    "believe": { "type": "verb", "meaning": "to think that something is true", "tr": "inanmak" },
    "hope": { "type": "verb", "meaning": "to want something good to happen", "tr": "ummak" },
    "happen": { "type": "verb", "meaning": "to take place, like an event or a problem", "tr": "olmak" },
    "one": [
      { "type": "number", "meaning": "the number 1", "tr": "bir" },
      { "type": "determiner", "meaning": "only this person or thing, not two or more", "tr": "bir [tek]" },
      { "type": "pronoun", "meaning": "a person or thing from a group of them", "tr": "biri" }
    ],
    "two": { "type": "number", "meaning": "the number 2", "tr": "iki" },
    "three": { "type": "number", "meaning": "the number 3", "tr": "üç" },
    "four": { "type": "number", "meaning": "the number 4", "tr": "dört" },
    "five": { "type": "number", "meaning": "the number 5", "tr": "beş" },
    "six": { "type": "number", "meaning": "the number 6", "tr": "altı" },
    "seven": { "type": "number", "meaning": "the number 7", "tr": "yedi" },
    "eight": { "type": "number", "meaning": "the number 8", "tr": "sekiz" },
    "first": [
      { "type": "determiner", "meaning": "that comes before all the others", "tr": "ilk" },
      { "type": "number", "meaning": "the one in place number 1, like 1st", "tr": "birinci" },
      { "type": "adverb", "meaning": "before anyone or anything else", "tr": "ilk önce" }
    ],
    "second": [
      { "type": "number", "meaning": "coming right after the first", "tr": "ikinci" },
      { "type": "determiner", "meaning": "that comes after the first one", "tr": "ikinci" },
      { "type": "noun", "meaning": "a very short time: 60 of them make a minute", "tr": "saniye" }
    ],
    "third": { "type": "number", "meaning": "the one in place number 3, like 3rd", "tr": "üçüncü" },
    "fourth": { "type": "number", "meaning": "the one in place number 4, like 4th", "tr": "dördüncü" },
    "number": { "type": "noun", "meaning": "something like 7 or 15 that tells how many", "tr": "sayı" },
    "half": [
      { "type": "noun", "meaning": "one of two parts that are the same", "tr": "yarı" },
      { "type": "determiner", "meaning": "one of two parts that are the same, said before a word like class or cake", "tr": "yarım" },
      { "type": "pronoun", "meaning": "one of two parts that are the same, said without a word after it", "tr": "yarısı" }
    ],
    "pair": { "type": "noun", "meaning": "two things that go together, like two shoes", "tr": "çift" },
    "mile": { "type": "noun", "meaning": "a long way, much longer than a meter", "tr": "mil" },
    "eleven": { "type": "number", "meaning": "the number 11", "tr": "on bir" },
    "twelve": { "type": "number", "meaning": "the number 12", "tr": "on iki" },
    "thirteen": { "type": "number", "meaning": "the number 13", "tr": "on üç" },
    "fourteen": { "type": "number", "meaning": "the number 14", "tr": "on dört" },
    "fifteen": { "type": "number", "meaning": "the number 15", "tr": "on beş" },
    "sixteen": { "type": "number", "meaning": "the number 16", "tr": "on altı" },
    "eighteen": { "type": "number", "meaning": "the number 18", "tr": "on sekiz" },
    "twenty": { "type": "number", "meaning": "the number 20", "tr": "yirmi" },
    "thirty": { "type": "number", "meaning": "the number 30", "tr": "otuz" },
    "forty": { "type": "number", "meaning": "the number 40", "tr": "kırk" },
    "fifty": { "type": "number", "meaning": "the number 50", "tr": "elli" },
    "sixty": { "type": "number", "meaning": "the number 60", "tr": "altmış" },
    "seventy": { "type": "number", "meaning": "the number 70", "tr": "yetmiş" },
    "eighty": { "type": "number", "meaning": "the number 80", "tr": "seksen" },
    "ninety": { "type": "number", "meaning": "the number 90", "tr": "doksan" },
    "thousand": { "type": "number", "meaning": "the number 1,000", "tr": "bin" },
    "nine": { "type": "number", "meaning": "the number 9", "tr": "dokuz" },
    "ten": { "type": "number", "meaning": "the number 10", "tr": "on" },
    "fifth": { "type": "number", "meaning": "the one in place number 5, like 5th", "tr": "beşinci" },
    "quarter": { "type": "noun", "meaning": "one of four parts that are the same", "tr": "çeyrek" },
    "meter": { "type": "noun", "meaning": "a way to say how long or tall something is; a door is about 2 of them tall", "tr": "metre" },
    "seventeen": { "type": "number", "meaning": "the number 17", "tr": "on yedi" },
    "nineteen": { "type": "number", "meaning": "the number 19", "tr": "on dokuz" },
    "hundred": { "type": "number", "meaning": "the number 100", "tr": "yüz" },
    "million": { "type": "number", "meaning": "the number 1,000,000", "tr": "milyon" },
    "miss": [
      { "type": "verb", "meaning": "to feel sad because someone is not with you", "tr": "özlemek", "for": ["0|mc", "0|tf", "0|match"] },
      { "type": "verb", "meaning": "to be too late for a bus, a train or a plane", "tr": "kaçırmak", "for": ["0|fill", "12"] }
    ],
    "feeling": { "type": "noun", "meaning": "something you feel, like happy or sad", "tr": "duygu" },
    "mother": { "type": "noun", "meaning": "a woman who has a child", "tr": "anne" },
    "father": { "type": "noun", "meaning": "a man who has a child", "tr": "baba" },
    "brother": { "type": "noun", "meaning": "a boy or man with the same mother and father as you", "tr": "erkek kardeş" },
    "sister": { "type": "noun", "meaning": "a girl or woman with the same mother and father as you", "tr": "kız kardeş" },
    "baby": { "type": "noun", "meaning": "a very young child", "tr": "bebek" },
    "family": [
      { "type": "noun", "meaning": "people like mothers, fathers, children, uncles and aunts", "tr": "aile" },
      { "type": "adjective", "meaning": "for parents and children together", "tr": "aile" }
    ],
    "son": { "type": "noun", "meaning": "a boy or man who is someone's child", "tr": "oğul" },
    "phone": [
      { "type": "noun", "meaning": "something you use to call and talk to a person", "tr": "telefon" },
      { "type": "verb", "meaning": "to call a person to talk to them", "tr": "telefon etmek" }
    ],
    "uncle": { "type": "noun", "meaning": "the brother of your mother or father, or the husband of your aunt", "tr": "amca, dayı, enişte" },
    "aunt": { "type": "noun", "meaning": "the sister of your mother or father, or the wife of your uncle", "tr": "hala, teyze, yenge" },
    "grandfather": { "type": "noun", "meaning": "the father of your mother or father", "tr": "büyükbaba" },
    "married": { "type": "adjective", "meaning": "with a husband or a wife", "tr": "evli" },
    "funny": { "type": "adjective", "meaning": "it makes you laugh", "tr": "komik" },
    "pretty": [
      { "type": "adjective", "meaning": "nice to look at", "tr": "güzel" },
      { "type": "adverb", "meaning": "more than a little, but not very", "tr": "oldukça" }
    ],
    "hair": { "type": "noun", "meaning": "it is on your head and can be long or short", "tr": "saç" },
    "born": { "type": "verb", "meaning": "to come into the world as a baby", "tr": "doğmak" },
    "poor": { "type": "adjective", "meaning": "with very little money", "tr": "fakir" },
    "rich": { "type": "adjective", "meaning": "with a lot of money", "tr": "zengin" },
    "smart": { "type": "adjective", "meaning": "learning fast and knowing a lot", "tr": "zeki" },
    "girlfriend": { "type": "noun", "meaning": "a woman or girl that a person loves and goes out with", "tr": "kız arkadaş" },
    "cousin": { "type": "noun", "meaning": "the child of your aunt or uncle", "tr": "kuzen" },
    "address": { "type": "noun", "meaning": "the number and name of the street where a person lives", "tr": "adres" },
    "famous": { "type": "adjective", "meaning": "known by many people", "tr": "ünlü" },
    "introduce": { "type": "verb", "meaning": "to tell people who someone is when they meet", "tr": "tanıştırmak" },
    "life": { "type": "noun", "meaning": "all your years, from the day you are born", "tr": "hayat" },
    "parent": { "type": "noun", "meaning": "your mother or your father", "tr": "ebeveyn" },
    "grandparent": { "type": "noun", "meaning": "the mother or father of your mother or father", "tr": "büyükanne veya büyükbaba" },
    "member": { "type": "noun", "meaning": "a person who is in a family or a group", "tr": "üye" },
    "neighbor": { "type": "noun", "meaning": "a person who lives near you", "tr": "komşu" },
    "adult": { "type": "noun", "meaning": "a person who is not a child or a teenager", "tr": "yetişkin" },
    "friendly": { "type": "adjective", "meaning": "nice to other people", "tr": "arkadaş canlısı" },
    "email": [
      { "type": "noun", "meaning": "a message you send and read on a computer", "tr": "e-posta" },
      { "type": "verb", "meaning": "to send a message on a computer", "tr": "e-posta göndermek" }
    ],
    "strong": { "type": "adjective", "meaning": "good at moving big things", "tr": "güçlü" },
    "daughter": { "type": "noun", "meaning": "a girl or woman who is someone's child", "tr": "kız evlat" },
    "husband": { "type": "noun", "meaning": "the man a woman is married to", "tr": "koca" },
    "dad": { "type": "noun", "meaning": "what you call your father when you talk to him", "tr": "baba" },
    "mom": { "type": "noun", "meaning": "what you call your mother when you talk to her", "tr": "anne" },
    "grandmother": { "type": "noun", "meaning": "the mother of your mother or father", "tr": "büyükanne" },
    "tall": { "type": "adjective", "meaning": "high, not short", "tr": "uzun" },
    "age": { "type": "noun", "meaning": "how many years old you are", "tr": "yaş" },
    "birthday": { "type": "noun", "meaning": "the day each year when you were born", "tr": "doğum günü" },
    "boyfriend": { "type": "noun", "meaning": "a man or boy that a person loves and goes out with", "tr": "erkek arkadaş" },
    "personal": { "type": "adjective", "meaning": "for one person only, not for other people", "tr": "kişisel" },
    "share": { "type": "verb", "meaning": "to use or have something with another person", "tr": "paylaşmak" },
    "partner": { "type": "noun", "meaning": "the person you live with and love, like a husband or wife", "tr": "eş" },
    "teenager": { "type": "noun", "meaning": "a young person between 13 and 19 years old", "tr": "genç" },
    "blond": { "type": "adjective", "meaning": "light yellow, like the hair of some people", "tr": "sarışın" },
    "form": [
      { "type": "noun", "meaning": "a piece of paper with questions that you fill out with your name and other facts", "tr": "form" },
      { "type": "verb", "meaning": "to make a line or a group", "tr": "oluşturmak" }
    ],
    "wife": { "type": "noun", "meaning": "the woman a man is married to", "tr": "eş (kadın)" },
    "fat": { "type": "adjective", "meaning": "big around the body", "tr": "şişman" },
    "teacher": { "type": "noun", "meaning": "a person who helps students learn at a school", "tr": "öğretmen" },
    "student": { "type": "noun", "meaning": "a person who goes to a school to learn", "tr": "öğrenci" },
    "class": [
      { "type": "noun", "meaning": "a group of students who learn together", "tr": "sınıf", "for": ["3|mc|easy", "3|match|easy"] },
      { "type": "noun", "meaning": "the time when students learn", "tr": "ders", "for": ["3|tf|easy"] }
    ],
    "classroom": { "type": "noun", "meaning": "a room in a school where students have lessons", "tr": "derslik" },
    "desk": { "type": "noun", "meaning": "a table where you sit to read and write", "tr": "çalışma masası" },
    "pen": { "type": "noun", "meaning": "something you write with; it is often blue or black", "tr": "tükenmez kalem" },
    "pencil": { "type": "noun", "meaning": "something you write or draw with", "tr": "kurşun kalem" },
    "page": { "type": "noun", "meaning": "one part of a book, with words on it", "tr": "sayfa" },
    "word": { "type": "noun", "meaning": "a group of letters that has a meaning", "tr": "kelime" },
    "lesson": { "type": "noun", "meaning": "a time when students learn something with a teacher", "tr": "ders" },
    "homework": { "type": "noun", "meaning": "work from school that you do at home", "tr": "ev ödevi" },
    "test": [
      { "type": "noun", "meaning": "a group of questions that shows what you know", "tr": "test" },
      { "type": "verb", "meaning": "to check what someone knows or what something can do", "tr": "test etmek" }
    ],
    "teach": { "type": "verb", "meaning": "to help someone learn something", "tr": "öğretmek" },
    "paper": { "type": "noun", "meaning": "something that you write or draw on", "tr": "kâğıt" },
    "list": [
      { "type": "noun", "meaning": "words or things written one under the other", "tr": "liste" },
      { "type": "verb", "meaning": "to write things one under the other", "tr": "listelemek" }
    ],
    "letter": [
      { "type": "noun", "meaning": "a small part of a word that you write, like the first part of \"cat\"", "tr": "harf", "for": ["3"] },
      { "type": "noun", "meaning": "a paper message that you send to a person", "tr": "mektup", "for": ["13"] }
    ],
    "note": { "type": "noun", "meaning": "a short text that you write to tell someone something", "tr": "not" },
    "reading": { "type": "noun", "meaning": "looking at words and understanding them", "tr": "okuma" },
    "writing": { "type": "noun", "meaning": "putting words on paper", "tr": "yazma" },
    "science": { "type": "noun", "meaning": "the study of plants, animals and the weather", "tr": "fen bilimleri" },
    "history": { "type": "noun", "meaning": "the study of what happened a long time ago", "tr": "tarih" },
    "geography": { "type": "noun", "meaning": "the study of countries, cities, rivers and mountains", "tr": "coğrafya" },
    "language": { "type": "noun", "meaning": "the words that people in a country use to talk and write", "tr": "dil" },
    "exam": { "type": "noun", "meaning": "a big test at the end of a course", "tr": "sınav" },
    "college": { "type": "noun", "meaning": "a school for people who finish high school", "tr": "yüksekokul" },
    "university": { "type": "noun", "meaning": "a big school where adults study for many years", "tr": "üniversite" },
    "course": { "type": "noun", "meaning": "a group of lessons about one subject", "tr": "kurs" },
    "subject": { "type": "noun", "meaning": "something that you study at school, like science or music", "tr": "ders" },
    "project": { "type": "noun", "meaning": "a big piece of work about one subject", "tr": "proje" },
    "group": { "type": "noun", "meaning": "people or things that are together", "tr": "grup" },
    "report": { "type": "noun", "meaning": "a text that gives information about something", "tr": "rapor" },
    "important": { "type": "adjective", "meaning": "something you need to think about and not forget", "tr": "önemli" },
    "hard": [
      { "type": "adjective", "meaning": "difficult, not easy", "tr": "zor" },
      { "type": "adverb", "meaning": "doing something a lot and trying very much", "tr": "sıkı" }
    ],
    "rule": { "type": "noun", "meaning": "something that says what you can and cannot do", "tr": "kural" },
    "text": [
      { "type": "noun", "meaning": "the words on a page", "tr": "metin", "for": ["3"] },
      { "type": "noun", "meaning": "a short message that you send from a phone", "tr": "kısa mesaj", "for": ["13"] }
    ],
    "sentence": { "type": "noun", "meaning": "a group of words that says one thing", "tr": "cümle" },
    "paragraph": { "type": "noun", "meaning": "a part of a text with a few sentences about one idea", "tr": "paragraf" },
    "phrase": { "type": "noun", "meaning": "a few words that go together", "tr": "söz öbeği" },
    "dialogue": { "type": "noun", "meaning": "a talk between two people in a book, a play or a movie", "tr": "diyalog" },
    "dictionary": { "type": "noun", "meaning": "a book that tells you what words mean", "tr": "sözlük" },
    "spelling": { "type": "noun", "meaning": "the right letters in a word", "tr": "yazım" },
    "chart": { "type": "noun", "meaning": "a picture with numbers that shows facts", "tr": "grafik" },
    "section": { "type": "noun", "meaning": "one part of a book, a text or a newspaper", "tr": "bölüm" },
    "article": { "type": "noun", "meaning": "a text in a newspaper or a magazine", "tr": "makale" },
    "title": { "type": "noun", "meaning": "the name of a book, a movie or a text", "tr": "başlık" },
    "today": [
      { "type": "adverb", "meaning": "on this day, the day that is now", "tr": "bugün" },
      { "type": "noun", "meaning": "this day, the day that is now", "tr": "bugün" }
    ],
    "tomorrow": [
      { "type": "adverb", "meaning": "on the day after today", "tr": "yarın" },
      { "type": "noun", "meaning": "the day after today", "tr": "yarın" }
    ],
    "yesterday": [
      { "type": "adverb", "meaning": "on the day before today", "tr": "dün" },
      { "type": "noun", "meaning": "the day before today", "tr": "dün" }
    ],
    "morning": { "type": "noun", "meaning": "the first part of the day, after you get up", "tr": "sabah" },
    "afternoon": { "type": "noun", "meaning": "the part of the day after the morning and before the evening", "tr": "öğleden sonra" },
    "evening": { "type": "noun", "meaning": "the part of the day after the afternoon and before the night", "tr": "akşam" },
    "night": { "type": "noun", "meaning": "the dark part of the day, when many people sleep", "tr": "gece" },
    "tonight": [
      { "type": "adverb", "meaning": "on this evening or this night", "tr": "bu gece" },
      { "type": "noun", "meaning": "this evening or this night", "tr": "bu gece" }
    ],
    "weekend": { "type": "noun", "meaning": "the days at the end of the week when many people do not work or go to school", "tr": "hafta sonu" },
    "hour": { "type": "noun", "meaning": "a time of 60 minutes", "tr": "saat" },
    "minute": { "type": "noun", "meaning": "a short time: 60 of them make one hour", "tr": "dakika" },
    "clock": { "type": "noun", "meaning": "a thing that shows what time it is", "tr": "saat" },
    "soon": { "type": "adverb", "meaning": "in a short time from now", "tr": "yakında" },
    "monday": { "type": "noun", "meaning": "the day after Sunday", "tr": "pazartesi" },
    "tuesday": { "type": "noun", "meaning": "the day after Monday", "tr": "salı" },
    "wednesday": { "type": "noun", "meaning": "the day after Tuesday", "tr": "çarşamba" },
    "thursday": { "type": "noun", "meaning": "the day after Wednesday", "tr": "perşembe" },
    "friday": { "type": "noun", "meaning": "the day after Thursday", "tr": "cuma" },
    "saturday": { "type": "noun", "meaning": "the day after Friday", "tr": "cumartesi" },
    "sunday": { "type": "noun", "meaning": "the day after Saturday", "tr": "pazar" },
    "spring": { "type": "noun", "meaning": "the time of the year after winter and before summer", "tr": "ilkbahar" },
    "summer": { "type": "noun", "meaning": "the hot time of the year, after spring", "tr": "yaz" },
    "fall": [
      { "type": "verb", "meaning": "to go down, for example to the floor", "tr": "düşmek" },
      { "type": "noun", "meaning": "the time of the year between summer and winter", "tr": "sonbahar" }
    ],
    "winter": { "type": "noun", "meaning": "the cold time of the year, when there can be snow", "tr": "kış" },
    "early": [
      { "type": "adjective", "meaning": "before the time you need to be there", "tr": "erken" },
      { "type": "adverb", "meaning": "before the time you need to be there", "tr": "erken" }
    ],
    "late": [
      { "type": "adjective", "meaning": "after the time you need to be there", "tr": "geç" },
      { "type": "adverb", "meaning": "after the time you need to be there", "tr": "geç" }
    ],
    "next": [
      { "type": "adjective", "meaning": "coming after this one", "tr": "sonraki" },
      { "type": "adverb", "meaning": "after this one, as the thing that comes after", "tr": "sonra" }
    ],
    "january": { "type": "noun", "meaning": "the first month of the year", "tr": "ocak" },
    "february": { "type": "noun", "meaning": "the second month of the year; it is the shortest month", "tr": "şubat" },
    "march": { "type": "noun", "meaning": "the third month of the year", "tr": "mart" },
    "april": { "type": "noun", "meaning": "the fourth month of the year", "tr": "nisan" },
    "may": { "type": "noun", "meaning": "the fifth month of the year", "tr": "mayıs" },
    "june": { "type": "noun", "meaning": "the month after May", "tr": "haziran" },
    "july": { "type": "noun", "meaning": "the month after June", "tr": "temmuz" },
    "august": { "type": "noun", "meaning": "the month after July", "tr": "ağustos" },
    "september": { "type": "noun", "meaning": "the month after August", "tr": "eylül" },
    "october": { "type": "noun", "meaning": "the month after September", "tr": "ekim" },
    "november": { "type": "noun", "meaning": "the month after October", "tr": "kasım" },
    "december": { "type": "noun", "meaning": "the last month of the year", "tr": "aralık" },
    "month": { "type": "noun", "meaning": "one of the twelve parts of a year, like May or June", "tr": "ay" },
    "date": { "type": "noun", "meaning": "the day of the month, like May 5", "tr": "tarih" },
    "later": { "type": "adverb", "meaning": "after now, at a time that is not now", "tr": "daha sonra" },
    "end": [
      { "type": "noun", "meaning": "the last part, where something stops", "tr": "son" },
      { "type": "verb", "meaning": "to stop or finish", "tr": "bitmek" }
    ],
    "begin": { "type": "verb", "meaning": "to start", "tr": "başlamak" },
    "beginning": { "type": "noun", "meaning": "the first part of something", "tr": "başlangıç" },
    "midnight": { "type": "noun", "meaning": "twelve o'clock at night, when one day ends and a new day begins", "tr": "gece yarısı" },
    "o'clock": { "type": "adverb", "meaning": "used after a number to say the hour, with no extra minutes", "tr": "saat" },
    "period": { "type": "noun", "meaning": "a time that goes on for days, weeks or months", "tr": "dönem" },
    "present": [
      { "type": "adjective", "meaning": "at this time, now", "tr": "şimdiki" },
      { "type": "noun", "meaning": "the time that is now", "tr": "şu an" }
    ],
    "future": { "type": "noun", "meaning": "the time that comes after now", "tr": "gelecek" },
    "moment": { "type": "noun", "meaning": "a very short time", "tr": "an" },
    "special": { "type": "adjective", "meaning": "different from other things in a good way", "tr": "özel" },
    "apartment": { "type": "noun", "meaning": "a home in a big building, with its own door", "tr": "daire" },
    "bath": { "type": "noun", "meaning": "something you sit in with water to wash your body", "tr": "küvet" },
    "bathroom": { "type": "noun", "meaning": "a room with a bath or a shower", "tr": "banyo" },
    "bed": { "type": "noun", "meaning": "something you sleep on", "tr": "yatak" },
    "bedroom": { "type": "noun", "meaning": "a room where you sleep", "tr": "yatak odası" },
    "box": { "type": "noun", "meaning": "something you put things in and keep them in", "tr": "kutu" },
    "break": [
      { "type": "verb", "meaning": "to go into pieces, or to make something go into pieces", "tr": "kırılmak, kırmak" },
      { "type": "noun", "meaning": "a short time when you do not work", "tr": "mola" }
    ],
    "breakfast": { "type": "noun", "meaning": "the first meal of the day", "tr": "kahvaltı" },
    "bring": { "type": "verb", "meaning": "to take something with you when you come", "tr": "getirmek" },
    "busy": { "type": "adjective", "meaning": "with a lot to do", "tr": "meşgul" },
    "chair": { "type": "noun", "meaning": "something you sit on", "tr": "sandalye" },
    "clean": [
      { "type": "adjective", "meaning": "not dirty", "tr": "temiz" },
      { "type": "verb", "meaning": "to make something not dirty", "tr": "temizlemek" }
    ],
    "cook": { "type": "verb", "meaning": "to make food hot so you can eat it", "tr": "pişirmek" },
    "dinner": { "type": "noun", "meaning": "the main meal of the day, often in the evening", "tr": "akşam yemeği" },
    "dirty": { "type": "adjective", "meaning": "not clean", "tr": "kirli" },
    "door": { "type": "noun", "meaning": "a thing you open to go into or out of a room or a house", "tr": "kapı" },
    "downstairs": { "type": "adverb", "meaning": "on the floor below you in a house", "tr": "alt katta" },
    "finish": { "type": "verb", "meaning": "to come to the end of something", "tr": "bitirmek" },
    "floor": { "type": "noun", "meaning": "the part of a room that you walk on", "tr": "zemin" },
    "garden": { "type": "noun", "meaning": "a place near a house with flowers and plants", "tr": "bahçe" },
    "keep": { "type": "verb", "meaning": "to have something and not lose it or give it away", "tr": "saklamak" },
    "key": [
      { "type": "noun", "meaning": "a small thing that opens a door", "tr": "anahtar" },
      { "type": "adjective", "meaning": "very important", "tr": "çok önemli" }
    ],
    "kitchen": { "type": "noun", "meaning": "a room where you cook", "tr": "mutfak" },
    "lie": { "type": "verb", "meaning": "to put your body down on a bed or on the floor", "tr": "uzanmak" },
    "light": [
      { "type": "noun", "meaning": "what lets you see, from the sun or from a thing in a room", "tr": "ışık" },
      { "type": "adjective", "meaning": "not dark, or close to white", "tr": "açık renkli" }
    ],
    "lunch": { "type": "noun", "meaning": "the meal between breakfast and dinner", "tr": "öğle yemeği" },
    "move": { "type": "verb", "meaning": "to go or to take something to another place or home", "tr": "taşınmak, taşımak" },
    "quiet": { "type": "adjective", "meaning": "with very little sound", "tr": "sessiz" },
    "ready": { "type": "adjective", "meaning": "having everything you need to start", "tr": "hazır" },
    "relax": { "type": "verb", "meaning": "to feel good and not work", "tr": "rahatlamak" },
    "room": { "type": "noun", "meaning": "a space in a house or a building, with walls and a door", "tr": "oda" },
    "routine": { "type": "noun", "meaning": "the things you do every day at the same time", "tr": "rutin" },
    "shower": { "type": "noun", "meaning": "a way to wash with water that falls on you", "tr": "duş" },
    "table": { "type": "noun", "meaning": "a thing with legs, where you eat or work", "tr": "masa" },
    "toilet": { "type": "noun", "meaning": "something in a bathroom that people sit on and use", "tr": "klozet" },
    "upstairs": { "type": "adverb", "meaning": "on the floor above you in a house", "tr": "üst katta" },
    "wake": { "type": "verb", "meaning": "to stop sleeping", "tr": "uyanmak" },
    "wall": { "type": "noun", "meaning": "one of the parts that stand around a room", "tr": "duvar" },
    "wash": { "type": "verb", "meaning": "to clean with water", "tr": "yıkamak" },
    "window": { "type": "noun", "meaning": "a place in a wall with glass, where you can look out", "tr": "pencere" },
    "yard": { "type": "noun", "meaning": "the open place behind or in front of a house", "tr": "bahçe" },
    "add": { "type": "verb", "meaning": "to put one thing into another thing", "tr": "eklemek" },
    "apple": { "type": "noun", "meaning": "a fruit that is red, green or yellow", "tr": "elma" },
    "banana": { "type": "noun", "meaning": "a long yellow fruit", "tr": "muz" },
    "beer": { "type": "noun", "meaning": "a yellow drink for adults", "tr": "bira" },
    "bottle": { "type": "noun", "meaning": "a tall thing for water, milk or other drinks", "tr": "şişe" },
    "bread": { "type": "noun", "meaning": "a food that people cut and eat with butter or cheese", "tr": "ekmek" },
    "butter": { "type": "noun", "meaning": "a yellow food that you put on bread", "tr": "tereyağı" },
    "cake": { "type": "noun", "meaning": "a food that people eat on a birthday", "tr": "pasta" },
    "carrot": { "type": "noun", "meaning": "a long orange vegetable", "tr": "havuç" },
    "cheese": { "type": "noun", "meaning": "a food made from milk, often yellow or white", "tr": "peynir" },
    "chicken": [
      { "type": "noun", "meaning": "the meat of a bird that people eat", "tr": "tavuk eti", "for": ["6"] },
      { "type": "noun", "meaning": "a farm bird that gives us eggs", "tr": "tavuk", "for": ["11"] }
    ],
    "chocolate": { "type": "noun", "meaning": "a brown food or drink that many people like", "tr": "çikolata" },
    "coffee": { "type": "noun", "meaning": "a hot brown drink", "tr": "kahve" },
    "cooking": { "type": "noun", "meaning": "making food ready to eat", "tr": "yemek pişirme" },
    "cream": { "type": "noun", "meaning": "a white food from milk, often put on cake or in coffee", "tr": "krema" },
    "cup": { "type": "noun", "meaning": "something you drink hot drinks from", "tr": "fincan" },
    "cut": { "type": "verb", "meaning": "to make something into pieces", "tr": "kesmek" },
    "delicious": { "type": "adjective", "meaning": "very good to eat", "tr": "lezzetli" },
    "diet": { "type": "noun", "meaning": "the food and drink that a person usually has", "tr": "beslenme düzeni" },
    "dish": { "type": "noun", "meaning": "food that is made in a special way", "tr": "yemek" },
    "egg": { "type": "noun", "meaning": "a food that comes from a chicken", "tr": "yumurta" },
    "fish": { "type": "noun", "meaning": "an animal that lives in water, or its meat as food", "tr": "balık" },
    "food": { "type": "noun", "meaning": "what people and animals eat", "tr": "yiyecek" },
    "fruit": { "type": "noun", "meaning": "food that grows on plants and trees, like an apple", "tr": "meyve" },
    "full": { "type": "adjective", "meaning": "not wanting to eat or drink any more", "tr": "tok" },
    "glass": { "type": "noun", "meaning": "something you drink water from", "tr": "bardak" },
    "healthy": { "type": "adjective", "meaning": "good for your body, or not sick", "tr": "sağlıklı" },
    "ice cream": { "type": "noun", "meaning": "a cold food that people eat on a hot day", "tr": "dondurma" },
    "juice": { "type": "noun", "meaning": "a drink from fruit", "tr": "meyve suyu" },
    "meal": { "type": "noun", "meaning": "food that you eat at one time, like breakfast or dinner", "tr": "öğün" },
    "meat": { "type": "noun", "meaning": "the part of an animal that people eat", "tr": "et" },
    "menu": { "type": "noun", "meaning": "a list of the food and drinks at a restaurant", "tr": "menü" },
    "milk": { "type": "noun", "meaning": "a white drink from a cow", "tr": "süt" },
    "onion": { "type": "noun", "meaning": "a vegetable that people put in many dishes", "tr": "soğan" },
    "orange": [
      { "type": "noun", "meaning": "a fruit that gives juice, or the color of this fruit", "tr": "portakal, turuncu" },
      { "type": "adjective", "meaning": "with the color between red and yellow", "tr": "turuncu" }
    ],
    "order": [
      { "type": "noun", "meaning": "the food, the drink or the things that a person asks for", "tr": "sipariş" },
      { "type": "verb", "meaning": "to ask a restaurant or a store to bring you food, a drink or something else", "tr": "sipariş vermek" }
    ],
    "pepper": { "type": "noun", "meaning": "something we put on food, like salt", "tr": "karabiber" },
    "piece": { "type": "noun", "meaning": "one part of something, like cake or bread", "tr": "parça" },
    "pizza": { "type": "noun", "meaning": "a food with cheese on it", "tr": "pizza" },
    "potato": { "type": "noun", "meaning": "a brown vegetable that people cook and eat", "tr": "patates" },
    "prepare": { "type": "verb", "meaning": "to make something ready", "tr": "hazırlamak" },
    "restaurant": { "type": "noun", "meaning": "a place where you buy and eat a meal", "tr": "restoran" },
    "rice": { "type": "noun", "meaning": "small white food from a plant, that people cook", "tr": "pirinç" },
    "salad": { "type": "noun", "meaning": "a cold food made with vegetables", "tr": "salata" },
    "salt": { "type": "noun", "meaning": "something white that we put on food, like pepper", "tr": "tuz" },
    "sandwich": { "type": "noun", "meaning": "two pieces of bread with food between them", "tr": "sandviç" },
    "soup": { "type": "noun", "meaning": "a hot food that is like a drink", "tr": "çorba" },
    "sugar": { "type": "noun", "meaning": "something white that we put in coffee or tea", "tr": "şeker" },
    "tea": { "type": "noun", "meaning": "a hot drink that people often have with milk", "tr": "çay" },
    "tomato": { "type": "noun", "meaning": "a red vegetable", "tr": "domates" },
    "vegetable": { "type": "noun", "meaning": "a plant that people eat, like a carrot", "tr": "sebze" },
    "waiter": { "type": "noun", "meaning": "a person who brings food to the table in a restaurant", "tr": "garson" },
    "water": { "type": "noun", "meaning": "a drink with no color that we need to live", "tr": "su" },
    "wine": { "type": "noun", "meaning": "a drink for adults, often red or white", "tr": "şarap" },
    "bag": { "type": "noun", "meaning": "something you carry things in", "tr": "çanta" },
    "black": [
      { "type": "adjective", "meaning": "with the color of the letters in most books", "tr": "siyah" },
      { "type": "noun", "meaning": "the color of the letters in most books", "tr": "siyah" }
    ],
    "blue": [
      { "type": "adjective", "meaning": "with the color of the ocean on a sunny day", "tr": "mavi" },
      { "type": "noun", "meaning": "the color of the ocean on a sunny day", "tr": "mavi" }
    ],
    "boot": { "type": "noun", "meaning": "a strong shoe for rain or snow", "tr": "bot" },
    "brown": [
      { "type": "adjective", "meaning": "with the color of chocolate", "tr": "kahverengi" },
      { "type": "noun", "meaning": "the color of chocolate", "tr": "kahverengi" }
    ],
    "clothes": { "type": "noun", "meaning": "what people wear, like shirts and pants", "tr": "kıyafetler" },
    "coat": { "type": "noun", "meaning": "a long warm thing you wear outside in cold weather", "tr": "palto" },
    "color": { "type": "noun", "meaning": "red, blue and green are examples", "tr": "renk" },
    "dark": { "type": "adjective", "meaning": "with no light, or with very little light", "tr": "karanlık" },
    "design": [
      { "type": "noun", "meaning": "a plan or a picture of how something will look", "tr": "tasarım" },
      { "type": "verb", "meaning": "to plan how something will look", "tr": "tasarlamak" }
    ],
    "dress": [
      { "type": "noun", "meaning": "something you wear on your body, with a skirt part", "tr": "elbise" },
      { "type": "verb", "meaning": "to put clothes on yourself or on another person", "tr": "giyinmek, giydirmek" }
    ],
    "gray": [
      { "type": "adjective", "meaning": "with the color of an elephant", "tr": "gri" },
      { "type": "noun", "meaning": "the color of an elephant", "tr": "gri" }
    ],
    "green": [
      { "type": "adjective", "meaning": "with the color of many plants and trees", "tr": "yeşil" },
      { "type": "noun", "meaning": "the color of many plants and trees", "tr": "yeşil" }
    ],
    "hat": { "type": "noun", "meaning": "something you wear on your head", "tr": "şapka" },
    "jacket": { "type": "noun", "meaning": "something short and warm that you wear outside", "tr": "ceket" },
    "jeans": { "type": "noun", "meaning": "strong pants, often blue", "tr": "kot pantolon" },
    "large": { "type": "adjective", "meaning": "big", "tr": "büyük" },
    "pants": { "type": "noun", "meaning": "clothes for your legs", "tr": "pantolon" },
    "pink": [
      { "type": "adjective", "meaning": "with the color of a pig", "tr": "pembe" },
      { "type": "noun", "meaning": "the color of a pig", "tr": "pembe" }
    ],
    "purple": [
      { "type": "adjective", "meaning": "with a color between red and blue, like some flowers", "tr": "mor" },
      { "type": "noun", "meaning": "a color between red and blue, like some flowers", "tr": "mor" }
    ],
    "red": [
      { "type": "adjective", "meaning": "with the color of a tomato", "tr": "kırmızı" },
      { "type": "noun", "meaning": "the color of a tomato", "tr": "kırmızı" }
    ],
    "shirt": { "type": "noun", "meaning": "something you wear on your body, with arms", "tr": "gömlek" },
    "shoe": { "type": "noun", "meaning": "something you wear on your foot", "tr": "ayakkabı" },
    "skirt": { "type": "noun", "meaning": "something you wear around your body below a shirt, with no legs", "tr": "etek" },
    "style": { "type": "noun", "meaning": "the way something looks", "tr": "tarz" },
    "sweater": { "type": "noun", "meaning": "a warm shirt for cold weather", "tr": "kazak" },
    "t-shirt": { "type": "noun", "meaning": "a shirt with short arms, for hot weather", "tr": "tişört" },
    "umbrella": { "type": "noun", "meaning": "something you carry when it rains", "tr": "şemsiye" },
    "wear": { "type": "verb", "meaning": "to have clothes on your body", "tr": "giymek" },
    "white": [
      { "type": "adjective", "meaning": "with the color of snow", "tr": "beyaz" },
      { "type": "noun", "meaning": "the color of snow", "tr": "beyaz" }
    ],
    "yellow": [
      { "type": "adjective", "meaning": "with the color of a banana", "tr": "sarı" },
      { "type": "noun", "meaning": "the color of a banana", "tr": "sarı" }
    ],
    "area": { "type": "noun", "meaning": "a part of a town, a city or a country", "tr": "bölge" },
    "bank": { "type": "noun", "meaning": "a place where people keep their money", "tr": "banka" },
    "bar": { "type": "noun", "meaning": "a place where adults have a drink and talk with friends", "tr": "bar" },
    "bill": { "type": "noun", "meaning": "a paper that shows how much money you must pay", "tr": "hesap, fatura" },
    "build": { "type": "verb", "meaning": "to make a house, a school or a road", "tr": "inşa etmek" },
    "building": { "type": "noun", "meaning": "a place with walls, windows and doors, like a house or a school", "tr": "bina" },
    "cafe": { "type": "noun", "meaning": "a small place where you can drink coffee and eat a little", "tr": "kafe" },
    "card": { "type": "noun", "meaning": "a small thing that you can use to pay", "tr": "kart" },
    "cent": { "type": "noun", "meaning": "very little money; 100 of them make one dollar", "tr": "sent" },
    "center": { "type": "noun", "meaning": "the busy part of a city or a town, with many stores", "tr": "merkez" },
    "change": [
      { "type": "verb", "meaning": "to make something different, or to put on other clothes", "tr": "değiştirmek" },
      { "type": "noun", "meaning": "the money that a store gives back when you pay too much", "tr": "para üstü" }
    ],
    "cheap": { "type": "adjective", "meaning": "costing only a little money", "tr": "ucuz" },
    "city": { "type": "noun", "meaning": "a very big town with many people and tall buildings", "tr": "şehir" },
    "club": { "type": "noun", "meaning": "a group of people who meet to do a sport or something else together, or the place where they meet", "tr": "kulüp" },
    "cost": [
      { "type": "noun", "meaning": "how much money you must pay for something", "tr": "ücret" },
      { "type": "verb", "meaning": "to have a price", "tr": "mal olmak" }
    ],
    "customer": { "type": "noun", "meaning": "a person who buys things in a store", "tr": "müşteri" },
    "dollar": { "type": "noun", "meaning": "the money that people use in New York", "tr": "dolar" },
    "euro": { "type": "noun", "meaning": "the money that people use in Paris, Berlin and many other cities", "tr": "euro" },
    "expensive": { "type": "adjective", "meaning": "with a high price; you need a lot of money to buy it", "tr": "pahalı" },
    "extra": { "type": "adjective", "meaning": "more than you need, or one more", "tr": "ekstra" },
    "free": { "type": "adjective", "meaning": "with no price; you do not pay for it", "tr": "ücretsiz" },
    "gym": { "type": "noun", "meaning": "a big room or building where people play sports or do exercise", "tr": "spor salonu" },
    "hospital": { "type": "noun", "meaning": "a building where doctors and nurses help sick people", "tr": "hastane" },
    "hotel": { "type": "noun", "meaning": "a building where people sleep when they travel", "tr": "otel" },
    "include": { "type": "verb", "meaning": "to have something in it", "tr": "içermek" },
    "library": { "type": "noun", "meaning": "a place where you can read books and take them home", "tr": "kütüphane" },
    "local": { "type": "adjective", "meaning": "from the area near you", "tr": "yerel" },
    "main": { "type": "adjective", "meaning": "the biggest or most important", "tr": "ana" },
    "mall": { "type": "noun", "meaning": "a big building with many stores", "tr": "alışveriş merkezi" },
    "market": { "type": "noun", "meaning": "a place where people sell food and other things", "tr": "pazar" },
    "modern": { "type": "adjective", "meaning": "new, not old", "tr": "modern" },
    "money": { "type": "noun", "meaning": "what you use to pay for things", "tr": "para" },
    "museum": { "type": "noun", "meaning": "a building where people look at old and special things", "tr": "müze" },
    "neighborhood": { "type": "noun", "meaning": "a part of a town where people live near each other", "tr": "mahalle" },
    "office": { "type": "noun", "meaning": "a place where people work at desks", "tr": "ofis" },
    "park": [
      { "type": "noun", "meaning": "a green place in a town, where people walk and play", "tr": "park" },
      { "type": "verb", "meaning": "to put a car in a place and leave it", "tr": "park etmek" }
    ],
    "pay": { "type": "verb", "meaning": "to give money when you buy something", "tr": "ödemek" },
    "police": { "type": "noun", "meaning": "people who help you and stop bad things in the street", "tr": "polis" },
    "pool": { "type": "noun", "meaning": "a place with water where people swim", "tr": "havuz" },
    "pound": { "type": "noun", "meaning": "the money that people use in London", "tr": "sterlin" },
    "price": { "type": "noun", "meaning": "the money you must pay for something", "tr": "fiyat" },
    "product": { "type": "noun", "meaning": "something that people make or grow and then sell", "tr": "ürün" },
    "road": { "type": "noun", "meaning": "a long way for cars and buses", "tr": "yol" },
    "sell": { "type": "verb", "meaning": "to give something to a person who pays for it", "tr": "satmak" },
    "shop": [
      { "type": "noun", "meaning": "a place where people sell things like hats, shoes or books", "tr": "dükkân" },
      { "type": "verb", "meaning": "to buy things in stores", "tr": "alışveriş yapmak" }
    ],
    "shopping": { "type": "noun", "meaning": "buying things in stores", "tr": "alışveriş" },
    "spend": { "type": "verb", "meaning": "to use your money to buy things", "tr": "harcamak" },
    "station": { "type": "noun", "meaning": "a place where trains and buses stop", "tr": "istasyon" },
    "store": { "type": "noun", "meaning": "a place where you buy things", "tr": "mağaza" },
    "street": { "type": "noun", "meaning": "a road in a town, with houses or shops next to it", "tr": "sokak" },
    "supermarket": { "type": "noun", "meaning": "a very big store with food and many other things", "tr": "süpermarket" },
    "theater": { "type": "noun", "meaning": "a place where you watch a play or a movie", "tr": "tiyatro" },
    "town": { "type": "noun", "meaning": "a place with houses, stores and schools; it is smaller than a city", "tr": "kasaba" },
    "action": { "type": "noun", "meaning": "something that you do, or exciting things that happen quickly in a movie", "tr": "hareket, aksiyon" },
    "activity": { "type": "noun", "meaning": "something that you do, like a game, a sport or a class", "tr": "aktivite" },
    "amazing": { "type": "adjective", "meaning": "very, very good, more than you thought", "tr": "harika" },
    "art": { "type": "noun", "meaning": "pictures and other beautiful things that people make with colors", "tr": "sanat" },
    "awesome": { "type": "adjective", "meaning": "very, very good; you love it", "tr": "müthiş" },
    "ball": { "type": "noun", "meaning": "a thing that you use in sports like tennis and basketball", "tr": "top" },
    "band": { "type": "noun", "meaning": "a group of people who play music together", "tr": "müzik grubu" },
    "baseball": { "type": "noun", "meaning": "a sport with a small ball and two teams", "tr": "beyzbol" },
    "basketball": { "type": "noun", "meaning": "a sport where two teams play with a big ball", "tr": "basketbol" },
    "camera": { "type": "noun", "meaning": "a thing that you use to take photos", "tr": "fotoğraf makinesi" },
    "climb": { "type": "verb", "meaning": "to go up something, like a mountain or a tree", "tr": "tırmanmak" },
    "concert": { "type": "noun", "meaning": "a time when singers or a band play music for many people", "tr": "konser" },
    "cool": { "type": "adjective", "meaning": "nice in a way that people like", "tr": "havalı" },
    "dance": [
      { "type": "verb", "meaning": "to move your body to music", "tr": "dans etmek" },
      { "type": "noun", "meaning": "a party where people move to music, for example at school", "tr": "dans partisi" }
    ],
    "dancing": { "type": "noun", "meaning": "moving your body to music", "tr": "dans" },
    "draw": { "type": "verb", "meaning": "to make a picture with a pencil", "tr": "çizmek" },
    "event": { "type": "noun", "meaning": "a time when many people come together", "tr": "etkinlik" },
    "exercise": [
      { "type": "noun", "meaning": "moving your body to stay strong", "tr": "egzersiz" },
      { "type": "verb", "meaning": "to run, swim or play sports to be strong", "tr": "egzersiz yapmak" }
    ],
    "fantastic": { "type": "adjective", "meaning": "much better than good", "tr": "şahane" },
    "favorite": [
      { "type": "adjective", "meaning": "the one that you like the most", "tr": "favori" },
      { "type": "noun", "meaning": "the thing that you like more than all the others", "tr": "favori" }
    ],
    "festival": { "type": "noun", "meaning": "a big event with music, food or other fun things, for many people", "tr": "festival" },
    "final": { "type": "adjective", "meaning": "last; coming at the end", "tr": "son" },
    "football": { "type": "noun", "meaning": "a sport with two teams and a ball", "tr": "futbol" },
    "fun": { "type": "noun", "meaning": "a good time; when you laugh and enjoy things", "tr": "eğlence" },
    "game": { "type": "noun", "meaning": "something that you play, with rules, like cards or basketball", "tr": "oyun" },
    "guitar": { "type": "noun", "meaning": "a thing that you play with your hands to make music in a band", "tr": "gitar" },
    "hobby": { "type": "noun", "meaning": "something that you like to do in your free time", "tr": "hobi" },
    "interest": [
      { "type": "noun", "meaning": "when you want to learn or do more of something", "tr": "ilgi" },
      { "type": "verb", "meaning": "to make you want to learn more about something", "tr": "ilgisini çekmek" }
    ],
    "join": { "type": "verb", "meaning": "to become a part of a team or a club", "tr": "katılmak" },
    "lose": [
      { "type": "verb", "meaning": "to not win a game", "tr": "yenilmek", "for": ["9|mc|medium", "9|match|medium"] },
      { "type": "verb", "meaning": "to not know where something is", "tr": "kaybetmek", "for": ["9|fill|medium"] }
    ],
    "magazine": { "type": "noun", "meaning": "something with pictures and stories that comes out every week or month", "tr": "dergi" },
    "match": [
      { "type": "noun", "meaning": "a game between two teams or two players", "tr": "maç" },
      { "type": "verb", "meaning": "to look good with something else, like two colors", "tr": "uymak", "for": ["9"] },
      { "type": "verb", "meaning": "to put two things together because they go together", "tr": "eşleştirmek", "for": ["14"] }
    ],
    "movie": { "type": "noun", "meaning": "a story with pictures and sound, that you watch", "tr": "film" },
    "music": { "type": "noun", "meaning": "nice sounds that people make by singing or by playing things like a piano", "tr": "müzik" },
    "paint": [
      { "type": "verb", "meaning": "to put color on a wall or on paper", "tr": "boyamak" },
      { "type": "noun", "meaning": "something with color that you put on a wall or on paper", "tr": "boya" }
    ],
    "painting": { "type": "noun", "meaning": "a picture that a person makes with colors", "tr": "tablo" },
    "party": { "type": "noun", "meaning": "a time with food, music and friends", "tr": "parti" },
    "photo": { "type": "noun", "meaning": "a picture that you take with a camera", "tr": "fotoğraf" },
    "photograph": { "type": "noun", "meaning": "a picture that you take with a camera", "tr": "fotoğraf" },
    "piano": { "type": "noun", "meaning": "a big thing with black and white keys that you play to make music", "tr": "piyano" },
    "picture": { "type": "noun", "meaning": "something that you look at, like a drawing or a photo", "tr": "resim" },
    "player": { "type": "noun", "meaning": "a person who plays a game or a sport", "tr": "oyuncu" },
    "point": { "type": "noun", "meaning": "what a team or a player gets when they do well in a game", "tr": "puan" },
    "popular": { "type": "adjective", "meaning": "known and liked by a lot of people", "tr": "popüler" },
    "practice": [
      { "type": "noun", "meaning": "time that you use to get better at something, like the piano", "tr": "pratik" },
      { "type": "verb", "meaning": "to play or do something many times to be good at it", "tr": "pratik yapmak" }
    ],
    "real": { "type": "adjective", "meaning": "true, and not only in a story", "tr": "gerçek" },
    "show": [
      { "type": "verb", "meaning": "to let a person see something", "tr": "göstermek" },
      { "type": "noun", "meaning": "something that you watch on TV or at a theater", "tr": "gösteri" }
    ],
    "sing": { "type": "verb", "meaning": "to make music with your mouth", "tr": "şarkı söylemek" },
    "singer": { "type": "noun", "meaning": "a person who sings, for example at a concert", "tr": "şarkıcı" },
    "song": { "type": "noun", "meaning": "words and music that people sing", "tr": "şarkı" },
    "sound": [
      { "type": "noun", "meaning": "something that you hear", "tr": "ses" },
      { "type": "verb", "meaning": "to be nice or bad when you hear it", "tr": "kulağa gelmek" }
    ],
    "sport": { "type": "noun", "meaning": "a game like tennis or football, where you use your body", "tr": "spor" },
    "story": { "type": "noun", "meaning": "words that tell about people and what happens to them", "tr": "hikâye" },
    "swim": { "type": "verb", "meaning": "to move in water with your arms and legs", "tr": "yüzmek" },
    "swimming": { "type": "noun", "meaning": "moving in water with your arms and legs, as a sport", "tr": "yüzme" },
    "team": { "type": "noun", "meaning": "a group of people who play a game together", "tr": "takım" },
    "tennis": { "type": "noun", "meaning": "a sport with a small ball and two or four players", "tr": "tenis" },
    "terrible": { "type": "adjective", "meaning": "very, very bad", "tr": "berbat" },
    "win": { "type": "verb", "meaning": "to be the best in a game", "tr": "kazanmak" },
    "wonderful": { "type": "adjective", "meaning": "very good, and it makes you happy", "tr": "muhteşem" },
    "advice": { "type": "noun", "meaning": "a good idea that a person tells you to help you", "tr": "tavsiye" },
    "arm": { "type": "noun", "meaning": "the long part of your body that has your hand at the end", "tr": "kol" },
    "back": [
      { "type": "noun", "meaning": "the part of your body behind you", "tr": "sırt" },
      { "type": "adverb", "meaning": "to the place that you came from", "tr": "geri" }
    ],
    "body": { "type": "noun", "meaning": "all of a person, from the head to the feet", "tr": "vücut" },
    "doctor": { "type": "noun", "meaning": "a person who helps sick people to get well", "tr": "doktor" },
    "ear": { "type": "noun", "meaning": "the part of your head that you hear with", "tr": "kulak" },
    "eye": { "type": "noun", "meaning": "the part of your face that you see with", "tr": "göz" },
    "face": { "type": "noun", "meaning": "the front part of your head, with your eyes, nose and mouth", "tr": "yüz" },
    "foot": { "type": "noun", "meaning": "the part at the end of your leg", "tr": "ayak" },
    "hand": { "type": "noun", "meaning": "the part at the end of your arm", "tr": "el" },
    "head": { "type": "noun", "meaning": "the part of your body with your face and hair", "tr": "baş" },
    "health": { "type": "noun", "meaning": "how well your body is", "tr": "sağlık" },
    "hear": { "type": "verb", "meaning": "to know about a sound with your ears", "tr": "duymak" },
    "leg": { "type": "noun", "meaning": "the long part of your body that you walk with", "tr": "bacak" },
    "mouth": { "type": "noun", "meaning": "the part of your face that you eat and talk with", "tr": "ağız" },
    "nose": { "type": "noun", "meaning": "the part of your face above your mouth", "tr": "burun" },
    "nurse": { "type": "noun", "meaning": "a person who helps sick people and works with doctors", "tr": "hemşire" },
    "sick": { "type": "adjective", "meaning": "not well", "tr": "hasta" },
    "tooth": { "type": "noun", "meaning": "one of the small hard white things in your mouth", "tr": "diş" },
    "air": { "type": "noun", "meaning": "what is all around us; we cannot see it, but we need it to live", "tr": "hava" },
    "animal": { "type": "noun", "meaning": "a living thing that is not a plant, like a dog or a bird", "tr": "hayvan" },
    "beach": { "type": "noun", "meaning": "land next to the water, where people play and sit in the sun", "tr": "plaj" },
    "bird": { "type": "noun", "meaning": "an animal with two legs, and most of them can fly", "tr": "kuş" },
    "cat": { "type": "noun", "meaning": "a small animal with four legs that many people have at home", "tr": "kedi" },
    "cow": { "type": "noun", "meaning": "a big farm animal that gives us milk", "tr": "inek" },
    "dangerous": { "type": "adjective", "meaning": "that can make very bad things happen to you", "tr": "tehlikeli" },
    "die": { "type": "verb", "meaning": "to stop living", "tr": "ölmek" },
    "dog": { "type": "noun", "meaning": "an animal that many people have at home and walk with", "tr": "köpek" },
    "elephant": { "type": "noun", "meaning": "a very big gray animal with a very long nose", "tr": "fil" },
    "farm": { "type": "noun", "meaning": "a place in the country with animals, where a farmer works", "tr": "çiftlik" },
    "farmer": { "type": "noun", "meaning": "a person who works on a farm", "tr": "çiftçi" },
    "fire": { "type": "noun", "meaning": "something very hot that gives light", "tr": "ateş" },
    "flower": { "type": "noun", "meaning": "the pretty red, yellow or white part of a plant", "tr": "çiçek" },
    "grow": { "type": "verb", "meaning": "to get bigger", "tr": "büyümek" },
    "high": { "type": "adjective", "meaning": "far up, above other things", "tr": "yüksek" },
    "horse": { "type": "noun", "meaning": "a big, strong animal that runs fast, and people can ride it", "tr": "at" },
    "ice": { "type": "noun", "meaning": "water that is very cold and hard", "tr": "buz" },
    "island": { "type": "noun", "meaning": "land with water all around it", "tr": "ada" },
    "land": { "type": "noun", "meaning": "the part of the world that is not water", "tr": "kara" },
    "lion": { "type": "noun", "meaning": "a very big yellow cat that lives in Africa", "tr": "aslan" },
    "mountain": { "type": "noun", "meaning": "a very, very high place on the land", "tr": "dağ" },
    "mouse": [
      { "type": "noun", "meaning": "a very small animal that likes cheese", "tr": "fare [hayvan]", "for": ["11"] },
      { "type": "noun", "meaning": "a small thing that you move with your hand to use a computer", "tr": "fare [bilgisayar]", "for": ["13"] }
    ],
    "natural": { "type": "adjective", "meaning": "like a tree or a river, and not from people", "tr": "doğal" },
    "ocean": { "type": "noun", "meaning": "all the water between countries", "tr": "okyanus" },
    "pig": { "type": "noun", "meaning": "a pink farm animal with a small nose", "tr": "domuz" },
    "plant": { "type": "noun", "meaning": "a living thing, like a flower or a tree, that needs water", "tr": "bitki" },
    "rain": [
      { "type": "noun", "meaning": "water that comes down from above", "tr": "yağmur" },
      { "type": "verb", "meaning": "to come down as water", "tr": "yağmur yağmak" }
    ],
    "river": { "type": "noun", "meaning": "water that goes across the land in a long line", "tr": "nehir" },
    "sheep": { "type": "noun", "meaning": "a farm animal with a lot of white hair, which people use for warm clothes", "tr": "koyun" },
    "snake": { "type": "noun", "meaning": "a long animal with no legs", "tr": "yılan" },
    "snow": [
      { "type": "noun", "meaning": "small, white, cold pieces that come down in winter", "tr": "kar" },
      { "type": "verb", "meaning": "to come down as small, white, cold pieces", "tr": "kar yağmak" }
    ],
    "space": { "type": "noun", "meaning": "the very big place with the sun and the stars in it", "tr": "uzay" },
    "star": { "type": "noun", "meaning": "a small light that you see at night, far above us", "tr": "yıldız" },
    "sun": { "type": "noun", "meaning": "the big light far above us in the day that makes us warm", "tr": "güneş" },
    "sunny": { "type": "adjective", "meaning": "with a lot of sun", "tr": "güneşli" },
    "tree": { "type": "noun", "meaning": "a very tall plant", "tr": "ağaç" },
    "warm": { "type": "adjective", "meaning": "not cold and not hot", "tr": "ılık" },
    "weather": { "type": "noun", "meaning": "the sun, the rain, the snow and the wind of the day", "tr": "hava durumu" },
    "airport": { "type": "noun", "meaning": "a place where planes go up and come down", "tr": "havaalanı" },
    "arrive": { "type": "verb", "meaning": "to get to a place", "tr": "varmak" },
    "bicycle": { "type": "noun", "meaning": "something that you sit on and ride; you move it with your feet", "tr": "bisiklet" },
    "bike": { "type": "noun", "meaning": "a short word for bicycle", "tr": "bisiklet" },
    "boat": { "type": "noun", "meaning": "something that carries people on the water", "tr": "tekne" },
    "bus": { "type": "noun", "meaning": "a big car for many people that stops at many places in a town", "tr": "otobüs" },
    "capital": [
      { "type": "noun", "meaning": "the most important city in a country", "tr": "başkent" },
      { "type": "adjective", "meaning": "big, like the first letter of a name", "tr": "büyük" }
    ],
    "car": { "type": "noun", "meaning": "a thing that people drive on the road, for a few people", "tr": "araba" },
    "carry": { "type": "verb", "meaning": "to take something with you in your hands", "tr": "taşımak" },
    "country": { "type": "noun", "meaning": "a land with its own name and people, like France or Japan", "tr": "ülke" },
    "culture": { "type": "noun", "meaning": "the food, the music and the way of life of a country", "tr": "kültür" },
    "drive": { "type": "verb", "meaning": "to make a car or a bus go", "tr": "sürmek" },
    "driver": { "type": "noun", "meaning": "a person who drives a car, a bus or a taxi", "tr": "şoför" },
    "east": [
      { "type": "noun", "meaning": "the way where the sun comes up", "tr": "doğu" },
      { "type": "adjective", "meaning": "in the place where the sun comes up, or from there", "tr": "doğu" },
      { "type": "adverb", "meaning": "toward the place where the sun comes up", "tr": "doğuya" }
    ],
    "flight": { "type": "noun", "meaning": "a trip by plane", "tr": "uçuş" },
    "fly": { "type": "verb", "meaning": "to go in the air, like a bird or a plane", "tr": "uçmak" },
    "follow": { "type": "verb", "meaning": "to go behind someone", "tr": "takip etmek" },
    "left": [
      { "type": "adjective", "meaning": "the opposite of right", "tr": "sol" },
      { "type": "adverb", "meaning": "to the hand that most people do not write with", "tr": "sola" },
      { "type": "noun", "meaning": "the side of the hand that most people do not write with", "tr": "sol" }
    ],
    "map": { "type": "noun", "meaning": "a drawing of streets, cities or countries", "tr": "harita" },
    "north": [
      { "type": "noun", "meaning": "the way that is up on a map", "tr": "kuzey" },
      { "type": "adjective", "meaning": "in the place that is up on a map, or from there", "tr": "kuzey" },
      { "type": "adverb", "meaning": "toward the place that is up on a map", "tr": "kuzeye" }
    ],
    "passport": { "type": "noun", "meaning": "a small book with your photo that you show when you go to another country", "tr": "pasaport" },
    "plan": [
      { "type": "noun", "meaning": "an idea of what you will do", "tr": "plan" },
      { "type": "verb", "meaning": "to think about what you will do and then decide", "tr": "planlamak" }
    ],
    "plane": { "type": "noun", "meaning": "a big thing that flies in the air with many people in it", "tr": "uçak" },
    "quick": { "type": "adjective", "meaning": "taking a short time", "tr": "hızlı" },
    "quickly": { "type": "adverb", "meaning": "in a way that takes a short time", "tr": "hızlıca" },
    "return": [
      { "type": "verb", "meaning": "to go back to a place", "tr": "geri dönmek" },
      { "type": "noun", "meaning": "the trip back to a place", "tr": "dönüş" }
    ],
    "ride": { "type": "verb", "meaning": "to sit on a bike or a horse and go", "tr": "binmek" },
    "right": [
      { "type": "adjective", "meaning": "the opposite of left", "tr": "sağ", "for": ["12"] },
      { "type": "adjective", "meaning": "good because it has no mistakes", "tr": "doğru", "for": ["14"] },
      { "type": "adverb", "meaning": "to the hand that most people write with", "tr": "sağa" },
      { "type": "noun", "meaning": "the side of the hand that most people write with", "tr": "sağ" }
    ],
    "slow": { "type": "adjective", "meaning": "not fast", "tr": "yavaş" },
    "south": [
      { "type": "noun", "meaning": "the way that is down on a map", "tr": "güney" },
      { "type": "adjective", "meaning": "in the place that is down on a map, or from there", "tr": "güney" },
      { "type": "adverb", "meaning": "toward the place that is down on a map", "tr": "güneye" }
    ],
    "stay": { "type": "verb", "meaning": "to sleep or live in a place for some time, for example in a hotel", "tr": "kalmak" },
    "taxi": { "type": "noun", "meaning": "a car with a driver that you pay for a trip", "tr": "taksi" },
    "ticket": { "type": "noun", "meaning": "a small piece of paper that you buy to get on a bus, a train or a plane", "tr": "bilet" },
    "tourist": { "type": "noun", "meaning": "a person who visits a place on vacation", "tr": "turist" },
    "traffic": { "type": "noun", "meaning": "all the cars and buses on a road", "tr": "trafik" },
    "train": { "type": "noun", "meaning": "a long thing that carries many people from town to town", "tr": "tren" },
    "travel": [
      { "type": "verb", "meaning": "to go from one place to another, often far", "tr": "seyahat etmek" },
      { "type": "noun", "meaning": "going from one place to another, often far", "tr": "seyahat" }
    ],
    "trip": { "type": "noun", "meaning": "a time when you go to a place and come back", "tr": "gezi" },
    "truck": { "type": "noun", "meaning": "a very big car that carries things", "tr": "kamyon" },
    "turn": [
      { "type": "verb", "meaning": "to go in a new way", "tr": "dönmek" },
      { "type": "noun", "meaning": "the time when you do something after another person", "tr": "sıra" }
    ],
    "vacation": { "type": "noun", "meaning": "days when you do not work or go to school, often in a new place", "tr": "tatil" },
    "visit": [
      { "type": "verb", "meaning": "to go to see a person or a place", "tr": "ziyaret etmek" },
      { "type": "noun", "meaning": "a time when you go to see a person or a place", "tr": "ziyaret" }
    ],
    "visitor": { "type": "noun", "meaning": "a person who comes to see you or a place", "tr": "ziyaretçi" },
    "west": [
      { "type": "noun", "meaning": "the way where the sun goes down", "tr": "batı" },
      { "type": "adjective", "meaning": "in the place where the sun goes down, or from there", "tr": "batı" },
      { "type": "adverb", "meaning": "toward the place where the sun goes down", "tr": "batıya" }
    ],
    "world": { "type": "noun", "meaning": "all the countries and all the people", "tr": "dünya" },
    "actor": { "type": "noun", "meaning": "a person who plays someone in a movie", "tr": "oyuncu" },
    "actress": { "type": "noun", "meaning": "a woman who plays someone in a movie", "tr": "kadın oyuncu" },
    "artist": { "type": "noun", "meaning": "a person who makes pictures", "tr": "ressam" },
    "become": { "type": "verb", "meaning": "to start to be something new", "tr": "olmak" },
    "blog": { "type": "noun", "meaning": "a place on the internet where a person writes about his or her life", "tr": "blog" },
    "business": { "type": "noun", "meaning": "the work of buying and selling things", "tr": "ticaret" },
    "career": { "type": "noun", "meaning": "all the jobs that a person has in his or her life", "tr": "kariyer" },
    "company": { "type": "noun", "meaning": "a group of people who work together to make or sell things", "tr": "şirket" },
    "computer": { "type": "noun", "meaning": "a machine that you use to write, play and look for things", "tr": "bilgisayar" },
    "create": { "type": "verb", "meaning": "to make something new", "tr": "yaratmak, oluşturmak" },
    "dancer": { "type": "noun", "meaning": "a person who moves to music so that people can watch", "tr": "dansçı" },
    "information": { "type": "noun", "meaning": "facts that you learn about something", "tr": "bilgi" },
    "internet": { "type": "noun", "meaning": "all the computers in the world that work together, where you look for things and send messages", "tr": "internet" },
    "interview": [
      { "type": "noun", "meaning": "a meeting where someone asks you questions, for example for a new job", "tr": "görüşme, mülakat" },
      { "type": "verb", "meaning": "to ask someone questions, for example for a job", "tr": "görüşme yapmak, mülakat yapmak" }
    ],
    "job": { "type": "noun", "meaning": "the work that a person does to get money", "tr": "iş" },
    "machine": { "type": "noun", "meaning": "a thing that does work for you", "tr": "makine" },
    "meeting": { "type": "noun", "meaning": "a time when people come together to talk", "tr": "toplantı" },
    "message": { "type": "noun", "meaning": "words that you send to a person", "tr": "mesaj" },
    "model": { "type": "noun", "meaning": "a type of thing that a company makes, like a phone or a car", "tr": "model" },
    "news": { "type": "noun", "meaning": "what is happening in the world, on TV or in a newspaper", "tr": "haber" },
    "newspaper": { "type": "noun", "meaning": "a big paper with the news that comes out every day", "tr": "gazete" },
    "online": [
      { "type": "adjective", "meaning": "on the internet", "tr": "çevrimiçi" },
      { "type": "adverb", "meaning": "on the internet, with a computer or a phone", "tr": "çevrimiçi" }
    ],
    "mail": [
      { "type": "noun", "meaning": "the letters and small boxes that come to your house", "tr": "posta" },
      { "type": "verb", "meaning": "to send a letter by putting it in a box", "tr": "postalamak" }
    ],
    "program": { "type": "noun", "meaning": "a thing that you use on a computer", "tr": "program" },
    "radio": { "type": "noun", "meaning": "a thing that you listen to music and the news on", "tr": "radyo" },
    "reader": { "type": "noun", "meaning": "a person who looks at a book and understands the words", "tr": "okuyucu" },
    "scientist": { "type": "noun", "meaning": "a person who works to learn new things about animals, plants and the world", "tr": "bilim insanı" },
    "send": { "type": "verb", "meaning": "to make something go to a person", "tr": "göndermek" },
    "skill": { "type": "noun", "meaning": "something that you can do well because you learned it", "tr": "beceri" },
    "success": { "type": "noun", "meaning": "a very good result", "tr": "başarı" },
    "telephone": [
      { "type": "noun", "meaning": "a thing that you use to call and talk to a person far away", "tr": "telefon" },
      { "type": "verb", "meaning": "to call someone", "tr": "telefon etmek" }
    ],
    "television": { "type": "noun", "meaning": "a thing with pictures and sound that shows movies and the news at home", "tr": "televizyon" },
    "tv": { "type": "noun", "meaning": "a thing in a room that shows movies and the news", "tr": "televizyon" },
    "useful": { "type": "adjective", "meaning": "good to use, because it helps you", "tr": "faydalı" },
    "video": { "type": "noun", "meaning": "a short movie that you watch", "tr": "video" },
    "website": { "type": "noun", "meaning": "a place on the internet with pages about a hotel, a company or a person", "tr": "web sitesi" },
    "worker": { "type": "noun", "meaning": "a person who has a job", "tr": "çalışan" },
    "writer": { "type": "noun", "meaning": "a person who writes books or stories", "tr": "yazar" },
    "agree": { "type": "verb", "meaning": "to have the same idea as another person", "tr": "aynı fikirde olmak" },
    "answer": [
      { "type": "noun", "meaning": "what you say or write when someone asks you something", "tr": "cevap" },
      { "type": "verb", "meaning": "to say or write something when someone asks you", "tr": "cevaplamak" }
    ],
    "check": { "type": "verb", "meaning": "to look at something again to see that it is good", "tr": "kontrol etmek" },
    "choose": { "type": "verb", "meaning": "to take one thing from a few things because you want it", "tr": "seçmek" },
    "common": { "type": "adjective", "meaning": "that you see or hear in many places", "tr": "yaygın" },
    "compare": { "type": "verb", "meaning": "to look at two things to see how they are the same and how they are different", "tr": "karşılaştırmak" },
    "complete": [
      { "type": "adjective", "meaning": "with all its parts", "tr": "tam" },
      { "type": "verb", "meaning": "to add what is needed to finish something", "tr": "tamamlamak" }
    ],
    "conversation": { "type": "noun", "meaning": "a talk between two or more people", "tr": "sohbet" },
    "correct": [
      { "type": "adjective", "meaning": "right, with no mistakes", "tr": "doğru" },
      { "type": "verb", "meaning": "to change a mistake so that it is right", "tr": "düzeltmek" }
    ],
    "decide": { "type": "verb", "meaning": "to think and then say what you will do", "tr": "karar vermek" },
    "describe": { "type": "verb", "meaning": "to say what a person or a thing is like", "tr": "tarif etmek" },
    "description": { "type": "noun", "meaning": "words that tell you what a person or a place is like", "tr": "tarif" },
    "detail": { "type": "noun", "meaning": "one small fact about something", "tr": "detay" },
    "difference": { "type": "noun", "meaning": "a way that two things are not the same", "tr": "fark" },
    "discuss": { "type": "verb", "meaning": "to talk about something with other people", "tr": "tartışmak" },
    "example": { "type": "noun", "meaning": "one thing that shows what other things are like", "tr": "örnek" },
    "explain": { "type": "verb", "meaning": "to say something so that other people understand it", "tr": "açıklamak" },
    "fact": { "type": "noun", "meaning": "something that is true", "tr": "gerçek" },
    "false": { "type": "adjective", "meaning": "not true", "tr": "yanlış" },
    "fill": { "type": "verb", "meaning": "to put something in until it is full", "tr": "doldurmak" },
    "forget": { "type": "verb", "meaning": "to not remember something", "tr": "unutmak" },
    "guess": [
      { "type": "verb", "meaning": "to say an answer when you are not sure", "tr": "tahmin etmek" },
      { "type": "noun", "meaning": "an answer that you say when you are not sure", "tr": "tahmin" }
    ],
    "idea": { "type": "noun", "meaning": "something that you think of, like a plan", "tr": "fikir" },
    "imagine": { "type": "verb", "meaning": "to see something in your head that is not there", "tr": "hayal etmek" },
    "improve": { "type": "verb", "meaning": "to get better, or to make something better", "tr": "gelişmek, geliştirmek" },
    "kind": { "type": "noun", "meaning": "one group of things, like fish or fruit", "tr": "çeşit" },
    "line": { "type": "noun", "meaning": "people who stand one behind the other and wait", "tr": "sıra" },
    "mean": { "type": "verb", "meaning": "to show what a word says", "tr": "anlamına gelmek" },
    "meaning": { "type": "noun", "meaning": "what a word or a sentence tells you", "tr": "anlam" },
    "mistake": { "type": "noun", "meaning": "something that you do in the wrong way", "tr": "hata" },
    "negative": { "type": "adjective", "meaning": "bad or not happy, like a sad word", "tr": "olumsuz" },
    "object": { "type": "noun", "meaning": "a thing that you can see and take in your hand", "tr": "nesne" },
    "opinion": { "type": "noun", "meaning": "what you think about something", "tr": "görüş" },
    "part": { "type": "noun", "meaning": "one piece of something bigger", "tr": "parça" },
    "perfect": { "type": "adjective", "meaning": "as good as it can be", "tr": "mükemmel" },
    "positive": { "type": "adjective", "meaning": "good and happy, like a nice word", "tr": "olumlu" },
    "possible": { "type": "adjective", "meaning": "that can happen or that you can do", "tr": "mümkün" },
    "problem": { "type": "noun", "meaning": "something difficult that you do not want", "tr": "sorun" },
    "question": { "type": "noun", "meaning": "words that you say or write when you want to know something", "tr": "soru" },
    "reason": { "type": "noun", "meaning": "why something happens, or why a person does something", "tr": "sebep" },
    "remember": { "type": "verb", "meaning": "to have something in your head from before", "tr": "hatırlamak" },
    "repeat": { "type": "verb", "meaning": "to say or do something again", "tr": "tekrarlamak" },
    "result": { "type": "noun", "meaning": "what you get at the end, like at the end of a test or a game", "tr": "sonuç" },
    "similar": { "type": "adjective", "meaning": "the same in many ways", "tr": "benzer" },
    "situation": { "type": "noun", "meaning": "what is happening at one time in one place", "tr": "durum" },
    "spell": { "type": "verb", "meaning": "to say or write the letters of a word one by one", "tr": "harf harf söylemek" },
    "statement": { "type": "noun", "meaning": "a sentence that says something", "tr": "ifade" },
    "topic": { "type": "noun", "meaning": "what a talk, a lesson or a blog is about", "tr": "konu" },
    "true": { "type": "adjective", "meaning": "like that in real life", "tr": "doğru" },
    "type": { "type": "noun", "meaning": "a group of things that are the same in some way", "tr": "tür" },
    "wrong": { "type": "adjective", "meaning": "not right", "tr": "yanlış" }
  }
});
