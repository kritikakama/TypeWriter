"use client";

import { useEffect, useRef, useState } from "react";
import { useTypewriter } from "@/lib/useTypewriter";

// ── Key definitions ──────────────────────────────────────────
const KEY_ROWS: Array<Array<{ k: string; label?: string; top?: string; w?: "wide" | "xwide" | "space" | "enter" }>> = [
  [
    { k: "`", top: "~" }, { k: "1", top: "!" }, { k: "2", top: "@" }, { k: "3", top: "#" },
    { k: "4", top: "$" }, { k: "5", top: "%" }, { k: "6", top: "^" }, { k: "7", top: "&" },
    { k: "8", top: "*" }, { k: "9", top: "(" }, { k: "0", top: ")" }, { k: "-", top: "_" },
    { k: "=", top: "+" }, { k: "Backspace", label: "⌫", w: "wide" },
  ],
  [
    { k: "Tab", label: "Tab", w: "wide" },
    { k: "q", label: "Q" }, { k: "w", label: "W" }, { k: "e", label: "E" }, { k: "r", label: "R" },
    { k: "t", label: "T" }, { k: "y", label: "Y" }, { k: "u", label: "U" }, { k: "i", label: "I" },
    { k: "o", label: "O" }, { k: "p", label: "P" },
    { k: "[", top: "{" }, { k: "]", top: "}" }, { k: "\\", label: "| \\", w: "wide" },
  ],
  [
    { k: "CapsLock", label: "Caps Lock", w: "xwide" },
    { k: "a", label: "A" }, { k: "s", label: "S" }, { k: "d", label: "D" }, { k: "f", label: "F" },
    { k: "g", label: "G" }, { k: "h", label: "H" }, { k: "j", label: "J" }, { k: "k", label: "K" },
    { k: "l", label: "L" }, { k: ";", top: ":" }, { k: "'", top: '"' },
    { k: "Enter", label: "↵", w: "enter" },
  ],
  [
    { k: "Shift", label: "⇧ Shift", w: "xwide" },
    { k: "z", label: "Z" }, { k: "x", label: "X" }, { k: "c", label: "C" }, { k: "v", label: "V" },
    { k: "b", label: "B" }, { k: "n", label: "N" }, { k: "m", label: "M" },
    { k: ",", top: "<" }, { k: ".", top: ">" }, { k: "/", top: "?" },
    { k: "Shift", label: "⇧ Shift", w: "xwide" },
  ],
  [
    { k: "Control", label: "Ctrl", w: "wide" },
    { k: "Alt", label: "Alt", w: "wide" },
    { k: " ", label: "S P A C E", w: "space" },
    { k: "Alt", label: "Alt", w: "wide" },
    { k: "Control", label: "Ctrl", w: "wide" },
  ],
];

const widthMap = {
  wide: "w-[58px]",
  xwide: "w-[80px]",
  space: "w-[220px]",
  enter: "w-[66px]",
};

