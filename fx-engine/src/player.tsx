import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Captions, Chip, H, W, Wipe, type BeatTiming, type Video } from "./engine";
import { VIDEOS } from "./videos";

type Timing = { beats: BeatTiming[]; total: number };

function roughTiming(v: Video): Timing {
  let t = 300;
  const beats = v.beats.map((b) => {
    const words = b.say.split(/\s+/).filter(Boolean);
    const dur = Math.max(1200, b.say.length * 62);
    let c = 0;
    const tot = words.reduce((a, w) => a + w.length + 2, 0);
    const ws = words.map((w) => {
      const s = t + (c / tot) * dur;
      c += w.length + 2;
      return { w, s, e: t + (c / tot) * dur };
    });
    const bt = { start: t, dur, words: ws, voice: b.voice ?? "narr" };
    t += dur + (b.hold ?? 250);
    return bt;
  });
  return { beats, total: t + (v.tail ?? 1500) };
}

declare global {
  interface Window {
    __fx?: { seek: (ms: number) => Promise<void>; script: unknown; total: number; ready: boolean };
  }
}

const seen = new WeakMap<Animation, number>();

export function FxPlayer() {
  const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  const id = params.get("v") ?? "ep16";
  const video = VIDEOS[id]!;
  const [timing, setTiming] = useState<Timing | null>(null);
  const [t, setT] = useState(Number(params.get("t") ?? 0));

  useEffect(() => {
    fetch(`/fx-data/${id}.json?x=${Date.now()}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => setTiming(j ?? roughTiming(video)))
      .catch(() => setTiming(roughTiming(video)));
  }, [id, video]);

  useEffect(() => {
    if (!timing) return;
    window.__fx = {
      ready: true,
      total: timing.total,
      script: video.beats.map((b) => ({ say: b.say, voice: b.voice ?? "narr", hold: b.hold ?? 0, sfx: b.sfx ?? [] })),
      seek: async (ms: number) => {
        flushSync(() => setT(ms));
        await new Promise((r) => requestAnimationFrame(() => r(null)));
        for (const a of document.getAnimations()) {
          if (!seen.has(a)) seen.set(a, ms);
          a.pause();
          a.currentTime = Math.max(0, ms - seen.get(a)!);
        }
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(null))));
      },
    };
  }, [timing, video]);

  if (params.get("cover") && video.cover) {
    return (
      <div id="stage" style={{ width: W, height: H, position: "relative", overflow: "hidden" }}>
        {video.cover()}
      </div>
    );
  }
  if (!timing) return null;
  let bi = 0;
  for (let i = 0; i < timing.beats.length; i++) if (t >= timing.beats[i]!.start - (i ? 0 : 1e9)) bi = i;
  const bt = timing.beats[bi]!;
  const next = timing.beats[bi + 1];
  const bd = (next ? next.start : timing.total) - bt.start;
  const beat = video.beats[bi]!;
  const words = timing.beats.flatMap((b, i) => (video.beats[i]!.noCaption ? [] : b.words));
  const wipeAt = (video.wipes ?? []).map((i) => timing.beats[i]!.start);
  const nearest = wipeAt.reduce((best, w) => (Math.abs(t - w) < Math.abs(t - best) ? w : best), -1e9);
  return (
    <div id="stage" style={{ width: W, height: H, position: "relative", overflow: "hidden", background: "#0b1f17" }}>
      {beat.vis({ t, bt: t - bt.start, bd, i: bi, words: bt.words })}
      <Chip text={video.chip} />
      <Captions words={words} t={t} />
      <Wipe dt={t - nearest} />
      <div style={{ position: "absolute", right: 36, bottom: 40, fontFamily: "Manrope, sans-serif", fontWeight: 700, fontSize: 30, color: "rgba(255,255,255,0.75)", zIndex: 80 }}>
        @treinoflowbr
      </div>
    </div>
  );
}
