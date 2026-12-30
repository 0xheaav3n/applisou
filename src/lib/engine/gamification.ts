import type { AppState, DayStats } from "@/lib/state/types";
import { LESSONS } from "@/content";
import { masteryOf } from "./srs";
import { hashString, rng, shuffle, todayKey, weekKey } from "./random";

/* ------------------------------------------------------------------ */
/* Levels                                                              */
/* ------------------------------------------------------------------ */

/** cumulative XP needed to reach level n (level 1 = 0) */
export function xpForLevel(n: number): number {
  return 50 * (n - 1) * n;
}

export function levelInfo(xp: number) {
  let level = 1;
  while (xpForLevel(level + 1) <= xp) level++;
  const base = xpForLevel(level);
  const next = xpForLevel(level + 1);
  return { level, current: xp - base, needed: next - base, progress: (xp - base) / (next - base) };
}

export type CompanionStage = 1 | 2 | 3 | 4 | 5;
export const STAGE_NAMES: Record<CompanionStage, string> = {
  1: "Poulain",
  2: "Jeune cheval",
  3: "Cheval fleuri",
  4: "Cheval voyageur",
  5: "Cheval légendaire",
};
export function companionStage(level: number): CompanionStage {
  if (level >= 25) return 5;
  if (level >= 15) return 4;
  if (level >= 10) return 3;
  if (level >= 5) return 2;
  return 1;
}
export function nextStageLevel(level: number): number | null {
  for (const l of [5, 10, 15, 25]) if (level < l) return l;
  return null;
}

/* ------------------------------------------------------------------ */
/* Wardrobe items                                                      */
/* ------------------------------------------------------------------ */

export type Slot = "hat" | "outfit" | "accessory" | "backpack" | "held";
export const SLOT_LABELS: Record<Slot, string> = {
  hat: "Chapeaux",
  outfit: "Tenues",
  accessory: "Accessoires",
  backpack: "Sacs",
  held: "Objets",
};

export type Unlock =
  | { type: "default" }
  | { type: "coins"; cost: number }
  | { type: "achievement"; id: string }
  | { type: "level"; level: number }
  | { type: "seasonal"; months: number[]; label: string }
  | { type: "event"; label: string };

export interface Item {
  id: string;
  slot: Slot;
  name: string;
  description: string;
  unlock: Unlock;
}

