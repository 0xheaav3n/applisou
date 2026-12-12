import Link from "next/link";

export const metadata = { title: "Hors ligne" };

export default function OfflinePage() {
  return (
    <div className="relative z-10 mx-auto flex min-h-dvh max-w-sm flex-col items-center justify-center px-6 text-center">
      <h1 className="text-2xl font-semibold">Tu es hors ligne</h1>
      <p className="mt-2 text-muted">Cette page n&apos;a pas encore été enregistrée sur l&apos;appareil. Les pages déjà ouvertes, tes leçons et tes révisions restent disponibles.</p>
      <Link href="/" className="mt-6 rounded-2xl bg-forest px-5 py-3 font-semibold text-paper">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
