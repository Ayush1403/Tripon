# TripOn design: "Field trip"

## Brief
TripOn turns a city, two dates and a budget into a day-by-day plan, shows it on a map, and sells tickets to events at that destination. Audience: Indian travellers planning short trips, and the event organisers who sell to them.

## Direction
A playful outdoor-adventure look, inspired by theme-park and nature-park sites (colour, type and shape only; no logos or images taken from them). Big outdoor photos, chunky condensed headlines with one highlighted phrase, rounded cards, pill buttons, and stacked colour blocks with a contour-line texture.

## Palette (tokens in `src/index.css`)
| Token | Hex | Role |
|---|---|---|
| ground | #F5F5EF | cream page |
| paper | #FFFFFF | cards, tickets |
| ink / board | #223C36 | forest green text and dark sections |
| board-2 | #2F4D46 | raised dark surfaces |
| signal | #C9DD44 | lime: highlights on dark, primary buttons, active nav |
| leaf | #71A34F | highlighted words on light, "how it works" block |
| mustard | #F3B33D | events block |
| orange | #EB6D45 | footer stripe, link hover |
| stop / go | #C0451F / #3F7A2C | sold out, errors / confirmed (AA with white) |

## Type
- Display: **Anton**, uppercase, line-height 0.95. One phrase per headline gets `.hl` (leaf on light, lime on dark).
- Labels and figures: **Antonio** 600, uppercase (`.label`, `.mono`).
- Body: **DM Sans** 400–700.

## Shape and motion
- Cards 24px radius, colour blocks 32–44px, buttons and tags fully round.
- Buttons lift 2px and flood to lime on hover, with a small bounce (`--ease-flip`); nav and button labels roll up (`.flip`).
- List rows get a rounded lime band on hover; photos zoom 5% slowly.
- `.topo` overlays `/images/topo.svg` contour lines on colour blocks.
- Reduced motion turns all transitions off.

## Photos
Pexels (free licence), in `public/images/stock/`: tea-hill aerial (home hero), Munnar valley (auth), auto rickshaw, train window, hiker, Holi crowds, summit cheer, foggy path (404). Credited in the footer.