export const ITEMS: Item[] = [
  { id: "outfit-traveller", slot: "outfit", name: "Cape de voyage", description: "La tenue de départ de tout aventurier.", unlock: { type: "default" } },
  { id: "outfit-raincoat", slot: "outfit", name: "Ciré jaune", description: "Parfait pour les tempêtes de Cornouailles.", unlock: { type: "coins", cost: 120 } },
  { id: "outfit-sailor", slot: "outfit", name: "Marinière", description: "Rayée, élégante, prête à naviguer.", unlock: { type: "level", level: 8 } },
  { id: "outfit-scholar", slot: "outfit", name: "Robe d'érudit", description: "Pour les longues soirées de lecture.", unlock: { type: "achievement", id: "words-250" } },
  { id: "outfit-knight", slot: "outfit", name: "Costume de chevalier", description: "Pour défiler à Mardi Gras.", unlock: { type: "achievement", id: "boss-w4" } },
  { id: "outfit-sweater", slot: "outfit", name: "Pull de Noël", description: "Doux, chaud, un peu kitsch.", unlock: { type: "seasonal", months: [12, 1], label: "Hiver" } },
  { id: "outfit-riding", slot: "outfit", name: "Veste de concours", description: "La tenue des grands jours de concours hippique, cravate blanche comprise.", unlock: { type: "level", level: 6 } },
  { id: "outfit-jockey", slot: "outfit", name: "Casaque de jockey", description: "Orange et vert, pour un tour de piste au galop.", unlock: { type: "coins", cost: 150 } },
  { id: "outfit-overalls", slot: "outfit", name: "Salopette de chantier", description: "Solide comme un rivet du chantier naval de Belfast.", unlock: { type: "coins", cost: 120 } },
  { id: "outfit-aran", slot: "outfit", name: "Pull d'Aran", description: "Les torsades des pulls tricotés sur les îles d'Aran.", unlock: { type: "coins", cost: 140 } },
  { id: "outfit-rugby", slot: "outfit", name: "Maillot de rugby", description: "Rouge comme celui du pays de Galles. Numéro 10, évidemment.", unlock: { type: "coins", cost: 110 } },
  { id: "outfit-wetsuit", slot: "outfit", name: "Combinaison de surf", description: "Pour les vagues fraîches des Cornouailles.", unlock: { type: "coins", cost: 160 } },
  { id: "outfit-guard", slot: "outfit", name: "Tunique de garde royal", description: "Rouge écarlate et boutons dorés, comme devant Buckingham Palace.", unlock: { type: "coins", cost: 220 } },
  { id: "outfit-detective", slot: "outfit", name: "Imperméable de détective", description: "Pour mener l'enquête dans le brouillard londonien.", unlock: { type: "coins", cost: 170 } },
  { id: "outfit-kilt", slot: "outfit", name: "Kilt écossais", description: "Avec sa sacoche en cuir, le sporran.", unlock: { type: "coins", cost: 200 } },
  { id: "outfit-jazz", slot: "outfit", name: "Veste de jazz à paillettes", description: "Pour briller sur scène à La Nouvelle-Orléans.", unlock: { type: "coins", cost: 180 } },
  { id: "outfit-hawaii", slot: "outfit", name: "Chemise à fleurs", description: "L'été californien, en version très fleurie.", unlock: { type: "coins", cost: 90 } },
  { id: "outfit-chef", slot: "outfit", name: "Veste de chef", description: "Pour un fish and chips maison.", unlock: { type: "coins", cost: 120 } },
  { id: "outfit-firefighter", slot: "outfit", name: "Tenue de pompier", description: "Bandes réfléchissantes et bottes, prêt à intervenir.", unlock: { type: "coins", cost: 200 } },
  { id: "outfit-pirate", slot: "outfit", name: "Tenue de pirate", description: "Gilet de cuir et ceinture rouge, cap sur l'aventure.", unlock: { type: "coins", cost: 200 } },
  { id: "outfit-astronaut", slot: "outfit", name: "Combinaison d'astronaute", description: "Objectif : la Lune, ou au moins le C1.", unlock: { type: "coins", cost: 300 } },
  { id: "outfit-dino", slot: "outfit", name: "Costume de dinosaure", description: "Avec la queue. En anglais, il fait « roar ».", unlock: { type: "coins", cost: 260 } },
  { id: "outfit-pyjama", slot: "outfit", name: "Pyjama étoilé", description: "Pour les révisions du soir.", unlock: { type: "level", level: 4 } },
  { id: "outfit-spaceknight", slot: "outfit", name: "Robe de chevalier des étoiles", description: "Tunique, ceinture et grande cape de bure. La patience est sa force.", unlock: { type: "coins", cost: 260 } },
  { id: "outfit-darkknight", slot: "outfit", name: "Armure de minuit", description: "Acier bleu nuit, étoile d'argent et cape semée d'étoiles.", unlock: { type: "coins", cost: 320 } },
  { id: "outfit-icequeen", slot: "outfit", name: "Robe de la reine des neiges", description: "Une robe de glace et une cape qui scintille. Le froid ne la dérange pas.", unlock: { type: "coins", cost: 300 } },
  { id: "outfit-spaceranger", slot: "outfit", name: "Combinaison de pilote d'étoiles", description: "Une traînée de comète, deux petits réacteurs : direction les étoiles.", unlock: { type: "coins", cost: 280 } },
  { id: "outfit-sheriff", slot: "outfit", name: "Tenue de shérif", description: "Chemise à carreaux, gilet de cuir et étoile dorée.", unlock: { type: "coins", cost: 180 } },
  { id: "outfit-hero", slot: "outfit", name: "Costume de super-héros", description: "Cape rouge et emblème « CB ». Super-pouvoir : ne jamais abandonner.", unlock: { type: "level", level: 10 } },
  { id: "outfit-corsair", slot: "outfit", name: "Manteau de capitaine corsaire", description: "Long manteau, ceinture rouge et quelques perles. Un peu désordonné, très élégant.", unlock: { type: "coins", cost: 240 } },
  { id: "outfit-wizard", slot: "outfit", name: "Robe d'élève sorcier", description: "Robe noire et cravate aux couleurs du voyage.", unlock: { type: "coins", cost: 220 } },
  { id: "outfit-robot", slot: "outfit", name: "Carcasse de petit robot", description: "Un peu rouillée, mais le cœur brille toujours.", unlock: { type: "coins", cost: 200 } },
  { id: "outfit-mermaid", slot: "outfit", name: "Queue de sirène", description: "Écailles turquoise et coquillages. Parfait pour la mer d'Irlande.", unlock: { type: "coins", cost: 260 } },
  { id: "outfit-pumpkin", slot: "outfit", name: "Costume de citrouille", description: "Disponible en octobre.", unlock: { type: "seasonal", months: [10], label: "Halloween" } },

  { id: "hat-flatcap", slot: "hat", name: "Casquette de Belfast", description: "Une casquette en tweed, offerte par le contremaître du chantier naval.", unlock: { type: "achievement", id: "boss-belfast" } },
  { id: "hat-beanie", slot: "hat", name: "Bonnet tricoté", description: "Chaud et confortable.", unlock: { type: "coins", cost: 60 } },
  { id: "hat-explorer", slot: "hat", name: "Chapeau d'explorateur", description: "Offert par le conteur de Doolin, pour la route.", unlock: { type: "achievement", id: "boss-w1" } },
  { id: "hat-captain", slot: "hat", name: "Casquette de capitaine", description: "Offerte par la gardienne du phare de Godrevy.", unlock: { type: "achievement", id: "boss-w2" } },
  { id: "hat-flower", slot: "hat", name: "Couronne de fleurs", description: "Pour une semaine d'efforts réguliers.", unlock: { type: "achievement", id: "streak-7" } },
  { id: "hat-wizard", slot: "hat", name: "Chapeau de mage", description: "Un peu de magie linguistique.", unlock: { type: "coins", cost: 250 } },
  { id: "hat-ranger", slot: "hat", name: "Capuche de pluie", description: "Indispensable sous la bruine de Londres.", unlock: { type: "achievement", id: "boss-w3" } },
  { id: "hat-crown", slot: "hat", name: "Couronne de Mardi Gras", description: "Réservée aux grands orateurs.", unlock: { type: "achievement", id: "lessons-all" } },
  { id: "hat-graduate", slot: "hat", name: "Toque de diplômé", description: "Le voyage accompli.", unlock: { type: "achievement", id: "boss-w5" } },
  { id: "hat-snow", slot: "hat", name: "Bonnet à pompon", description: "Disponible en hiver.", unlock: { type: "seasonal", months: [12, 1, 2], label: "Hiver" } },
  { id: "hat-santa", slot: "hat", name: "Bonnet de Père Noël", description: "Gagné au défi de Noël.", unlock: { type: "event", label: "Défi de Noël" } },
  { id: "hat-shamrock", slot: "hat", name: "Chapeau de la Saint-Patrick", description: "Vert, avec un trèfle à la boucle. Gagné au défi de la Saint-Patrick.", unlock: { type: "event", label: "Défi de la Saint-Patrick" } },
  { id: "hat-witch", slot: "hat", name: "Chapeau de sorcière", description: "Avec une petite chauve-souris. Gagné au défi d'Halloween.", unlock: { type: "event", label: "Défi d'Halloween" } },
  { id: "hat-straw", slot: "hat", name: "Chapeau de paille", description: "Disponible en été.", unlock: { type: "seasonal", months: [6, 7, 8], label: "Été" } },
  { id: "hat-jockey", slot: "hat", name: "Bombe de jockey", description: "Assortie à la casaque, pompon compris.", unlock: { type: "coins", cost: 100 } },
  { id: "hat-bearskin", slot: "hat", name: "Bonnet à poil", description: "Très haut, très noir, très sérieux.", unlock: { type: "coins", cost: 180 } },
  { id: "hat-hood", slot: "hat", name: "Capuche de bure", description: "Assortie à la robe de chevalier des étoiles.", unlock: { type: "coins", cost: 120 } },
  { id: "hat-darkhelm", slot: "hat", name: "Heaume de minuit", description: "Bleu nuit, plumet violet et étoile d'argent sur le front.", unlock: { type: "coins", cost: 220 } },
  { id: "hat-tiara", slot: "hat", name: "Diadème de glace", description: "Des cristaux qui ne fondent jamais.", unlock: { type: "coins", cost: 160 } },
  { id: "hat-cowboy", slot: "hat", name: "Chapeau de shérif", description: "Large bord et petite étoile.", unlock: { type: "coins", cost: 130 } },
  { id: "hat-heromask", slot: "hat", name: "Masque de héros", description: "Personne ne reconnaîtra Come Back. Enfin, presque.", unlock: { type: "level", level: 10 } },
  { id: "hat-bandana", slot: "hat", name: "Bandana de capitaine", description: "Avec des perles dans la crinière.", unlock: { type: "coins", cost: 110 } },
  { id: "hat-antenna", slot: "hat", name: "Antennes de robot", description: "Elles clignotent quand Come Back réfléchit.", unlock: { type: "coins", cost: 100 } },
  { id: "hat-shells", slot: "hat", name: "Couronne de coquillages", description: "Ramassés sur une plage du comté de Down, pas loin de Gilford.", unlock: { type: "achievement", id: "boss-gilford" } },
  { id: "hat-deerstalker", slot: "hat", name: "Casquette de détective", description: "Deux visières et des rabats noués sur le dessus.", unlock: { type: "coins", cost: 110 } },
  { id: "hat-chef", slot: "hat", name: "Toque de chef", description: "Bien gonflée, comme un soufflé réussi.", unlock: { type: "coins", cost: 90 } },
  { id: "hat-fire", slot: "hat", name: "Casque de pompier", description: "Avec son insigne doré.", unlock: { type: "coins", cost: 150 } },
  { id: "hat-pirate", slot: "hat", name: "Tricorne de pirate", description: "Plume rouge et galon doré.", unlock: { type: "coins", cost: 150 } },
  { id: "hat-astro", slot: "hat", name: "Casque d'astronaute", description: "Une bulle de verre pour parler anglais dans l'espace.", unlock: { type: "coins", cost: 250 } },
  { id: "hat-dino", slot: "hat", name: "Capuche de dinosaure", description: "Des piquants et deux gros yeux.", unlock: { type: "coins", cost: 160 } },
  { id: "hat-nightcap", slot: "hat", name: "Bonnet de nuit", description: "Assorti au pyjama, avec son pompon.", unlock: { type: "level", level: 4 } },

  { id: "acc-bridle", slot: "accessory", name: "Filet de Come Back", description: "Son filet de cuir, celui de son box en Bretagne, là où tout commence.", unlock: { type: "achievement", id: "boss-bretagne" } },
  { id: "acc-tartan", slot: "accessory", name: "Écharpe en tartan", description: "Rapportée des Highlands, pour les vents du Nord.", unlock: { type: "achievement", id: "boss-scotland" } },
  { id: "acc-scarf", slot: "accessory", name: "Écharpe rouge", description: "Pour les matins froids.", unlock: { type: "coins", cost: 80 } },
  { id: "acc-glasses", slot: "accessory", name: "Lunettes rondes", description: "Pour un regard d'expert sur les mots.", unlock: { type: "achievement", id: "words-100" } },
  { id: "acc-headphones", slot: "accessory", name: "Casque audio", description: "Pour les oreilles attentives.", unlock: { type: "achievement", id: "listening-25" } },
  { id: "acc-bowtie", slot: "accessory", name: "Nœud papillon", description: "Distingué, en toutes circonstances.", unlock: { type: "coins", cost: 90 } },
  { id: "acc-medal", slot: "accessory", name: "Médaille du mérite", description: "Pour 100 mots maîtrisés.", unlock: { type: "achievement", id: "mastered-100" } },

  { id: "bag-satchel", slot: "backpack", name: "Besace en cuir", description: "Achetée à l'English Market de Cork. Contient au moins trois dictionnaires.", unlock: { type: "achievement", id: "boss-cork" } },
  { id: "bag-explorer", slot: "backpack", name: "Sac d'explorateur", description: "Pour les longues routes.", unlock: { type: "achievement", id: "lessons-10" } },
  { id: "bag-scroll", slot: "backpack", name: "Carquois à parchemins", description: "Pour les écrivains assidus.", unlock: { type: "achievement", id: "writing-10" } },

  { id: "held-daffodil", slot: "held", name: "Jonquille", description: "La fleur du pays de Galles, cueillie près de St Davids.", unlock: { type: "achievement", id: "boss-wales" } },
  { id: "held-lantern", slot: "held", name: "Lanterne", description: "Allumée lors de ta première leçon.", unlock: { type: "achievement", id: "first-lesson" } },
  { id: "held-book", slot: "held", name: "Petit carnet", description: "Pour noter tes 50 premiers mots.", unlock: { type: "achievement", id: "words-50" } },
  { id: "held-mug", slot: "held", name: "Tasse de thé", description: "Very British.", unlock: { type: "coins", cost: 40 } },
  { id: "held-umbrella", slot: "held", name: "Parapluie", description: "Indispensable à Londres.", unlock: { type: "coins", cost: 70 } },
  { id: "held-telescope", slot: "held", name: "Longue-vue", description: "Pour voir loin, jusqu'au C1.", unlock: { type: "coins", cost: 200 } },
  { id: "held-quill", slot: "held", name: "Plume", description: "Pour les beaux textes.", unlock: { type: "achievement", id: "perfect-writing" } },
  { id: "held-star", slot: "held", name: "Étoile dorée", description: "Rapportée de Californie, au bout du voyage.", unlock: { type: "achievement", id: "boss-w5" } },
  { id: "held-saber", slot: "held", name: "Épée de cristal bleu", description: "Sa lame de cristal brille doucement. Garde en fer à cheval.", unlock: { type: "coins", cost: 200 } },
  { id: "held-redsaber", slot: "held", name: "Épée de cristal rouge", description: "Un cristal couleur de braise, une garde en fer à cheval.", unlock: { type: "coins", cost: 200 } },
  { id: "held-wand", slot: "held", name: "Baguette magique", description: "Elle fait des étincelles à chaque bonne réponse.", unlock: { type: "coins", cost: 150 } },
  { id: "held-mic", slot: "held", name: "Micro", description: "Pour 25 exercices d'expression orale.", unlock: { type: "achievement", id: "speaking-25" } },
  // Three adventure looks: the postwoman of the hills, the keeper of the heath, the aviator
  { id: "hat-postman", slot: "hat", name: "Casquette de factrice", description: "Pour porter le courrier de colline en colline.", unlock: { type: "coins", cost: 160 } },
  { id: "outfit-postman", slot: "outfit", name: "Pèlerine de factrice", description: "Une petite cape bleue qui ne craint pas la pluie.", unlock: { type: "coins", cost: 220 } },
  { id: "bag-mail", slot: "backpack", name: "Sacoche à lettres", description: "Pleine de cartes postales à distribuer.", unlock: { type: "coins", cost: 180 } },
  { id: "held-letter", slot: "held", name: "Lettre cachetée", description: "Un mot en anglais, scellé à la cire rouge.", unlock: { type: "coins", cost: 90 } },
  { id: "hat-heath", slot: "hat", name: "Chapeau de la lande", description: "En feutre, avec un brin de bruyère.", unlock: { type: "coins", cost: 170 } },
  { id: "outfit-heathvest", slot: "outfit", name: "Gilet de mousse", description: "Tricoté vert mousse, boutons en forme de gland.", unlock: { type: "coins", cost: 210 } },
  { id: "held-compass", slot: "held", name: "Boussole de randonnée", description: "Pour ne jamais perdre le nord.", unlock: { type: "coins", cost: 120 } },
  { id: "held-syrup", slot: "held", name: "Sirop de carotte", description: "Le remontant préféré de Come Back.", unlock: { type: "coins", cost: 80 } },
  { id: "hat-aviator", slot: "hat", name: "Bonnet d'aviatrice", description: "Cuir doux et grosses lunettes de vol.", unlock: { type: "coins", cost: 190 } },
  { id: "outfit-aviator", slot: "outfit", name: "Blouson d'aviatrice", description: "Cuir brun et col en mouton, pour voler au chaud.", unlock: { type: "coins", cost: 260 } },
  { id: "acc-moustache", slot: "accessory", name: "Moustache en guidon", description: "Bien cirée, pour les grandes occasions.", unlock: { type: "coins", cost: 100 } },
  { id: "held-kite", slot: "held", name: "Cerf-volant", description: "Il danse au vent des falaises.", unlock: { type: "coins", cost: 140 } },
];
export const ITEM_BY_ID: Record<string, Item> = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

