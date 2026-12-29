/**
 * Bonus chapter "L'anglais de tous les jours": six lessons on what a French speaker working in an
 * Irish yard needs every day and that the journey does not teach on its own (asking someone to repeat,
 * make or do, small talk, irregular verbs, agreeing and saying no politely, false friends).
 * Open at any time; it does not change the journey's order or its counts.
 * The people are the game's own characters (Niamh, the guide at Gilford): nothing describes a real yard.
 */
import { dict, fill, fix, lesson, mc, order, q, say, tr, write } from "./builders";
import { BRIDGE_CHAPTER } from "./bridge";
import type { Chapter, World } from "./schema";

const chapter: Chapter = {
  id: "evc1",
  place: "L'anglais de tous les jours",
  title: "Everyday English",
  titleFr: "L'anglais de tous les jours",
  story: "Des leçons à faire quand tu veux, dans l'ordre que tu veux : ce qui sert tous les jours, à l'écurie comme ailleurs.",
  lessons: [
    lesson({
      id: "ev-l1",
      title: "Sorry, Could You Say That Again?",
      titleFr: "Faire répéter, faire préciser",
      tag: "clarifying",
      objectives: [
        "Demander poliment de répéter ou de parler moins vite",
        "Demander ce qu'un mot veut dire, ou comment il s'écrit",
        "Vérifier que tu as bien compris une consigne",
      ],
      grammar: {
        title: "Asking someone to repeat",
        explanation:
          "Ne pas tout comprendre est normal, surtout avec l'accent d'Irlande du Nord, qui va vite et avale des sons. L'important est d'oser le dire. Les questions polites commencent par Could you…? ou Can you…? (Could est plus poli) suivies de la base verbale : Could you repeat that? Could you slow down? Pour un mot inconnu : What does … mean? (et pas « What means… »). Pour l'orthographe : How do you spell it? Pour vérifier une consigne, on reformule : So you mean…? / Do you mean…? Et si tu n'as pas saisi : Sorry, I didn't catch that (catch = attraper, ici : saisir).",
        rules: [
          { rule: "Could you + base verbale ? (poli)", example: "Could you say that again, please?", fr: "Tu pourrais répéter, s'il te plaît ?" },
          { rule: "What does + mot + mean?", example: "What does 'skip out' mean?", fr: "Que veut dire « skip out » ?" },
          { rule: "How do you spell…?", example: "How do you spell 'Niamh'?", fr: "Comment s'écrit « Niamh » ?" },
          { rule: "Vérifier : So you mean… / Do you mean…?", example: "Do you mean the grey pony or the bay?", fr: "Tu veux dire le poney gris ou le bai ?" },
          { rule: "Ne pas avoir saisi : I didn't catch that", example: "Sorry, I didn't catch your name.", fr: "Désolée, je n'ai pas saisi ton prénom." },
        ],
        pitfall: "« What means craic? » ❌ → « What does craic mean? » ✅. Et « Can you repeat? » tout court sonne sec : ajoute that et please → « Could you repeat that, please? » ✅.",
      },
      vocab: ["pardon", "repeat", "slow down", "spell", "mean", "catch", "accent", "understand", "check", "explain", "clarify"],
      text: {
        kind: "listening",
        title: "First morning at the yard",
        lines: [
          "Niamh: Morning! Can you skip out the end stables and top up the waters before the farrier comes?",
          "Lisa: Sorry, I didn't catch that. Could you slow down a wee bit?",
          "Niamh: Of course! Skip out the end stables, then fill up the water buckets.",
          "Lisa: What does 'skip out' mean?",
          "Niamh: It means you only take out the droppings. You don't change all the bedding.",
          "Lisa: OK. So you mean I don't need the wheelbarrow for the straw?",
          "Niamh: Exactly. And never be afraid to ask — my accent is fast, I know!",
        ],
        translation: [
          "Niamh : Bonjour ! Tu peux enlever les crottins des box du fond et remettre de l'eau avant que le maréchal-ferrant arrive ?",
          "Lisa : Pardon, je n'ai pas saisi. Tu pourrais ralentir un tout petit peu ?",
          "Niamh : Bien sûr ! Enlève les crottins des box du fond, puis remplis les seaux d'eau.",
          "Lisa : Que veut dire « skip out » ?",
          "Niamh : Ça veut dire que tu enlèves seulement les crottins. Tu ne changes pas toute la litière.",
          "Lisa : D'accord. Donc tu veux dire que je n'ai pas besoin de la brouette pour la paille ?",
          "Niamh : Exactement. Et n'aie jamais peur de demander — je parle vite, je sais !",
        ],
        questions: [
          q("Why does Lisa ask Niamh to slow down?", ["She didn't catch the instructions", "She is angry with Niamh", "She can't hear the horses"], "« Sorry, I didn't catch that. Could you slow down a wee bit? »"),
          q("What does 'skip out' mean in the dialogue?", ["Take out only the droppings", "Change all the bedding", "Fill the water buckets"], "« It means you only take out the droppings. »"),
          q("How does Lisa check that she has understood?", ["She says 'So you mean…?'", "She asks how to spell it", "She asks Niamh to write it down"], "Pour vérifier, on reformule : « So you mean I don't need the wheelbarrow…? »"),
        ],
      },
      exercises: [
        mc("You didn't hear the end of the sentence. What do you say?", ["Sorry, I didn't catch that.", "Sorry, I didn't take that.", "Sorry, I don't catch it."], "Catch = saisir (au vol) : Sorry, I didn't catch that."),
        mc("Choose the correct question.", ["What does 'grand' mean?", "What means 'grand'?", "What does 'grand' means?"], "Question avec does : What does + mot + mean (sans -s, does le porte déjà)."),
        mc("Which request is the most polite?", ["Could you say that again, please?", "Repeat!", "Say again."], "Could you…, please? est la forme polie. L'impératif seul sonne comme un ordre."),
        fill("Could you ___ down a bit, please? You're speaking very fast.", ["slow"], "Slow down = ralentir, parler moins vite.", { bank: ["slow", "speak", "go", "sit"] }),
        fill("How do you ___ your surname?", ["spell"], "How do you spell…? = comment ça s'écrit ?", { bank: ["spell", "write", "say", "call"] }),
        fill("Sorry, do you ___ the grey pony or the bay?", ["mean"], "Do you mean…? = tu veux dire… ? pour vérifier.", { bank: ["mean", "say", "want", "think"] }),
        order("Could you repeat that, please?", "Tu pourrais répéter, s'il te plaît ?", "Could + sujet + base verbale + complément."),
        tr(
          "Que veut dire « wee » ?",
          ["What does wee mean", "What does 'wee' mean", "What does the word wee mean"],
          "What does + mot + mean ? — jamais « What means… ».",
        ),
        fix("What means 'craic'?", ["What does 'craic' mean?", "What does craic mean?"], "Il faut l'auxiliaire does : What does craic mean?"),
        dict("Sorry, I didn't catch your name. Could you spell it?", "Désolée, je n'ai pas saisi ton prénom. Tu peux l'épeler ?"),
      ],
      speaking: [
        say("Sorry, I didn't catch that. Could you say it again, please?", "Pardon, je n'ai pas saisi. Tu peux le redire, s'il te plaît ?"),
        say("Could you slow down a little? I'm still learning English.", "Tu pourrais ralentir un peu ? J'apprends encore l'anglais."),
        say("What does 'skip out' mean?", "Que veut dire « skip out » ?", "Dans mean, « ea » se prononce comme un « i » long : « miine »."),
      ],
      writing: write(
        "Your boss left you a voice message, but you didn't understand everything. Write her a short text message: say what you understood and ask two questions to check.",
        "Ta patronne t'a laissé un message vocal, mais tu n'as pas tout compris. Écris-lui un court SMS : dis ce que tu as compris et pose deux questions pour vérifier.",
        "Hi! Sorry, I didn't catch all of your message. So you want me to bring the ponies in at four? Could you repeat the name of the new horse? And what does 'box rest' mean? Thanks!",
        { minWords: 25, target: ["\\b(could you|can you|what does|do you mean|so you mean|didn't catch)\\b"], targetLabel: "une demande de répétition ou de précision" },
      ),
    }),
    lesson({
      id: "ev-l2",
      title: "Make or Do?",
      titleFr: "Make ou do ?",
      tag: "make-do",
      objectives: [
        "Choisir entre make et do, qui se traduisent tous les deux par « faire »",
        "Retenir les expressions les plus courantes avec chacun",
        "Ne plus dire « do a mistake »",
      ],
      grammar: {
        title: "Make vs do",
        explanation:
          "Le français dit « faire » pour tout ; l'anglais hésite entre make et do. En gros, make = fabriquer, créer, produire quelque chose qui n'existait pas (make a cake, make a plan, make a noise). Do = accomplir une tâche, une activité, un travail, souvent répétitif (do the stables, do the shopping, do your homework). Pour parler d'une activité en général, on dit aussi do : What are you doing? Do something! Mais beaucoup d'expressions sont figées et s'apprennent par cœur : make a mistake, make a decision, make friends, make an appointment, make progress, make the bed… et do a favour, do your best, do exercise, do the washing-up.",
        rules: [
          { rule: "Make = créer, produire", example: "I made a haynet for the new pony.", fr: "J'ai fait un filet à foin pour le nouveau poney." },
          { rule: "Do = une tâche, un travail, une activité", example: "I do the stables every morning.", fr: "Je fais les box tous les matins." },
          { rule: "Expressions figées avec make", example: "I made a mistake. We need to make a decision.", fr: "J'ai fait une erreur. Il faut prendre une décision." },
          { rule: "Expressions figées avec do", example: "Could you do me a favour? Just do your best.", fr: "Tu peux me rendre un service ? Fais juste de ton mieux." },
        ],
        pitfall: "« I did a mistake » ❌ → « I made a mistake » ✅. « Make the shopping » ❌ → « Do the shopping » ✅. « Make sport » ❌ → « Do sport / do exercise » ✅.",
      },
      vocab: ["make a mistake", "make a decision", "make a phone call", "make friends", "make an appointment", "make the bed", "do the shopping", "do the washing-up", "do your best", "do a favour", "do exercise", "make progress"],
      text: {
        kind: "reading",
        title: "A busy Saturday",
        lines: [
          "Saturdays are always busy. First, I do the stables and Niamh does the feeds.",
          "Then I make a phone call to the farrier and make an appointment for Come Back: he has lost a shoe.",
          "At lunchtime, I do the shopping in the village. I made a mistake last week and forgot the carrots, so this time I made a list!",
          "In the afternoon, Niamh asks me to do her a favour: she wants me to ride her mare. I'm a bit nervous, but I do my best.",
          "In the evening, I'm tired, but I'm happy: I'm making progress with my English, and I've made a lot of friends here.",
        ],
        translation: [
          "Le samedi, c'est toujours chargé. D'abord, je fais les box et Niamh fait les rations.",
          "Ensuite, je passe un coup de fil au maréchal-ferrant et je prends rendez-vous pour Come Back : il a perdu un fer.",
          "À midi, je fais les courses au village. J'ai fait une erreur la semaine dernière et j'ai oublié les carottes, alors cette fois j'ai fait une liste !",
          "L'après-midi, Niamh me demande de lui rendre un service : elle veut que je monte sa jument. Je suis un peu stressée, mais je fais de mon mieux.",
          "Le soir, je suis fatiguée mais contente : je fais des progrès en anglais, et je me suis fait beaucoup d'amis ici.",
        ],
        questions: [
          q("Why does she call the farrier?", ["Come Back has lost a shoe", "The farrier is her friend", "She wants to buy carrots"], "« make an appointment for Come Back: he has lost a shoe »"),
          q("What mistake did she make last week?", ["She forgot the carrots", "She rode the wrong horse", "She missed the farrier"], "« I made a mistake last week and forgot the carrots »"),
          q("What does Niamh ask her to do?", ["To ride her mare", "To do the shopping", "To make a list"], "« she wants me to ride her mare »"),
        ],
      },
      exercises: [
        mc("I ___ a mistake in my email.", ["made", "did", "had"], "Une erreur : make a mistake (jamais do)."),
        mc("Who's going to ___ the shopping today?", ["do", "make", "take"], "Les courses : do the shopping."),
        mc("Could you ___ me a favour?", ["do", "make", "give"], "Rendre un service : do someone a favour."),
        fill("We need to ___ a decision about the new saddle.", ["make"], "Prendre une décision : make a decision.", { bank: ["make", "do", "take", "have"] }),
        fill("You cooked, so I'll ___ the washing-up.", ["do"], "La vaisselle : do the washing-up.", { bank: ["do", "make", "wash", "clean"] }),
        fill("It's easy to ___ friends at the yard.", ["make"], "Se faire des amis : make friends.", { bank: ["make", "do", "find", "have"] }),
        order("I made an appointment with the vet.", "J'ai pris rendez-vous avec le vétérinaire.", "Make an appointment = prendre rendez-vous."),
        tr(
          "Je fais de mon mieux.",
          ["I do my best", "I'm doing my best", "I am doing my best"],
          "Faire de son mieux : do your best.",
        ),
        fix("I did a lot of progress this year.", ["I made a lot of progress this year.", "I've made a lot of progress this year."], "Les progrès : make progress (progress est indénombrable : pas de « progresses »)."),
        dict("Could you make a phone call to the farrier?", "Tu pourrais passer un coup de fil au maréchal-ferrant ?"),
      ],
      speaking: [
        say("I made a mistake, sorry. I'll do it again.", "J'ai fait une erreur, désolée. Je vais le refaire."),
        say("Could you do me a favour and hold this horse?", "Tu peux me rendre un service et tenir ce cheval ?"),
        say("I'm making progress, but I still make mistakes.", "Je fais des progrès, mais je fais encore des erreurs."),
      ],
      writing: write(
        "Write about your typical weekend. Use at least two expressions with make and two with do.",
        "Décris ton week-end type. Utilise au moins deux expressions avec make et deux avec do.",
        "On Saturday, I do the stables in the morning and then I do the shopping. In the afternoon, I make a cake or I make a phone call to my family in France. On Sunday, I do some exercise and I try to make plans for the week.",
        { minWords: 30, target: ["\\b(make|makes|made|making)\\b", "\\b(do|does|did|doing)\\b"], targetLabel: "make et do" },
      ),
    }),
    lesson({
      id: "ev-l3",
      title: "What's the Craic?",
      titleFr: "Papoter à l'irlandaise",
      tag: "small-talk",
      objectives: [
        "Saluer et lancer une conversation légère (la météo, le week-end)",
        "Comprendre les expressions d'Irlande du Nord : grand, wee, craic, cheers",
        "Relancer la conversation avec une question",
      ],
      grammar: {
        title: "Small talk",
        explanation:
          "En Irlande et au Royaume-Uni, on parle beaucoup de tout et de rien avec les collègues : la météo, le week-end, les projets. Ce n'est pas une vraie question sur ta santé : How are you? / How's it going? appellent une réponse courte (Grand, thanks! Not bad!) suivie de la même question en retour (And you?). Quelques mots à connaître en Irlande du Nord : grand = très bien ; wee = petit (a wee cup of tea) ; craic = l'ambiance, les nouvelles (What's the craic? = quoi de neuf ?) ; cheers = merci, ou au revoir. Pour relancer, pose une question ouverte : Did you do anything nice at the weekend? Have you got any plans for tonight?",
        rules: [
          { rule: "Saluer et répondre court", example: "How's it going? — Grand, thanks. And you?", fr: "Ça va ? — Très bien, merci. Et toi ?" },
          { rule: "La météo, sujet universel", example: "Lovely day, isn't it? — It is! Better than yesterday.", fr: "Belle journée, hein ? — Oui ! Mieux qu'hier." },
          { rule: "Le week-end : Did you… ? / Have you got any plans… ?", example: "Have you got any plans for the weekend?", fr: "Tu as des projets pour le week-end ?" },
          { rule: "Mots d'Irlande du Nord : grand, wee, craic, cheers", example: "What's the craic? — Not much. Cheers for the tea!", fr: "Quoi de neuf ? — Pas grand-chose. Merci pour le thé !" },
        ],
        pitfall: "À « How are you? », on ne raconte pas ses soucis et on ne répond pas juste « Yes » : réponds court puis renvoie la question (« Not bad, thanks. And you? »). Et « grand » ne veut pas dire grand ici : c'est « très bien ».",
      },
      vocab: ["weather", "chat", "lovely", "grand", "wee", "craic", "cheers", "busy", "plans", "catch up"],
      text: {
        kind: "listening",
        title: "Tea break in the tack room",
        lines: [
          "Ciarán: Morning, Lisa! What's the craic?",
          "Lisa: Not much! Grand, thanks. And you?",
          "Ciarán: Ah, not bad. Busy weekend, though. Did you do anything nice?",
          "Lisa: Yes, I went to the beach at Newcastle. The weather was lovely!",
          "Ciarán: Lucky you! It rained all day here. Do you want a wee cup of tea?",
          "Lisa: Oh yes, please. Have you got any plans for tonight?",
          "Ciarán: I'm meeting my sister to catch up. Right, back to work. Cheers, Lisa!",
        ],
        translation: [
          "Ciarán : Salut, Lisa ! Quoi de neuf ?",
          "Lisa : Pas grand-chose ! Très bien, merci. Et toi ?",
          "Ciarán : Oh, pas mal. Un week-end chargé, par contre. Tu as fait quelque chose de sympa ?",
          "Lisa : Oui, je suis allée à la plage à Newcastle. Il faisait super beau !",
          "Ciarán : Veinarde ! Ici, il a plu toute la journée. Tu veux une petite tasse de thé ?",
          "Lisa : Oh oui, s'il te plaît. Tu as des projets pour ce soir ?",
          "Ciarán : Je retrouve ma sœur pour prendre des nouvelles. Bon, au boulot. Merci, Lisa !",
        ],
        questions: [
          q("What does 'What's the craic?' mean here?", ["What's new?", "What's wrong?", "What's the time?"], "Craic = les nouvelles, l'ambiance : What's the craic? = quoi de neuf ?"),
          q("Where did Lisa go at the weekend?", ["To the beach at Newcastle", "To her sister's house", "To a horse show"], "« I went to the beach at Newcastle. » Newcastle est une petite ville de la côte du comté de Down."),
          q("What does Ciarán offer Lisa?", ["A small cup of tea", "A big breakfast", "A lift home"], "« a wee cup of tea » : wee = petit."),
        ],
      },
      exercises: [
        mc("'How's it going?' — What is a natural answer?", ["Grand, thanks. And you?", "Yes, it is going.", "I go to the yard."], "On répond court (Grand / Not bad) et on renvoie la question."),
        mc("In Northern Ireland, 'a wee dog' is…", ["a small dog", "a wet dog", "a young dog"], "Wee = petit (Écosse, Irlande du Nord)."),
        mc("Someone says 'Cheers!' when you hold the door. It means…", ["Thank you", "Goodbye forever", "Be careful"], "Cheers = merci (et santé ! quand on trinque)."),
        fill("Lovely day, ___ it?", ["isn't"], "Question tag pour faire la conversation : It's a lovely day, isn't it?", { bank: ["isn't", "doesn't", "is", "aren't"] }),
        fill("Have you got any ___ for the weekend?", ["plans"], "Des projets : plans (pluriel).", { bank: ["plans", "projects", "programs", "ideas"] }),
        fill("Let's meet for a coffee and ___ up.", ["catch"], "Catch up = prendre des nouvelles.", { bank: ["catch", "take", "pick", "make"] }),
        order("Did you do anything nice at the weekend?", "Tu as fait quelque chose de sympa ce week-end ?", "Did + sujet + verbe : question au passé."),
        tr(
          "Tu veux une petite tasse de thé ?",
          ["Do you want a wee cup of tea", "Would you like a wee cup of tea", "Do you want a small cup of tea", "Would you like a small cup of tea", "Do you want a little cup of tea", "Would you like a little cup of tea"],
          "Wee ou small ou little : les trois marchent, wee est la touche locale.",
        ),
        fix("How are you? — Yes, thank you.", ["How are you? — Fine, thank you.", "How are you? — Grand, thank you.", "How are you? — Good, thank you.", "How are you? — Not bad, thank you."], "How are you? n'est pas une question en oui / non : on répond Fine, Good, Grand, Not bad…"),
        dict("The weather was lovely, so we went to the beach.", "Il faisait très beau, alors on est allés à la plage."),
      ],
      speaking: [
        say("Morning! How's it going?", "Salut ! Ça va ?", "En Irlande du Nord, Morning! suffit comme bonjour jusqu'à midi."),
        say("Grand, thanks. Did you do anything nice at the weekend?", "Très bien, merci. Tu as fait quelque chose de sympa ce week-end ?"),
        say("Lovely day, isn't it? Better than yesterday!", "Belle journée, hein ? Mieux qu'hier !"),
      ],
      writing: write(
        "A colleague asks you about your weekend. Write a short answer: what you did, the weather, and ask a question back.",
        "Un collègue te demande comment s'est passé ton week-end. Écris une courte réponse : ce que tu as fait, la météo, et pose-lui une question en retour.",
        "It was grand, thanks! On Saturday I worked at the yard, and on Sunday I went for a walk by the river. The weather was lovely for once. What about you? Did you do anything nice?",
        { minWords: 25, target: ["\\?"], targetLabel: "une question en retour" },
      ),
    }),
    lesson({
      id: "ev-l4",
      title: "Went, Gone, Brought",
      titleFr: "Les verbes irréguliers du quotidien",
      tag: "irregular-verbs",
      objectives: [
        "Connaître le prétérit et le participe des verbes irréguliers les plus courants",
        "Les utiliser au prétérit (yesterday) et au present perfect (have + participe)",
        "Éviter les erreurs fréquentes : « bringed », « thinked », « I have went »",
      ],
      grammar: {
        title: "Common irregular verbs",
        explanation:
          "La plupart des verbes font leur prétérit et leur participe passé en -ed (walk, walked, walked). Mais les plus utilisés sont irréguliers et s'apprennent par cœur, en trois formes : base, prétérit, participe. Le prétérit sert pour un moment passé précis (Yesterday I went to Belfast). Le participe sert après have (I have been to Belfast) et au passif. Astuce : apprends-les par familles qui se ressemblent. bring / brought / brought, think / thought / thought, buy / bought / bought, teach / taught / taught, catch / caught / caught (tous en -ought / -aught). Keep / kept / kept, feel / felt / felt, leave / left / left, lose / lost / lost. Choose / chose / chosen, fall / fell / fallen, throw / threw / thrown, go / went / gone.",
        rules: [
          { rule: "Famille -ought / -aught", example: "bring → brought, think → thought, buy → bought, teach → taught, catch → caught", fr: "apporter, penser, acheter, enseigner, attraper" },
          { rule: "Famille -t", example: "keep → kept, feel → felt, leave → left, lose → lost", fr: "garder, ressentir, partir / laisser, perdre" },
          { rule: "Participe en -n", example: "choose → chose → chosen, fall → fell → fallen, throw → threw → thrown", fr: "choisir, tomber, lancer" },
          { rule: "Prétérit au passé daté, participe après have", example: "I went to the show yesterday. I've never gone to that show.", fr: "Je suis allée au concours hier. Je ne suis jamais allée à ce concours." },
        ],
        pitfall: "« I bringed the brushes » ❌ → « I brought the brushes » ✅. « I have went » ❌ → « I have gone » (ou « I have been ») ✅. Et attention : thought (penser) et taught (enseigner) se ressemblent mais ne se prononcent pas pareil.",
      },
      vocab: ["bring", "buy", "catch", "choose", "feel", "forget", "keep", "leave", "lose", "teach", "throw", "fall", "think"],
      text: {
        kind: "reading",
        title: "A day to forget",
        lines: [
          "Yesterday was a strange day. I left home late, and I forgot my phone on the kitchen table.",
          "At the yard, Come Back threw his rider in the arena — not me, luckily! She fell off, but she was fine.",
          "Then I lost the key to the tack room. I thought I had it in my pocket… I found it under a saddle an hour later.",
          "In the afternoon, Niamh taught me a new plait for the show. I chose a simple one, because my hands felt cold.",
          "On the way home, I bought some chocolate and I kept it all for myself. I think I deserved it!",
        ],
        translation: [
          "Hier, c'était une journée bizarre. Je suis partie de chez moi en retard, et j'ai oublié mon téléphone sur la table de la cuisine.",
          "À l'écurie, Come Back a fait tomber sa cavalière dans le manège — pas moi, heureusement ! Elle est tombée, mais elle allait bien.",
          "Ensuite, j'ai perdu la clé de la sellerie. Je croyais l'avoir dans ma poche… Je l'ai retrouvée sous une selle une heure plus tard.",
          "L'après-midi, Niamh m'a appris une nouvelle tresse pour le concours. J'en ai choisi une simple, parce que j'avais les mains froides.",
          "Sur le chemin du retour, j'ai acheté du chocolat et je l'ai gardé pour moi toute seule. Je crois que je l'avais mérité !",
        ],
        questions: [
          q("What did she forget at home?", ["Her phone", "Her keys", "Her helmet"], "« I forgot my phone on the kitchen table »"),
          q("Where did she find the tack room key?", ["Under a saddle", "In her pocket", "In the arena"], "« I found it under a saddle an hour later »"),
          q("Why did she choose a simple plait?", ["Her hands felt cold", "Niamh told her to", "The show was cancelled"], "« because my hands felt cold »"),
        ],
      },
      exercises: [
        mc("Yesterday I ___ the brushes to the yard.", ["brought", "bringed", "brang"], "Bring → brought → brought."),
        mc("Niamh ___ me how to plait a mane.", ["taught", "teached", "thought"], "Teach → taught. Ne confonds pas avec thought (de think)."),
        mc("I've ___ my gloves again!", ["lost", "losed", "lose"], "Lose → lost → lost. Après have : le participe."),
        fill("She ___ off the pony, but she wasn't hurt.", ["fell"], "Fall → fell → fallen. Prétérit : fell.", { bank: ["fell", "fallen", "falled", "fall"] }),
        fill("I ___ the grey pony because he's calmer.", ["chose"], "Choose → chose → chosen. Prétérit : chose.", { bank: ["chose", "chosen", "choosed", "choose"] }),
        fill("Have you ___ the farrier's number?", ["kept"], "Keep → kept → kept. Après have : kept.", { bank: ["kept", "keeped", "keep", "keeping"] }),
        order("I thought the farrier was coming today.", "Je croyais que le maréchal-ferrant venait aujourd'hui.", "Think → thought : je croyais / je pensais."),
        tr(
          "Je suis partie tôt et j'ai acheté du pain.",
          ["I left early and I bought some bread", "I left early and bought some bread", "I left early and I bought bread", "I left early and bought bread"],
          "Leave → left, buy → bought.",
        ),
        fix("I have went to Belfast twice.", ["I have been to Belfast twice.", "I've been to Belfast twice.", "I have gone to Belfast twice.", "I've gone to Belfast twice."], "Après have, le participe : gone (ou been, pour un aller-retour)."),
        dict("He threw his rider, but she wasn't hurt.", "Il a fait tomber sa cavalière, mais elle n'était pas blessée."),
      ],
      speaking: [
        say("I brought the brushes and I caught the pony.", "J'ai apporté les brosses et j'ai attrapé le poney.", "Brought et caught riment : le « gh » ne se prononce pas."),
        say("I thought you taught her that plait.", "Je croyais que c'était toi qui lui avais appris cette tresse.", "Thought commence par un « th » (langue entre les dents), taught par un « t »."),
        say("I've lost my keys and I forgot my phone.", "J'ai perdu mes clés et j'ai oublié mon téléphone."),
      ],
      writing: write(
        "Tell the story of a day when things went wrong. Use at least four irregular verbs in the past.",
        "Raconte une journée où tout est allé de travers. Utilise au moins quatre verbes irréguliers au passé.",
        "Last Monday, I left home late and I forgot my lunch. At the yard, a pony threw his rider and she fell into the mud. Then I lost my gloves. In the evening, I bought a pizza and I felt much better.",
        {
          minWords: 30,
          target: ["\\b(went|left|forgot|brought|bought|thought|taught|caught|kept|felt|lost|chose|fell|threw|found|took|gave|came|saw)\\b"],
          targetLabel: "des verbes irréguliers au passé",
        },
      ),
    }),
    lesson({
      id: "ev-l5",
      title: "I See Your Point, But…",
      titleFr: "Être d'accord, refuser poliment",
      tag: "agreeing",
      objectives: [
        "Dire que tu es d'accord ou pas, sans être brusque",
        "Refuser une demande poliment avec une raison",
        "Proposer autre chose avec Why don't we… ? / How about… ?",
      ],
      grammar: {
        title: "Agreeing, disagreeing and saying no",
        explanation:
          "En anglais britannique et irlandais, un « non » trop direct paraît impoli. On adoucit avec I'm afraid… (je crains que…), I'm sorry, but…, ou en reconnaissant d'abord l'avis de l'autre : I see your point, but… / You've got a point, but… Pour dire oui : I agree, That's true, Fair enough (d'accord, c'est juste). Attention : agree est un verbe, on dit I agree, jamais « I am agree ». Pour refuser une demande, donne une raison : I'd love to, but I can't — I'm working. Pour proposer autre chose : Why don't we… ? How about + -ing ? Et Would you mind + -ing ? sert à demander poliment ; on répond Not at all (pas du tout, vas-y) pour accepter.",
        rules: [
          { rule: "Être d'accord : I agree / That's true / Fair enough", example: "It's too wet to ride outside. — I agree.", fr: "C'est trop mouillé pour monter dehors. — Je suis d'accord." },
          { rule: "Pas d'accord, en douceur : I see your point, but…", example: "I see your point, but he needs to go out.", fr: "Je comprends ton point de vue, mais il a besoin de sortir." },
          { rule: "Refuser : I'm afraid… / I'd love to, but…", example: "I'd love to, but I'm afraid I'm working on Sunday.", fr: "J'aimerais bien, mais je crains de travailler dimanche." },
          { rule: "Proposer : Why don't we… ? / How about + -ing ?", example: "How about riding in the arena instead?", fr: "Et si on montait au manège à la place ?" },
          { rule: "Demander : Would you mind + -ing ? — Not at all.", example: "Would you mind closing the gate? — Not at all.", fr: "Ça te dérangerait de fermer la barrière ? — Pas du tout." },
        ],
        pitfall: "« I am agree » ❌ → « I agree » ✅. Et à « Would you mind…? », répondre « Yes » veut dire « oui, ça me dérange » : pour accepter, dis « Not at all » ou « No problem » ✅.",
      },
      vocab: ["agree", "disagree", "suggest", "refuse", "afraid", "mind", "fair enough", "to be honest", "point", "polite", "instead", "offer"],
      text: {
        kind: "listening",
        title: "Planning the weekend",
        lines: [
          "Niamh: Let's take the horses to the beach on Sunday!",
          "Lisa: I see your point, it's a lovely idea, but to be honest, Come Back isn't fit enough yet.",
          "Niamh: Fair enough. How about a hack in the forest instead?",
          "Lisa: Yes, I agree, that's much better for him. Would you mind bringing the horsebox?",
          "Niamh: Not at all. Oh, and Ciarán wants us to work late on Saturday.",
          "Lisa: I'm afraid I can't — my parents are calling from France. I'd love to help on Friday instead.",
        ],
        translation: [
          "Niamh : Emmenons les chevaux à la plage dimanche !",
          "Lisa : Je vois l'idée, c'est super, mais pour être honnête, Come Back n'est pas encore assez en forme.",
          "Niamh : D'accord, c'est juste. Et une balade en forêt à la place ?",
          "Lisa : Oui, je suis d'accord, c'est bien mieux pour lui. Ça te dérangerait d'amener le van ?",
          "Niamh : Pas du tout. Ah, et Ciarán veut qu'on travaille tard samedi.",
          "Lisa : Je crains de ne pas pouvoir — mes parents m'appellent de France. Je veux bien aider vendredi à la place.",
        ],
        questions: [
          q("Why doesn't Lisa want to go to the beach?", ["Come Back isn't fit enough", "The weather will be bad", "She doesn't like the beach"], "« to be honest, Come Back isn't fit enough yet »"),
          q("What does Niamh suggest instead?", ["A hack in the forest", "A lesson in the arena", "A day off"], "« How about a hack in the forest instead? »"),
          q("What does Niamh answer to 'Would you mind bringing the horsebox?'", ["Not at all — she agrees", "Yes — she refuses", "She doesn't answer"], "« Not at all » = pas du tout (ça ne me dérange pas) : elle accepte."),
        ],
      },
      exercises: [
        mc("Choose the correct sentence.", ["I agree with you.", "I am agree with you.", "I'm agree with you."], "Agree est un verbe : I agree (jamais « I am agree »)."),
        mc("'Would you mind closing the gate?' — You want to say yes, you'll do it. You answer:", ["Not at all.", "Yes, I mind.", "Yes, I would."], "Would you mind = ça te dérange ? Pour accepter : Not at all / No problem."),
        mc("Which answer refuses politely?", ["I'd love to, but I'm afraid I'm working.", "No.", "I don't want."], "On adoucit : I'd love to, but… / I'm afraid…, avec une raison."),
        fill("I see your ___, but he needs to go out.", ["point"], "I see your point = je comprends ton point de vue.", { bank: ["point", "idea", "view", "reason"] }),
        fill("How about ___ in the arena instead?", ["riding"], "How about + verbe en -ing.", { bank: ["riding", "ride", "to ride", "rode"] }),
        fill("I'm ___ I can't come on Saturday.", ["afraid"], "I'm afraid… = je crains que… (refus poli, rien à voir avec la peur).", { bank: ["afraid", "sorry to", "scared", "fear"] }),
        order("Why don't we ride in the forest instead?", "Pourquoi on n'irait pas monter en forêt à la place ?", "Why don't we + base verbale = proposition."),
        tr(
          "Pour être honnête, je ne suis pas d'accord.",
          ["To be honest, I disagree", "To be honest, I don't agree", "To be honest I do not agree", "Honestly, I disagree", "Honestly, I don't agree"],
          "To be honest + I disagree / I don't agree.",
        ),
        fix("I am agree, it's too wet to ride.", ["I agree, it's too wet to ride.", "I agree. It's too wet to ride."], "Agree est un verbe : pas de am devant."),
        dict("I'd love to, but I'm afraid I'm busy on Sunday.", "J'aimerais bien, mais je crains d'être occupée dimanche."),
      ],
      speaking: [
        say("I see your point, but I think he needs a rest.", "Je comprends ton point de vue, mais je pense qu'il a besoin de repos."),
        say("I'd love to, but I'm afraid I can't on Saturday.", "J'aimerais bien, mais je crains de ne pas pouvoir samedi."),
        say("Would you mind holding him for a minute?", "Ça te dérangerait de le tenir une minute ?", "Would you se dit presque « woudju »."),
      ],
      writing: write(
        "Your manager asks you to work on Sunday, but you can't. Write a polite message: say no, give a reason and suggest something else.",
        "Ton responsable te demande de travailler dimanche, mais tu ne peux pas. Écris un message poli : refuse, donne une raison et propose autre chose.",
        "Hi Ciarán, thanks for asking. I'm afraid I can't work on Sunday because my sister is visiting from France. I'm sorry! How about Saturday instead? I could stay late if you need help.",
        { minWords: 30, target: ["\\b(i'm afraid|i am afraid|i'm sorry|i am sorry|i'd love to|i would love to)\\b", "\\b(how about|why don't we|instead|could)\\b"], targetLabel: "un refus poli et une autre proposition" },
      ),
    }),
    lesson({
      id: "ev-l6",
      title: "Actually, It's a False Friend",
      titleFr: "Les faux amis",
      tag: "false-friends",
      objectives: [
        "Repérer les faux amis les plus piégeux pour une Française",
        "Dire « en fait », « finalement », « actuellement » sans contresens",
        "Remplacer les mots-pièges par le bon mot anglais",
      ],
      grammar: {
        title: "False friends",
        explanation:
          "Les faux amis ressemblent à un mot français mais n'ont pas le même sens. Les plus courants : actually = en fait (pas « actuellement », qui se dit currently ou at the moment) ; eventually = finalement, au bout du compte (pas « éventuellement », qui se dit possibly) ; sensible = raisonnable, sensé (« sensible » se dit sensitive) ; library = bibliothèque (une librairie, c'est a bookshop) ; attend = assister à (« attendre », c'est wait) ; pretend = faire semblant (« prétendre », c'est claim) ; sympathetic = compatissant (« sympathique », c'est nice ou friendly) ; lecture = conférence (une lecture, c'est reading) ; costume = déguisement (un costume d'homme, c'est a suit) ; diary = agenda ; deception = tromperie (une déception, c'est a disappointment).",
        rules: [
          { rule: "actually = en fait · currently = actuellement", example: "Actually, he's currently on box rest.", fr: "En fait, il est actuellement au repos au box." },
          { rule: "eventually = finalement · possibly = éventuellement", example: "We eventually found the key.", fr: "On a finalement trouvé la clé." },
          { rule: "sensible = raisonnable · sensitive = sensible", example: "It's sensible to wear a helmet. He has sensitive skin.", fr: "C'est raisonnable de porter un casque. Il a la peau sensible." },
          { rule: "attend = assister à · wait = attendre", example: "I attended a lecture, then I waited for the bus.", fr: "J'ai assisté à une conférence, puis j'ai attendu le bus." },
          { rule: "sympathetic = compatissant · nice / friendly = sympa", example: "My new colleagues are really friendly.", fr: "Mes nouveaux collègues sont vraiment sympas." },
        ],
        pitfall: "« Actually I work in a stable » veut dire « En fait, je travaille dans une écurie », pas « Actuellement ». Et « He's very sympathetic » ne veut pas dire « il est sympa » : dis « He's really nice / friendly » ✅.",
      },
      vocab: ["actually", "currently", "eventually", "sensible", "library", "attend", "pretend", "sympathetic", "lecture", "costume", "diary", "deception"],
      text: {
        kind: "reading",
        title: "Lisa's notebook of traps",
        lines: [
          "When I arrived in Northern Ireland, I told my boss: 'Actually, I work in a stable in France.' She looked confused. I meant 'currently'!",
          "Another day, I said my new colleagues were very sympathetic. Niamh laughed: 'You mean friendly? Sympathetic is when someone is kind because you're sad.'",
          "I also learnt that a library lends books, but a bookshop sells them, and that if you attend a lecture, you go and listen to a talk.",
          "Eventually, I started a notebook of false friends. It was a sensible idea: now I check it before I write an important message.",
        ],
        translation: [
          "Quand je suis arrivée en Irlande du Nord, j'ai dit à ma patronne : « Actually, I work in a stable in France. » Elle a eu l'air perdue. Je voulais dire « actuellement » !",
          "Un autre jour, j'ai dit que mes nouveaux collègues étaient très « sympathetic ». Niamh a ri : « Tu veux dire friendly ? Sympathetic, c'est quand quelqu'un est gentil parce que tu es triste. »",
          "J'ai aussi appris qu'une library prête des livres, mais qu'un bookshop les vend, et que si tu attends a lecture, tu vas écouter une conférence.",
          "Finalement, j'ai commencé un carnet de faux amis. C'était une idée raisonnable : maintenant, je le vérifie avant d'écrire un message important.",
        ],
        questions: [
          q("What did Lisa want to say with 'Actually, I work in a stable in France'?", ["Currently, I work in a stable in France", "In fact, I don't work", "I worked in France a long time ago"], "Elle voulait dire « actuellement » = currently. Actually veut dire « en fait »."),
          q("What does 'sympathetic' mean?", ["Kind to someone who is sad or has a problem", "Nice and fun", "Shy and quiet"], "« Sympathetic is when someone is kind because you're sad. »"),
          q("Where can you borrow books?", ["In a library", "In a bookshop", "In a lecture"], "« a library lends books, but a bookshop sells them »"),
        ],
      },
      exercises: [
        mc("« Il est actuellement au repos. » →", ["He's currently resting.", "He's actually resting.", "He's eventually resting."], "Actuellement = currently / at the moment. Actually = en fait."),
        mc("« On a finalement trouvé la clé. » →", ["We eventually found the key.", "We possibly found the key.", "We actually found the key."], "Finalement, au bout du compte = eventually."),
        mc("« Mes collègues sont très sympas. » →", ["My colleagues are really friendly.", "My colleagues are very sympathetic.", "My colleagues are very sensible."], "Sympa = nice / friendly. Sympathetic = compatissant."),
        fill("I borrowed this book from the ___.", ["library"], "Bibliothèque = library. Librairie = bookshop.", { bank: ["library", "bookshop", "librairy", "shop"] }),
        fill("I had to ___ for the bus for twenty minutes.", ["wait"], "Attendre = wait. Attend = assister à.", { bank: ["wait", "attend", "expect", "stay"] }),
        fill("Wearing a helmet is the ___ thing to do.", ["sensible"], "Sensible (anglais) = raisonnable, sensé.", { bank: ["sensible", "sensitive", "sympathetic", "actual"] }),
        order("Actually, I don't like this saddle.", "En fait, je n'aime pas cette selle.", "Actually = en fait, souvent en début de phrase."),
        tr(
          "Je dois regarder mon agenda.",
          ["I have to check my diary", "I need to check my diary", "I must check my diary", "I have to look at my diary", "I need to look at my diary"],
          "Agenda = diary (an agenda, en anglais, c'est l'ordre du jour d'une réunion).",
        ),
        fix("I attended you for an hour!", ["I waited for you for an hour!", "I've been waiting for you for an hour!", "I have been waiting for you for an hour!"], "Attendre quelqu'un = wait for someone. Attend = assister à."),
        dict("Actually, he's currently on box rest.", "En fait, il est actuellement au repos au box."),
      ],
      speaking: [
        say("Actually, I'm currently working in Northern Ireland.", "En fait, je travaille actuellement en Irlande du Nord."),
        say("My colleagues are really friendly, and my boss is very sympathetic.", "Mes collègues sont vraiment sympas, et ma patronne est très compréhensive."),
        say("We eventually found the key in the tack room.", "On a finalement trouvé la clé dans la sellerie.", "Eventually : l'accent tombe sur « ven » — i-VEN-tchou-a-li."),
      ],
      writing: write(
        "Write a short message to a friend about your life at the moment. Use 'currently', 'actually' and 'eventually' correctly.",
        "Écris un court message à un ami sur ta vie en ce moment. Utilise correctement « currently », « actually » et « eventually ».",
        "Hi Tom! I'm currently working at a stable in Northern Ireland. Actually, I love it, even when it rains. The first weeks were hard, but eventually I made some friends and now I feel at home.",
        { minWords: 30, target: ["\\bcurrently\\b", "\\bactually\\b", "\\beventually\\b"], targetLabel: "currently, actually et eventually" },
      ),
    }),
  ],
};

/**
 * Shaped like a stop so the lesson screens work unchanged; it is NOT part of WORLDS:
 * no map, no exam, no souvenir, and it never pulls the journey forward or back.
 */
export const EVERYDAY: Pick<World, "id" | "index" | "name" | "country" | "region" | "cefr" | "level" | "chapters"> = {
  id: "everyday",
  index: 0,
  name: "Everyday English",
  country: "Partout",
  region: "Chapitre bonus",
  cefr: "A2 – B1",
  level: "A2",
  chapters: [chapter, BRIDGE_CHAPTER],
};

/** The scene shown faintly behind a bonus lesson: Gilford, where the daily life of the game happens. */
export const EVERYDAY_SCENE = "gilford";
