# Sourdough — Local Food, Restaurants & Theatres Discovery App

Sourdough is an MVP mobile discovery app (Expo + React Native + TypeScript) that helps users find street food carts, restaurants and theatres nearby. The backend is powered by Supabase (Postgres + Auth + Storage + Realtime). The project uses a monorepo layout to scale for multiple apps (user, vendor, staff, admin).

This README is written for developers joining the project. It contains architecture notes, setup steps, developer commands, schema summary, and operational checklists.

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Repo Layout](#repo-layout)
- [Quick Start (Dev)](#quick-start-dev)
- [Environment Variables](#environment-variables)
- [Supabase Setup (MVP)](#supabase-setup-mvp)
- [Database Schema Summary](#database-schema-summary)
- [APIs / Contract (High Level)](#apis--contract-high-level)
- [Auth Strategy](#auth-strategy)
- [Testing & Linting](#testing--linting)
- [Deployment & Infra Notes](#deployment--infra-notes)
- [Troubleshooting & Common Errors](#troubleshooting--common-errors)
- [Next Steps / Roadmap](#next-steps--roadmap)
- [Contributing](#contributing)

## Project Overview

Sourdough's first goal is an MVP mobile User App that:

- Shows nearby street vendors, restaurants, theatres on a map
- Lets users browse menus and place an order token (payments later)
- Provides token proof (colored token + item name) for vendor safety
- Supports onboarding, email OTP auth (Supabase)
- Stores vendor/restaurant/theatre data centrally so staff apps and admin can use the same data later

The long term architecture includes separate apps: `user-app`, `vendor-app`, `staff-web`, and `admin-web` plus a shared API (NestJS + Prisma) — all in a monorepo.

## Tech Stack

### Frontend
- **Expo SDK 51** - React Native framework
- **React Native 0.74** - TypeScript only
- **Expo Router v3** - File-based routing
- **Google Maps** - expo-maps (requires development build)
- **Tailwind-RN** - Utility-first styling
- **Zustand** - State management (cart, orders)
- **React Native Reanimated** - Animations
- **@gorhom/bottom-sheet** - Bottom sheet components

### Backend / Data
- **Supabase** - Postgres + Auth + Storage + Realtime
- **PostGIS** - For geo queries on Postgres via Supabase (optional)
- **NestJS** - Future API backend (Prisma + PostgreSQL)

### Dev Tooling
- **TypeScript** - Strict type checking
- **ESLint** - Code linting
- **Tailwind CSS** - Styling utilities

## Repo Layout (Monorepo)

```
/sourdough
├── apps/
│   ├── user-app/        # ✅ Expo React Native (TypeScript) — User mobile client (MVP focus)
│   ├── vendor-app/      # 📦 Expo React Native — Vendor staff app (future)
│   ├── staff-web/       # 📦 Next.js — Restaurant & theatre manager dashboards (future)
│   ├── admin-web/       # 📦 Next.js — Admin portal (future)
│   └── api/             # 📦 NestJS backend (Prisma + PostgreSQL) (future)
├── packages/            # 📦 Shared packages (future)
│   ├── ui/              # Shared web UI components
│   ├── rn-ui/           # Shared RN UI components
│   ├── types/           # Shared TypeScript types/interfaces
│   └── utils/           # Shared helpers
└── README.md
```

**Current Status:** Only `user-app` is actively developed. Other apps have placeholder structures.

## Quick Start (Local Dev — User App)

These commands assume you are in `apps/user-app/`.

### 1. Install dependencies

```bash
yarn install
```

### 2. Configure environment variables

Create `.env` file in `apps/user-app/` (see [Environment Variables](#environment-variables) section below).

### 3. Generate Tailwind styles

```bash
yarn tw:build
```

### 4. Start Expo development server

```bash
yarn start
```

Then press:
- `i` for iOS simulator
- `a` for Android emulator
- Scan QR code in Expo Go app

**Note:** Map functionality requires a development build (not available in Expo Go). The app currently shows a placeholder map with vendor markers.

## Environment Variables

Create a `.env` file in `apps/user-app/` (do not commit):

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-supabase-url.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

**Security:** Never commit `.env`. It's already in `.gitignore`.

## Supabase Setup (MVP)

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Enable Postgres and Realtime
3. Note your project URL and anon key

### 2. Enable Supabase Auth

1. Go to **Authentication** → **Providers**
2. Enable **Email** provider
3. Configure email template for OTP (see below)
4. Set redirect URLs: `exp://127.0.0.1:8081`, `sourdough://`

### 3. Configure Email Template for OTP

1. Go to **Authentication** → **Email Templates**
2. Select **"Magic Link"** template
3. Replace `{{ .ConfirmationURL }}` with `{{ .Token }}` to send OTP codes instead of links
4. See `SUPABASE_EMAIL_OTP_SETUP.md` for detailed instructions

### 4. Create Storage Bucket (Optional)

1. Go to **Storage** → **Buckets**
2. Create bucket: `vendor-images` (public)
3. For future: upload vendor/food images here

### 5. Enable PostGIS Extension (Optional)

Run in **SQL Editor**:

```sql
CREATE EXTENSION IF NOT EXISTS postgis;
```

## Database Schema Summary (MVP)

The current schema uses these exact table names. **Do not use** `vendors`, `restaurants`, `theatres`, or `streetFood`.

### Tables

#### `vendor`
- `id` (uuid, primary key)
- `legal_name` (text, NOT NULL)
- `business_type` (text, NOT NULL: 'street' | 'restaurant' | 'theatre')
- `created_at` (timestamptz, DEFAULT now())

#### `outlet`
- `id` (uuid, primary key)
- `vendor_id` (uuid, REFERENCES vendor(id))
- `name` (text, NOT NULL)
- `type` (text, NOT NULL: 'street' | 'restaurant' | 'theatre')
- `address` (text, nullable)
- `latitude` (double precision, NOT NULL)
- `longitude` (double precision, NOT NULL)
- `image_url` (text, nullable)
- `description` (text, nullable)
- `rating` (numeric(3,2), nullable)
- `created_at` (timestamptz, DEFAULT now())

#### `menu_category`
- `id` (uuid, primary key)
- `outlet_id` (uuid, REFERENCES outlet(id))
- `name` (text, NOT NULL)
- `created_at` (timestamptz, DEFAULT now())

#### `menu_item`
- `id` (uuid, primary key)
- `outlet_id` (uuid, REFERENCES outlet(id))
- `category_id` (uuid, REFERENCES menu_category(id))
- `name` (text, NOT NULL)
- `price` (numeric(10,2), NOT NULL)
- `description` (text, nullable)
- `image_urls` (jsonb, nullable) — array of 2 image URLs
- `is_available` (boolean, DEFAULT true)
- `created_at` (timestamptz, DEFAULT now())

### Row Level Security (RLS)

**Critical:** Enable RLS policies for anonymous read access:

```sql
-- Allow anonymous users to read outlets
CREATE POLICY "Allow anonymous read" ON outlet
FOR SELECT USING (true);

-- Allow anonymous users to read vendors
CREATE POLICY "Allow anonymous read" ON vendor
FOR SELECT USING (true);

-- Allow anonymous users to read menu categories
CREATE POLICY "Allow anonymous read" ON menu_category
FOR SELECT USING (true);

-- Allow anonymous users to read menu items
CREATE POLICY "Allow anonymous read" ON menu_item
FOR SELECT USING (true);
```

See `SUPABASE_RLS_FIX.md` for troubleshooting RLS issues.

### Relationships

- 1 `vendor` → many `outlets`
- 1 `outlet` → many `menu_categories`
- 1 `outlet` → many `menu_items`
- 1 `menu_category` → many `menu_items`

## APIs / Contract (High Level)

Currently, the app calls Supabase directly from the client. Future migration to NestJS backend is planned.

### Current Implementation

- **Direct Supabase calls** via `src/services/outletService.ts`
- **Supabase Realtime** for live outlet updates
- **Supabase Auth** for email OTP authentication

### Future API Contract (NestJS)

When backend is built, these endpoints will be available:

- `POST /api/orders` — create order + token generation
- `GET /api/outlets?lat=&lng=&type=` — get nearby outlets
- `GET /api/outlets/:id/menu` — get outlet menu
- `GET /api/users/:id/orders` — get user orders
- `POST /api/webhooks/payment` — payment webhook (future)

See `src/services/api.ts` for the API service interface (placeholder).

## Auth Strategy

### Current Implementation

- **Email OTP only** — No phone authentication
- **Supabase Auth** — Email-based OTP verification
- **Session persistence** — Auto-refresh tokens enabled
- **Onboarding flow** — First-time user experience

### Flow

1. App start → `AuthLoading` checks session
2. If no session → Check onboarding flag
3. If not onboarded → Show onboarding → Login
4. If onboarded → Login directly
5. Login → Enter email → Receive OTP → Verify → Home

### Roles (Future)

- `customer` — App users
- `vendor` — Street vendors
- `staff` — Restaurant/theatre staff
- `admin` — Platform administrators

Store role in `users` table and check RBAC on server side.

## Testing & Linting

### Current Setup

- **TypeScript** — Strict type checking enabled
- **ESLint** — Code linting (if configured)
- **No tests yet** — Add Jest + React Native Testing Library

### Future Testing

- **Unit tests** (Jest) for backend and critical utilities
- **E2E** (Detox / React Native Testing Library) for mobile flows
- **ESLint + Prettier** config in repo root
- **Husky** pre-commit hook for lint-staged

## Deployment & Infra Notes

### MVP

- **Database:** Supabase (hosted Postgres)
- **Mobile app:** Expo (Expo Go for dev, EAS Build for production)
- **No self-hosted infra** required initially

### Future

- **Backend (NestJS):** Host on Render / Railway / Fly / Vercel
- **Turborepo/Nx:** For caching and orchestrating builds
- **CI/CD:** GitHub Actions for tests and type checks
- **Monitoring:** Add analytics and error tracking

## Troubleshooting — Common Dev Issues

### Expo Errors

**Issue:** PlatformConstants / TurboModule errors
- **Fix:** Use `expo doctor` to check for version conflicts
- **Fix:** Ensure Expo SDK 51 matches all dependencies

### Metro Bundler Issues

**Issue:** Module resolution errors
- **Fix:** Clear cache: `yarn start --clear`
- **Fix:** Delete `node_modules` and reinstall: `rm -rf node_modules && yarn install`

### Supabase "No outlets found"

**Issue:** Query returns empty array
- **Fix:** Check RLS policies (see `SUPABASE_RLS_FIX.md`)
- **Fix:** Verify table name is exactly `outlet` (not `outlets`)
- **Fix:** Check data exists in Supabase dashboard

### Navigation Errors

**Issue:** "Attempted to navigate before mounting"
- **Fix:** Added delays in navigation logic (already fixed)
- **Fix:** Use `router.replace()` instead of `router.push()` for initial routes

### Tailwind Class Warnings

**Issue:** "Unsupported Tailwind class"
- **Fix:** Add class to `safelist` in `tailwind.config.js`
- **Fix:** Run `yarn tw:build` to regenerate `styles.json`

### User Menu Not Showing

**Issue:** Menu appears behind map
- **Fix:** Changed from BottomSheet to Modal-based dropdown (already fixed)
- **Fix:** Modal has proper z-index and appears above all content

## Useful Commands

From `apps/user-app/`:

```bash
# Install dependencies
yarn install

# Start Expo dev server
yarn start

# Generate Tailwind styles
yarn tw:build

# Run on iOS
yarn ios

# Run on Android
yarn android

# Clear Metro cache
yarn start --clear
```

## Next Steps / Roadmap

### Phase 1 (Current) ✅

- [x] User app map + menu flows
- [x] Connect Supabase read-only data (outlets, menu)
- [x] Email OTP authentication
- [x] Onboarding flow
- [x] Vendor popup cards with menu
- [ ] Token flow (order create → token color + code)

### Phase 2

- [ ] Build vendor-app (order acceptance, earnings)
- [ ] Add vendor earnings reporting
- [ ] Build admin panel
- [ ] Payment integration

### Phase 3 (Scale)

- [ ] Move backend to NestJS + Prisma
- [ ] Implement microservices architecture
- [ ] Add analytics, monitoring
- [ ] CI remote cache setup

## Contributing

This is a production-ready codebase. When contributing:

1. **Follow TypeScript strict mode** — All code must be type-safe
2. **Use Tailwind-RN for styling** — Run `yarn tw:build` after adding classes
3. **Keep components modular** — Reusable, single responsibility
4. **Add proper TypeScript types** — No `any` types unless necessary
5. **Write clear code** — Self-documenting code over verbose comments
6. **Test on both platforms** — iOS and Android
7. **Follow existing patterns** — Match the code style already established

### PR Guidelines

- Keep PRs small and focused
- Add/update docs when changing API or folder layout
- Run linters before committing
- Test the feature thoroughly

## Documentation

Additional documentation files:

- `SUPABASE_RLS_FIX.md` — Fix RLS policy issues
- `SUPABASE_EMAIL_OTP_SETUP.md` — Configure email OTP
- `VIEW_LOGS_IOS.md` — View console logs in iOS simulator

## License

[Add your license here]

---

**Last Updated:** 2024
**Current Version:** 1.0.0
**Status:** MVP Development