export function isSeasonActive(u: Unlock, date = new Date()): boolean {
  return u.type === "seasonal" && u.months.includes(date.getMonth() + 1);
}

export function itemAvailability(item: Item, state: AppState, date = new Date()): { owned: boolean; available: boolean; reason: string } {
  const owned = state.inventory.owned.includes(item.id);
  const u = item.unlock;
  switch (u.type) {
    case "default":
      return { owned: true, available: true, reason: "Offert" };
    case "coins": {
      if (owned) return { owned, available: false, reason: "" };
      if (!inTodayShop(item.id, state, date)) return { owned, available: false, reason: "Pas en boutique aujourd'hui" };
      const price = shopPrice(item, state, date);
      return { owned, available: state.coins >= price, reason: `${price} pièces` };
    }
    case "achievement": {
      const ach = ACHIEVEMENT_BY_ID[u.id];
      return { owned, available: false, reason: `Succès : ${ach?.title ?? u.id}` };
    }
    case "level":
      return { owned, available: !owned && levelInfo(state.xp).level >= u.level, reason: `Niveau ${u.level}` };
    case "seasonal":
      return { owned, available: !owned && isSeasonActive(u, date), reason: `Saison : ${u.label}` };
    case "event":
      return { owned, available: false, reason: u.label };
  }
}

