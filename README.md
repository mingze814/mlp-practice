# MLPh Drill

Offline phone quiz (static PWA) for the MLPh course: translate between terms, symbols, computations and pictures.
No frameworks, no network calls; KaTeX is vendored in `vendor/katex/`. Progress lives in `localStorage` (Leitner boxes).

## Add questions
Write `questions/<stem>.md` (stems `L01`..`L26`, `A1`..`A9`; cards: `recall.md`, `outline-*.md`) following `FORMAT.md`, then:

    python3 build.py        # validates (needs node for KaTeX check), writes data/questions.js, bumps sw.js cache version

Commit everything and serve the folder (GitHub Pages sub-path works; all URLs are relative).
Local test: `python3 -m http.server 8765` and open http://localhost:8765/.
Icons: `python3 tools/make_icons.py`. Recall cards: `python3 tools/import_recall.py` regenerates `questions/recall.md` from `../MLP_exam_pass/exams/RECALL.md` (stable IDs `R-<tag>-<sha1[:6]>`; never edit that file by hand).

## Study strategy
The exam rewards *producing* answers (derive, argue, write formulas, name methods), not recognising them. So work in this order:
**recall cards** (say the answer aloud first, then reveal and grade Again / Hard / Good) and **outline cards** (say the 2–4 grading points of a real exam part, then compare with the KEY list and its trap) are the only types in the app since 2026-12-28 (329 cards).
The 702 **MCQs** (term / calc / pic) predate the exam-style analysis: they stay in `questions/` and are validated, but not published. `PUBLISH_TYPES` in `build.py` controls this.
Stable IDs do not mean the bank only grows: a card can be retired at any time; just never reuse its ID for another question.
Cards use Leitner boxes: Again = back to box 0, Hard = stay in the box, Good = next box.
