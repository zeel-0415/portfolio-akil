# Akil Pathan — Full-Stack Developer Portfolio

A hiring-focused portfolio for Akil Pathan, a Mumbai-based full-stack developer working with Laravel, React.js, MySQL, e-commerce systems, and API integrations.

Live site: [portfolio-akil.vercel.app](https://portfolio-akil.vercel.app)

## What is included

- Resume-backed experience, skills, education, and contact details
- Six case studies with problem, approach, outcome, and stack context
- An interactive, deterministic Architecture Lab with a contact handoff
- An adaptive React Three Fiber hero with static and reduced-motion fallbacks
- Responsive, keyboard-accessible navigation and form interactions
- SEO metadata, Person structured data, sitemap, robots file, and social preview
- Vercel security headers and a hardened EmailJS contact flow
- Deferred below-the-fold modules, lazy error boundaries, tests, and CI

## Stack

- React 19, TypeScript, Vite
- CSS Modules and Framer Motion
- React Three Fiber / Drei for the optional desktop hero
- EmailJS for contact delivery
- Vitest and Testing Library
- Vercel deployment configuration

## Local setup

Requirements: Node.js 24+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp`.

Add the following EmailJS values to `.env.local`:

```dotenv
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The EmailJS template should accept `from_name`, `email`, `subject`, and `message`. Vite variables are included in the browser bundle by design; the form therefore also uses EmailJS headless blocking, a ten-second client throttle, a honeypot, field bounds, and native validation. Configure allowed origins in EmailJS and add a server-verified CAPTCHA or server endpoint if spam volume requires stronger enforcement.

## Commands

```bash
npm run dev          # local development
npm run typecheck    # TypeScript validation
npm run lint         # ESLint
npm test             # unit and interaction tests
npm run build        # production build
npm run preview      # preview the production build
npm run check        # type-check, lint, test, and build
npm audit --omit=dev # production dependency audit
```

## Content and assets

- Resume download: `public/dev.pdf`
- Portrait: `public/IMG91911.jpg`
- Project visuals: `public/projects/`
- Resume-backed content: `src/data/experience.ts`, `src/data/skills.ts`, and `src/data/projects.ts`
- Architecture rules: `src/lib/architecture.ts`

Professional work is represented with abstract system diagrams so confidential interfaces and data are not exposed. Claims and dates should be updated from the source Resume rather than estimated.

## Deployment

1. Import the repository into Vercel.
2. Add the three `VITE_EMAILJS_*` environment variables for Production and Preview.
3. Configure the production domain as an allowed EmailJS origin.
4. Deploy. `vercel.json` applies the CSP, HSTS, frame, MIME, referrer, opener, and permissions headers.
5. Confirm the canonical URL, sitemap, Resume download, contact delivery, and social preview after deployment.

The Content Security Policy currently permits same-origin assets and EmailJS API requests. If another external service is added, update the narrowest relevant directive rather than widening the default policy.

## Verification

GitHub Actions runs type-checking, strict linting, tests, the production build, and a production dependency audit on pushes and pull requests. Before release, also check the live deployment at desktop, tablet, and mobile widths and run Lighthouse against the deployed URL.