/* ------------------------------------------------------------------ */
/* Daily shop                                                          */
/* ------------------------------------------------------------------ */

export const SHOP_SIZE = 6;
export const DEAL_DISCOUNT = 0.3;

function shopToday(state: AppState, date: Date) {
  const shop = state.inventory.shop;
  return shop && shop.day === todayKey(date) ? shop : null;
}

export function inTodayShop(id: string, state: AppState, date = new Date()): boolean {
  return !!shopToday(state, date)?.ids.includes(id);
}

/** Price in today's shop: the deal of the day is 30 % off, rounded to 5 coins. */
export function shopPrice(item: Item, state: AppState, date = new Date()): number {
  if (item.unlock.type !== "coins") return 0;
  const cost = item.unlock.cost;
  return shopToday(state, date)?.deal === item.id ? Math.round((cost * (1 - DEAL_DISCOUNT)) / 5) * 5 : cost;
}

/**
 * Picks today's shop once per day, among coin items not owned yet: same result all day (seeded by the
 * date), at least two outfits and two hats when possible, and nothing from yesterday unless the shop
 * would run short. Bought items stay listed until tomorrow.
 */
export function ensureDailyShop(s: AppState, date = new Date()): boolean {
  const day = todayKey(date);
  const prev = s.inventory.shop;
  if (prev?.day === day) return false;
  const rand = rng(hashString("shop-" + day));
  const unowned = ITEMS.filter((i) => i.unlock.type === "coins" && !s.inventory.owned.includes(i.id));
  const fresh = unowned.filter((i) => !prev?.ids.includes(i.id));
  const pool = shuffle(fresh.length >= SHOP_SIZE ? fresh : unowned, rand);
  const picked: Item[] = [];
  for (const [slot, n] of [["outfit", 2], ["hat", 2]] as const)
    picked.push(...pool.filter((i) => i.slot === slot).slice(0, n));
  for (const i of pool) if (picked.length < SHOP_SIZE && !picked.includes(i)) picked.push(i);
  const ids = shuffle(picked, rand).map((i) => i.id);
  const deal = ids.length ? ids[Math.floor(rand() * ids.length)] : null;
  s.inventory.shop = { day, ids, deal };
  return true;
}

