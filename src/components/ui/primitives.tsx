"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { haptic } from "@/lib/haptics";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

type Variant = "primary" | "secondary" | "ghost" | "danger" | "sun" | "quiet";
type Size = "sm" | "md" | "lg";

/** Chunky, tactile buttons: a darker bottom edge that the button sinks into when pressed. */
const VARIANTS: Record<Variant, string> = {
  primary: "btn-live edge edge-forest bg-forest text-paper hover:bg-forest-2",
  secondary: "edge edge-line bg-paper text-ink border-2 border-line hover:bg-cream",
  quiet: "edge edge-sm edge-line bg-forest/10 text-forest hover:bg-forest/15 [--edge-c:rgba(43,122,75,0.25)]",
  ghost: "bg-transparent text-forest hover:bg-forest/6 active:bg-forest/10",
  danger: "btn-live edge edge-bad bg-bad text-paper hover:brightness-105",
  sun: "btn-live edge edge-sun bg-sun text-ink hover:brightness-[1.04]",
};

const SIZES: Record<Size, string> = {
  sm: "min-h-10 py-1.5 px-4 text-[14.5px] rounded-xl gap-1.5",
  md: "min-h-12 py-2 px-5 text-[16px] rounded-2xl gap-2",
  lg: "min-h-14 py-2.5 px-6 text-[17px] rounded-2xl gap-2.5",
};

/** The big call to action of a screen catches the light now and then. */
const shine = (variant: Variant, size: Size) => size === "lg" && (variant === "primary" || variant === "sun") && "btn-shine";

/** A soft ring of light that spreads from where the finger touched (transform and opacity only). */
export function ripple(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rm = document.documentElement.dataset.reducedMotion;
  if (rm === "true" || (rm !== "false" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  const r = el.getBoundingClientRect();
  const dot = document.createElement("span");
  dot.className = el.classList.contains("btn-live") ? "btn-ripple" : "btn-ripple on-light";
  dot.style.left = `${e.clientX - r.left}px`;
  dot.style.top = `${e.clientY - r.top}px`;
  dot.style.setProperty("--ripple-s", String(Math.ceil((Math.hypot(r.width, r.height) / 12) * 1.1)));
  el.appendChild(dot);
  dot.addEventListener("animationend", () => dot.remove());
}

const BASE = "relative isolate overflow-hidden inline-flex items-center justify-center text-center leading-[1.15] [text-wrap:balance] font-extrabold tracking-[0.005em] transition-[background-color,filter,color] duration-150 ease-out disabled:opacity-45 disabled:pointer-events-none select-none";

export function Button({
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  full,
  className,
  children,
  onClick,
  onPointerDown,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size; icon?: IconName; iconRight?: IconName; full?: boolean }) {
  return (
    <button
      className={cx(BASE, SIZES[size], VARIANTS[variant], shine(variant, size), full && "w-full", className)}
      onPointerDown={(e) => {
        ripple(e);
        onPointerDown?.(e);
      }}
      onClick={(e) => {
        haptic("light");
        onClick?.(e);
      }}
      {...rest}
    >
      {icon && <Icon name={icon} size={size === "sm" ? 18 : 20} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === "sm" ? 18 : 20} />}
    </button>
  );
}

export function LinkButton({ href, variant = "primary", size = "md", icon, iconRight, full, className, children, onClick }: { href: string; variant?: Variant; size?: Size; icon?: IconName; iconRight?: IconName; full?: boolean; className?: string; children: ReactNode; onClick?: React.MouseEventHandler<HTMLAnchorElement> }) {
  return (
    <Link href={href} onPointerDown={ripple} onClick={onClick} className={cx(BASE, SIZES[size], VARIANTS[variant], shine(variant, size), full && "w-full", className)}>
      {icon && <Icon name={icon} size={size === "sm" ? 18 : 20} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === "sm" ? 18 : 20} />}
    </Link>
  );
}

/** "Posé" surface: paper + hairline. Pass `lifted` for the one element that should float. */
export function Card({ children, className, lifted, as: As = "div", ...rest }: { children: ReactNode; className?: string; lifted?: boolean; as?: "div" | "section" | "article" } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <As className={cx("relative rounded-[var(--radius-card)]", !/(^|\s)border-/.test(className ?? "") && "border-2 border-line", !/(^|\s)bg-/.test(className ?? "") && "bg-paper", lifted ? "shadow-[var(--shadow-soft)]" : !/(^|\s)shadow-/.test(className ?? "") && "shadow-[0_3px_0_var(--color-line)]", className)} {...rest}>
      {children}
    </As>
  );
}

