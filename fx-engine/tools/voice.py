#!/usr/bin/env python3
"""Narração + tempos de cada palavra para um vídeo do motor fx.
uso: python3 voice.py <id> <script.json>   (script.json = window.__fx.script exportado)
gera: work/<id>/narr.wav, work/<id>/audio.wav (voz + efeitos) e public/fx-data/<id>.json
"""
import json, os, re, subprocess, sys, wave

ROOT = os.path.dirname(os.path.abspath(__file__))
VOICE = os.path.join(ROOT, "voice", "pt_BR-cadu-medium.onnx")
SONS = os.path.join(ROOT, "sons")
PUBLIC = "/home/claude/flow-tracker/public/fx-data"
SR = 22050
GAP = 160  # ms entre falas

FON = [
    (r"TreinoFlow", "Treino Flou"),
    (r"\bFlow\b", "Flou"),
    (r"\bapp\b", "aplicativo"),
    (r"\bApp\b", "Aplicativo"),
    (r"personal trainer", "personal treiner"),
    (r"1º", "primeiro"),
    (r"90% OFF", "noventa por cento de desconto"),
    (r"(\d+)%", r"\1 por cento"),
    (r"Já paguei", "Já paguei"),
    (r"\.\.\.", "…"),
]


def fon(txt):
    for a, b in FON:
        txt = re.sub(a, b, txt)
    return txt


def sh(cmd):
    subprocess.run(cmd, shell=True, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def dur_wav(p):
    with wave.open(p) as w:
        return w.getnframes() / w.getframerate()


def silences(p):
    out = subprocess.run(
        f'ffmpeg -i "{p}" -af silencedetect=noise=-38dB:d=0.11 -f null -', shell=True, capture_output=True, text=True
    ).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    return list(zip(st, en))


def synth(text, voice, out):
    raw = out + ".raw.wav"
    ls = "0.92" if voice == "flow" else "0.95"
    p = subprocess.run(
        ["python3", "-m", "piper", "-m", VOICE, "-f", raw, "--length-scale", ls, "--sentence-silence", "0.22"],
        input=fon(text), text=True, capture_output=True,
    )
    if p.returncode:
        raise SystemExit(p.stderr)
    filt = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
    if voice == "flow":
        filt = f"asetrate={int(SR*1.10)},aresample={SR},atempo={1/1.10:.4f}," + filt
    sh(f'ffmpeg -y -i "{raw}" -af "{filt},aformat=sample_rates={SR}:channel_layouts=mono" "{out}"')
    os.remove(raw)


def word_times(text, d, sil):
    """Divide o tempo entre as palavras; usa as pausas reais do áudio para alinhar as frases."""
    words = text.split()
    # frases = blocos que terminam em pontuação
    phrases, cur = [], []
    for w in words:
        cur.append(w)
        if re.search(r"[,.!?…:;]$", w):
            phrases.append(cur)
            cur = []
    if cur:
        phrases.append(cur)
    inner = [s for s in sil if 0.05 < s[0] < d - 0.05]
    segs = []
    if len(inner) == len(phrases) - 1:
        t0 = 0.0
        for s in inner:
            segs.append((t0, s[0]))
            t0 = s[1]
        segs.append((t0, d))
    else:  # proporcional
        tot = sum(len(" ".join(p)) for p in phrases)
        t0 = 0.0
        for p in phrases:
            L = len(" ".join(p)) / tot * d
            segs.append((t0, t0 + L))
            t0 += L
    res = []
    for p, (a, b) in zip(phrases, segs):
        wts = [len(w.strip(",.!?…:;")) + 2 for w in p]
        tot = sum(wts)
        t = a
        for w, wt in zip(p, wts):
            e = t + (b - a) * wt / tot
            res.append((w, t, e))
            t = e
    return res


def main():
    vid, script = sys.argv[1], json.load(open(sys.argv[2]))
    tail = int(sys.argv[3]) if len(sys.argv) > 3 else 1800
    work = os.path.join(ROOT, "work", vid)
    os.makedirs(work, exist_ok=True)
    os.makedirs(PUBLIC, exist_ok=True)
    t = 350
    beats, parts = [], []
    for i, b in enumerate(script):
        out = os.path.join(work, f"b{i:02d}.wav")
        synth(b["say"], b.get("voice", "narr"), out)
        d = dur_wav(out)
        wt = word_times(b["say"], d, silences(out))
        start = t
        beats.append({
            "start": start, "dur": round(d * 1000), "voice": b.get("voice", "narr"),
            "words": [{"w": w, "s": round(start + s * 1000), "e": round(start + e * 1000)} for w, s, e in wt],
        })
        parts.append((out, start))
        t = start + round(d * 1000) + GAP + int(b.get("hold", 0))
    total = t + tail
    json.dump({"beats": beats, "total": total}, open(os.path.join(PUBLIC, f"{vid}.json"), "w"))
    # voz
    ins = " ".join(f'-i "{p}"' for p, _ in parts)
    dl = ";".join(f"[{i}]adelay={s}|{s}[v{i}]" for i, (_, s) in enumerate(parts))
    mix = "".join(f"[v{i}]" for i in range(len(parts)))
    sh(f'ffmpeg -y {ins} -filter_complex "{dl};{mix}amix=inputs={len(parts)}:normalize=0,apad=whole_dur={total/1000:.3f}[o]" -map "[o]" -ar 48000 -ac 2 "{work}/narr.wav"')
    # efeitos
    fx = []
    for i, b in enumerate(script):
        for at, name in b.get("sfx", []):
            fx.append((os.path.join(SONS, name + ".wav"), beats[i]["start"] + int(at)))
    if fx:
        ins = " ".join(f'-i "{p}"' for p, _ in fx)
        dl = ";".join(f"[{i+1}]volume=0.55,adelay={s}|{s}[f{i}]" for i, (_, s) in enumerate(fx))
        mix = "[0]" + "".join(f"[f{i}]" for i in range(len(fx)))
        sh(
            f'ffmpeg -y -i "{work}/narr.wav" {ins} -filter_complex "{dl};{mix}amix=inputs={len(fx)+1}:normalize=0:duration=first,'
            f'loudnorm=I=-14:TP=-1.5:LRA=11[o]" -map "[o]" -ar 48000 -ac 2 "{work}/audio.wav"'
        )
    else:
        sh(f'ffmpeg -y -i "{work}/narr.wav" -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 "{work}/audio.wav"')
    print(json.dumps({"total": total, "beats": len(beats)}))


if __name__ == "__main__":
    main()
