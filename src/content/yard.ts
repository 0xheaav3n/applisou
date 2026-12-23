/**
 * "L'anglais de l'écurie": the English of a working yard in Ireland and the UK, grouped by moment of the day.
 * General stable-work English only: nothing here describes a real yard or real people.
 * Words come from the shared vocabulary (src/content/vocab, including vocab/yard.ts), so they join spaced review.
 */

export interface YardPhrase {
  en: string;
  fr: string;
  /** a short note in French: register, regional use, a trap for French speakers */
  note?: string;
}

export interface YardTheme {
  id: string;
  title: string;
  /** one line, French */
  subtitle: string;
  icon: string;
  words: string[];
  phrases: YardPhrase[];
}

export const YARD_THEMES: YardTheme[] = [
  {
    id: "morning",
    title: "Le matin à la cour",
    subtitle: "Curer, pailler, nourrir, balayer",
    icon: "sun",
    words: ["muck-out", "skip-out", "wheelbarrow", "muck-heap", "bedding", "shavings", "straw", "haynet", "hard-feed", "water-trough", "sweep-the-yard"],
    phrases: [
      { en: "Can you muck out the first three stables?", fr: "Tu peux curer les trois premiers box ?" },
      { en: "Just skip them out today, we did them yesterday.", fr: "Enlève juste les crottins aujourd'hui, on les a curés hier." },
      { en: "Put a bit more bedding down, he's been lying down a lot.", fr: "Remets un peu de litière, il se couche beaucoup." },
      { en: "Has everyone been fed?", fr: "Tout le monde a eu à manger ?", note: "« Everyone » parle ici des chevaux : c'est très courant à l'écurie." },
      { en: "Top up the water buckets before you go.", fr: "Remplis les seaux d'eau avant de partir.", note: "« Top up » : compléter, remettre à niveau." },
      { en: "The yard needs a sweep.", fr: "Il faut balayer la cour." },
    ],
  },
  {
    id: "field",
    title: "Au pré et retour",
    subtitle: "Licol, longe, couvertures",
    icon: "leaf",
    words: ["turn-a-horse-out", "bring-a-horse-in", "headcollar", "lead-rope", "tie-a-horse-up", "rug", "rug-up", "fly-spray", "field", "gate", "fence"],
    phrases: [
      { en: "They're going out in the bottom field today.", fr: "Ils vont au pré du bas aujourd'hui." },
      { en: "Can you bring the greys in? It's starting to rain.", fr: "Tu peux rentrer les gris ? Il commence à pleuvoir." },
      { en: "Close the gate behind you, please.", fr: "Ferme la barrière derrière toi, s'il te plaît." },
      { en: "Does he need a rug tonight?", fr: "Il lui faut une couverture ce soir ?" },
      { en: "Don't wrap the lead rope around your hand.", fr: "N'enroule pas la longe autour de ta main.", note: "Une consigne de sécurité que l'on entend partout." },
      { en: "Mind your feet, he's a bit fresh this morning.", fr: "Attention à tes pieds, il est un peu vif ce matin.", note: "« Mind » = fais attention à. « Fresh » pour un cheval : plein d'énergie, un peu excité." },
    ],
  },
  {
    id: "grooming",
    title: "Le pansage",
    subtitle: "Brosses, pieds, crinière",
    icon: "sparkle",
    words: ["curry-comb", "dandy-brush", "body-brush", "hoof-pick", "pick-out-a-horse-s-feet", "mane-comb", "brush", "mane", "tail", "hoof", "coat"],
    phrases: [
      { en: "Give him a quick brush before the lesson.", fr: "Donne-lui un coup de brosse avant la leçon." },
      { en: "Pick his feet out into the skip, not on the floor.", fr: "Cure ses pieds dans le seau à crottins, pas par terre.", note: "« Skip » est aussi le petit bac pour ramasser les crottins." },
      { en: "He doesn't like his ears being touched.", fr: "Il n'aime pas qu'on lui touche les oreilles." },
      { en: "Stand to the side, not right behind him.", fr: "Mets-toi sur le côté, pas juste derrière lui." },
      { en: "His coat is lovely and shiny.", fr: "Sa robe est bien brillante.", note: "« Lovely and… » : tournure très britannique et irlandaise pour « bien… »." },
      { en: "Can you hold him while I do his feet?", fr: "Tu peux le tenir pendant que je fais ses pieds ?" },
    ],
  },
  {
    id: "tack",
    title: "Seller et brider",
    subtitle: "Selle, sangle, étriers, mors",
    icon: "settings",
    words: ["tack-up", "untack", "girth", "saddle-pad", "stirrups", "reins", "bit", "clean-the-tack", "saddle", "bridle", "tack-room"],
    phrases: [
      { en: "Can you tack up the bay for the ten o'clock lesson?", fr: "Tu peux seller et brider le bai pour la leçon de dix heures ?" },
      { en: "Do the girth up slowly, he's a bit girthy.", fr: "Sangle doucement, il n'aime pas qu'on le sangle.", note: "« Girthy » : un cheval sensible au sanglage." },
      { en: "Check your girth again before you get on.", fr: "Revérifie ta sangle avant de monter." },
      { en: "Run the stirrups up when you lead him.", fr: "Remonte les étriers quand tu le mènes en main.", note: "On remonte les étriers pour qu'ils ne battent pas." },
      { en: "Hang the bridle up properly in the tack room.", fr: "Raccroche bien le filet dans la sellerie." },
      { en: "This saddle doesn't fit him any more.", fr: "Cette selle ne lui va plus." },
    ],
  },
  {
    id: "health",
    title: "Santé, véto et maréchal",
    subtitle: "Boiterie, coliques, ferrure",
    icon: "heart",
    words: ["vet", "lame", "sound", "lose-a-shoe", "colic", "swollen", "be-off-your-food", "wormer", "equine-dentist", "farrier", "injury"],
    phrases: [
      { en: "He's not himself today.", fr: "Il n'est pas comme d'habitude aujourd'hui." },
      { en: "I think he's lame on the front left.", fr: "Je crois qu'il boite de l'antérieur gauche." },
      { en: "There's some heat in that leg.", fr: "Cette jambe est chaude.", note: "La chaleur sur un membre est un signe à signaler." },
      { en: "He's lost a shoe, can you ring the farrier?", fr: "Il a perdu un fer, tu peux appeler le maréchal ?", note: "« Ring » = appeler au téléphone, très courant en Irlande et au Royaume-Uni." },
      { en: "He hasn't touched his breakfast.", fr: "Il n'a pas touché à son petit-déjeuner." },
      { en: "Keep an eye on him and tell me if anything changes.", fr: "Surveille-le et dis-moi si quelque chose change." },
    ],
  },
  {
    id: "riding",
    title: "À cheval",
    subtitle: "Carrière, allures, consignes",
    icon: "flag",
    words: ["riding-hat", "arena", "mount", "dismount", "canter", "gallop", "go-for-a-hack", "lunge", "warm-up", "cool-down", "trot", "livery"],
    phrases: [
      { en: "Walk on.", fr: "Au pas, en avant.", note: "La consigne de base, pour le cavalier comme pour le cheval." },
      { en: "Shorten your reins.", fr: "Raccourcis tes rênes." },
      { en: "Heels down, look up.", fr: "Talons bas, regarde devant toi." },
      { en: "Change the rein across the diagonal.", fr: "Change de main dans la diagonale.", note: "« Change the rein » = changer de main. Ce n'est pas « changer de rênes »." },
      { en: "Let him have a long rein to cool down.", fr: "Laisse-lui les rênes longues pour qu'il récupère." },
      { en: "That was grand, well done!", fr: "C'était très bien, bravo !", note: "« Grand » en Irlande : « bien, parfait », sans idée de taille." },
    ],
  },
];

export const YARD_THEME_BY_ID: Record<string, YardTheme> = Object.fromEntries(YARD_THEMES.map((t) => [t.id, t]));
