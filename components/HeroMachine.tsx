export default function HeroMachine() {
  return (
    <svg
      width="620"
      height="330"
      viewBox="0 0 620 330"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ddd5c0" />
          <stop offset="55%" stopColor="#cac2ae" />
          <stop offset="100%" stopColor="#b8b09c" />
        </linearGradient>
        <linearGradient id="kG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8f0e0" />
          <stop offset="100%" stopColor="#d8d0c0" />
        </linearGradient>
        <linearGradient id="pG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffdf7" />
          <stop offset="100%" stopColor="#f5edd8" />
        </linearGradient>
        <radialGradient id="knG" cx="32%" cy="28%" r="65%">
          <stop offset="0%" stopColor="#ede0c8" />
          <stop offset="60%" stopColor="#a89870" />
          <stop offset="100%" stopColor="#786848" />
        </radialGradient>
        <filter id="s1">
          <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#1e1408" floodOpacity="0.55" />
        </filter>
        <filter id="s2">
          <feDropShadow dx="0" dy="-4" stdDeviation="9" floodColor="#000000" floodOpacity="0.17" />
        </filter>
        <filter id="s3">
          <feDropShadow dx="2" dy="2" stdDeviation="4" floodColor="#000000" floodOpacity="0.17" />
        </filter>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="310" cy="318" rx="260" ry="16" fill="rgba(20,12,4,0.16)" />

      {/* MAIN BODY */}
      <rect x="30" y="140" width="560" height="170" rx="15" fill="url(#bG)" filter="url(#s1)" stroke="#ada590" strokeWidth="1.5" />
      <rect x="30" y="140" width="560" height="10" rx="9" fill="rgba(255,255,255,0.32)" />
      <rect x="55" y="168" width="510" height="2.5" rx="1" fill="rgba(0,0,0,0.07)" />
      <rect x="55" y="171" width="510" height="1" rx="1" fill="rgba(255,255,255,0.3)" />

      {/* CARRIAGE HOUSING */}
      <rect x="38" y="108" width="544" height="46" rx="7" fill="#d8d0c0" stroke="#b0a896" strokeWidth="1.5" />
      <rect x="38" y="108" width="544" height="7" rx="5" fill="rgba(255,255,255,0.42)" />
      <rect x="38" y="148" width="544" height="6" fill="rgba(0,0,0,0.08)" />

      {/* RAIL */}
      <rect x="68" y="118" width="484" height="12" rx="6" fill="#9a9080" stroke="#858070" strokeWidth="1" />
      <rect x="68" y="118" width="484" height="5" rx="5" fill="rgba(255,255,255,0.22)" />

      {/* CARRIAGE HEAD (animated) */}
      <g>
        <rect x="190" y="108" width="56" height="34" rx="5" fill="#d8d0c0" stroke="#a89876" strokeWidth="1.5" filter="url(#s3)">
          <animateTransform attributeName="transform" type="translate" values="0,0;246,0;0,0" dur="5.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0.4 0 0.2 1" />
        </rect>
        <rect x="199" y="116" width="38" height="16" rx="2.5" fill="rgba(180,45,25,0.5)" stroke="rgba(0,0,0,0.4)" strokeWidth="0.8">
          <animateTransform attributeName="transform" type="translate" values="0,0;246,0;0,0" dur="5.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0.4 0 0.2 1" />
        </rect>
        <line x1="218" y1="142" x2="218" y2="153" stroke="#2a1a0a" strokeWidth="3" strokeLinecap="round">
          <animateTransform attributeName="transform" type="translate" values="0,0;246,0;0,0" dur="5.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1;0.4 0 0.2 1" />
        </line>
      </g>

      {/* LEFT PLATEN KNOB */}
      <circle cx="48" cy="127" r="20" fill="url(#knG)" stroke="#6a5838" strokeWidth="2.5" />
      <circle cx="48" cy="127" r="11" fill="#9a8868" stroke="#786848" strokeWidth="1.5" />
      <circle cx="48" cy="127" r="4.5" fill="#5a4830" />
      <circle cx="41" cy="119" r="5" fill="rgba(255,255,255,0.22)" />
      <line x1="48" y1="116" x2="48" y2="122" stroke="rgba(80,60,30,0.4)" strokeWidth="1.5" />
      <line x1="48" y1="132" x2="48" y2="138" stroke="rgba(80,60,30,0.4)" strokeWidth="1.5" />
      <line x1="37" y1="127" x2="43" y2="127" stroke="rgba(80,60,30,0.4)" strokeWidth="1.5" />
      <line x1="53" y1="127" x2="59" y2="127" stroke="rgba(80,60,30,0.4)" strokeWidth="1.5" />

      {/* RIGHT PLATEN KNOB */}
      <circle cx="572" cy="127" r="20" fill="url(#knG)" stroke="#6a5838" strokeWidth="2.5" />
      <circle cx="572" cy="127" r="11" fill="#9a8868" stroke="#786848" strokeWidth="1.5" />
      <circle cx="572" cy="127" r="4.5" fill="#5a4830" />
      <circle cx="565" cy="119" r="5" fill="rgba(255,255,255,0.22)" />
      <line x1="572" y1="116" x2="572" y2="122" stroke="rgba(80,60,30,0.4)" strokeWidth="1.5" />
      <line x1="572" y1="132" x2="572" y2="138" stroke="rgba(80,60,30,0.4)" strokeWidth="1.5" />
      <line x1="561" y1="127" x2="567" y2="127" stroke="rgba(80,60,30,0.4)" strokeWidth="1.5" />
      <line x1="577" y1="127" x2="583" y2="127" stroke="rgba(80,60,30,0.4)" strokeWidth="1.5" />

      {/* RIBBON SPOOLS */}
      <circle cx="120" cy="154" r="17" fill="#9a9070" stroke="#6a6040" strokeWidth="1.5" />
      <circle cx="120" cy="154" r="8.5" fill="#504830" stroke="#302818" strokeWidth="1" />
      <circle cx="120" cy="154" r="3" fill="#201808" />
      <line x1="120" y1="145" x2="120" y2="149" stroke="rgba(60,48,24,0.5)" strokeWidth="1.5" />
      <line x1="120" y1="159" x2="120" y2="163" stroke="rgba(60,48,24,0.5)" strokeWidth="1.5" />
      <line x1="111" y1="154" x2="115" y2="154" stroke="rgba(60,48,24,0.5)" strokeWidth="1.5" />
      <line x1="125" y1="154" x2="129" y2="154" stroke="rgba(60,48,24,0.5)" strokeWidth="1.5" />
      <circle cx="500" cy="154" r="17" fill="#9a9070" stroke="#6a6040" strokeWidth="1.5" />
      <circle cx="500" cy="154" r="8.5" fill="#504830" stroke="#302818" strokeWidth="1" />
      <circle cx="500" cy="154" r="3" fill="#201808" />
      <line x1="500" y1="145" x2="500" y2="149" stroke="rgba(60,48,24,0.5)" strokeWidth="1.5" />
      <line x1="500" y1="159" x2="500" y2="163" stroke="rgba(60,48,24,0.5)" strokeWidth="1.5" />
      <line x1="491" y1="154" x2="495" y2="154" stroke="rgba(60,48,24,0.5)" strokeWidth="1.5" />
      <line x1="505" y1="154" x2="509" y2="154" stroke="rgba(60,48,24,0.5)" strokeWidth="1.5" />

      {/* Ink ribbon */}
      <rect x="137" y="150" width="363" height="8" rx="2" fill="#1c0800" stroke="#100400" strokeWidth="1" />
      <rect x="137" y="150" width="363" height="3" rx="1" fill="rgba(255,60,10,0.1)" />

      {/* PAPER SLOT */}
      <rect x="80" y="152" width="460" height="22" rx="2" fill="#0a0600" stroke="#1a1206" strokeWidth="1" />
      <rect x="80" y="152" width="460" height="5" rx="1" fill="rgba(0,0,0,0.5)" />

      {/* PAPER */}
      <rect x="108" y="18" width="404" height="142" fill="url(#pG)" stroke="#e0d8c4" strokeWidth="1" filter="url(#s2)" />
      <rect x="108" y="18" width="404" height="5" fill="#f0e8d4" />
      <line x1="158" y1="22" x2="158" y2="160" stroke="rgba(210,70,70,0.3)" strokeWidth="1.2" />
      {[45, 62, 79, 96, 113, 130, 147].map((y) => (
        <line key={y} x1="113" y1={y} x2="507" y2={y} stroke="#e8e0ca" strokeWidth="0.9" />
      ))}
      <rect x="168" y="37" width="155" height="7" rx="1" fill="#1e1408" opacity="0.73" />
      <rect x="168" y="54" width="228" height="7" rx="1" fill="#1e1408" opacity="0.56" />
      <rect x="168" y="71" width="116" height="7" rx="1" fill="#1e1408" opacity="0.66" />
      <rect x="168" y="88" width="195" height="7" rx="1" fill="#1e1408" opacity="0.52" />
      <rect x="168" y="105" width="85" height="7" rx="1" fill="#1e1408" opacity="0.72" />
      <rect x="257" y="105" width="9" height="13" rx="1" fill="#c8687a" opacity="0.88">
        <animate attributeName="opacity" values="0.88;0;0.88" dur="0.9s" repeatCount="indefinite" />
      </rect>

      {/* KEY ROWS */}
      {[46, 82, 118, 154, 190, 226, 262, 298, 334, 370, 406, 442].map((x) => (
        <g key={x}>
          <rect x={x} y="185" width="30" height="26" rx="3.5" fill="url(#kG)" stroke="#a09080" strokeWidth="1" />
          <rect x={x} y="207" width="30" height="6" rx="2" fill="rgba(0,0,0,0.22)" />
        </g>
      ))}
      <rect x="478" y="185" width="96" height="26" rx="3.5" fill="url(#kG)" stroke="#a09080" strokeWidth="1" />
      <rect x="478" y="207" width="96" height="6" rx="2" fill="rgba(0,0,0,0.22)" />
      {[46, 102, 138, 174, 210, 246, 282, 318, 354, 390, 426, 462].map((x, i) => (
        <g key={x}>
          <rect x={x} y="219" width={i === 0 ? 50 : 30} height="26" rx="3.5" fill="url(#kG)" stroke="#a09080" strokeWidth="1" />
          <rect x={x} y="241" width={i === 0 ? 50 : 30} height="6" rx="2" fill="rgba(0,0,0,0.22)" />
        </g>
      ))}
      <rect x="498" y="219" width="76" height="26" rx="3.5" fill="url(#kG)" stroke="#a09080" strokeWidth="1" />
      <rect x="498" y="241" width="76" height="6" rx="2" fill="rgba(0,0,0,0.22)" />
      <rect x="160" y="253" width="300" height="28" rx="5" fill="url(#kG)" stroke="#a09080" strokeWidth="1" />
      <rect x="160" y="277" width="300" height="7" rx="3" fill="rgba(0,0,0,0.22)" />
      <ellipse cx="310" cy="265" rx="30" ry="5" fill="rgba(0,0,0,0.04)" />
    </svg>
  );
}
