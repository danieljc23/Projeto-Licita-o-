/* Cenários vetoriais 1080x1920. */
import { INK } from "./chars";

export function GymBg({ t, light = 1 }: { t: number; light?: number }) {
  const sway = Math.sin(t / 900) * 2;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24395e" />
          <stop offset="1" stopColor="#30507e" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a6a43" />
          <stop offset="1" stopColor="#7a4f2e" />
        </linearGradient>
        <linearGradient id="win" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#bfe6ff" />
          <stop offset="1" stopColor="#8fc3ef" />
        </linearGradient>
        <radialGradient id="lamp" cx="0.5" cy="0" r="0.8">
          <stop offset="0" stopColor="#fff6d8" stopOpacity={0.35 * light} />
          <stop offset="1" stopColor="#fff6d8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1320} fill="url(#wall)" />
      {/* faixa decorativa na parede */}
      <rect y={980} width={1080} height={26} fill="#3fd27f" opacity={0.85} />
      <rect y={1006} width={1080} height={8} fill="#0f3d29" opacity={0.5} />
      {/* janela */}
      <g transform="translate(70 360)">
        <rect width={400} height={470} rx={18} fill="#1a2b47" />
        <rect x={16} y={16} width={368} height={438} rx={10} fill="url(#win)" />
        <path d="M200 16 V454 M16 235 H384" stroke="#1a2b47" strokeWidth={14} />
        <path d="M60 60 L150 40 M80 120 L170 90" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.55} />
        {/* prédios lá fora */}
        <path d="M16 454 V330 h60 v-50 h50 v90 h70 v-120 h60 v80 h60 v-40 h68 v164 Z" fill="#7fb0d9" opacity={0.6} />
      </g>
      {/* logo na parede */}
      <g transform="translate(610 420)">
        <rect width={110} height={110} rx={26} fill="#0f3d29" />
        <path d="M18 58 H40 L52 30 L64 86 L76 50 L92 58" fill="none" stroke="#3fd27f" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <text x={130} y={74} fontFamily="Sora, sans-serif" fontWeight={800} fontSize={54} fill="#e9f1ee">
          Treino<tspan fill="#3fd27f">Flow</tspan>
        </text>
      </g>
      {/* rack de halteres */}
      <g transform="translate(590 640)">
        <rect x={0} y={0} width={18} height={420} fill="#1b2433" />
        <rect x={402} y={0} width={18} height={420} fill="#1b2433" />
        {[70, 220].map((y, row) => (
          <g key={row}>
            <rect x={0} y={y} width={420} height={18} fill="#1b2433" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(${46 + i * 82} ${y - 30})`}>
                <rect x={-30} y={4} width={60} height={14} rx={6} fill="#5d6b7e" />
                <rect x={-36} y={-12} width={22} height={46} rx={8} fill={row ? "#2c3a4f" : "#3fd27f"} stroke={INK} strokeWidth={4} />
                <rect x={14} y={-12} width={22} height={46} rx={8} fill={row ? "#2c3a4f" : "#3fd27f"} stroke={INK} strokeWidth={4} />
              </g>
            ))}
          </g>
        ))}
      </g>
      {/* planta */}
      <g transform={`translate(1000 1300) rotate(${sway})`}>
        <path d="M0 -40 C-80 -200 -40 -300 0 -340 C40 -300 80 -200 0 -40 Z" fill="#2fbf71" stroke={INK} strokeWidth={5} />
        <path d="M0 -40 C-120 -120 -150 -220 -130 -260 C-80 -240 -40 -160 0 -40 Z" fill="#22975a" stroke={INK} strokeWidth={5} />
      </g>
      <rect x={940} y={1240} width={120} height={90} rx={12} fill="#e86a3a" stroke={INK} strokeWidth={5} />
      {/* chão */}
      <rect y={1300} width={1080} height={620} fill="url(#floor)" />
      {[1300, 1370, 1460, 1580, 1740].map((y) => (
        <line key={y} x1={0} x2={1080} y1={y} y2={y} stroke="#6b4428" strokeWidth={4} opacity={0.6} />
      ))}
      {[-600, -300, 0, 300, 600, 900, 1200, 1500].map((x) => (
        <line key={x} x1={540 + (x - 540) * 0.35} y1={1300} x2={x} y2={1920} stroke="#6b4428" strokeWidth={3} opacity={0.35} />
      ))}
      <rect y={1296} width={1080} height={10} fill="#1d2b24" opacity={0.35} />
      <rect width={1080} height={1920} fill="url(#lamp)" />
      {/* luzes do teto */}
      {[200, 880].map((x) => (
        <g key={x}>
          <rect x={x - 90} y={36} width={180} height={18} rx={9} fill="#f4fbff" />
          <ellipse cx={x} cy={60} rx={220} ry={50} fill="#fff" opacity={0.08} />
        </g>
      ))}
    </svg>
  );
}

export function TechBg({ t }: { t: number }) {
  const stars = Array.from({ length: 22 }, (_, i) => ({
    x: (i * 397) % 1040 + 20,
    y: (i * 613) % 1500 + 120,
    s: 10 + (i % 4) * 6,
    p: i * 0.7,
  }));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="tech" cx="0.5" cy="0.42" r="0.75">
          <stop offset="0" stopColor="#1c6a45" />
          <stop offset="0.55" stopColor="#0d3b26" />
          <stop offset="1" stopColor="#061a10" />
        </radialGradient>
        <pattern id="grid" width={90} height={90} patternUnits="userSpaceOnUse">
          <path d="M90 0 H0 V90" fill="none" stroke="#3fd27f" strokeOpacity={0.08} strokeWidth={2} />
        </pattern>
      </defs>
      <rect width={1080} height={1920} fill="url(#tech)" />
      <rect width={1080} height={1920} fill="url(#grid)" transform={`translate(0 ${(t / 40) % 90})`} />
      {stars.map((s, i) => {
        const k = 0.5 + 0.5 * Math.sin(t / 500 + s.p);
        return (
          <path
            key={i}
            transform={`translate(${s.x} ${s.y - ((t / 30 + i * 40) % 80)}) scale(${(s.s / 20) * (0.6 + 0.4 * k)})`}
            d="M0 -20 Q3 -3 20 0 Q3 3 0 20 Q-3 3 -20 0 Q-3 -3 0 -20 Z"
            fill="#bff5d6"
            opacity={0.25 + 0.55 * k}
          />
        );
      })}
    </svg>
  );
}
