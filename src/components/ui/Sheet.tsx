"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { Icon } from "./Icon";

/** Bottom sheet dialog (iPhone-friendly). */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title?: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-40 flex items-end justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label="Fermer" className="absolute inset-0 bg-ink/35" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
            className="relative max-h-[88dvh] w-full max-w-[560px] md:max-w-[640px] overflow-y-auto rounded-t-[1.75rem] bg-cream px-5 pt-3 shadow-[var(--shadow-lift)] pb-safe"
          >
            <div className="sticky top-0 z-10 -mx-5 flex items-center justify-between bg-cream px-5 pb-2 pt-1">
              <span className="mx-auto mb-1 block h-1.5 w-10 rounded-full bg-line" />
            </div>
            <div className="mb-3 flex items-center justify-between gap-3">
              {title && <h2 className="text-[22px] font-semibold">{title}</h2>}
              <button type="button" onClick={onClose} aria-label="Fermer" className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-line/70 bg-paper text-muted transition-colors active:bg-cream-2">
                <Icon name="x" size={20} />
              </button>
            </div>
            <div className="pb-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
