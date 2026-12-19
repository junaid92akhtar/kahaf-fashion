# Kahaf Fashion migration

## Preserved data

- Firestore project: `kahaf-fashion`
- Existing `products` collection and document IDs
- Existing product fields: `name`, `price`, `category`, `code`, `stock`, `description`, `images[]`, `image`, `createdAt`
- Legacy `image`-only products
- Google Drive thumbnail conversion
- Existing WhatsApp number: `919867495547`
- Existing administrator email: `kahaffashion657@gmail.com`
- Existing contact email: `kahaffashion657@gmail.com`

## Migration safety

No Firestore data is created or deleted by this migration. Product writes continue to use the original document IDs for updates and do not overwrite unrelated fields. Legacy `image` fields are read when `images[]` is absent.

Deploy Firestore rules only after confirming the existing Firebase project and authorized admin account. Rules permit public reads for published products, collections and settings, and restrict writes to the preserved admin email.

## ImageKit

Configure the environment variables in `.env.local.example`. The browser validates file type and size, requests an authenticated signature from `/api/imagekit/auth`, and uploads directly to ImageKit. Private credentials remain server-only.
