# ENOCITE website

The `enocite-web/` project is an isolated Next.js landing-page template. It
does not replace or migrate the existing legacy site.

## Legacy site inventory

The referenced `StrongNationDev/NotablePath` repository contains static HTML
pages for the homepage, services, About, agency, research, Insights and AfD,
with shared and page-specific CSS and JavaScript. It also contains image and
logo assets, an admin page, a client workspace, Supabase-related scripts and
SQL, a payment directory with a callback page, and separate AfD payment files.

The legacy homepage includes consultation and visitor-tracking integrations.
Their credentials/configuration were not copied into this project. The legacy
repository and payment files were not modified; payment functionality is
intentionally outside this landing-page milestone and remains a template for
the business to decide on later.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

Run a production build with `npm run build`, then serve it with `npm start`.

## Configuration and integration notes

- Set `SITE_URL` to the confirmed production origin only after the domain is
  acquired. With no `SITE_URL`, the page emits no canonical production URL,
  disallows indexing via `robots.txt`, and does not expose a preview URL as
  the permanent canonical.
- Set `CONTACT_EMAIL` only when a business email address is confirmed; no
  physical address is configured.
- The consultation form performs browser-side validation but is not connected
  to an email service or backend. It does not transmit or store form data.
  Connect a reviewed endpoint before enabling real enquiries.
- Privacy and terms content are marked as pending; prepare those documents
  before collecting personal information.
- No payment, admin, authentication, workspace, database or API functionality
  is included in this project.
