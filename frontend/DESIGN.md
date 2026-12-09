# TripOn design: "Departures"

## Brief
TripOn turns a city, two dates and a budget into a day-by-day plan, shows it on a map, and sells tickets to events at that destination. Audience: Indian travellers planning short trips, and the event organisers who sell to them. The site's job: get someone from "where to?" to a printed plan in one screen, then into a booking.

## Concepts considered
| # | Territory | Idea | Anchor | Orig | Fit | Feasible | Portable (lower is better) |
|---|---|---|---|---|---|---|---|
| 1 | Place/culture + formal system | **Departures**: the app is a railway timetable. Days are stops, places are stations, events are platform notices. | The product's output is literally an ordered list of stops per day | 4 | 5 | 5 | 2 |
| 2 | Material | Boarding pass: everything is a ticket with stubs and barcodes | Bookings are tickets | 3 | 3 | 5 | 4 |
| 3 | Metaphor | Field notebook with hand-drawn routes | Travel journals | 2 | 3 | 3 | 4 (and drifts into cream-serif editorial) |

Picked 1: it is the only one where the AI output itself (an ordered list of stops) becomes the visual system.

## Concept card
```
Idea:        Your trip, printed like a departure board.
Metaphor:    Indian Railways station signage and the split-flap timetable.
Signature:   The hero split-flap board flips, letter by letter, to the city you type.
             While idle it cycles through destinations. While Gemini works it reads PLANNING.
Emotion:     The small thrill of a platform board changing to your train.
Motion verb: Flip like a split-flap. Text rolls up and is replaced, never fades.
Screenshot:  Black board, yellow letters mid-flip, a paper ticket form beside it.
```

## System
**Palette**
| Role | Hex |
|---|---|
| ground (page) | `#F2F0EA` |
| paper (tickets, inputs) | `#FBFAF6` |
| ink | `#111214` |
| muted | `#5F5E59` |
| line | `#D8D5CB` |
| board (curtain, dark sections) | `#0E0F12` |
| signal (accent, flap letters, focus) | `#FFC72C` |
| stop (errors, sold out) | `#C8241F` |
| go (confirmed, paid) | `#1E7A46` |

Yellow is used like station signage: one plate per screen, never as a wash.

**Type**
- Display: Big Shoulders Display 800/900 (Google). Condensed signage, uppercase only for board text and page titles. Tracking -0.01em at large sizes.
- Text: IBM Plex Sans 400/500/600. Body 16 to 18 px, leading 1.5.
- Data: IBM Plex Mono 400/500 for codes, dates, prices, seat counts and labels that carry real data (tabular figures).

**Grid**: 12 columns, 24 px gutter, 1360 px max, 20 px side margin on phones. Section rhythm alternates dark board bands and light timetable sheets.

**Shape**: 2 px corners on everything (enamel sign plates). Ticket elements get punched notches on the perforation line. No drop shadows; depth comes from ink rules and the dark board.

**Motion**: one ease, `cubic-bezier(.65,0,.35,1)` (CSS) and `power3.inOut` (GSAP). Buttons and nav links flip: the label rolls up and an identical one rolls in from below. Rows in timetables slide a yellow plate in from the left on hover. Board letters flip on GSAP's ticker. Reduced motion: board shows the final word instantly, no idle cycling, hovers become instant swaps.

**Idle state**: only the hero board moves at rest (cycles destinations every ~3.5 s, paused off screen). Inner pages are still at rest by decision: they are working screens, and their hovers carry the life.

## Composition
```
HOME
[nav: TRIPON ............ Trips  Events  Bookings   name  Log out]   (on board)
[ DEPARTURES · date · platform ]                [ ticket form       ]
[ J A I P U R _ _ _  (split-flap)         ]     [ To  / dates / ₹   ]
[ h1: Type a city. Get the whole trip, day by day. ] [ Print my plan ]
-------------------------------------------------------------------- (sheet)
[ Your trips (timetable rows: No. | Destination | Days | Dates | → ) ]
-------------------------------------------------------------------- (board band)
[ On now (ticket stubs, 2 columns offset)                           ]
[ footer: giant TRIPON wordmark, mono links                         ]

ITINERARY
[ h1 city, mono meta ]
[ sticky map (6) ] [ route line: DAY 01 ● stops ... DAY 02 ● ... (6) ]
[ events at this destination: ticket stubs ]

LISTS (trips, events, bookings, organiser events)
[ page title + count plate ] [ search + segmented filter ]
[ timetable table or ticket grid ]
```

## Genericness check
- A generic model would keep a full-bleed video hero with a glass card. Replaced by the board, which only TripOn could own.
- A generic model would use three stat cards with coloured left borders. Replaced by one mono "board strip" of figures.
- A generic model would use teal and purple gradients. Replaced by signage yellow on ink, with no gradients at all.