/* ------------------------------------------------------------------ */
/* Derived stats                                                       */
/* ------------------------------------------------------------------ */

export function sumDays(state: AppState, keys?: string[]): DayStats {
  const days = keys ? keys.map((k) => state.stats.days[k]).filter(Boolean) : Object.values(state.stats.days);
  const out: DayStats = {
    seconds: 0, xp: 0, reviews: 0, reviewsCorrect: 0, newWords: 0, mastered: 0, lessons: 0,
    exercises: 0, correct: 0, listening: 0, speaking: 0, writing: 0, conversations: 0, bosses: 0,
  };
  for (const d of days) for (const k of Object.keys(out) as (keyof DayStats)[]) out[k] += d[k] ?? 0;
  return out;
}

export function vocabCounts(state: AppState) {
  const counts = { new: 0, learning: 0, review: 0, almost: 0, mastered: 0, total: 0 };
  for (const c of Object.values(state.srs)) {
    counts[masteryOf(c)]++;
    counts.total++;
  }
  return counts;
}

/* ------------------------------------------------------------------ */
/* Achievements                                                        */
/* ------------------------------------------------------------------ */

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  coins: number;
  check: (s: AppState) => boolean;
}

const completedLessons = (s: AppState) => Object.values(s.lessons).filter((l) => l.completed).length;

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first-lesson", title: "Premier pas", description: "Terminer ta première leçon.", icon: "footprint", coins: 20, check: (s) => completedLessons(s) >= 1 },
  { id: "lessons-5", title: "Apprentie voyageuse", description: "Terminer 5 leçons.", icon: "map", coins: 40, check: (s) => completedLessons(s) >= 5 },
  { id: "lessons-10", title: "Exploratrice", description: "Terminer 10 leçons.", icon: "compass", coins: 60, check: (s) => completedLessons(s) >= 10 },
  { id: "lessons-all", title: "Cartographe", description: "Terminer toutes les leçons du voyage.", icon: "crown", coins: 300, check: (s) => completedLessons(s) >= LESSONS.length },
  { id: "perfect-lesson", title: "Sans faute", description: "Obtenir 3 étoiles à une leçon.", icon: "star", coins: 30, check: (s) => Object.values(s.lessons).some((l) => l.stars >= 3) },
  { id: "words-10", title: "Premiers mots", description: "Découvrir 10 mots.", icon: "leaf", coins: 10, check: (s) => Object.keys(s.srs).length >= 10 },
  { id: "words-50", title: "Collectionneuse", description: "Découvrir 50 mots.", icon: "book", coins: 30, check: (s) => Object.keys(s.srs).length >= 50 },
  { id: "words-100", title: "Centenaire", description: "Découvrir 100 mots.", icon: "glasses", coins: 50, check: (s) => Object.keys(s.srs).length >= 100 },
  { id: "words-250", title: "Bibliothèque vivante", description: "Découvrir 250 mots.", icon: "library", coins: 100, check: (s) => Object.keys(s.srs).length >= 250 },
  { id: "words-500", title: "Lexicographe", description: "Découvrir 500 mots.", icon: "scroll", coins: 200, check: (s) => Object.keys(s.srs).length >= 500 },
  { id: "mastered-10", title: "Racines solides", description: "Maîtriser 10 mots (rappel actif répété sur plusieurs semaines).", icon: "root", coins: 50, check: (s) => vocabCounts(s).mastered >= 10 },
  { id: "mastered-50", title: "Mémoire d'éléphant", description: "Maîtriser 50 mots.", icon: "elephant", coins: 120, check: (s) => vocabCounts(s).mastered >= 50 },
  { id: "mastered-100", title: "Maîtresse des mots", description: "Maîtriser 100 mots.", icon: "medal", coins: 200, check: (s) => vocabCounts(s).mastered >= 100 },
  { id: "reviews-100", title: "Révisions sérieuses", description: "Faire 100 révisions.", icon: "repeat", coins: 40, check: (s) => sumDays(s).reviews >= 100 },
  { id: "reviews-500", title: "Infatigable", description: "Faire 500 révisions.", icon: "repeat", coins: 120, check: (s) => sumDays(s).reviews >= 500 },
  { id: "streak-3", title: "Trois jours d'affilée", description: "Apprendre 3 jours de suite.", icon: "flame", coins: 20, check: (s) => s.streak.best >= 3 },
  { id: "streak-7", title: "Une belle semaine", description: "Apprendre 7 jours de suite.", icon: "flame", coins: 60, check: (s) => s.streak.best >= 7 },
  { id: "streak-30", title: "Habitude installée", description: "Apprendre 30 jours de suite.", icon: "sun", coins: 250, check: (s) => s.streak.best >= 30 },
  { id: "listening-25", title: "Oreille fine", description: "Réussir 25 exercices d'écoute.", icon: "ear", coins: 40, check: (s) => (s.stats.skills.listening?.c ?? 0) >= 25 },
  { id: "speaking-25", title: "Voix assurée", description: "Faire 25 exercices d'expression orale.", icon: "mic", coins: 40, check: (s) => sumDays(s).speaking >= 25 },
  { id: "writing-10", title: "Plume active", description: "Écrire 10 textes.", icon: "quill", coins: 50, check: (s) => sumDays(s).writing >= 10 },
  { id: "perfect-writing", title: "Belle plume", description: "Rendre un texte sans erreur détectée, avec la structure cible.", icon: "quill", coins: 30, check: (s) => (s.stats.tags["__perfect-writing"]?.c ?? 0) >= 1 },
  { id: "conversation-1", title: "Brise-glace", description: "Terminer une conversation avec le professeur.", icon: "chat", coins: 20, check: (s) => sumDays(s).conversations >= 1 },
  { id: "conversation-10", title: "Bavarde", description: "Terminer 10 conversations.", icon: "chat", coins: 80, check: (s) => sumDays(s).conversations >= 10 },
  { id: "time-5h", title: "Cinq heures d'aventure", description: "Cumuler 5 heures d'apprentissage.", icon: "hourglass", coins: 60, check: (s) => sumDays(s).seconds >= 5 * 3600 },
  { id: "boss-bretagne", title: "Larguez les amarres", description: "Réussir l'examen de la capitaine du port de Cherbourg.", icon: "compass", coins: 70, check: (s) => !!s.bosses.bretagne?.passed },
  { id: "boss-gilford", title: "Le maréchal-ferrant est d'accord", description: "Réussir l'examen du vieux maréchal-ferrant de Gilford.", icon: "footprint", coins: 80, check: (s) => !!s.bosses.gilford?.passed },
  { id: "boss-belfast", title: "Prête à larguer les amarres", description: "Réussir l'examen du contremaître du chantier naval de Belfast.", icon: "compass", coins: 90, check: (s) => !!s.bosses.belfast?.passed },
  { id: "boss-w1", title: "Le conteur est conquis", description: "Réussir l'examen du conteur de Doolin.", icon: "gate", coins: 100, check: (s) => !!s.bosses.w1?.passed },
  { id: "boss-cork", title: "Le don de la parole", description: "Réussir l'examen du pilote du port de Cork.", icon: "lighthouse", coins: 105, check: (s) => !!s.bosses.cork?.passed },
  { id: "boss-wales", title: "Le chant du barde", description: "Réussir l'examen du barde de St Davids.", icon: "scroll", coins: 110, check: (s) => !!s.bosses.wales?.passed },
  { id: "boss-w2", title: "Lumière du phare", description: "Réussir l'examen de la gardienne du phare de Godrevy.", icon: "lighthouse", coins: 120, check: (s) => !!s.bosses.w2?.passed },
  { id: "boss-w3", title: "Les clés de la Tour", description: "Réussir l'examen du Yeoman Warder de la Tour de Londres.", icon: "storm", coins: 150, check: (s) => !!s.bosses.w3?.passed },
  { id: "boss-scotland", title: "L'air de cornemuse", description: "Réussir l'examen du joueur de cornemuse de Skye.", icon: "peak", coins: 170, check: (s) => !!s.bosses.scotland?.passed },
  { id: "boss-w4", title: "En route vers l'Ouest", description: "Convaincre le capitaine du bateau à aubes de La Nouvelle-Orléans.", icon: "flag", coins: 200, check: (s) => !!s.bosses.w4?.passed },
  { id: "boss-w5", title: "Le voyage accompli", description: "Réussir l'épreuve finale, face au Pacifique.", icon: "peak", coins: 400, check: (s) => !!s.bosses.w5?.passed },
];
export const ACHIEVEMENT_BY_ID: Record<string, Achievement> = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a]));

