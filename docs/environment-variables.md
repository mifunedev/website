# Environment variables

This is the canonical environment-variable reference for the Mifune website.
The tracked template is `.example.env` and keeps current site dependencies
active first, with optional integrations commented at the bottom.

Copy it to `.env.local` for local development or configure the same values in
the deployment provider's secret store:

```bash
cp .example.env .env.local
```

Never commit `.env.local` or real credentials.

## Required configuration

| Variable | Configuration |
|---|---|
| `AIRTABLE_API_KEY` | Airtable personal access token used by the contact form. The current route writes to the `Contacts` table in the configured base. |
| `BREVO_API_KEY` | Brevo API key used by the newsletter subscription route. |
| `NEXT_PUBLIC_NODE_ENV` | Current public runtime mode; keep `production` for deployed builds. |
| `NEXT_PUBLIC_SITE_URL` | Canonical public origin used for metadata and absolute links. Use `https://mifune.dev` in production. |

Create the Airtable token with write access to the website's Contacts table.
Create the Brevo key in the Brevo API console with permission to manage
contacts. These credentials are server-side only; do not expose them through
`NEXT_PUBLIC_*` variables.

## Package install configuration

| Variable | Configuration |
|---|---|
| `NODE_AUTH_TOKEN` | GitHub token with the `read:packages` scope. `npm install` and `npm ci` need it to get the private `@mifunedev/pricing` package from GitHub Packages. The repository `.npmrc` reads it. |

Set `NODE_AUTH_TOKEN` in your shell before you install packages. The site does
not read it at runtime. CI sets it from `GITHUB_TOKEN`. The Vercel project sets
it for Production builds.

## Optional configuration

These variables have safe defaults or enable nonessential integrations. Keep
them commented unless the feature is configured:

```dotenv
# NEXT_PUBLIC_GA_ID=
# NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
# YOUTUBE_CHANNEL_ID=
# DEMOS_PLAYLIST_URL=
```

In production, `NEXT_PUBLIC_GA_ID` shows the cookie consent banner. Google
Analytics loads only after the visitor accepts. The Google site
verification value enables Search Console verification. `YOUTUBE_CHANNEL_ID`
enables the optional YouTube feed; without it, the site simply shows no feed.

`DEMOS_PLAYLIST_URL` sets the playlist that the **Watch on YouTube** link on
the homepage opens:

| Value | Result |
|---|---|
| Not set | The link opens the default playlist in `src/config/demos.ts`. |
| Empty | The homepage shows no playlist link. |
| A YouTube playlist URL | The link opens that playlist. |
| Any other value | The build fails and prints the accepted form and the received value. |

The accepted form is `https://www.youtube.com/playlist?list=<id>`. You can also
paste a share link such as `https://youtube.com/playlist?list=<id>&si=<value>`.
The site keeps only the `list` value and links to the accepted form.

Keep the line commented to use the default. An uncommented
`DEMOS_PLAYLIST_URL=` line with no value hides the link.

The variable is server-side and needs no `NEXT_PUBLIC_` prefix. The build
prerenders the homepage, and the server renders it again about once an hour.
Both renders read the variable. On Vercel, a deployment keeps the values that it
was created with, so redeploy the site after you change the value. An invalid
value fails each build until you correct it. During that time, the live site
stays on its last good build.
