// Rocío: la anfitriona ilustrada de Caprichos de Sevilla (SVG propio, sin imágenes externas).
// Parpadea sola, mueve la boca mientras «habla» y saluda con la mano.

interface Props {
  speaking?: boolean;
  waving?: boolean;
  className?: string;
}

export default function HostCharacter({ speaking = false, waving = false, className = '' }: Props) {
  return (
    <svg viewBox="0 0 160 200" className={className} role="img" aria-label="Rocío">
      <style>{`
        .hc-blink { transform-origin: center; transform-box: fill-box; animation: hcBlink 4.2s infinite; }
        @keyframes hcBlink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
        .hc-wave { transform-origin: 128px 150px; animation: hcWave 1.1s ease-in-out infinite; }
        @keyframes hcWave { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-16deg); } }
        .hc-talk { transform-origin: center; transform-box: fill-box; animation: hcTalk 0.28s ease-in-out infinite alternate; }
        @keyframes hcTalk { from { transform: scaleY(0.35); } to { transform: scaleY(1); } }
        .hc-bob { animation: hcBob 3.2s ease-in-out infinite; }
        @keyframes hcBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2.5px); } }
        .hc-ear { transform-origin: top center; transform-box: fill-box; animation: hcEar 2.4s ease-in-out infinite; }
        @keyframes hcEar { 0%, 100% { transform: rotate(6deg); } 50% { transform: rotate(-6deg); } }
        @media (prefers-reduced-motion: reduce) { .hc-blink, .hc-wave, .hc-talk, .hc-bob, .hc-ear { animation: none; } }
      `}</style>

      <g className="hc-bob">
        {/* Pelo de atrás y moño */}
        <ellipse cx="80" cy="76" rx="42" ry="44" fill="#2b1a12" />
        <circle cx="112" cy="40" r="17" fill="#2b1a12" />
        {/* Clavel en el moño */}
        <g transform="translate(118 34)">
          <circle r="9" fill="#d72638" />
          <circle cx="-6" cy="-4" r="6" fill="#e63946" />
          <circle cx="6" cy="-5" r="6" fill="#e63946" />
          <circle cx="0" cy="6" r="6" fill="#c1121f" />
          <circle r="3.5" fill="#9d0208" />
          <path d="M-9 8 q-6 6 -12 4 q5 -5 12 -4z" fill="#2d6a4f" />
        </g>

        {/* Cuerpo: vestido de lunares con volante */}
        <path d="M30 200 C 32 160, 50 140, 80 138 C 110 140, 128 160, 130 200 Z" fill="#d72638" />
        <g fill="#fff" opacity="0.92">
          <circle cx="52" cy="170" r="4" /><circle cx="70" cy="186" r="4" /><circle cx="92" cy="168" r="4" />
          <circle cx="110" cy="184" r="4" /><circle cx="60" cy="152" r="3.5" /><circle cx="100" cy="150" r="3.5" />
          <circle cx="80" cy="160" r="3.5" /><circle cx="44" cy="192" r="3.5" /><circle cx="120" cy="170" r="3.5" />
        </g>
        <path d="M54 146 Q 62 156 70 146 Q 78 156 86 146 Q 94 156 102 146 Q 108 152 110 146 L 104 140 Q 80 132 56 140 Z" fill="#fff" />

        {/* Brazo izquierdo apoyado */}
        <path d="M36 200 C 36 178, 40 164, 48 156" stroke="#d72638" strokeWidth="14" strokeLinecap="round" fill="none" />

        {/* Brazo derecho: saluda o señala */}
        <g className={waving ? 'hc-wave' : undefined}>
          <path d="M118 158 C 128 150, 134 136, 136 120" stroke="#d72638" strokeWidth="13" strokeLinecap="round" fill="none" />
          <circle cx="137" cy="112" r="9" fill="#f1c6a3" />
          <path d="M131 106 l-2 -8 M136 104 l-1 -9 M141 105 l1 -8" stroke="#f1c6a3" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Cuello y cara */}
        <rect x="70" y="112" width="20" height="24" rx="8" fill="#e8b48f" />
        <ellipse cx="80" cy="82" rx="33" ry="37" fill="#f1c6a3" />

        {/* Pendientes de flamenca */}
        <g className="hc-ear">
          <circle cx="47" cy="96" r="2" fill="#e9b949" />
          <circle cx="47" cy="104" r="6" fill="none" stroke="#e9b949" strokeWidth="2.5" />
        </g>
        <g className="hc-ear">
          <circle cx="113" cy="96" r="2" fill="#e9b949" />
          <circle cx="113" cy="104" r="6" fill="none" stroke="#e9b949" strokeWidth="2.5" />
        </g>

        {/* Pelo de delante con raya al medio */}
        <path d="M46 78 C 44 46, 64 38, 80 42 C 96 38, 116 46, 114 78 C 108 62, 96 52, 80 50 C 64 52, 52 62, 46 78 Z" fill="#3a2318" />
        <path d="M80 42 L 80 50" stroke="#2b1a12" strokeWidth="1.5" />

        {/* Cejas */}
        <path d="M60 70 q7 -5 14 -1" stroke="#3a2318" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M86 69 q7 -4 14 1" stroke="#3a2318" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* Ojos */}
        <g className="hc-blink">
          <ellipse cx="67" cy="82" rx="4.6" ry="5.6" fill="#2b1a12" />
          <ellipse cx="93" cy="82" rx="4.6" ry="5.6" fill="#2b1a12" />
          <circle cx="68.6" cy="80" r="1.5" fill="#fff" />
          <circle cx="94.6" cy="80" r="1.5" fill="#fff" />
        </g>
        <path d="M61 77 l-3 -2 M99 77 l3 -2" stroke="#2b1a12" strokeWidth="1.6" strokeLinecap="round" />

        {/* Mejillas */}
        <ellipse cx="57" cy="95" rx="6" ry="3.6" fill="#f28c8c" opacity="0.5" />
        <ellipse cx="103" cy="95" rx="6" ry="3.6" fill="#f28c8c" opacity="0.5" />

        {/* Nariz */}
        <path d="M80 86 q-3 6 0 8" stroke="#d99a77" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Boca */}
        {speaking ? (
          <ellipse className="hc-talk" cx="80" cy="102" rx="7" ry="5.5" fill="#9d2b3a" />
        ) : (
          <path d="M70 99 Q 80 109 90 99 Q 80 104 70 99 Z" fill="#b5344a" />
        )}
      </g>
    </svg>
  );
}
