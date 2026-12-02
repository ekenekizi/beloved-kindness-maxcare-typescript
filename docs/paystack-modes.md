# Paystack test and live modes

## Current release stage

The code supports both modes. This change does not activate live payments, change
credentials, migrate Neon, or update Vercel/Paystack settings. Keep test mode until
the separate production database and remaining release checks are complete.

## Configuration

Use these settings for local development and preview deployments:

```dotenv
PAYSTACK_MODE=test
PAYSTACK_SECRET_KEY=sk_test_replace_with_your_own_key
APP_URL=http://localhost:3000
```

An omitted `PAYSTACK_MODE` defaults to `test` for existing deployments. An empty
or unrecognised mode is invalid. A live key cannot enable live payments on its own.

Once the later release steps are complete, Vercel Production will use:

```dotenv
PAYSTACK_MODE=live
PAYSTACK_SECRET_KEY=sk_live_replace_with_your_own_key
APP_URL=https://YOUR-FINAL-CANONICAL-DOMAIN
```

Never put secret keys in client code, `NEXT_PUBLIC_` variables, Git, or screenshots.
The existing hosted checkout integration does not require a browser public key.
Live initialization requires an HTTPS origin without credentials, a path, query,
or fragment. Vercel preview/development deployments reject live configuration.

## How the mode is enforced

- `lib/payments/config.ts` reads the server mode and checks the matching key prefix.
  Initialization, verification, and webhook processing share this configuration.
- The donation page passes only the mode to the browser. Checkout requests must
  match the server mode; stale test-mode pages cannot silently start live payments.
- Verification checks Paystack's transaction domain against the configured mode,
  alongside reference, currency, and amount, before updating the donation.
- The existing `x-paystack-signature` webhook handler verifies the original bytes
  using the matching environment's secret key, then re-verifies the transaction.
- Successful verification returns the checked mode. The confirmation component
  uses this response to choose test or live wording; it does not trust URL flags.
- Browser request IDs are stored separately per mode. Confirmation cleanup retains
  compatibility with legacy test-mode storage and clears only its matching attempt.

## Remaining work before live deployment

Use a separate production Neon database with the donation schema. Mode validation
does not partition existing SQL rows: switching a shared database is not supported
as a substitute for that separation. Preserve the test database and its history.

Configure the Live webhook for the final HTTPS domain, set production credentials
only in Vercel Production, redeploy, and confirm a small authorised real donation,
webhook delivery, and settlement. International card access requires its own
Paystack account approval. Rate protection and payment reconciliation still need
their production review.

## Verification

Run `npm run test:payments`, `npm run typecheck`, and `npm run lint`. The payment
suite runs against an in-memory database with fake keys and a fake Paystack API,
including cases labelled live. It never charges money or contacts Neon/Paystack.

See [live database setup](live-database-setup.md) for the SQL and Neon steps.