/* ------------------------------------------------------------------ */
/* Quests                                                              */
/* ------------------------------------------------------------------ */

export type QuestMetric = keyof DayStats | "minutes" | "activeDays";

export interface QuestDef {
  id: string;
  title: string;
  metric: QuestMetric;
  target: number;
  xp: number;
  coins: number;
}

const DAILY_POOL: QuestDef[] = [
  { id: "d-new", title: "Découvrir 10 nouveaux mots", metric: "newWords", target: 10, xp: 20, coins: 15 },
  { id: "d-lesson", title: "Terminer une leçon", metric: "lessons", target: 1, xp: 25, coins: 15 },
  { id: "d-listen", title: "Réussir 5 exercices d'écoute", metric: "listening", target: 5, xp: 20, coins: 15 },
  { id: "d-speak", title: "Prononcer 5 phrases à voix haute", metric: "speaking", target: 5, xp: 20, coins: 15 },
  { id: "d-correct", title: "Donner 30 bonnes réponses", metric: "correct", target: 30, xp: 25, coins: 20 },
  { id: "d-write", title: "Écrire un texte", metric: "writing", target: 1, xp: 25, coins: 20 },
  { id: "d-talk", title: "Tenir une conversation avec le professeur", metric: "conversations", target: 1, xp: 25, coins: 20 },
];

