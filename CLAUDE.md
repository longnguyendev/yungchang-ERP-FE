# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev              # Start dev server (Vite, port 5173)
pnpm build            # Type-check with tsc then bundle with Vite
pnpm lint             # ESLint on all files
pnpm preview          # Preview production build locally
pnpm codegen          # Regenerate GraphQL hooks/types from src/graphql/**/*.graphql
```

Run a single test: there is currently no test framework configured (no `vitest` or `jest` in dependencies).

## Architecture

This is an ERP front-end SPA: **React 19 + TypeScript 6 + Vite 8 + Tailwind CSS 4 + shadcn/ui (base-nova style)**.

### Data layer: GraphQL codegen

The API is a NestJS GraphQL server (default `http://localhost:3000/graphql`). The data layer is entirely generated:

1. Define operations as `.graphql` files under `src/graphql/<domain>/` (e.g., `src/graphql/auth/signIn.mutation.graphql`).
2. Run `pnpm codegen` → produces `src/generated/index.ts` with typed hooks (`useSignInMutation`, `useMeQuery`, `useEmployeesQuery`, etc.) powered by `@tanstack/react-query` v5.
3. The generated hooks expose `.fetcher()` and `.getKey()` static methods for imperative use and cache invalidation.

**Never edit `src/generated/index.ts` by hand.** To change the API surface, edit the `.graphql` files or the `codegen.ts` config, then re-run codegen.

### Auth & HTTP client

- JWT-based: access token stored in `localStorage` under key `accessToken`, sent as `Authorization: Bearer <token>`.
- [src/helpers/api.ts](src/helpers/api.ts): Axios instance with request interceptor (attaches token) and response interceptor (auto-refreshes on 401 via `refreshToken` mutation; only one concurrent refresh — subsequent 401s deduplicate onto the same promise).
- [src/providers/AuthProvider.tsx](src/providers/AuthProvider.tsx): Top-level provider that reads token from localStorage, calls `useMeQuery` (enabled only when token exists), and exposes `signIn`/`signOut`/`isAuth`/`user` via `AuthContext`.
- [src/contexts/auth.context.ts](src/contexts/auth.context.ts): Auth context definition. `User` is `Omit<UserAccount, "__typename">`.
- [src/hooks/useAuth.ts](src/hooks/useAuth.ts): Shortcut hook wrapping `useContext(AuthContext)`.

### Routing

- [src/App.tsx](src/App.tsx): React Router v7 with lazy-loaded pages (`React.lazy` + `Suspense`).
- [src/components/PrivateRoute.tsx](src/components/PrivateRoute.tsx): Redirects to `/auth/login` if `isAuth` is false; renders `<Outlet />` otherwise.
- [src/layouts/BaseLayout.tsx](src/layouts/BaseLayout.tsx): Sidebar + Header + `<Outlet />`. Used for all protected routes.
- [src/layouts/AuthLayout.tsx](src/layouts/AuthLayout.tsx): Split-panel layout with branding left, form right. Redirects to `/` if already authenticated.

### Forms

- `react-hook-form` + `zod` (via `@hookform/resolvers/zod`).
- Each page's schema is in a sibling `schemas/<name>.schema.ts` file. Schemas are factory functions that accept a `TFunction` (i18n translator) so validation error messages are translated: `createLoginSchema(t)`, `createEmployeeSchema(t)`, etc.
- `useMemo` caches schema per language: `const schema = useMemo(() => createLoginSchema(t), [t])`.

### i18n

- 3 languages: `vi` (fallback), `en`, `zh-Hant`.
- [src/i18n/index.ts](src/i18n/index.ts): i18next init with `LanguageDetector` (checks localStorage `i18nextLng`, then navigator). Language variants map intelligently (`zh-*` → `zh-Hant`, `en-*` → `en`, `vi-*` → `vi`).
- [src/i18n/components/I18nProvider.tsx](src/i18n/components/I18nProvider.tsx): Suspense wrapper + sets `document.documentElement.lang`.
- [src/i18n/components/LanguageSwitcher.tsx](src/i18n/components/LanguageSwitcher.tsx): UI toggle (imported but not inspected).
- [src/i18n/types/locale.ts](src/i18n/types/locale.ts): i18next TypeScript declaration merging so `t()` is fully typed against the `vi` resource keys.

### Error handling

- [src/components/ErrorBoundary.tsx](src/components/ErrorBoundary.tsx): Class-based error boundary (uses `withTranslation` HOC for i18n).
- [src/helpers/translate-error.ts](src/helpers/translate-error.ts): Extracts `i18nKey` and `params` from a GraphQL error's `extensions.originalError` — the API returns i18n keys so errors can be displayed in the user's language. Use as: `const { i18nKey, params } = translateError(error); toast.error(t(i18nKey, params))`.
- [src/types/index.ts](src/types/index.ts): `GraphqlErrorCustomParams` type extends `GraphQLError` with the i18n extension shape — this is the `errorType` configured in codegen.

### UI components

- shadcn/ui components live in `src/components/ui/` (button, card, dialog, input, label, separator, sheet, switch).
- `@/lib/utils` exports a `cn()` helper (clsx + tailwind-merge).
- `@/` path alias resolves to `src/` (configured in both vite.config.ts and tsconfig.app.json).
- Toast notifications use `sonner` (configured in main.tsx with `position="top-center" richColors`).

### Environment variables

- [src/constants/api.ts](src/constants/api.ts): `VITE_API_URL` (default `http://localhost:3000`), `VITE_APP_URL` (default `http://localhost:5173`).

### Project-level patterns

- Every barrel file re-exports from its directory's contents (`constants/index.ts`, `helpers/index.ts`, `hooks/index.ts`, `contexts/index.ts`, `layouts/index.ts`).
- React Query defaults: `staleTime: Infinity`, `refetchOnWindowFocus: false`, `retry: false` — queries are intentionally conservative; use `queryClient.invalidateQueries()` after mutations to refresh data.
- [src/main.tsx](src/main.tsx): Provider nesting order is critical: `I18nProvider` → `ErrorBoundary` → `QueryClientProvider` → `AuthProvider` → `App`.
