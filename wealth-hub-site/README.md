# Wealth Hub website

Custom Next.js website for Wealth Hub. Brand direction: black, metallic gold and silver-white. The supplied Wealth Hub logo is stored at `public/wealth-hub-logo.png`.

## Included

- Responsive homepage and dedicated About, Services, Wellness and Contact pages
- Brand styling, scroll reveals, motion effects and mobile navigation
- Initial AI receptionist interface with browser text-to-speech welcome demonstration
- Customer enquiry form UI and server-side `/api/enquiry` endpoint
- Server-side email delivery integration for Resend
- Server-side WhatsApp notification integration for Meta WhatsApp Cloud API
- `.env.example` template for private credentials

## Run locally

1. Install Node.js LTS.
2. Copy `.env.example` to `.env.local` and configure the provider credentials.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

The website can be explored without provider credentials, but form delivery will correctly report that integrations are not configured. Never commit `.env.local` or expose API tokens in browser code.

## Enquiry integrations

The form endpoint attempts both destinations and reports whether both notifications were delivered. Email uses Resend. WhatsApp uses Meta's Cloud API and requires a business phone-number ID, access token, and destination number in international format. Business-initiated WhatsApp messages may require an approved template and recipient opt-in under Meta's rules; test and configure the appropriate message flow before production use.

## Before public launch

- Verify a sending domain with the email provider.
- Configure and test the WhatsApp Business Platform, recipient opt-in and approved templates as applicable.
- Add rate limiting, CAPTCHA/Turnstile and durable enquiry storage before production traffic.
- Configure AI voice provider, speech recognition, voice-message storage and privacy/retention controls.
- Add authenticated admin dashboard and database-backed product management.
- Populate NeoLife products only from authorised, verified product materials. Current product pages intentionally do not invent product details or health claims.
- Review privacy policy, terms and consent language.

## Deploy

Push the project to a GitHub repository and import it into Vercel. Add environment variables in Vercel project settings. A custom domain can be connected later. Choose a hosting plan appropriate for commercial use.
