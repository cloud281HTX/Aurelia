# Everyday UI — 16 everyday components with micro-interactions

Sixteen everyday interface components on one light grey board: a music player, tabs, a photo upload, a ride rating, a chat, a share sheet with invite, an OTP code, a guest stepper, a date range calendar, notifications, toggles, a gallery like, a price range with a histogram, story avatars, a password strength field and a checkout. The camera glides from card to card while a cursor uses each one: the dates are picked, the code is typed, the stars fill, the price handles slide and the order is paid. Everything plays on one 26 second loop. People are initials and the pictures are drawn.

## Run

```
npm install
npm run dev      # open the printed local address
npm run build    # production build in dist/
```

## How it works

A self-playing 26-second loop built from HTML and SVG. `render(t)` sets every card and the camera from the time `t`: the board is one 1440 × 1080 stage, the camera is a transform on it, and each card's interaction is a block in `render(t)`. `?rec` stops the clock and `window.__render(t)` draws second `t`, the same `t` always giving the same frame.

## Make it yours

`IMG` maps the pictures in `public/assets/` (initials avatars and drawn artwork); each card is a `card(id, column, y, height, html)` call; the camera stops are the `CAM` list. `?t=12.5` shows a still frame.

## Screens

The 1440 × 1080 stage is scaled to fit the window and centred.

## Files

- `index.html`: the page.
- `src/main.js`: icons, the cards, the camera and the timeline.
- `src/style.css`: board, cards and fonts.
- `public/assets/`: the fonts, their licence and the pictures.
