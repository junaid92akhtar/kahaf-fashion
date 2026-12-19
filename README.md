# Kahaf Fashion

Production Next.js migration for Kahaf Fashion, with the original static website preserved in the repository.

## Development

```bash
npm install
npm run dev
```

Create `.env.local` using `.env.local.example`. Firebase public configuration can use the existing project values; Firebase Admin and ImageKit credentials must remain server-only.

## Verification

```bash
npm run typecheck
npm run lint
npm run test
npm run build
npx playwright install chromium
npx playwright test
```

## Deployment

1. Confirm Firebase Authentication and the `kahaffashion657@gmail.com` admin account.
2. Configure environment variables in Vercel.
3. Deploy Firestore rules with `firebase deploy --only firestore:rules` after review.
4. Configure ImageKit public, private and URL endpoint values.
5. Deploy the migration branch to a Vercel preview.
6. Verify existing products, legacy images, admin login and WhatsApp links before promoting.

See `MIGRATION.md` for preservation and compatibility details.
