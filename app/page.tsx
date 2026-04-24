"use client";

import Link from "next/link";
import HeroMachine from "@/components/HeroMachine";
import DemoMachine from "@/components/DemoMachine";

export default function Home() {
  return (
    <main>
      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-14 h-[58px] bg-cream/90 backdrop-blur-md border-b border-border/50">
        <span className="font-elite text-[19px] tracking-wide text-ink">
          TypeWriter<span className="text-dusty-rose">.</span>io
        </span>
        <ul className="hidden md:flex gap-10 list-none">
          {["about", "demo", "pricing"].map((s) => (
            <li key={s}>
              <a
                href={`#${s}`}
                className="font-courier text-[11px] tracking-[3px] uppercase text-ink-light hover:text-dusty-rose transition-colors"
              >
                {s}
              </a>
            </li>
          ))}
        </ul>
        <Link
          href="/app"
          className="font-courier text-[11px] tracking-[2.5px] uppercase text-cream bg-ink px-5 py-2.5 shadow-[4px_4px_0_#c8687a] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#c8687a] transition-all"
        >
          Open App →
        </Link>
      </nav>

      {/* ════════════════════════
          HERO
      ════════════════════════ */}
      <section
        id="hero"
        className="min-h-screen flex flex-col justify-center items-center text-center px-10 pt-24 pb-16 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% -5%, rgba(221,208,240,0.38) 0%, transparent 65%), radial-gradient(ellipse 55% 35% at 85% 85%, rgba(245,200,200,0.22) 0%, transparent 55%), radial-gradient(ellipse 45% 45% at 15% 70%, rgba(192,221,213,0.18) 0%, transparent 55%), #f7f2e8",
        }}
      >
        {/* Decorative rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] w-[700px] h-[700px] rounded-full border border-mauve/14 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] w-[1050px] h-[1050px] rounded-full border border-mauve/7 pointer-events-none" />

        <div
          className="animate-rise flex items-center gap-2.5 font-vt text-[14px] tracking-[5px] uppercase text-mauve mb-7"
          style={{ animationDelay: "0s" }}
        >
          <span className="block w-8 h-px bg-mauve opacity-50" />
          Est. 1952 · Digitally Reimagined
          <span className="block w-8 h-px bg-mauve opacity-50" />
        </div>

        <h1
          className="animate-rise font-elite text-[clamp(58px,10vw,108px)] leading-[0.95] tracking-[-2px] text-ink mb-2"
          style={{ animationDelay: "0.1s" }}
        >
          Write like
          <br />
          it&apos;s{" "}
          <span className="font-playfair italic text-dusty-rose tracking-normal">
            beautiful.
          </span>
        </h1>

        <p
          className="animate-rise font-fell italic text-[21px] text-ink-faded mb-12"
          style={{ animationDelay: "0.2s" }}
        >
          A real-time typewriter for the romantics of the internet.
        </p>

        <div
          className="animate-rise flex gap-3.5 justify-center flex-wrap mb-16"
          style={{ animationDelay: "0.3s" }}
        >
          <Link
            href="/app"
            className="font-courier text-[12px] tracking-[2.5px] uppercase text-cream bg-ink px-8 py-3.5 shadow-[4px_4px_0_#c8687a] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#c8687a] transition-all border-none cursor-pointer"
          >
            Start Typing ↗
          </Link>
          <a
            href="#about"
            className="font-courier text-[12px] tracking-[2.5px] uppercase text-ink-mid bg-transparent border-[1.5px] border-border px-8 py-3.5 hover:border-ink-mid hover:bg-ink/[0.04] transition-all cursor-pointer"
          >
            Learn More
          </a>
        </div>

        <div
          className="animate-rise"
          style={{
            animationDelay: "0.4s",
            filter: "drop-shadow(0 28px 56px rgba(20,12,4,0.22))",
          }}
        >
          <HeroMachine />
        </div>
      </section>

      {/* ════════════════════════
          ABOUT
      ════════════════════════ */}
      <section
        id="about"
        className="px-14 py-28 bg-parchment relative"
      >
        <div className="dashed-top absolute top-0 left-0 right-0" />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          {/* Text */}
          <div>
            <p className="font-vt text-[13px] tracking-[4px] uppercase text-sage mb-3.5">
              // About
            </p>
            <h2 className="font-elite text-[clamp(34px,4vw,52px)] leading-[1.1] text-ink mb-5">
              Writing is
              <br />
              <em className="font-playfair italic text-mauve not-italic">
                a ritual.
              </em>
            </h2>
            <p className="font-courier text-[15.5px] leading-[1.9] text-ink-light mb-4">
              TypeWriter.io brings back the tactile joy of putting words on
              paper — the clack of each key, the carriage rolling forward, the
              paper inching up after every line.
            </p>
            <p className="font-courier text-[15.5px] leading-[1.9] text-ink-light mb-4">
              Built for writers, journalers, poets, and anyone who believes that{" "}
              <em>how</em> you write shapes what you write. Distraction-free.
              Beautifully analog. Digitally delivered.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-9">
              {[
                { n: "12k", l: "Writers daily" },
                { n: "4.8★", l: "Avg. rating" },
                { n: "28", l: "Sound packs" },
                { n: "∞", l: "Words written" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="bg-cream border-[1.5px] border-border p-5 shadow-[3px_3px_0_#ddd5bc]"
                >
                  <div className="font-vt text-[48px] text-dusty-rose leading-none">
                    {s.n}
                  </div>
                  <div className="font-courier text-[11px] tracking-[1.5px] uppercase text-ink-faded">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Paper pile illustration */}
          <div className="relative h-[420px] flex items-center justify-center">
            <div
              className="absolute w-[272px] h-[362px] border border-[#d8ceb8] shadow-[3px_3px_12px_rgba(20,12,4,0.22)]"
              style={{
                background: "linear-gradient(160deg,#fffdf7,#fdf5e4)",
                transform: "rotate(7deg) translate(28px,8px)",
              }}
            />
            <div
              className="absolute w-[272px] h-[362px] border border-[#d8ceb8] shadow-[3px_3px_12px_rgba(20,12,4,0.22)]"
              style={{
                background: "linear-gradient(160deg,#fff9f8,#fdeee8)",
                transform: "rotate(-4deg) translate(-12px,4px)",
              }}
            />
            <div
              className="absolute w-[272px] h-[362px] border border-[#d8ceb8] bg-[#fffdf7] flex flex-col p-[30px_26px] gap-[11px]"
              style={{ transform: "rotate(1deg)" }}
            >
              {[
                "full","line","short","full","line","xs","full","line","short","full","line","full","short","line","xs","full","line",
              ].map((t, i) =>
                t === "line" ? (
                  <div key={i} className="h-px bg-[#e4dac8]" />
                ) : t === "full" ? (
                  <div key={i} className="h-[9px] rounded-[1px] bg-ink opacity-[0.72]" />
                ) : t === "short" ? (
                  <div key={i} className="h-[9px] w-[68%] rounded-[1px] bg-ink opacity-50" />
                ) : (
                  <div key={i} className="h-[9px] w-[42%] rounded-[1px] bg-ink opacity-40" />
                )
              )}
              <div className="flex items-center gap-0.5">
                <div className="h-[9px] w-[30%] rounded-[1px] bg-ink opacity-40" />
                <span className="inline-block w-[9px] h-[15px] bg-dusty-rose rounded-[1px] animate-blink align-bottom" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════
          DEMO PREVIEW
      ════════════════════════ */}
      <section
        id="demo"
        className="px-14 py-28 relative"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 30% 50%, rgba(221,208,240,0.16) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 80% 30%, rgba(245,200,200,0.14) 0%, transparent 60%), #f7f2e8",
        }}
      >
        <div className="max-w-[820px] mx-auto text-center">
          <p className="font-vt text-[13px] tracking-[4px] uppercase text-sage mb-3.5">
            // See it in action
          </p>
          <h2 className="font-elite text-[clamp(34px,4vw,52px)] leading-[1.1] text-ink mb-14">
            Watch the words
            <br />
            <em className="font-playfair italic text-mauve not-italic">
              come alive.
            </em>
          </h2>

          <DemoMachine />

          <p className="font-fell italic text-[16px] text-ink-faded mt-7">
            Real keystrokes. Real rhythm. Real writing.
          </p>
          <div className="mt-8">
            <Link
              href="/app"
              className="inline-block font-courier text-[12px] tracking-[2.5px] uppercase text-cream bg-ink px-8 py-3.5 shadow-[4px_4px_0_#c8687a] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#c8687a] transition-all"
            >
              Try It Yourself →
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════
          PRICING
      ════════════════════════ */}
      <section id="pricing" className="px-14 py-28 bg-parchment relative">
        <div className="dashed-top absolute top-0 left-0 right-0" />
        <div className="max-w-[1060px] mx-auto text-center">
          <p className="font-vt text-[13px] tracking-[4px] uppercase text-sage mb-3.5">
            // Pricing
          </p>
          <h2 className="font-elite text-[clamp(34px,4vw,52px)] leading-[1.1] text-ink mb-16">
            Simple, honest
            <br />
            <em className="font-playfair italic text-mauve not-italic">
              plans.
            </em>
          </h2>

          <div className="grid md:grid-cols-3 gap-6 items-start">
            {/* Free */}
            <div className="bg-cream border-[1.5px] border-border p-10 text-left shadow-[4px_4px_0_#ddd5bc] hover:-translate-y-1.5 hover:shadow-[4px_9px_0_#ddd5bc] transition-all">
              <PlanTag label="Free" />
              <PlanPrice price="$0" period="forever free" />
              <PlanFeatures items={["Unlimited typing sessions","3 paper styles","Basic click sounds","Export as .txt"]} />
              <PlanButton label="Start Free" href="/app" />
            </div>

            {/* Pro (featured) */}
            <div className="bg-ink border-[1.5px] border-ink text-cream p-10 text-left -translate-y-2.5 shadow-[4px_4px_0_#c8687a] hover:-translate-y-4 hover:shadow-[4px_10px_0_#c8687a] transition-all">
              <PlanTag label="Pro" featured />
              <PlanPrice price="$7" period="per month" featured />
              <PlanFeatures
                featured
                items={[
                  "Everything in Free",
                  "12 vintage paper textures",
                  "28 authentic key sound packs",
                  "Export as .pdf with letterhead",
                  "Ink color customization",
                  "Cloud autosave",
                ]}
              />
              <PlanButton label="Get Pro" href="/app" featured />
            </div>

            {/* Studio */}
            <div className="bg-cream border-[1.5px] border-border p-10 text-left shadow-[4px_4px_0_#ddd5bc] hover:-translate-y-1.5 hover:shadow-[4px_9px_0_#ddd5bc] transition-all">
              <PlanTag label="Studio" />
              <PlanPrice price="$19" period="per month" />
              <PlanFeatures items={["Everything in Pro","Collaboration mode","Custom sound uploads","API access","Priority support"]} />
              <PlanButton label="Contact Us" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-ink text-parchment px-14 py-10 flex justify-between items-center flex-wrap gap-4">
        <span className="font-elite text-[18px]">
          TypeWriter<span className="text-dusty-rose">.</span>io
        </span>
        <span className="font-courier text-[12px] text-parchment/40 tracking-wide">
          © 1952–2024 · Made with ♥ and ink ribbons
        </span>
      </footer>
    </main>
  );
}

