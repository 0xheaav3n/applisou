import { fill, mc, type Draft } from "@/content/builders";
import type { Exercise } from "@/content/schema";
import { exerciseStep, type Step } from "@/lib/engine/runs";
import { hashString, rng } from "@/lib/engine/random";
import type { AppState, Run } from "@/lib/state/types";

/**
 * Seasonal events: Christmas, St Patrick's Day and Halloween.
 * Each one opens for a few weeks a year with a short themed challenge (vocabulary and culture);
 * passing it once per year gives a hat that is only won this way, plus a few coins.
 * The facts shown are real traditions of the British Isles.
 */
export type EventId = "christmas" | "stpatrick" | "halloween";

export interface SeasonEvent {
  id: EventId;
  name: string;
  /** the day itself, as month/day */
  day: [number, number];
  /** opening window, as [month, day] pairs; may wrap over the new year */
  from: [number, number];
  to: [number, number];
  tagline: string;
  reward: { item: string; coins: number };
  /** look of the banner */
  colors: { from: string; to: string; ink: string; accent: string };
  facts: string[];
  questions: Draft[];
}

export const PASS_PERCENT = 60;

export const EVENTS: SeasonEvent[] = [
  {
    id: "christmas",
    name: "Noël",
    day: [12, 25],
    from: [12, 1],
    to: [1, 6],
    tagline: "Mince pies, crackers et chaussettes au coin du feu",
    reward: { item: "hat-santa", coins: 40 },
    colors: { from: "#7d1f1c", to: "#1f4a33", ink: "#fff8ea", accent: "#f4c55c" },
    facts: [
      "Le 26 décembre, c'est Boxing Day : un jour férié au Royaume-Uni. En Irlande, on l'appelle St Stephen's Day.",
      "Le Christmas cracker a été inventé par Tom Smith, un confiseur londonien, au milieu du XIXe siècle.",
      "En Irlande, on pose traditionnellement une bougie à la fenêtre le soir du 24 décembre, en signe d'accueil.",
    ],
    questions: [
      mc("« Le réveillon de Noël », le 24 décembre, se dit…", ["Christmas Eve", "Christmas Day", "Christmas Night", "Christmas Even"], "Christmas Eve = le 24 décembre. Christmas Day = le 25."),
      mc("Le 26 décembre, au Royaume-Uni, c'est…", ["Boxing Day", "Box Day", "Gift Day", "Second Christmas"], "Boxing Day est un jour férié au Royaume-Uni. En Irlande, c'est St Stephen's Day."),
      fill("We ___ the tree on the first weekend of December.", ["decorate"], "Avec we, le verbe ne prend pas de -s : we decorate.", { bank: ["decorate", "decorates", "decorating"], translation: "Nous décorons le sapin le premier week-end de décembre." }),
      mc("Les chaussettes accrochées à la cheminée pour les cadeaux s'appellent…", ["stockings", "socks of Christmas", "boots", "pockets"], "Christmas stockings : on les remplit de petits cadeaux pour le matin du 25."),
      mc("Un Christmas cracker, c'est…", ["un tube en carton qui claque quand on le tire à deux", "un biscuit salé", "un petit feu d'artifice", "une carte de vœux"], "Il cache une couronne en papier, une blague et un petit cadeau."),
      fill("Merry Christmas and a Happy New ___!", ["Year"], "Happy New Year : bonne année.", { bank: ["Year", "Day", "Time"] }),
      mc("Choisis la phrase correcte :", ["What did you get for Christmas?", "What did you got for Christmas?", "What you got for Christmas?", "What did you getting for Christmas?"], "Après did, le verbe reste à la forme de base : What did you get…?"),
      mc("« Le gui », sous lequel on s'embrasse, se dit…", ["mistletoe", "holly", "ivy", "pine"], "holly = le houx, ivy = le lierre, pine = le pin."),
    ],
  },
  {
    id: "stpatrick",
    name: "Saint-Patrick",
    day: [3, 17],
    from: [3, 10],
    to: [3, 24],
    tagline: "Du vert, des fanfares et des trèfles partout",
    reward: { item: "hat-shamrock", coins: 40 },
    colors: { from: "#1f6b3f", to: "#0f3d2a", ink: "#f3fbef", accent: "#f4b73c" },
    facts: [
      "Le 17 mars est un jour férié en Irlande et en Irlande du Nord.",
      "Depuis 1962, Chicago colore sa rivière en vert pour la Saint-Patrick.",
      "Le trèfle (shamrock) est associé à saint Patrick : selon la tradition, il s'en servait pour expliquer la Trinité.",
    ],
    questions: [
      mc("La Saint-Patrick, c'est le…", ["17th of March", "17th of May", "7th of March", "27th of March"], "St Patrick's Day : le 17 mars."),
      mc("Le trèfle, symbole de l'Irlande, se dit…", ["shamrock", "thistle", "daffodil", "rose"], "thistle (le chardon) est l'emblème de l'Écosse, daffodil (la jonquille) celui du pays de Galles, la rose celui de l'Angleterre."),
      mc("Saint Patrick est le saint patron de…", ["Ireland", "Scotland", "Wales", "England"], "Scotland : St Andrew. Wales : St David. England : St George."),
      fill("People ___ green on St Patrick's Day.", ["wear"], "People est un pluriel : people wear, sans -s.", { bank: ["wear", "wears", "wearing"], translation: "Les gens portent du vert le jour de la Saint-Patrick." }),
      mc("« Une fanfare » dans le défilé se dit…", ["a marching band", "a walking music", "a parade orchestra", "a band marching"], "a parade = un défilé ; a marching band = une fanfare qui défile."),
      mc("Depuis 1962, cette ville colore sa rivière en vert pour la Saint-Patrick :", ["Chicago", "London", "Sydney", "Paris"], "La Chicago River devient verte chaque année, autour du 17 mars."),
      mc("Choisis la phrase correcte :", ["There is a parade in the city centre.", "There are a parade in the city centre.", "It has a parade in the city centre.", "There is parade in the city centre."], "There is + un nom au singulier, avec son article : There is a parade."),
      fill("Happy St Patrick's ___!", ["Day"], "On souhaite « Happy St Patrick's Day! ». On entend aussi « Happy Paddy's Day! » en Irlande.", { bank: ["Day", "Night", "Year"] }),
    ],
  },
  {
    id: "halloween",
    name: "Halloween",
    day: [10, 31],
    from: [10, 20],
    to: [11, 3],
    tagline: "Navets sculptés, barmbrack et frissons irlandais",
    reward: { item: "hat-witch", coins: 40 },
    colors: { from: "#3a2350", to: "#1b1426", ink: "#fbf1ff", accent: "#f08a3c" },
    facts: [
      "Halloween vient de Samhain, une fête celtique qui marquait la fin de l'été et le début de l'hiver.",
      "En Irlande, on sculptait des lanternes dans des navets bien avant d'utiliser des citrouilles.",
      "Le barmbrack, un pain aux fruits irlandais, cache une bague : selon la tradition, celui ou celle qui la trouve se mariera bientôt.",
    ],
    questions: [
      mc("« Une citrouille » se dit…", ["a pumpkin", "a turnip", "a carrot", "a lantern"], "turnip = le navet, lantern = la lanterne."),
      mc("En Irlande, avant les citrouilles, on sculptait des lanternes dans…", ["des navets (turnips)", "des pommes", "des melons", "des pastèques"], "Les citrouilles sont arrivées plus tard, avec la tradition américaine."),
      mc("Halloween vient d'une ancienne fête celtique appelée…", ["Samhain", "Beltane", "Easter", "Yule"], "Beltane, l'autre grande fête celtique, se fête au début du mois de mai."),
      fill("Children go from door to door and say: « Trick or ___! »", ["treat"], "Trick or treat : une farce ou une friandise !", { bank: ["treat", "trick", "sweet"] }),
      mc("« Effrayant » se dit…", ["scary", "scared", "scare", "scarry"], "scary = qui fait peur ; scared = qui a peur."),
      mc("Le barmbrack, pain irlandais d'Halloween, cache traditionnellement…", ["une bague", "une plume", "un clou", "une perle"], "Celui ou celle qui trouve la bague se mariera bientôt, dit la tradition."),
      mc("« Une sorcière » se dit…", ["a witch", "a which", "a wizard", "a ghost"], "wizard = un sorcier, ghost = un fantôme. Et which veut dire « lequel »."),
      mc("Choisis la phrase correcte :", ["I'm scared of spiders.", "I'm scary of spiders.", "I scare of spiders.", "I'm scared from spiders."], "On dit be scared of : avoir peur de."),
    ],
  },
];

