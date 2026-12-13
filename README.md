# London · Bar Mitzvah trip PWA

Hebrew (RTL) trip companion for London, 22–26.05.2027. Static site, no build step.

- `index.html`, `app.js`, `places.js`, `routes-geo.js`, `fam.js`, `pack.js`, `photos.js`, `style.css`, `sw.js`, `manifest.json`
- Photos in `img/` are from Wikimedia Commons (author + license shown in the app).
- Documents vault: same architecture as earlier trip apps (AES-GCM encrypted files under `sec/`, unlocked with a PIN in the browser). The `sec/` folder is intentionally **not** present yet; the app shows an empty-vault note until documents are added via the bot.
- No booking IDs, confirmation codes, passport numbers or private links are stored in this repository.
