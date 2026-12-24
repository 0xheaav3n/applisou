/**
 * "Get Come Back ready": a grooming mini-game. Each step is a real instruction from a yard, in English;
 * the learner picks the right tool and uses it on the right part of the horse.
 * The routine follows ordinary practice (tie up, feet, curry comb, dandy brush, body brush, then the
 * finishing touches); the French notes give the reason behind each step.
 */

export type PartId = "head" | "forelock" | "mane" | "neck" | "back" | "body" | "legs" | "hooves" | "tail";
export type ToolId = "headcollar" | "hoof-pick" | "curry-comb" | "dandy-brush" | "body-brush" | "mane-comb" | "sponge" | "fly-spray" | "rug";

export const PARTS: Record<PartId, { en: string; fr: string; wordId: string }> = {
  head: { en: "his head", fr: "sa tête", wordId: "head" },
  forelock: { en: "his forelock", fr: "son toupet", wordId: "forelock" },
  mane: { en: "his mane", fr: "sa crinière", wordId: "mane" },
  neck: { en: "his neck", fr: "son encolure", wordId: "neck" },
  back: { en: "his back", fr: "son dos", wordId: "back" },
  body: { en: "his body", fr: "son corps", wordId: "coat" },
  legs: { en: "his legs", fr: "ses jambes", wordId: "leg" },
  hooves: { en: "his hooves", fr: "ses pieds (sabots)", wordId: "hoof" },
  tail: { en: "his tail", fr: "sa queue", wordId: "tail" },
};

export const TOOLS: Record<ToolId, { en: string; fr: string; wordId: string }> = {
  headcollar: { en: "headcollar", fr: "licol", wordId: "headcollar" },
  "hoof-pick": { en: "hoof pick", fr: "cure-pied", wordId: "hoof-pick" },
  "curry-comb": { en: "curry comb", fr: "étrille", wordId: "curry-comb" },
  "dandy-brush": { en: "dandy brush", fr: "bouchon (brosse dure)", wordId: "dandy-brush" },
  "body-brush": { en: "body brush", fr: "brosse douce", wordId: "body-brush" },
  "mane-comb": { en: "mane comb", fr: "peigne à crinière", wordId: "mane-comb" },
  sponge: { en: "sponge", fr: "éponge", wordId: "sponge" },
  "fly-spray": { en: "fly spray", fr: "spray anti-mouches", wordId: "fly-spray" },
  rug: { en: "rug", fr: "couverture", wordId: "rug" },
};

/** The order the tools sit in the grooming box (not the order they are used in). */
export const TOOL_ORDER: ToolId[] = ["body-brush", "hoof-pick", "rug", "curry-comb", "sponge", "headcollar", "mane-comb", "fly-spray", "dandy-brush"];

/** What changes on the horse once a step is done. */
export type Effect = "collar" | "hooves" | "curried" | "legs" | "shine" | "face" | "mane" | "tail" | "eyes" | "spray" | "rug";

export interface GroomStep {
  id: string;
  tool: ToolId;
  /** parts where the tool is accepted for this step */
  parts: PartId[];
  /** the instruction, as it would be said in a yard */
  say: string;
  fr: string;
  /** why it is done this way (shown after the step, in French) */
  why: string;
  effect: Effect;
}

