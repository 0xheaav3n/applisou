"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { StageDiveLayer } from "@/components/StageDive";
import { StableDoors } from "@/components/StableDoors";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { BigCelebration } from "./BigCelebration";
import { CoinFlight } from "./CoinFlight";
import { Companion, LookCtx } from "./Companion";
import { DEFAULT_LOOK } from "@/lib/look";
import { Icon } from "./ui/Icon";
import { NavGlyph, type NavGlyphName } from "./NavGlyph";
import { usePortalTaps } from "./PortalIn";
import { useEveningTheme } from "@/lib/evening";
import { Button, IconBadge, Kicker, ListGroup, cx } from "./ui/primitives";
import { shortPlace, WORLDS } from "@/content";
import { setHaptics } from "@/lib/haptics";
import { addTime } from "@/lib/state/actions";
import {
  getStatus,
  hydrate,
  resetToFresh,
  update,
  useAppState,
  useStoreStatus,
} from "@/lib/state/store";
import { startSync } from "@/lib/sync";
import { useOnline } from "@/lib/hooks";

const NAV: {
  href: string;
  label: string;
  icon: NavGlyphName;
  also?: string[];
}[] = [
  { href: "/", label: "Accueil", icon: "home" },
  { href: "/adventure", label: "Aventure", icon: "map", also: ["/world", "/everyday"] },
  {
    href: "/vocabulary",
    label: "Mots",
    icon: "book",
    also: ["/yard", "/garden"],
  },
  { href: "/professor", label: "Professeur", icon: "chat" },
  {
    href: "/profile",
    label: "Profil",
    icon: "user",
    also: ["/collection", "/album"],
  },
];

const IMMERSIVE = [
  "/lesson",
  "/boss",
  "/vocabulary/review",
  "/vocabulary/discover",
  "/yard/play",
  "/yard/groom",
  "/practice",
  "/session",
  "/professor/scenario",
  "/offline",
];

export function AppShell({ children }: { children: ReactNode }) {
  const state = useAppState();
  const status = useStoreStatus();
  usePortalTaps();
  useEveningTheme();
  const pathname = usePathname();
  const immersive = IMMERSIVE.some(
    (p) => pathname === p || pathname.startsWith(p + "/"),
  );
  const online = useOnline();
  // the launch screen: shown once each time the app is opened, until Lisa touches it
  const [launched, setLaunched] = useState(
    () =>
      typeof window !== "undefined" &&
      sessionStorage.getItem(LAUNCH_KEY) === "1",
  );

  useEffect(() => {
    void hydrate();
  }, []);

  useEffect(() => {
    if (status !== "ready") return;
    // the service worker is registered once the app has loaded, then warms its offline cache
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/" })
        .then(async (reg) => {
          await navigator.serviceWorker.ready;
          (reg.active ?? navigator.serviceWorker.controller)?.postMessage(
            "warm",
          );
        })
        .catch(() => {});
    }
    return startSync();
  }, [status]);

  useActiveTime(status === "ready");

  useEffect(() => {
    if (!state) return;
    setHaptics(state.settings.haptics);
    document.documentElement.dataset.reducedMotion =
      state.settings.reducedMotion === "on"
        ? "true"
        : state.settings.reducedMotion === "off"
          ? "false"
          : "system";
  }, [
    state?.settings.haptics,
    state?.settings.reducedMotion,
    state,
  ]);

  // dark theme: chosen in the profile, or following the phone when set to "Auto"
  const theme = state?.settings.theme;
  useEffect(() => {
    if (!theme) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && mq.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      if (dark)
        document
          .querySelector('meta[name="theme-color"]')
          ?.setAttribute("content", "#1b1a17");
      else document.documentElement.dispatchEvent(new Event("eo:theme-light"));
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);


  if (status === "error") return <StorageError />;
  if (!state) return <Splash />;
  if (!launched)
    return (
      <LookCtx.Provider value={state.profile.look ?? DEFAULT_LOOK}>
        <Splash
          onStart={() => {
            sessionStorage.setItem(LAUNCH_KEY, "1");
            setLaunched(true);
          }}
        />
      </LookCtx.Provider>
    );
  const look = state.profile.look ?? DEFAULT_LOOK;
  if (!state.profile.onboarded)
    return (
      <LookCtx.Provider value={look}>
        <Onboarding />
      </LookCtx.Provider>
    );

  const rm = state.settings.reducedMotion;
  return (
    <LookCtx.Provider value={look}>
      <MotionConfig
        reducedMotion={rm === "on" ? "always" : rm === "off" ? "never" : "user"}
      >
        <div className="relative z-10 mx-auto min-h-dvh max-w-[560px] md:max-w-[820px]">
          {!online && (
            <div
              className="pt-safe sticky top-0 z-40 flex items-center justify-center gap-2 bg-night px-4 pb-2 text-[13px] font-medium text-paper"
              role="status"
            >
              <Icon name="wifiOff" size={16} /> Hors ligne : ta progression
              reste sur l&apos;appareil
            </div>
          )}
          <main className={immersive ? "" : "pb-nav"}>
            <motion.div
              key={pathname}
              initial={
                immersive
                  ? { opacity: 0, y: 10 }
                  : { opacity: 0, y: 16, filter: "blur(6px)" }
              }
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transitionEnd: { filter: "none" },
              }}
              transition={{
                duration: immersive ? 0.32 : 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {children}
            </motion.div>
          </main>
          {!immersive && <BottomNav pathname={pathname} />}
          <Celebrations />
          <StageDiveLayer />
          <CoinFlight />
        </div>
      </MotionConfig>
    </LookCtx.Provider>
  );
}

