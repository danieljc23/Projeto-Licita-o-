/* Motor de vídeo do TreinoFlow: tudo é função do tempo t (ms), para renderizar quadro a quadro. */
import type { CSSProperties, ReactNode } from "react";
import "@fontsource/anton/400.css";
import "@fontsource/fraunces/700.css";

export const W = 1080;
export const H = 1920;
export const GREEN = "#3fd27f";
export const DARK = "#0f3d29";

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (k: number) => {
  k = clamp(k);
  return k * k * (3 - 2 * k);
};
export const easeOut = (k: number) => 1 - Math.pow(1 - clamp(k), 3);
/** Mola com leve passada do ponto (entrada "pop"). */
export const pop = (k: number) => {
  k = clamp(k);
  return 1 - Math.cos(k * Math.PI * 1.25) * Math.exp(-k * 5.2);
};
export const lin = (t: number, t0: number, t1: number) => clamp((t - t0) / (t1 - t0));

export type Word = { w: string; s: number; e: number };
export type BeatTiming = { start: number; dur: number; words: Word[]; voice: string };
export type Ctx = { t: number; bt: number; bd: number; i: number; words: Word[] };

export type Beat = {
  say: string;
  voice?: "narr" | "flow";
  /** cena: recebe o tempo do beat */
  vis: (c: Ctx) => ReactNode;
  /** efeitos sonoros: [ms relativo ao início do beat, nome] */
  sfx?: [number, string][];
  /** pausa extra depois da fala (ms) */
  hold?: number;
  /** legenda escondida (ex.: quando a fala já está num balão) */
  noCaption?: boolean;
};

export type Video = {
  id: string;
  chip: string;
  beats: Beat[];
  tail?: number;
  wipes?: number[]; // índices de beats que começam com transição diagonal
  cover?: () => ReactNode;
};

export function Layer({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ position: "absolute", inset: 0, ...style }}>{children}</div>;
}
export function Svg({ children }: { children: ReactNode }) {
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id="phoneGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={0.7} />
          <stop offset="1" stopColor="#fff" stopOpacity={0} />
        </linearGradient>
      </defs>
      {children}
    </svg>
  );
}

/** Câmera: leve zoom contínuo para nada ficar parado. */
export function Cam({ k, from = 1, to = 1.05, ox = 540, oy = 1100, children }: { k: number; from?: number; to?: number; ox?: number; oy?: number; children: ReactNode }) {
  const s = from + (to - from) * ease(k);
  return <div style={{ position: "absolute", inset: 0, transform: `scale(${s})`, transformOrigin: `${ox}px ${oy}px` }}>{children}</div>;
}

const ANTON = "'Anton', 'Impact', sans-serif";

export function Chip({ text }: { text: string }) {
  return (
    <div style={{ position: "absolute", top: 118, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 40 }}>
      <div style={{ background: "rgba(10,31,21,0.92)", border: `3px solid ${GREEN}`, color: GREEN, fontFamily: ANTON, fontSize: 34, letterSpacing: 1, padding: "8px 26px", borderRadius: 999 }}>
        {text}
      </div>
    </div>
  );
}

/** Cartão branco de destaque (texto grande). */
export function Card({ k, text, sub, top = 250, accent, emoji }: { k: number; text: string; sub?: string; top?: number; accent?: string; emoji?: string }) {
  const s = pop(k);
  const words = text.split(" ");
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 30 }}>
      <div
        style={{
          transform: `scale(${0.4 + 0.6 * s}) rotate(${(1 - s) * -6}deg)`,
          opacity: clamp(k * 4),
          background: "#fff",
          borderRadius: 30,
          padding: "22px 40px 18px",
          boxShadow: "0 14px 0 rgba(0,0,0,0.18)",
          border: "5px solid #1d2b24",
          maxWidth: 900,
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: ANTON, fontSize: 82, lineHeight: 1.05, color: "#13221a", textTransform: "uppercase" }}>
          {words.map((w, i) => (
            <span key={i} style={{ color: accent && w.toUpperCase().includes(accent.toUpperCase()) ? "#1f9a57" : undefined }}>
              {w}{" "}
            </span>
          ))}
          {emoji ? <span style={{ fontFamily: "Noto Color Emoji, sans-serif", fontSize: 70 }}>{emoji}</span> : null}
        </div>
        {sub ? <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 38, color: "#41544a", marginTop: 6 }}>{sub}</div> : null}
      </div>
    </div>
  );
}

