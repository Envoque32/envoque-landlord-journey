# Ènvoque Landlord Handbook: the journey

A full-width scrolling microsite of the Ènvoque Landlord Handbook, in the style of the Brand Guide journey (envoque32.github.io/envoque-brochures/journey/). Hero colour is Property Management Ivy Green.

**Status: Stage A of D (intro, Welcome, Fees).** Built one chapter at a time, each verified before the next.

## Source and corrections
Copy follows the printed handbook. Typos are corrected, "Loan Market" reads "our Wealth Partners", and em and en dashes become full stops, commas or colons. Every change is logged in `corrections.md` (kept outside the public repo until approved).

## Rules carried from the Brand Guide journey
- Never put overflow on `html` (it breaks position:sticky). Clip locally.
- Reveal state class is `.is-in`, never a layout class.
- Nothing under 11px, no black text. White or light tints only.
- Dark surfaces are measured so white copy clears 4.5:1.

## Local preview
`python3 -m http.server 8791` here, then open http://localhost:8791/