/** Counts active study time: 15-second ticks while the app is visible and used recently. */
function useActiveTime(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let last = Date.now();
    const touch = () => (last = Date.now());
    const events = ["pointerdown", "keydown", "touchstart", "scroll"] as const;
    events.forEach((e) => window.addEventListener(e, touch, { passive: true }));
    const id = setInterval(() => {
      if (document.visibilityState === "visible" && Date.now() - last < 90_000)
        update((s) => addTime(s, 15));
    }, 15_000);
    return () => {
      clearInterval(id);
      events.forEach((e) => window.removeEventListener(e, touch));
    };
  }, [enabled]);
}

function BottomNav({ pathname }: { pathname: string }) {
  return (
    <nav
      aria-label="Navigation principale"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[560px] px-3 pb-[max(var(--safe-bottom),10px)]"
    >
      <ul className="glass glass-dock pointer-events-auto grid h-[var(--nav-h)] grid-cols-5 rounded-[26px] px-1">
        {NAV.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : [item.href, ...(item.also ?? [])].some((h) =>
                  pathname.startsWith(h),
                );
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "relative flex h-full flex-col items-center justify-center gap-0.5 text-[11.5px] transition-colors",
                  active
                    ? "font-extrabold text-forest"
                    : "font-bold text-muted hover:text-ink",
                )}
              >
                <span className="relative grid h-9 w-14 place-items-center">
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-2xl border-2 border-forest/35 bg-forest/10"
                      transition={{
                        type: "spring",
                        stiffness: 520,
                        damping: 38,
                      }}
                    />
                  )}
                  <motion.span
                    className="relative"
                    animate={
                      active
                        ? { scale: [1, 1.18, 1], rotate: [0, -6, 0] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.4 }}
                  >
                    <NavGlyph name={item.icon} active={active} />
                  </motion.span>
                </span>
                <span className="relative leading-none">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Shown while the saved progress is read from the device: Come Back waiting on the meadow. */
/** Remembers, for this visit, that the launch screen has been passed. */
const LAUNCH_KEY = "eo-launched";

/**
 * The launch screen: the front of Come Back's box. While the journal loads, the doors stay shut;
 * once it is ready, they open, Come Back looks out, and a touch anywhere starts the game.
 */
function Splash({ onStart }: { onStart?: () => void }) {
  const ready = !!onStart;
  const inner = (
    <>
      <div className="text-center">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.22em] text-forest/70">
          An English journey
        </p>
        <p className="mt-1 font-display text-[34px] font-bold leading-none text-forest-dark">
          Le voyage de Lisa
        </p>
      </div>
      <StableDoors className="mt-6 max-w-[320px]" open={ready} />
      {ready ? (
        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.5 }}
          className="mt-6 block"
        >
          <span className="launch-blink rounded-full bg-paper/80 px-5 py-2.5 text-[16px] font-extrabold text-forest-dark shadow-[0_2px_0_rgba(0,0,0,0.08)]">
            Touche l&apos;écran pour commencer
          </span>
        </motion.span>
      ) : (
        <p className="mt-4 flex justify-center gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-2 w-2 animate-pulse rounded-full bg-forest/60"
              style={{ animationDelay: `${i * 180}ms` }}
            />
          ))}
        </p>
      )}
    </>
  );
  const cls =
    "fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(120%_80%_at_50%_100%,#f3e3c3,#e9dcc0_45%,#cfe2e6)] px-8";
  return ready ? (
    <button
      type="button"
      onClick={onStart}
      className={
        cls +
        " w-full cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-forest/30"
      }
      aria-label="Commencer : touche l'écran pour ouvrir le carnet"
      autoFocus
    >
      {inner}
    </button>
  ) : (
    <div className={cls} role="status" aria-label="Chargement">
      {inner}
    </div>
  );
}