/** Etiqueta verde com ✓ (chamada ao lado do celular). */
export function Tag({ k, text, x, y, dark = false }: { k: number; text: string; x: number; y: number; dark?: boolean }) {
  const s = pop(k);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translateX(-50%) scale(${0.3 + 0.7 * s})`,
        opacity: clamp(k * 5),
        background: dark ? DARK : GREEN,
        color: dark ? GREEN : "#06241a",
        fontFamily: ANTON,
        fontSize: 46,
        padding: "12px 28px 10px 20px",
        borderRadius: 999,
        border: "4px solid #0b2016",
        boxShadow: "0 8px 0 rgba(0,0,0,0.25)",
        whiteSpace: "nowrap",
        zIndex: 35,
        display: "flex",
        alignItems: "center",
        gap: 12,
        textTransform: "uppercase",
      }}
    >
      <span style={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: 99, background: dark ? GREEN : DARK, color: dark ? DARK : GREEN, fontSize: 30 }}>✓</span>
      {text}
    </div>
  );
}

/** Balão de fala (personagem). */
export function Speech({ k, text, x, y, tail = "down", w = 640 }: { k: number; text: string; x: number; y: number; tail?: "down" | "left" | "right"; w?: number }) {
  const s = pop(k);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, transform: `scale(${0.3 + 0.7 * s})`, transformOrigin: "50% 100%", opacity: clamp(k * 5), zIndex: 32 }}>
      <div style={{ background: "#fff", border: "5px solid #1d2b24", borderRadius: 34, padding: "22px 30px", fontFamily: ANTON, fontSize: 58, lineHeight: 1.08, textAlign: "center", color: "#13221a", textTransform: "uppercase", boxShadow: "0 10px 0 rgba(0,0,0,0.2)" }}>
        {text}
      </div>
      {tail === "down" ? (
        <svg width={80} height={50} style={{ position: "absolute", left: w / 2 - 40, bottom: -42 }}>
          <path d="M8 0 L40 44 L56 0" fill="#fff" stroke="#1d2b24" strokeWidth={5} strokeLinejoin="round" />
          <rect x={10} y={-6} width={44} height={9} fill="#fff" />
        </svg>
      ) : null}
    </div>
  );
}

/** Balões de chat estilo mensagem (ilustração, não é tela do app). */
export function Chat({ items, bt, x = 120, y = 300, w = 840 }: { items: { at: number; text: string; me?: boolean; who?: string }[]; bt: number; x?: number; y?: number; w?: number }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, display: "flex", flexDirection: "column", gap: 30, zIndex: 31 }}>
      {items.map((m, i) => {
        const k = lin(bt, m.at, m.at + 380);
        if (k <= 0) return null;
        const s = pop(k);
        return (
          <div key={i} style={{ alignSelf: m.me ? "flex-end" : "flex-start", transform: `scale(${0.5 + 0.5 * s})`, transformOrigin: m.me ? "100% 100%" : "0% 100%", opacity: clamp(k * 4) }}>
            {m.who ? <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 30, color: "#d7f7e4", margin: m.me ? "0 14px 6px auto" : "0 0 6px 14px", textAlign: m.me ? "right" : "left" }}>{m.who}</div> : null}
            <div
              style={{
                background: m.me ? "#d9fdd3" : "#ffffff",
                color: "#111b21",
                fontFamily: "Manrope, sans-serif",
                fontWeight: 700,
                fontSize: 60,
                padding: "22px 34px",
                borderRadius: m.me ? "30px 30px 8px 30px" : "30px 30px 30px 8px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
                border: "4px solid #1d2b24",
                maxWidth: 720,
              }}
            >
              {m.text}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Legenda palavra por palavra (até 3 palavras por vez, a atual em verde). */
export function Captions({ words, t }: { words: Word[]; t: number }) {
  if (!words.length) return null;
  let cur = words.findIndex((w) => t >= w.s && t < w.e);
  if (cur < 0) {
    // entre palavras: mostra a última que já passou (até 400 ms)
    const past = words.filter((w) => w.e <= t);
    if (!past.length || t - past[past.length - 1]!.e > 500) return null;
    cur = words.indexOf(past[past.length - 1]!);
  }
  const g0 = Math.floor(cur / 3) * 3;
  const group = words.slice(g0, g0 + 3);
  const kIn = lin(t, words[g0]!.s, words[g0]!.s + 120);
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 1395, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0 34px", zIndex: 50, transform: `scale(${0.92 + 0.08 * easeOut(kIn)})` }}>
      {group.map((w, i) => {
        const on = g0 + i === cur;
        return (
          <span
            key={i}
            style={{
              fontFamily: ANTON,
              fontSize: 90,
              lineHeight: 1.1,
              textTransform: "uppercase",
              color: on ? GREEN : "#ffffff",
              WebkitTextStroke: "14px #0b1a12",
              paintOrder: "stroke fill",
              textShadow: "0 8px 0 rgba(0,0,0,0.35)",
              transform: on ? "scale(1.06)" : undefined,
              display: "inline-block",
            }}
          >
            {w.w}
          </span>
        );
      })}
    </div>
  );
}

/** Transição: faixa diagonal verde que varre a tela (centro no instante 0). */
export function Wipe({ dt }: { dt: number }) {
  const k = lin(dt, -330, 330);
  if (k <= 0 || k >= 1) return null;
  const x = -1700 + 3600 * ease(k);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 90, overflow: "hidden", pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: -400, left: x, width: 1300, height: 2800, background: GREEN, transform: "skewX(-18deg)", boxShadow: `0 0 0 40px ${DARK}` }} />
    </div>
  );
}

/** Celular grande na mão (para mostrar a tela real do app). */
export function BigPhone({ k, children, x = 540, y = 250, w = 660, h = 1240, tilt = 0, skin = "#f2c7a1" }: { k: number; children: ReactNode; x?: number; y?: number; w?: number; h?: number; tilt?: number; skin?: string }) {
  const s = easeOut(k);
  const ink = "#1d2b24";
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y + (1 - s) * 900, width: w, height: h, transform: `rotate(${tilt * (1 - s * 0.7)}deg)`, transformOrigin: "50% 100%", zIndex: 20 }}>
      {/* mão/pulso atrás do celular, saindo pela parte de baixo da tela */}
      <svg width={w + 260} height={900} viewBox={`0 0 ${w + 260} 900`} style={{ position: "absolute", left: -130, top: h - 260, overflow: "visible" }}>
        <path d={`M170 120 C150 230 200 300 ${w / 2 - 20} 360 L ${w / 2 + 10} 900 L ${w / 2 + 420} 900 L ${w / 2 + 330} 330 C ${w + 120} 280 ${w + 150} 200 ${w + 120} 110 Z`} fill={skin} stroke={ink} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M${w / 2 + 330} 330 C ${w / 2 + 300} 360 ${w / 2 + 240} 370 ${w / 2 + 200} 362`} fill="none" stroke={ink} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
      </svg>
      <div style={{ position: "absolute", inset: 0, borderRadius: 78, background: "linear-gradient(145deg,#2a3238,#0b0f12)", border: `6px solid #000`, boxShadow: "0 40px 90px rgba(0,0,0,0.5)" }} />
      <div style={{ position: "absolute", inset: 20, borderRadius: 60, overflow: "hidden", background: "#f6faf8" }}>
        <div style={{ position: "absolute", left: "50%", top: 16, width: 140, height: 38, borderRadius: 30, background: "#0e1316", transform: "translateX(-50%)", zIndex: 5 }} />
        {children}
      </div>
      {/* polegar (esquerda) e dedos (direita) por cima */}
      <svg width={w + 260} height={700} viewBox={`0 0 ${w + 260} 700`} style={{ position: "absolute", left: -130, top: h - 330, overflow: "visible" }}>
        <path d="M120 470 C100 400 110 330 150 300 C185 275 215 295 215 330 L 205 440 C 200 480 140 500 120 470 Z" fill={skin} stroke={ink} strokeWidth={8} strokeLinejoin="round" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={w + 92} y={170 + i * 78} width={88} height={64} rx={32} fill={skin} stroke={ink} strokeWidth={8} />
        ))}
      </svg>
    </div>
  );
}

