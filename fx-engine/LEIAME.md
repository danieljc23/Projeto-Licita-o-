# Motor de vídeo do TreinoFlow (alta qualidade)

- `src/` vai em `flow-tracker/src/fx/` (e `route-fx.tsx` vira `flow-tracker/src/routes/fx.tsx`). Usa os componentes reais do app.
- Rodar: `bun install && bun add @fontsource/anton @fontsource/fraunces && bun run dev -- --port 5173 --host 127.0.0.1`
- Voz: `pip install piper-tts` e a voz pt_BR-cadu-medium em `tools/voice/`.
- Renderizar: `node tools/render.js <id>` (gera narração, tempos e o MP4 em CRF 16, 1080x1920, 30 fps). Capa: `node tools/cover.js <id> saida.jpg`.
- Nunca recomprimir o MP4 final para caber em algum lugar: hospedar o arquivo original no GitHub.
