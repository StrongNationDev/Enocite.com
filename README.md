# ENOCITE website

The `enocite-web/` project is an isolated Next.js website with a homepage,
service directory, individual service pages, information and policy pages,
and contact route. It does not replace or migrate the existing legacy site.

## Legacy site inventory

The referenced `StrongNationDev/NotablePath` repository contains static HTML
pages for the homepage, services, About, agency, research, Insights and AfD,
with shared and page-specific CSS and JavaScript. It also contains image and
logo assets, an admin page, a client workspace, Supabase-related scripts and
SQL, a payment directory with a callback page, and separate AfD payment files.

The legacy homepage includes consultation and visitor-tracking integrations.
Their credentials/configuration were not copied into this project. The legacy
repository and payment files were not modified; payment functionality is
intentionally outside this website milestone and remains a template for the
business to decide on later.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

Run a production build with `npm run build`, then serve it with `npm start`.

## Service pages

- `/services/` lists article editing, article creation, notability assessment,
  draft review, article improvement, deletion consultation and source research.
- Each service has a dedicated page under `/services/`; service enquiry links
  use `/contact/?service=<service-slug>` to preselect the requested service.
- The contact form posts to `/api/enquiries/`. The server validates all values,
  checks the request origin, applies a low-cost honeypot and in-memory
  per-address rate limit, and sends an internal notification and client
  acknowledgement through Resend. The server confirms success only when both
  messages are accepted by the email provider.
- Enquiry details are not stored in an application database. The internal
  notification is delivered to the configured inbox, and Resend and the
  hosting provider may process message or request data under their own
  settings. The rate limit is per running server instance and is not a
  substitute for a managed abuse-prevention service.

## Information and policy pages

- `/about/`, `/our-approach/`, `/editorial-standards/`, `/how-it-works/` and
  `/transparency/` explain ENOCITE's role, editorial principles and client
  process.
- `/privacy-policy/` and `/terms-of-service/` are conservative initial drafts.
  Both are explicitly marked for owner and legal review; confirm the actual
  contracting party, contact, hosting practices, retention, jurisdiction and
  commercial terms before publication or collection of personal information.

## Insights publishing

- The Insights directory is `/insights/`; article routes use
  `/insights/<slug>/`. Article source files live in `content/insights/` as
  Markdown with YAML frontmatter. There is no external CMS.
- To add an article, create a `.md` file whose filename matches its lowercase,
  hyphenated `slug`. Include `title`, `description`, `status`, `featured`,
  `order`, one or more valid `categories`, `services`, `related`, official
  `references`, and a `reviewNote` while it is a draft. Article body headings
  use Markdown `##` and `###`; the renderer generates the accessible table of
  contents for longer articles.
- Drafts have no publication or update dates, are marked unpublished, use
  `noindex`, and are omitted from the sitemap. Before publishing, complete the
  required expert review, change `status` to `published`, remove `reviewNote`,
  and set the real `publishedAt` date (`YYYY-MM-DD`). Set `updatedAt` only
  after a substantive update. An author may be added only with a verified
  name and `verified: true`; no author or reviewer is inferred.
- Reading time is estimated from article word count. Categories and service
  slugs are validated during build; articles cite official English Wikipedia
  or Wikimedia Foundation pages and explicitly identify the source type.
- The initial five drafts all require editorial verification before
  publication, especially a current check of policy status and process details.

## Configuration and integration notes

- `SITE_URL` defaults to `https://enocite.com` and can be overridden with the
  canonical production origin. Canonical, Open Graph, social-preview,
  structured-data and sitemap URLs use this value; Vercel preview deployments
  are excluded from indexing by `robots.txt` and page metadata.
- The supplied `public/images/brand/original-enocite-logo.svg` is used in the
  header, footer and Organization structured data. The App Router's
  `app/favicon.ico`, `app/icon.svg` and `app/apple-icon.png` match the supplied
  brand-directory favicon, SVG and PNG assets byte-for-byte; Next.js discovers
  them automatically. Other logo variants remain untouched in the asset
  directory.
- DM Sans and DM Serif Display are self-hosted and loaded with `next/font` to
  avoid runtime font requests and reduce layout shifts.
- The official contact channels are `reachout@enocite.com` and the two
  WhatsApp links shown on the contact page and footer. No phone-call number or
  office address is configured.
- Privacy and terms content must be reviewed and completed before collecting
  personal information or relying on the terms for paid engagements. Confirm
  the data controller, privacy contact, retention schedule, lawful basis,
  provider data locations, and applicable user-rights process.
- No payment, admin, authentication, workspace, database or API functionality
  is included in this project beyond the enquiry email endpoint.

## Enquiry email configuration

Copy `.env.example` to `.env.local` for local work and fill in the values:

- `RESEND_API_KEY`: a server-only Resend API key. Never use a `NEXT_PUBLIC_`
  prefix.
- `ENQUIRY_TO_EMAIL`: set exactly to `reachout@enocite.com`; the API rejects
  another destination to prevent misrouting enquiries.
- `ENQUIRY_FROM_EMAIL`: an email address on a sending domain verified in
  Resend. It is the ENOCITE sender, never the client's address.
- `SITE_URL`: optional canonical site origin.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: optional GA4 web-stream measurement ID
  (`G-...`). It is public configuration, not a secret. GA is disabled unless
  this valid ID exists; Vercel Preview deployments never load the tag.
- `GOOGLE_SITE_VERIFICATION`: optional Search Console HTML verification token
  for a URL-prefix property. A Domain property should be verified with DNS.
- `BING_SITE_VERIFICATION`: optional Bing Webmaster Tools `msvalidate.01`
  meta-verification value.