export default function TypewriterMachine() {
  const { handleKey, stats, carriageProgress, paperOffset, fullText } = useTypewriter();
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [hintVisible, setHintVisible] = useState(true);
  const trapRef = useRef<HTMLInputElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [carriagePx, setCarriagePx] = useState(0);

  // Update carriage position in pixels
  useEffect(() => {
    if (!railRef.current) return;
    const usable = railRef.current.offsetWidth - 54;
    setCarriagePx(carriageProgress * usable);
  }, [carriageProgress]);

  // Physical keyboard
  useEffect(() => {
    const skip = new Set(["F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12"]);
    const down = (e: KeyboardEvent) => {
      if (!skip.has(e.key) && e.key !== "Tab") e.preventDefault();
      setHintVisible(false);
      setPressedKeys((p) => new Set(p).add(e.key.toLowerCase()));
      handleKey(e.key, e.shiftKey);
    };
    const up = (e: KeyboardEvent) => {
      setPressedKeys((p) => {
        const n = new Set(p);
        n.delete(e.key.toLowerCase());
        return n;
      });
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, [handleKey]);

  const pressKey = (k: string) => {
    setHintVisible(false);
    handleKey(k, false);
    setPressedKeys((p) => new Set(p).add(k.toLowerCase()));
    setTimeout(() => setPressedKeys((p) => { const n = new Set(p); n.delete(k.toLowerCase()); return n; }), 130);
    trapRef.current?.focus();
  };

  return (
    <div
      className="flex-1 flex flex-col items-center py-9 px-5 pb-14 cursor-text"
      onClick={() => trapRef.current?.focus()}
    >
      {/* Hidden input to capture keyboard on mobile */}
      <input
        ref={trapRef}
        className="absolute w-px h-px opacity-0 pointer-events-none"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        readOnly
      />

      {/* ── MACHINE OUTER (carriage + paper slot) ── */}
      <div className="w-full max-w-[860px] relative">
        {/* Platen knobs */}
        <PlatenKnob side="left" />
        <PlatenKnob side="right" />

        {/* Carriage housing */}
        <div
          className="relative rounded-t-[9px] border-2 border-b-0 border-[#b8b0a0] px-12 pt-5 pb-0"
          style={{
            background: "linear-gradient(175deg,#ddd5c2 0%,#ccc4b0 55%,#c0b8a6 100%)",
            boxShadow: "0 -3px 14px rgba(20,12,4,0.08), inset 0 1px 0 rgba(255,255,255,0.5)",
          }}
        >
          {/* Guide rail */}
          <div className="flex items-center gap-2.5 mb-3">
            <GuideKnob />
            <div
              ref={railRef}
              className="flex-1 h-[11px] rounded-[6px] border border-[#686060] relative"
              style={{
                background: "linear-gradient(180deg,#9a9080,#787060)",
                boxShadow: "inset 0 3px 5px rgba(0,0,0,0.38)",
              }}
            >
              {/* Carriage head */}
              <div
                className="absolute top-[-13px] w-[54px] h-[36px] rounded-[5px] border-[1.5px] border-[#a89878] transition-[left] duration-[70ms] ease-linear carriage-head"
                style={{
                  left: carriagePx,
                  boxShadow: "0 3px 8px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.4)",
                }}
              >
                {/* Ribbon window */}
                <div
                  className="absolute top-2 left-[9px] right-[9px] h-[13px] rounded-[2px] border border-black/40"
                  style={{ background: "linear-gradient(180deg,rgba(190,50,30,0.45),rgba(10,4,0,0.85))" }}
                />
                {/* Striker arm */}
                <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-[3px] h-2 bg-ink-mid rounded-b-sm" />
              </div>
            </div>
            <GuideKnob />
          </div>

          {/* Ribbon assembly */}
          <div className="flex items-center px-5 mb-1">
            <Spool />
            <div
              className="flex-1 h-2 mx-0"
              style={{
                background: "linear-gradient(180deg,#280c04,#100400)",
                boxShadow: "0 1px 3px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,60,10,0.12)",
              }}
            />
            <Spool />
          </div>

          {/* Paper slot */}
          <div
            className="h-[22px] mx-2.5 rounded-t-[3px]"
            style={{
              background: "linear-gradient(180deg,#080400,#100800)",
              boxShadow: "inset 0 4px 8px rgba(0,0,0,0.8)",
            }}
          />
        </div>
      </div>

      {/* ── PAPER VIEWPORT ── */}
      <div
        className="w-full max-w-[860px] border-2 border-t-0 border-[#b8b0a0] relative"
        style={{ background: "#120e06" }}
      >
        {/* Side perforation strips */}
        <TapeStrip side="left" />
        <TapeStrip side="right" />

        <div
          className="h-[340px] overflow-hidden relative"
          style={{
            background: "#0c0804",
            boxShadow: "inset 28px 0 28px rgba(0,0,0,0.32), inset -28px 0 28px rgba(0,0,0,0.32)",
          }}
        >
          {/* The paper */}
          <div
            className="absolute left-6 right-6 bottom-0 min-h-[340px] font-courier text-[16px] leading-[1.9] text-ink paper-ruled paper-perf paper-margin border-t-[5px] border-[#f0e8d8] relative"
            style={{
              background: "#fffdf7",
              padding: "22px 44px 12px 56px",
              transform: `translateY(-${paperOffset}px)`,
              transition: "transform 0.38s cubic-bezier(0.22,0.61,0.36,1)",
              boxShadow: "0 -8px 24px rgba(0,0,0,0.3)",
            }}
          >
            <span className="whitespace-pre-wrap break-all">{fullText}</span>
            <span className="inline-block w-[10px] h-[18px] bg-ink animate-blink align-text-bottom ml-[1px] rounded-[1px]" />
          </div>
        </div>
      </div>

      {/* ── KEYBOARD BODY ── */}
      <div
        className="w-full max-w-[860px] border-2 border-t-[2.5px] border-[#aca4a0] rounded-b-[18px] px-10 pt-5 pb-6"
        style={{
          background: "linear-gradient(172deg,#ccc4b2 0%,#bcb4a4 38%,#b0a89a 100%)",
          borderTopColor: "#cac2b0",
          boxShadow:
            "0 14px 34px rgba(20,12,4,0.2), 0 28px 64px rgba(20,12,4,0.12), inset 0 1px 0 rgba(255,255,255,0.35)",
        }}
      >
        <div className="flex flex-col gap-[7px] items-center">
          {KEY_ROWS.map((row, ri) => (
            <div key={ri} className="flex gap-[5px] flex-wrap justify-center">
              {row.map((key, ki) => {
                const isPressed = pressedKeys.has(key.k.toLowerCase());
                const wClass = key.w ? widthMap[key.w] : "w-[38px]";
                const fontSize =
                  key.w === "enter" ? "text-[20px]" :
                  key.w === "space" ? "text-[11px] tracking-[3px]" :
                  key.w ? "text-[10px]" : "text-[13px]";

                return (
                  <button
                    key={`${ri}-${ki}`}
                    onMouseDown={(e) => { e.preventDefault(); pressKey(key.k); }}
                    className={`
                      ${wClass} h-[38px] rounded-[5px] font-courier font-bold text-ink-mid
                      typewriter-key ${fontSize}
                      flex ${key.top ? "flex-col gap-[1px]" : ""} items-center justify-center
                      ${isPressed ? "pressed" : ""}
                    `}
                  >
                    {key.top ? (
                      <>
                        <span className="text-[9px] opacity-[0.58] font-normal leading-none">{key.top}</span>
                        <span className="text-[12px] font-bold leading-none">{key.k}</span>
                      </>
                    ) : (
                      key.label ?? key.k.toUpperCase()
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Status bar */}
        <div className="flex justify-between items-center mt-4 pt-3.5 border-t border-white/[0.18]">
          {[
            { label: "Line", value: stats.line },
            { label: "Col", value: stats.col },
            { label: "Words", value: stats.words },
            { label: "Chars", value: stats.chars },
          ].map((s) => (
            <span key={s.label} className="font-vt text-[17px] tracking-[2px] uppercase text-ink/55">
              {s.label} <span className="text-dusty-rose">{s.value}</span>
            </span>
          ))}
          <span
            className="font-vt text-[17px] tracking-[2px] uppercase transition-opacity"
            style={{ opacity: stats.caps ? 1 : 0.28, color: stats.caps ? "#c8687a" : "inherit" }}
          >
            CAPS
          </span>
        </div>
      </div>

      {/* Machine feet */}
      <div className="w-full max-w-[860px] flex justify-between px-16">
        <Foot /><Foot />
      </div>

      {/* Hint */}
      {hintVisible && (
        <p className="font-fell italic text-[15px] text-ink-faded mt-5 animate-pulse-slow">
          ✦ click anywhere and start typing ✦
        </p>
      )}
    </div>
  );
}

/* ── Sub-components ── */

function PlatenKnob({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`absolute top-[34px] ${side === "left" ? "-left-[19px]" : "-right-[19px]"} w-[46px] h-[46px] rounded-full z-[6] platen-knob border-[2.5px] border-[#6a5838]`}
      style={{ boxShadow: "0 5px 12px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.28)" }}
    >
      <div
        className="absolute inset-[10px] rounded-full"
        style={{ background: "radial-gradient(circle at 38% 32%,#ccc0a0,#8a7858)", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.4)" }}
      />
      <div className="absolute top-[6px] left-[7px] w-[10px] h-[7px] rounded-full bg-white/22" />
    </div>
  );
}

function GuideKnob() {
  return (
    <div
      className="w-[22px] h-[22px] rounded-full flex-shrink-0 border-[1.5px] border-[#706050]"
      style={{
        background: "radial-gradient(circle at 35% 30%,#e0d8c8,#9a8870)",
        boxShadow: "0 2px 5px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.2)",
      }}
    />
  );
}

function Spool() {
  return (
    <div
      className="w-[26px] h-[26px] rounded-full flex-shrink-0 border-[1.5px] border-[#403020] flex items-center justify-center"
      style={{
        background: "radial-gradient(circle at 38% 35%,#a09070,#5a4830)",
        boxShadow: "inset 0 1px 3px rgba(0,0,0,0.5), 0 1px 3px rgba(0,0,0,0.3)",
      }}
    >
      <div className="w-[10px] h-[10px] rounded-full bg-[#30200c] border border-[#201008]" />
    </div>
  );
}

function TapeStrip({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`absolute top-0 bottom-0 w-6 flex flex-col items-center justify-around py-2 z-[2] ${
        side === "left"
          ? "left-0 border-r border-white/[0.04]"
          : "right-0 border-l border-white/[0.04]"
      }`}
      style={{ background: "#0c0804" }}
    >
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="w-[11px] h-[11px] rounded-full border border-white/[0.05]"
          style={{ background: "#060402" }}
        />
      ))}
    </div>
  );
}

function Foot() {
  return (
    <div
      className="w-[76px] h-[14px] rounded-b-[8px]"
      style={{
        background: "linear-gradient(180deg,#9a9080,#857565)",
        boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
      }}
    />
  );
}
