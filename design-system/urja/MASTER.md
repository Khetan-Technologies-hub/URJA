# URJA 2027 web design direction

## Product story

The interface guides visitors through four ordered chapters in India's sporting
journey. The visual treatment evolves with the narrative: AADI is earthy and
rooted, VIRASAT is crafted and heritage-led, UDAAN is bright and kinetic, and
VIJAY is modern and futuristic. Navigation and interaction patterns stay
consistent as the visual language changes.

## Era palettes

| Era | Background | Surface | Text | Accent | Direction |
|---|---|---|---|---|---|
| AADI | `#e8dcc5` | `#fffaf0` | `#33281e` | `#984426` | Parchment, clay, warm light |
| VIRASAT | `#e4d1ad` | `#f4e8d1` | `#342819` | `#8d592b` | Earth, wood, archival gold |
| UDAAN | `#e6f4f6` | `#f4fbfc` | `#132d35` | `#087c91` | Clear sky, arena energy |
| VIJAY | `#0e0d18` | `#171525` | `#f5f2ff` | `#7657d6` | Night arena, electric violet |

Use the corresponding `--era-*` custom properties declared on each experience
container. Shared layout tokens define spacing, focus, type sizing, and
interaction behavior.

## Typography and layout

- Use expressive system serif headlines with a clean system sans-serif for
  navigation, captions, and body copy.
- Keep body copy comfortable to read and paragraphs near 65 characters wide.
- Use a mobile-first layout with responsive breakpoints at 640px and 900px.
- Use an editorial hero, four-chapter journey cards, and focused feature panels.
- Use restrained transitions; preserve visible focus and honor reduced-motion
  preferences.

## Interaction and accessibility

- Keep all routes navigable by keyboard, with a skip link and visible focus.
- Use semantic headings, landmarks, and descriptive link names.
- Keep navigation and important touch targets at least 44px tall.
- Ensure text/background contrast remains legible in each era palette.
- Avoid communicating live scores or user points as real data before a backend
  contract exists. Label sample match and feature content as previews.
- Do not use emoji for interface icons.
