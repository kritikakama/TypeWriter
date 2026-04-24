"use client";

import Link from "next/link";
import TypewriterMachine from "@/components/TypewriterMachine";
import ClockDisplay from "@/components/ClockDisplay";

export default function AppPage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background:
          "radial-gradient(ellipse 90% 60% at 50% 0%, rgba(221,208,240,0.28) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 90% 90%, rgba(245,200,200,0.18) 0%, transparent 55%), #ede8dc",
      }}
    >
      {/* App bar */}
      <header className="sticky top-0 z-10 flex justify-between items-center px-12 h-[54px] bg-cream/92 backdrop-blur-md border-b border-border/50">
        <Link href="/" className="font-elite text-[17px] text-ink">
          TypeWriter<span className="text-dusty-rose">.</span>io
        </Link>
        <ClockDisplay />
        <Link
          href="/"
          className="font-courier text-[11px] tracking-[2px] uppercase text-ink-light border border-border px-4 py-1.5 hover:border-ink-mid hover:text-ink transition-all"
        >
          ← Back
        </Link>
      </header>

      {/* Machine */}
      <TypewriterMachine />
    </div>
  );
}

/* ── Live clock ── */
