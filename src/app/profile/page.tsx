"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SKILLS, SKILL_LABELS } from "@/content/schema";
import { LESSONS, WORLDS } from "@/content";
import { Companion } from "@/components/Companion";
import { Icon } from "@/components/ui/Icon";
import { Button, Card, ListRow, PageHeader, ProgressBar, SectionTitle, Spinner, Stat, Toggle, cx } from "@/components/ui/primitives";
import { exportBackup } from "@/lib/backup";
import { englishVoices, isStandalonePwa, onVoicesChanged, speak, ttsSupported } from "@/lib/audio/speech";
import { companionStage, levelInfo, sumDays, vocabCounts } from "@/lib/engine/gamification";
import { currentWorld, provisionalLevel, skillAccuracy } from "@/lib/engine/progression";
import { todayKey } from "@/lib/engine/random";
import { useClientValue } from "@/lib/hooks";
import { useEveningPref } from "@/lib/evening";
import { getBackup, listBackups } from "@/lib/state/db";
import { replaceState, update, useAppState } from "@/lib/state/store";
import { migrate } from "@/lib/state/types";
import { signIn, signOut, syncConfigured, syncNow, useSyncStatus } from "@/lib/sync";

export default function ProfilePage() {
  const s = useAppState();
  if (!s) return null;
  const lvl = levelInfo(s.xp);
  const est = provisionalLevel(s);
  return (
    <div>
      <PageHeader title="Profil" />
      <div className="px-5">
        {/* the traveller's notebook: a stitched leather cover around a ruled page */}
        <motion.div
          className="edge relative rounded-[24px] bg-[#7a4a2e] p-2.5 pr-6 [--edge-c:#55311c]"
          style={{ transformPerspective: 900, transformOrigin: "0% 50%" }}
          initial={{ rotateY: -28, opacity: 0, x: -12 }}
          animate={{ rotateY: 0, opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.1 }}
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-[5px] rounded-[20px] border-2 border-dashed border-[#e8c9a0]/45" />
          <span aria-hidden="true" className="absolute -top-0.5 bottom-[-6px] right-[7px] z-10 w-2.5 rounded-sm bg-[#2b2420]/80 shadow-[1px_0_0_rgba(255,255,255,0.12)]" />
          <div className="relative overflow-hidden rounded-[16px] bg-[#fbf4e4] bg-[repeating-linear-gradient(transparent_0_27px,rgba(80,110,150,0.12)_27px_28px)] shadow-[inset_6px_0_10px_-6px_rgba(90,60,30,0.35)]">
            <div className="flex items-center gap-4 p-4 pb-3">
              <span className="relative shrink-0 -rotate-[4deg] bg-paper p-1.5 pb-4 shadow-[0_3px_8px_rgba(60,40,20,0.22)]">
                <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-11 -translate-x-1/2 rotate-[3deg] bg-[#f4dfa6]/80" />
                <span className="grid h-[78px] w-[78px] place-items-center bg-[linear-gradient(#d7ecf0,#e6f1dc)]">
                  <Companion size={70} stage={companionStage(lvl.level)} equipped={s.inventory.equipped} float={false} />
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9a6a44]">Carnet de voyage</p>
                <NameField />
                <p className="tabular mt-0.5 text-[13px] text-muted">
                  Niveau {lvl.level}, {s.xp} XP
                </p>
                <p className="mt-1 text-[14px] font-bold text-forest">Niveau estimé : {est.label}</p>
              </div>
            </div>
            <Stamps />
            <ListRow href="/collection" icon="trophy" tone="sun" title="Collection et passeport" detail="Garde-robe, boutique du jour, succès et tampons" className="border-t border-[#e9dcc2]" />
            <ListRow href="/album" icon="album" tone="teal" title="Album souvenir" detail="Une carte postale par étape réussie, à partager" className="border-t border-[#e9dcc2]" />
            <ListRow href="/stable" icon="heart" tone="orange" title={`Le box de ${s.profile.companionName}`} detail="Ses souvenirs de voyage, rapportés étape par étape" className="border-t border-[#e9dcc2]" />
          </div>
        </motion.div>
        <p className="mt-2.5 px-1 text-[13px] leading-snug text-muted">{est.detail}</p>
        <Stats />
        <Settings />
        <Sync />
        <Data />
        <Install />
        <SectionTitle>Confidentialité</SectionTitle>
        <Card className="p-4 text-sm text-muted">
          Ta progression est enregistrée sur cet appareil (IndexedDB). Aucune publicité, aucun traceur, aucun profil public. Si la synchronisation est activée, une copie est stockée dans ta base Supabase privée, protégée par des règles d&apos;accès (RLS).
        </Card>
        <p className="py-8 text-center text-xs text-muted">Le voyage de Lisa, version 1.0</p>
      </div>
    </div>
  );
}

/** One inked stamp per stop reached so far; the current stop is still being drawn in pencil. */
function Stamps() {
  const s = useAppState()!;
  const cur = currentWorld(s);
  return (
    <div className="scrollbar-none flex gap-2 overflow-x-auto px-4 pb-3.5 pt-1" role="region" tabIndex={0} aria-label="Étapes du voyage">
      {WORLDS.map((w, i) => {
        const passed = !!s.bosses[w.id]?.passed;
        const here = w.id === cur.id && !passed;
        const reached = passed || here;
        return (
          <motion.span
            key={w.id}
            initial={{ scale: 1.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 520, damping: 20, delay: 0.55 + i * 0.07 }}
            title={reached ? w.region : "Étape à venir"}
            className={cx(
              "grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full border-2 text-center leading-none",
              !reached && "border-dashed border-[#d9c9a8] text-[#cdbb98]",
              here && "border-dashed",
            )}
            style={reached ? { borderColor: w.palette.accent, color: w.palette.accent, rotate: `${((i * 37) % 24) - 12}deg` } : undefined}
          >
            <span>
              <span className="block text-[15px] font-black">{w.index}</span>
              <span className="block max-w-[40px] truncate text-[7px] font-extrabold uppercase tracking-wide">{reached ? w.country : "?"}</span>
            </span>
          </motion.span>
        );
      })}
    </div>
  );
}

function NameField() {
  const s = useAppState()!;
  const [edit, setEdit] = useState(false);
  const [v, setV] = useState(s.profile.name);
  if (!edit)
    return (
      <button type="button" onClick={() => setEdit(true)} className="-my-1 flex min-h-10 items-center gap-1.5 text-left font-display text-[22px] font-semibold" aria-label="Modifier le prénom">
        {s.profile.name || "Sans nom"} <Icon name="pen" size={15} className="text-muted" />
      </button>
    );
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        update((st) => void (st.profile.name = v.trim()), { skipAchievements: true });
        setEdit(false);
      }}
      className="flex gap-2"
    >
      <input autoFocus value={v} onChange={(e) => setV(e.target.value)} maxLength={40} aria-label="Prénom" className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-paper px-3" />
      <Button size="sm" type="submit">
        OK
      </Button>
    </form>
  );
}