export const EVENT_BY_ID: Record<EventId, SeasonEvent> = Object.fromEntries(EVENTS.map((e) => [e.id, e])) as Record<EventId, SeasonEvent>;

const md = (d: Date) => (d.getMonth() + 1) * 100 + d.getDate();
const num = ([m, d]: [number, number]) => m * 100 + d;

/** Whether the event's window contains this date. */
export function isOpen(e: SeasonEvent, date = new Date()): boolean {
  const t = md(date);
  const a = num(e.from);
  const b = num(e.to);
  return a <= b ? t >= a && t <= b : t >= a || t <= b;
}

/** The edition of an event a date belongs to, e.g. "christmas-2026" (early January counts with the previous December). */
export function editionKey(e: SeasonEvent, date = new Date()): string {
  const y = date.getFullYear();
  const wraps = num(e.from) > num(e.to);
  return `${e.id}-${wraps && md(date) <= num(e.to) ? y - 1 : y}`;
}

/** The event open today, if any. */
export function activeEvent(date = new Date()): SeasonEvent | null {
  return EVENTS.find((e) => isOpen(e, date)) ?? null;
}

const DAY = 86_400_000;
function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** Whole days until the event's day (0 on the day, negative after it). */
export function daysUntil(e: SeasonEvent, date = new Date()): number {
  const k = editionKey(e, date);
  const year = Number(k.slice(k.lastIndexOf("-") + 1));
  const target = new Date(year, e.day[0] - 1, e.day[1]).getTime();
  return Math.round((target - startOfDay(date)) / DAY);
}

