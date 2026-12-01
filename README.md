# Lawwen · لوّن — AR coloring MVP

A web app that runs in the phone's browser, with nothing to install and no ARCore needed. The kid prints a page, colors it, and points the camera at it. A 3D character then comes out of the page wearing the kid's own colors.

## What's here
- `index.html`: the whole app in one file (three.js r150 and js-aruco are inlined, and so is the Arabic/Latin font). It works offline once it has loaded.
- `pages/lawwen-camel.pdf|png`: the "Camel of Douz" page (جمل دوز), A4, 300 dpi.
- `pages/lawwen-turtle.pdf|png`: the "Kuriat sea turtle" page (سلحفاة قوريا), A4, 300 dpi.
- 8 more pages: fennec, flamingo, cat of Sidi Bou Saïd, goldfinch, hedgehog, Kerkennah fish, Mahdia boat, Sfax olive tree.
- `pages/lawwen-cahier.pdf`: the whole booklet (cover + 10 pages) in one PDF.
- `source/`: the app source (`src/`), the vendored libraries (`lib/`), the fonts (`fonts/`) and the tools (`tools/`).
- `supabase/`: the database for the platform (schema, seed with the 10 pages, tests). Setup steps are in the delivery plan.
- `docs/`: the engine test report and the phone test guide (`docs/PHONE-TEST.md`).

## Development
- `npm run build` rebuilds `source/dist/index.html`; `npm run deploy` also copies it to `index.html` (served by GitHub Pages).
- `npm run test:engine` checks the marker ids, makes 200 synthetic camera photos of the 10 colored pages
  (angles, distance, rotation, light, blur, covered corners) and runs the real app on them in headless
  Chromium. The report lands in `source/test/report.md`. CI runs it on every pull request, plus the database tests.
- Add `?debug=1` to the app URL to see frame rate, detection time, markers and page on the phone.

All the art is original. Nothing comes from Quiver.

## How it works
- Each page has 4 black ArUco markers in its corners, and each page uses different IDs, so the app knows which page it is looking at. If one or two markers are covered, the page is still tracked.
- Each video frame is used to compute the page's homography and camera pose (pinhole model, estimated focal length).
- A WebGL shader flattens the drawing area of the page straight from the camera frame, white-balances it against the blank paper, and uses the result as the character's texture. The colors update live, and the kid can lock them with "Figer les couleurs / ثبّت الألوان".
- The characters are built from the same ellipses that draw the outlines on the page, so every colored area lands on the matching body part. The camel stands up and walks in place. The turtle floats above the page and paddles. Tapping the character makes it jump.
- If there is no live camera, the app falls back to photo mode: the kid takes a picture of the page and the character appears on that picture.

## Test steps (phone)
1. Print one PDF at 100% scale ("actual size", not "fit"). Color it, but leave the 4 black corner squares alone.
2. Open the HTTPS link in Chrome on Android (or Safari on iPhone) and allow the camera.
3. Tap "ابدأ بالكاميرا / Lancer la caméra". Hold the phone about 30 cm above the page, tilted a little, with all 4 corners in view.
4. The character appears. Tilt the phone to look around it, tap it to make it jump, try "Figer les couleurs", and tap "Photo" to save a snapshot.
5. Switch to the other page: the character changes on its own.

Tips: use good light and keep the sheet flat. Glossy paper or strong glare can hide the markers.

## Known limits of this MVP
- The focal length is estimated, so on some phones the character may look a little too tall or too flat.
- Colors are sampled with a flat projection: the sides of a part repeat the color at its edge, and the back mirrors the front.
- There is no sound and no recording. There are 2 pages.
