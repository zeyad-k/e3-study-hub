# E3 Study Hub

Interactive study pages (Egyptian Arabic + English) on uncertainty quantification and surrogate modelling of a heat exchanger.

Open `index.html` in a browser. No build step and no server are needed. Progress is saved only in your own browser.

| Page | Content |
|---|---|
| `lessons.html` | 6 short lessons with checks |
| `glossary.html` | Part A glossary: searchable terms (Arabic + English) |
| `lab.html` | interactive model, Monte Carlo, response surface, RSA |
| `slides.html` | presentation rehearsal with timer and read-aloud |
| `quiz.html` | 37 multiple-choice questions |
| `cards.html` | 30 oral-exam flashcards |
| `practice.html` | 12 numeric exercise types with new data each time |
| `summary.html` | printable cheat sheet |
| `guide.html` | detailed bilingual explanation |
| `course.html` | course story with questions |

## Arabic / English

Every page has a button that switches between the Arabic page and its English copy (`en/`). The choice is remembered in the browser.

The pages in the root and the scripts in `assets/` are the sources. `en/` and `assets/en/` are generated from them, so do not edit those by hand. After changing any Arabic text:

1. `python tools/i18n.py extract` lists the texts that have no translation yet in `tools/i18n/todo.txt`.
2. Add them as `id|English` lines to a `tools/i18n/*.tsv` file.
3. `python tools/i18n.py build` regenerates the English copy; it fails if a text is still missing.

The two glossary data files are not translated: the English copy shows their English definitions.

## Part B (monitoring, data reconciliation, PCA, data-driven models)

Start at `b-index.html`. Same style and no build step.

| Page | Content |
|---|---|
| `b-index.html` | Part B home, progress, map of the source lectures |
| `b-exam.html` | oral exam format and four 5-slide topic outlines |
| `b-lessons.html` | 8 lessons with checks (monitoring, FDD, data reconciliation, VDI 2048, strategy and statistics, PCA, C-MAPSS, data-driven models) |
| `b-glossary.html` | Part B glossary: searchable terms (Arabic + English) |
| `b-lab.html` | 5 interactive labs (data reconciliation, PCA, overfitting, Hotelling on C-MAPSS scores, ROC) |
| `b-data.html` | analysis of the CCGT and C-MAPSS datasets with exercise recipes |
| `b-quiz.html` | 56 multiple-choice questions |
| `b-cards.html` | 58 oral-exam flashcards |
| `b-summary.html` | printable cheat sheet |

`assets/b-data.js` holds numbers computed from the public CCGT and NASA C-MAPSS datasets (statistics, 5x2 cross-validation results, PCA loadings and a 600-point sample of PCA scores). The raw datasets and the course slides are not included.
