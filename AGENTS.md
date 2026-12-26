<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Engineering rules

See [PRODUCT.md](PRODUCT.md) for scope and [DESIGN.md](DESIGN.md) for visual decisions.

## Project settings

- Use Node.js 26 LTS, pnpm 12.18.0 and pnpm-lock.yaml. The project uses Next.js 16.5.3 App Router, React 19.3.1, TypeScript 5.9 and Tailwind CSS 4.3 via Turbopack.
- Keep App Router routes in `src/app`. Tailwind CSS and shadcn/ui Base Nova are the UI stack. Check `src/shared/ui` and the theme tokens in `src/app/globals.css` first. Compose installed primitives and semantic HTML. Use the official registry for missing components and review changes before installing or overwriting them.
- Run `pnpm dev` locally. Use `pnpm lint`, `pnpm format:check`, `pnpm typecheck` and `pnpm test:run` for individual checks. `pnpm build` runs only the Next.js production build. Run `pnpm test:e2e` separately. It rebuilds and serves on port 3210.
- Husky runs lint-staged on commit. Before push it runs all four individual checks followed by the production build. The initial local branch is main. Publishing requires approval.

## Scope and code quality

- Use the confirmed stack. Apply framework-specific guidance only when relevant. Follow existing architecture, naming, formatter and lockfile. Get approval for migrations, new dependencies or tools, component installations or overwrites, commits, pushes, merges and deployments.
- Change only the requested feature and necessary callers. Preserve user edits, working interactions and adjacent sections. Keep visual changes within the presentation layer. Agree separately on changes to the backend, API, authentication, business logic or wider architecture.
- Scale implementation and verification to the task’s complexity and risk. Inspect only relevant source files, dependencies and configuration. Load Skills and call MCP tools for a specific question, reusing reliable results before scanning further or repeating diagnostics.
- Apply KISS, DRY and SOLID pragmatically. Prefer the simplest implementation in existing files. Check existing components, hooks, utilities, types, constants and tokens first. Add files or abstractions only when they solve a concrete problem. Give business rules one owner.
- In the Next.js App Router, prefer Server Components. Limit client boundaries to interaction, effects and browser APIs. Derive values during render. Reserve `useEffect` for external synchronization and `useMemo` or `useCallback` for justified computation or identity needs. Narrow `unknown`, justify unavoidable `any` and fix type or lint failures at their source.
- Extend shadcn/ui and other primitives through public props, variants, composition and documented slots. Keep project behavior in wrappers around generated files. Verify affected states after upstream changes.

## Architecture and file organization

- Place code by responsibility, even with one caller. Keep `page.tsx` focused on composition, metadata, route inputs and Suspense boundaries. Reserve `_ui` for components specific to that route and `_utils` for calculations specific to that route.
- Put general pure functions in `src/shared/utils`, general components in `src/shared/ui` and genuinely reusable React hooks in `src/shared/hooks`. Keep shared code independent of business modules and route implementations. Use plain functions for server calculations. Avoid abstractions for hypothetical uses.
- Keep catalog rules, queries, URLs and product SEO in `src/app/[locale]/products/_utils`. Components shared by catalog routes that require product data belong in `src/app/[locale]/products/_ui`.
- Use kebab-case for files and directories, PascalCase for components, types and exported Payload collections, camelCase for functions and variables, and UPPER_SNAKE_CASE for fixed global constants where helpful. Preserve framework conventions, generated files, migration names and standard shadcn component families.
- Give each primary exported application component its own file. Keep small private views beside their owner. Use simple props, generated Payload types and inferred query projections. Check nullable fields and unpopulated relationships. Avoid speculative props, duplicate data models, factories, services and wrappers around trivial operations.
- Prefer explicit, locally readable props for simple components. Reuse library and domain types directly. Reserve utility types and inferred return types for cases where they prevent real duplication or drift, such as a selected and localized query result. Avoid chains of utility types for ordinary props.
- Use `@/*` across modules and relative imports for local siblings. Omit TypeScript extensions except for runtime imports in the native Node dependency graph of `payload --disable-transpile`. Node does not resolve the TypeScript path alias there.
- Use the localized `Link` from [navigation](src/shared/i18n/navigation.ts) for internal navigation and `getPathname` for URL strings. Keep browser state and handlers in the smallest necessary client component. Share image selection and dimensions through ProductImage.
- Use [shared pagination](src/shared/utils/pagination.ts) for strict Zod validation of the raw page value and page ranges. Keep it independent of PageProps, CMS types, products and URLs. Use the same parser for metadata and data loading. Resolve search parameters and load data under Suspense for the page body.
- Use the shared [BreadcrumbNav](src/shared/ui/breadcrumb-nav.tsx) built on shadcn Breadcrumb. Pass localized parent links in order via `links` and the current page label via `currentPage`. Keep route URLs in the caller.
- Use the shared [PaginationNav](src/shared/ui/pagination-nav.tsx) built on shadcn Pagination. Pass `page`, `totalPages` and a `getHref` function. The caller owns route URLs and filters, using [catalogHref](src/app/[locale]/products/_utils/urls.ts) for the catalog. Derive links and active state while rendering. Avoid intermediate view models for simple derived values.

