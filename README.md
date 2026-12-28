# Restaurant list

A restaurant tracker that installs on a phone from the browser. Everything is in `app/`: one page, a small offline worker, and icons. There is no build step.

**This repository is public. Never commit real data or backup files.** The list lives only on the phone, in IndexedDB. Tests use made up places.

## Rules
1. One person edits. Places are ranked head to head, only within cafés, lunch spots or dinner places. There is no overall ranking.
2. A cuisine icon and a price show on every place. Go again is Yes, Maybe or No.
3. Somewhere new draws from To try. Somewhere we love draws only from places marked Yes.
4. Leave the embedded font and the icon sprite in `app/index.html` alone. Use no outside scripts or fonts.
5. Find it online uses OpenStreetMap's Nominatim under its [usage policy](https://operations.osmfoundation.org/policies/nominatim/): only on a tap, never while typing, at most one search a second, with credit shown. Set `lookup` to `false` in `app/config.json` to switch it off.
6. Keep the backup format readable by older and newer versions. A change must never lose saved data.

## Checks
| Step | Done by | When |
|---|---|---|
| 53 automated tests on 3 phone profiles | GitHub Actions, no model | Every change. Nothing is published if one fails |
| Run tests, sort out failures | `test-runner`, Haiku | After a change |
| Look at every screen, light and dark | `screen-checker`, Haiku | After a change to the look |
| Use the app and try to break it | `app-user`, Sonnet | Before showing a version |
| Confirm findings, fix, decide | Main model | Always |

`/check-app` runs all of it. By hand: `npm ci`, `npx playwright install`, `npm test`.

`node tests/real.js FILE` checks that a real backup restores exactly. Keep that file outside this folder.

Icons: Fluent Emoji Flat, (c) Microsoft Corporation, MIT License. Font: Gabarito, SIL Open Font License.
