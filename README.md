# Coggnisphere website

Vite/React website with a Netlify Function that sends validated enquiries directly to two WhatsApp recipients through the Meta WhatsApp Business Cloud API.

## WhatsApp enquiry setup

1. Open the root `.env` file.
2. Add the first recipient number:

   ```env
   WHATSAPP_RECIPIENT_1=919876543210
   ```

3. Add the second recipient number:

   ```env
   WHATSAPP_RECIPIENT_2=919123456789
   ```

Use the country code and digits only. Do not use `+`, spaces, hyphens, or brackets.

Configure the remaining server credentials locally and in the Netlify site's environment-variable settings:

```env
WHATSAPP_ACCESS_TOKEN=your_meta_system_user_token
WHATSAPP_PHONE_NUMBER_ID=your_whatsapp_phone_number_id
WHATSAPP_API_VERSION=v23.0
WHATSAPP_TEMPLATE_NAME=new_website_enquiry
WHATSAPP_TEMPLATE_LANGUAGE=en
```

Never prefix these keys with `VITE_`. They are server-only and must not be referenced by frontend code. `.env` is ignored by Git; `.env.example` contains safe placeholders for deployment setup.

No database is used. Enquiries are not stored by the website; every valid submission is sent directly to both configured WhatsApp recipients using `Promise.allSettled()`.

- Two successful deliveries return success.
- One successful delivery returns success and logs a server-only partial-delivery warning.
- Two failed deliveries return a safe error and the form remains filled for retrying.

## WhatsApp template

Create and receive approval for a template named `new_website_enquiry` in Meta WhatsApp Manager. Its body must contain eight variables in this order: full name, company, phone, email, interested service, business challenge, submitted date/time, and source.

## Local development

The Vite development server includes a local bridge for the same enquiry and WhatsApp-link functions used in production:

```bash
npm run dev
```

Open `http://localhost:5173`. Restart the development server after changing `.env` values.

## Production deployment

Deploy the repository to Netlify. The included `netlify.toml` builds `dist`, deploys `netlify/functions`, and maps `/api/enquiries` to the function. Add every `.env.example` key to the Netlify environment settings before deploying. Never upload `.env`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Security controls include frontend and backend validation, field sanitization and limits, a 12 KB body limit, a hidden honeypot, basic per-instance IP rate limiting, restricted CORS, WhatsApp request timeouts, safe public errors, and secret-free server logging.
