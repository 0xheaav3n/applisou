/**
 * Bonus chapter "Passerelle vers le B1": three lessons on the structures that make the step from A2 to B1
 * and that the journey does not teach as such (indirect questions, time clauses, past simple vs present perfect).
 * They live with the bonus lessons, outside the journey: the stops keep their six lessons, their exams and their counts.
 * Stops 6 (Pembrokeshire) and 7 (Cornwall) point to them; the people are the game's own guides (Megan, Ilsa).
 */
import { dict, fill, fix, lesson, mc, order, q, say, tr, write } from "./builders";
import type { Chapter } from "./schema";

export const BRIDGE_CHAPTER: Chapter = {
  id: "pbc1",
  place: "Passerelle vers le B1",
  title: "Bridge to B1",
  titleFr: "Passerelle vers le B1",
  story:
    "Trois leçons pour passer de A2 à B1 : poser des questions polies et indirectes, raconter en enchaînant les moments, et choisir enfin entre « I went » et « I've been ». Conseillées en arrivant au pays de Galles et en Cornouailles.",
  lessons: [
    lesson({
      id: "pb-l1",
      title: "Could You Tell Me Where…?",
      titleFr: "Les questions indirectes",
      tag: "indirect-questions",
      objectives: [
        "Poser une question polie avec Could you tell me… / Do you know…",
        "Garder l'ordre sujet + verbe, sans do / does / did",
        "Utiliser if / whether pour une question fermée",
      ],
      grammar: {
        title: "Indirect questions",
        explanation:
          "Pour être poli avec quelqu'un qu'on ne connaît pas (à l'accueil, au téléphone, avec un client), on évite la question directe « Where is the station? » et on l'introduit : Could you tell me… / Can you tell me… / Do you know… / I wonder… / I'd like to know… Attention : après ces débuts, la question perd sa forme de question. Le sujet revient avant le verbe et do / does / did disparaissent : Where is the station? → Could you tell me where the station is? What time does the ferry leave? → Do you know what time the ferry leaves? Pour une question fermée (réponse oui / non), on ajoute if ou whether : Is the café open? → Do you know if the café is open?",
        rules: [
          { rule: "Could you tell me + mot interrogatif + sujet + verbe", example: "Could you tell me where the bus stop is?", fr: "Pourriez-vous me dire où est l'arrêt de bus ?" },
          { rule: "Plus de do / does / did", example: "Do you know what time the ferry leaves?", fr: "Savez-vous à quelle heure part le ferry ?" },
          { rule: "Question fermée → if / whether", example: "Do you know if the café is open?", fr: "Savez-vous si le café est ouvert ?" },
          { rule: "I wonder… / I'd like to know… (sans point d'interrogation)", example: "I wonder why the path is closed.", fr: "Je me demande pourquoi le sentier est fermé." },
        ],
        pitfall:
          "« Could you tell me where is the station? » ❌ → « Could you tell me where the station is? » ✅. Et « Do you know what time does it start? » ❌ → « Do you know what time it starts? » ✅.",
      },
      vocab: ["wonder", "whether", "timetable", "ticket", "bus stop", "leave", "information", "island", "rough", "check", "explain", "repeat"],
      text: {
        kind: "listening",
        title: "At the visitor centre",
        lines: [
          "Traveller: Excuse me, could you tell me where the boat to Skomer leaves from?",
          "Megan: Of course. It leaves from Martin's Haven, about twenty minutes from here by bus.",
          "Traveller: Great. Do you know what time the first boat leaves?",
          "Megan: Usually at ten, but I'm not sure if it's running today. The sea is quite rough.",
          "Traveller: I see. Could you check whether there are any tickets left?",
          "Megan: Let me call them… Yes, there are. And I wonder if you'd like a map of the island, too?",
        ],
        translation: [
          "Voyageuse : Excusez-moi, pourriez-vous me dire d'où part le bateau pour Skomer ?",
          "Megan : Bien sûr. Il part de Martin's Haven, à une vingtaine de minutes d'ici en bus.",
          "Voyageuse : Super. Savez-vous à quelle heure part le premier bateau ?",
          "Megan : D'habitude à dix heures, mais je ne suis pas sûre qu'il circule aujourd'hui. La mer est assez agitée.",
          "Voyageuse : Je vois. Pourriez-vous vérifier s'il reste des billets ?",
          "Megan : Je les appelle… Oui, il en reste. Et je me demande si vous voudriez aussi une carte de l'île ?",
        ],
        questions: [
          q("Where does the boat to Skomer leave from?", ["Martin's Haven", "St Davids", "Fishguard"], "« It leaves from Martin's Haven »"),
          q("Why isn't Megan sure the boat is running?", ["The sea is quite rough", "It's Sunday", "There are no tickets"], "« I'm not sure if it's running today. The sea is quite rough. »"),
          q("What does Megan offer at the end?", ["A map of the island", "A bus ticket", "A cup of tea"], "« I wonder if you'd like a map of the island, too? »"),
        ],
      },
      exercises: [
        mc("Could you tell me where ___?", ["the station is", "is the station", "does the station is", "the station it is"], "Question indirecte : sujet + verbe (the station is)."),
        mc("Do you know what time ___?", ["the shop closes", "does the shop close", "closes the shop", "the shop does close"], "Pas de does dans une question indirecte : the shop closes."),
        fill("I'm not sure ___ the café is open on Sundays.", ["if", "whether"], "Question fermée (oui / non) → if ou whether.", { bank: ["if", "that", "what", "does"] }),
        fill("Can you tell me how much the ticket ___ (cost)?", ["costs"], "Ordre affirmatif, sans does : the ticket costs."),
        order("Do you know where the farrier lives?", "Tu sais où habite le maréchal-ferrant ?", "Do you know + where + sujet + verbe."),
        tr(
          "Pourriez-vous me dire où sont les toilettes ?",
          ["Could you tell me where the toilets are", "Could you tell me where the toilet is", "Can you tell me where the toilets are", "Can you tell me where the toilet is", "Could you tell me where the bathroom is"],
          "Could you tell me + where + sujet + verbe : the toilets are.",
        ),
        fix("Do you know what time does the lesson start?", ["Do you know what time the lesson starts?"], "Dans une question indirecte, does disparaît et le verbe prend le -s : the lesson starts."),
        mc("Which question is the most polite?", ["Could you tell me when the vet is coming?", "When is coming the vet?", "Tell me when the vet comes.", "When the vet is coming?"], "Could you tell me… + sujet + verbe : poli et correct."),
        fix("I wonder why is he late.", ["I wonder why he is late.", "I wonder why he's late."], "Après I wonder, ordre affirmatif : he is late."),
        dict("Could you tell me where the bus stop is?", "Pourriez-vous me dire où est l'arrêt de bus ?"),
      ],
      speaking: [
        say("Excuse me, could you tell me where the station is?", "Excusez-moi, pourriez-vous me dire où est la gare ?"),
        say("Do you know if the café is open today?", "Savez-vous si le café est ouvert aujourd'hui ?"),
        say("I wonder what time the last bus leaves.", "Je me demande à quelle heure part le dernier bus."),
      ],
      writing: write(
        "You are planning a day trip to an island. Write a short email to the tourist office with at least four polite indirect questions.",
        "Tu prépares une excursion d'une journée sur une île. Écris un court e-mail à l'office de tourisme avec au moins quatre questions indirectes polies.",
        "Dear Sir or Madam, I'm planning a trip to Skomer next Saturday. Could you tell me what time the first boat leaves? I'd also like to know how much a return ticket costs. Do you know if we can see puffins at this time of year? Finally, I wonder whether there is a café on the island. Thank you very much for your help. Best wishes, Lisa",
        { minWords: 45, target: ["\\b(could you tell me|can you tell me|do you know|i wonder|i'd like to know|i would like to know)\\b"], targetLabel: "questions indirectes" },
      ),
    }),
    lesson({
      id: "pb-l2",
      title: "As Soon As We Arrived",
      titleFr: "Raconter : when, as soon as, until",
      tag: "time-clauses",
      objectives: [
        "Enchaîner les moments d'un récit avec when, as soon as, before, after, until",
        "Parler du futur après when / as soon as avec le présent (jamais will)",
        "Utiliser before / after + -ing",
      ],
      grammar: {
        title: "Time clauses",
        explanation:
          "Pour raconter de façon fluide, on relie deux actions avec un mot de temps : when (quand), as soon as (dès que), before (avant que), after (après que), until (jusqu'à ce que). Au passé, rien de spécial : As soon as we reached the cliffs, it started to rain. Le piège arrive au futur : après when, as soon as, before, after et until, l'anglais met le présent, là où le français met le futur. I'll call you when I arrive (et pas « when I will arrive »). Enfin, before et after peuvent être suivis d'un verbe en -ing quand le sujet est le même : After feeding the horses, I cleaned the tack.",
        rules: [
          { rule: "Récit au passé : as soon as / when + prétérit", example: "As soon as we reached the cliffs, it started to rain.", fr: "Dès que nous avons atteint les falaises, il s'est mis à pleuvoir." },
          { rule: "Futur : when / as soon as + PRÉSENT", example: "I'll text you as soon as I arrive.", fr: "Je t'enverrai un message dès que j'arriverai." },
          { rule: "until = jusqu'à ce que / jusqu'à", example: "We waited until the fog lifted.", fr: "Nous avons attendu que le brouillard se lève." },
          { rule: "before / after + -ing", example: "Always check the hooves before riding.", fr: "Vérifie toujours les sabots avant de monter." },
        ],
        pitfall:
          "« I'll call you when I will arrive » ❌ → « I'll call you when I arrive » ✅. Et « before to leave » ❌ → « before leaving » ✅ (jamais to après before ou after).",
      },
      vocab: ["as soon as", "until", "before", "after", "reach", "cliff", "fog", "disappear", "dolphin", "bay", "signal", "hostel"],
      text: {
        kind: "reading",
        title: "A day on the coast path",
        lines: [
          "We left the hostel before the sun came up. As soon as we reached the cliffs, the wind started to blow.",
          "We walked until we found a small café above the beach. After eating some Welsh cakes, we felt much better.",
          "When we got to the bay, Megan pointed at the water: dolphins! We watched them until they disappeared.",
          "I'll send you a photo as soon as I find a good signal. The hostel Wi-Fi is terrible!",
        ],
        translation: [
          "Nous avons quitté l'auberge avant le lever du soleil. Dès que nous avons atteint les falaises, le vent s'est mis à souffler.",
          "Nous avons marché jusqu'à trouver un petit café au-dessus de la plage. Après avoir mangé des gâteaux gallois, nous nous sentions beaucoup mieux.",
          "Quand nous sommes arrivés à la baie, Megan a montré l'eau du doigt : des dauphins ! Nous les avons regardés jusqu'à ce qu'ils disparaissent.",
          "Je t'enverrai une photo dès que j'aurai un bon réseau. Le Wi-Fi de l'auberge est affreux !",
        ],
        questions: [
          q("When did they leave the hostel?", ["Before the sun came up", "After lunch", "When it started to rain"], "« We left the hostel before the sun came up. »"),
          q("What happened as soon as they reached the cliffs?", ["The wind started to blow", "They saw dolphins", "They found a café"], "« As soon as we reached the cliffs, the wind started to blow. »"),
          q("How long did they watch the dolphins?", ["Until they disappeared", "For ten minutes", "Until the café closed"], "« We watched them until they disappeared. »"),
        ],
      },
      exercises: [
        mc("I'll call you when I ___ home.", ["get", "will get", "got", "getting"], "Futur après when → présent : when I get home."),
        mc("We waited ___ the rain stopped.", ["until", "by", "during", "for"], "until + sujet + verbe = jusqu'à ce que."),
        fill("As soon as the farrier ___ (arrive), I'll bring Come Back in.", ["arrives"], "Futur après as soon as → présent : the farrier arrives."),
        fill("Always check the hooves before ___ (ride).", ["riding"], "before + -ing quand le sujet ne change pas."),
        mc("Choose the correct sentence.", ["After she finished work, she went for a ride.", "After she will finish work, she went for a ride.", "After finish work, she went for a ride."], "Récit au passé : after + prétérit (ou after finishing)."),
        order("We stayed on the beach until the sun went down.", "Nous sommes restés sur la plage jusqu'au coucher du soleil.", "until + sujet + verbe au prétérit."),
        tr(
          "Je t'enverrai un message dès que j'arriverai.",
          ["I'll send you a message as soon as I arrive", "I will send you a message as soon as I arrive", "I'll text you as soon as I arrive", "I will text you as soon as I arrive", "I'll message you as soon as I arrive"],
          "dès que = as soon as, suivi du présent (I arrive), même si le français dit « j'arriverai ».",
        ),
        fix("I'll feed the horses when I will finish the lesson.", ["I'll feed the horses when I finish the lesson.", "I will feed the horses when I finish the lesson.", "I'll feed the horses when I've finished the lesson."], "Pas de will après when : when I finish."),
        fix("Wash your hands before to eat.", ["Wash your hands before eating.", "Wash your hands before you eat."], "before + -ing (ou before + sujet + verbe), jamais before to."),
        dict("As soon as we reached the cliffs, it started to rain.", "Dès que nous avons atteint les falaises, il s'est mis à pleuvoir."),
      ],
      speaking: [
        say("I'll call you as soon as I get home.", "Je t'appelle dès que je rentre."),
        say("We waited until the rain stopped.", "Nous avons attendu que la pluie s'arrête."),
        say("After riding, I always clean the tack.", "Après avoir monté, je nettoie toujours le matériel."),
      ],
      writing: write(
        "Tell the story of a busy day. Link the moments with when, as soon as, before, after and until.",
        "Raconte une journée chargée. Relie les moments avec when, as soon as, before, after et until.",
        "Yesterday was a busy day. As soon as I arrived at the yard, the phone rang: the farrier was early! Before he started, I brought the horses in from the field. After checking all the hooves, he had a cup of tea with us. Then I rode until it got dark. When I got home, I was so tired that I fell asleep on the sofa.",
        { minWords: 50, target: ["\\b(as soon as|until|before|after)\\b", "\\bwhen (i|we|he|she|they|it)\\b"], targetLabel: "when, as soon as, before, after, until" },
      ),
    }),
    lesson({
      id: "pb-l3",
      title: "I Went or I've Been?",
      titleFr: "Prétérit ou present perfect ?",
      tag: "past-vs-present-perfect",
      objectives: [
        "Choisir le prétérit pour un moment passé précis (yesterday, last week, ago, when…)",
        "Choisir le present perfect pour une expérience, un résultat ou une période pas finie",
        "Ne plus traduire automatiquement le passé composé par le present perfect",
      ],
      grammar: {
        title: "Past simple or present perfect?",
        explanation:
          "C'est le grand piège des francophones : le passé composé (« j'ai vu ») se traduit le plus souvent par le prétérit, pas par le present perfect. La question à se poser : est-ce qu'on parle d'un moment passé précis et terminé ? Si oui (yesterday, last week, in 2022, two days ago, when I was a child, ou toute question en When…?), c'est le prétérit : I saw him yesterday. Si le moment ne compte pas (une expérience de vie, un résultat visible maintenant) ou si la période n'est pas finie (today, this week, this year), c'est le present perfect : I've seen this film three times. I've ridden five horses today. Une conversation commence souvent au present perfect, puis passe au prétérit dès qu'on donne les détails : Have you ever been to Cornwall? — Yes, I went there in 2022.",
        rules: [
          { rule: "Moment précis et terminé → prétérit", example: "I visited St Ives last summer.", fr: "J'ai visité St Ives l'été dernier." },
          { rule: "Expérience, sans moment → present perfect", example: "I've visited St Ives twice.", fr: "J'ai visité St Ives deux fois." },
          { rule: "Période pas finie (today, this week) → present perfect", example: "I've ridden three horses today.", fr: "J'ai monté trois chevaux aujourd'hui." },
          { rule: "When…? → toujours le prétérit", example: "When did you arrive?", fr: "Quand es-tu arrivée ?" },
          { rule: "Question générale, puis détails au prétérit", example: "Have you ever been to Cornwall? — Yes, I went there in 2022.", fr: "Es-tu déjà allée en Cornouailles ? — Oui, j'y suis allée en 2022." },
        ],
        pitfall:
          "« I have seen him yesterday » ❌ → « I saw him yesterday » ✅. « When have you arrived? » ❌ → « When did you arrive? » ✅. Avec yesterday, ago, last… ou when, jamais de present perfect.",
      },
      vocab: ["ago", "already", "yet", "ever", "never", "since", "harbour", "surf", "gallery", "experience", "recently", "once"],
      text: {
        kind: "listening",
        title: "Meeting Ilsa in St Ives",
        lines: [
          "Ilsa: Have you ever been to St Ives before?",
          "Traveller: No, never. But I went to Cornwall once, when I was a child.",
          "Ilsa: Oh really? Where did you go?",
          "Traveller: To Newquay. We stayed there for a week and I learnt to surf. Well, I tried!",
          "Ilsa: Ha! I've lived here all my life and I've never surfed. When did you arrive this time?",
          "Traveller: Yesterday afternoon. I've already seen the harbour, but I haven't visited the gallery yet.",
        ],
        translation: [
          "Ilsa : Tu es déjà venue à St Ives ?",
          "Voyageuse : Non, jamais. Mais je suis allée une fois en Cornouailles, quand j'étais petite.",
          "Ilsa : Ah bon ? Tu étais allée où ?",
          "Voyageuse : À Newquay. On y est restés une semaine et j'ai appris à surfer. Enfin, j'ai essayé !",
          "Ilsa : Ha ! J'ai vécu ici toute ma vie et je n'ai jamais surfé. Tu es arrivée quand, cette fois ?",
          "Voyageuse : Hier après-midi. J'ai déjà vu le port, mais je n'ai pas encore visité la galerie.",
        ],
        questions: [
          q("Has the traveller been to St Ives before?", ["No, never", "Yes, once", "Yes, when she was a child"], "« Have you ever been to St Ives before? — No, never. »"),
          q("What did the traveller try to do in Newquay?", ["Learn to surf", "Learn to sail", "Visit a gallery"], "« I learnt to surf. Well, I tried! »"),
          q("What hasn't the traveller done yet?", ["Visit the gallery", "See the harbour", "Meet Ilsa"], "« I haven't visited the gallery yet. »"),
        ],
      },
      exercises: [
        mc("I ___ Come Back to the beach last Sunday.", ["took", "have taken", "have took", "take"], "last Sunday = moment précis → prétérit."),
        mc("___ you ever ___ a horse on the beach?", ["Have / ridden", "Did / ride", "Have / rode", "Did / ridden"], "ever, expérience de vie → present perfect : have + participe passé (ridden)."),
        fill("We ___ (arrive) in Cornwall two days ago.", ["arrived"], "ago → prétérit."),
        fill("I ___ (not / finish) the mucking out yet.", ["haven't finished", "have not finished"], "yet → present perfect."),
        mc("When ___ to Northern Ireland?", ["did you move", "have you moved", "you moved", "have you move"], "Question en When…? → prétérit."),
        fill("This week I ___ (ride) five different horses.", ["have ridden", "'ve ridden"], "this week n'est pas finie → present perfect."),
        order("I have never seen the sea so calm.", "Je n'ai jamais vu la mer aussi calme.", "never + present perfect : expérience de vie."),
        tr(
          "Je l'ai vue hier au marché.",
          ["I saw her yesterday at the market", "I saw her at the market yesterday", "I saw it yesterday at the market", "I saw it at the market yesterday"],
          "hier = moment précis → prétérit, même si le français dit « j'ai vu ».",
        ),
        fix("I have bought new boots last week.", ["I bought new boots last week."], "last week = moment précis → prétérit (bought)."),
        dict("Have you ever been to Cornwall?", "Es-tu déjà allée en Cornouailles ?"),
      ],
      speaking: [
        say("I've been to Belfast, but I haven't been to Cork yet.", "Je suis allée à Belfast, mais pas encore à Cork."),
        say("My friend moved to Cork last year.", "Mon amie a déménagé à Cork l'année dernière."),
        say("When did you start working with horses?", "Quand as-tu commencé à travailler avec les chevaux ?"),
      ],
      writing: write(
        "Write about your life with horses: some experiences you have had, and when exactly some of them happened.",
        "Écris sur ta vie avec les chevaux : des expériences que tu as vécues, et quand exactement certaines se sont passées.",
        "I've ridden horses since I was a child, and I've worked with a lot of different horses. I've never fallen off badly, but I've had a few surprises! I had my first riding lesson when I was eight, and I rode in my first competition three years later. This week I've already ridden five horses, but I haven't jumped yet.",
        { minWords: 50, target: ["\\b(ago|yesterday|last (week|year|month|summer|winter)|in (19|20)\\d\\d)\\b", "\\b(i've|i have) (never |already |just |ever |not )?\\w+"], targetLabel: "prétérit et present perfect" },
      ),
    }),
  ],
};

/** The stops that recommend bridge lessons, in the order to do them. */
export const BRIDGE_FOR: Record<string, string[]> = {
  wales: ["pb-l1", "pb-l2"],
  w2: ["pb-l3"],
};
