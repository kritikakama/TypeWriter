"use client";

import { useEffect, useState } from "react";

const DEMO_TEXT =
  "Dear diary,\n\nToday the world felt small\nand beautiful — like a pressed\nflower between old pages...";

export default function DemoMachine() {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let idx = 0;
    let timeout: ReturnType<typeof setTimeout>;

    function type() {
      if (idx <= DEMO_TEXT.length) {
        setDisplayed(DEMO_TEXT.slice(0, idx));
        idx++;
        timeout = setTimeout(type, idx < 14 ? 110 : 50 + Math.random() * 38);
      } else {
        timeout = setTimeout(() => {
          idx = 0;
          type();
        }, 3500);
      }
    }

    timeout = setTimeout(type, 800);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div
      className="rounded-[14px] border-2 border-[#b8b0a0] p-[22px_26px_26px] relative"
      style={{
        background: "linear-gradient(165deg,#dad2c0 0%,#cac2b0 100%)",
        boxShadow:
          "0 24px 64px rgba(20,12,4,0.24), inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -2px 0 rgba(20,12,4,0.1)",
      }}
    >
      {/* Top bar with rail */}
      <div className="flex items-center gap-3.5 mb-3">
        <Knob />
        <div
          className="flex-1 h-[13px] rounded-[7px] border border-[#706860] relative"
          style={{
            background: "linear-gradient(180deg,#a09080,#888070)",
            boxShadow: "inset 0 3px 5px rgba(0,0,0,0.35)",
          }}
        >
          {/* Animated carriage head */}
          <div
            className="absolute top-[-10px] w-[44px] h-[30px] rounded-[4px] border-[1.5px] border-[#a09888] animate-carriage"
            style={{
              background: "linear-gradient(180deg,#dcd4c4,#c8c0b0)",
              boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
            }}
          >
            <div
              className="absolute inset-[7px_8px] rounded-[2px] border border-black/30"
              style={{ background: "linear-gradient(180deg,rgba(180,45,25,0.35),rgba(10,4,0,0.7))" }}
            />
          </div>
        </div>
        <Knob />
      </div>

      {/* Paper slot */}
      <div
        className="h-[18px] rounded-[3px] mb-0"
        style={{
          background: "#100a02",
          boxShadow: "inset 0 3px 6px rgba(0,0,0,0.7)",
        }}
      />

      {/* Paper */}
      <div
        className="bg-[#fffdf7] border border-[#ddd5c0] border-b-0 min-h-[210px] p-[20px_28px_14px] font-courier text-[15px] leading-[2] text-ink text-left relative paper-ruled"
        style={{ boxShadow: "0 -4px 12px rgba(20,12,4,0.07)" }}
      >
        {/* Margin line */}
        <div className="absolute top-0 bottom-0 left-[46px] w-px bg-[rgba(210,70,70,0.28)]" />
        <span className="whitespace-pre-wrap">{displayed}</span>
        <span className="inline-block w-[9px] h-[17px] bg-ink animate-blink align-text-bottom ml-[1px]" />
      </div>

      {/* Bottom bar */}
      <div
        className="h-[26px] rounded-[0_0_10px_10px] border border-[#aea6a0] border-t-0 flex items-center justify-center gap-1"
        style={{ background: "linear-gradient(90deg,#beb6a6,#cec6b6,#beb6a6)" }}
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className="w-[11px] h-[11px] rounded-[2px] border border-[#908880]"
            style={{ background: "radial-gradient(circle at 40% 30%,#ece4d4,#b0a898)" }}
          />
        ))}
      </div>
    </div>
  );
}

function Knob() {
  return (
    <div
      className="w-[26px] h-[26px] rounded-full flex-shrink-0 border-2 border-[#7a6858]"
      style={{
        background: "radial-gradient(circle at 35% 30%,#ece0cc,#9a8870)",
        boxShadow: "0 3px 6px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.2)",
      }}
    />
  );
}
