/**
 * Deterministic writing feedback — NOT an AI.
 * Detects frequent errors made by French speakers learning English, counts words,
 * and checks whether the target structure of the lesson was used.
 * It cannot judge everything: the UI always says so.
 */

export interface WritingIssue {
  id: string;
  excerpt: string;
  message: string;
  suggestion?: string;
}

interface Rule {
  id: string;
  re: RegExp;
  message: string;
  suggest?: (m: RegExpExecArray) => string;
}

const RULES: Rule[] = [
  { id: "i-lower", re: /(^|[\s.!?])i(\s|'m|'ve|'ll|'d)/g, message: "Le pronom « I » s'écrit toujours en majuscule.", suggest: (m) => m[0].replace(/i/, "I") },
  { id: "agree", re: /\b(i|we|they|you|he|she) (am|are|is) agree\b/gi, message: "« Agree » est un verbe : on dit « I agree », pas « I am agree ».", suggest: (m) => `${m[1]} agree${m[1].toLowerCase() === "he" || m[1].toLowerCase() === "she" ? "s" : ""}` },
  { id: "age", re: /\b(i|he|she|we|they) (have|has) (\d+|twenty|thirty|forty|fifty) years\b/gi, message: "Pour l'âge, on utilise « be » : « I am 30 (years old) ».", suggest: (m) => `${m[1]} ${/^(he|she)$/i.test(m[1]) ? "is" : /^i$/i.test(m[1]) ? "am" : "are"} ${m[3]}` },
  { id: "since-duration", re: /\bsince (\d+|two|three|four|five|six|seven|eight|nine|ten|a few|several|many) (years?|months?|weeks?|days?|hours?|minutes?)\b/gi, message: "« Since » s'utilise avec un point de départ. Avec une durée, utilise « for ».", suggest: (m) => `for ${m[1]} ${m[2]}` },
  { id: "depend-of", re: /\bdepends? of\b/gi, message: "On dit « depend on », pas « depend of ».", suggest: (m) => m[0].replace(/of$/i, "on") },
  { id: "explain-me", re: /\bexplain (me|him|her|us|them)\b/gi, message: "On dit « explain (something) to me », pas « explain me ».", suggest: (m) => `explain to ${m[1]}` },
  { id: "informations", re: /\b(informations|advices|furnitures|luggages|homeworks|knowledges|equipments|researches|evidences)\b/gi, message: "Ce nom est indénombrable en anglais : pas de -s.", suggest: (m) => m[1].replace(/s$/i, "") },
  { id: "an-information", re: /\b(an|a) (information|advice|news|furniture|luggage|homework|equipment)\b/gi, message: "Nom indénombrable : pas d'article a/an. Utilise « some » ou « a piece of ».", suggest: (m) => `some ${m[2]}` },
  { id: "people-is", re: /\bpeople (is|was|has)\b/gi, message: "« People » est pluriel : people are / were / have.", suggest: (m) => `people ${({ is: "are", was: "were", has: "have" } as Record<string, string>)[m[1].toLowerCase()]}` },
  { id: "he-dont", re: /\b(he|she|it) don't\b/gi, message: "À la 3e personne du singulier : doesn't.", suggest: (m) => `${m[1]} doesn't` },
  { id: "does-s", re: /\b(does|did|doesn't|didn't) (\w+) (\w+s)\b/gi, message: "", },
  { id: "more-er", re: /\bmore (bigger|smaller|cheaper|taller|better|worse|easier|faster|older|younger|happier|nicer|larger|longer|shorter|higher|lower|harder|quicker|safer|quieter|busier|prettier|warmer|colder|hotter|richer|poorer|stronger|weaker|closer|further|cleaner|smarter)\b/gi, message: "Double comparatif : « more » + adjectif en -er est incorrect.", suggest: (m) => m[1] },
  { id: "than-that", re: /\b(bigger|smaller|cheaper|taller|better|worse|easier|faster|older|younger|happier|nicer|larger|longer|shorter|higher|lower|harder|quicker|safer|quieter|busier|prettier|warmer|colder|hotter|richer|poorer|stronger|weaker|closer|further|cleaner|smarter) that\b/gi, message: "Le « que » du comparatif se dit « than ».", suggest: (m) => `${m[1]} than` },
  { id: "make-photo", re: /\b(make|made|making) (a |some )?(photo|photos|picture|pictures)\b/gi, message: "On dit « take a photo », pas « make a photo ».", suggest: (m) => `${({ make: "take", made: "took", making: "taking" } as Record<string, string>)[m[1].toLowerCase()]} ${m[2] ?? ""}${m[3]}` },
  { id: "make-sport", re: /\b(make|do|doing|making) sport\b/gi, message: "On dit « do sport » ou « play sports », jamais « make sport ».", suggest: () => "do sport" },
  { id: "assist-to", re: /\bassist(ed)? to\b/gi, message: "Faux ami : « assister à » = attend.", suggest: (m) => (m[1] ? "attended" : "attend") },
  { id: "actually", re: /\bactually\b/gi, message: "Rappel : « actually » signifie « en fait », pas « actuellement » (= currently). Vérifie le sens voulu." },
  { id: "eventually", re: /\beventually\b/gi, message: "Rappel : « eventually » = « finalement / à la fin », pas « éventuellement » (= possibly)." },
  { id: "sensible", re: /\bsensible\b/gi, message: "Rappel : « sensible » = « raisonnable ». « Sensible » (français) = sensitive." },
  { id: "since-present", re: /\b(i|we|they|you) (live|work|study|know|learn) ([\w\s]{0,20})since /gi, message: "Action commencée dans le passé qui continue : utilise le present perfect (I have lived / I've been living…).", },
  { id: "will-if", re: /\bif (i|you|he|she|it|we|they) will\b/gi, message: "Pas de « will » après « if » dans une condition : utilise le présent.", suggest: (m) => `if ${m[1]}` },
  { id: "would-if", re: /\bif (i|you|he|she|it|we|they) would have\b/gi, message: "Pas de « would have » après « if » : utilise « had + participe passé ».", suggest: (m) => `if ${m[1]} had` },
  { id: "the-life", re: /\b(the life|the nature|the society|the love) (is|was|can|has)\b/gi, message: "Pour une idée générale, pas d'article : « Life is… », « Nature is… ».", suggest: (m) => `${m[1].replace(/^the /i, "")} ${m[2]}` },
  { id: "go-to-home", re: /\bgo(es|ing)? to home\b/gi, message: "On dit « go home » (sans « to »).", suggest: () => "go home" },
  { id: "discuss-about", re: /\bdiscuss(ed|ing)? about\b/gi, message: "« Discuss » se construit sans « about ».", suggest: (m) => `discuss${m[1] ?? ""}` },
  { id: "married-with", re: /\bmarried with\b/gi, message: "On dit « married to ».", suggest: () => "married to" },
  { id: "according-me", re: /\baccording to me\b/gi, message: "« According to me » sonne peu naturel : préfère « In my opinion » ou « I think ».", suggest: () => "In my opinion" },
  { id: "lunch-midday", re: /\bat midday i eat\b/gi, message: "Formulation plus naturelle : « I have lunch at noon »." },
  { id: "a-vowel", re: /\ba (apple|hour|honest|egg|idea|orange|umbrella|interesting|amazing|old|important|easy|excellent|awful|island|answer|email|office|uncle|aunt|evening)\b/gi, message: "Devant un son voyelle, on utilise « an ».", suggest: (m) => `an ${m[1]}` },
  { id: "an-consonant", re: /\ban (university|european|one|useful|house|big|good|small|new)\b/gi, message: "Devant un son consonne (y compris « you- » et « one »), on utilise « a ».", suggest: (m) => `a ${m[1]}` },
  { id: "double-space", re: / {2,}/g, message: "Double espace.", suggest: () => " " },
  { id: "space-punct", re: / ([?!:;])/g, message: "En anglais, pas d'espace avant ? ! : ;", suggest: (m) => m[1] },
];

const THIRD_PERSON_EXCEPTIONS = new Set(["was", "has", "is", "does", "this", "his", "us", "yes", "bus", "always", "sometimes", "less", "plus", "news", "glass", "class"]);

export interface WritingReport {
  words: number;
  sentences: number;
  issues: WritingIssue[];
  targetUsed: boolean | null;
  lengthOk: boolean;
  /** 0–100, deterministic heuristic only */
  score: number;
  notes: string[];
}

export function analyzeWriting(text: string, opts: { minWords?: number; target?: string[] } = {}): WritingReport {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).filter((w) => /[a-z]/i.test(w)).length : 0;
  const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
  const issues: WritingIssue[] = [];

  for (const rule of RULES) {
    rule.re.lastIndex = 0;
    let m: RegExpExecArray | null;
    let guard = 0;
    while ((m = rule.re.exec(trimmed)) && guard++ < 20) {
      if (rule.id === "does-s") {
        // "Does he works" pattern: auxiliary + subject + verb-s
        const verb = m[3].toLowerCase();
        if (!/^(he|she|it|you|i|we|they)$/i.test(m[2]) || THIRD_PERSON_EXCEPTIONS.has(verb)) continue;
        issues.push({ id: rule.id, excerpt: m[0], message: "Après do/does/did, le verbe reste à la base verbale (sans -s).", suggestion: `${m[1]} ${m[2]} ${verb.replace(/(ies)$/, "y").replace(/(ches|shes|sses|xes|oes)$/, (s) => s.slice(0, -2)).replace(/s$/, "")}` });
        continue;
      }
      issues.push({ id: rule.id, excerpt: m[0].trim(), message: rule.message, suggestion: rule.suggest?.(m)?.trim() });
    }
  }

  // sentence starts should be capitalised
  const sentStarts = trimmed.match(/(^|[.!?]\s+)([a-z])/g);
  if (sentStarts && sentStarts.length) {
    issues.push({ id: "capital", excerpt: sentStarts[0].trim(), message: "Une phrase commence par une majuscule." });
  }

  const notes: string[] = [];
  const minWords = opts.minWords ?? 0;
  const lengthOk = words >= minWords;
  if (!lengthOk) notes.push(`Ton texte fait ${words} mots ; l'objectif est d'au moins ${minWords} mots.`);

  let targetUsed: boolean | null = null;
  if (opts.target?.length) {
    targetUsed = opts.target.some((src) => new RegExp(src, "im").test(trimmed));
    notes.push(targetUsed ? "Tu as bien utilisé la structure travaillée dans la leçon." : "Je ne détecte pas la structure travaillée dans la leçon — essaie de l'intégrer.");
  }

  // Remove the purely informational reminders from the error count
  const informational = new Set(["actually", "eventually", "sensible"]);
  const realIssues = issues.filter((i) => !informational.has(i.id));
  let score = 100;
  score -= Math.min(50, realIssues.length * 10);
  if (!lengthOk) score -= Math.round(30 * (1 - words / Math.max(1, minWords)));
  if (targetUsed === false) score -= 20;
  if (words < 5) score = Math.min(score, 10);
  score = Math.max(0, Math.min(100, score));

  return { words, sentences, issues, targetUsed, lengthOk, score, notes };
}
