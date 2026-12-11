# ess-project

A single-screen web experience meant to be reached by scanning a QR code.
A warm, animated message fades in word by word, and every tap plays a different
particle effect. Dark theme by default, with a light theme toggle.

> No such thing as a life that's better than yours.

Plain HTML, CSS and ES modules. There is no build step and no dependencies.

## Run locally

ES modules do not load from `file://`, so serve the folder over HTTP:

```bash
python3 -m http.server 8000   # or: npx serve
```

Open <http://localhost:8000>. To test on your phone, join the same Wi-Fi and open
`http://<your-computer-ip>:8000`. Refresh after each edit.

## Project structure

```
ess-project/
├── index.html                 Markup and asset order
├── css/
│   ├── tokens.css             Colours, spacing, type, motion timeline, themes
│   ├── base.css               Reset, page shell, stage layout, shared keyframes
│   └── components/            One file per component
│       ├── backdrop.css      Halo, film grain, canvas layer
│       ├── message.css       Headline and word reveal
│       ├── heart.css         Heart and heartbeat
│       ├── hint.css          Tap hint (informational note)
│       └── theme-toggle.css  Theme button
└── js/
    ├── main.js                Entry point, wires everything together
    ├── config.js              Message text, palettes, engine tuning, intro show
    ├── theme-init.js          Pre-paint theme (classic script, avoids flash)
    ├── theme.js               Get, set, toggle, persist the theme
    ├── components/            DOM behaviour, one file per UI piece
    │   ├── message.js
    │   ├── themeToggle.js
    │   └── hint.js
    ├── fx/                    Canvas particle system
    │   ├── particleEngine.js  Canvas, loop, particle and ring state
    │   ├── draw.js            Drawing code per particle kind
    │   ├── effects.js         The seven tap effects
    │   └── effectDeck.js      Shuffled order, no repeats until all have played
    └── utils/random.js        Random helpers
```

## Common changes

| I want to... | Edit |
| --- | --- |
| Change the message or emphasised words | `js/config.js` → `MESSAGE` |
| Change particle colours | `js/config.js` → `PALETTES` |
| Change colours, spacing, reveal speed | `css/tokens.css` |
| Add a tap effect | Add a function to `EFFECTS` in `js/fx/effects.js` |
| Add a new particle shape | Add a drawer to `DRAWERS` in `js/fx/draw.js` |
| Change the opening show | `js/config.js` → `INTRO` |

The heart and hint appear automatically after the last word, whatever the message length.

## Deploy

Any static host works. For GitHub Pages: push the folder to a repo, then
Settings → Pages → deploy from the main branch. For the final version use a custom
domain you own, so the address never depends on a repo name.

## Before making the QR tattoo

- Generate the code from the final, permanent URL, and use the highest error correction (H).
- Print it at the real size and scan it in dim light, at an angle, and on a curved surface.
- Keep solid black, a clear blank border, and a short URL (fewer, larger squares).
- Prepay the domain for several years and turn on auto-renew.

## Accessibility

The message is exposed to screen readers as one sentence, the theme button has a
visible keyboard focus ring, and `prefers-reduced-motion` turns off the ambient
embers, the opening show, and shortens CSS animations.
