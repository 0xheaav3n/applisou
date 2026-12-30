/**
 * Scripted role-play scenarios (NOT AI).
 * Each turn: a line from the character, three suggested replies (one natural, one acceptable,
 * one containing a typical French-speaker mistake, explained), and the option to answer freely.
 */
import type { Cefr } from "./schema";

export interface ScenarioReply {
  en: string;
  /** "best" = natural, "ok" = understandable but improvable, "wrong" = contains a mistake */
  grade: "best" | "ok" | "wrong";
  note?: string;
}

export interface ScenarioTurn {
  npc: string;
  npcFr: string;
  replies: ScenarioReply[];
  /** words/phrases that show the learner answered the question when typing freely */
  expect?: string[];
}

export interface Scenario {
  id: string;
  title: string;
  titleFr: string;
  level: Cefr;
  icon: string;
  character: string;
  /** The stop of the journey where the scene takes place. */
  world: string;
  setting: string;
  goal: string;
  useful: string[];
  turns: ScenarioTurn[];
  closing: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: "stable",
    title: "First day at the stable",
    titleFr: "Premier jour à l'écurie",
    level: "A2",
    icon: "start",
    character: "Niamh, responsable de l'écurie",
    world: "gilford",
    setting: "La cour de l'écurie de Gilford, à sept heures du matin, le jour de ton arrivée.",
    goal: "Te présenter, comprendre les consignes et demander de l'aide poliment.",
    useful: ["I'm…, I'm from…", "Where do you keep…?", "Could you show me…?", "Sorry, could you say that again?", "No problem, I'll do it."],
    turns: [
      {
        npc: "Morning! You must be the new girl. I'm Niamh. Where are you from?",
        npcFr: "Bonjour ! Tu dois être la nouvelle. Moi, c'est Niamh. Tu viens d'où ?",
        expect: ["from", "france", "french", "i'm", "name", "nice"],
        replies: [
          { en: "Hi Niamh, nice to meet you! I'm from France.", grade: "best" },
          { en: "Hello. I'm French, I arrived yesterday.", grade: "best" },
          { en: "Hello, I am from the France.", grade: "wrong", note: "Pas d'article devant le nom d'un pays : « I'm from France » (et non « the France »)." },
        ],
      },
      {
        npc: "Grand. First job: the horses need their hay. Can you feed them before eight?",
        npcFr: "Super. Premier travail : les chevaux ont besoin de leur foin. Tu peux les nourrir avant huit heures ?",
        expect: ["yes", "sure", "hay", "where", "of course", "no problem"],
        replies: [
          { en: "Of course. Where do you keep the hay?", grade: "best" },
          { en: "Yes, no problem.", grade: "ok", note: "Correct, mais une petite question montre que tu es attentive : « Where do you keep the hay? »" },
          { en: "Yes. Where is it, the hay?", grade: "wrong", note: "Calque du français (« il est où, le foin ? »). En anglais, on dit simplement : « Where's the hay? » ou « Where do you keep the hay? »." },
        ],
      },
      {
        npc: "It's in the barn, behind the tack room. Watch out for the grey mare, she bites a bit.",
        npcFr: "C'est dans la grange, derrière la sellerie. Attention à la jument grise, elle mord un peu.",
        expect: ["careful", "thanks", "ok", "grey", "mare", "again", "sorry"],
        replies: [
          { en: "Thanks for the warning! I'll be careful.", grade: "best" },
          { en: "Sorry, could you say that again, please?", grade: "best" },
          { en: "OK, I will make attention.", grade: "wrong", note: "« Faire attention » = « be careful » ou « pay attention », jamais « make attention »." },
        ],
      },
      {
        npc: "Have you got your own gloves and boots, or do you need to borrow some?",
        npcFr: "Tu as tes propres gants et bottes, ou tu dois en emprunter ?",
        expect: ["got", "have", "borrow", "boots", "gloves", "mine", "need"],
        replies: [
          { en: "I've got boots, but could I borrow some gloves?", grade: "best" },
          { en: "I have boots but I need gloves.", grade: "ok", note: "Compréhensible. Pour demander poliment : « Could I borrow some gloves? »" },
          { en: "Can you lend me gloves? I have forgotten them yesterday.", grade: "wrong", note: "Avec un moment passé précis (yesterday), on utilise le past simple : « I forgot them yesterday »." },
        ],
      },
      {
        npc: "There you go. Oh, and your horse is settling in well! Come Back's a bit cheeky, but everyone loves him already.",
        npcFr: "Tiens. Oh, et ton cheval s'installe bien ! Come Back est un peu coquin, mais tout le monde l'adore déjà.",
        expect: ["lovely", "thank", "happy", "glad", "star", "love", "carrot", "home"],
        replies: [
          { en: "Thank you! I'm so glad he feels at home here.", grade: "best" },
          { en: "That's lovely! Can I give him a carrot later?", grade: "best" },
          { en: "He is very cute, he has a star on the front.", grade: "wrong", note: "« Le front » (partie du visage) se dit « forehead ». « Front » veut dire « l'avant »." },
        ],
      },
    ],
    closing: "Welcome to the team! — Bravo, ton premier jour à l'écurie commence en anglais.",
  },
  {
    id: "market",
    title: "At St George's Market",
    titleFr: "Au marché St George",
    level: "A2",
    icon: "coin",
    character: "Ciarán, marchand de fromages",
    world: "belfast",
    setting: "Un stand de fromages au marché St George, à Belfast, un samedi matin.",
    goal: "Demander à goûter, poser des questions sur un produit, acheter et payer.",
    useful: ["Can I try…?", "What's this one?", "How much is…?", "I'll take…", "Can I pay by card?"],
    turns: [
      {
        npc: "Morning! What can I get you?",
        npcFr: "Bonjour ! Qu'est-ce que je vous sers ?",
        expect: ["try", "taste", "cheese", "looking", "like", "just"],
        replies: [
          { en: "I'm just looking, thanks. What's this cheese?", grade: "best" },
          { en: "Could I try this one, please?", grade: "best" },
          { en: "I can taste?", grade: "wrong", note: "Une question en anglais commence par l'auxiliaire : « Can I taste it? » ou « Can I try it? »." },
        ],
      },
      {
        npc: "That's a local cheddar, made just outside Belfast. Here, try a bit.",
        npcFr: "C'est un cheddar local, fait juste à côté de Belfast. Tenez, goûtez un morceau.",
        expect: ["delicious", "good", "strong", "nice", "love", "thanks"],
        replies: [
          { en: "Mmm, it's delicious! It's quite strong.", grade: "best" },
          { en: "Thanks. It's good.", grade: "ok", note: "Correct, mais un peu court. Ajoute une précision : « It's quite strong » ou « It's really creamy »." },
          { en: "It's very delicious!", grade: "wrong", note: "« Delicious » est déjà un adjectif fort : on ne dit pas « very delicious ». Dis « really delicious » ou simplement « delicious »." },
        ],
      },
      {
        npc: "It's lovely with our soda bread. Do you want a loaf as well?",
        npcFr: "Il est délicieux avec notre soda bread. Vous voulez un pain aussi ?",
        expect: ["yes", "loaf", "bread", "please", "how much", "no"],
        replies: [
          { en: "Yes, please. How much is a loaf?", grade: "best" },
          { en: "No, thank you. Just the cheese, please.", grade: "best" },
          { en: "Yes, how much it costs?", grade: "wrong", note: "Ordre de la question : « How much does it cost? » ou plus simplement « How much is it? »." },
        ],
      },
      {
        npc: "The bread's three pounds, and the cheese is six. That's nine pounds altogether.",
        npcFr: "Le pain fait trois livres, et le fromage six. Ça fait neuf livres en tout.",
        expect: ["card", "cash", "pay", "here", "contactless"],
        replies: [
          { en: "Can I pay by card?", grade: "best" },
          { en: "Here you are, ten pounds.", grade: "best" },
          { en: "Can I pay with the card?", grade: "ok", note: "Compréhensible, mais l'expression consacrée est « pay by card »." },
        ],
      },
      {
        npc: "No problem. Is it your first time in Belfast?",
        npcFr: "Pas de souci. C'est votre première fois à Belfast ?",
        expect: ["yes", "first", "love", "work", "gilford", "live", "visit"],
        replies: [
          { en: "Yes, it is! I work in Gilford, so it's my day off.", grade: "best" },
          { en: "Yes. I love this market.", grade: "best" },
          { en: "Yes, I am here since Monday.", grade: "wrong", note: "« Je suis ici depuis lundi » = « I've been here since Monday » (present perfect + since)." },
        ],
      },
    ],
    closing: "Enjoy your day in Belfast! — Bravo, tu as fait tes courses en anglais.",
  },
  {
    id: "directions",
    title: "Asking the way",
    titleFr: "Demander son chemin",
    level: "B1",
    icon: "flag",
    character: "Gwen, randonneuse du coin",
    world: "wales",
    setting: "Un carrefour sur le sentier côtier du Pembrokeshire, entre Fishguard et St Davids, sous un ciel changeant.",
    goal: "Demander son chemin, comprendre des indications et parler de la météo.",
    useful: ["Excuse me, is this the way to…?", "How far is it?", "Is it steep?", "Should I…?", "Thanks, that's really helpful."],
    turns: [
      {
        npc: "You look a bit lost! Can I help?",
        npcFr: "Tu as l'air un peu perdue ! Je peux t'aider ?",
        expect: ["way", "st davids", "lost", "looking", "path", "where"],
        replies: [
          { en: "Yes, please! Is this the way to St Davids?", grade: "best" },
          { en: "I'm looking for the coast path to St Davids.", grade: "best" },
          { en: "Yes, I search the way for St Davids.", grade: "wrong", note: "« Chercher » = « look for » (et non « search » sans complément). « Le chemin de… » = « the way to… »." },
        ],
      },
      {
        npc: "It is, but it's a long way on foot. About fifteen miles.",
        npcFr: "Oui, mais c'est loin à pied. Une quinzaine de miles.",
        expect: ["far", "long", "hours", "bus", "steep", "how"],
        replies: [
          { en: "Oh! How long does it take to walk there?", grade: "best" },
          { en: "That's too far for me. Is there a bus?", grade: "best" },
          { en: "It's too much far for me!", grade: "wrong", note: "« Trop loin » = « too far » (jamais « too much far »)." },
        ],
      },
      {
        npc: "There's the coastal bus, the Strumble Shuttle. It stops just up the road.",
        npcFr: "Il y a le bus côtier, le Strumble Shuttle. Il s'arrête juste un peu plus haut.",
        expect: ["when", "time", "often", "next", "great", "thanks"],
        replies: [
          { en: "Great! Do you know when the next one is?", grade: "best" },
          { en: "Perfect. How often does it run?", grade: "best" },
          { en: "Super. When does it pass?", grade: "wrong", note: "Pour un bus, « passer » se dit « come » : « When does it come? » ou « When is the next one? »." },
        ],
      },
      {
        npc: "Every couple of hours, I think. But it might rain soon — have you got a waterproof?",
        npcFr: "Toutes les deux heures environ, je crois. Mais il risque de pleuvoir bientôt — tu as un imperméable ?",
        expect: ["waterproof", "jacket", "rain", "yes", "no", "umbrella"],
        replies: [
          { en: "Yes, I've got one in my rucksack, luckily.", grade: "best" },
          { en: "No, I haven't. I'll wait at the bus stop, then.", grade: "best" },
          { en: "No, but it's not grave.", grade: "wrong", note: "« Ce n'est pas grave » = « It doesn't matter » ou « It's not a big deal ». « Grave » signifie « tombe » en anglais !" },
        ],
      },
      {
        npc: "You'll be fine. And if you've got time, stop at the cathedral. It's stunning.",
        npcFr: "Ça ira. Et si tu as le temps, arrête-toi à la cathédrale. Elle est magnifique.",
        expect: ["thanks", "thank", "helpful", "will", "definitely", "kind"],
        replies: [
          { en: "I will! Thanks, that's really helpful.", grade: "best" },
          { en: "Thank you so much, you're very kind.", grade: "best" },
          { en: "Thanks, you are very gentle.", grade: "wrong", note: "« Gentil » = « kind » ou « nice ». « Gentle » veut dire « doux » (dans les gestes)." },
        ],
      },
    ],
    closing: "Diolch! (« merci » en gallois) — Bravo, tu as trouvé ta route en anglais.",
  },
  {
    id: "boat",
    title: "Booking a boat trip",
    titleFr: "Réserver une sortie en bateau",
    level: "B1",
    icon: "ferry",
    character: "Callum, skipper",
    world: "scotland",
    setting: "Le guichet de Callum, sur la jetée au bord du Loch Ness, un matin brumeux.",
    goal: "Réserver, poser des questions sur l'excursion et réagir à un imprévu.",
    useful: ["I'd like to book…", "What time does it leave?", "How long does it last?", "What if…?", "That works for me."],
    turns: [
      {
        npc: "Morning! Are you after a trip on the loch?",
        npcFr: "Bonjour ! Vous cherchez une sortie sur le loch ?",
        expect: ["book", "trip", "two", "tickets", "like", "yes"],
        replies: [
          { en: "Yes, I'd like to book two tickets for this morning.", grade: "best" },
          { en: "Yes, please. When does the next boat leave?", grade: "best" },
          { en: "Yes, I would like to reserve two places.", grade: "ok", note: "Compréhensible, mais pour un bateau on dit plutôt « book two tickets » ou « two seats »." },
        ],
      },
      {
        npc: "The next one leaves at eleven. It lasts about an hour and goes past Urquhart Castle.",
        npcFr: "Le prochain part à onze heures. Il dure environ une heure et passe devant le château d'Urquhart.",
        expect: ["perfect", "great", "works", "eleven", "castle", "how much"],
        replies: [
          { en: "That works for me. How much is it?", grade: "best" },
          { en: "Perfect. Will we be able to get off at the castle?", grade: "best" },
          { en: "Perfect. It's during one hour?", grade: "wrong", note: "« Ça dure une heure » = « It lasts an hour » ou « It takes an hour ». « During » ne s'emploie pas pour une durée chiffrée." },
        ],
      },
      {
        npc: "It's twenty pounds each. Have you been on the loch before?",
        npcFr: "C'est vingt livres par personne. Vous êtes déjà allé(e) sur le loch ?",
        expect: ["never", "first", "before", "no", "yes", "been"],
        replies: [
          { en: "No, never. It's my first time in Scotland.", grade: "best" },
          { en: "No, I've never been on a boat here.", grade: "best" },
          { en: "No, I never went before.", grade: "ok", note: "Compréhensible. Pour une expérience sans moment précis, on préfère le present perfect : « I've never been here before »." },
        ],
      },
      {
        npc: "Ah, but there's fog this morning. We might have to turn back early.",
        npcFr: "Ah, mais il y a du brouillard ce matin. Nous devrons peut-être faire demi-tour plus tôt.",
        expect: ["refund", "later", "if", "what", "fine", "afternoon"],
        replies: [
          { en: "What happens if we turn back early? Do we get a refund?", grade: "best" },
          { en: "That's fine. Would the afternoon trip be better?", grade: "best" },
          { en: "And if we turn back, you will reimburse?", grade: "wrong", note: "« Rembourser » = « refund » (« Will you refund us? » / « Do we get a refund? »). Et « reimburse » a besoin d'un complément." },
        ],
      },
      {
        npc: "If we have to turn back, you can come again tomorrow for free. Deal?",
        npcFr: "Si nous devons faire demi-tour, vous pourrez revenir gratuitement demain. Marché conclu ?",
        expect: ["deal", "great", "fair", "thanks", "perfect", "book"],
        replies: [
          { en: "Deal! That sounds fair. See you at eleven.", grade: "best" },
          { en: "Perfect, thank you. Let's hope we see Nessie!", grade: "best" },
          { en: "OK, it's correct for me.", grade: "wrong", note: "« Ça me va » = « That works for me » ou « That's fine ». « Correct » signifie « exact, juste »." },
        ],
      },
    ],
    closing: "See you on board! — Bravo, tu as réservé et négocié en anglais.",
  },
  {
    id: "restaurant",
    title: "At the restaurant",
    titleFr: "Au restaurant",
    level: "A2",
    icon: "coin",
    character: "Sam, serveur",
    world: "w1",
    setting: "Un petit restaurant de Galway, en Irlande, un soir de semaine.",
    goal: "Commander un repas, poser une question sur un plat, demander l'addition.",
    useful: ["I'd like…", "Could I have…?", "What do you recommend?", "Is it spicy?", "Could we have the bill, please?"],
    turns: [
      {
        npc: "Good evening! Do you have a reservation?",
        npcFr: "Bonsoir ! Avez-vous une réservation ?",
        expect: ["reservation", "table", "no", "yes", "booked", "name"],
        replies: [
          { en: "No, we don't. Do you have a table for two?", grade: "best" },
          { en: "Yes, it's under the name Martin.", grade: "best" },
          { en: "No. A table for two persons.", grade: "ok", note: "Compréhensible, mais on dit plutôt « a table for two » (sans « persons »), et une question polie est plus naturelle : « Do you have a table for two? »" },
        ],
      },
      {
        npc: "Here's the menu. Can I get you something to drink?",
        npcFr: "Voici la carte. Je vous sers quelque chose à boire ?",
        expect: ["water", "juice", "wine", "tea", "coffee", "like", "have"],
        replies: [
          { en: "Could I have a glass of sparkling water, please?", grade: "best" },
          { en: "I want a coke.", grade: "ok", note: "« I want » est correct mais un peu direct au restaurant. Préfère « I'd like » ou « Could I have…? »." },
          { en: "I would like a water gazeuse.", grade: "wrong", note: "« Gazeuse » se dit « sparkling » (eau plate : « still water »). Et « a water » → « a glass of water » ou « some water »." },
        ],
      },
      {
        npc: "Are you ready to order, or do you need a few more minutes?",
        npcFr: "Vous êtes prêt(e) à commander, ou il vous faut quelques minutes ?",
        expect: ["ready", "minutes", "recommend", "like", "have", "order", "take", "i'll"],
        replies: [
          { en: "I think I'm ready. What do you recommend?", grade: "best" },
          { en: "Yes. I'll have the fish soup, please.", grade: "best" },
          { en: "I am ready since five minutes.", grade: "wrong", note: "« depuis » + durée ne se traduit pas par « since ». Ici on dirait simplement « I'm ready » (ou « I've been ready for five minutes », mais ce serait étrange !)." },
        ],
      },
      {
        npc: "The lamb stew is very popular tonight. It's a little spicy, though.",
        npcFr: "Le ragoût d'agneau a beaucoup de succès ce soir. Il est un peu épicé, cela dit.",
        expect: ["spicy", "stew", "lamb", "take", "have", "instead", "fine"],
        replies: [
          { en: "That sounds lovely. I'll take the stew.", grade: "best" },
          { en: "I don't really like spicy food. Is there a vegetarian option?", grade: "best" },
          { en: "I am agree, I take it.", grade: "wrong", note: "« Je suis d'accord » = « I agree » (jamais « I am agree »). Et pour commander : « I'll take it / I'll have it »." },
        ],
      },
      {
        npc: "How was everything? Can I get you anything else?",
        npcFr: "Tout s'est bien passé ? Je vous apporte autre chose ?",
        expect: ["bill", "check", "delicious", "great", "thank", "nothing", "dessert"],
        replies: [
          { en: "It was delicious, thank you. Could we have the bill, please?", grade: "best" },
          { en: "It was very good. The addition, please.", grade: "wrong", note: "« L'addition » se dit « the bill » (anglais britannique) ou « the check » (américain). « Addition » = l'opération mathématique." },
          { en: "Nothing else, thanks. Can I pay by card?", grade: "best" },
        ],
      },
    ],
    closing: "Thank you, have a lovely evening! — Bravo, tu as géré tout le repas en anglais.",
  },
  {
    id: "travel",
    title: "At the train station",
    titleFr: "À la gare",
    level: "A2",
    icon: "map",
    character: "Priya, guichetière",
    world: "w2",
    setting: "La gare de St Ives, en Cornouailles, un samedi matin.",
    goal: "Acheter un billet, demander l'heure et le quai, gérer un retard.",
    useful: ["a single / a return ticket", "What time does the next train leave?", "Which platform…?", "Is it delayed?"],
    turns: [
      {
        npc: "Morning! Where are you travelling to today?",
        npcFr: "Bonjour ! Où allez-vous aujourd'hui ?",
        expect: ["to", "going", "travelling", "ticket"],
        replies: [
          { en: "I'm going to Truro. Could I have a return ticket, please?", grade: "best" },
          { en: "To Truro, please. Just one way.", grade: "ok", note: "Compris ! Le terme habituel est « a single » (aller simple, UK) ou « a one-way ticket » (US)." },
          { en: "I go to Truro today.", grade: "wrong", note: "Pour un projet proche, on utilise le présent continu : « I'm going to Truro today »." },
        ],
      },
      {
        npc: "A return is twenty-four pounds. Are you coming back today?",
        npcFr: "Un aller-retour, c'est vingt-quatre livres. Vous revenez aujourd'hui ?",
        expect: ["back", "tomorrow", "today", "sunday", "yes", "no", "coming"],
        replies: [
          { en: "No, I'm coming back tomorrow evening.", grade: "best" },
          { en: "Yes, I come back tonight.", grade: "ok", note: "On comprend, mais pour un plan, « I'm coming back tonight » est plus naturel." },
          { en: "No, I will come back in Sunday.", grade: "wrong", note: "Avec les jours, on utilise « on » : « on Sunday ». Et pour un plan déjà décidé : « I'm coming back on Sunday »." },
        ],
      },
      {
        npc: "Here's your ticket. Do you have any other questions?",
        npcFr: "Voici votre billet. Avez-vous d'autres questions ?",
        expect: ["platform", "time", "leave", "next", "train"],
        replies: [
          { en: "Yes — what time does the next train leave, and which platform is it?", grade: "best" },
          { en: "Which quay is the train?", grade: "wrong", note: "Un quai de gare = « a platform » (« quay » est un quai de port). « Which platform does it leave from? »" },
          { en: "When is the next train?", grade: "ok", note: "Correct et simple. Tu peux aussi demander : « What time does the next train leave? »" },
        ],
      },
      {
        npc: "The 10:15 leaves from platform 4. Oh — I'm afraid it's delayed by twenty minutes.",
        npcFr: "Le train de 10 h 15 part du quai 4. Oh — je crains qu'il ait vingt minutes de retard.",
        expect: ["delay", "coffee", "wait", "problem", "fine", "ok", "where"],
        replies: [
          { en: "No problem. Is there somewhere I can get a coffee while I wait?", grade: "best" },
          { en: "Oh no, I'm going to be late for my meeting!", grade: "best" },
          { en: "It's not grave.", grade: "wrong", note: "« Ce n'est pas grave » = « It doesn't matter » ou « No problem ». « Grave » en anglais signifie « tombe » ou « très sérieux »." },
        ],
      },
      {
        npc: "There's a café just next to platform 2. Have a good trip!",
        npcFr: "Il y a un café juste à côté du quai 2. Bon voyage !",
        expect: ["thank", "thanks", "help", "bye"],
        replies: [
          { en: "Thanks a lot for your help. Have a nice day!", grade: "best" },
          { en: "Thank you very much!", grade: "best" },
          { en: "Thank you for all, goodbye.", grade: "wrong", note: "« Merci pour tout » = « Thanks for everything » (pas « for all »)." },
        ],
      },
    ],
    closing: "Bon voyage ! — Tu sais maintenant acheter un billet et gérer un retard.",
  },
  {
    id: "hotel",
    title: "Checking into a hotel",
    titleFr: "Arrivée à l'hôtel",
    level: "A2",
    icon: "home",
    character: "Mr Hale, réceptionniste",
    world: "w4",
    setting: "La réception d'un hôtel de La Nouvelle-Orléans, en fin d'après-midi.",
    goal: "S'enregistrer, demander des informations, signaler un problème.",
    useful: ["I have a booking under…", "What time is breakfast?", "Is Wi-Fi included?", "There's a problem with…"],
    turns: [
      {
        npc: "Good afternoon, welcome to the Harbour Hotel. How can I help you?",
        npcFr: "Bonjour, bienvenue au Harbour Hotel. Que puis-je pour vous ?",
        expect: ["booking", "reservation", "name", "check", "room"],
        replies: [
          { en: "Hi, I have a booking under the name Dubois.", grade: "best" },
          { en: "I'd like to check in, please. My name is Claire Dubois.", grade: "best" },
          { en: "I have reserved a room for three nights since Monday.", grade: "wrong", note: "« À partir de lundi » = « from Monday » (« since » s'emploie pour un point de départ dans le passé)." },
        ],
      },
      {
        npc: "Yes, a double room for three nights. Could I see your passport, please?",
        npcFr: "Oui, une chambre double pour trois nuits. Puis-je voir votre passeport ?",
        expect: ["here", "passport", "course", "sure"],
        replies: [
          { en: "Of course, here you are.", grade: "best" },
          { en: "Sure. Here it is.", grade: "best" },
          { en: "Yes, voilà.", grade: "ok", note: "Les anglophones comprennent « voilà », mais l'expression naturelle est « Here you are » ou « Here you go »." },
        ],
      },
      {
        npc: "Thank you. You're in room 214 on the second floor. Anything else I can help with?",
        npcFr: "Merci. Vous êtes dans la chambre 214, au deuxième étage. Autre chose ?",
        expect: ["breakfast", "wifi", "wi-fi", "time", "password", "lift"],
        replies: [
          { en: "Yes, what time is breakfast served?", grade: "best" },
          { en: "Is the Wi-Fi included? What's the password?", grade: "best" },
          { en: "At what hour is the breakfast?", grade: "wrong", note: "On demande l'heure avec « What time…? » et sans « the » devant breakfast : « What time is breakfast? »" },
        ],
      },
      {
        npc: "Breakfast is from seven to ten in the dining room. Enjoy your stay!",
        npcFr: "Le petit-déjeuner est servi de 7 h à 10 h dans la salle à manger. Bon séjour !",
        expect: ["thank", "thanks", "great"],
        replies: [
          { en: "Great, thank you very much.", grade: "best" },
          { en: "Perfect, thanks!", grade: "best" },
          { en: "Thank you, you are very kind with me.", grade: "wrong", note: "« Gentil avec moi » = « kind to me ». Mais ici, « Thanks, that's very kind » suffit." },
        ],
      },
      {
        npc: "(Later, on the phone) Reception, how can I help?",
        npcFr: "(Plus tard, au téléphone) Réception, que puis-je faire pour vous ?",
        expect: ["problem", "work", "working", "broken", "hot", "air", "shower", "heating"],
        replies: [
          { en: "Hi, this is room 214. I'm afraid the shower isn't working.", grade: "best" },
          { en: "Hello, there's a problem with the heating in my room.", grade: "best" },
          { en: "The air conditioning doesn't function.", grade: "ok", note: "Compréhensible mais peu naturel : on dit « isn't working » ou « doesn't work »." },
        ],
      },
    ],
    closing: "I'll send someone up right away. — Excellent : arrivée, questions et réclamation polie !",
  },
  {
    id: "meeting",
    title: "Meeting new people",
    titleFr: "Faire connaissance",
    level: "A2",
    icon: "user",
    character: "Leo, invité à une fête",
    world: "w3",
    setting: "Une fête chez une amie commune, à Londres.",
    goal: "Te présenter, parler de toi, poser des questions, entretenir la conversation.",
    useful: ["Nice to meet you.", "What do you do?", "How do you know…?", "I've been living here for…"],
    turns: [
      {
        npc: "Hi! I don't think we've met. I'm Leo.",
        npcFr: "Salut ! Je crois qu'on ne s'est pas encore rencontrés. Moi, c'est Leo.",
        expect: ["nice", "meet", "i'm", "name"],
        replies: [
          { en: "Hi Leo, nice to meet you! I'm Claire.", grade: "best" },
          { en: "Hello, my name is Claire. Enchanted.", grade: "wrong", note: "« Enchantée » ne se traduit pas par « Enchanted » (qui signifie « ensorcelé ») : dis « Nice to meet you »." },
          { en: "Hello. I am Claire.", grade: "ok", note: "Correct ! Ajoute « Nice to meet you » pour être plus chaleureuse." },
        ],
      },
      {
        npc: "So how do you know Emma?",
        npcFr: "Alors, comment connais-tu Emma ?",
        expect: ["work", "school", "met", "friend", "know", "years", "university"],
        replies: [
          { en: "We work together — we met two years ago.", grade: "best" },
          { en: "We've been friends since university.", grade: "best" },
          { en: "I know her since ten years.", grade: "wrong", note: "Durée jusqu'à aujourd'hui → present perfect + for : « I've known her for ten years »." },
        ],
      },
      {
        npc: "Nice! And what do you do?",
        npcFr: "Sympa ! Et tu fais quoi dans la vie ?",
        expect: ["work", "i'm", "job", "nurse", "teacher", "engineer", "student", "as"],
        replies: [
          { en: "I'm a nurse. I work at the hospital in town.", grade: "best" },
          { en: "I work in marketing, for a small company.", grade: "best" },
          { en: "I am nurse.", grade: "wrong", note: "Avec un métier, l'article « a/an » est obligatoire : « I'm a nurse »." },
        ],
      },
      {
        npc: "That sounds interesting. What do you like doing in your free time?",
        npcFr: "Ça a l'air intéressant. Qu'aimes-tu faire pendant ton temps libre ?",
        expect: ["like", "love", "enjoy", "reading", "hiking", "music", "cooking"],
        replies: [
          { en: "I love hiking and I've recently started learning English seriously!", grade: "best" },
          { en: "I like to read and to cook.", grade: "ok", note: "Correct ! « I like reading and cooking » est encore plus naturel pour des loisirs." },
          { en: "I make a lot of sport.", grade: "wrong", note: "« Faire du sport » = « do sport » ou « play sports », jamais « make »." },
        ],
      },
      {
        npc: "Oh, cool! And what about you — do you have any questions for me?",
        npcFr: "Oh, cool ! Et toi, tu as des questions pour moi ?",
        expect: ["you", "what", "where", "how", "?"],
        replies: [
          { en: "Sure — where are you from originally?", grade: "best" },
          { en: "What about you? What do you do?", grade: "best" },
          { en: "Where do you come from and what is your work?", grade: "ok", note: "Compréhensible ; « What do you do? » est la façon naturelle de demander le métier." },
        ],
      },
    ],
    closing: "It was really nice talking to you! — Bravo, tu as tenu une vraie conversation de présentation.",
  },
  {
    id: "hobbies",
    title: "Talking about hobbies",
    titleFr: "Parler de ses loisirs",
    level: "B1",
    icon: "leaf",
    character: "Nora, collègue curieuse",
    world: "w2",
    setting: "La pause café à l'office de tourisme de St Ives, où tu donnes un coup de main pour l'été.",
    goal: "Raconter ton week-end, décrire un loisir, exprimer tes goûts avec nuance.",
    useful: ["I'm really into…", "I've been doing it for…", "It helps me…", "I used to…, but now…"],
    turns: [
      {
        npc: "Morning! Did you do anything fun this weekend?",
        npcFr: "Salut ! Tu as fait quelque chose de sympa ce week-end ?",
        expect: ["went", "did", "was", "visited", "stayed", "saw"],
        replies: [
          { en: "Yes, I went climbing with some friends on Saturday. It was amazing!", grade: "best" },
          { en: "Not much — I stayed at home and read a great book.", grade: "best" },
          { en: "Yes, I have been to the mountains on Saturday.", grade: "wrong", note: "Avec un moment passé précis (on Saturday), on utilise le prétérit : « I went to the mountains on Saturday »." },
        ],
      },
      {
        npc: "Climbing? I had no idea! How long have you been doing that?",
        npcFr: "De l'escalade ? Je ne savais pas ! Depuis combien de temps tu en fais ?",
        expect: ["for", "since", "years", "months", "started"],
        replies: [
          { en: "I've been climbing for about two years now.", grade: "best" },
          { en: "I started last year, so not very long.", grade: "best" },
          { en: "I do it since two years.", grade: "wrong", note: "Action qui dure jusqu'à maintenant → « I've been doing it for two years »." },
        ],
      },
      {
        npc: "What do you like about it?",
        npcFr: "Qu'est-ce qui te plaît là-dedans ?",
        expect: ["helps", "because", "like", "love", "feel", "makes"],
        replies: [
          { en: "It helps me forget about work, and I love the feeling of reaching the top.", grade: "best" },
          { en: "It makes me feel stronger and more confident.", grade: "best" },
          { en: "It permits me to relax.", grade: "wrong", note: "« Ça me permet de » = « It helps me… / It allows me to… ». « Permit » est très formel (autorisation officielle)." },
        ],
      },
      {
        npc: "I used to play the piano, but I stopped. Do you think it's hard to pick up a new hobby as an adult?",
        npcFr: "Je jouais du piano avant, mais j'ai arrêté. Tu penses que c'est difficile de commencer un nouveau loisir à l'âge adulte ?",
        expect: ["think", "not", "hard", "easy", "depends", "because", "should"],
        replies: [
          { en: "Not really — it's just a question of finding time. You should start playing again!", grade: "best" },
          { en: "It depends on the hobby, but I think it's never too late.", grade: "best" },
          { en: "It depends of the person.", grade: "wrong", note: "« Dépendre de » = « depend on », jamais « depend of »." },
        ],
      },
      {
        npc: "Maybe you're right. Would you take me climbing one day?",
        npcFr: "Tu as peut-être raison. Tu m'emmènerais faire de l'escalade un jour ?",
        expect: ["sure", "course", "would", "love", "let's", "saturday"],
        replies: [
          { en: "I'd love to! Are you free next Saturday?", grade: "best" },
          { en: "Of course! You'll love it.", grade: "best" },
          { en: "With pleasure, we can go there the next Saturday.", grade: "wrong", note: "« Samedi prochain » = « next Saturday » (sans « the »)." },
        ],
      },
    ],
    closing: "It's a date — I'll bring snacks! — Très bien : récit au passé, durée, opinion et invitation.",
  },
  {
    id: "interview",
    title: "A job interview",
    titleFr: "Un entretien d'embauche",
    level: "B2",
    icon: "target",
    character: "Ms Grant, recruteuse",
    world: "w4",
    setting: "Un entretien pour un poste de coordinatrice de projet, dans un bureau du centre de La Nouvelle-Orléans.",
    goal: "Te présenter professionnellement, parler de tes forces et faiblesses, poser des questions.",
    useful: ["I've been working as… for…", "One of my strengths is…", "I'm currently working on…", "Could you tell me more about…?"],
    turns: [
      {
        npc: "Thanks for coming in. Could you start by telling me a little about yourself?",
        npcFr: "Merci d'être venue. Pourriez-vous commencer par vous présenter un peu ?",
        expect: ["worked", "working", "experience", "years", "currently", "background"],
        replies: [
          { en: "Of course. I've been working as a project assistant for four years, mainly in the healthcare sector.", grade: "best" },
          { en: "Sure. I have a background in logistics and I'm currently coordinating a team of five.", grade: "best" },
          { en: "I work as assistant since four years in a society of healthcare.", grade: "wrong", note: "Trois pièges : « for four years » + present perfect (« I've been working »), « as an assistant », et « société » = « company » (« society » = la société au sens large)." },
        ],
      },
      {
        npc: "What would you say is your greatest strength?",
        npcFr: "Quelle est, selon vous, votre plus grande qualité ?",
        expect: ["strength", "good at", "able", "organised", "organized", "example", "communication"],
        replies: [
          { en: "I'd say I'm very organised. For example, I recently reduced our delivery delays by twenty per cent.", grade: "best" },
          { en: "I'm a good communicator, especially when there are tensions in a team.", grade: "best" },
          { en: "I am very serious in my work.", grade: "ok", note: "« Serious » peut sembler froid. Préfère « reliable », « conscientious » ou « hard-working », et donne un exemple concret." },
        ],
      },
      {
        npc: "And what about a weakness?",
        npcFr: "Et un point faible ?",
        expect: ["sometimes", "tend", "working on", "improve", "learned", "weakness"],
        replies: [
          { en: "I tend to take on too much, but I've been learning to delegate more effectively.", grade: "best" },
          { en: "My English isn't perfect yet, which is why I'm taking lessons every day.", grade: "best" },
          { en: "I have no weaknesses.", grade: "ok", note: "Grammaticalement correct, mais c'est une réponse risquée en entretien ! Montre un point faible et comment tu le travailles." },
        ],
      },
      {
        npc: "Why are you interested in this position?",
        npcFr: "Pourquoi ce poste vous intéresse-t-il ?",
        expect: ["because", "interested", "opportunity", "would like", "challenge", "values"],
        replies: [
          { en: "It would allow me to lead larger projects, and I really admire your company's approach to patient care.", grade: "best" },
          { en: "I'm looking for a new challenge, and this role matches my experience well.", grade: "best" },
          { en: "Because I search a job with more responsibilities.", grade: "wrong", note: "« Chercher » = « look for » : « I'm looking for a job with more responsibility »." },
        ],
      },
      {
        npc: "Great. Do you have any questions for us?",
        npcFr: "Très bien. Avez-vous des questions pour nous ?",
        expect: ["could", "what", "how", "team", "tell", "?"],
        replies: [
          { en: "Yes — could you tell me more about the team I'd be working with?", grade: "best" },
          { en: "What would a typical week look like in this role?", grade: "best" },
          { en: "How much is the salary?", grade: "ok", note: "Question légitime, mais un peu abrupte en premier. Formule-la plus tard : « Could you tell me about the salary range? »" },
        ],
      },
    ],
    closing: "Thank you, we'll be in touch soon. — Entretien mené avec assurance : bravo !",
  },
  {
    id: "shopping",
    title: "Shopping for clothes",
    titleFr: "Acheter des vêtements",
    level: "A2",
    icon: "gift",
    character: "Jo, vendeur",
    world: "w3",
    setting: "Une boutique de vêtements à Covent Garden, à Londres.",
    goal: "Demander une taille, essayer, comparer, échanger un article.",
    useful: ["Do you have this in a medium?", "Can I try it on?", "It's a bit too…", "I'd like to exchange…"],
    turns: [
      {
        npc: "Hi there! Are you looking for anything in particular?",
        npcFr: "Bonjour ! Vous cherchez quelque chose en particulier ?",
        expect: ["looking", "jumper", "jacket", "just", "browsing", "for"],
        replies: [
          { en: "Yes, I'm looking for a warm jumper.", grade: "best" },
          { en: "No, I'm just looking, thanks.", grade: "best" },
          { en: "I search a pull.", grade: "wrong", note: "« Chercher » = « look for », et un « pull » se dit « a jumper » (UK) ou « a sweater » (US). « Pull » est un verbe (tirer) !" },
        ],
      },
      {
        npc: "These ones are new this week. What size are you?",
        npcFr: "Ceux-ci sont nouveaux cette semaine. Quelle taille faites-vous ?",
        expect: ["medium", "small", "large", "size", "usually"],
        replies: [
          { en: "I'm usually a medium. Can I try this one on?", grade: "best" },
          { en: "Small, I think. Do you have it in green?", grade: "best" },
          { en: "I make a size M.", grade: "wrong", note: "« Je fais du M » = « I'm a medium » ou « I take a medium »." },
        ],
      },
      {
        npc: "Sure, the changing rooms are at the back. … How does it fit?",
        npcFr: "Bien sûr, les cabines sont au fond. … Comment ça tombe ?",
        expect: ["too", "fits", "big", "small", "tight", "perfect", "bigger", "smaller"],
        replies: [
          { en: "It's a bit too tight. Do you have it in a larger size?", grade: "best" },
          { en: "It fits perfectly, I'll take it.", grade: "best" },
          { en: "It's more small than I thought.", grade: "wrong", note: "Comparatif d'un adjectif court : « smaller than », jamais « more small »." },
        ],
      },
      {
        npc: "That comes to thirty-five pounds. How would you like to pay?",
        npcFr: "Ça fait trente-cinq livres. Comment souhaitez-vous payer ?",
        expect: ["card", "cash", "contactless", "pay"],
        replies: [
          { en: "By card, please. Can I keep the receipt?", grade: "best" },
          { en: "Contactless, if that's OK.", grade: "best" },
          { en: "With the card.", grade: "ok", note: "Compris ! La formule habituelle est « By card, please »." },
        ],
      },
      {
        npc: "(A week later) Hello again! How can I help?",
        npcFr: "(Une semaine plus tard) Re-bonjour ! Que puis-je faire pour vous ?",
        expect: ["exchange", "return", "refund", "receipt", "colour", "size"],
        replies: [
          { en: "I bought this jumper last week, but I'd like to exchange it for a different colour.", grade: "best" },
          { en: "Could I return this, please? Here's the receipt.", grade: "best" },
          { en: "I want to be reimbursed.", grade: "ok", note: "Correct mais formel ; on dit plutôt « I'd like a refund »." },
        ],
      },
    ],
    closing: "No problem at all! — Tu maîtrises tailles, essayage, paiement et échange.",
  },
  {
    id: "everyday",
    title: "Chatting with a neighbour",
    titleFr: "Discuter avec une voisine",
    level: "B1",
    icon: "chat",
    character: "Mrs Patel, voisine",
    world: "w3",
    setting: "Dans l'escalier de ton immeuble à Londres, un dimanche.",
    goal: "Faire la conversation, donner des nouvelles, rendre service.",
    useful: ["How have you been?", "I've been really busy with…", "Would you mind…?", "Let me know if…"],
    turns: [
      {
        npc: "Oh hello! I haven't seen you for ages. How have you been?",
        npcFr: "Oh bonjour ! Ça fait une éternité. Comment ça va depuis le temps ?",
        expect: ["been", "busy", "fine", "good", "well", "work"],
        replies: [
          { en: "I've been really busy with work, but I'm fine, thanks. And you?", grade: "best" },
          { en: "Pretty good! I've just come back from holiday.", grade: "best" },
          { en: "I am very busy since one month.", grade: "wrong", note: "Durée jusqu'à maintenant : « I've been very busy for a month »." },
        ],
      },
      {
        npc: "Not bad. Actually, my grandson is visiting next week — he's learning French!",
        npcFr: "Pas mal. D'ailleurs, mon petit-fils vient la semaine prochaine — il apprend le français !",
        expect: ["help", "happy", "great", "can", "could", "practise", "practice"],
        replies: [
          { en: "Really? I'd be happy to help him practise if he wants.", grade: "best" },
          { en: "That's great! How long has he been learning?", grade: "best" },
          { en: "Actually? It's nice!", grade: "wrong", note: "« Actually » = « en fait », pas « actuellement » ni « vraiment ? ». Pour réagir : « Really? That's nice! »" },
        ],
      },
      {
        npc: "Oh, that's so kind. By the way, would you mind watering my plants while I'm away in May?",
        npcFr: "Oh, c'est gentil. Au fait, ça t'ennuierait d'arroser mes plantes pendant mon absence en mai ?",
        expect: ["mind", "problem", "course", "sure", "happy", "when"],
        replies: [
          { en: "Not at all! Just let me know when you're leaving.", grade: "best" },
          { en: "Of course, no problem. How often do they need water?", grade: "best" },
          { en: "Yes, I mind, with pleasure!", grade: "wrong", note: "Piège : « Would you mind…? » demande si ça te dérange. Pour accepter, on répond « Not at all! » (« Yes » voudrait dire que ça te dérange)." },
        ],
      },
      {
        npc: "Twice a week should be enough. I'll leave you a key on Friday.",
        npcFr: "Deux fois par semaine devraient suffire. Je te laisserai une clé vendredi.",
        expect: ["fine", "perfect", "ok", "home", "friday", "evening"],
        replies: [
          { en: "Perfect. I'll be home after six on Friday.", grade: "best" },
          { en: "Sounds good. I'll take good care of them.", grade: "best" },
          { en: "OK, I will be at home in Friday evening.", grade: "wrong", note: "Avec un jour : « on Friday evening »." },
        ],
      },
      {
        npc: "You're a star. Have a lovely Sunday!",
        npcFr: "Tu es un amour. Bon dimanche !",
        expect: ["you", "too", "thanks", "bye", "see"],
        replies: [
          { en: "You too! See you soon.", grade: "best" },
          { en: "Thanks, enjoy your day!", grade: "best" },
          { en: "Good Sunday!", grade: "wrong", note: "Calque du français. On dit « Have a nice Sunday! » ou simplement « You too! »." },
        ],
      },
    ],
    closing: "See you! — Conversation fluide et polie, avec le piège « Would you mind » évité.",
  },
  {
    id: "films",
    title: "Films and culture",
    titleFr: "Films et culture",
    level: "B2",
    icon: "star",
    character: "Ash, ami cinéphile",
    world: "w5",
    setting: "À la sortie du Castro Theatre, un vieux cinéma de San Francisco, après un film d'auteur.",
    goal: "Donner ton avis nuancé, comparer, recommander.",
    useful: ["What struck me was…", "I found it…", "It reminded me of…", "If you liked…, you'll love…"],
    turns: [
      {
        npc: "So? What did you think of it?",
        npcFr: "Alors ? Tu en as pensé quoi ?",
        expect: ["found", "thought", "loved", "liked", "struck", "beautiful", "slow"],
        replies: [
          { en: "I found it beautiful, although the second half was a bit slow.", grade: "best" },
          { en: "What struck me most was the photography — every shot looked like a painting.", grade: "best" },
          { en: "It was very interessant.", grade: "wrong", note: "Orthographe : « interesting ». Et pour nuancer : « I found it really interesting »." },
        ],
      },
      {
        npc: "Really? I thought the ending was a bit confusing.",
        npcFr: "Vraiment ? J'ai trouvé la fin un peu confuse.",
        expect: ["think", "agree", "meant", "maybe", "point", "see", "ambiguous"],
        replies: [
          { en: "I see what you mean, but I think it was meant to be ambiguous.", grade: "best" },
          { en: "I agree to a point — I had to think about it for a while.", grade: "best" },
          { en: "I am not agree with you.", grade: "wrong", note: "« I don't agree » / « I disagree ». Jamais « I am (not) agree »." },
        ],
      },
      {
        npc: "Did it remind you of any other films?",
        npcFr: "Ça t'a rappelé d'autres films ?",
        expect: ["reminded", "like", "similar", "kind of", "style"],
        replies: [
          { en: "It reminded me of the old Italian films my father used to watch.", grade: "best" },
          { en: "A little — the atmosphere was similar to a novel I read last year.", grade: "best" },
          { en: "It remembered me a French film.", grade: "wrong", note: "« Rappeler quelque chose à quelqu'un » = « remind someone of something » : « It reminded me of a French film »." },
        ],
      },
      {
        npc: "Do you watch films in English, or with French subtitles?",
        npcFr: "Tu regardes les films en anglais, ou avec des sous-titres français ?",
        expect: ["subtitles", "english", "used to", "now", "help", "understand"],
        replies: [
          { en: "I used to watch them dubbed, but now I use English subtitles — it really helps.", grade: "best" },
          { en: "In English with English subtitles, when I'm not too tired!", grade: "best" },
          { en: "I watch them in version original.", grade: "wrong", note: "« En VO » = « in the original version » ou « in English with subtitles »." },
        ],
      },
      {
        npc: "Any recommendations for me?",
        npcFr: "Tu as des recommandations pour moi ?",
        expect: ["should", "recommend", "if you", "you'll", "must", "watch"],
        replies: [
          { en: "If you liked this one, you should definitely watch a film called 'The Quiet Shore'.", grade: "best" },
          { en: "I'd recommend anything by that director — her earlier work is even better.", grade: "best" },
          { en: "You must to see it.", grade: "wrong", note: "Après un modal (must, should, can…), pas de « to » : « You must see it »." },
        ],
      },
    ],
    closing: "Great, I'll add it to my list! — Avis nuancé, comparaison et recommandation : bravo !",
  },
  {
    id: "debate",
    title: "A friendly debate",
    titleFr: "Un débat amical",
    level: "C1",
    icon: "bolt",
    character: "Dr Okafor, animatrice de débat",
    world: "w5",
    setting: "Un club de discussion à Berkeley, de l'autre côté de la baie de San Francisco. Sujet : « Faut-il interdire les voitures dans les centres-villes ? »",
    goal: "Défendre une position, concéder un point, nuancer, conclure.",
    useful: ["I'd argue that…", "Admittedly, …", "That said, …", "It's not so much… as…", "On balance, …"],
    turns: [
      {
        npc: "Let's begin. Should cars be banned from city centres? What's your position?",
        npcFr: "Commençons. Faut-il bannir les voitures des centres-villes ? Quelle est ta position ?",
        expect: ["argue", "think", "believe", "should", "because", "position"],
        replies: [
          { en: "I'd argue that they should be, at least partially, because the benefits for public health are undeniable.", grade: "best" },
          { en: "I'm broadly in favour, provided that public transport is improved first.", grade: "best" },
          { en: "In my opinion, I think that yes.", grade: "wrong", note: "Redondant et calqué sur le français. Choisis : « In my view, yes » ou « I think they should »." },
        ],
      },
      {
        npc: "But what about people with reduced mobility, or shop owners who depend on customers arriving by car?",
        npcFr: "Mais qu'en est-il des personnes à mobilité réduite, ou des commerçants qui dépendent des clients venant en voiture ?",
        expect: ["admittedly", "true", "point", "however", "that said", "exceptions", "although"],
        replies: [
          { en: "Admittedly, that's a fair point. That said, exemptions could easily be made for people with disabilities.", grade: "best" },
          { en: "That's true, although studies suggest that pedestrian streets often increase footfall for shops.", grade: "best" },
          { en: "Yes but it's not my problem.", grade: "ok", note: "Grammaticalement correct, mais en débat, concède d'abord (« Admittedly… ») puis nuance (« That said… »)." },
        ],
      },
      {
        npc: "Interesting. Is the real issue cars themselves, or the way our cities are designed?",
        npcFr: "Intéressant. Le vrai problème, c'est la voiture elle-même ou la façon dont nos villes sont conçues ?",
        expect: ["not so much", "rather", "design", "both", "it's", "whether"],
        replies: [
          { en: "It's not so much the cars themselves as the fact that our cities were built around them.", grade: "best" },
          { en: "Arguably both — but redesigning cities would take decades, whereas restrictions can be introduced now.", grade: "best" },
          { en: "The problem is not the cars, it's more the design of the cities.", grade: "ok", note: "Clair ! Pour un registre plus soutenu : « It's not so much the cars as the way cities are designed »." },
        ],
      },
      {
        npc: "Suppose the ban had been introduced ten years ago. Where would we be now?",
        npcFr: "Imaginons que l'interdiction ait été introduite il y a dix ans. Où en serions-nous ?",
        expect: ["had", "would", "been", "be", "now", "if"],
        replies: [
          { en: "If it had been introduced ten years ago, our air would probably be much cleaner today.", grade: "best" },
          { en: "Had we done it then, we'd now have far better cycling infrastructure.", grade: "best" },
          { en: "If they would have banned cars, the air would be cleaner.", grade: "wrong", note: "Jamais « would have » dans la proposition en if. Conditionnel mixte : « If they had banned cars, the air would be cleaner now »." },
        ],
      },
      {
        npc: "Time to wrap up. Could you summarise your position in one or two sentences?",
        npcFr: "Il faut conclure. Peux-tu résumer ta position en une ou deux phrases ?",
        expect: ["balance", "overall", "conclusion", "ultimately", "so", "therefore"],
        replies: [
          { en: "On balance, I believe a gradual ban, combined with better public transport, would benefit almost everyone.", grade: "best" },
          { en: "Ultimately, it's about giving the streets back to people — but it has to be done fairly.", grade: "best" },
          { en: "To conclude, I think it's a good idea but also a bad idea.", grade: "ok", note: "Une conclusion doit trancher ou nuancer clairement. Essaie « On balance, … »." },
        ],
      },
    ],
    closing: "Thank you — a very well-argued case. — Concession, nuance, conditionnel mixte : un vrai plaidoyer !",
  },
];

export const SCENARIO_BY_ID: Record<string, Scenario> = Object.fromEntries(SCENARIOS.map((s) => [s.id, s]));