### Payload and rendering

- Follow [catalog, access and indexing rules](PRODUCT.md). Declare each collection separately in `src/cms/collections`. Share fields and access rules only where they enforce the same invariant. Regenerate Payload types and the import map via the CLI. Review SQL against existing data before any migration.
- Use the official Russian language pack for the admin. Keep the storefront languages in next-intl. Store Russian fields at the document root and optional `ro` and `en` groups in initially collapsed sections. Follow the same convention inside translated rows, series and media. Use ordinary Payload saves without native content localization or per-language publication.
- Keep fallback and translation eligibility in [catalog localization](src/app/[locale]/products/_utils/localization.ts). Use the same eligibility for sitemap, hreflang, canonical URLs and robots. Derive [product SEO](src/app/[locale]/products/_utils/seo.ts) from content, cover, localized URLs and MDL prices.
- Public reads stay in [server-only queries](src/app/[locale]/products/_utils/queries.ts) with `overrideAccess: false`, published snapshots, explicit selections, limited population and pagination. Keep request deduplication for the product page and metadata. Avoid per-locale counts and persistent product caches without an invalidation requirement.
- Keep Cache Components and partial prefetching enabled. Diagnose errors against installed Next.js docs and the installed Payload integration before changing optimizations. Use experimental APIs only for a demonstrated need. Verify production and authenticated development routes.
- In the public catalog, keep Payload reads behind `await io()` so they run at request time. Stream the grid and product details under Suspense with Skeleton fallbacks. Preserve the static shell and default navigation validation.
- Both the Payload admin layout and page need `await io()` and `instant = false` for request-specific session and metadata work. Both entry points can initialize the authenticated request independently. Never cache admin data across visitors.

### Existing FSD projects

