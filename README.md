# Jenson's Jam

2-on-2 arcade basketball for three boys, played on iPads with no internet needed.

Eight invented teams in The Jam Circuit, full-court side-on play, hold-and-release
shooting, dunks that shatter the backboard, and a secret team unlocked by winning
the tournament.

## Playing it

Open the GitHub Pages address in **Safari** on the iPad, then Share → **Add to Home Screen**.
Open it once from the home screen while online; after that it works with the wifi off.
It plays in landscape.

## Controls

| control | on offense | on defense |
|---|---|---|
| left thumb (drag anywhere on the left) | run | run |
| SHOOT | hold to aim, release to shoot; near the rim it dunks | steal, or block a shot in the air |
| PASS | pass to your teammate | switch which player you control |
| TURBO | speed burst, meter refills when released | same |

Keyboard (for testing on a laptop): arrows move, **J** shoot, **K** pass, **L** turbo.

## What is here

| file | what it does |
|---|---|
| `index.html` | the whole game — court, players, AI, sound, menus, tournament |
| `sw.js` | keeps a copy on the iPad so it runs offline |
| `manifest.webmanifest` | makes it open full screen, in landscape, like an app |
| `icon-*.png` | the home screen icon |

## Saved progress

Each iPad keeps its own records and its own unlock of the secret team, saved on the
iPad itself, not here. Nothing is uploaded. Progress is tied to the web address, so
once the boys have played, do not move the game to a different address.

## Updating the game

Replace `index.html`, then bump the version in `sw.js`:

```js
var CACHE = "jensonsjam-v3";   // was v2
```

Without that bump the iPads keep playing the copy they already have.
