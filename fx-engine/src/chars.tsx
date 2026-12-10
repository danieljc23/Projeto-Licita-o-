/* Personagens do TreinoFlow (turma + Flow) em SVG vetorial, desenhados para 1080x1920.
 * Origem = centro dos pés. Altura de uma pessoa ~600 unidades (escala 1). */
import type { ReactNode } from "react";

export const INK = "#1d2b24";
const SW = 6;

type Arm = [number, number]; // [ombro, cotovelo] em graus (0 = para baixo, + = para frente/fora)
export type Pose = { l: Arm; r: Arm };
export const POSES: Record<string, Pose> = {
  // [ombro, cotovelo]: 0 = braço para baixo, + = para fora/para cima; cotovelo + dobra para cima/fora, − para dentro
  idle: { l: [10, 6], r: [10, 6] },
  wave: { l: [10, 6], r: [140, 35] },
  point: { l: [10, 6], r: [88, 4] },
  pointUp: { l: [10, 6], r: [160, 8] },
  phone: { l: [10, 6], r: [18, -112] },
  phoneBoth: { l: [18, -112], r: [18, -112] },
  think: { l: [14, -108], r: [22, -150] },
  shrug: { l: [48, 88], r: [48, 88] },
  happy: { l: [150, 20], r: [150, 20] },
  hips: { l: [42, -84], r: [42, -84] },
  thumb: { l: [10, 6], r: [24, 112] },
  worried: { l: [16, -132], r: [16, -132] },
  flex: { l: [92, 86], r: [92, 86] },
  present: { l: [10, 6], r: [70, 40] },
};

function lerp(a: number, b: number, k: number) {
  return a + (b - a) * k;
}
const ease = (k: number) => (k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k));
/** Keyframes [[ms, nomeDaPose], ...] → pose interpolada (transição de 280 ms). */
export function poseAt(keys: [number, string][], t: number): Pose {
  let cur = POSES[keys[0]![1]]!;
  for (let i = 1; i < keys.length; i++) {
    const [kt, name] = keys[i]!;
    if (t < kt) break;
    const nxt = POSES[name]!;
    const k = ease((t - kt) / 280);
    cur = {
      l: [lerp(cur.l[0], nxt.l[0], k), lerp(cur.l[1], nxt.l[1], k)],
      r: [lerp(cur.r[0], nxt.r[0], k), lerp(cur.r[1], nxt.r[1], k)],
    };
  }
  return cur;
}

export type Face = "smile" | "big" | "worried" | "o" | "flat" | "sad" | "smirk";
export type Brow = "neutral" | "up" | "worried" | "angry";

export type Look = {
  skin: string;
  skinShade: string;
  shirt: string;
  shirtShade: string;
  pants: string;
  shoe: string;
  hair: (front: boolean) => ReactNode;
  extra?: ReactNode; // acessórios no tronco (apito etc.)
  glasses?: boolean;
  female?: boolean;
  old?: boolean;
};

const shade = (hex: string, f: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * f)));
  return `rgb(${c((n >> 16) & 255)},${c((n >> 8) & 255)},${c(n & 255)})`;
};

