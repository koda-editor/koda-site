<p align="center"><img src="site/img/koda.svg" alt="Koda" width="96"></p>

# koda-site

**English** | [Português](README.pt-BR.md)

The page for [Koda](https://github.com/koda-editor/koda-edit), an open source native code editor written in Rust. In English and Portuguese, with an editor that works inside the page itself.

<p align="center"><img src="media/home.jpg" alt="Top of the Koda page, with the title Giant code, light editor" width="100%"></p>

**Live:** [koda-editor.vercel.app](https://koda-editor.vercel.app/?lang=en)

---

## View the page

Requirement: Python 3. There is nothing to install and no build step.

```bash
python -m http.server 4173 --bind 127.0.0.1 --directory site
```

Open `http://127.0.0.1:4173/?lang=en` or `http://127.0.0.1:4173/?lang=pt`.

---

## Structure

```text
koda-site/
├── site/                      # Everything that goes live
│   ├── index.html             # Content in both languages (Portuguese in the text, English in data-en)
│   ├── css/                   # One file per section, on top of base.css
│   ├── js/                    # One file per section, on top of base.js
│   ├── fonts/                 # Anybody and Instrument Sans, with their OFL licenses
│   └── img/                   # Koda's mark and the link preview image
├── tests/                     # Playwright (Firefox, Chromium, WebKit) and native Safari
├── docs/
│   ├── architecture/          # The site's ADRs (in Portuguese)
│   └── publicacao.md          # How to publish and what to check first (in Portuguese)
├── AGENTS.md                  # Rules for anyone writing code here (in Portuguese)
└── media/                     # Images for this README
```

| Section | CSS | JavaScript |
| --- | --- | --- |
| Opening | `stage.css` | `stage.js`, `glyphs.js` |
| Go on, touch it (demo editor) | `workspace.css` | `workspace.js`, `editor.js`, `buffer.js` |
| Demo agents | `agents.css` | `agents.js`, `agents-script.js` |
| Speed | `speed.css` | `speed.js` |
| Privacy | `privacy.css` | `privacy.js` |
| Your way | `tune.css` | `tune.js` |
| Traffic, window and terminal | `quiet.css` | `quiet.js` |

---

## Principles

- **No framework, no build:** HTML, CSS and JavaScript. What is in `site/` is what goes live.
- **No tracking:** no script, font or image comes from another server.
- **Honest:** the editor really works; the terminal and the agent use canned answers, and the page says so.
- **Numbers with a source:** the measurements come from [docs/benchmarks](https://github.com/koda-editor/koda-edit/tree/main/docs/benchmarks) in the editor's repository.

---

## Tests

```bash
cd tests
npm ci
npx playwright install --only-shell chromium firefox webkit
npm test
```

The steps for Safari and a physical device are in [tests/README.md](tests/README.md).

---

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md). Decisions are recorded in [docs/architecture](docs/architecture). These documents are in Portuguese.

---

## License

**MPL-2.0**, the same as the editor. See [LICENSE](LICENSE). The Anybody and Instrument Sans fonts use the SIL Open Font License 1.1, with the texts in `site/fonts/`.
