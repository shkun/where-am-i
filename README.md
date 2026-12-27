# where-am-i
Location guessing game based on an AI generated video with landmarks

**Play:** https://shkun.github.io/where-am-i/

A two-player game for a TV browser. Players take turns watching a cartoon clip of a famous place and picking where it is. There are 50 questions in five levels that get harder, and four ways to travel: walking, biking, drone and train, plus a surprise mix.

## Controls
Arrows move, OK/Enter picks, Back opens the menu, and 1 to 4 pick an answer. A mouse or touch works too. The game is saved in the browser after every question.

## Scoring
| Level | First try | Second try |
|---|---|---|
| 1 Sightseer | 10 | 5 |
| 2 Traveller | 20 | 10 |
| 3 Explorer | 30 | 15 |
| 4 Adventurer | 40 | 20 |
| 5 Globe master | 50 | 25 |

Each player answers 25 questions, five per level. A bar under the picture shows the time left: 30 seconds for the first try and 15 for the second. A wrong first try, or running out of time, gives a clue. The bar waits while the menu is open. To change the times, edit `SECONDS` in `rules.js`.

## Files
Plain HTML, CSS and JavaScript in `site/`, with no build step.
- `places.js`: the 50 places, with clues, facts and surroundings
- `landmarks.js`: one drawing per place
- `art.js`: animals, trees, boats and drawing helpers
- `travel.js`: the four ways to travel
- `rules.js`: turns, points and answer choices
- `game.js`: screens, remote control, saving and sound

To change a place, edit its line in `places.js`, and its drawing in `landmarks.js` if needed. Keep ten places per level.
The code avoids newer JavaScript on purpose, because TV browsers are often several years old. It has been played in browser engines from 2018 (Chrome 66) and 2019 (Chrome 76) as well as a current one. The font is bundled, so nothing loads from another site.

## Tests and publishing
Run `node --test tests/game.test.js` (Node 22). Every push to `main` runs the tests, then publishes `site/` to GitHub Pages.
First time only: in the repository, open Settings > Pages and set Source to **GitHub Actions**.
