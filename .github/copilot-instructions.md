# Bindle Next Project Instructions

## Stack and structure

- This is a Next.js App Router application using TypeScript, React, Chakra UI, Prisma, PostgreSQL, Better Auth, Stripe, React Hook Form, and Swiper.
- Use the `@/*` path alias for imports from the repository root.
- Keep reusable UI in `components/`, route pages and API handlers in `app/`, shared types in `interfaces/`, and Prisma access in `lib/`.
- Client components must include `"use client";` when they use hooks, browser APIs, or client navigation.

## Technology responsibilities

- Use Chakra UI as the primary design system and component library. Reuse its layout, form, feedback, and styling primitives before writing custom CSS.
- Use Prisma for PostgreSQL data access. Use the shared client from `@/lib/prisma` and keep database queries on the server.
- Use Better Auth for authentication. Email/password and Google sign-in are enabled, with auth state persisted through Better Auth sessions.
- Use Stripe for payment integrations. Keep the server-side Stripe client in `lib/stripe.ts`, use checkout/session APIs for payments, and process Stripe webhooks through the webhook route.
- Use React Hook Form to manage complex forms and validation instead of manually duplicating field state.
- Use Swiper for horizontally or interactively sliding book and promotional UI.

## Data access and API routes

- Use the shared Prisma client from `@/lib/prisma`; do not instantiate additional clients in route handlers or components.
- API handlers should validate and constrain query input, return explicit error responses, and log unexpected database failures.
- For book searches, match titles case-insensitively, cap the query length and result count, and select only fields required by the client.

## Authentication and authorization

- Better Auth is configured in `lib/betterauth/auth.ts` with a Prisma adapter, email/password authentication, Google OAuth, one-hour cookie caching, and the admin plugin.
- Better Auth requests are handled by `app/api/auth/[...all]/route.ts`; use `authClient` from `lib/betterauth/auth-client.ts` for client-side sign-in and sign-out.
- On the server, use `getSession()` from `lib/betterauth/server.ts` to read the current request session and `requireSession()` when a valid login is mandatory.
- Use `requireAdmin()` for server-side admin checks. It requires a session and returns the session only when `session.user.role === "admin"`; callers must handle its `null` result as forbidden.
- `proxy.ts` protects non-API application routes: unauthenticated users are redirected to `/login`, authenticated users are kept out of login/register routes, and non-admin users are redirected away from `/admin`.
- Preserve the distinction between authentication (a valid Better Auth session) and authorization (the user's `admin` role).

## UI conventions

- Reuse Chakra UI components and existing shared components before adding new UI patterns.
- Use `next/image` for book images and provide meaningful alt text unless the image is purely decorative.
- Preserve existing navigation behavior and use `useRouter` or `Link` from Next.js for navigation.

## Validation

- Run `npm run lint` for lint validation.
- Run `npx tsc --noEmit` for TypeScript validation.
- Existing unrelated lint warnings may remain, but new errors should be fixed before completing work.
