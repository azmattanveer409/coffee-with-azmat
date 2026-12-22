# Coffee with Azmat

## Run locally
Open `index.html`, or run `python -m http.server` and visit http://localhost:8000

## Connect bookings (free)
1. Create a Google Sheet. Keep sharing **Restricted**.
2. Extensions > Apps Script, paste `Code.gs`, save.
3. Run `setup` once and approve the permissions.
4. Deploy > New deployment > Web app. Execute as **Me**, access **Anyone**.
5. Copy the `/exec` URL into `endpoint` in `script.js`.
6. Send a test request and check the Sheet.
After editing the script: Deploy > Manage deployments > Edit > New version.

## Publish on GitHub Pages
1. Create a public repository, e.g. `coffee-with-azmat`.
2. Upload `index.html`, `style.css`, `script.js`.
3. Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.
4. Your site appears at `https://USERNAME.github.io/coffee-with-azmat/`.

Cloudflare Pages: Workers & Pages > create a Pages project > upload the same files.

## Personalise
- Profile: replace the bracketed text in `index.html`. Put `<img src="photo.jpg" alt="Azmat">` inside `.photo` and upload the photo.
- Contact and payment text: edit `CONFIG` in `script.js`.

## Manage bookings
Each row is one request. Review it, set **Booking status** to Approved, email payment instructions, check the money in your Easypaisa/JazzCash history (not a screenshot), set **Verified**, then **Confirmed** and email the time and place.

## Limits
- Email and payment checks are manual. The site does not block double bookings.
- The form is public, so spam is possible. A hidden trap field catches only simple bots.
- Delete old records you no longer need.
- For minors, contact the guardian yourself before confirming; a ticked box is not proof.