/* ── Pricing sub-components ── */
function PlanTag({ label, featured }: { label: string; featured?: boolean }) {
  return (
    <p className={`font-vt text-[13px] tracking-[4px] uppercase mb-2.5 ${featured ? "text-[#f0c0c8]" : "text-sage"}`}>
      ✦ {label}
    </p>
  );
}

function PlanPrice({ price, period, featured }: { price: string; period: string; featured?: boolean }) {
  return (
    <>
      <div className={`font-elite text-[54px] leading-none mb-1 ${featured ? "text-cream" : "text-ink"}`}>
        {price}
      </div>
      <div className={`font-courier text-[12px] tracking-wide mb-6 ${featured ? "text-cream/50" : "text-ink-faded"}`}>
        {period}
      </div>
      <div className={`h-px mb-5 ${featured ? "bg-cream/15" : "bg-border"}`} />
    </>
  );
}

function PlanFeatures({ items, featured }: { items: string[]; featured?: boolean }) {
  return (
    <ul className="flex flex-col gap-3 mb-7">
      {items.map((item) => (
        <li key={item} className={`font-courier text-[13.5px] flex gap-2 leading-[1.5] ${featured ? "text-cream/80" : "text-ink-light"}`}>
          <span className={`text-[9px] mt-[3px] flex-shrink-0 ${featured ? "text-[#f0c0c8]" : "text-rose"}`}>✦</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function PlanButton({ label, href, featured }: { label: string; href?: string; featured?: boolean }) {
  const cls = `w-full font-courier text-[11px] tracking-[2.5px] uppercase py-3 cursor-pointer transition-all border-[1.5px] ${
    featured
      ? "bg-dusty-rose border-dusty-rose text-white hover:bg-[#b05868] hover:border-[#b05868]"
      : "bg-transparent border-ink text-ink hover:bg-ink hover:text-cream"
  }`;
  if (href) return <a href={href} className={cls}>{label}</a>;
  return <button className={cls}>{label}</button>;
}