/** Conteúdo da tela do app em tamanho real (largura 340), ampliado para caber no celular grande. */
export function AppScreen({ children, scale = 1.824, bg = "#f6faf8" }: { children: ReactNode; scale?: number; bg?: string }) {
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 340, height: 660, transform: `scale(${scale})`, transformOrigin: "0 0", background: bg, paddingTop: 40 }}>
      {children}
    </div>
  );
}

/** Toque animado na tela (círculo). */
export function Tap({ k, x, y }: { k: number; x: number; y: number }) {
  if (k <= 0 || k >= 1) return null;
  const s = 0.6 + k * 0.8;
  return <div style={{ position: "absolute", left: x - 40, top: y - 40, width: 80, height: 80, borderRadius: 99, border: "6px solid #3fd27f", background: "rgba(63,210,127,0.35)", transform: `scale(${s})`, opacity: 1 - k, zIndex: 60 }} />;
}

/** Faixa final com a oferta. */
export function Offer({ k }: { k: number }) {
  const s = pop(k);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1240, display: "flex", justifyContent: "center", zIndex: 45 }}>
      <div style={{ transform: `scale(${0.4 + 0.6 * s})`, opacity: clamp(k * 4), background: GREEN, color: "#06241a", fontFamily: ANTON, fontSize: 52, padding: "16px 40px 12px", borderRadius: 999, border: "5px solid #0b2016", boxShadow: `0 0 40px rgba(63,210,127,0.6), 0 10px 0 rgba(0,0,0,0.3)` }}>
        90% OFF NO 1º ANO · LINK NA BIO
      </div>
    </div>
  );
}
