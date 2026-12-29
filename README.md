<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/a46e0d57-31e5-4817-8c5c-b4af483a48bf

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Publishing

Every push to `main` is checked, built and published to https://piyush4501.github.io/panchdeep/ by
`.github/workflows/deploy.yml`. This needs one setting, once: **Settings > Pages > Source > GitHub Actions**.

If the address changes, update the `og:image` and `twitter:image` links in `index.html`. They must be full
addresses, or shared links show no picture.

## Settings to fill in

- **WhatsApp number for puja requests:** `PUJA_WHATSAPP_NUMBER` in `src/components/PujaRequestSheet.tsx`
  (country code + number, digits only). While it is empty, requests go by email.
- **Email for puja requests and error reports:** `PUJA_INQUIRY_EMAIL` in the same file.

## Festival dates

The rules are in `src/lib/festivals.ts`. Each festival names the part of the day its tithi must cover.
