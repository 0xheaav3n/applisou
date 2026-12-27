"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { shortPlace, WORLDS } from "@/content";
import { Companion, ItemThumb } from "@/components/Companion";
import { WorldScene } from "@/components/WorldScene";
import { StampPress, useFreshStamps } from "@/components/rewards/StampPress";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Button, Card, PageHeader, ProgressBar, Stamp, cx } from "@/components/ui/primitives";
import { currentWorld, isWorldUnlocked } from "@/lib/engine/progression";
import { ACHIEVEMENTS, companionStage, DEAL_DISCOUNT, ensureDailyShop, ITEM_BY_ID, ITEMS, itemAvailability, levelInfo, nextStageLevel, shopPrice, SLOT_LABELS, STAGE_NAMES, type Item, type Slot } from "@/lib/engine/gamification";
import { todayKey } from "@/lib/engine/random";
import { acquireItem, equipItem } from "@/lib/state/actions";
import { update, useAppState } from "@/lib/state/store";

type Tab = "wardrobe" | "shop" | "achievements" | "trophies";
const SLOTS: Slot[] = ["hat", "outfit", "accessory", "backpack", "held"];
const SLOT_ICONS: Record<Slot, IconName> = { hat: "hat", outfit: "heart", accessory: "sparkle", backpack: "gift", held: "star" };

/** Where an item comes from, shown on its card (the backdrop tint follows it). */
type Source = { label: string; icon: IconName; glow: string; chip: string; foil?: boolean };
function sourceOf(item: Item): Source {
  const u = item.unlock;
  if (u.type === "default") return { label: "Départ", icon: "start", glow: "#DDE8DC", chip: "bg-forest/10 text-forest" };
  if (u.type === "coins") return { label: "Boutique", icon: "coin", glow: "#F8E6B4", chip: "bg-sun-soft text-sun-ink" };
  if (u.type === "level") return { label: "Niveau", icon: "bolt", glow: "#D6EBE8", chip: "bg-teal-soft text-teal-ink" };
  if (u.type === "event") return { label: "Événement", icon: "gift", glow: "#F3D6D2", chip: "bg-bad-soft text-bad", foil: true };
  if (u.type === "seasonal") return { label: "Saisonnier", icon: "leaf", glow: "#D6EBE8", chip: "bg-teal-soft text-teal-ink" };
  if (u.id.startsWith("boss-")) return { label: "Trophée d'étape", icon: "flag", glow: "#F7D9C4", chip: "bg-orange-soft text-orange-ink", foil: true };
  return { label: "Succès", icon: "trophy", glow: "#E4E6D2", chip: "bg-forest/10 text-forest" };
}

export default function CollectionPageRoute() {
  return (
    <Suspense>
      <CollectionPage />
    </Suspense>
  );
}

