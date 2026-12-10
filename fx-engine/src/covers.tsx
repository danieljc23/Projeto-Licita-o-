/* Capas dos Reels (1080x1920; o que importa fica na faixa central 3:4, de y=240 a y=1680). */
import type { ReactNode } from "react";
import { Flow, Place } from "./chars";
import { AppScreen } from "./engine";

const ANTON = "'Anton', 'Impact', sans-serif";

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <svg width={74} height={74} viewBox="0 0 110 110">
        <rect width={110} height={110} rx={26} fill="#0f3d29" />
        <path d="M18 58 H40 L52 30 L64 86 L76 50 L92 58" fill="none" stroke="#3fd27f" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 46, color: dark ? "#f1f5f3" : "#0f1f17" }}>
        Treino<span style={{ color: dark ? "#3fd27f" : "#1f9a57" }}>Flow</span>
      </span>
    </div>
  );
}

function MiniPhone({ children, rot = 8 }: { children: ReactNode; rot?: number }) {
  return (
    <div style={{ width: 400, height: 760, transform: `rotate(${rot}deg)`, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 56, background: "linear-gradient(145deg,#2a3238,#0b0f12)", border: "5px solid #000", boxShadow: "0 30px 60px rgba(0,0,0,0.35)" }} />
      <div style={{ position: "absolute", inset: 14, borderRadius: 44, overflow: "hidden", background: "#f6faf8" }}>
        <div style={{ position: "absolute", left: "50%", top: 12, width: 100, height: 28, borderRadius: 20, background: "#0e1316", transform: "translateX(-50%)", zIndex: 5 }} />
        <AppScreen scale={1.094}>{children}</AppScreen>
      </div>
    </div>
  );
}

/** Molde VERDE (função do app e historinha). */
export function CoverVerde({ tag, t1, t2, line, screen, flow = true }: { tag: string; t1: string; t2: string; line: string; screen: ReactNode; flow?: boolean }) {
  return (
    <div style={{ width: 1080, height: 1920, position: "relative", overflow: "hidden", background: "radial-gradient(circle at 50% 45%, #EDFAC2 0%, #C9F27A 55%, #8BDD52 100%)" }}>
      <div style={{ position: "absolute", left: 80, top: 270 }}>
        <Logo />
      </div>
      <div style={{ position: "absolute", left: 80, top: 390, background: "#0f3d29", color: "#C9F27A", fontFamily: ANTON, fontSize: 44, padding: "10px 26px 6px", borderRadius: 14 }}>{tag}</div>
      <div style={{ position: "absolute", left: 80, right: 70, top: 480, fontFamily: ANTON, textTransform: "uppercase", color: "#0b120e" }}>
        <div style={{ fontSize: 112, lineHeight: 1.02 }}>{t1}</div>
        <div style={{ display: "inline-block", background: "#0b120e", color: "#C9F27A", fontSize: 142, lineHeight: 1.02, padding: "6px 22px 0", marginTop: 10, transform: "rotate(-1.5deg)" }}>{t2}</div>
        <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 44, textTransform: "none", marginTop: 26, color: "#13221a" }}>{line}</div>
      </div>
      <div style={{ position: "absolute", left: 520, top: 1020 }}>
        <MiniPhone>{screen}</MiniPhone>
      </div>
      {flow ? (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <Place x={300} y={1660} s={0.95}>
            <Flow t={600} pose="thumb" face="big" />
          </Place>
        </svg>
      ) : null}
    </div>
  );
}

/** Molde BRANCO (mito, curiosidade, humor, interativo). */
export function CoverBranco({ tag, t1, hl, t2, line, art }: { tag: string; t1: string; hl: string; t2?: string; line: string; art?: ReactNode }) {
  return (
    <div style={{ width: 1080, height: 1920, position: "relative", overflow: "hidden", background: "#F1F3EF" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="g98" width={98} height={98} patternUnits="userSpaceOnUse">
            <path d="M98 0 H0 V98" fill="none" stroke="#c9cfc8" strokeWidth={2} />
          </pattern>
          <radialGradient id="blob" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#3fd27f" stopOpacity={0.45} />
            <stop offset="1" stopColor="#3fd27f" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#g98)" />
        <circle cx={900} cy={520} r={420} fill="url(#blob)" />
        <circle cx={120} cy={1500} r={420} fill="url(#blob)" />
        <Place x={820} y={900} s={0.95}>
          <Flow t={600} pose="point" face="big" />
        </Place>
        {art}
      </svg>
      <div style={{ position: "absolute", left: 80, top: 270 }}>
        <Logo />
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 1000 }}>
        <div style={{ display: "inline-block", background: "#0F3D29", color: "#3FD27F", fontFamily: ANTON, fontSize: 48, padding: "10px 26px 6px", borderRadius: 14 }}>{tag}</div>
        <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: 124, lineHeight: 1.0, color: "#0b120e", marginTop: 26, letterSpacing: -2 }}>
          {t1} <span style={{ color: "#2E8B4E" }}>{hl}</span>
          {t2 ? ` ${t2}` : ""}
        </div>
        <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 46, color: "#5a6b61", marginTop: 22 }}>{line}</div>
      </div>
    </div>
  );
}

/** Molde PRETO (dinheiro, plano, vitrine, tutorial). */
export function CoverPreto({ tag, t1, hl, t2, line, screen }: { tag: string; t1: string; hl: string; t2?: string; line: string; screen?: ReactNode }) {
  return (
    <div style={{ width: 1080, height: 1920, position: "relative", overflow: "hidden", background: "#060807" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={-400 + i * 520} y={-200} width={230} height={2600} fill="#0f3d29" opacity={0.55 - i * 0.12} transform="rotate(-24 540 960)" />
        ))}
      </svg>
      <div style={{ position: "absolute", left: 80, top: 270 }}>
        <Logo dark />
      </div>
      {screen ? (
        <div style={{ position: "absolute", left: 560, top: 380 }}>
          <MiniPhone rot={-7}>{screen}</MiniPhone>
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 80, right: 80, top: 1080 }}>
        <div style={{ display: "inline-block", background: "#3FD27F", color: "#06140c", fontFamily: ANTON, fontSize: 48, padding: "10px 26px 6px", borderRadius: 14 }}>{tag}</div>
        <div style={{ fontFamily: "Inter Display, Inter, sans-serif", fontWeight: 900, fontSize: 118, lineHeight: 1.02, color: "#fff", marginTop: 22, letterSpacing: -3 }}>
          {t1} <span style={{ background: "#3FD27F", color: "#06140c", padding: "0 14px", borderRadius: 12 }}>{hl}</span>
          {t2 ? ` ${t2}` : ""}
        </div>
        <div style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 44, color: "#9db0a4", marginTop: 22 }}>{line}</div>
      </div>
    </div>
  );
}
