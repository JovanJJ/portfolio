# Jovan Jovanović portfolio

A single-page Next.js portfolio for Jovan’s web development and WooCommerce work. It includes six projects, light and dark themes, and a server-side contact form.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The page works with the contact form disabled until its server variables are configured.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

## Update the site

- Edit [COPY_EN.md](docs/portfolio/COPY_EN.md) for public English copy and keep [COPY_SR.md](docs/portfolio/COPY_SR.md) as the Serbian alternative. Sync the changed JSON block to [en.json](content/en.json) or [sr.json](content/sr.json). To switch the published language, change `{ en, sr }.en` to `{ en, sr }.sr` in [site.ts](content/site.ts). This switches the page, metadata, document language, and form feedback together.
- Edit [site.ts](content/site.ts) to add a confirmed demo or repository under its project ID, a public email, LinkedIn, or the production canonical URL. GitHub and the five external demo URLs are supplied by the owner. Live availability could not be verified from the development environment.
- HVAC SaaS opens a screenshot gallery from **View demo**. A separate link leads to the contact section for demo requests. Set the screenshot order in `hvacScreenshots` in [images.ts](content/images.ts) and the captions, alternative text, and controls under `work.gallery` in each language.
- Edit [projects.ts](content/projects.ts) for project technology labels.

## Replace images

Place the new source in `images/` and update its static import and mapping in [images.ts](content/images.ts). Set `temporary: false` and add an accurate `alt` for real artwork or screenshots. Use the optional `position` field for the portrait’s focal point. Rebuild after changing the mapping.

| Slot | Current source | Target |
| --- | --- | --- |
| Portrait | `images/profile-image.jpg` | 4:5 |
| HVAC SaaS | Desktop and mobile WebP files in `portfolio-screenshots/` | 16:10 cover frame and screenshot gallery |
| Velika Morava Online | `images/placeholder.png` (temporary apparel image) | 16:10 |
| Local Restaurant | `images/restaurant.png` | 16:10 |
| Single Product Website | `images/signgle-product.png` | 16:10 |
| Soundproof Creations | `images/soundproof.png` | 16:10 |
| Monitor Invoice | `images/monitor-invoice.png` | 16:10 |

## Configure contact

Copy [.env.example](.env.example) to `.env.local` for local development. Set the required server variables in the hosting secret manager before releasing the form. The receiving address defaults to the confirmed public contact email, `jovanovicjovan796@gmail.com`.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_FROM` | Authorized sender on a verified domain |
| `CONTACT_TO` | Optional receiving inbox override; defaults to `jovanovicjovan796@gmail.com` |
| `CONTACT_TRUSTED_IP_HEADER` | Optional name of a single-IP header overwritten by trusted ingress |

The Server Action sends plain text, uses the visitor’s email as Reply-To, and waits up to eight seconds for Resend. The UI confirms success after Resend acknowledges acceptance. The form stays unavailable until `RESEND_API_KEY` and `CONTACT_FROM` are set to valid Resend credentials and an authorized sender. [Resend Send Email API](https://resend.com/docs/api-reference/emails/send-email)

The in-process rate limiter allows five attempts per ten minutes per trusted source. Requests without a trusted IP share one bucket. Set the optional header only when the hosting ingress removes client-supplied values and overwrites the header. For multiple instances, apply a shared rate limit at ingress to the contact Server Action POST requests. The app requires a hosting runtime that supports Next.js Server Actions.

Before publishing, verify the sender domain, set the credentials and ingress limit, and add the confirmed canonical URL. With the owner’s approval, submit a controlled message, confirm it arrives in the inbox, and verify that replying targets the visitor address.

## Verification

The starter passed lint and failed to fetch Geist and Geist Mono during production build. The portfolio uses system fonts and retains the existing package versions and lockfile.

Lint, type checking, the production build, and all three contact tests passed. The content test reports a pre-existing difference in `hero.intro` between the English source and the site JSON. The gallery strings match both language sources.

Both themes' calculated palette contrasts met 4.5:1 for the tested text pairs and 3:1 for control borders and focus indicators. During initial implementation, an isolated production build served the English page with and without dummy mail settings, then served the Serbian page with an empty image map. The configured response contained neither the test API key nor the private inbox.

Chromium checks against the production build covered all eight HVAC screenshots, both themes, and eight viewport sizes from 320 to 1440 pixels wide. Checks included keyboard navigation, touch emulation, zoom, closing with the X, Escape or backdrop, and restoring focus and scroll position.

Site-wide checks for 200% browser zoom, theme persistence, keyboard and screen reader behavior, pending and retry behavior, and mobile performance remain open. Real inbox delivery, Reply-To in the target inbox, and the shared hosting rate limit also remain open.
