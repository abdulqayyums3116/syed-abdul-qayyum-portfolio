# Syed Abdul Qayyum: portfolio

Personal site for Syed Abdul Qayyum, team lead, full stack developer and AI automation engineer.
Live at [abdulqayyum.site](https://abdulqayyum.site).

Built with Next.js (App Router), React 19, TypeScript and Tailwind CSS. Every page is a separate route and
is rendered to static HTML at build time; only the contact form runs on the server.

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Introduction, selected work, what I do, career snapshot |
| `/projects` | All work, grouped into AI automation, web development and UI/UX design |
| `/projects/[slug]` | One case study per project: the brief, what I built, results, screenshots and videos |
| `/experience` | Career timeline, education and resume download |
| `/about` | Bio, skills and tools, recognition |
| `/contact` | Contact form and direct details |

## Project structure

```
src/
  app/            Routes, metadata, sitemap, robots, share image
  components/
    ui/           Small building blocks: buttons, tags, sections, icons
    layout/       Header, footer, page header, contact band
    home/ projects/ experience/ about/ contact/   Page-specific components
  content/        All text and data: site details, projects, roles, skills, recognition
  lib/            SEO helpers and the contact form server action
  types/          Content types
public/           Images, compressed videos, certificates, resume
supabase/         Database migrations for the contact form
```

To change text, edit the files in `src/content`. To add a project, add an entry to `src/content/projects.ts`
and put its media in `public/work` or `public/media`; the project page, sitemap and SEO tags are generated from it.

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run typecheck
```

## Environment variables

| Name | Needed for |
| --- | --- |
| `MAKE_WEBHOOK_URL` | Contact form: each message is sent here (server only, never sent to the browser) |

Without it the site still works, and the form tells visitors to email instead.

## Contact form

Messages are handled by a server action (`src/lib/contact/actions.ts`) with validation, a honeypot and a light
rate limit, then sent as JSON to a Make.com custom webhook. The Make scenario emails you each new message.

Fields sent: `name`, `email`, `subject`, `message`, `submitted_at` (ISO, UTC), `submitted_at_pkt`
(Pakistan time), `page`, `source`.

The old Supabase table is no longer used by the site. If you keep the Supabase project, run
`supabase/migrations/20261218090000_lock_down_contact_messages.sql` once in its SQL editor so the old
messages can't be read through the public key.

## Deploy

Deploy on [Vercel](https://vercel.com) (or any host that runs Next.js): import the repository, add the
environment variables above, and point the `abdulqayyum.site` domain at it. The old `/messages` page now
redirects to the home page.
