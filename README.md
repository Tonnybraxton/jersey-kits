# Jersey Kits

**Every Club. Every Kit. Every Fan.**

Jersey Kits is a production-oriented, mobile-first football commerce platform. It combines a premium editorial storefront with a season-aware catalog, club and player merchandising, size-level inventory, shirt personalization, competition-badge rules, persistent guest cart and wishlist, guest checkout, payment-provider boundaries, secure account sessions, and protected operations architecture.

The development catalog covers all 96 clubs in the 2026/27 English, Spanish, Italian, German and French top flights. Every club has Home, Away and Third concepts for 2022/23 through 2026/27, a heritage edition and a kids home set. The repository deliberately uses original generated artwork; it does not include crests, manufacturer marks, competition logos, player photography, or product imagery copied from rights holders.

## Screenshots

### Desktop storefront

![Jersey Kits desktop storefront](docs/screenshots/home-desktop.png)

### Mobile storefront

<img src="docs/screenshots/home-mobile.png" alt="Jersey Kits mobile storefront" width="390" />

To refresh these screenshots, run the app on port 3001 and execute `node scripts/screenshots.mjs`. Set `SCREENSHOT_BASE_URL` to capture a different local URL.

## Status

The application runs without external credentials through its typed development catalog and explicit payment sandbox. PostgreSQL becomes authoritative for product queries after `DATABASE_URL` is configured and the Prisma seed is run; production database failures do not silently fall back. Pending checkout orders, line snapshots, payment references and stock reservations are then persisted transactionally. M-Pesa and card adapters refuse to present a fake success until real provider credentials and approved implementations are configured.

## Technology

- Next.js 16 App Router, React 19, strict TypeScript
- Tailwind CSS 4 and accessible Radix interaction primitives
- PostgreSQL with Prisma ORM
- Zod validation
- Signed JWT sessions in secure HTTP-only cookies
- Zustand guest cart and wishlist persistence
- Vitest, Testing Library, and Playwright
- ESLint and Prettier

## Architecture

Routes remain thin and compose feature modules. Shared primitives are framework-agnostic. Server code owns authentication, database access, payment providers, security controls, and mutations.

```text
prisma/
  schema.prisma              normalized commerce schema
  seed.ts                    idempotent domain seed
public/images/               static editorial artwork
src/
  app/                       App Router pages and generated-art routes
  data/                      typed credential-free development catalog
  features/
    auth/                    login UI
    cart/                    persisted bag and drawer
    catalog/                 cards, filters and collection pages
    checkout/                validated guest checkout
    home/                    editorial storefront blocks
    navigation/              responsive global navigation
    personalization/         safe name/number rules
    products/                product configuration UI
    search/                  football-specific search
    wishlist/                persisted guest wishlist
  server/
    auth/                    password and session verification
    db/                      singleton Prisma client
    security/                origin and rate-limit controls
    services/payments/       provider abstraction and adapters
  shared/                    design-system components and utilities
e2e/                         critical Playwright journey
```

### Important decisions

- Seasons are entities, not component constants. A deterministic catalog factory creates the complete 1,632-product development set while mirroring the database model.
- Badge, shirt and icon SVGs are generated and cacheable, avoiding thousands of duplicate source files while preserving original artwork for every club.
- Catalog views paginate at 24 products, and the client search ships a compact 96-item preview index rather than the full catalog.
- Product cards and pages never display authenticity/licensing claims unless both configured product flags support the claim.
- Variant availability uses `stock - reserved`; the UI contains no fake scarcity counters.
- Personalized cart lines include the exact mode, print and badge selection so different configurations do not collapse into one line.
- Checkout reprices every line on the server and verifies stock and badge compatibility. Browser totals are informational only.
- With PostgreSQL configured, checkout creates a pending order and payment record inside a serializable transaction and increments reserved variant inventory.
- The sandbox returns `SANDBOX_SIMULATED`, never `PAID`, and the confirmation says no money moved.
- Admin metrics remain empty until production data exists; fabricated revenue and reviews are intentionally absent.
- The protected product administrator performs validated database writes; new records start without licensing claims and with conservative Tier C inventory.
- Payment adapters never collect raw card data. A production card provider must use hosted checkout or tokenized payment intents.

## Setup

Requirements: Node.js 22+ (Node 24 tested), npm, PostgreSQL 15+ for persistent data.