export const LOOKS: Record<string, Look> = {
  lucas: {
    skin: "#f2c7a1",
    skinShade: "#dca582",
    shirt: "#2fbf71",
    shirtShade: "#22975a",
    pants: "#263a5a",
    shoe: "#f4f6f5",
    hair: (front) =>
      front ? (
        <path
          d="M-92 -548 C-96 -640 -20 -662 30 -640 C70 -650 104 -616 92 -560 C80 -582 58 -596 30 -590 C-6 -606 -50 -600 -70 -574 C-76 -566 -84 -556 -92 -548 Z"
          fill="#5b3a22"
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      ) : null,
    extra: (
      <g>
        <path d="M-40 -418 Q0 -330 40 -418" fill="none" stroke="#e8edf0" strokeWidth={5} />
        <rect x={-14} y={-352} width={28} height={20} rx={7} fill="#cfd8dc" stroke={INK} strokeWidth={4} />
      </g>
    ),
  },
  thiago: {
    skin: "#b9774d",
    skinShade: "#9c6039",
    shirt: "#3d86f2",
    shirtShade: "#2d68c4",
    pants: "#2b2f36",
    shoe: "#ef4b4b",
    hair: (front) =>
      front ? (
        <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
          <path d="M-96 -548 C-100 -650 100 -660 96 -548 C60 -566 -60 -566 -96 -548 Z" fill="#1f3c8a" />
          <path d="M-100 -552 C-40 -572 60 -574 158 -548 C150 -530 110 -528 80 -536 C30 -548 -40 -544 -100 -540 Z" fill="#17306f" />
          <circle cx={0} cy={-642} r={9} fill="#17306f" />
        </g>
      ) : null,
  },
  cida: {
    skin: "#f4d0b3",
    skinShade: "#ddb08f",
    shirt: "#a98bf5",
    shirtShade: "#8669d6",
    pants: "#4b4466",
    shoe: "#f4f6f5",
    old: true,
    female: true,
    glasses: true,
    hair: (front) =>
      front ? (
        <path
          d="M-94 -530 C-104 -630 -30 -650 0 -646 C40 -650 106 -630 94 -530 C86 -580 50 -604 0 -600 C-50 -604 -86 -580 -94 -530 Z"
          fill="#d3d4dc"
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      ) : (
        <circle cx={0} cy={-650} r={44} fill="#c4c5ce" stroke={INK} strokeWidth={SW} />
      ),
  },
  bia: {
    skin: "#f0c09a",
    skinShade: "#d89f78",
    shirt: "#f472b6",
    shirtShade: "#d4559a",
    pants: "#2b2f45",
    shoe: "#ffffff",
    female: true,
    hair: (front) =>
      front ? (
        <path
          d="M-94 -540 C-104 -640 -20 -664 20 -650 C80 -652 110 -610 94 -540 C80 -590 40 -604 0 -598 C-40 -600 -80 -586 -94 -540 Z"
          fill="#7a4a26"
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      ) : (
        <path d="M70 -600 C150 -610 160 -500 120 -440 C126 -500 110 -560 64 -570 Z" fill="#6a3f1f" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      ),
  },
  rafa: {
    skin: "#c98d63",
    skinShade: "#ab7049",
    shirt: "#fb923c",
    shirtShade: "#dc7423",
    pants: "#30364a",
    shoe: "#f4f6f5",
    hair: (front) =>
      front ? (
        <g fill="#2a1a10" stroke={INK} strokeWidth={SW}>
          {[-70, -35, 0, 35, 70].map((x, i) => (
            <circle key={i} cx={x} cy={-600 - (i % 2) * 14} r={34} />
          ))}
          <circle cx={-88} cy={-560} r={24} />
          <circle cx={88} cy={-560} r={24} />
        </g>
      ) : null,
  },
};

function Limb({ x, y, a, len, w, color, outline = true }: { x: number; y: number; a: number; len: number; w: number; color: string; outline?: boolean }) {
  const r = (a * Math.PI) / 180;
  const ex = x - Math.sin(r) * len;
  const ey = y + Math.cos(r) * len;
  return (
    <g>
      {outline ? <line x1={x} y1={y} x2={ex} y2={ey} stroke={INK} strokeWidth={w + SW * 2} strokeLinecap="round" /> : null}
      <line x1={x} y1={y} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeLinecap="round" />
    </g>
  );
}
function armEnd(x: number, y: number, a: number, len: number) {
  const r = (a * Math.PI) / 180;
  return [x - Math.sin(r) * len, y + Math.cos(r) * len] as const;
}

