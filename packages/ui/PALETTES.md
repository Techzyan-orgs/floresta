# Floresta palettes

Palettes use the **same semantic token names** (see `src/tokens.css`), so every component works in either one.
The palette is chosen with `data-palette` on `<html>` (or any wrapper):

| Palette | Used by | Selector |
|---|---|---|
| Forest (approved Floresta palette, DESIGN_SYSTEM.md §3) | The restaurant's colours; the default token set | default (`:root`, `.dark`) |

The guest house no longer uses a palette from this package. Its own palette and fonts
lives in `apps/web/src/styles/guest-house.css` and is documented in `apps/web/THEME.md`.

## WhatsApp channel colour (every palette)

The WhatsApp mark keeps its official green (`--whatsapp-mark` `#25D366`) as a decorative logo fill only.
Text and buttons use role tokens tuned for contrast:

| Token | Light | Dark | Contrast |
|---|---|---|---|
| whatsapp / on-whatsapp (button) | `#0F7A4A` / `#FFFFFF` | `#25D366` / `#0B1D14` | 5.4 / 8.8 |
| whatsapp-ink / whatsapp-soft | `#0B5C37` / `#E7F8EE` | `#7FE0A6` / `#10281B` | 7.3 / 9.8 |
| whatsapp-line (border) | `#1DA851` | `#25D366` | decorative |