Apply the following Feature-Sliced Design (FSD) guidance only in existing FSD projects. Choose layers to fit the framework, product and size of the application. A small page can keep its composition in the route. In Next.js App Router, keep route files in `app` and use a non-routing directory if page composition needs a separate home. [FSD layers](https://feature-sliced.design/docs/reference/layers)

A substantial section can use this layout. The primary composition component sits at the slice root. Each segment is optional.

```text
widgets/
  example-section/
    ui/
      section-content.tsx
    model/
      use-section-behavior.ts
    lib/
      calculate-section-value.ts
    config/
      section-config.ts
    example-section.tsx
    index.ts
```

- Keep presentation and composition in the component. Extract child views into `ui/` when they own a distinct part of the interface. Put substantial state, lifecycle work and animation orchestration in local `model/` hooks. Keep simple callbacks and markup together. Split on responsibility, regardless of line count.
- Use `lib/` for calculations, processing and transformations, `config/` for meaningful configuration and `api/` for existing data access. Keep types, constants and helpers with their consumer. Name files for the operation they perform. Avoid generic `utils.ts` collections and speculative abstractions. Move code into `shared` when it serves a genuine domain-independent need across consumers.
- Follow dependencies from `app` and page composition down through `widgets`, `features`, `entities` and `shared`, skipping unused layers. Compose independent sibling slices in their caller. Expose only the names external consumers need from `index.ts`. Use direct relative imports inside a slice. Avoid wildcard exports, nested barrels and cycles. Keep server-only code outside client import paths.
- Keep broad migrations out of unrelated tasks. An explicit migration request authorizes work within its scope. Otherwise obtain approval first. Migrate in small batches, preserve behavior and appearance, and verify affected imports and interactions. Check dynamic references, framework conventions and runtime selectors before removing obsolete code.

## Tailwind and CSS

Apply Tailwind guidance only in projects using Tailwind.

- Put ordinary utilities on the owning element. Start with flex, wrapping, `grid-cols-2`, `gap-4`, standard spacing, sizing and breakpoint steps such as `text-base md:text-lg`. Prefer `min-h-screen` for a simple viewport minimum. Use `svh`, `dvh`, custom tracks, `minmax()`, `fr`, `calc()` or arbitrary values for a demonstrated need.
- Use Tailwind for new local styles in Tailwind projects. Avoid introducing CSS Modules. Reserve global CSS for tokens, theme configuration, base rules, keyframes, library selectors and coordinated effects. Edit only affected rules. Reserve inline styles for runtime values.
- Reuse tokens and utilities such as `font-heading`, `font-display`, `text-primary`, `bg-background` and `border-border`. Use the standard type and spacing scales for one-off choices. In v3 use `theme.extend` in the existing configuration. In v4 use `@theme` for theme values and `@theme inline` to reference existing variables. [Tailwind theme variables](https://tailwindcss.com/docs/theme#referencing-other-variables)
- In Next.js, prefer `next/font` when suitable. Apply its variable class to the layout and use distinct loader and theme names to avoid a cycle. This example exposes `font-display` and `text-primary` from existing sources.

```css
@theme inline {
  --font-display: var(--font-display-source);
  --color-primary: var(--primary);
}
```

- Use lowercase kebab-case for project CSS and motion hooks. When renaming one, update CSS, JSX, JavaScript selectors and `noscript` fallbacks together. Check library-generated markup before deleting selectors. Remove obsolete aliases with their last consumer.

## HTML and accessibility

- Target WCAG 2.2 AA. Use native landmarks, one visible `main`, a descriptive `h1` and logical subheadings. Use `header`, `nav`, `section`, `article`, `aside`, `footer`, paragraphs, lists and figures where meaningful. Keep headings outside `address`. Prefer paragraphs or list items for simple label/value pairs. Description lists (`dl`, `dt`, `dd`) are valid HTML.
- Keep storefront links free of underlines in every state, including hover and focus. Use semantic text colors or backgrounds for hover feedback and preserve visible keyboard focus. Apply this to shared components and shadcn updates too.
- Use real links and fragment targets for navigation and buttons for actions. Preserve skip navigation, keyboard operation, visible focus, native link behavior and reading order. On dialog dismissal return focus to the opener, or to the selected destination after navigation.
- A native `<button type="button">Save</button>` already has a role and name. Name icon-only controls, label fields and associate their errors. Preserve keyboard and accessibility behavior supplied by dialogs, menus and accordions.
- Use valid ARIA only for a missing meaning or real state. Keep `aria-expanded`, `aria-controls` and `aria-current` accurate. Use descriptive alt text for informative images and `alt=""` for decoration. Restrict `aria-hidden` to decorative or duplicate, nonfocusable content without focusable descendants. Decorative 404 numerals need a separate accessible message. Use `aria-live` for meaningful updates and reserve `role="alert"` for urgent feedback.

## Discovery, performance and security

- For public routes, use the framework's metadata facility. In Next.js use the Metadata API, shared defaults and `metadataBase` at the root. Each route owns its title, description, canonical, indexing directives, Open Graph and Twitter metadata. Derive relevant JSON-LD, visible facts and sitemap images from confirmed sources. Publish substantiated prices, addresses, reviews, ratings and dates. Use natural copy without keyword stuffing and agree on additional pages.
- Include only existing canonical, indexable URLs in the sitemap. Section anchors belong to their page. Supply `lastmod` only for a known significant change. Google ignores `priority` and `changefreq`. Check raw HTML, `robots.txt` and the sitemap. [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- Prefer HTTP 404 for missing public resources. Request a real missing URL and verify its status, indexing directives (including `noindex`), title and recovery link. A Next.js stream can already have sent HTTP 200 when `notFound()` runs. Account for that behavior before considering an architectural change solely for the status code. [Next.js not-found handling](https://nextjs.org/docs/app/api-reference/file-conventions/not-found)
- Render essential text, links and media in the initial HTML where supported. Reserve media dimensions, prioritize the likely LCP asset and defer heavy embeds or viewers until needed. Keep modified clicks native. If a viewer fails after intercepting a click, follow the original link.
- Keep secrets and sensitive data out of source control, public assets, client props and logs. Encode untrusted output, escape `<` in JSON-LD embedded in HTML, and give actionable errors without leaking internals. Use `rel="noopener noreferrer"` for external new-tab links.

- For full-stack features, validate input on the server and enforce authentication and authorization on every protected operation, even when the client checks access. Rate-limit abuse-prone endpoints. Protect session credentials, enforce expiration and support revocation. Apply CSRF protection to state-changing requests that rely on automatically sent credentials.
- Consume single-use tokens, including password resets and email verification, atomically with the intended change. Use database transactions, uniqueness constraints and idempotency keys where concurrent requests, retries or replays could repeat an effect.
- Before fulfilling a payment, verify its status, amount, currency and order reference server-side with the provider. Authenticate webhooks using the provider’s verification procedure and deduplicate verified event IDs.

### Privacy and analytics

- Identify applicable privacy and consent requirements. Distinguish necessary cookies from optional tracking. When consent is required, initialize non-essential analytics, session recording and marketing tools only after the relevant opt-in. Support rejection, granular preferences where applicable and withdrawal that stops future tracking.
- Allowlist analytics event fields. Exclude sensitive information from events, recordings, URLs and logs. Mask sensitive fields or disable recording on sensitive screens.

## References and tools

- Apply the global engineering guidelines. Use installed skills relevant to the task. For TypeScript use `typescript-clean-code`, for Next.js use `next-best-practices`, and for Vitest use `vitest`. Review significant changes with `code-review`.
- For 3D work select the relevant Three.js skills for scene setup, React integration, interaction, animation or performance. Use shader and postprocessing skills only when those effects are in scope.
- For backend work match API, authentication, Node.js, Prisma and Postgres skills to the actual stack. Use Apify only for relevant data collection tasks.

- For a visual reference, inspect the live demo and original source. If needed, run the official demo in an external temporary directory. Respect licenses and match composition, typography, layers and intermediate motion states within the existing stack. Explain any fidelity limit.
- Use Awwwards for reference discovery, Context7 for version-specific documentation, shadcn for registry searches after checking local primitives, and Next DevTools for compatible running Next.js apps. Use `vercel-react-best-practices` for React, `web-design-guidelines` for UI review and the GSAP Skill for the effect in use. Use `security-best-practices` for a security review and `security-threat-model` for trust boundaries and mitigations. Reserve full tool diagnostics for environment work.
- Run browser MCPs headless by default. Use Playwright for interactions and saved screenshots, Chrome DevTools for console, network, performance and inline images. Keep demos, tool scratch files, logs, snapshots and traces outside the repository. With Playwright use `--output-dir` for automatic names and absolute external paths for explicit filenames. Use external paths for named Chrome logs. If Chrome denies external image writes, use an inline image or Playwright with existing sandbox permissions.

## MVP testing

- The homepage is under active redesign. During the MVP, add automated tests only when explicitly requested. Avoid locking in placeholder copy, styling, layout or temporary UI structure.
- Keep running the existing Vitest and Playwright checks. Investigate failures and update assertions only when an intentional change makes an expectation obsolete. Preserve meaningful coverage and pre-push checks.

## Acceptance

- Define observable outcomes. Run relevant configured lint, typecheck, tests and production checks. Check script side effects first and use documented dry runs for publishing or submission hooks. For documentation, check content, examples and links.
- Inspect UI changes on desktop, tablet, mobile and short viewports, plus 1920px and 2560px when relevant. Check overflow, clipping, shifts, focus, hover, pressed and touch states, reduced motion, JavaScript-free content and failure recovery. Inspect relevant console and network errors.
- Sample scroll scenes at 0%, 25%, 50%, 75% and 100% in both directions, after resize and with scrolling stopped. For performance work measure LCP, CLS and interaction latency on a representative production build. Use field INP data and Lighthouse where appropriate.
- Report what changed, checks completed and outstanding limits. Keep files and reports within the requested scope.