/** The next event that opens within `within` days, for a teaser. */
export function upcomingEvent(date = new Date(), within = 21): { event: SeasonEvent; days: number } | null {
  let best: { event: SeasonEvent; days: number } | null = null;
  for (const e of EVENTS) {
    if (isOpen(e, date)) continue;
    let open = new Date(date.getFullYear(), e.from[0] - 1, e.from[1]).getTime();
    if (open < startOfDay(date)) open = new Date(date.getFullYear() + 1, e.from[0] - 1, e.from[1]).getTime();
    const days = Math.round((open - startOfDay(date)) / DAY);
    if (days <= within && (!best || days < best.days)) best = { event: e, days };
  }
  return best;
}

export function eventRecord(s: AppState, e: SeasonEvent, date = new Date()) {
  return s.events?.[editionKey(e, date)];
}

export function buildEventRun(e: SeasonEvent, date = new Date(), seed = Date.now()): Run {
  const key = `event:${editionKey(e, date)}`;
  const rand = rng(hashString(key) ^ seed);
  const steps: Step[] = e.questions.map((q, i) => exerciseStep({ ...q, id: `${key}#${i}`, skill: "vocabulary" } as Exercise, rand, `${key}#${i}`));
  const now = Date.now();
  return { key, kind: "practice", refId: e.id, steps, index: 0, results: [], startedAt: now, updatedAt: now };
}

/**
 * Records a finished challenge. The first pass of an edition gives the event hat (once for good)
 * and the coins; later tries only keep the best score.
 */
export function completeEvent(s: AppState, e: SeasonEvent, percent: number, date = new Date()): { passed: boolean; firstPass: boolean; item: string | null; coins: number } {
  const key = editionKey(e, date);
  const prev = s.events[key];
  const passed = percent >= PASS_PERCENT;
  const firstPass = passed && !prev?.passed;
  s.events[key] = { passed: passed || !!prev?.passed, best: Math.max(prev?.best ?? 0, percent) };
  let item: string | null = null;
  let coins = 0;
  if (firstPass) {
    coins = e.reward.coins;
    s.coins += coins;
    if (!s.inventory.owned.includes(e.reward.item)) {
      s.inventory.owned.push(e.reward.item);
      item = e.reward.item;
    }
  }
  return { passed, firstPass, item, coins };
}