```powershell
npm install
Copy-Item .env.example .env.local
npm run db:generate
npm run dev
```

Open `http://localhost:3000`. The storefront, search, product configuration, guest cart, wishlist and sandbox checkout work without a database.

## Environment

Copy `.env.example` and replace placeholders. Never commit `.env.local`.

Core variables:

- `DATABASE_URL`: PostgreSQL connection string.
- `AUTH_SECRET`: at least 32 random characters used to sign sessions.
- `NEXT_PUBLIC_APP_URL` / `APP_URL`: canonical application URL.
- `DEFAULT_CURRENCY`: deployment default, initially `KES`.
- `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`: optional one-time seed inputs. Leave the password empty to avoid creating a predictable administrator.
- `STORAGE_*`: storage abstraction configuration.
- `PAYMENTS_MODE`: `mock` in development; a configured provider in production.
- `MPESA_*`: Daraja integration boundary settings.
- `CARD_PAYMENT_*`: hosted/tokenized card provider settings.
- `SUPPORT_*`: real operator contact channels shown to customers.

Generate secrets outside the repository, for example with a trusted password manager or `openssl rand -base64 48`.

## Database

Validate and generate the Prisma client:

```powershell
$env:DATABASE_URL='postgresql://postgres:postgres@localhost:5432/jersey_kits?schema=public'
npm run db:generate
npx prisma validate
```

Create a development migration and seed:

```powershell
npm run db:migrate -- --name initial_commerce_schema
npm run db:seed
```

The seed is idempotent and creates all 96 editable clubs, six season records, the generated product catalog, manufacturers, categories, sizes, legend profiles, variants, reserved inventory, badges, and Nairobi shipping. It only creates an administrator when both seed admin variables are present. Remove `SEED_ADMIN_PASSWORD` after seeding.

## Authentication and roles

Roles are `CUSTOMER`, `STAFF`, `ADMIN`, and `SUPER_ADMIN`. Passwords use scrypt with a unique random salt. Sessions are signed and stored in HTTP-only, `SameSite=Lax` cookies. Mutating authentication routes check request origin and login is rate limited. `/account` requires a session; `/admin` additionally requires a staff role server-side.

For horizontally scaled deployments, replace the in-memory rate limiter with Redis using the same call boundary.

## Payments

`src/server/services/payments` exposes a provider-neutral interface:

- Mock: development only, returns a simulation reference and never claims payment.
- M-Pesa: validates required configuration and fails closed until the approved Daraja request signer/client is connected.
- Card: fails closed until an approved hosted/tokenized provider is connected.

Implement provider webhooks with signature verification and idempotency before enabling real payments. Order status must only become `PAID` from a verified provider event or trusted synchronous confirmation.

## Storage

The development build serves static artwork from `public` and cacheable badge, kit and figure SVGs from `/art/*`. For production, replace concept art with verified licensed media through the configured storage provider. Validate file type by content, limit dimensions and size, strip unsafe metadata where appropriate, generate immutable object keys, and never expose storage credentials to the browser.

## Tests and quality

```powershell
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Unit coverage includes catalog completeness, search, faceted filtering, sorting, personalization safety, and guest checkout validation. Playwright covers the personalized checkout journey, protected admin routes, the persistent league selector, all-club counts and club-theme application on desktop and mobile.

## Production checklist

1. Provision PostgreSQL and run reviewed migrations.
2. Set a strong `AUTH_SECRET` and secure runtime environment variables.
3. Create the initial administrator, then remove the seed password.
4. Connect licensed media through the storage adapter.
5. Complete and review one or more payment providers and verified webhooks.
6. Configure shipping zones, rates, support details, return windows and legal copy.
7. Replace the in-memory limiter with Redis for multiple instances.
8. Configure email, monitoring, backups, CSP/security headers and analytics consent.
9. Run all checks and the Playwright journey against the deployment candidate.
10. Have commercial, privacy, returns and intellectual-property language reviewed for each launch market.

## Legal and licensed assets

Club names appear as editable catalog metadata. All included crests, shirts, league panels and player silhouettes are original placeholders. They must not be treated as official marks or photography. Only upload assets for which the operator holds the necessary rights. Never set `officiallyLicensedProduct` or `authorizedRetailer` true without documentary support; those fields control customer-facing claims.
