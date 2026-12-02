# StudyFlow design system

StudyFlow is drawn as an exam paper that has been sat and marked. Tokens live in `src/tokens.css`; nothing past that file names a colour or a font.

## Colour says who wrote it

| Ink | Tokens | Used for |
| --- | --- | --- |
| Printed, mint | `paper`, `field`, `rule`, `line` | Surfaces, ruled margins, labels, controls at rest. Mint is the drop-out ink of optical answer sheets. |
| Written, blue biro | `biro` | What the student picks or types, the current selection, the primary action. |
| Marked, red and green | `wrong`, `right` | Marks and feedback. Always with a tick, a cross or a number. |
| Source, highlighter | `highlight` | Only words quoted from an uploaded slide, and the last five minutes of an exam clock. |

`hall` (near-black green) belongs to exams: exam mode, exam days, the mock exam band.

## Type

- Atkinson Hyperlegible Next for the product. It separates 0/O and 1/l/I, which matters in calculations.
- STIX Two Text for anything printed on a paper: question stems, working, numbers in the left margin.
- Fixed app scale 13, 14, 16, 19, 23, 28, 36px. Fluid sizes on the landing page only. Weights 400 and 600.
- Sentence case. No tracked labels, no eyebrows.

## Layout

- The sheet (`.sheet`) is the one question container: number in the left margin, marks in the right margin, both ruled. Practice, exam, results and landing share it.
- Course pages carry the same ruled left margin.
- Top bar, because course codes are the navigation. Container 1360px. Spacing 2, 4, 8, 12, 16, 24, 40, 64, 96, 144.
- Radii: 4 control, 6 container, 2 for slides and covers (they are pages), full for answer bubbles only.
- One shadow, on the landing sheet.

## States

- Loading: skeletons in the shape of questions; progress with the step named on uploads.
- Empty: says what belongs there and offers one action.
- Errors: what happened and what to do, in the row it happened in.
- Hover is one colour step, press is 1px, focus is an instant 2px ring. Reduced motion collapses everything.

## Where things come from

- Astryx: Button, Dialog, AlertDialog, SegmentedControl, ProgressBar, Skeleton, EmptyState, themed in `src/theme.js`. Its styles sit in cascade layers, so element resets here go in `@layer reset` or they would override it.
- 21st.dev: option keys follow Questionnaire (chatcn); upload queue states follow Upload Queue. Rebuilt on native inputs and these tokens.
- Lucide for icons.