export const STEPS: Record<string, GroomStep> = {
  collar: {
    id: "collar",
    tool: "headcollar",
    parts: ["head"],
    say: "Put his headcollar on and tie him up.",
    fr: "Mets-lui son licol et attache-le.",
    why: "On attache toujours le cheval avant de le panser, avec un nœud qui se défait d'un coup en cas de panique.",
    effect: "collar",
  },
  feet: {
    id: "feet",
    tool: "hoof-pick",
    parts: ["hooves"],
    say: "Pick out his hooves, from the heel to the toe.",
    fr: "Cure ses pieds, du talon vers la pince.",
    why: "On cure du talon vers la pince pour ne pas risquer de piquer la fourchette, la partie sensible du pied.",
    effect: "hooves",
  },
  curry: {
    id: "curry",
    tool: "curry-comb",
    parts: ["body", "neck", "back"],
    say: "Use the curry comb in small circles on his body.",
    fr: "Passe l'étrille en petits cercles sur son corps.",
    why: "L'étrille décolle la boue et les poils morts. Elle se passe sur les parties charnues, jamais sur la tête ni sur les jambes.",
    effect: "curried",
  },
  legs: {
    id: "legs",
    tool: "dandy-brush",
    parts: ["legs"],
    say: "Brush the dry mud off his legs with the dandy brush.",
    fr: "Enlève la boue sèche de ses jambes avec le bouchon.",
    why: "Le bouchon a des poils durs : parfait pour la boue sèche sur les jambes.",
    effect: "legs",
  },
  shine: {
    id: "shine",
    tool: "body-brush",
    parts: ["body", "neck", "back"],
    say: "Now go over his coat with the body brush to make it shine.",
    fr: "Passe maintenant la brosse douce sur sa robe pour la faire briller.",
    why: "La brosse douce enlève la poussière. On la nettoie souvent en la frottant sur l'étrille.",
    effect: "shine",
  },
  face: {
    id: "face",
    tool: "body-brush",
    parts: ["head"],
    say: "Gently brush his face with the body brush.",
    fr: "Brosse doucement sa tête avec la brosse douce.",
    why: "Sur la tête, on n'utilise que la brosse douce, en douceur et dans le sens du poil.",
    effect: "face",
  },
  mane: {
    id: "mane",
    tool: "mane-comb",
    parts: ["mane", "forelock"],
    say: "Comb out his mane and his forelock.",
    fr: "Peigne sa crinière et son toupet.",
    why: "On démêle la crinière par petites mèches, en partant du bas.",
    effect: "mane",
  },
  tail: {
    id: "tail",
    tool: "body-brush",
    parts: ["tail"],
    say: "Brush out his tail gently, a few hairs at a time.",
    fr: "Démêle doucement sa queue, quelques crins à la fois.",
    why: "Les crins de la queue repoussent lentement : on les démêle à la main ou à la brosse douce, pas au peigne qui les casse.",
    effect: "tail",
  },
  eyes: {
    id: "eyes",
    tool: "sponge",
    parts: ["head"],
    say: "Wipe his eyes and his nose with a damp sponge.",
    fr: "Nettoie ses yeux et ses naseaux avec une éponge humide.",
    why: "On garde une éponge pour les yeux et les naseaux, et une autre pour le dessous de la queue.",
    effect: "eyes",
  },
  spray: {
    id: "spray",
    tool: "fly-spray",
    parts: ["body", "legs", "neck", "back"],
    say: "It's warm today: put some fly spray on him before he goes out.",
    fr: "Il fait chaud aujourd'hui : mets-lui du spray anti-mouches avant qu'il sorte.",
    why: "Jamais de spray près des yeux : pour la tête, on en met sur un chiffon.",
    effect: "spray",
  },
  rug: {
    id: "rug",
    tool: "rug",
    parts: ["back", "body"],
    say: "It's cold tonight: put his rug on.",
    fr: "Il fait froid ce soir : mets-lui sa couverture.",
    why: "La couverture s'attache d'abord devant, puis les sangles du ventre, et on vérifie qu'elle ne frotte pas au garrot.",
    effect: "rug",
  },
};

/**
 * One grooming session: the core routine in order, two finishing touches picked at random, and the
 * last step chosen by the weather of the moment (fly spray by day, the rug in the evening).
 */
export function groomingSession(rand: () => number, evening: boolean): GroomStep[] {
  const extras = ["face", "mane", "tail", "eyes"];
  const picked: string[] = [];
  while (picked.length < 2) {
    const e = extras[Math.floor(rand() * extras.length)];
    if (!picked.includes(e)) picked.push(e);
  }
  picked.sort((a, b) => extras.indexOf(a) - extras.indexOf(b));
  return ["collar", "feet", "curry", "legs", "shine", ...picked, evening ? "rug" : "spray"].map((id) => STEPS[id]);
}