function Arm({ side, arm, look, holding }: { side: -1 | 1; arm: Arm; look: Look; holding?: ReactNode }) {
  const sx = side * 92;
  const sy = -398;
  const a1 = arm[0];
  const a2 = arm[0] + arm[1];
  const d = (a: number, len: number, x: number, y: number) =>
    [x + side * Math.sin((a * Math.PI) / 180) * len, y + Math.cos((a * Math.PI) / 180) * len] as const;
  const [ex, ey] = d(a1, 96, sx, sy);
  const [hx, hy] = d(a2, 86, ex, ey);
  return (
    <g>
      <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={INK} strokeWidth={46 + SW * 2} strokeLinecap="round" />
      <line x1={ex} y1={ey} x2={hx} y2={hy} stroke={INK} strokeWidth={36 + SW * 2} strokeLinecap="round" />
      <line x1={ex} y1={ey} x2={hx} y2={hy} stroke={look.skin} strokeWidth={36} strokeLinecap="round" />
      <line x1={sx} y1={sy} x2={sx + (ex - sx) * 0.62} y2={sy + (ey - sy) * 0.62} stroke={look.shirt} strokeWidth={50} strokeLinecap="round" />
      <circle cx={sx} cy={sy} r={25} fill={look.shirt} />
      {holding ? <g transform={`translate(${hx} ${hy})`}>{holding}</g> : null}
      <circle cx={hx} cy={hy} r={24} fill={look.skin} stroke={INK} strokeWidth={SW} />
    </g>
  );
}

export function PhoneProp({ glow = false }: { glow?: boolean }) {
  return (
    <g transform="translate(-6 -64)">
      <rect x={-34} y={-6} width={68} height={120} rx={14} fill="#11161a" stroke={INK} strokeWidth={5} />
      <rect x={-27} y={3} width={54} height={100} rx={8} fill={glow ? "#3fd27f" : "#2b3a42"} />
      {glow ? <rect x={-27} y={3} width={54} height={100} rx={8} fill="url(#phoneGlow)" opacity={0.6} /> : null}
    </g>
  );
}

