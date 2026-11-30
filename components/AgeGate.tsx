"use client";

import { useEffect, useRef } from "react";
import { useAge } from "@/lib/store/age";

export default function AgeGate() {
  const { hydrated, verified, denied, confirm, deny, reset } = useAge();
  const show = hydrated && !verified;
  const yesRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!show) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    yesRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[60] grid animate-fade-in place-items-center bg-ink/95 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-gold/30 bg-surface p-6 text-center shadow-2xl sm:p-10">
        <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full border-2 border-gold font-display text-xl font-bold text-gold-light">
          18+
        </div>
        {denied ? (
          <>
            <h2 id="age-title" className="font-display text-2xl font-semibold">Access restricted</h2>
            <p className="mt-3 text-sm text-muted">
              Sorry, you must be of legal drinking age (18+) to visit Caleot Trading. Come back when you&apos;re older.
            </p>
            <button onClick={reset} className="mt-6 text-sm text-gold underline underline-offset-4">
              I made a mistake
            </button>
          </>
        ) : (
          <>
            <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">Welcome to Caleot Trading</p>
            <h2 id="age-title" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">Are you 18 or older?</h2>
            <p className="mt-3 text-sm text-muted">
              You must be of legal drinking age to enter this site. Please drink responsibly.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                ref={yesRef}
                onClick={confirm}
                className="min-h-12 rounded-full bg-gold font-semibold text-ink hover:bg-gold-light"
              >
                Yes, I am
              </button>
              <button onClick={deny} className="min-h-12 rounded-full border border-line font-semibold hover:bg-white/5">
                No
              </button>
            </div>
            <p className="mt-5 text-[0.7rem] text-muted">Your choice is remembered on this device.</p>
          </>
        )}
      </div>
    </div>
  );
}
