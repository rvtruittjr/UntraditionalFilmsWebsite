# Untraditional Films — identity

**The sigil.** Two letters cut to the same weight as the serif that sits beside
them, with the F's crossbar running long — 32 units, well past the stem, out
toward the name. The letterform doesn't close on itself; it keeps going. That is
the whole argument of the company, made once, at any size.

## Files

| File | Use |
| --- | --- |
| `uf-mark-{ink,paper,safelight}.svg` | The mark. Single colour, 56 × 20. |
| `uf-mark-small-{ink,paper,safelight}.svg` | Heavier cut (6-unit stroke) for 24px and below. |
| `uf-lockup-horizontal-{ink,paper}.svg` | Mark left, wordmark right. Primary lockup. |
| `uf-lockup-stacked-{ink,paper}.svg` | Mark centred above the wordmark. Posters, covers. |
| `uf-icon.svg` | 512 square, ink ground, safelight mark. Avatars, app icons. |
| `uf-favicon.svg` | 32 square: ink ground, heavy cut, safelight. |
| `options/` | The four directions considered, kept for reference. `opt-sigil-*` is this one. |

The wordmark is outlined (Instrument Serif for `UNTRADITIONAL`, IBM Plex Mono
Medium for `FILMS`), so no file depends on a font being installed. Never re-set
the name from live type with different tracking; use the lockups.

## Mark construction

- Grid: 72 × 72. Cap height 20 (y 24–44), letter stroke 3 — the same weight as
  the serif's stems at display size.
- `U` spans x 10–28. `F` stem at x 34–37; crossbar runs x 34–66, middle arm to
  x 52. Nothing is centred on the letters; the crossbar sets the width.
- Clearspace: one cap height (20 units) on all four sides, measured from the
  bounding box — the crossbar's end counts as the edge.
- Minimum sizes: 24px for the mark, 14px for the small cut. Below 14px use
  `uf-favicon.svg` as-is; do not redraw it smaller.
- The mark is one colour. It is never outlined, never given a box, never set
  inside a shape, and never combined with the wordmark into a new arrangement.

## Colour

| Token | Hex | Role |
| --- | --- | --- |
| Ink | `#151514` | Primary ground and type |
| Gate | `#0D0D0C` | Film black — inside frames, hero wells |
| Paper | `#EFEEE8` | Primary light ground |
| Emulsion | `#E6E4DC` | Second light surface |
| Safelight | `#F0522D` | Accent: the darkroom lamp. ≤ 5% of any layout |

Ink and paper carry the work. Safelight marks selection, links, the mark itself
on dark, and the one thing on a page that should be looked at first. Never set
body copy in safelight — on paper it is only 3:1.

## Type

- **Instrument Serif** — the voice. Headlines, quotes, titles. Roman for
  statements, italic for emphasis, never decoration.
- **IBM Plex Mono** — the production. Labels, credits, specs, timecode.
  Uppercase, 0.18em tracking, 0.55–0.65rem on screen.

Three sizes per view, no more. Mono caps label everything; the serif says it.

## Voice

First person plural. Short declaratives. Concrete nouns from the work — county,
tape machine, 16mm — over adjectives. No "content", no "solutions", no
exclamation marks. A quote from the film beats a description of it.
