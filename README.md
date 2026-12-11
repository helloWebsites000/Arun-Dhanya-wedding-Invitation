# Wedding Invitation Website

A responsive, accessible wedding invitation website crafted in deep bottle green (`#1B3B2B`), warm ivory, greenish-white, and restrained champagne gold—featuring an interactive wax-seal envelope reveal, signature stationery hero with tap-to-reveal date veil, personalized `?to=GuestName` greeting, couple portrait showcase, celebration cards, 6-photo memories gallery with lightbox, live countdown with `.ics` calendar export, RSVP & blessings keepsake form, and direct WhatsApp sharing.

## Project Structure

All files live directly inside the root folder:

- `index.html` — Semantic HTML5 invitation page with interactive wax-seal envelope intro, stationery hero card, sections, botanical SVG accents, SEO/Open Graph tags, and lightbox modal.
- `styles.css` — Mobile-first responsive styles, alternating goldish-white & greenish-white section backgrounds, 3D envelope & seal animations, stationery framing, scroll reveals, and `prefers-reduced-motion` support.
- `wedding-config.js` — Centralized configuration for couple & parents' names, wedding date, venues, celebration cards, gallery photos, RSVP backend endpoint, and audio track.
- `main.js` — Config hydration, audio controller, envelope intro & replay, interactive date veil, `?to=Name` personalization, scroll animations, live countdown, `.ics` calendar export, lightbox, and RSVP/blessings handling.
- Root media files (`*.jpg`, `*.png`, `*.avif`, `favicon.svg`, `wedding-song.mp3`) — Envelope layers, portraits, gallery memories, favicon, and background song.

## Customizing Wedding Details

Open `wedding-config.js` and edit `window.WEDDING_CONFIG`:
- **Couple & Parents**: Update `couple.partnerOne`, `couple.partnerTwo`, `couple.partnerOneFullName`, `couple.partnerTwoFullName`, `couple.partnerOneParents`, `couple.partnerTwoParents`, `couple.partnerOneImage`, `couple.partnerTwoImage`, and `couple.heroImage`.
- **Personalized Guest Links**: Share links like `index.html?to=Guest` to customize the greeting on the stationery card and pre-fill the RSVP name field.
- **Date & Countdown**: Update `wedding.dateISO`, `wedding.displayDate`, `wedding.shortDate`, `wedding.displayTime`, `wedding.city`, and `wedding.locationSummary`.
- **Celebrations & Gallery**: Edit the `events` array and swap the `memory-1.jpg`–`memory-6.jpg` paths/positions in the `gallery` array.

## Connecting RSVP Submissions

By default (`rsvp.endpoint: ""` in `wedding-config.js`), the RSVP & Blessings form runs in front-end preview mode and saves test submissions in `localStorage`.

To collect real guest RSVPs without writing a custom server:
1. Create a form on **Formspree** (`https://formspree.io/f/YOUR_FORM_ID`) or **Web3Forms** (`https://api.web3forms.com/submit`).
2. Set `rsvp.endpoint` in `wedding-config.js` to that URL (and add `{ access_key: "YOUR_KEY" }` to `rsvp.extraFields` if using Web3Forms).
3. If hosting on **Netlify**, you can also add `data-netlify="true"` to `<form id="rsvp-form">` in `index.html`.