function Stats() {
  const s = useAppState()!;
  const all = sumDays(s);
  const counts = vocabCounts(s);
  const lessonsDone = Object.values(s.lessons).filter((l) => l.completed).length;
  const hours = Math.floor(all.seconds / 3600);
  const mins = Math.floor((all.seconds % 3600) / 60);
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    const k = todayKey(d);
    return { k, label: d.toLocaleDateString("fr-FR", { weekday: "narrow" }), min: Math.round((s.stats.days[k]?.seconds ?? 0) / 60) };
  });
  const max = Math.max(s.profile.dailyGoalMin, ...days.map((d) => d.min));
  return (
    <>
      <SectionTitle>Statistiques</SectionTitle>
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
        <Stat label="Temps d'étude" value={`${hours} h ${mins.toString().padStart(2, "0")}`} icon="clock" />
        <Stat label="Série" value={`${s.streak.current} j (record ${s.streak.best})`} icon="flame" tone="text-orange-ink" />
        <Stat label="Mots rencontrés" value={counts.total} icon="book" tone="text-teal-ink" />
        <Stat label="Mots maîtrisés" value={counts.mastered} icon="star" tone="text-sun" />
        <Stat label="Leçons" value={`${lessonsDone}/${LESSONS.length}`} icon="map" />
        <Stat label="Réussite globale" value={all.exercises ? `${Math.round((all.correct / all.exercises) * 100)} %` : "—"} icon="target" />
        <Stat label="Révisions" value={all.reviews} icon="repeat" tone="text-teal-ink" />
        <Stat label="Boucliers de série" value={s.streak.shields} icon="shield" />
      </div>
      <Card className="mt-3 p-4">
        <p className="text-sm font-semibold">14 derniers jours (minutes)</p>
        <div className="mt-3 flex h-28 items-end gap-1.5" role="img" aria-label="Minutes d'étude par jour sur 14 jours">
          {days.map((d) => (
            <div key={d.k} className="flex flex-1 flex-col items-center gap-1">
              <div className="relative flex w-full flex-1 items-end">
                <div className={cx("w-full rounded-md", d.min >= s.profile.dailyGoalMin ? "bg-forest" : d.min ? "bg-teal/60" : "bg-cream-2")} style={{ height: `${Math.max(4, (d.min / max) * 100)}%` }} title={`${d.min} min`} />
              </div>
              <span className="text-[11px] text-muted">{d.label}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">Vert foncé : objectif de {s.profile.dailyGoalMin} min atteint.</p>
      </Card>
      <Card className="mt-3 p-4">
        <p className="text-sm font-semibold">Réussite par compétence</p>
        <div className="mt-3 space-y-2.5">
          {SKILLS.map((k) => {
            const acc = skillAccuracy(s, k);
            const n = s.stats.skills[k]?.n ?? 0;
            return (
              <div key={k}>
                <div className="flex justify-between text-sm">
                  <span>{SKILL_LABELS[k]}</span>
                  <span className="text-muted">{acc === null ? "pas assez de données" : `${Math.round(acc * 100)} %, ${n} essais`}</span>
                </div>
                <ProgressBar label="Taux de réussite" value={acc ?? 0} className="mt-1 h-2" color={acc !== null && acc < 0.6 ? "bg-orange" : "bg-forest"} />
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-muted">L&apos;oral compte les phrases reconnues par la reconnaissance vocale ; ce n&apos;est pas une mesure de la prononciation.</p>
      </Card>
    </>
  );
}

function Settings() {
  const [evening, setEvening] = useEveningPref();
  const s = useAppState()!;
  const set = (fn: (st: typeof s) => void) => update(fn, { skipAchievements: true });
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(() => (typeof window === "undefined" ? [] : englishVoices()));
  const irish = voices.some((v) => v.lang.replace("_", "-").toLowerCase() === "en-ie") || s.settings.accent === "en-IE";
  const tts = useClientValue(ttsSupported, true);
  useEffect(() => {
    const off = onVoicesChanged(() => setVoices(englishVoices()));
    return off;
  }, []);
  return (
    <>
      <SectionTitle>Réglages</SectionTitle>
      <Card className="divide-y divide-line-soft px-4">
        <div className="py-3">
          <p className="text-[15px] font-medium">Objectif quotidien</p>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {[15, 20, 30, 45].map((m) => (
              <button key={m} type="button" onClick={() => set((st) => void (st.profile.dailyGoalMin = m))} className={cx("h-11 rounded-xl border text-sm font-semibold transition-colors", s.profile.dailyGoalMin === m ? "border-forest/40 bg-forest/10 text-forest" : "border-line bg-paper text-ink")}>
                {m} min
              </button>
            ))}
          </div>
        </div>
        <div className="py-3">
          <p className="text-[15px] font-medium">Point de départ</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(
              [
                ["A2", "Pas à pas"],
                ["B1", "Je me débrouille"],
              ] as const
            ).map(([v, label]) => (
              <button key={v} type="button" aria-pressed={s.profile.startLevel === v} onClick={() => set((st) => void (st.profile.startLevel = v))} className={cx("h-11 rounded-xl border text-sm font-semibold transition-colors", s.profile.startLevel === v ? "border-forest/40 bg-forest/10 text-forest" : "border-line bg-paper text-ink")}>
                {label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-[13px] text-muted">
            {s.profile.startLevel === "B1"
              ? "Les cinq premières étapes que tu n'as pas commencées se valident par leur examen de passage. Après un échec, l'étape repasse en leçons."
              : "Tu suis toutes les leçons depuis la Bretagne. Choisis « Je me débrouille » pour valider les cinq premières étapes par un examen."}
          </p>
        </div>
        <div className="py-3">
          <p className="text-[15px] font-medium">Accent</p>
          <div className={cx("mt-2 grid gap-2", irish ? "grid-cols-2" : "grid-cols-3")}>
            {(
              [
                ["en-GB", "Britannique"],
                ...(irish ? ([["en-IE", "Irlandais"]] as const) : []),
                ["en-US", "Américain"],
                ["any", "Peu importe"],
              ] as const
            ).map(([v, l]) => (
              <button key={v} type="button" onClick={() => set((st) => void ((st.settings.accent = v), (st.settings.voiceURI = undefined)))} className={cx("h-11 rounded-xl border text-sm font-semibold transition-colors", s.settings.accent === v ? "border-forest/40 bg-forest/10 text-forest" : "border-line bg-paper text-ink")}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="py-3">
          <p className="text-[15px] font-medium">Voix</p>
          {!tts ? (
            <p className="mt-1 text-sm text-muted">La synthèse vocale n&apos;est pas disponible dans ce navigateur.</p>
          ) : (
            <div className="mt-2 flex gap-2">
              <select
                value={s.settings.voiceURI ?? ""}
                onChange={(e) => set((st) => void (st.settings.voiceURI = e.target.value || undefined))}
                aria-label="Voix"
                className="h-11 min-w-0 flex-1 rounded-xl border border-line bg-paper px-3 text-sm"
              >
                <option value="">Automatique (meilleure voix disponible)</option>
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
              <Button variant="secondary" icon="volume" aria-label="Tester la voix" onClick={() => void speak("Hello! Welcome to your English journey.", { rate: s.settings.rate, voiceURI: s.settings.voiceURI, accent: s.settings.accent })} />
            </div>
          )}
          {tts && <p className="mt-1.5 text-xs text-muted">Sur iPhone, tu peux télécharger des voix « améliorées » dans Réglages › Accessibilité › Contenu énoncé › Voix.</p>}
        </div>
        <div className="py-3">
          <div className="flex justify-between text-[15px] font-medium">
            <span>Vitesse de lecture</span>
            <span className="text-muted">{s.settings.rate.toFixed(2)}×</span>
          </div>
          <input type="range" min={0.6} max={1.2} step={0.05} value={s.settings.rate} onChange={(e) => set((st) => void (st.settings.rate = Number(e.target.value)))} className="mt-2 w-full accent-[var(--color-forest)]" aria-label="Vitesse de lecture" />
        </div>
        <Toggle label="Lecture audio automatique" description="Les mots et dictées sont lus à l'affichage" checked={s.settings.autoplayAudio} onChange={(v) => set((st) => void (st.settings.autoplayAudio = v))} />
        <Toggle label="Afficher les traductions" description="Aides en français dans les exercices" checked={s.settings.showTranslations} onChange={(v) => set((st) => void (st.settings.showTranslations = v))} />
        <div className="py-3">
          <p className="text-[15px] font-medium">Thème</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(
              [
                ["system", "Auto"],
                ["light", "Clair"],
                ["dark", "Sombre"],
              ] as const
            ).map(([v, l]) => (
              <button key={v} type="button" aria-pressed={s.settings.theme === v} onClick={() => set((st) => void (st.settings.theme = v))} className={cx("h-11 rounded-xl border text-sm font-semibold transition-colors", s.settings.theme === v ? "border-forest/40 bg-forest/10 text-forest" : "border-line bg-paper text-ink")}>
                {l}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-[12.5px] text-muted">Auto suit le réglage du téléphone.</p>
        </div>
        <Toggle label="Vibrations" description="Sur les appareils compatibles (pas sur iPhone)" checked={s.settings.haptics} onChange={(v) => set((st) => void (st.settings.haptics = v))} />
        <Toggle label="Lumière du soir" description="Couleurs plus chaudes et plus douces après le coucher du soleil (réglage de cet appareil)" checked={evening} onChange={setEvening} />
        <div className="py-3">
          <p className="text-[15px] font-medium">Animations</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(
              [
                ["system", "Système"],
                ["off", "Activées"],
                ["on", "Réduites"],
              ] as const
            ).map(([v, l]) => (
              <button key={v} type="button" onClick={() => set((st) => void (st.settings.reducedMotion = v))} className={cx("h-11 rounded-xl border text-sm font-semibold transition-colors", s.settings.reducedMotion === v ? "border-forest/40 bg-forest/10 text-forest" : "border-line bg-paper text-ink")}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </>
  );
}

function Sync() {
  const st = useSyncStatus();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  return (
    <>
      <SectionTitle>Synchronisation cloud</SectionTitle>
      <Card className="p-4">
        {!syncConfigured ? (
          <p className="text-sm text-muted">
            Non configurée : ta progression reste sur cet appareil (pense aux sauvegardes ci-dessous). Pour synchroniser plusieurs appareils, configure Supabase (voir le README).
          </p>
        ) : st.email ? (
          <>
            <p className="flex items-center gap-2 text-sm">
              <Icon name="cloud" size={18} className="text-teal-ink" /> Connectée : <strong>{st.email}</strong>
            </p>
            <p className="mt-1 text-xs text-muted">
              {st.state === "syncing" ? "Synchronisation…" : st.state === "error" ? st.message : st.state === "offline" ? "Hors ligne : reprise automatique au retour du réseau." : st.lastSync ? `Dernière synchro : ${new Date(st.lastSync).toLocaleTimeString("fr-FR")}` : "Prête."}
              {st.state === "ok" && st.message ? ` ${st.message}` : ""}
            </p>
            <div className="mt-3 flex gap-2">
              <Button size="sm" icon="refresh" onClick={() => void syncNow()} disabled={st.state === "syncing"}>
                Synchroniser
              </Button>
              <Button size="sm" variant="secondary" onClick={() => void signOut()}>
                Se déconnecter
              </Button>
            </div>
          </>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              setErr(await signIn(email.trim(), pw));
              setBusy(false);
              setPw("");
            }}
            className="space-y-2.5"
          >
            <p className="text-sm text-muted">Connecte-toi avec le compte créé par l&apos;administrateur (pas d&apos;inscription publique).</p>
            <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" aria-label="E-mail" className="h-12 w-full rounded-xl border border-line bg-paper px-3" />
            <input type="password" required autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Mot de passe" aria-label="Mot de passe" className="h-12 w-full rounded-xl border border-line bg-paper px-3" />
            {err && <p className="text-sm text-bad">{err}</p>}
            <Button type="submit" full disabled={busy}>
              {busy && <Spinner className="h-4 w-4" />} Se connecter
            </Button>
          </form>
        )}
      </Card>
    </>
  );
}

function Data() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [backups, setBackups] = useState<{ key: string; at: number; xp: number; words: number }[] | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const exportJson = () => {
    if (exportBackup()) setMsg("Sauvegarde exportée. Garde ce fichier en lieu sûr (Fichiers, iCloud Drive…).");
  };

  const importJson = async (f: File) => {
    try {
      const parsed = migrate(JSON.parse(await f.text()));
      if (!confirm(`Importer cette sauvegarde (${parsed.xp} XP, ${Object.keys(parsed.srs).length} mots) ? Ta progression actuelle sera remplacée.`)) return;
      await replaceState(parsed);
      setMsg("Sauvegarde importée avec succès.");
    } catch {
      setMsg("Ce fichier n'est pas une sauvegarde valide du Voyage de Lisa.");
    }
  };

  return (
    <>
      <SectionTitle>Sauvegarde</SectionTitle>
      <Card className="space-y-3 p-4">
        <p className="text-sm text-muted">Une copie automatique est faite chaque jour sur l&apos;appareil (14 jours conservés). Exporte régulièrement un fichier pour ne jamais rien perdre.</p>
        <LastExport />
        <div className="flex flex-wrap gap-2">
          <Button size="sm" icon="download" onClick={exportJson}>
            Exporter
          </Button>
          <Button size="sm" variant="secondary" icon="upload" onClick={() => fileRef.current?.click()}>
            Importer
          </Button>
          <Button size="sm" variant="secondary" icon="clock" onClick={async () => setBackups(await listBackups())}>
            Copies automatiques
          </Button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => e.target.files?.[0] && void importJson(e.target.files[0])} />
        </div>
        {msg && <p className="text-sm text-forest">{msg}</p>}
        {backups && (
          <ul className="divide-y divide-line-soft rounded-xl border border-line/80">
            {backups.length === 0 && <li className="p-3 text-sm text-muted">Aucune copie pour l&apos;instant.</li>}
            {backups.map((b) => (
              <li key={b.key} className="flex items-center gap-3 p-3 text-sm">
                <span className="flex-1">
                  {new Date(b.at).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}
                  <span className="block text-xs text-muted">
                    {b.xp} XP, {b.words} mots
                  </span>
                </span>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={async () => {
                    const st = await getBackup(b.key);
                    if (st && confirm("Restaurer cette copie ? Ta progression actuelle sera remplacée.")) {
                      await replaceState(st);
                      setMsg("Copie restaurée.");
                    }
                  }}
                >
                  Restaurer
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}

function Install() {
  const standalone = useClientValue(isStandalonePwa, true);
  if (standalone) return null;
  return (
    <>
      <SectionTitle>Installer sur iPhone</SectionTitle>
      <Card className="p-4 text-sm">
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Ouvre ce site dans Safari.</li>
          <li>Touche le bouton Partager (carré avec une flèche).</li>
          <li>Choisis « Sur l&apos;écran d&apos;accueil », puis « Ajouter ».</li>
        </ol>
        <p className="mt-2 text-muted">L&apos;application s&apos;ouvrira alors en plein écran et fonctionnera hors ligne.</p>
      </Card>
    </>
  );
}

function LastExport() {
  const s = useAppState()!;
  const at = s.settings.lastExportAt;
  return (
    <p className="text-sm text-ink">
      {at ? `Dernier fichier exporté le ${new Date(at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}.` : "Aucun fichier exporté pour l'instant."}
    </p>
  );
}
