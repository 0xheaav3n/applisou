"use client";

import { useEffect, useState } from "react";
import { StableDoors } from "@/components/StableDoors";
import { Icon } from "@/components/ui/Icon";
import { Button, Spinner } from "@/components/ui/primitives";

export default function UnlockPage() {
  const [mode, setMode] = useState<"loading" | "open" | "gated" | "misconfigured" | "offline">("loading");
  const [code, setCode] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [welcome, setWelcome] = useState(false);

  useEffect(() => {
    fetch("/api/unlock", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { mode: "open" | "gated" | "misconfigured" }) => setMode(d.mode))
      .catch(() => setMode("offline"));
  }, []);

  useEffect(() => {
    if (mode === "open") window.location.replace("/");
  }, [mode]);

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh max-w-sm flex-col items-center justify-center px-6 text-center pt-safe pb-safe">
      <h1 className="text-[34px] font-semibold leading-tight">The English Odyssey</h1>
      <StableDoors className="mt-4 max-w-[300px]" open={mode !== "loading"} mood={welcome ? "cheer" : mode === "misconfigured" || err ? "sad" : "happy"} />
      {mode === "loading" || mode === "open" ? (
        <Spinner className="mt-6 text-forest" />
      ) : mode === "offline" ? (
        <p className="mt-3 text-muted">Connexion impossible. Reconnecte-toi à Internet pour déverrouiller l&apos;application la première fois.</p>
      ) : mode === "misconfigured" ? (
        <p className="mt-3 text-sm text-muted">
          Cette application privée n&apos;a pas encore de code d&apos;accès. L&apos;administrateur doit définir la variable d&apos;environnement <code className="rounded bg-cream-2 px-1">APP_ACCESS_CODE</code> sur l&apos;hébergeur, puis redéployer.
        </p>
      ) : (
        <form
          className="mt-6 w-full"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setErr(null);
            try {
              const r = await fetch("/api/unlock", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code }) });
              const d = (await r.json()) as { ok?: boolean; error?: string };
              if (r.ok && d.ok) {
                // Come Back is happy to see her, then the journal opens
                setWelcome(true);
                setTimeout(() => window.location.replace("/"), 650);
              } else setErr(d.error ?? "Code incorrect.");
            } catch {
              setErr("Connexion impossible.");
            } finally {
              setBusy(false);
            }
          }}
        >
          <p className="text-[15px] text-muted">Carnet privé. Saisis ton code d&apos;accès pour l&apos;ouvrir.</p>
          <input
            type="password"
            autoComplete="current-password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            aria-label="Code d'accès"
            placeholder="Code d'accès"
            className="mt-5 h-14 w-full rounded-[var(--radius-control)] border border-line bg-paper px-4 text-center text-lg tracking-wide outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10"
          />
          {err && (
            <p role="alert" className="mt-3 flex items-center justify-center gap-1.5 text-sm font-medium text-bad">
              <Icon name="info" size={16} /> {err}
            </p>
          )}
          <Button type="submit" size="lg" full className="mt-4" disabled={!code || busy}>
            {busy ? <Spinner className="h-5 w-5" /> : "Entrer"}
          </Button>
          <p className="mt-6 flex items-center justify-center gap-1.5 text-[13px] text-muted">
            <Icon name="lock" size={14} /> Accès sur invitation, sans inscription publique
          </p>
        </form>
      )}
    </div>
  );
}
