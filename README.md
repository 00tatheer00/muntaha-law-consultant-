# Muntaha Law Consultants — website

The website of Muntaha Law Consultants (www.muntahalc.com), a pharmaceutical and regulatory law firm in Peshawar, Pakistan. Built with Next.js 16 (App Router), TypeScript and Tailwind CSS 4.

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, practice areas, founder, how we work, sectors, team, FAQ |
| `/about` | Founder profile, firm story, values, forums |
| `/practice-areas` | All five practice areas with services |
| `/practice-areas/[slug]` | Pharmaceutical, Nutraceuticals, Herbal, Homeopathic, DRAP: overview, services, inquiry form |
| `/team`, `/team/[slug]` | Team overview and individual profiles |
| `/contact` | Firm details, map, inquiry form, FAQ |
| `/disclaimer`, `/privacy` | Legal disclaimer and privacy notice |

Old links of the form `/practice/<slug>` redirect permanently to `/practice-areas/<slug>`. The site also serves `sitemap.xml`, `robots.txt`, per-page titles and descriptions, and `LegalService` structured data.

## Editing content

All firm details live in **`src/lib/site.ts`**: name, address, phone and WhatsApp, email, hours, LinkedIn, practice areas, team members, sectors and FAQs. Change them there and the whole site updates.

- **Team photos:** put an image in `public/team/` and set `photo: "/team/<file>.jpg"` on that member. Members without a photo show an initials monogram.
- **LinkedIn:** set `linkedin` in `firm` to show the link; it is hidden while empty.

## Contact form

The forms post to a Server Action (`src/app/actions.ts`) that validates input on the server and delivers each inquiry through at least one of:

1. **Supabase** (stores every inquiry):
   1. Run `supabase/migrations/20261209000000_create_inquiries.sql` in the Supabase SQL editor.
   2. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
   3. View inquiries under *Table Editor → inquiries*.
2. **Email via [Resend](https://resend.com)** (notifies the firm): set `RESEND_API_KEY`, `INQUIRY_FROM_EMAIL` (a sender on a verified domain) and optionally `INQUIRY_NOTIFY_EMAIL`.

If neither is configured, or delivery fails, the visitor is told that the message could not be sent and is shown the WhatsApp number and email instead. The form never reports success for a message that wasn't delivered. See `.env.example`.

## Development

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Deploy on Vercel (or any Node host): import the repository and add the environment variables above.