function CollectionPage() {
  const s = useAppState();
  const params = useSearchParams();
  // "/collection?tab=shop" opens the shop directly (link from the home screen)
  const [tab, setTab] = useState<Tab>(params.get("tab") === "shop" ? "shop" : "wardrobe");
  const [slot, setSlot] = useState<Slot>("hat");
  const [preview, setPreview] = useState<Item | null>(null);
  const [revealed, setRevealed] = useState<Item | null>(null);
  const shopDay = s?.inventory.shop?.day;
  // a new selection the first time the collection opens each day
  useEffect(() => {
    if (s && shopDay !== todayKey()) update((st) => void ensureDailyShop(st), { skipAchievements: true });
  }, [s, shopDay]);
  if (!s) return null;
  const lvl = levelInfo(s.xp);
  const stage = companionStage(lvl.level);
  const nextStage = nextStageLevel(lvl.level);
  const equipped = preview ? { ...s.inventory.equipped, [preview.slot]: preview.id } : s.inventory.equipped;
  const earned = ACHIEVEMENTS.filter((a) => s.achievements[a.id]).length;
  const world = currentWorld(s);
  const ownedCount = ITEMS.filter((i) => itemAvailability(i, s).owned).length;
  const lookKey = Object.values(equipped).join("|");
  const buy = (item: Item) => {
    update((st) => {
      if (acquireItem(st, item.id)) equipItem(st, item.id, item.slot);
    });
    setPreview(null);
    setRevealed(item);
  };

  return (
    <div>
      <PageHeader
        title="Collection"
        subtitle={`${s.profile.companionName}, ${STAGE_NAMES[stage].toLowerCase()}`}
        back="/profile"
        right={
          <span data-coin-target className="tabular mb-1 flex h-9 items-center gap-1.5 rounded-full border border-line/80 bg-paper px-3 text-sm font-bold" aria-label={`${s.coins} pièces`}>
            <Icon name="coin" size={18} className="text-sun" /> {s.coins}
          </span>
        }
      />
      <div className="px-5">
        {/* Dressing room: Come Back stands in front of the poster of the current stop */}
        <section className="relative overflow-hidden rounded-[var(--radius-sheet)] shadow-[var(--shadow-poster)]" aria-label="Cabine d'essayage">
          <div className="relative h-[250px]">
            <WorldScene worldId={world.id} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(22,24,30,0.78)] via-[rgba(22,24,30,0.15)] to-transparent" />
            <div className="absolute inset-x-0 bottom-[70px] mx-auto h-5 w-40 rounded-[50%] bg-black/25 blur-md" aria-hidden />
            <AnimatePresence mode="popLayout">
              <motion.div
                key={lookKey}
                className="absolute inset-x-0 bottom-[54px] flex justify-center"
                initial={{ scale: 0.92, y: 8, opacity: 0.6 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 22 }}
              >
                <Companion size={176} stage={stage} equipped={equipped} mood={preview ? "happy" : "idle"} float />
              </motion.div>
            </AnimatePresence>
            {preview && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-paper/85 px-3 py-1.5 text-[12.5px] font-semibold text-ink backdrop-blur"
              >
                <Icon name="eye" size={14} /> Essayage : {preview.name}
              </motion.p>
            )}
            <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3 text-paper">
              <div className="min-w-0">
                <p className="font-display text-[21px] font-semibold leading-tight">Niveau {lvl.level}</p>
                <p className="text-[12.5px] text-paper/80">{nextStage ? `Prochaine évolution au niveau ${nextStage}` : "Forme ultime atteinte"}</p>
                <ProgressBar value={lvl.progress} className="mt-1.5 h-1.5 w-[160px]" color="bg-sun" track="bg-paper/25" label="Progression du niveau" />
              </div>
              <p className="shrink-0 rounded-2xl bg-paper/15 px-3 py-1.5 text-right backdrop-blur">
                <span className="tabular block font-display text-[19px] font-semibold leading-none">
                  {ownedCount}
                  <span className="text-[13px] text-paper/70"> / {ITEMS.length}</span>
                </span>
                <span className="text-[11.5px] text-paper/80">objets</span>
              </p>
            </div>
          </div>
        </section>

        <div className="relative mt-5 grid grid-cols-4 gap-0.5 rounded-full border border-line/80 bg-paper p-1" role="tablist">
          {(
            [
              ["wardrobe", "Garde-robe"],
              ["shop", "Boutique"],
              ["achievements", "Succès"],
              ["trophies", "Passeport"],
            ] as const
          ).map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={cx("relative h-10 rounded-full text-[13px] font-semibold tracking-tight transition-colors", tab === id ? "text-paper" : "text-muted hover:text-ink")}>
              {tab === id && <motion.span layoutId="coll-tab" className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>

        {tab === "wardrobe" && (
          <>
            <div className="scrollbar-none -mx-5 mt-4 flex gap-2 overflow-x-auto px-5">
              {SLOTS.map((sl) => {
                const all = ITEMS.filter((i) => i.slot === sl);
                const mine = all.filter((i) => itemAvailability(i, s).owned).length;
                return (
                  <button
                    key={sl}
                    type="button"
                    onClick={() => setSlot(sl)}
                    className={cx("relative flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors", slot === sl ? "border-forest/30 text-forest" : "border-line bg-paper")}
                  >
                    {slot === sl && <motion.span layoutId="coll-slot" className="absolute inset-0 rounded-full bg-forest/10" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                    <Icon name={SLOT_ICONS[sl]} size={15} className="relative" />
                    <span className="relative">{SLOT_LABELS[sl]}</span>
                    <span className="tabular relative text-[11.5px] text-muted">
                      {mine}/{all.length}
                    </span>
                  </button>
                );
              })}
            </div>
            <motion.div key={slot} className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.045 } } }}>
              {s.inventory.equipped[slot] && (
                <motion.button
                  variants={CARD_IN}
                  type="button"
                  onClick={() => update((st) => equipItem(st, null, slot), { skipAchievements: true })}
                  className="press flex min-h-[13rem] flex-col items-center justify-center gap-1 rounded-[var(--radius-card)] border-2 border-dashed border-line text-sm font-medium text-muted"
                >
                  <Icon name="x" />
                  Retirer
                </motion.button>
              )}
              {ITEMS.filter((i) => i.slot === slot).map((item) => {
                const av = itemAvailability(item, s);
                const isEquipped = s.inventory.equipped[slot] === item.id;
                const src = sourceOf(item);
                const trying = preview?.id === item.id;
                return (
                  <motion.div key={item.id} variants={CARD_IN}>
                    <Card className={cx("relative flex h-full flex-col overflow-hidden p-0", isEquipped && "ring-2 ring-forest/60", trying && "ring-2 ring-sun")}>
                      <button
                        type="button"
                        onClick={() => setPreview(trying ? null : item)}
                        className={cx("relative grid h-[112px] place-items-center", src.foil && av.owned && "foil")}
                        style={{ background: `radial-gradient(circle at 50% 58%, ${src.glow} 0%, ${src.glow}66 45%, transparent 75%)` }}
                        aria-label={`Essayer : ${item.name}`}
                      >
                        <ItemThumb slot={item.slot} id={item.id} size={92} animated={av.owned} className={cx("drop-shadow-sm transition-[filter,opacity]", !av.owned && !av.available && "opacity-55 [filter:grayscale(0.9)_contrast(0.9)]")} />
                        {!av.owned && !av.available && (
                          <span className="absolute bottom-2 right-2 grid h-7 w-7 place-items-center rounded-full bg-paper/95 text-muted shadow-sm" aria-label="Verrouillé">
                            <Icon name="lock" size={13} />
                          </span>
                        )}
                        <span className={cx("absolute left-2 top-2 flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold", src.chip)}>
                          <Icon name={src.icon} size={11} /> {src.label}
                        </span>
                        {isEquipped && (
                          <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-forest text-paper shadow-sm" aria-label="Porté">
                            <Icon name="check" size={13} />
                          </span>
                        )}
                      </button>
                      <div className="flex flex-1 flex-col px-3 pb-3 pt-1 text-center">
                        <span className="text-sm font-semibold leading-tight">{item.name}</span>
                        <span className="mt-0.5 text-[11px] leading-tight text-muted">{item.description}</span>
                        <div className="mt-auto pt-2.5">
                          {av.owned ? (
                            <Button size="sm" full variant={isEquipped ? "secondary" : "primary"} onClick={() => update((st) => equipItem(st, isEquipped ? null : item.id, slot), { skipAchievements: true })}>
                              {isEquipped ? "Porté" : "Porter"}
                            </Button>
                          ) : av.available ? (
                            <Button size="sm" full variant="sun" onClick={() => buy(item)}>
                              {item.unlock.type === "coins" ? (
                                <>
                                  <Icon name="coin" size={16} /> {shopPrice(item, s)}
                                </>
                              ) : (
                                "Obtenir"
                              )}
                            </Button>
                          ) : (
                            <p className="flex items-center justify-center gap-1 rounded-xl bg-cream-2 px-2 py-2 text-center text-[11px] font-semibold leading-tight text-muted">
                              <Icon name="lock" size={13} className="shrink-0" /> {av.reason}
                            </p>
                          )}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </>
        )}

        {tab === "shop" && <Shop s={s} preview={preview} onTry={setPreview} onBuy={buy} onWear={(item) => update((st) => equipItem(st, item.id, item.slot), { skipAchievements: true })} />}

        {tab === "achievements" && (
          <>
          <p className="mt-4 text-[13px] text-muted">
            <span className="font-semibold text-ink">{earned}</span> succès sur {ACHIEVEMENTS.length}
          </p>
          <motion.div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.03 } } }}>
            {ACHIEVEMENTS.map((a) => {
              const got = s.achievements[a.id];
              return (
                <motion.div key={a.id} variants={CARD_IN}>
                  <Card className={cx("h-full p-3.5", got ? "foil" : "opacity-70")}>
                    <span
                      className={cx("grid h-11 w-11 place-items-center rounded-full", got ? "text-[#6B4C12] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_2px_6px_-2px_rgba(169,124,34,0.6)]" : "bg-cream-2 text-faint")}
                      style={got ? { background: "radial-gradient(circle at 35% 30%, #FCE7A2, #E8BC52 55%, #B98C2A)" } : undefined}
                    >
                      <Icon name={got ? "trophy" : "lock"} size={20} />
                    </span>
                    <p className="mt-2 text-sm font-semibold leading-tight">{a.title}</p>
                    <p className="mt-0.5 text-xs text-muted">{a.description}</p>
                    <p className="mt-1.5 text-[11px] font-semibold text-muted">{got ? `Obtenu le ${new Date(got).toLocaleDateString("fr-FR")}` : `+${a.coins} pièces`}</p>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
          </>
        )}

        {tab === "trophies" && (
          <Passport s={s} />
        )}
      </div>

      <AnimatePresence>{revealed && <Reveal item={revealed} name={s.profile.companionName} stage={stage} equipped={s.inventory.equipped} onClose={() => setRevealed(null)} />}</AnimatePresence>
    </div>
  );
}

/** The passport: one stamp per exam passed; a stamp never seen before is pressed onto the page. */
function Passport({ s }: { s: NonNullable<ReturnType<typeof useAppState>> }) {
  const fresh = useFreshStamps(WORLDS.filter((w) => s.bosses[w.id]?.passed).map((w) => w.id));
  let n = 0;
  return (
          <>
            <p className="mt-4 text-[13px] text-muted">Un tampon par examen réussi. Ton passeport se remplit d&apos;étape en étape.</p>
            <motion.div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.05 } } }}>
              {WORLDS.map((w) => {
                const b = s.bosses[w.id];
                const place = shortPlace(w.region);
                return (
                  <motion.div key={w.id} variants={CARD_IN}>
                    <Card className="flex h-full min-h-[12rem] flex-col items-center p-4 text-center">
                      <div className="grid h-[92px] place-items-center">
                        {b?.passed ? (
                          <StampPress fresh={fresh.has(w.id)} delay={fresh.has(w.id) ? 0.5 + n++ * 0.7 : 0} color={w.index % 2 ? "#a24a1c" : "#256b41"}>
                            <Stamp label={place} sub={`${b.bestScore} %`} size={88} rotate={w.index % 2 ? -10 : 8} tone={w.index % 2 ? "orange" : "forest"} />
                          </StampPress>
                        ) : (
                          <span className="grid h-[84px] w-[84px] place-items-center rounded-full border-2 border-dashed border-line text-faint" aria-hidden>
                            <Icon name={isWorldUnlocked(s, w.id) ? "flag" : "lock"} size={24} />
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-[14px] font-semibold leading-tight">{w.boss.name}</p>
                      <p className="mt-0.5 text-[12px] text-muted">{w.region}</p>
                      <p className={cx("mt-auto pt-2 text-[12px] font-semibold", b?.passed ? "text-good" : "text-muted")}>
                        {b?.passed ? "Examen réussi" : b ? `Meilleur score : ${b.bestScore} %` : "Pas encore tenté"}
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </>
  );
}

/** Time left before midnight, refreshed every half-minute. */
function useUntilMidnight() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(t);
  }, []);
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const min = Math.max(1, Math.ceil((end.getTime() - now) / 60_000));
  return min >= 60 ? `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}` : `${min} min`;
}

type ShopProps = { s: NonNullable<ReturnType<typeof useAppState>>; preview: Item | null; onTry: (i: Item | null) => void; onBuy: (i: Item) => void; onWear: (i: Item) => void };

/** Today's shop: six coin items picked for the day, one of them at a reduced price. */
function Shop({ s, preview, onTry, onBuy, onWear }: ShopProps) {
  const left = useUntilMidnight();
  const shop = s.inventory.shop?.day === todayKey() ? s.inventory.shop : null;
  const items = (shop?.ids ?? []).map((id) => ITEM_BY_ID[id]).filter(Boolean);
  const deal = items.find((i) => i.id === shop?.deal);
  const others = items.filter((i) => i !== deal);
  const allOwned = ITEMS.filter((i) => i.unlock.type === "coins").every((i) => s.inventory.owned.includes(i.id));

  const action = (item: Item, big = false) => {
    const owned = s.inventory.owned.includes(item.id);
    const worn = s.inventory.equipped[item.slot] === item.id;
    const price = shopPrice(item, s);
    if (owned)
      return (
        <Button size={big ? "md" : "sm"} full variant={worn ? "secondary" : "primary"} onClick={() => onWear(item)} disabled={worn}>
          {worn ? "Porté" : "Porter"}
        </Button>
      );
    if (s.coins < price)
      return (
        <p className="rounded-xl bg-cream-2 px-2 py-1.5 text-center leading-tight text-muted" aria-label={`${price} pièces, il te manque ${price - s.coins} pièces`}>
          <span className="tabular flex items-center justify-center gap-1 text-[13px] font-bold">
            <Icon name="coin" size={14} /> {price}
          </span>
          <span className="tabular block text-[11px]">encore {price - s.coins} à gagner</span>
        </p>
      );
    return (
      <Button size={big ? "md" : "sm"} full variant="sun" onClick={() => onBuy(item)} aria-label={`Acheter ${item.name} pour ${price} pièces`}>
        <Icon name="coin" size={16} /> {price}
      </Button>
    );
  };

  return (
    <div className="mt-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="font-display text-[22px] font-semibold leading-tight">Boutique du jour</p>
          <p className="text-[12.5px] text-muted">Une nouvelle sélection chaque jour à minuit.</p>
        </div>
        <span className="tabular flex shrink-0 items-center gap-1 rounded-full bg-cream-2 px-2.5 py-1 text-[12px] font-semibold text-muted" aria-label={`Nouvelle sélection dans ${left}`}>
          <Icon name="clock" size={13} /> {left}
        </span>
      </div>

      {allOwned ? (
        <Card className="mt-4 p-5 text-center">
          <p className="font-display text-[20px] font-semibold">Tu as tout acheté !</p>
          <p className="mt-1 text-[13px] text-muted">Toute la boutique est dans ta garde-robe. Bravo.</p>
        </Card>
      ) : !shop ? null : (
        <>
          {deal && (
            <Card className="relative mt-4 overflow-hidden p-0">
              <div className="flex items-center gap-3 p-3.5">
                <button
                  type="button"
                  onClick={() => onTry(preview?.id === deal.id ? null : deal)}
                  className={cx("relative grid h-[118px] w-[118px] shrink-0 place-items-center rounded-2xl", preview?.id === deal.id && "ring-2 ring-sun")}
                  style={{ background: "radial-gradient(circle at 50% 58%, #FBE3A0 0%, #F8E6B466 50%, transparent 78%)" }}
                  aria-label={`Essayer : ${deal.name}`}
                >
                  <ItemThumb slot={deal.slot} id={deal.id} size={104} />
                </button>
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange px-2 py-0.5 text-[11px] font-bold text-paper">
                    <Icon name="bolt" size={11} /> Affaire du jour · −{Math.round(DEAL_DISCOUNT * 100)} %
                  </span>
                  <p className="mt-1.5 text-[15px] font-semibold leading-tight">{deal.name}</p>
                  <p className="mt-0.5 text-[11.5px] leading-tight text-muted">{deal.description}</p>
                  {deal.unlock.type === "coins" && !s.inventory.owned.includes(deal.id) && (
                    <p className="tabular mt-1 text-[12px] text-faint line-through" aria-label={`Prix normal : ${deal.unlock.cost} pièces`}>
                      {deal.unlock.cost} pièces
                    </p>
                  )}
                  <div className="mt-2">{action(deal)}</div>
                </div>
              </div>
            </Card>
          )}
          <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
            {others.map((item) => {
              const trying = preview?.id === item.id;
              return (
                <Card key={item.id} className={cx("flex h-full flex-col overflow-hidden p-0", trying && "ring-2 ring-sun")}>
                  <button
                    type="button"
                    onClick={() => onTry(trying ? null : item)}
                    className="relative grid h-[104px] place-items-center"
                    style={{ background: "radial-gradient(circle at 50% 58%, #F8E6B4 0%, #F8E6B466 45%, transparent 75%)" }}
                    aria-label={`Essayer : ${item.name}`}
                  >
                    <ItemThumb slot={item.slot} id={item.id} size={86} />
                    <span className="absolute left-2 top-2 rounded-full bg-paper/90 px-2 py-0.5 text-[10.5px] font-semibold text-muted">{SLOT_LABELS[item.slot]}</span>
                  </button>
                  <div className="flex flex-1 flex-col px-3 pb-3 pt-1 text-center">
                    <span className="text-sm font-semibold leading-tight">{item.name}</span>
                    <div className="mt-auto pt-2.5">{action(item)}</div>
                  </div>
                </Card>
              );
            })}
          </div>
          <p className="mt-3 text-center text-[12px] text-muted">Touche un objet pour l&apos;essayer. Ce qui n&apos;est pas en boutique aujourd&apos;hui reviendra un autre jour.</p>
        </>
      )}
    </div>
  );
}

const CARD_IN = {
  hidden: { opacity: 0, y: 14, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 320, damping: 26 } },
};

