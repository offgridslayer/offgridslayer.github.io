# @OffGridSlayer — Deploy Gids (`offgridslayer.com`)

Deze map bevat de complete, snelle, mobielvriendelijke link-in-bio & lead-magnet site voor **@OffGridSlayer**.

## 1. Eigen links invullen (2 minuten)
Open `app.js` en pas bovenaan het `CONFIG`-blok aan:
- `freeSpecPdfUrl`: link naar je gratis **$0 Payhip-product** (of directe PDF-URL)
- `leadFormEndpoint`: optioneel (bijv. Formspree, MailerLite of Kit POST-URL) om e-mails direct op te slaan
- `links.shop`: je **Fourthwall**-shop URL (bijv. `https://shop.offgridslayer.com`)
- `links.youtube`, `links.instagram`, `links.tiktok`
- `links.ecoflow`, `links.renogy`, `links.bluetti`, `links.signature`: je affiliate-links zodra goedgekeurd

## 2. Live zetten op `offgridslayer.com` (gratis hosting)
### Optie A — Cloudflare Pages (snelst & gratis SSL/CDN)
1. Registreer `offgridslayer.com` bij **Cloudflare Registrar** (~$11,17/jr) of **Porkbun** (~$11,81/jr).
2. Ga in Cloudflare naar **Workers & Pages → Create → Upload assets**.
3. Sleep de inhoud van `offgridslayer-site/` (`index.html`, `styles.css`, `app.js`, `assets/`) erin.
4. Koppel `offgridslayer.com` onder **Custom domains** (SSL gaat automatisch).

### Optie B — GitHub Pages / Netlify
Upload dezelfde bestanden naar een repo en koppel `offgridslayer.com` via DNS `CNAME` / `A`-records.

## 3. Links in je socials zetten
- **Instagram (mobiele app):** `Edit profile → Links → Add external link` → `https://offgridslayer.com?utm_source=ig_bio`
- **YouTube Studio:** `Customization → Basic info → Links` → `https://offgridslayer.com?utm_source=yt_profile`
- **Instagram DM-automatisering (LinkDM Free, 1.000 DMs/mnd):** stuur bij `"CABIN"` / `"SPEC"` naar `https://offgridslayer.com?utm_source=ig_dm`
- **TikTok (< 1.000 volgers):** zet `offgridslayer.com` schoon op een eigen regel in je bio; zodra je 1.000 volgers haalt, voeg je `https://offgridslayer.com?utm_source=tt_bio` toe als klikbare website.

Alle uitgaande shop-, affiliate- en social-links nemen automatisch `utm_source` mee.
