# TokenBreak

Turn Claude token wait times into active recovery sessions. Pick how much time you have, get a randomized no-equipment workout.

**Live:** [andresbuonaiuto.com/projects/tokenbreak](https://andresbuonaiuto.com/projects/tokenbreak)

---

## What it does

When you hit Claude's token limit, instead of staring at the screen you get a guided exercise routine adapted to your wait time:

- **5 min** — session pause
- **15 min** — 5-hour limit reset
- **30 min** — daily limit reset

43 exercises across 4 categories: mobility, strength, breathing, eyes. No equipment, no gym, no account.

---

## Run locally

```bash
git clone https://github.com/andresbuonaiuto/tokenbreak
cd tokenbreak
npm install
npm run dev
```

Open `http://localhost:5173`.

---

## Use as an AI skill

`skill.md` contains a single prompt you can paste into Claude, ChatGPT, Codex, or any AI assistant. The AI will ask for your color and font preferences, then generate the full app ready to run.

---

## Stack

- Vite + React + TypeScript
- Zero runtime dependencies beyond React
- All styles inline — no CSS framework

---

## Structure

```
src/
├── data/exercises.ts      — 43 exercises, ES + EN
├── lib/tokenbreak.ts      — routine generation logic
├── components/TokenBreak.tsx  — UI: selector, routine, done screens
└── App.tsx                — layout, header, lang toggle
```

---

## License

MIT — fork it, adapt it, ship it.

Built by [Andres Buonaiuto](https://andresbuonaiuto.com).