/** "Nouvel objet" moment after a purchase: rays, the item landing, then Come Back already wearing it. */
function Reveal({ item, name, stage, equipped, onClose }: { item: Item; name: string; stage: ReturnType<typeof companionStage>; equipped: Record<string, string>; onClose: () => void }) {
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[rgba(20,22,28,0.62)] px-6 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Nouvel objet : ${item.name}`}
        className="relative w-full max-w-[340px] overflow-hidden rounded-[28px] bg-paper px-6 pb-6 pt-7 text-center shadow-2xl"
        initial={{ scale: 0.85, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative mx-auto grid h-[170px] w-[170px] place-items-center">
          <div className="reveal-rays absolute inset-[-40px] rounded-full" aria-hidden />
          <div className="absolute inset-4 rounded-full" style={{ background: "radial-gradient(circle, #FFF3C4 0%, #F6CF6A66 50%, transparent 72%)" }} aria-hidden />
          <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}>
            <ItemThumb slot={item.slot} id={item.id} size={130} label={item.name} />
          </motion.div>
          {[
            [12, 22, 0.3],
            [150, 30, 0.5],
            [140, 140, 0.7],
            [20, 130, 0.9],
          ].map(([x, y, d]) => (
            <motion.span
              key={x}
              className="absolute text-sun"
              style={{ left: x, top: y }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 0.8] }}
              transition={{ delay: d, duration: 0.6 }}
              aria-hidden
            >
              <Icon name="sparkle" size={18} />
            </motion.span>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <p className="text-[13px] font-semibold text-orange-ink">Nouvel objet</p>
          <h2 className="mt-0.5 font-display text-[26px] font-semibold leading-tight">{item.name}</h2>
          <p className="mt-1 text-[13.5px] text-muted">{item.description}</p>
          <div className="mt-3 flex items-center justify-center gap-2 text-[13px] text-muted">
            <Companion size={54} stage={stage} equipped={equipped} mood="cheer" float={false} />
            <span>{name} le porte déjà.</span>
          </div>
          <Button full className="mt-4" onClick={onClose}>
            Super !
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