export function ProgressBar({ value, className, color = "bg-forest", track = "bg-cream-2", label }: { value: number; className?: string; color?: string; track?: string; label?: string }) {
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className={cx("h-3 w-full overflow-hidden rounded-full", track, className)} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v * 100)} aria-label={label ?? "Progression"}>
      <motion.div className={cx("gloss h-full rounded-full", color)} initial={{ width: 0 }} animate={{ width: `${v * 100}%` }} transition={{ duration: 0.9, ease: [0.22, 0.9, 0.3, 1], delay: 0.15 }} />
    </div>
  );
}

export function Pill({ children, tone = "neutral", className }: { children: ReactNode; tone?: "neutral" | "forest" | "teal" | "orange" | "sun" | "good" | "bad"; className?: string }) {
  const tones = {
    neutral: "bg-cream-2 text-muted",
    forest: "bg-forest/10 text-forest",
    teal: "bg-teal-soft text-teal-ink",
    orange: "bg-orange-soft text-orange-ink",
    sun: "bg-sun-soft text-sun-ink",
    good: "bg-good-soft text-good",
    bad: "bg-bad-soft text-bad",
  };
  return <span className={cx("inline-flex h-6 items-center gap-1 whitespace-nowrap rounded-full px-2.5 text-xs font-semibold", tones[tone], className)}>{children}</span>;
}

/** Words arrive one after another, rising out of a blur and overshooting a hair before settling. */
export function BlurWords({ text, delay = 0, stagger = 0.09 }: { text: string; delay?: number; stagger?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block"
          style={{ marginRight: i < words.length - 1 ? "0.26em" : 0 }}
          initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
          animate={{ opacity: [0, 0.6, 1], y: [26, -3, 0], filter: ["blur(10px)", "blur(4px)", "blur(0px)"], transitionEnd: { filter: "none" } }}
          transition={{ duration: 0.7, times: [0, 0.55, 1], ease: "easeOut", delay: delay + i * stagger }}
        >
          {w}
        </motion.span>
      ))}
    </>
  );
}

export function PageHeader({ title, subtitle, back, right }: { title: string; subtitle?: string; back?: string; right?: ReactNode }) {
  return (
    <header className="pt-safe px-5 pb-4">
      {back && (
        <Link href={back} aria-label="Retour" className="-ml-2.5 mt-1 grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5 active:bg-ink/10">
          <Icon name="left" />
        </Link>
      )}
      <div className={cx("flex items-end gap-3", back ? "mt-1" : "pt-4")}>
        <div className="min-w-0 flex-1">
          <h1 className="text-[34px] font-bold leading-[1.08] text-ink" aria-label={title}>
            <BlurWords text={title} />
          </h1>
          {subtitle && (
            <motion.p className="mt-1.5 text-[15px] text-muted" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
              {subtitle}
            </motion.p>
          )}
        </div>
        {right}
      </div>
    </header>
  );
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-3 mt-8 flex items-end justify-between gap-3">
      <h2 className="text-[22px] font-bold leading-tight text-ink">{children}</h2>
      {action}
    </div>
  );
}

