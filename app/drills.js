// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Catalan, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["bon dia, com estàs?", "Good morning, how are you?"], ["bona tarda, què tal?", "Good afternoon, how's it going?"], ["bé, i tu?", "Fine, and you?"], ["no, gràcies", "No, thanks."], ["sí, si us plau", "Yes, please."]),
  S("getting-by", ["no parlo bé el català", "I don't speak Catalan well."], ["parles una mica d'anglès?", "Do you speak a little English?"], ["ho entenc una mica", "I understand a little."], ["com es diu això?", "How do you say this?"]),
  S("numbers", ["un, dos, tres", "One, two, three."], ["quatre, cinc, sis", "Four, five, six."], ["set, vuit, nou", "Seven, eight, nine."], ["tinc vint anys", "I'm twenty."]),
  S("money", ["costa vint euros", "It costs twenty euros."], ["costa cent euros", "It costs a hundred euros."], ["és massa car per a mi", "It's too expensive for me."], ["puc pagar en efectiu?", "Can I pay in cash?"]),
  S("wanting", ["voldria un croissant", "I'd like a croissant."], ["no tinc gana", "I'm not hungry."], ["tens set?", "Are you thirsty?"], ["no necessito ajuda", "I don't need help."]),
  S("questions", ["on és el cafè?", "Where is the café?"], ["a quina hora obren el museu?", "What time do they open the museum?"], ["el lavabo està tancat", "The bathroom is closed."], ["quan tanquen?", "When do they close?"]),
  S("cafe", ["dos cafès, si us plau", "Two coffees, please."], ["un tallat a la barra", "A coffee with a drop of milk at the bar."], ["un altre croissant", "Another croissant."], ["aigua amb gas, si us plau", "Sparkling water, please."]),
  S("food", ["la crema catalana és boníssima", "The crema catalana is delicious."], ["una altra cervesa, si us plau", "Another beer, please."], ["el pa amb tomàquet és boníssim", "The bread with tomato is delicious."], ["no soc {vegetarià|vegetariana}", "I'm not vegetarian."]),
  S("shopping", ["és massa petit", "It's too small."], ["puc pagar amb targeta al mercat?", "Can I pay by card at the market?"], ["mig quilo, si us plau", "Half a kilo, please."], ["quant costa la bossa?", "How much does the bag cost?"]),
  S("directions", ["el museu és a la dreta", "The museum is on the right."], ["l'estació és a l'esquerra", "The station is on the left."], ["la plaça és lluny?", "Is the square far?"], ["cinc minuts a peu", "Five minutes on foot."]),
  S("transport", ["un bitllet a Tarragona", "A ticket to Tarragona."], ["l'autobús va amb retard", "The bus is late."], ["baixo a la propera parada", "I get off at the next stop."], ["quin tren va a Girona?", "Which train goes to Girona?"]),
  S("airport", ["he perdut el passaport", "I've lost my passport."], ["on és la maleta?", "Where is the suitcase?"], ["soc aquí tres setmanes", "I'm here for three weeks."], ["quin vol va amb retard?", "Which flight is late?"]),
  S("hotel", ["el wifi no funciona", "The wifi doesn't work."], ["la clau és a l'habitació", "The key is in the room."], ["una habitació per dues nits", "A room for two nights."], ["a quina hora és l'esmorzar?", "What time is breakfast?"]),
  S("about-you", ["soc {català|catalana}", "I'm Catalan."], ["visc a Girona", "I live in Girona."], ["treballo a l'hotel", "I work at the hotel."], ["no estic {casat|casada}", "I'm not married."]),
  S("family", ["tinc un germà", "I have a brother."], ["tinc una germana", "I have a sister."], ["la meva filla té sis anys", "My daughter is six."], ["els meus avis viuen a Girona", "My grandparents live in Girona."]),
  S("free-time", ["m'agrada el cinema", "I like the cinema."], ["no m'agrada el futbol", "I don't like football."], ["anem al mercat?", "Shall we go to the market?"], ["t'agrada cuinar?", "Do you like cooking?"]),
  S("days", ["avui és dilluns", "Today is Monday."], ["demà és dissabte", "Tomorrow is Saturday."], ["ahir va ser diumenge", "Yesterday was Sunday."], ["ens veiem divendres", "See you on Friday."]),
  S("time", ["són les vuit", "It's eight o'clock."], ["són dos quarts de tres", "It's half past two."], ["quedem a les set?", "Shall we meet at seven?"], ["és un quart de deu", "It's quarter past nine."]),
  S("weather", ["avui fa calor", "It's hot today."], ["demà farà fred", "It will be cold tomorrow."], ["avui plou", "It's raining today."], ["fa vent, però fa sol", "It's windy, but it's sunny."]),
  S("feelings", ["estic molt {cansat|cansada}", "I'm very tired."], ["no estic {trist|trista}", "I'm not sad."], ["estàs {>content|contenta}?", "Are you happy?"], ["estàs {>preocupat|preocupada}?", "Are you worried?"]),
  S("health", ["em fa mal el peu", "My foot hurts."], ["necessito una farmàcia", "I need a pharmacy."], ["no tinc febre", "I don't have a fever."], ["la meva filla està malalta", "My daughter is ill."]),
  S("faith", ["si Déu vol, demà vaig a missa", "God willing, I'm going to Mass tomorrow."], ["la missa és a les dotze", "Mass is at twelve."], ["llegeixo la Bíblia cada nit", "I read the Bible every night."], ["l'església és a la plaça", "The church is in the square."]),
  S("problems", ["perdoni, m'he equivocat de carrer", "Excuse me, I'm on the wrong street."], ["he perdut la cartera", "I've lost my wallet."], ["hi ha un problema amb el tren", "There's a problem with the train."], ["la targeta no funciona", "The card doesn't work."]),
  S("past", ["dilluns vam anar al cinema", "On Monday we went to the cinema."], ["ahir vaig comprar un llibre", "Yesterday I bought a book."], ["avui no he dormit bé", "I didn't sleep well today."], ["has vist la pel·lícula?", "Have you seen the film?"]),
  S("plans", ["demà vaig a la platja", "I'm going to the beach tomorrow."], ["aquesta nit vaig al cinema", "I'm going to the cinema tonight."], ["què fas aquesta nit?", "What are you doing tonight?"], ["la setmana que ve vaig a Londres", "Next week I'm going to London."]),
  S("must", ["cal pagar en efectiu", "You have to pay in cash."], ["haig de comprar un bitllet", "I have to buy a ticket."], ["cal agafar el metro", "You have to take the metro."], ["no vull treballar demà", "I don't want to work tomorrow."]),
  S("already", ["mai no llegeixo a la nit", "I never read at night."], ["encara no he sopat", "I haven't had dinner yet."], ["sempre sopo a les nou", "I always have dinner at nine."], ["de vegades plou", "Sometimes it rains."]),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
