# Salientix website

The marketing website for [salientix.com](https://www.salientix.com/).
Built with Next.js (App Router), TypeScript, Tailwind CSS and Lucide icons. Animations are plain CSS, so there is no animation library to download.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local preview that updates as you edit |
| `npm run lint` | Checks the code for mistakes |
| `npm run build` | Creates the production version |
| `npm start` | Runs the production version locally (after a build) |

## Change the content

All text lives in `src/data`. You do not need to touch the components.

| File | What it controls |
| --- | --- |
| `siteConfig.ts` | Email, location, Instagram, LinkedIn, WhatsApp, navigation, SEO title and description |
| `home.ts` | Hero, hero diagram, capability strip, Why Salientix, SwasthyaLink, pricing |
| `services.ts` | Service cards |
| `sectors.ts` | Sector explorer |
| `work.ts` | Selected work, status labels, screenshots |
| `process.ts` | How we work and principles |
| `faqs.ts` | Questions and answers |
| `contact.ts` | Contact heading and form dropdown choices, including budget ranges |
| `legal.ts` | Privacy Policy and Terms (starter text, please review) |

### Add a real screenshot

1. Save the image in `public/work`, for example `public/work/cafeq.webp` (16:10, about 1600 x 1000 px).
2. In `src/data/work.ts`, change that item's `image: null` to:

   ```ts
   image: { src: "/work/cafeq.webp", alt: "CafeQ kitchen order board" },
   ```

The drawn illustration is replaced automatically.

### Turn on WhatsApp

In `src/data/siteConfig.ts`, set `whatsappNumber` to the full number with country code, digits only. The button appears in the contact section and the footer.

### Add a work item

Copy an existing item in `src/data/work.ts`, give it a new `id`, and choose a `status`: `Live`, `Built`, `In development` or `Concept`. Use `Live` only when real customers use it.

### Replace the logo or share image

- Logo in the page: `src/components/ui/Logo.tsx`
- Browser icons: `src/app/icon.svg` and `src/app/apple-icon.png`
- Logo for search engines: `public/brand/salientix-mark-512.png`
- Social share image: `src/app/opengraph-image.png` (1200 x 630). It contains the hero headline, so replace it if the headline changes. Its description is in `opengraph-image.alt.txt`.

## Contact form

The form posts to `src/app/api/contact/route.ts`, which emails the enquiry through [Resend](https://resend.com). It has validation in the browser and on the server, and a hidden honeypot field against spam.

**Until a key is added**, the form does not send by itself. It prepares the message and asks the visitor to send it from their own email app.

To make it send directly:

1. Create a Resend account **using saiesh@salientix.com**.
2. Create an API key.
3. Add `RESEND_API_KEY` in Vercel (Project > Settings > Environment Variables), or in `.env.local` for local testing. See `.env.example`.
4. Redeploy and send a test enquiry.

This needs **no DNS change**: Resend's shared sender may deliver to the address that owns the account. Replies go to the visitor because their address is set as reply-to.

Sending from an `@salientix.com` address would need new DNS records. That is optional. Do not change the existing MX, SPF, DKIM or DMARC records for it.

Never put the key in a file inside `src`, and never commit `.env.local`.

## Deploy to Vercel

1. Push this folder to a private GitHub repository.
2. In Vercel, choose **Add New > Project** and import it. The defaults are correct.
3. Add `RESEND_API_KEY` if you have it.
4. Deploy and check the preview address on a phone, a tablet and a laptop.

### Connect the domain (only after approving the preview)

1. In Vercel, add `www.salientix.com` as the main domain and `salientix.com` as a redirect to it.
2. Vercel shows the exact website records it needs. Note the current values first, so you can go back.
3. Change **only** the website records: the `www` record and the root `A` record.
4. **Do not touch** MX, SPF, DKIM, DMARC or any other mail record, and do not change the nameservers. Email for saiesh@salientix.com depends on them.
5. Afterwards, send and receive a test email.