export function EmptyState({ icon = "leaf", title, children, action, level = 3 }: { icon?: IconName; title: string; children?: ReactNode; action?: ReactNode; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <div className="flex flex-col items-center px-6 py-10 text-center">
      <div className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-cream-2 text-forest">
        <Icon name={icon} size={30} />
      </div>
      <H className="text-lg font-semibold">{title}</H>
      {children && <div className="mt-1.5 max-w-xs text-sm text-muted">{children}</div>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Stat({ label, value, icon, tone = "text-forest" }: { label: string; value: ReactNode; icon?: IconName; tone?: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border-2 border-line bg-paper px-3.5 py-3 shadow-[0_3px_0_var(--color-line)]">
      <div className="flex items-center gap-1.5 text-xs font-medium text-muted">
        {icon && <Icon name={icon} size={15} className={tone} />}
        {label}
      </div>
      <div className="tabular text-[22px] font-extrabold leading-tight text-ink">{value}</div>
    </div>
  );
}

export function Spinner({ className }: { className?: string }) {
  return <span className={cx("inline-block h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent", className)} aria-label="Chargement" />;
}

export function Toggle({ checked, onChange, label, description }: { checked: boolean; onChange: (v: boolean) => void; label: string; description?: string }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-3">
      <span>
        <span className="block text-[15px] font-medium">{label}</span>
        {description && <span className="block text-xs text-muted">{description}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cx("relative h-[30px] w-[50px] shrink-0 rounded-full transition-colors", checked ? "bg-forest" : "bg-[#ddd2bd]")}
      >
        <span className={cx("absolute left-0 top-[3px] h-6 w-6 rounded-full bg-paper shadow-[0_1px_3px_rgba(0,0,0,0.2)] transition-transform", checked ? "translate-x-[23px]" : "translate-x-[3px]")} />
      </button>
    </label>
  );
}

/** Small sentence-case label above a title. Replaces the old all-caps tracked eyebrows. */
export function Kicker({ children, tone = "muted", className }: { children: ReactNode; tone?: "muted" | "orange" | "teal" | "forest" | "sun" | "good" | "paper"; className?: string }) {
  const tones = { muted: "text-muted", orange: "text-orange-ink", teal: "text-teal-ink", forest: "text-forest", sun: "text-sun-ink", good: "text-good", paper: "text-paper/75" };
  return <p className={cx("text-[13px] font-semibold leading-snug", tones[tone], className)}>{children}</p>;
}

/** Rounded square holding an icon, tinted by role. */
export function IconBadge({ icon, tone = "forest", size = 40, className }: { icon: IconName; tone?: "forest" | "teal" | "orange" | "sun" | "good" | "bad" | "neutral"; size?: number; className?: string }) {
  const tones = {
    forest: "bg-forest/10 text-forest",
    teal: "bg-teal-soft text-teal-ink",
    orange: "bg-orange-soft text-orange-ink",
    sun: "bg-sun-soft text-sun-ink",
    good: "bg-good-soft text-good",
    bad: "bg-bad-soft text-bad",
    neutral: "bg-cream-2 text-muted",
  };
  return (
    <span className={cx("grid shrink-0 place-items-center rounded-xl", tones[tone], className)} style={{ width: size, height: size }} aria-hidden>
      <Icon name={icon} size={Math.round(size * 0.5)} />
    </span>
  );
}

/** Grouped list (iOS-style): one paper surface, hairline separators between rows. */
export function ListGroup({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("overflow-hidden rounded-[var(--radius-card)] border-2 border-line bg-paper shadow-[0_3px_0_var(--color-line)] [&>*+*]:border-t-2 [&>*+*]:border-line-soft", className)}>{children}</div>;
}

/** A tappable row inside a ListGroup. */
export function ListRow({ href, onClick, icon, tone, title, detail, trailing, className }: { href?: string; onClick?: () => void; icon?: IconName; tone?: Parameters<typeof IconBadge>[0]["tone"]; title: ReactNode; detail?: ReactNode; trailing?: ReactNode; className?: string }) {
  const inner = (
    <>
      {icon && <IconBadge icon={icon} tone={tone} size={36} />}
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold leading-snug text-ink">{title}</span>
        {detail && <span className="mt-0.5 block text-[13px] leading-snug text-muted">{detail}</span>}
      </span>
      {trailing ?? ((href || onClick) && <Icon name="right" size={18} className="shrink-0 text-faint" />)}
    </>
  );
  const cls = cx("flex min-h-[60px] w-full items-center gap-3 px-4 py-3 text-left transition-colors", (href || onClick) && "hover:bg-cream/60 active:bg-cream-2/70", className);
  if (href) return <Link href={href} className={cls}>{inner}</Link>;
  if (onClick) return <button type="button" onClick={onClick} className={cls}>{inner}</button>;
  return <div className={cls}>{inner}</div>;
}

/** Passport stamp: a rotated double-ring seal used for passed exams. */
export function Stamp({ label, sub, tone = "orange", rotate = -12, size = 84, className }: { label: string; sub?: string; tone?: "orange" | "forest" | "teal"; rotate?: number; size?: number; className?: string }) {
  const color = tone === "orange" ? "var(--color-orange-ink)" : tone === "teal" ? "var(--color-teal-ink)" : "var(--color-forest)";
  return (
    <span
      className={cx("animate-stamp pointer-events-none inline-grid place-items-center rounded-full text-center", className)}
      style={{ width: size, height: size, color, border: `2.5px solid ${color}`, boxShadow: `inset 0 0 0 3px var(--color-paper), inset 0 0 0 4.5px ${color}`, ["--stamp-rot" as string]: `${rotate}deg`, transform: `rotate(${rotate}deg)`, opacity: 0.9 }}
      aria-hidden
    >
      <span className="px-2 leading-none">
        <span className="block font-display text-[13px] font-bold">{label}</span>
        {sub && <span className="mt-1 block text-[9.5px] font-semibold">{sub}</span>}
      </span>
    </span>
  );
}