export const WEEKLY_POOL: QuestDef[] = [
  { id: "w-lessons", title: "Terminer 3 leçons", metric: "lessons", target: 3, xp: 80, coins: 50 },
  { id: "w-reviews", title: "Faire 120 révisions", metric: "reviews", target: 120, xp: 80, coins: 50 },
  { id: "w-days", title: "Apprendre 5 jours dans la semaine", metric: "activeDays", target: 5, xp: 100, coins: 60 },
  { id: "w-mastered", title: "Faire progresser 20 mots vers la maîtrise", metric: "mastered", target: 20, xp: 100, coins: 60 },
  { id: "w-speaking", title: "Prononcer 25 phrases", metric: "speaking", target: 25, xp: 80, coins: 50 },
];

export function dailyQuests(date = new Date(), goalMin = 30): QuestDef[] {
  const r = rng(hashString(todayKey(date)));
  const review: QuestDef = { id: "d-review", title: "Réviser 20 mots", metric: "reviews", target: 20, xp: 20, coins: 15 };
  const time: QuestDef = { id: "d-time", title: `Atteindre ton objectif de ${goalMin} minutes`, metric: "minutes", target: goalMin, xp: goalMin, coins: Math.round((goalMin * 2) / 3) };
  return [review, ...shuffle(DAILY_POOL, r).slice(0, 2), time];
}

