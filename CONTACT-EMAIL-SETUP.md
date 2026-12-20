# TejoVik contact form — production email setup

## Provider
Resend API (server-side REST request; no additional npm dependency required).

## Required environment variables

```dotenv
RESEND_API_KEY=re_your_api_key_here
CONTACT_FROM_EMAIL=TejoVik Website <website@your-verified-domain.com>
CONTACT_TO_EMAIL=tech-info@tejovik.com
```

`CONTACT_FROM_EMAIL` must use a sender/domain verified in your Resend account. Do not use a made-up sender address. `CONTACT_TO_EMAIL` defaults to `tech-info@tejovik.com` if omitted.

## Local setup

1. Create `.env.local` from `.env.example`.
2. Paste the Resend API key and verified sender address.
3. Run `npm run dev` and submit a test enquiry from `/contact`.
4. Check the inbox and Resend logs.

## Production setup

Add all three values to the hosting provider's server environment variables (for example, Vercel → Project → Settings → Environment Variables), then redeploy. Never add the API key to `NEXT_PUBLIC_*` variables or commit it to Git.

## Form behavior

- Validates name, email, message and project type server-side.
- Escapes submitted values before including them in HTML email.
- Uses the visitor's email as `reply_to`.
- Includes a hidden honeypot field for basic bot filtering.
- Reports success only after Resend accepts the send request.
- Shows an actionable error and direct email fallback when delivery is not configured or the provider fails.

## Important

The integration code is ready, but actual delivery is not active until a real Resend API key and verified sender are configured in the deployment environment.
