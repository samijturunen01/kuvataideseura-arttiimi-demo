# Conversion measurement – Kuvataideseura Arttiimi ry

No analytics, pixels or cookies are active in the demo. Prepared for consent-based analytics later (starter `track()` calls are no-ops until production + consent).

## Primary metric
Membership applications: `form_submit_success` (form `contact`) sent from /jasenyys. The starter event carries only the form id; adding the chosen topic (`aihe`, never personal data) as an event parameter is a small production task. Real outcome = applications accepted by the board (counted by the secretary, not by analytics).

## Secondary metrics
| Event | Where | Meaning |
|---|---|---|
| `cta_click` (`liity_jaseneksi`, location header/hero/closing/…) | all pages | interest in joining |
| `form_start`, `form_validation_error` | forms | friction |
| `form_submit_success` (per page; per topic once the parameter is added) | forms | qualified inquiries |
| `email_click`, `phone_click` (location) | contact points | direct contact |
| `map_load`, `directions_click` | map card | visits to the premises |
| `page_view` /nayttelyt | exhibitions | audience interest |

Micro-conversions (clicks, form starts) are not memberships. Paid membership fees are the business result and stay in the association's own records.

## Implementation requirements
Production mode, `integrations.analytics.selected`, `ANALYTICS_ID`, a consent banner designed in the site style, privacy notice update. No personal data in events (the starter sanitises parameters).

## Baseline
No baseline exists: the old blog has no analytics we can see, and **no lab speed baseline was measured for the demo** (speed follows the starter's built-in rules). Suggested baseline after launch: 3 months of applications per month (from the secretary) before comparing.

## Optimisation ideas after launch
Hero headline variants; CTA wording ("Liity jäseneksi" vs "Tule mukaan"); membership form completion rate; share of mobile contacts; "Nyt esillä" click-through.
