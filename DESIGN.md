---
version: alpha
name: NKSkills
colors:
  primary: "#0A0A0A"
  secondary: "#535353"
  tertiary: "#0A0A0A"
  neutral: "#FFFFFF"
  surface: "#FFFFFF"
  surface-muted: "#F5F5F5"
  text: "#0A0A0A"
  text-muted: "#535353"
  border: "#EDEDED"
  on-tertiary: "#FFFFFF"
  action-hover: "#252525"
  blush-field: "#F5F5F5"
  sky-field: "#F3F3F3"
  apricot-field: "#F7F7F7"
  candidate-ink: "#505050"
  accent-soft: "#F5F5F5"
  accent-line: "#EDEDED"
  code-surface: "#F4F4F4"
  code-ink: "#202020"
typography:
  headline-lg:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: 2.8rem
    fontWeight: 610
    lineHeight: 1.07
  body-md:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.65
  code-sm:
    fontFamily: "ui-monospace, monospace"
    fontSize: 0.83rem
    fontWeight: 400
    lineHeight: 1.65
rounded:
  sm: 5px
  md: 8px
---

# NKSkills design system

One shared visual system covers the Vietnamese and English homepages, catalog,
solutions, setup guides and error page. The Studio preview exercises the same
layout and components with preview indexing rules. This system applies to
NKSkills-owned pages and assets. Customer deliverables follow their own brand.

## Foundations

[Shared site tokens](site/src/styles/tokens.css) set the colors, font families,
radii and content width. Inter is self-hosted with English and Vietnamese
subsets. The base layout supplies the header, footer, skip link, location-aware
navigation and metadata. Use the shared button and focus styles for actions.

| Role             | Token                                | Use                                            |
| ---------------- | ------------------------------------ | ---------------------------------------------- |
| Page             | `--canvas`                           | White background                               |
| Reading surface  | `--paper`                            | Lists, evidence and review panels              |
| Selected surface | `--blush`                            | Active rows, operational notes and setup bands |
| Borders          | `--line`                             | Row divisions and containment                  |
| Action           | `--action`                           | Primary buttons, key links and 3D accent       |
| Accent surface   | `--accent-soft`, `--accent-line`     | Hero field, pills and selected 3D backdrops    |
| Code             | `--code-surface`, `--code-ink`       | Prompts and installation blocks                |
| Evaluation       | `--apricot-field`, `--candidate-ink` | Candidate metadata                             |

## Page patterns

- Home uses a wider desktop grid and a 16px mobile gutter. The opening pairs the offer with an
  interactive audit prompt and setup links for Codex and Claude Code. On
  narrow screens the prompt follows the headline and actions, then the 3D
  artwork. Release metadata sits inline in each skill row, which opens output
  samples and setup links.
- Catalog uses a consistent row rhythm for solution and source records.
  Release status, immutable source revisions and licenses are visible.
- Solution pages pair a description and installation links with an artwork
  and release summary, followed by evidence and outputs.
- Guides use anchor navigation and scrollable command blocks. Keep a reader
  on the selected host and locale when changing sections.
- Brand illustrations use a common light background, monochrome materials and
  product silhouettes. Illustrations identify a skill. Output screenshots
  retain their source labels and appear next to the relevant explanation.

Preview routes, metadata and installed assets can be checked with the site
design contract and browser tests. See the [site design record](site/DESIGN.md)
for reference and asset provenance.
