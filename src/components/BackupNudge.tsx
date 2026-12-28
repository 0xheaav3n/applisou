"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/primitives";
import { backupDue, exportBackup, snoozeBackup } from "@/lib/backup";
import { useSyncStatus } from "@/lib/sync";
import type { AppState } from "@/lib/state/types";

/** Monthly reminder to export a backup file, shown only when no cloud copy is kept. */
export function BackupNudge({ s, now }: { s: AppState; now: number }) {
  const sync = useSyncStatus();
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <p role="status" className="mt-4 flex items-center gap-2 rounded-2xl bg-forest-soft px-4 py-3 text-[13.5px] text-forest">
        <Icon name="check" size={17} className="shrink-0" />
        Sauvegarde exportée. Range le fichier dans Fichiers ou iCloud Drive.
      </p>
    );
  }
  if (!backupDue(s, sync.configured && !!sync.email, now)) return null;
  return (
    <section aria-labelledby="backup-title" className="mt-4 rounded-[var(--radius-card)] border-2 border-sun/50 bg-sun-soft p-4">
      <p id="backup-title" className="flex items-center gap-2 text-[15px] font-bold text-sun-ink">
        <Icon name="download" size={18} className="shrink-0" />
        Mets ton voyage à l&apos;abri
      </p>
      <p className="mt-1 text-[13.5px] leading-snug text-ink">
        Ta progression n&apos;existe que sur ce téléphone. Un fichier de sauvegarde par mois suffit pour ne jamais la perdre.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button size="sm" icon="download" onClick={() => setDone(exportBackup())}>
          Exporter
        </Button>
        <Button size="sm" variant="secondary" onClick={() => snoozeBackup()}>
          Dans une semaine
        </Button>
      </div>
    </section>
  );
}
