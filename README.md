# DL Consultants Ltd — website

Plain HTML, CSS and JavaScript (no build step, no frameworks). Six pages:
`index` · `about` · `services` · `leadership` · `resources` (SDGs + FAQs) · `contact` (+ `404`).

## Deploy on Cloudflare Pages (about 3 minutes)
**Easiest — drag and drop**
1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Name the project (e.g. `dl-consultants`), then drag in the *contents* of this folder (the files that sit next to `index.html`) or the zip.
3. **Deploy**. You get a `*.pages.dev` address straight away.
4. Project → **Custom domains** → add your own domain.

**Or with Git / Wrangler**: push this folder to GitHub and connect it (build command: none, output directory: `/`), or run `npx wrangler pages deploy .`.
> The `functions/` folder (contact form email) is only picked up by the Git or Wrangler routes, not by drag-and-drop. The form still works with drag-and-drop (see below).

## Contact form
- **Out of the box:** when someone presses *Send*, their email app opens with the message already written to your address. Nothing is lost.
- **Better (emails arrive in your inbox directly):** deploy via Git/Wrangler, create a free account at resend.com, then in Pages → Settings → Variables and Secrets add:
  `RESEND_API_KEY` (secret), `CONTACT_TO`, `CONTACT_FROM`. The form uses `/api/contact` automatically.

## Things to update
| What | Where |
|---|---|
| Business email (currently `davidlokuria@gmail.com`) | search & replace in all `.html` files, plus `js/config.js` |
| Phone `+254 716 014 596` / WhatsApp | search & replace (`254716014596`, `+254 716 014 596`) |
| Social preview image link | in each page's `<meta property="og:image">`, use the full address, e.g. `https://yourdomain.com/assets/img/og-image.jpg` |
| Remove the WhatsApp button | delete the `<a class="wa" …>` line in each page |
| Colours | `:root` variables at the top of `css/style.css` |
| Photos / logo | `assets/img/` (keep the same file names) |
