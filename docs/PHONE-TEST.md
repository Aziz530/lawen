# Phone test for slice 1 (about 30 minutes)

The automated test already passes on 200 synthetic photos. This test checks what a computer
cannot: real paper, real printers, real phone cameras and kids' hands.

## What you need
- 3 or 4 printed pages (any of the 10), printed at **100% / actual size**, on plain matte paper.
- Color at least 2 of them. Leave the 4 black corner squares alone.
- 2 phones if you can: one recent, one cheap or old (this is the one that matters most).

## Steps
1. Open **https://aziz530.github.io/lawen/?debug=1** in Chrome (Android) or Safari (iPhone).
   The `?debug=1` adds a small green box at the top left with live numbers.
2. Tap the camera button and allow the camera.
3. For each printed page, try the situations below and note what happens.

| # | Situation | What to look for |
| --- | --- | --- |
| 1 | Phone 30 cm above, tilted a little, all 4 corners in view | Character appears in under 1 second, right page |
| 2 | Walk around the page / rotate the page | Character stays on the page, no jumping |
| 3 | Tilt low (phone almost flat, 25 to 35 degrees) | When does it lose the page? |
| 4 | Cover one corner with your finger | Character stays |
| 5 | Move back slowly to 70 to 80 cm | Distance where it stops |
| 6 | Dim room / lamp light / glare on the paper | Does it still find the page? |
| 7 | Move the phone fast | How long until it finds the page again |
| 8 | Tap the character, "Freeze colors", "Photo" | Jump works, colors freeze, photo saves |
| 9 | Look at the character from the side | Does it look too tall or too flat? (focal length check) |

## What to send back
For each phone: the phone model, and for each situation `ok` or what went wrong.
Please also send a screenshot with the green debug box visible during situation 1: the
`fps`, `detect` and `tracked` lines tell me how fast the engine is on that phone.
