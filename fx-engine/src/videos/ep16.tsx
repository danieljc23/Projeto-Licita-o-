import { GymBg, TechBg } from "../bg";
import { Flow, Person, PhoneProp, Place, POSES, poseAt } from "../chars";
import { AppScreen, BigPhone, Cam, Card, Chat, lin, Offer, Speech, Svg, Tag, Tap, type Ctx, type Video } from "../engine";
import { CoverVerde } from "../covers";
import { AvisoCard, MensalidadeCard, NotifPagamento, PixPainel } from "../screens";

/** instante (ms, relativo ao beat) em que a palavra n começa */
const wAt = (c: Ctx, n: number) => {
  const w = c.words[Math.min(n, c.words.length - 1)];
  return w ? w.s - (c.t - c.bt) : 0;
};
const walkX = (bt: number, t0: number, t1: number, x0: number, x1: number) => x0 + (x1 - x0) * lin(bt, t0, t1);

export const ep16: Video = {
  id: "ep16",
  chip: "EP. 16 · A MENSALIDADE DO THIAGO",
  wipes: [4, 6, 10],
  beats: [
    {
      say: "Dia dez. Dia de mensalidade na academia do Lucas.",
      sfx: [[0, "tec-intro"]],
      vis: (c) => (
        <Cam k={c.bt / c.bd}>
          <GymBg t={c.t} />
          <Svg>
            <Place x={540} y={1330} s={1}>
              <Person who="lucas" pose={poseAt([[0, "idle"], [700, "wave"], [2200, "hips"]], c.bt)} t={c.t} talk={false} face="big" />
            </Place>
          </Svg>
          <Card k={lin(c.bt, 100, 500)} text="Dia 10" emoji="💰" sub="dia de mensalidade" accent="10" />
        </Cam>
      ),
    },
    {
      say: "O Thiago chegou animado, treinou... e foi embora.",
      sfx: [[0, "notificacao-pop"]],
      vis: (c) => {
        const leave = wAt(c, 4);
        const x = c.bt < leave ? walkX(c.bt, 0, 900, 1250, 760) : walkX(c.bt, leave, leave + 1100, 760, 1350);
        const walking = (c.bt < 900) || c.bt > leave;
        return (
          <Cam k={c.bt / c.bd}>
            <GymBg t={c.t} />
            <Svg>
              <Place x={330} y={1330}>
                <Person who="lucas" pose={poseAt([[0, "hips"], [900, "wave"], [leave, "idle"]], c.bt)} t={c.t} face={c.bt > leave ? "o" : "smile"} />
              </Place>
              <Place x={x} y={1340} flip={c.bt > leave}>
                <Person who="thiago" pose={poseAt([[0, "idle"], [900, "happy"], [1700, "flex"], [leave, "wave"]], c.bt)} t={c.t} face="big" walk={walking ? c.bt / 90 : 0} />
              </Place>
            </Svg>
            <Card k={lin(c.bt, 100, 500)} text={c.bt > leave ? "E foi embora…" : "O Thiago chegou"} accent="Thiago" />
          </Cam>
        );
      },
    },
    {
      say: "E o Pix? Amanhã eu pago. Semana que vem. Esqueci.",
      sfx: [[0, "notificacao-clique"]],
      vis: (c) => (
        <Cam k={c.bt / c.bd} to={1.03}>
          <TechBg t={c.t} />
          <Chat
            bt={c.bt}
            y={330}
            items={[
              { at: wAt(c, 0) - 100, text: "E o Pix? 😅", me: true, who: "Lucas" },
              { at: wAt(c, 3) - 100, text: "Amanhã eu pago 🙏", who: "Thiago" },
              { at: wAt(c, 6) - 100, text: "Semana que vem…", who: "Thiago" },
              { at: wAt(c, 9) - 100, text: "Esqueci 😅", who: "Thiago" },
            ]}
          />
          <Svg>
            <Place x={850} y={1380} s={0.95}>
              <Person who="lucas" pose={POSES.phone!} t={c.t} face="worried" brow="worried" holdR={<PhoneProp glow />} />
            </Place>
          </Svg>
        </Cam>
      ),
    },
    {
      say: "E o Lucas, sem jeito de cobrar de novo.",
      vis: (c) => (
        <Cam k={c.bt / c.bd} to={1.08} oy={900}>
          <GymBg t={c.t} light={0.6} />
          <Svg>
            <Place x={540} y={1330} s={1.05}>
              <Person who="lucas" pose={poseAt([[0, "phone"], [900, "worried"]], c.bt)} t={c.t} face="worried" brow="worried" sweat holdR={c.bt < 900 ? <PhoneProp glow /> : undefined} />
            </Place>
          </Svg>
          <Card k={lin(c.bt, 100, 500)} text="Sem jeito" emoji="😬" sub="de cobrar de novo" />
        </Cam>
      ),
    },
    {
      say: "Aí o Flow deu a dica:",
      sfx: [[0, "tec-transicao"], [350, "pulso-pop"]],
      vis: (c) => (
        <Cam k={c.bt / c.bd}>
          <TechBg t={c.t} />
          <Svg>
            <Place x={250} y={1340} s={0.85}>
              <Person who="lucas" pose={POSES.idle!} t={c.t} face="o" brow="up" />
            </Place>
            <Place x={700} y={1340} s={0.9 * (0.4 + 0.6 * Math.min(1, c.bt / 350))}>
              <Flow t={c.t} pose="wave" face="big" />
            </Place>
          </Svg>
          <Card k={lin(c.bt, 100, 500)} text="A dica do Flow" emoji="💡" accent="Flow" />
        </Cam>
      ),
    },
    {
      say: "Deixa o aplicativo avisar por você!",
      voice: "flow",
      noCaption: true,
      vis: (c) => (
        <Cam k={c.bt / c.bd}>
          <TechBg t={c.t} />
          <Svg>
            <Place x={250} y={1340} s={0.85}>
              <Person who="lucas" pose={POSES.thumb!} t={c.t} face="big" />
            </Place>
            <Place x={700} y={1340} s={0.9}>
              <Flow t={c.t} pose="point" talk={c.bt < c.bd - 400} />
            </Place>
          </Svg>
          <Speech k={lin(c.bt, 0, 350)} text="Deixa o app avisar por você!" x={600} y={300} w={760} />
        </Cam>
      ),
    },
    {
      say: "No TreinoFlow, o aplicativo feito pra personal trainer, a mensalidade aparece no portal do aluno, com aviso antes de vencer.",
      sfx: [[600, "tec-card"]],
      vis: (c) => (
        <>
          <GymBg t={c.t} light={0.5} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(6,26,16,0.55)" }} />
          <BigPhone k={lin(c.bt, 0, 600)} tilt={-6}>
            <AppScreen>
              <div className="space-y-4 px-4 pt-3">
                <AvisoCard highlight={c.bt > wAt(c, 16)} />
              </div>
            </AppScreen>
          </BigPhone>
          <Tag k={lin(c.bt, wAt(c, 10), wAt(c, 10) + 350)} text="No portal do aluno" x={540} y={1000} />
          <Tag k={lin(c.bt, wAt(c, 16), wAt(c, 16) + 350)} text="Aviso antes de vencer" x={540} y={1095} dark />
        </>
      ),
    },
    {
      say: "Ele paga no Pix, direto na chave do personal, sem taxa do aplicativo.",
      sfx: [[200, "pulso-pix"]],
      vis: (c) => (
        <>
          <GymBg t={c.t} light={0.5} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(6,26,16,0.55)" }} />
          <BigPhone k={1}>
            <AppScreen>
              <div className="space-y-4 px-4 pt-3">
                <div style={{ transform: `translateY(${(1 - Math.min(1, c.bt / 450)) * 500}px)` }}>
                  <PixPainel />
                </div>
              </div>
            </AppScreen>
          </BigPhone>
          <Tap k={lin(c.bt, wAt(c, 3), wAt(c, 3) + 500)} x={540} y={560} />
          <Tag k={lin(c.bt, wAt(c, 5), wAt(c, 5) + 350)} text="Chave Pix do personal" x={540} y={1150} />
          <Tag k={lin(c.bt, wAt(c, 9), wAt(c, 9) + 350)} text="Sem taxa do app" x={540} y={1245} dark />
        </>
      ),
    },
    {
      say: "O Thiago tocou em Já paguei...",
      sfx: [[500, "tec-clique"]],
      vis: (c) => (
        <>
          <GymBg t={c.t} light={0.5} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(6,26,16,0.55)" }} />
          <BigPhone k={1}>
            <AppScreen>
              <div className="space-y-4 px-4 pt-3">
                <MensalidadeCard informado={c.bt > 700} />
              </div>
            </AppScreen>
          </BigPhone>
          <Tap k={lin(c.bt, 350, 850)} x={720} y={560} />
          <Tag k={lin(c.bt, 750, 1100)} text="Já paguei" x={540} y={1150} />
        </>
      ),
    },
    {
      say: "e o Lucas nem precisou cobrar.",
      sfx: [[100, "notificacao-pop"]],
      vis: (c) => (
        <Cam k={c.bt / c.bd}>
          <GymBg t={c.t} />
          <Svg>
            <Place x={300} y={1340}>
              <Person who="lucas" pose={poseAt([[0, "phone"], [1100, "happy"]], c.bt)} t={c.t} face="big" brow="up" holdR={c.bt < 1100 ? <PhoneProp glow /> : undefined} />
            </Place>
            <Place x={780} y={1340}>
              <Person who="thiago" pose={POSES.thumb!} t={c.t} face="big" />
            </Place>
          </Svg>
          <div style={{ position: "absolute", left: 110, width: 430, top: 290, transform: `scale(2) translateY(${(1 - Math.min(1, c.bt / 300)) * -60}px)`, transformOrigin: "0 0", opacity: Math.min(1, c.bt / 250) }}>
            <NotifPagamento />
          </div>
        </Cam>
      ),
    },
    {
      say: "E você? Já teve vergonha de cobrar aluno? Comenta aí.",
      sfx: [[0, "tec-final"]],
      hold: 300,
      vis: (c) => (
        <Cam k={c.bt / c.bd}>
          <TechBg t={c.t} />
          <Svg>
            <Place x={290} y={1250} s={0.85}>
              <Person who="lucas" pose={POSES.point!} t={c.t} face="big" />
            </Place>
            <Place x={760} y={1250} s={0.85}>
              <Flow t={c.t} pose="flex" face="big" />
            </Place>
          </Svg>
          <Card k={lin(c.bt, 0, 400)} text="E você? Já teve vergonha de cobrar aluno?" sub="comenta aí 👇" top={230} accent="vergonha" />
          <Offer k={lin(c.bt, 600, 1000)} />
        </Cam>
      ),
    },
  ],
  tail: 1800,
  cover: () => (
    <CoverVerde
      tag="HISTORINHA · EP. 16"
      t1="A mensalidade"
      t2="avisa sozinha"
      line="O aluno paga no Pix, direto pra você"
      screen={
        <div className="space-y-3 px-3 pt-2">
          <AvisoCard />
          <MensalidadeCard />
        </div>
      }
    />
  ),
};
