"use client";
import { useState, useEffect } from "react";

export default function ClockDisplay() {
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const m = String(Math.floor(secs / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return (
    <span className="font-vt text-[18px] tracking-[3px] text-ink-faded">
      {m}:{s}
    </span>
  );
}
