# Nekora Monster

Nekora Monster sells anime figures. Buyers contact the seller through WhatsApp or Telegram. The catalog has no cart, checkout, online payment, order processing, buyer registration or customer accounts. Preserve the [Sakura themes](DESIGN.md).

## Editing the catalog

The [Payload admin](src/payload.config.ts) uses the official Russian interface. The [storefront](src/shared/i18n/routing.ts) supports RU, RO and EN. Its interface strings live in `messages`.

1. In `/admin`, choose **Товары → Создать**. Enter the Russian name, price if known, availability, optional series and a stable slug under **Адрес страницы**. Use lowercase ASCII letters, digits and hyphens. Expand **Артикул, скидка и характеристики** for the optional unique SKU, previous price, dimensions, material and specifications.
2. Enter the short and rich Russian descriptions as needed. Expand **Румынский перевод** or **Английский перевод** to add optional translations. The same form holds all three languages.
3. Choose a cover and add gallery items if needed. Edit translated captions and specifications in their own rows. Edit image descriptions on the media file. All languages share the slug, price, availability, series, SKU, files and gallery order.
4. Choose **Сохранить черновик** or **Опубликовать** once for the whole product. Publication requires a nonblank Russian name, availability, slug and cover. Creating a separate series or uploading a new file uses its own Payload dialog.

- **Series** groups figures by franchise or universe, for example Jujutsu Kaisen or Monster Hunter. This public dictionary is optional. Sellers do not need to create a category.
- **MDL** is the only currency. The [site configuration](src/shared/config/site.ts) supplies it to Payload, the storefront and structured data. Enter a number with at most two decimal places, displayed identically in all languages, e.g. `1500 MDL`. Zero means `0 MDL`. Leave unknown prices blank. An original price must exceed the current price. There is no conversion.
- **Media** holds a required cover and up to 12 additional ordered images or videos per product. A video can have an image poster. The gallery uses native controls, starts muted and pauses playback on slide changes. Supply accessible video content, including captions for speech. Only administrators can browse uploads. Public CDN links remain readable after unpublishing.
- **Users** contains administrators only. Open the account icon to change the password or theme. Use the navigation menu to sign out. The current installation supports a single administrator through the unique fixed admin value. Membership in `users` is sufficient for `isAdmin`. There are no other roles. Public readers cannot access users, versions or drafts.

## Publication and discovery

Missing RO or EN content falls back to RU field by field on the storefront. The shop never infers readiness from a slug or a manual flag.

A translated product is eligible for indexing when it has its own nonblank title and a translation for every nonempty Russian description field. Empty rich-text paragraphs do not count. A fallback page stays usable, has `noindex`, points its canonical to RU and is excluded from hreflang and the sitemap. Review translation quality before publication since field presence cannot verify the language.

RU has no URL prefix. Use `/products`, `/ro/products`, `/en/products` and their shared slug paths. Pagination uses `?page=2` onwards. Missing, malformed, repeated or out-of-bound page parameters resolve to page one. The accepted range is 1–10,000 to bound database offsets. A valid page beyond the results shows a missing page. Pagination preserves other query parameters. Canonicals retain only the page number when needed.

The [storefront](src/catalog/seo.ts) generates titles from product names, descriptions from the summary, plain text of the rich description or name, and social images from the cover. No separate SEO entry is needed. Open Graph and Twitter use absolute images. Product and BreadcrumbList JSON-LD use localized URLs. Emit a priced Offer only for confirmed stock, out-of-stock and preorder states. Omit the Offer for `on_request` and missing prices.

Keep [indexing disabled](src/shared/seo/default-metadata.ts) until launch approval. Until then the sitemap is empty. At launch it lists the home page, catalog and published products in eligible languages. The RU URL is x-default. The sitemap and page metadata use the same translation rules. Check missing pages for noindex and a recovery link. Next.js streaming can send HTTP 200 before a missing page resolves.

## Local development and storage

Follow [project settings](AGENTS.md#project-settings). Set the server variables validated in [payload.config.ts](src/payload.config.ts). For local experiments point both database URLs at the same isolated PostgreSQL database and use a separate test bucket. Never use the working Neon or R2 data for fixtures.

Check `pnpm payload migrate:status`. For schema changes use `pnpm db:create name`, review the generated SQL and type-only imports, then apply approved migrations with `pnpm db:migrate`. This also regenerates the types and import map. Use `pnpm admin:setup` only for first registration on an empty installation. Restart with `pnpm dev` for normal work.

There is no seed command or automatic fixture import. Use only an isolated development database and bucket for sample data. Keep samples in drafts. Any future seed must be explicitly invoked, refuse production targets and skip existing slugs and SKUs.

Apply the [inline translations migration](src/migrations/20261226_100418_inline_translations.ts) before serving the new code. Back up the database and pause writes during the switch. It copies Russian fields to the document root and Romanian and English fields to `ro` and `en`, including version history, row translations, series and media. Series require a Russian title. Automatic rollback is disabled to prevent lost edits. Recover from the backup with the previous code.

The REST and Local API response shape changes. Read `title`, `ro.title` and `en.title` from the same document. Remove Payload locale parameters and references to `meta` in consumers. Storefront URLs stay the same.

The migration leaves the legacy locale and category tables, category references, SEO image references and localized version flags in place. The generated snapshot describes the active Payload schema only. The old tables are no longer maintained and cannot serve as a backup. Check for manual SEO values and category data before switching databases. Physical removal requires separate approval.

The S3 adapter sends uploads through the app to Cloudflare R2. Payload validates file types and enforces 32 MiB per upload. Sharp generates 480 and 1200 pixel image variants without enlarging smaller images. Old images can use their originals. MP4 and WebM are served as uploaded. Verify CDN content types and byte ranges before launch. Check the hosting provider's request size limit. [Vercel Functions](https://vercel.com/docs/functions/limitations) default to 4.5 MB. Larger uploads need a suitable host or a separately reviewed direct-upload flow with validation and bucket CORS.
