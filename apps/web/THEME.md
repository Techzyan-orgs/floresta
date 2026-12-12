# Guest house theme

The guest house uses the same layout and components as the restaurant (Floresta's design system in `packages/ui`)
and changes the tokens, so it reads as a complement rather than a copy:

- **Palette:** night indigo, brass and warm linen. No green except WhatsApp. Light mode is linen by day, dark mode a lamp-lit room.
- **Fonts:** Cormorant Garamond (headings) and Jost (body). The restaurant uses Fraunces and Inter.
- **Marks:** no forest props. The guest house passes its own small marks to the shared components:
  a crescent moon in the wordmark (`Wordmark icon`), a star before section overlines (`SectionHeader mark`),
  a star scatter and crescent in the footer (`Footer background`), sections without the leafy edge (`Section edge={false}`)
  and a hairline between them. The hero adds a small crescent, a faint star scatter in dark mode, and a softly arched photo top.
- **Where:** `src/styles/guest-house.css` (tokens and fonts, selected by `data-palette="guest-house"` on `<html>`),
  `src/components/ornaments/Ornaments.tsx` (Crescent, Star4, StarField).

## Palette

| Token | Light (linen by day) | Dark (lamp-lit room) |
|---|---|---|
| canvas / surface / surface-2 | `#F6F1E7` / `#FFFDF8` / `#EDE5D6` | `#15131B` / `#1D1A24` / `#25212D` |
| ink / ink-muted / ink-subtle | `#1D1F33` / `#4A4A5A` / `#5E5D69` | `#F2EBE0` / `#BFB5A8` / `#9A9187` |
| line / line-strong | `#DDD3C1` / `#8A8170` | `#332E3B` / `#736B78` |
| brand (night indigo) / on-brand | `#263063` / `#FFFFFF` | `#B9BFEE` / `#151629` |
| brand-text | `#263063` | `#C3C8F1` |
| accent (brass) / on-accent | `#7F5A14` / `#FFFFFF` | `#DEB26A` / `#1B1408` |
| accent-text | `#7F5A14` | `#E6C387` |
| deep / on-deep / on-deep-accent | `#1B1D38` / `#F4EEE3` / `#E2BD78` | `#0D0C13` / `#F2EBE0` / `#E2BD78` |

WhatsApp keeps its own green role tokens from `@floresta/ui` (see `packages/ui/PALETTES.md`).

### Verified contrast (WCAG 2.2: ≥ 4.5 text, ≥ 3 UI)

| Pair | Light | Dark |
|---|---|---|
| ink / canvas | 14.4 | 15.5 |
| ink-muted / canvas | 7.7 | 9.1 |
| ink-subtle / canvas | 5.7 | 5.9 |
| ink-subtle / surface-2 | 5.2 | 5.1 |
| on-brand / brand | 12.5 | 10.0 |
| brand-text / canvas | 11.1 | 11.3 |
| on-accent / accent | 6.2 | 9.3 |
| accent-text / canvas | 5.5 | 11.0 |
| accent-soft-ink / accent-soft | 7.5 | 9.1 |
| on-deep / deep | 14.2 | 16.4 |
| on-deep-accent / deep | 9.2 | 10.9 |
| line-strong / surface (UI) | 3.8 | 3.3 |
| line-strong / canvas (UI) | 3.4 | 3.6 |

Re-run these checks whenever a value changes.
