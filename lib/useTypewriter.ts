"use client";

import { useCallback, useRef, useState } from "react";

export interface TypewriterState {
  lines: string[];
  lineIdx: number;
  col: number;
  caps: boolean;
}

const MAX_COLS = 54;

function playClick(type: "key" | "return" | "backspace") {
  let actx: AudioContext | null = null;
  try {
    actx = new (window.AudioContext || (window as any).webkitAudioContext)();
  } catch {
    return;
  }
  const buf = actx.createBuffer(1, actx.sampleRate * 0.18, actx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) {
    const t = i / actx.sampleRate;
    if (type === "return") {
      d[i] = (Math.random() * 2 - 1) * Math.exp(-t * 22) * 0.5;
      d[i] += Math.sin(2 * Math.PI * 85 * t) * Math.exp(-t * 15) * 0.28;
    } else if (type === "backspace") {
      d[i] = (Math.random() * 2 - 1) * Math.exp(-t * 65) * 0.22;
    } else {
      d[i] = (Math.random() * 2 - 1) * Math.exp(-t * 85) * 0.32;
      d[i] +=
        Math.sin(2 * Math.PI * (650 + Math.random() * 550) * t) *
        Math.exp(-t * 130) *
        0.14;
    }
  }
  const src = actx.createBufferSource();
  src.buffer = buf;
  const gain = actx.createGain();
  gain.gain.value = 0.65;
  src.connect(gain);
  gain.connect(actx.destination);
  src.start();
}

export function useTypewriter() {
  const [twState, setTwState] = useState<TypewriterState>({
    lines: [""],
    lineIdx: 0,
    col: 0,
    caps: false,
  });

  const handleKey = useCallback((key: string, shift: boolean) => {
    setTwState((prev) => {
      const next = {
        lines: [...prev.lines],
        lineIdx: prev.lineIdx,
        col: prev.col,
        caps: prev.caps,
      };

      if (key === "Enter") {
        playClick("return");
        next.lines.push("");
        next.lineIdx++;
        next.col = 0;
        return next;
      }

      if (key === "Backspace") {
        playClick("backspace");
        const ln = next.lines[next.lineIdx];
        if (ln.length > 0) {
          next.lines[next.lineIdx] = ln.slice(0, -1);
          next.col = Math.max(0, next.col - 1);
        } else if (next.lineIdx > 0) {
          next.lines.splice(next.lineIdx, 1);
          next.lineIdx--;
          next.col = next.lines[next.lineIdx].length;
        }
        return next;
      }

      if (key === "CapsLock") {
        next.caps = !next.caps;
        return next;
      }

      if (key === "Tab") {
        // handled by recursive call below — just insert 4 spaces
        const spaces = "    ";
        if (next.lines[next.lineIdx].length + spaces.length > MAX_COLS) return next;
        playClick("key");
        next.lines[next.lineIdx] += spaces;
        next.col = next.lines[next.lineIdx].length;
        return next;
      }

      if (["Shift", "Control", "Alt", "Meta"].includes(key)) return next;
      if (key.length !== 1) return next;

      // Auto-wrap
      if (next.lines[next.lineIdx].length >= MAX_COLS) {
        playClick("return");
        next.lines.push("");
        next.lineIdx++;
        next.col = 0;
      }

      let ch = key;
      if (shift || next.caps) ch = ch.toUpperCase();

      playClick("key");
      next.lines[next.lineIdx] += ch;
      next.col = next.lines[next.lineIdx].length;
      return next;
    });
  }, []);

  const stats = (() => {
    const full = twState.lines.join("\n");
    const words = full.trim()
      ? full.trim().split(/\s+/).filter(Boolean).length
      : 0;
    return {
      line: twState.lineIdx + 1,
      col: twState.col + 1,
      words,
      chars: full.replace(/\n/g, "").length,
      caps: twState.caps,
    };
  })();

  const carriageProgress = Math.min(twState.col / MAX_COLS, 1);
  const paperOffset = Math.max(0, twState.lines.length - 9) * 30.4;
  const fullText = twState.lines.join("\n");

  return { twState, handleKey, stats, carriageProgress, paperOffset, fullText };
}