function StorageError() {
  const { error } = getStatus();
  return (
    <div className="relative z-10 mx-auto grid min-h-dvh max-w-md place-items-center p-6 text-center">
      <div>
        <Companion size={120} mood="sad" />
        <h1 className="mt-4 text-2xl font-semibold">
          Impossible de lire ta progression
        </h1>
        <p className="mt-2 text-sm text-muted">
          Les données enregistrées sur cet appareil semblent endommagées (
          {error}). Rien n&apos;a été écrasé. Tu peux restaurer une sauvegarde
          depuis le profil, ou repartir de zéro.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Link href="/profile" className="font-semibold text-forest underline">
            Ouvrir le profil pour restaurer une sauvegarde
          </Link>
          <Button
            variant="secondary"
            onClick={() =>
              confirm(
                "Repartir de zéro ? Les données illisibles seront remplacées.",
              ) && resetToFresh()
            }
          >
            Repartir de zéro
          </Button>
        </div>
      </div>
    </div>
  );
}

const STOPS = WORLDS.map((w) =>
  w.country === "France" ? "Bretagne" : shortPlace(w.region),
);

function Onboarding() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [companion, setCompanion] = useState("Come Back");
  const [level, setLevel] = useState<"A2" | "B1">("A2"); // stored as a code, never shown
  const enter = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -12 },
    transition: { duration: 0.25 },
  };
  return (
    <div className="relative z-10 mx-auto flex min-h-dvh max-w-md flex-col px-6 pt-safe pb-safe">
      <div className="flex flex-1 flex-col justify-center py-8">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="0"
              {...enter}
              className="flex flex-col items-center text-center"
            >
              <Companion size={156} mood="happy" float />
              <Kicker tone="orange" className="mt-6">
                Sept pays, trente minutes par jour
              </Kicker>
              <h1 className="mt-2 text-[38px] font-semibold leading-[1.05]">
                Le voyage de Lisa
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Un grand voyage à travers le monde anglophone, qui commence en
                Bretagne, à La Chapelle-des-Fougeretz, avec ton cheval Come
                Back. À chaque étape : révision espacée, grammaire expliquée en
                français, écoute, lecture, écriture et oral.
              </p>
              <ol
                className="mt-7 flex flex-wrap justify-center gap-x-1.5 gap-y-2 text-[13px] font-semibold text-forest"
                aria-label={`Les ${STOPS.length} étapes du voyage`}
              >
                {STOPS.map((stop, i) => (
                  <li key={stop} className="flex items-center gap-1.5">
                    <span className="rounded-full border border-forest/20 bg-paper px-3 py-1.5">
                      {stop}
                    </span>
                    {i < STOPS.length - 1 && (
                      <span className="h-px w-2.5 bg-forest/30" aria-hidden />
                    )}
                  </li>
                ))}
              </ol>
            </motion.div>
          )}
          {step === 1 && (
            <motion.div key="1" {...enter} className="w-full">
              <Companion size={112} mood="think" className="mx-auto" />
              <h2 className="mt-5 text-center text-[28px] font-semibold leading-tight">
                Faisons connaissance
              </h2>
              <p className="mt-1.5 text-center text-[15px] text-muted">
                Ces informations restent uniquement sur cet appareil.
              </p>
              <label className="mt-7 block">
                <span className="mb-1.5 block text-[13px] font-semibold text-ink">
                  Ton prénom
                </span>
                <input
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ton prénom"
                  autoComplete="given-name"
                  className="h-14 w-full rounded-[var(--radius-control)] border border-line bg-paper px-4 text-lg outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10"
                  maxLength={40}
                />
              </label>
              <label className="mt-5 block">
                <span className="mb-1.5 block text-[13px] font-semibold text-ink">
                  Le nom de ton compagnon de voyage
                </span>
                <input
                  value={companion}
                  onChange={(e) => setCompanion(e.target.value)}
                  className="h-14 w-full rounded-[var(--radius-control)] border border-line bg-paper px-4 text-lg outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10"
                  maxLength={24}
                />
              </label>
              <fieldset className="mt-5">
                <legend className="mb-1.5 block text-[13px] font-semibold text-ink">Ton anglais aujourd&apos;hui</legend>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      ["A2", "Pas à pas", "Je suis toutes les leçons depuis le début"],
                      ["B1", "Je me débrouille", "Je valide les premières étapes par un examen"],
                    ] as const
                  ).map(([v, l, d]) => (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={level === v}
                      onClick={() => setLevel(v)}
                      className={cx(
                        "rounded-[var(--radius-control)] border px-3 py-2.5 text-left transition-colors",
                        level === v ? "border-forest bg-forest/10 ring-4 ring-forest/10" : "border-line bg-paper",
                      )}
                    >
                      <span className={cx("block text-[16px] font-extrabold", level === v ? "text-forest" : "text-ink")}>{l}</span>
                      <span className="block text-[12.5px] leading-snug text-muted">{d}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="2" {...enter} className="w-full">
              <h2 className="text-[28px] font-semibold leading-tight">
                Comment ça marche
              </h2>
              <p className="mt-1.5 text-[15px] text-muted">
                Quatre règles du voyage, pour avancer sans pression.
              </p>
              <ListGroup className="mt-6">
                {(
                  [
                    [
                      "clock",
                      "forest",
                      "Une séance par jour",
                      "Révision, leçon, pratique, écoute ou oral, puis bilan : 30 minutes, ou la durée que tu choisis dans ton profil. Tu peux t'arrêter et reprendre à tout moment.",
                    ],
                    [
                      "repeat",
                      "teal",
                      "La révision espacée",
                      "Chaque mot revient au bon moment. Il n'est « maîtrisé » qu'après plusieurs rappels réussis sur plusieurs semaines.",
                    ],
                    [
                      "flag",
                      "orange",
                      "Un examen par monde",
                      "C'est l'examen — pas l'XP — qui ouvre l'étape suivante du voyage.",
                    ],
                    [
                      "shield",
                      "sun",
                      "Aucune pression",
                      "Une série manquée n'efface rien : des boucliers la protègent.",
                    ],
                  ] as const
                ).map(([icon, tone, t, d]) => (
                  <div key={t} className="flex gap-3.5 px-4 py-4">
                    <IconBadge icon={icon} tone={tone} size={38} />
                    <span>
                      <span className="block text-[15px] font-semibold">
                        {t}
                      </span>
                      <span className="mt-0.5 block text-[13.5px] leading-snug text-muted">
                        {d}
                      </span>
                    </span>
                  </div>
                ))}
              </ListGroup>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="pb-5 pt-2">
        <div
          className="mb-3 flex justify-center gap-1.5"
          role="progressbar"
          aria-label="Étapes de bienvenue"
          aria-valuemin={1}
          aria-valuemax={3}
          aria-valuenow={step + 1}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cx(
                "h-1.5 rounded-full transition-all duration-300",
                i === step
                  ? "w-7 bg-forest"
                  : i < step
                    ? "w-1.5 bg-forest/40"
                    : "w-1.5 bg-line",
              )}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          {step > 0 && (
            <Button
              variant="ghost"
              size="lg"
              onClick={() => setStep(step - 1)}
              className="shrink-0 px-3"
            >
              Retour
            </Button>
          )}
          <Button
            size="lg"
            className="flex-1"
            disabled={step === 1 && !name.trim()}
            onClick={() => {
              if (step < 2) setStep(step + 1);
              else
                update((s) => {
                  s.profile.name = name.trim();
                  s.profile.companionName = companion.trim() || "Come Back";
                  s.profile.startLevel = level;
                  s.profile.onboarded = true;
                });
            }}
          >
            {step < 2 ? "Continuer" : "Commencer l'aventure"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function Celebrations() {
  const state = useAppState();
  const c = state?.celebrations[0];
  const big =
    c &&
    ["boss", "level", "achievement", "evolution", "streak"].includes(c.kind);
  useEffect(() => {
    if (!c) return;
    if (!big) {
      const t = setTimeout(() => dismiss(c.id), 2600);
      return () => clearTimeout(t);
    }
  }, [c, big]);
  if (!state || !c) return null;
  return (
    <AnimatePresence>
      {big ? (
        <BigCelebration
          key={c.id}
          c={c}
          state={state}
          onClose={() => dismiss(c.id)}
        />
      ) : (
        <motion.div
          key={c.id}
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          className="pt-safe pointer-events-none fixed inset-x-0 top-2 z-50 flex justify-center px-4"
          role="status"
        >
          <div className="flex items-center gap-2.5 rounded-full bg-forest-dark py-2.5 pl-3 pr-4 text-sm font-semibold text-paper shadow-[var(--shadow-lift)]">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-sun text-ink">
              <Icon
                name={c.kind === "shield" ? "shield" : "sparkle"}
                size={14}
              />
            </span>
            {c.title}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function dismiss(id: string) {
  update(
    (s) => {
      s.celebrations = s.celebrations.filter((x) => x.id !== id);
    },
    { skipAchievements: true },
  );
}