For Vercel, add `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and
`ENQUIRY_FROM_EMAIL` under **Project → Settings → Environment Variables** for
the desired environments, then redeploy. Keep the API key server-only. The
site uses Resend's HTTP API directly; it has no competing email integration
or provider SDK dependency. Owner setup:

1. Create a Resend account and add a domain that ENOCITE controls.
2. Add the exact SPF/DKIM DNS records Resend provides; wait for its dashboard
   to show the domain as verified. Do not guess or substitute DNS values.
3. Create a server-side API key with email-sending access. Keep it out of
   `NEXT_PUBLIC_*` variables, source files and client code.
4. Set `ENQUIRY_TO_EMAIL=reachout@enocite.com` and set
   `ENQUIRY_FROM_EMAIL` to an address Resend confirms is an authorized sender.
   The receiving address is not automatically authorized as a sender.
5. Add the three variables to Vercel Production and redeploy. Submit a safe
   test enquiry from an owner-controlled mailbox; verify the notification
   arrived at `reachout@enocite.com`, inspect its content and UTC timestamp,
   and confirm Reply-To is the test sender. Do not claim delivery before this
   check succeeds.

The destination is enforced in the API: a missing or different
`ENQUIRY_TO_EMAIL` prevents sending. Do not enable real enquiries until the
sender is verified, the destination inbox is monitored, the privacy notice is
reviewed, and the end-to-end test is accepted and checked in the mailbox.

The endpoint has no mock-success mode: if the email service is unconfigured or
rejects either message, it reports failure and does not show a success state.
The internal notification includes the enquiry fields and server submission
time in UTC; it uses the client's address as `Reply-To`, not as the sender.
Validation and spam rejection can be tested without sending email. No Supabase
or other enquiry database is configured or required.

## Analytics and webmaster tools

### Google Analytics 4

1. In Google Analytics, create a GA4 property and a Web data stream for
   `https://enocite.com/`. Copy its actual `G-...` Measurement ID.
2. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in `.env.local` for local checks and in
   Vercel **Project → Settings → Environment Variables** for Production. Do not
   add a fabricated ID. Redeploy after changing this build-time variable.
3. Optional analytics is off until a visitor chooses **Allow analytics**.
   **Decline optional analytics** prevents the tag from loading. The footer's
   Analytics preferences control reopens the choice. The GA tag is disabled
   on Vercel Preview deployments.
4. The integration sends one manual `page_view` per client-side pathname with
   automatic page views disabled in code. In the GA4 Web stream, disable
   automatic page-view measurement, including page changes based on browser
   history, to prevent the stream's Enhanced Measurement from duplicating
   these events.
5. Events: `consultation_cta_click`, `service_enquiry_cta_click`,
   `enquiry_form_start`, `generate_lead`, `email_link_click`,
   `phone_link_click`, and `service_navigation`. Only `generate_lead` after
   server-confirmed email delivery is a lead event; mark it as a key event in
   GA4 after setup. Event parameters contain page path/title and an allowlisted
   service slug, never enquiry values, names, email addresses, or query strings.
   Phone click tracking is ready for `tel:` links, but no phone number is
   currently configured.

### Google Search Console

1. Add `enocite.com` as a **Domain property** in Search Console.
2. Copy the DNS TXT verification record Google gives you into the DNS provider
   that manages `enocite.com`. Do not replace existing DNS records. Wait for
   DNS propagation, then click Verify in Search Console. This account/DNS step
   has not been completed by this code change.
3. Submit `https://enocite.com/sitemap.xml` under Sitemaps. The sitemap
   contains public pages and published Insights articles, not unpublished
   article drafts.
4. Use URL Inspection on the homepage, `/services/`, each important service
   page, `/insights/`, and any article after publication. Check the selected
   canonical and request indexing only for reviewed, public pages.
5. Review Indexing/Page indexing and Crawl stats for excluded pages, crawl
   errors and sitemap discovery. Draft Insights pages intentionally use
   `noindex`; do not request their indexing until they are reviewed and
   published.
6. Use Performance → Search results for clicks, impressions, average position,
   CTR, queries and landing pages. No Search Console data or ownership status
   is available to this project.

`GOOGLE_SITE_VERIFICATION` adds the Google HTML verification meta token for a
URL-prefix property if needed; it is not a substitute for DNS verification of
the Domain property. If using the URL-prefix meta method, add the token as
`GOOGLE_SITE_VERIFICATION` in the Vercel Production environment and redeploy
before completing verification.

### Bing Webmaster Tools

Add `https://enocite.com/` in Bing Webmaster Tools. Verify ownership with the
method Bing provides (DNS is preferred; its HTML meta value can be configured
with `BING_SITE_VERIFICATION` in Vercel Production followed by a redeploy),
then submit `https://enocite.com/sitemap.xml`.
Use URL inspection/indexing tools for important public routes and review
Search Performance reports for clicks, impressions, query terms and pages.
Account verification and sitemap submission remain manual.

### Reporting and production-domain checks

Use Search Console for organic clicks, impressions, average position, CTR,
queries, indexed pages and landing pages. Use GA4 Traffic acquisition and
Landing page reports for consented visits and event counts. Compare
`generate_lead` with sessions on service routes to calculate an observed
service-page conversion rate; segment Insights article traffic separately.
Record reporting period, property/filter, landing page, service and event
counts in the business's reporting workflow. This repository contains no
analytics history and makes no performance estimates.

Before launch, set Vercel Production `SITE_URL=https://enocite.com`, connect
the domain and confirm HTTPS. Check that the chosen canonical host is
consistent and that HTTP and any alternate `www` host redirect to
`https://enocite.com/`; verify canonical tags, `robots.txt`, and
`/sitemap.xml` on that production hostname. Vercel Preview pages are marked
`noindex`, disallowed in their robots response and excluded from GA tracking.
