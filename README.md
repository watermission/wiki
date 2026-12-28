# Water Mission Marketing Wiki

A static, responsive knowledge base built from Markdown. The five starting articles contain placeholder copy. Replace them before sharing the wiki.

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

The directory loads `/wiki.json` once. Fuse.js 6.4.6 runs locally with a 0.33 threshold and ignores match position. Relative weights are 5 for title, 3 for tags, 2 for categories and 1 for Markdown body. The vendored distribution in `public/vendor/` includes its copyright notice and Apache 2.0 license. Update it separately from npm and retest fuzzy matching.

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
| `/wiki/<slug>.md` | Original Markdown including frontmatter |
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

## Microsoft 365 sign-in test

The wiki is linked locally to Neon project `quiet-snow-08289317` on `production`. The standalone test uses the Neon Auth browser SDK and esbuild. It serves only the test page and a temporary in-memory bundle on loopback. It does not protect the static site or change the Eleventy server.

1. Use Node 26 and the credentials generated by Neon in `.env.local`. Run `npm run auth:callback` to get the public Microsoft redirect URI. Keep connection strings private.
2. In Microsoft Entra, register a single-tenant Web app under Water Mission. Use the exact URI from step 1. In Token configuration add the optional ID token claims `acct` and `xms_edov`. Coordinate app assignment with IT if only selected employees should have access.
3. In the Neon production branch's Auth settings, configure Microsoft using the Application (client) ID, Directory (tenant) ID and client secret value from Entra. Store the secret directly in Neon. Keep it out of the repository and browser. Add `http://localhost:8090` as a trusted origin for the test and remove it afterward if no longer needed.
4. Run `npm run auth:test`. Open http://localhost:8090 in a private window, confirm the signed-out state and sign in with Microsoft. This can create a production Neon Auth user. Confirm the session and email verification, reload to check persistence, then sign out and reload. Stop the test with Ctrl+C.
5. The test session is separate from the wiki login. Microsoft sign-in is not enabled in the wiki.

See [Neon Microsoft OAuth setup](https://neon.com/docs/auth/guides/setup-oauth) and [Microsoft app registration](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app).
