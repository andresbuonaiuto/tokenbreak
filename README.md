# TokenBreak

> Turn Claude token wait times into active recovery sessions.

![TokenBreak screenshot](https://andresbuonaiuto.com/images/proyectos/tokenbreak.webp)

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Built with React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)](https://vitejs.dev)
[![Live ES](https://img.shields.io/badge/live%20ES-andresbuonaiuto.com-5c7ff8)](https://andresbuonaiuto.com/proyectos/tokenbreak/)
[![Live EN](https://img.shields.io/badge/live%20EN-andresbuonaiuto.com-5c7ff8)](https://andresbuonaiuto.com/en/projects/tokenbreak/)

---

## What it does

When you hit Claude's token limit, instead of staring at the screen you get a guided exercise routine adapted to your wait:

| Time | When |
|------|------|
| **5 min** | Session pause |
| **15 min** | 5-hour limit reset |
| **30 min** | Daily limit reset |

43 exercises across 4 categories — **mobility, strength, breathing, eyes** — randomized every time. No equipment, no gym, no account. Bilingual (EN / ES).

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

`skill.md` is a single prompt you can paste into **Claude, ChatGPT, Codex**, or any AI assistant. The AI will ask for your color and font preferences, then scaffold the full app ready to run.

```
1. Open skill.md
2. Copy the full content
3. Paste into your AI of choice
4. Answer 3 customization questions
5. Run npm install && npm run dev
```

---

## Stack

| | |
|---|---|
| Framework | React 18 |
| Build tool | Vite 5 |
| Language | TypeScript |
| Styles | Inline CSS (zero dependencies) |
| Runtime deps | React only |

No CSS framework, no state management library, no router. Three files do everything.

---

## Structure

```
src/
├── data/exercises.ts          43 exercises, ES + EN
├── lib/tokenbreak.ts          routine generation logic
├── components/TokenBreak.tsx  selector → routine → done
└── App.tsx                    layout, header, lang toggle
```

---

## Customization

All colors and fonts are CSS variables in `src/index.css`:

```css
:root {
  --accent: #5c7ff8;   /* change this */
  --bg: #0d0d0d;
  --font: 'Inter', system-ui, sans-serif;
}
```

---

## License

MIT — fork it, adapt it, ship it.

Built by [Andres Buonaiuto](https://andresbuonaiuto.com).
