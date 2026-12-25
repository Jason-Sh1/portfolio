---
name: Jason Shi portfolio
description: One ink on coloured paper; numbers drawn as things you can count.
colors:
  ink: "#17153b"
  paper: "#ffffff"
  gold: "#ffc533"
  sky: "#a9d5ff"
  pink: "#ffb3c7"
  mint: "#8adfb2"
  blue: "#0050b0"
  ink-dark: "#e9e7ff"
  paper-dark: "#131130"
  gold-dark: "#1f1b52"
  gold-ink-dark: "#e9e7ff"
  gold-mark-dark: "#ffcd4f"
  sky-dark: "#0d2a49"
  sky-ink-dark: "#b4dbff"
  pink-dark: "#431431"
  pink-ink-dark: "#ffc0d1"
  mint-dark: "#0b3a2c"
  mint-ink-dark: "#97e8bd"
typography:
  h-xl:
    fontFamily: "Jost Variable, Futura, Century Gothic, sans-serif"
    fontSize: "clamp(2.75rem, 1.4rem + 5.6vw, 6rem)"
    fontWeight: 560
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  h-l:
    fontFamily: "Jost Variable, Futura, Century Gothic, sans-serif"
    fontSize: "clamp(2.25rem, 1.5rem + 3vw, 4rem)"
    fontWeight: 560
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  h-m:
    fontFamily: "Jost Variable, Futura, Century Gothic, sans-serif"
    fontSize: "clamp(1.625rem, 1.35rem + 1.1vw, 2.25rem)"
    fontWeight: 560
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Jost Variable, Futura, Century Gothic, sans-serif"
    fontSize: "clamp(1.1875rem, 1.05rem + 0.55vw, 1.5rem)"
    lineHeight: 1.42
  body:
    fontFamily: "Jost Variable, Futura, Century Gothic, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.5
spacing:
  gutter: "clamp(1.25rem, 4.5vw, 4.5rem)"
  page: "84rem"
---

# Design

## The idea

"Jason Shi builds software, then counts what happens." The page does the same. A number that matters is drawn as that many things: 32,076 visits are dots, 446 formulas are cells, 30 people are people. Beside the numbers sit real screens of the running software. Isotype charts and one-ink printing are the ancestors.

## Rules

1. **One ink per ground.** A section sets a paper colour (`.gold`, `.sky`, `.pink`, `.mint`, `.blue`), and everything on it, text and figures alike, is drawn in that ground's `--fg`. No second accent, no gradients, no shadows, no grey text. Hierarchy comes from size and weight. One exception: on gold in dark mode the words are pale and the marks (`--mark`) are gold, so the hero chart stands out.
2. **Marks are exact.** The number of marks equals the number stated, and the text says what one mark is ("Each dot is 10 visits"). Solid means it is there or done; hollow means gone, not yet, or the thing compared against. If a number can't be drawn honestly, write it.
3. **Screens are real.** Only captures of the software running. The caption says when something is scripted or a sample. No device frames.
4. **Dark mode swaps ink and paper.** Paper goes dark and the ink takes the paper's hue. Blue stays the same in both, because it is the ground of the Chest Route map.
5. **Gold is the greeting and the goodbye.** It is only for the home hero and the footer. A project's `tone` must differ from the projects before and after it, because each page ends with a panel in the next project's colour.

## Type

Jost for everything: headings at 560, labels at 500, text at 400. Sentence case throughout. Sizes come from the classes in `global.css`; text never goes under 1rem except the header at 350px and narrower. Lines stay under about 40em. `dd` turns ligatures off, because Jost joins `--` into a dash.

## Layout

- `.wrap` holds content to 84rem with a fluid gutter. Coloured grounds and the Chest Route map run to the edge. The hero chart stays inside the margins, and it has to fit with its dates in a 1440 by 710 window.
- Everything is left-aligned to one margin, including the first mark of every figure (`Dots` trims its own side space).
- No cards. Sections are separated by ground colour or by space; ruled lines appear only between the rows of the smaller builds.
- Phone: one column, figures at full width, links at least 44px tall in the header.

## Components

| File | What it draws |
| --- | --- |
| `VisitsChart.astro` | The hero: 29 days, one dot per ten visits. `--c` dots per row and `--p` dot size change per breakpoint. From 1024px the last day is named beside its column |
| `Dots.astro` | `n` dots, cells or people, the first `on` of them solid |
| `SystemsFigure.astro` | One figure for each systems project, from its RESULTS.md |
| `Steps.astro` | "How it works": marks on a line, vertical on phones |
| `ThemeToggle.astro` | The only script on the site. The system theme is used until it is pressed |

## Motion

One moment: on load the days of the hero rise in order and the last one takes longest. Nothing else moves by itself, and reduced motion turns it off.

## Words

Plain and specific, first person where Jason did it. Section headings say something ("At Leidos, my app replaced a spreadsheet with 446 formulas"), or name the thing. No labels above headings. Facts and what must stay off the site: PRODUCT.md.
