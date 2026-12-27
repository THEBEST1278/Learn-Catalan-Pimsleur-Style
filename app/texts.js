// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Catalan, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["obert", null, "Open"],
    ["avui tancat", null, "Closed today"],
    ["sortida", null, "Exit"],
    ["lavabo", null, "Toilet"],
    ["farmàcia", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Marta introduces herself", kind: "An introduction", lines: [
    ["hola! em dic Marta.", null, "Hello! My name is Marta."],
    ["visc a Barcelona.", null, "I live in Barcelona."],
    ["tinc trenta anys i soc professora.", null, "I'm thirty, and I'm a teacher."],
    ["estic casada i tinc dos fills.", null, "I'm married and I have two children."],
    ["m'agrada la música.", null, "I like music."],
  ], questions: [
    ["How old is Marta?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["hola! perdó, faig tard.", null, "Hi! Sorry, I'm late."],
    ["plou molt.", null, "It's raining a lot."],
    ["soc a l'autobús.", null, "I'm on the bus."],
    ["en deu minuts soc al cafè.", null, "I'll be at the café in ten minutes."],
    ["tinc molta gana! fins després!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["si us plau, ves al mercat.", null, "Please go to the market."],
    ["necessitem pa, llet i ous.", null, "We need bread, milk and eggs."],
    ["i un quilo de tomàquets.", null, "And a kilo of tomatoes."],
    ["no compris peix: és massa car.", null, "Don't buy fish: it's too expensive."],
    ["gràcies! fins aquesta nit.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Girona", kind: "A message", lines: [
    ["hola! ara soc a Girona.", null, "Hi! I'm in Girona now."],
    ["és el primer cop que vinc aquí, i és molt bonic.", null, "This is my first time here, and it's very beautiful."],
    ["ahir vaig anar al museu.", null, "Yesterday I went to the museum."],
    ["el menjar és molt bo, i és barat.", null, "The food is very good, and it's cheap."],
    ["demà plourà, així que em quedo a l'hotel.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["et trobo a faltar!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["hola, amor! com estàs avui?", null, "Hello, my dear! How are you today?"],
    ["la teva mare diu que tens febre.", null, "Your mum says you have a fever."],
    ["pren te i dorm molt.", null, "Drink tea and sleep a lot."],
    ["demà no vagis a la feina.", null, "Don't go to work tomorrow."],
    ["prego per tu.", null, "I'm praying for you."],
    ["que et milloris! que Déu et beneeixi!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["un dia, la Laia va anar al mercat.", null, "One day Laia went to the market."],
    ["de sobte va dir: \"on és la meva cartera?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["estava molt preocupada.", null, "She was very worried."],
    ["un home va dir: \"és la seva cartera?\"", null, "A man said: “Is this your wallet?”"],
    ["\"sí! gràcies!\", va dir la Laia.", null, "“Yes! Thank you!” said Laia."],
    ["al final estava contenta. \"gràcies a Déu!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Laia go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