export function weeklyQuests(date = new Date()): QuestDef[] {
  const r = rng(hashString(weekKey(date)));
  return shuffle(WEEKLY_POOL, r).slice(0, 3);
}

export function weekDayKeys(date = new Date()): string[] {
  const d = new Date(date);
  const day = (d.getDay() + 6) % 7; // Monday = 0
  d.setDate(d.getDate() - day);
  return Array.from({ length: 7 }, (_, i) => {
    const x = new Date(d);
    x.setDate(d.getDate() + i);
    return todayKey(x);
  });
}

export function questProgress(q: QuestDef, state: AppState, scope: "daily" | "weekly", date = new Date()): number {
  const keys = scope === "daily" ? [todayKey(date)] : weekDayKeys(date);
  if (q.metric === "activeDays") return keys.filter((k) => (state.stats.days[k]?.seconds ?? 0) >= 300 || (state.stats.days[k]?.exercises ?? 0) >= 10).length;
  const sum = sumDays(state, keys);
  if (q.metric === "minutes") return Math.floor(sum.seconds / 60);
  return sum[q.metric];
}

/** Minutes suggested for each stop of the daily session, scaled to the learner's daily goal (30 min by default). */
const BLOCK_SHARE = { review: 5, lesson: 8, practice: 10, listening: 5, recap: 2 } as const;
export function sessionBlockMinutes(goalMin: number): Record<keyof typeof BLOCK_SHARE, number> {
  const k = goalMin / 30;
  const out = {} as Record<keyof typeof BLOCK_SHARE, number>;
  for (const [b, m] of Object.entries(BLOCK_SHARE) as [keyof typeof BLOCK_SHARE, number][]) out[b] = Math.max(b === "recap" ? 1 : 2, Math.round(m * k));
  return out;
}

export function questKey(q: QuestDef, scope: "daily" | "weekly", date = new Date()): string {
  return `${scope === "daily" ? todayKey(date) : weekKey(date)}:${q.id}`;
}
