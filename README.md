# Water Mission Marketing Wiki

An Eleventy knowledge base with Markdown source articles and shared edits in Neon Postgres. The five starting articles contain placeholder copy. Replace them before sharing the wiki.

## Local development

Use Node 26 and the npm version bundled with it. The major version is recorded in both `.nvmrc` and `package.json`. The initial build used Node 26.5.0.

```sh
nvm install
nvm use
npm ci
npm start
```

**Running `npm start` or `npm run dev` forcibly stops any process it can kill on TCP port 8080**, including unrelated projects. It waits for the port to clear, starts Eleventy on that port and opens [localhost:8080](http://localhost:8080) in your default browser once the server is listening. This Linux workflow uses `fuser` (psmisc) and `xdg-open` (xdg-utils). Opening an HTML file directly will break root-relative assets and the JSON search request.

| Command | Purpose |
| --- | --- |
| `npm start` or `npm run dev` | Serve locally, watch templates, Markdown, CSS and JS, and refresh the browser |
| `npm run build` | Delete generated `_site/` and rebuild all pages and exports |
| `npm test` | Run a clean build and check article coverage, raw Markdown, sitemap, AI indexes and heading links with Node's test runner |

Keep source files outside `_site/`. Use a clean build after deleting or renaming articles to discard stale output. Restart the server after dependency or configuration changes.

## Write an article

Add one file directly under `src/wiki/`, for example `src/wiki/email-style.md`. Use a unique lowercase filename with hyphens. The filename determines the permanent URL, here `/wiki/email-style/`. Use YAML frontmatter and plain Markdown.

```md
---
title: Email style guide
categories: [Digital, Brand]
tags: [Email, Writing]
created: 2026-05-12
updated: 2026-06-01
---

Start with a short summary for the article directory.

## Subject lines

Write the guidance here.

### Examples

- Add an example.
```

- Supply a title, category and tag arrays, and a creation date. Omit `updated` until needed. Use YYYY-MM-DD dates. Sorting uses creation dates.
- Use consistent casing. Each distinct category and tag becomes a filter. There is no taxonomy registry.
- The layout supplies the H1 and breadcrumbs. H2 and H3 headings generate the table of contents. The first paragraph supplies up to 145 characters of preview text. Use plain text in headings and summaries.
- Related articles share at least one category or tag. The three highest overlap scores appear first, with alphabetical tie breaking.
- Put article images in `public/images/` and use Markdown such as `![Descriptive text](/images/example.jpg)`. Markdown content is processed without Nunjucks evaluation or raw HTML.

## Personal favorites

Select the star beside the pencil on an article to add or remove it. Open **Favorites** in the header to view your saved articles or remove them directly. On smaller screens the header shows the star alone.

Favorites require the runtime DATABASE_URL. The server creates `public.wiki_favorites` on first use and needs SELECT, INSERT and DELETE access. The key combines the authenticated Neon user ID and the article URL. Favorites are private to each account on that database branch and excluded from the wiki exports and MCP tools.

## Edit an existing article

1. Run `npm start` with `NEON_AUTH_BASE_URL` and the pooled `DATABASE_URL` for the same Neon branch in `.env.local`. Restart after changing branches. The Node deployment reads the same variables from its runtime environment. Never bundle credentials into client JavaScript.
2. Sign in with a verified Water Mission account. Open an article and choose **Edit article**. All users who can read the wiki can also edit existing articles through the website. MCP clients have read-only access.
3. Remove a label by clicking it. Choose a suggested category or tag, or enter a new one and press Enter. Each list supports up to 40 labels of 64 characters each.
4. Use Tiptap for headings, lists, quotes, links, bold, italic, undo and redo. Switch to **Edit Markdown** to edit source directly. Articles containing images, tables or strikethrough open in Markdown mode to preserve that content. Visual edits may normalize Markdown formatting. The title, URL and creation date stay fixed.
5. Choose **Save changes** to publish and reload. If a teammate saved a newer revision, copy your unsaved work before reloading. Cancel or Escape closes the editor after confirming unsaved changes.

### Where edits live

The server reads the Markdown build as a starting point. On first authenticated content access, the Neon serverless driver creates `public.wiki_revisions` if needed. The database role needs permission to create that table initially and read and insert revisions. Use the same database for all instances. Each save records the URL, revision, Markdown, categories, tags, authenticated user ID and timestamp. The URL and revision form a unique key to prevent lost updates. Keep this table private.

The newest revision takes precedence over the file's body and labels on every request. Edits survive builds and deployments against the same database. The website, raw Markdown download, directory, search, related articles, AI exports and MCP tools use the current revision on their next request. The disk files under `src/wiki/` and `_site/` do not change. New articles still start as Markdown files. Renaming a file changes the key. Avoid reusing an old slug without checking its revision history.

Without DATABASE_URL the served site uses its read-only Markdown build. With an unavailable configured database, article requests fail instead of serving stale data. Revisions belong to the selected Neon branch. Before deleting or expiring a test branch, download any edits you need through **View Markdown** and preserve them in the corresponding source files or migrate the revisions.

The build bundles Tiptap StarterKit and mdast-util-to-markdown from `scripts/editor/` with esbuild. Nunjucks uses the same article and directory partials at build and request time. Markdown-it renders content with raw HTML disabled. The test suite runs the editor bundle in jsdom and exercises the SQL on a disposable PGlite database.

## Stack and project structure

| Location | Responsibility |
| --- | --- |
| `eleventy.config.js` | Eleventy 3 configuration, Markdown-it 14 rendering, heading IDs, article collection, filters, PostCSS build hook, watched assets and exports |
| `src/index.njk` | Server-rendered directory, search form and sorting |
| `src/_includes/layouts/` | Shared Nunjucks shell and article layout |
| `src/_includes/partials/` | Form controls and SVG icon macro |
| `src/wiki/wiki.json` | Eleventy directory data that assigns the article layout |
| `src/assets/css/app.css` | PostCSS 8 entry point. postcss-import resolves partials before Tailwind CSS 3 emits utilities |
| `tailwind.config.cjs` | Nunjucks scanning and empty default color palette. Use complete utility names in templates |
| `src/assets/css/chrome/`, `blocks/` | Shared foundations and wiki components. Use BEM classes such as `.card__icon` and `.card--featured`. Import new partials in app.css before the Tailwind directive |
| `src/assets/js/chrome/`, `blocks/` | Browser JavaScript organized by shared behavior and page features. Eleventy watches and copies the tree to `/js/`. Reference new scripts from the relevant template |
| `public/` | Static assets copied to the site root, including fonts, logos and the local search library |
| `package-lock.json` | Reproducible npm dependency versions, including PostCSS selector parsing |

The project follows the asset and include structure of `/var/www/wm_site_11ty`. Its Water Mission Gotham WOFF2 files and SVG logos are copied locally. Two non-palette blues in the color logo were mapped to the supplied blue and light blue. Keep brand assets within their licensed use. All site colors are defined in `chrome/base.css`. Theme variables switch between palette entries. The header toggle saves an override under `wiki-theme` in local storage. Clear that key and reload to follow system changes again.

## Search and navigation

The directory loads `/wiki.json` once. Fuse.js 6.4.6 runs locally with a 0.33 threshold and ignores match position. Relative weights are 5 for title, 3 for tags, 2 for categories and 1 for Markdown body. Eleventy copies `vendor/fuse.cjs` to `/vendor/fuse.min.js` so Node and the browser share a build. See `public/vendor/LICENSE.txt`. Update it separately from npm and retest fuzzy matching.

The initial order is A–Z. Searching defaults to relevance. Visitors can choose alphabetical or chronological order in either direction. Multiple choices within a group match any selected value. Articles must match both groups and the search when supplied. Share a filtered view with a URL like `/?q=email&categories=Digital&tags=Writing&sort=new`. Repeat keys for multiple values. The directory and articles remain readable without client JavaScript.

## Publishing and AI access

Build for a host serving the domain root. Replace the sample origin and run the Node server behind HTTPS. Keep the build directory private.

```sh
SITE_URL=https://wiki.example.org npm run build
```

`SITE_URL` defaults to `http://localhost:8080`. It supplies absolute URLs in generated text files and the sitemap. Hosting is provider-independent. Use the protected Node server described below.

| Path | Contents |
| --- | --- |
| `/llms.txt` | Article summaries and absolute Markdown links |
| `/llms-full.txt` | All article bodies, metadata and source page URLs |
| `/wiki/<slug>.md` | Current Markdown including frontmatter |
| `/wiki.json` | Sorted article records with metadata, relative URLs, excerpt, Markdown body and heading list |
| `/sitemap.xml` | Homepage and canonical HTML article URLs |

**Every article is included in the exports.** Anyone able to fetch the index can read the full wiki. For internal use, protect the entire deployment at the host, including JSON, Markdown, text files and assets. Grant approved AI clients the same access. Avoid placing secrets or unpublished drafts in the source article directory.

## Neon Auth (managed Better Auth)
 
For an existing account, enable email authentication and email codes in Neon. Run `npm run auth:account` in an interactive terminal to set or reset the wiki password using a code sent to your work inbox. If the account still needs verification, run `npm run auth:account -- --verify` for a separate verification code. Both commands target the Neon branch configured in `.env.local`. Keep passwords and codes private.

The wiki uses the official `createAuthServer` API from `@neon/auth/server`. Each request has its own cookie context. Neon manages users, passwords, and sessions. The server calls `signIn.email`, `getSession`, and `signOut`. It keeps only the session token in the browser and discards the optional signed session cache, so the SDK signing key can be generated at process startup. No standalone Better Auth server, schema migrations or database credentials are required for this flow.

Both servers use `scripts/neon-auth.mjs` to protect wiki pages, raw Markdown, search and exports. The sign-in page and its static assets are public. The former shared login and `.env.basic` are unused.

1. Enable email and password in the project's Neon Auth settings. Use an existing verified @watermission.org account with a password on the linked branch. The wiki has no public registration form. Manage accounts and password recovery in Neon.
2. Local development reads `NEON_AUTH_BASE_URL` from `.env.local`. Set the same variable in the production runtime. Set `SITE_URL` to the exact external HTTPS origin for both build and runtime. Register that trusted origin in Neon and allow http://localhost:8080 for development.
3. Run `npm start` locally. For production run `npm ci`, `npm run build` and `npm run serve` behind HTTPS. The Node server defaults to 127.0.0.1:8080 and supports HOST and PORT. Forward cookies and Origin and bypass shared caching. Never expose _site directly or run the development server publicly.
4. Open /wiki.json in a signed-out client and verify that no content is returned. Visit an article, sign in and confirm you return to the article. Sign out and check the article and index again.

The login form posts to the wiki server, which submits credentials to Neon over HTTPS. It stores the signed session token in an HTTP-only browser session cookie with SameSite=Lax and Secure on HTTPS. Every protected request checks Neon get-session and the verified email domain. Sign-out clears the cookie and calls Neon sign-out. A missing configuration or Neon outage blocks access. Tests use simulated Neon responses.

## Read-only MCP experiment

Git and Neon have independent branches. Check both with `git branch --show-current` and `neon status --current-branch`. Keep this experiment on `mcp`. The development branch expires under the seven-day policy in neon.ts. Restart Node after each Neon checkout.

1. With Node 26 and the Neon CLI signed in, run `npm run mcp:setup` once. This writes OAuth settings only on the wiki project's Neon branch named mcp. It sets the localhost sign-in, consent and MCP URLs and enables client ID metadata documents. Localhost must be allowed in the branch's trusted origins.
2. Run `npm start`. In a second terminal run `npm run mcp:check` to check the HTTP challenge, issuer and OAuth discovery. The check does not sign in or fetch articles.
3. Run `npm run mcp:try` locally. This creates or reuses a public OAuth client named Marketing Wiki local MCP test on the mcp branch, opens a browser for consent and listens on 127.0.0.1:8091 for five minutes at most. It uses PKCE and keeps tokens in memory. Sign in and approve the test client. Look for the search and article retrieval checks in your terminal. Supply another query with `npm run mcp:try -- "article title"`.
4. For another client, use an OAuth-capable MCP client with Streamable HTTP at `http://localhost:8080/mcp`. Request `openid email` and send the exact resource URL at authorization and token exchange. Use a client supporting CIMD or a pre-registered OAuth client with an exact callback URL. Keep consent enabled. The login and consent pages require a signed request initiated by the client.
5. Approve the request with a verified Water Mission account on the test branch. Call `search` with `{"query":"brand guidelines"}` and `fetch` with `{"id":"brand-guidelines"}`. Verify that denying consent and signing in with an unauthorized account do not grant access.

The Node and Eleventy servers use the same stateless JSON implementation in `scripts/mcp.mjs`. It supports initialization, notifications, ping, tools/list and tools/call. No streaming, writes or browser cross-origin access. A wiki login cookie grants no MCP access. The server validates EdDSA access tokens with jose against branch JWKS, checks the exact issuer, audience, expiry and scopes, then checks subject and verified email at Neon userinfo. OAuth pages use the bundled Neon browser SDK. No client secret is embedded. The metadata and OAuth UI are public. Tools read the index with saved revisions on each call and only return matches or an exact article ID.

The MCP also offers `site_search` and `site_fetch` for public pages on `watermission.org` and `brand.watermission.org`. It follows same-domain HTML links starting from each homepage, indexes up to 150 pages, and caches the result in memory for six hours. Search results include the source domain and canonical URL. This crawl is public-only and does not access authenticated SharePoint files. If either site changes its navigation or blocks server requests, those pages may not appear until the crawler is adjusted.

### Temporary tunnel test with ChatGPT

With the Neon CLI signed in, cloudflared installed, and local OAuth already tested, run `npm run mcp:cloudflare`. This builds the wiki and opens a separate loopback listener on an available port. No running development server is required. The command checks for the localhost OAuth configuration on the mcp branch, starts a Quick Tunnel, verifies its HTTPS discovery responses and temporarily changes that branch's trusted origin, login page, consent page and resource. Local MCP authorization is paused while these settings are active.

If local DNS fails for 15 seconds, the script checks the public tunnel hostname once using Cloudflare DNS over HTTPS. This comparison only helps diagnose the failure. The normal HTTPS checks must still pass before Neon changes.

If Quick Tunnel DNS keeps failing, stop the command and optionally run `npm run mcp:ngrok` with an authenticated ngrok v3 client. This sends MCP and OAuth traffic through ngrok instead, disables local request inspection and accepts only assigned ngrok-free.dev or ngrok-free.app hosts. The same access checks and cleanup apply. A browser warning may appear on the free plan. Verify the hostname before continuing.

Copy the **ChatGPT Server URL** printed after verification. In ChatGPT add a custom MCP server, select Server URL, paste the full URL including /mcp, and use OAuth. Choose client ID metadata documents if prompted and request `openid email`. Approve only the expected client. Ask ChatGPT to search for brand guidelines and fetch the matching article. The authorized client can read the full wiki through the tools. Direct wiki pages, edits and exports are blocked on this temporary host, so links back to article pages will not open there.

Keep the terminal open. Press Ctrl+C once and wait for cleanup confirmation. If interrupted or cleanup fails, use the recovery command printed at startup, `npm run mcp:restore -- https://YOUR-HOST.trycloudflare.com`, with the exact temporary origin and no /mcp suffix. Verify the branch is back on localhost with `npm run mcp:check` while the local wiki runs. Remove the temporary ChatGPT connection when done. Each Quick Tunnel has a new hostname.

### Hosted HTTPS trial

Use a private staging deployment with an HTTPS origin you control. The public MCP URL is the origin plus `/mcp`. Keep the development server local. The supplied Dockerfile builds the wiki in Node 26 and runs the authenticated Node server as an unprivileged user. For a native Node host, build with `npm ci && npm run build` and start with `npm run serve`. Set HOST to 0.0.0.0 on managed hosts that require binding all interfaces.

- Set SITE_URL to the exact HTTPS origin at build and runtime (Docker build argument SITE_URL and runtime environment variable). Set NEON_AUTH_BASE_URL at runtime from the local mcp branch. For shared edits, also set DATABASE_URL from the same branch as a private runtime variable. Never deploy the whole .env file or CLI credentials.
- Forward Authorization and Cookie headers, preserve Origin, disable shared caching, and use `/.well-known/oauth-protected-resource/mcp` for an unauthenticated health check.
- From the local mcp checkout, run the following with your actual origin. Setup checks the challenge, branch metadata and protected exports before adding the trusted origin and updating the test branch OAuth settings. The new resource replaces localhost on this branch.

```sh
ORIGIN=https://wiki-staging.example.org
npm run mcp:setup -- "$ORIGIN"
npm run mcp:check -- "$ORIGIN"
```

In ChatGPT select Server URL, use the HTTPS URL ending in /mcp, select OAuth and request `openid email`. Use client ID metadata documents if offered. Test search and fetch with dummy articles before sharing.

To switch back, run `npm run mcp:setup` without arguments and restart the local server. Remove any temporary origin added for the test from the branch's Neon trusted domains before releasing the hostname.

## Microsoft 365 sign-in test

The Microsoft test requires Neon project `quiet-snow-08289317` on `production`. The standalone test uses the Neon Auth browser SDK and esbuild. It serves only the test page and a temporary in-memory bundle on loopback. It does not protect the static site or change the Eleventy server.

1. Use Node 26 and the credentials generated by Neon in `.env.local`. Run `npm run auth:callback` to get the public Microsoft redirect URI. Keep connection strings private.
2. In Microsoft Entra, register a single-tenant Web app under Water Mission. Use the exact URI from step 1. In Token configuration add the optional ID token claims `acct` and `xms_edov`. Coordinate app assignment with IT if only selected employees should have access.
3. In the Neon production branch's Auth settings, configure Microsoft using the Application (client) ID, Directory (tenant) ID and client secret value from Entra. Store the secret directly in Neon. Keep it out of the repository and browser. Add `http://localhost:8090` as a trusted origin for the test and remove it afterward if no longer needed.
4. Run `npm run auth:test`. Open http://localhost:8090 in a private window, confirm the signed-out state and sign in with Microsoft. This can create a production Neon Auth user. Confirm the session and email verification, reload to check persistence, then sign out and reload. Stop the test with Ctrl+C.
5. The test session is separate from the wiki login. Microsoft sign-in is not enabled in the wiki.

See [Neon Microsoft OAuth setup](https://neon.com/docs/auth/guides/setup-oauth) and [Microsoft app registration](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app).