export function Person({
  who,
  pose,
  face = "smile",
  brow = "neutral",
  talk = false,
  t,
  holdR,
  holdL,
  sweat = false,
  walk = 0,
}: {
  who: keyof typeof LOOKS;
  pose: Pose;
  face?: Face;
  brow?: Brow;
  talk?: boolean;
  t: number;
  holdR?: ReactNode;
  holdL?: ReactNode;
  sweat?: boolean;
  walk?: number; // fase de caminhada (0 = parado)
}) {
  const L = LOOKS[who]!;
  const blink = (t + who.length * 777) % 3400 < 120;
  const breathe = Math.sin(t / 520) * 3;
  const legA = walk ? Math.sin(walk) * 18 : 0;
  const bob = walk ? Math.abs(Math.sin(walk)) * -10 : breathe * 0.4;
  const mouthOpen = talk ? 0.25 + 0.75 * Math.abs(Math.sin(t / 85)) * (0.6 + 0.4 * Math.sin(t / 230)) : 0;
  return (
    <g>
      <ellipse cx={0} cy={6} rx={120} ry={18} fill="rgba(0,0,0,0.22)" />
      <g transform={`translate(0 ${bob})`}>
        {/* pernas */}
        <g>
          {[-1, 1].map((s) => {
            const a = s * legA;
            const [fx, fy] = armEnd(s * 40, -250, a, 230);
            return (
              <g key={s}>
                <Limb x={s * 40} y={-250} a={a} len={230} w={58} color={L.pants} />
                <path
                  d={`M${fx - 34} ${fy + 8} Q${fx - 36} ${fy - 26} ${fx} ${fy - 26} Q${fx + 44} ${fy - 24} ${fx + 50} ${fy + 8} Z`}
                  fill={L.shoe}
                  stroke={INK}
                  strokeWidth={SW}
                  strokeLinejoin="round"
                  transform={`translate(${s === -1 ? -10 : 0} 0)`}
                />
              </g>
            );
          })}
        </g>
        {L.hair(false)}
        {/* braço de trás (esquerdo da tela) */}
        <Arm side={-1} arm={pose.l} look={L} holding={holdL} />
        {/* tronco */}
        <g transform={`translate(0 ${-breathe * 0.3})`}>
          <path
            d="M-96 -410 Q-104 -300 -86 -228 Q0 -212 86 -228 Q104 -300 96 -410 Q60 -432 0 -432 Q-60 -432 -96 -410 Z"
            fill={L.shirt}
            stroke={INK}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
          <path d="M40 -420 Q92 -404 92 -330 Q94 -270 84 -232 Q60 -226 42 -226 Q70 -300 40 -420 Z" fill={L.shirtShade} opacity={0.55} />
          <path d="M-34 -430 Q0 -400 34 -430" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          {L.extra}
        </g>
        {/* pescoço + cabeça */}
        <rect x={-24} y={-452} width={48} height={40} fill={L.skinShade} stroke={INK} strokeWidth={SW} />
        <g transform={`translate(0 ${-breathe * 0.4}) rotate(${talk ? Math.sin(t / 300) * 2 : 0} 0 -460)`}>
          <ellipse cx={-94} cy={-520} rx={16} ry={22} fill={L.skin} stroke={INK} strokeWidth={SW} />
          <ellipse cx={94} cy={-520} rx={16} ry={22} fill={L.skin} stroke={INK} strokeWidth={SW} />
          <path
            d="M-94 -560 Q-96 -640 0 -642 Q96 -640 94 -560 Q96 -470 50 -446 Q0 -430 -50 -446 Q-96 -470 -94 -560 Z"
            fill={L.skin}
            stroke={INK}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
          <path d="M50 -620 Q96 -600 92 -540 Q92 -480 52 -450 Q80 -520 50 -620 Z" fill={L.skinShade} opacity={0.35} />
          {/* rosto */}
          <ellipse cx={-56} cy={-490} rx={15} ry={9} fill="#ff8a8a" opacity={0.45} />
          <ellipse cx={56} cy={-490} rx={15} ry={9} fill="#ff8a8a" opacity={0.45} />
          {[-1, 1].map((s) => (
            <g key={s}>
              {blink ? (
                <path d={`M${s * 34 - 15} -532 Q${s * 34} -524 ${s * 34 + 15} -532`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
              ) : (
                <g>
                  <ellipse cx={s * 34} cy={-534} rx={15} ry={18} fill="#fff" stroke={INK} strokeWidth={4} />
                  <circle cx={s * 34 + 2} cy={-531} r={9.5} fill="#2a1d14" />
                  <circle cx={s * 34 + 5} cy={-535} r={3.4} fill="#fff" />
                </g>
              )}
              <path
                d={
                  brow === "worried"
                    ? `M${s * 18} -566 L${s * 50} -558`
                    : brow === "angry"
                      ? `M${s * 18} -558 L${s * 50} -568`
                      : brow === "up"
                        ? `M${s * 18} -572 Q${s * 34} -582 ${s * 50} -572`
                        : `M${s * 18} -562 Q${s * 34} -570 ${s * 50} -563`
                }
                fill="none"
                stroke={INK}
                strokeWidth={6}
                strokeLinecap="round"
              />
            </g>
          ))}
          {L.glasses ? (
            <g fill="none" stroke="#6b4f8a" strokeWidth={5}>
              <circle cx={-34} cy={-533} r={24} />
              <circle cx={34} cy={-533} r={24} />
              <path d="M-10 -536 Q0 -542 10 -536" />
            </g>
          ) : null}
          {L.old ? <path d="M-60 -470 Q-52 -462 -46 -470 M46 -470 Q52 -462 60 -470" fill="none" stroke={L.skinShade} strokeWidth={4} /> : null}
          {/* boca */}
          {mouthOpen > 0 ? (
            <ellipse cx={0} cy={-482} rx={17} ry={4 + 13 * mouthOpen} fill="#7a2a2a" stroke={INK} strokeWidth={4} />
          ) : face === "big" ? (
            <path d="M-28 -494 Q0 -494 28 -494 Q26 -460 0 -458 Q-26 -460 -28 -494 Z" fill="#7a2a2a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          ) : face === "worried" ? (
            <path d="M-20 -478 Q-10 -486 0 -480 Q10 -474 20 -482" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          ) : face === "o" ? (
            <ellipse cx={0} cy={-480} rx={11} ry={14} fill="#7a2a2a" stroke={INK} strokeWidth={4} />
          ) : face === "sad" ? (
            <path d="M-20 -474 Q0 -490 20 -474" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          ) : face === "flat" ? (
            <path d="M-18 -480 L18 -480" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          ) : face === "smirk" ? (
            <path d="M-18 -482 Q6 -474 22 -490" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          ) : (
            <path d="M-24 -488 Q0 -464 24 -488" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          )}
          {L.hair(true)}
          {sweat ? (
            <path
              d={`M104 ${-600 + ((t / 8) % 40)} q14 22 0 30 q-14 -8 0 -30 Z`}
              fill="#8fd3ff"
              stroke={INK}
              strokeWidth={4}
            />
          ) : null}
        </g>
        {/* braço da frente (direito da tela) */}
        <Arm side={1} arm={pose.r} look={L} holding={holdR} />
      </g>
    </g>
  );
}

/* ---------------- Flow: o mascote (coração verde-escuro) ---------------- */
export function Flow({
  t,
  pose = "wave",
  talk = false,
  face = "smile",
}: {
  t: number;
  pose?: "wave" | "flex" | "point" | "idle" | "thumb";
  talk?: boolean;
  face?: "smile" | "big" | "wink";
}) {
  const bob = Math.sin(t / 380) * 8;
  const blink = (t + 400) % 3000 < 120;
  const mouthOpen = talk ? 0.3 + 0.7 * Math.abs(Math.sin(t / 90)) : 0;
  const wave = pose === "wave" ? Math.sin(t / 140) * 18 : 0;
  const armR: [number, number] =
    pose === "wave" ? [150 + wave, 20] : pose === "point" ? [92, 0] : pose === "flex" ? [92, 88] : pose === "thumb" ? [30, 110] : [20, 10];
  const armL: [number, number] = pose === "flex" ? [92, 88] : [20, 10];
  return (
    <g>
      <ellipse cx={0} cy={6} rx={130} ry={18} fill="rgba(0,0,0,0.25)" />
      {/* pernas */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <line x1={s * 42} y1={-120} x2={s * 50} y2={-30} stroke={INK} strokeWidth={46} strokeLinecap="round" />
          <line x1={s * 42} y1={-120} x2={s * 50} y2={-30} stroke="#1b5e3f" strokeWidth={34} strokeLinecap="round" />
          <path d={`M${s * 50 - 40} 6 Q${s * 50 - 40} -34 ${s * 50} -34 Q${s * 50 + 46} -32 ${s * 50 + 48} 6 Z`} fill="#f4f6f5" stroke={INK} strokeWidth={SW} />
          <path d={`M${s * 50 - 36} -4 L${s * 50 + 44} -4`} stroke="#3fd27f" strokeWidth={7} />
        </g>
      ))}
      <g transform={`translate(0 ${bob - 40})`}>
        {/* corpo coração */}
        <defs>
          <radialGradient id="flowBody" cx="38%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#2f9d66" />
            <stop offset="55%" stopColor="#1a6e46" />
            <stop offset="100%" stopColor="#0f4a2f" />
          </radialGradient>
        </defs>
        <path
          d="M0 -60 C-60 -110 -190 -190 -190 -300 C-190 -380 -120 -420 -70 -420 C-30 -420 -8 -396 0 -372 C8 -396 30 -420 70 -420 C120 -420 190 -380 190 -300 C190 -190 60 -110 0 -60 Z"
          fill="url(#flowBody)"
          stroke={INK}
          strokeWidth={SW + 1}
          strokeLinejoin="round"
        />
        <path d="M-150 -330 C-150 -380 -110 -400 -80 -398" fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={12} strokeLinecap="round" />
        {/* faixa de pulso */}
        <path d="M-182 -344 Q0 -372 182 -344 L178 -304 Q0 -332 -178 -304 Z" fill="#3fd27f" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M-60 -332 L-20 -332 L-6 -356 L10 -308 L24 -336 L60 -336" fill="none" stroke="#0f3d29" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
        {/* olhos */}
        {[-1, 1].map((s) =>
          blink || (face === "wink" && s === 1) ? (
            <path key={s} d={`M${s * 58 - 26} -240 Q${s * 58} -226 ${s * 58 + 26} -240`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
          ) : (
            <g key={s}>
              <ellipse cx={s * 58} cy={-242} rx={34} ry={40} fill="#fff" stroke={INK} strokeWidth={5} />
              <circle cx={s * 58 + 4} cy={-236} r={22} fill="#123824" />
              <circle cx={s * 58 + 4} cy={-236} r={13} fill="#0a1f14" />
              <circle cx={s * 58 + 12} cy={-246} r={7} fill="#fff" />
              <circle cx={s * 58 - 4} cy={-226} r={3.5} fill="#fff" />
            </g>
          ),
        )}
        <ellipse cx={-104} cy={-196} rx={22} ry={13} fill="#ff8fa3" opacity={0.75} />
        <ellipse cx={104} cy={-196} rx={22} ry={13} fill="#ff8fa3" opacity={0.75} />
        {mouthOpen > 0 ? (
          <g>
            <ellipse cx={0} cy={-180} rx={26} ry={6 + 18 * mouthOpen} fill="#5a1a22" stroke={INK} strokeWidth={5} />
            <ellipse cx={0} cy={-172 + 8 * mouthOpen} rx={13} ry={5 * mouthOpen} fill="#ff7a8a" />
          </g>
        ) : face === "big" ? (
          <path d="M-34 -196 Q0 -196 34 -196 Q30 -152 0 -150 Q-30 -152 -34 -196 Z" fill="#5a1a22" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        ) : (
          <path d="M-30 -194 Q0 -160 30 -194" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        )}
        {/* braços musculosos (na frente do corpo) */}
        {([-1, 1] as const).map((side) => {
          const up = side === 1 ? armR : armL;
          const sx = side * 168;
          const sy = -262;
          const a1 = up[0];
          const a2 = up[0] + up[1];
          const d = (a: number, len: number, x: number, y: number) =>
            [x + side * Math.sin((a * Math.PI) / 180) * len, y + Math.cos((a * Math.PI) / 180) * len] as const;
          const [ex, ey] = d(a1, 82, sx, sy);
          const [hx, hy] = d(a2, 72, ex, ey);
          return (
            <g key={side}>
              <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={INK} strokeWidth={62} strokeLinecap="round" />
              <line x1={ex} y1={ey} x2={hx} y2={hy} stroke={INK} strokeWidth={50} strokeLinecap="round" />
              <line x1={sx} y1={sy} x2={ex} y2={ey} stroke="#1f6b47" strokeWidth={50} strokeLinecap="round" />
              <line x1={ex} y1={ey} x2={hx} y2={hy} stroke="#1f6b47" strokeWidth={38} strokeLinecap="round" />
              <ellipse cx={(sx + ex) / 2} cy={(sy + ey) / 2 - 4} rx={22} ry={16} fill="#3fa874" opacity={0.6} />
              <circle cx={hx} cy={hy} r={30} fill="#f4f6f5" stroke={INK} strokeWidth={SW} />
              {pose === "thumb" && side === 1 ? <rect x={hx - 9} y={hy - 54} width={18} height={32} rx={9} fill="#f4f6f5" stroke={INK} strokeWidth={5} /> : null}
            </g>
          );
        })}
      </g>
    </g>
  );
}

/** Coloca um personagem no palco (coordenadas do palco 1080x1920, pés em x,y). */
export function Place({ x, y, s = 1, flip = false, children, opacity = 1 }: { x: number; y: number; s?: number; flip?: boolean; children: ReactNode; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
      {children}
    </g>
  );
}
