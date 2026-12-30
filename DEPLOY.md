# @OffGridSlayer — Deploy Gids (`offgridslayer.github.io`)

Deze map bevat de complete, snelle, mobielvriendelijke link-in-bio & lead-magnet site voor **@OffGridSlayer**.

## 1. Eigen links invullen (2 minuten)
Open `app.js` en pas bovenaan het `CONFIG`-blok aan:
- `links.cheatsheetCheckout` + `cheatsheetPrice`: directe Gumroad checkout-link (`https://packindex.gumroad.com/l/kkzggp?wanted=true`, €9) met **Gumroad Overlay** (`gumroad.js` in `index.html`). De betaalde PDF blijft veilig op Gumroad staan en wordt **nooit** publiek in deze GitHub Pages-repo gezet.
- `links.gumroadSubscribe`: gratis e-mailinschrĳving via **Gumroad Audience** (`https://packindex.gumroad.com/subscribe`).
- `freeSpecPdfUrl`: optionele link naar een gratis **$0 Gumroad-product** (of directe PDF-URL).
- `links.shop`: je **Gumroad**-winkel (`https://packindex.gumroad.com/`).
- `links.youtube`, `links.instagram`, `links.tiktok`
- `links.ecoflow`, `links.renogy`, `links.bluetti`, `links.signature`: je affiliate-links zodra goedgekeurd

## 2. Live site
De site draait nu live op **GitHub Pages**: `https://offgridslayer.github.io/` (gratis hosting + SSL). Elke push naar de `main`-branch wordt automatisch gepubliceerd.

### Optioneel later — eigen `.com`-domein
1. Registreer een domein bij **Cloudflare Registrar** (~$11,17/jr) of **Porkbun** (~$11,81/jr).
2. Koppel het via DNS (`CNAME` / `A`-records) aan GitHub Pages (**Settings → Pages → Custom domain**), of host de bestanden (`index.html`, `styles.css`, `app.js`, `assets/`) op **Cloudflare Pages** en koppel het domein onder **Custom domains**.
3. Pas daarna `siteUrl` in `app.js` en de links hieronder aan.

## 3. Links in je socials zetten
- **Instagram (mobiele app):** `Edit profile → Links → Add external link` → `https://offgridslayer.github.io/?utm_source=ig_bio`
- **YouTube Studio:** `Customization → Basic info → Links` → `https://offgridslayer.github.io/?utm_source=yt_profile`
- **Instagram DM-automatisering (LinkDM Free, 1.000 DMs/mnd):** stuur bij `"CABIN"` / `"SPEC"` naar `https://offgridslayer.github.io/?utm_source=ig_dm`
- **TikTok (< 1.000 volgers):** zet `offgridslayer.github.io` schoon op een eigen regel in je bio; zodra je 1.000 volgers haalt, voeg je `https://offgridslayer.github.io/?utm_source=tt_bio` toe als klikbare website.

Alle uitgaande shop-, affiliate- en social-links nemen automatisch `utm_source` mee.
