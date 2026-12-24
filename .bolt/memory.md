# Project memory

## Product intent & audience

- Arabic economic calendar app (RTL, mobile-first) branded as trading platform "TradeVision".
- Core features: interactive dotted world map filtering by region (Americas, Europe, Japan), daily event list with impact badges, bottom navigation (الرئيسية، التقويم، التنبيهات، المزيد).
- Audience: Arabic-speaking retail traders following global economic events.

## Brand personality & voice

- Professional financial-platform feel; Arabic UI copy throughout.
- Event names in Arabic; countries shown with real flags from flagcdn.com.

## Visual design & UX direction

- Light mode: very light gray page background, white rounded cards with soft shadows, green primary color.
- Impact badges: high = light red, medium = light orange, low = light green; time shown under badge.
- Dotted world map built in pure CSS with circular flags + region name + green event-count badge + location pin per region.
- Page flow: header (logo + back arrow) → map card ("الأحداث حول العالم" + "عرض الكل" on the left) → filter buttons (الكل، أمريكا، أوروبا، اليابان، تصفية) → "أحداث اليوم" with event count → event list → bottom nav.
- Theme via CSS variables: `--page`, `--surface`, `--ink`, `--ink-soft`, `--line`; toggle button visible on all screen sizes (fixed after being hidden on mobile).
- Plain CSS only; no external design/icon libraries beyond lucide-react.
- Interactions: tapping a region filters the event list; tapping again or "عرض الكل" clears filter. Empty states and subtle transitions included.

## Decisions, constraints & rationale

- Stack: React + Vite + TypeScript; modules imported via `@/` alias (per `.bolt/prompt` global instructions).
- Demo event data is realistic Arabic-named economic events; real flag images via flagcdn.com.
- No component/UI libraries — custom CSS chosen to keep bundle lean and design fully controlled.
- Build and type checks pass; unused preset styling remnants removed to keep pure-CSS approach.

## Open questions & assumptions

- Assumed static demo data; backend/data source for live economic events not yet defined.
- "تصفية" filter button behavior beyond region filtering not yet specified (possibly impact filtering).
- Other bottom-nav screens (الرئيسية، التنبيهات، المزيد) not yet built.