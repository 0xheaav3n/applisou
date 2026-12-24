"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { getWord } from "@/content/vocab";
import { YARD_THEMES, YARD_THEME_BY_ID, type YardTheme } from "@/content/yard";
import { ToolIcon } from "@/components/groom/ToolIcon";
import { SpeakInline } from "@/components/run/audio";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Card, IconBadge, LinkButton, ListGroup, ListRow, PageHeader, SectionTitle } from "@/components/ui/primitives";
import { useAppState } from "@/lib/state/store";

/** L'anglais de l'écurie: the words and instructions of a working yard, theme by theme, with a short session for each. */
export default function YardPage() {
  return (
    <Suspense>
      <Yard />
    </Suspense>
  );
}

function Yard() {
  const p = useSearchParams();
  const theme = YARD_THEME_BY_ID[p.get("t") ?? ""];
  const s = useAppState();
  if (!s) return null;
  return theme ? <ThemeSheet theme={theme} /> : <Hub />;
}

function seen(theme: YardTheme, srs: Record<string, unknown>) {
  return theme.words.filter((w) => srs[w]).length;
}

function Hub() {
  const s = useAppState()!;
  return (
    <div className="pb-nav">
      <PageHeader title="Anglais de l'écurie" subtitle="Les mots et les consignes du travail avec les chevaux" back="/vocabulary" />
      <div className="px-5">
        <Link href="/yard/groom" className="edge edge-line press mb-4 flex items-center gap-4 rounded-[var(--radius-card)] border-2 border-line bg-paper p-4">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-forest/10">
            <ToolIcon id="body-brush" size={44} />
          </span>
          <span className="flex-1">
            <span className="block font-display text-[19px] leading-tight text-ink">Préparer {s.profile.companionName}</span>
            <span className="mt-0.5 block text-[13px] leading-snug text-muted">Mini-jeu : suis les consignes en anglais et fais son pansage, outil par outil.</span>
          </span>
          <Icon name="right" size={20} className="text-muted" />
        </Link>
        <ListGroup>
          {YARD_THEMES.map((t) => (
            <ListRow
              key={t.id}
              href={`/yard?t=${t.id}`}
              icon={t.icon as IconName}
              tone="forest"
              title={t.title}
              detail={`${t.subtitle} · ${seen(t, s.srs)}/${t.words.length} mots déjà vus`}
            />
          ))}
        </ListGroup>
        <p className="mt-4 text-[13px] leading-relaxed text-muted">
          L&apos;anglais courant des écuries d&apos;Irlande et du Royaume-Uni. Chaque écurie a ses habitudes et ses mots : n&apos;hésite pas à demander à tes collègues comment ils disent les choses.
        </p>
      </div>
    </div>
  );
}

function ThemeSheet({ theme }: { theme: YardTheme }) {
  const s = useAppState()!;
  return (
    <div className="pb-nav">
      <PageHeader title={theme.title} subtitle={theme.subtitle} back="/yard" right={<IconBadge icon={theme.icon as IconName} size={48} />} />
      <div className="px-5">
        <LinkButton href={`/yard/play?t=${theme.id}`} size="lg" full icon="play">
          S&apos;entraîner sur ce thème
        </LinkButton>
        <p className="mt-2 text-center text-[13px] text-muted">
          {seen(theme, s.srs)}/{theme.words.length} mots déjà vus. Les nouveaux mots rejoignent tes révisions.
        </p>

        <SectionTitle>Les mots</SectionTitle>
        <ListGroup>
          {theme.words.map((id) => {
            const w = getWord(id);
            if (!w) return null;
            return (
              <div key={id} className="flex items-center gap-3 px-4 py-3">
                <span className="min-w-0 flex-1">
                  <span className="block text-[16px] font-semibold leading-snug text-ink">{w.en}</span>
                  <span className="block text-[14px] leading-snug text-muted">{w.fr}</span>
                </span>
                <SpeakInline text={w.en} />
              </div>
            );
          })}
        </ListGroup>

        <SectionTitle>Les consignes</SectionTitle>
        <div className="space-y-3">
          {theme.phrases.map((ph) => (
            <Card key={ph.en} className="border-2 border-line p-4">
              <div className="flex items-start gap-2">
                <p className="min-w-0 flex-1 font-display text-[18px] font-semibold leading-snug text-ink">{ph.en}</p>
                <SpeakInline text={ph.en} className="-mr-1 -mt-1" />
              </div>
              <p className="mt-1 text-[14px] text-muted">{ph.fr}</p>
              {ph.note && (
                <p className="mt-2 flex gap-1.5 text-[13px] leading-snug text-teal-ink">
                  <Icon name="bulb" size={16} className="mt-px shrink-0" />
                  <span>{ph.note}</span>
                </p>
              )}
            </Card>
          ))}
        </div>

        <p className="mt-8 text-center">
          <Link href="/yard" className="text-[14px] font-semibold text-teal-ink underline underline-offset-4">
            Tous les thèmes de l&apos;écurie
          </Link>
        </p>
      </div>
    </div>
  );
}
