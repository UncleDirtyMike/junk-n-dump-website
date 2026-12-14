# Finesse Gardens Ltd

Local React site for Finesse Gardens Ltd. Not published from this project.

## Run

```bash
npm install
npm run dev
```

The dev server listens on port 3000.

## Enquiry email

The form posts to `/api/enquiry`. The route reads `RESEND_API_KEY` on the server. Copy `.env.example` to `.env.local` and set:

- `RESEND_API_KEY`
- `RESEND_FROM` — a sender Resend has verified
- `ENQUIRY_TO` — defaults to `steph.finessegardens@gmail.com`
- `NEXT_PUBLIC_SITE_URL` — the real public origin, once a domain is chosen

If the key is missing or Resend rejects the send, the form shows the phone number and email.

## Content limits

No prices, hours, awards, insurance, or unlisted services. The Coates Street address is omitted. Photos with a visible face, mailbox number, or house number are not used.

## Fonts

Headings ask for Segoe Script first. That Microsoft font is not bundled. Great Vibes (SIL Open Font License) is the fallback script face. Body text uses Outfit (SIL Open Font License).

## Libraries

- Next.js and React
- Tailwind CSS
- Motion
- lucide-react icons
- Form and button styling follows shadcn/ui patterns, without copying a paid template
- Marquee and gradient text are small local components in the style of Magic UI landing effects
- The animated gradient background is original CSS, in the spirit of React Bits gradient sections. React Bits source is not vendored, because its licence adds a Commons Clause.
