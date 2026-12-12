# ThetaUP website (Next.js 15 · React · TypeScript · Google Cloud)

15 pages from the Figma design: overview, 7 course pages, 6 solution pages and the registration form.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
npm run typecheck && npm run build
```
Locally, submissions go to an in-memory store (printed in the terminal). To test Firestore locally run
`gcloud emulators firestore start`, then set `STORAGE_DRIVER=firestore` and `FIRESTORE_EMULATOR_HOST=localhost:8080`.

## Folder structure
```
src/
  app/                 routes only (thin): /, /courses/[slug], /solutions/[slug], /register, /api/submissions, /api/health
  components/
    ui/                Button, TextField, SelectField, Listbox, InfoCard, StepList, ToastHost ...
    layout/            Header, Footer, PageHero, PhotoBanner, ExploreSidebar, ContentLayout
    cards/             ContentCard (generic) -> CourseCard, SolutionCard
    course/ solution/ register/   feature components
  content/             typed data (courses.ts, solutions.ts, instructor.ts) + generic repository
  hooks/               useRegistrationForm, useAppEvent
  lib/
    validation/        zod schemas (sanitise + validate), one per submission type
    security/          sanitizeText, escapeHtml, rate limiter
    events/            typed emitter: browser bus (appEvents) and server bus (serverEvents)
    gcp/               Firestore repository + collections
    api/ forms/        fetch client, FormData helper
  types/               content.ts, submissions.ts (scalable content types for posted data)
  config/ styles/
```

## How the requirements are covered
- **Reusable components + props**: `ContentCard`, `InfoCard`, `StepList`, `PageHero`, `ContentLayout`, field components.
- **Dynamic routes**: `/courses/[slug]`, `/solutions/[slug]` with `generateStaticParams`, `generateMetadata`, `notFound()`.
- **Link**: every internal navigation uses `next/link` (no full page reloads).
- **FormData**: `useRegistrationForm` reads `new FormData(form)` -> `formDataToObject` -> zod -> `POST /api/submissions`.
- **React state + client components**: form values/errors/status, custom `Listbox` (click outside, keyboard), mobile menu, toasts.
- **Conditional rendering**: confirmation vs form, error messages, mobile menu, toasts, related links.
- **Sanitisation / security**: text sanitised inside the zod schema on client AND server, honeypot, same-origin check,
  body size limit, rate limit, security headers + CSP, no raw HTML rendering (React escapes output), `escapeHtml` for emails.
- **Event emitter**: `appEvents` (browser: registration -> toast) and `serverEvents` (server: saved/rejected -> Cloud Logging).
- **Scalable posted data**: `SUBMISSION_TYPES` + `SubmissionPayloadMap` + `submissionSchemas` + `COLLECTIONS`.
  The compiler forces every new type to have a schema.

### Add a new form type (e.g. contact)
1. `types/submissions.ts`: add `'contact'` to `SUBMISSION_TYPES` and a payload type + map entry.
2. `lib/validation/schemas.ts`: add the zod schema to `submissionSchemas`.
3. `lib/gcp/collections.ts`: add its Firestore collection. The API route needs no change.

## Deploy to Google Cloud Run + Firestore
```bash
export PROJECT_ID=your-project-id REGION=me-central1   # pick your region
gcloud config set project $PROJECT_ID
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com firestore.googleapis.com

# 1. Firestore database (Native mode)
gcloud firestore databases create --location=$REGION

# 2. Service account for the app (least privilege)
gcloud iam service-accounts create thetaup-web --display-name="ThetaUP web"
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="serviceAccount:thetaup-web@$PROJECT_ID.iam.gserviceaccount.com" --role="roles/datastore.user"

# 3. Build and deploy straight from source (uses the Dockerfile)
gcloud run deploy thetaup-web --source . --region $REGION \
  --service-account thetaup-web@$PROJECT_ID.iam.gserviceaccount.com \
  --allow-unauthenticated --port 8080 \
  --set-env-vars STORAGE_DRIVER=firestore,NEXT_PUBLIC_SITE_URL=https://YOUR-DOMAIN
```
Registrations are stored in the Firestore collection `courseRegistrations` (one document per submission).
Notes: the in-memory rate limiter is per instance (use Cloud Armor for a global limit); add a custom domain
with `gcloud beta run domain-mappings create`; set `NEXT_PUBLIC_SITE_URL` at build time for correct sitemap URLs
(`--set-build-env-vars NEXT_PUBLIC_SITE_URL=...`).

## Content
Edit `src/content/courses.ts` / `solutions.ts` (dates, text, images in `public/images`). Social links and phones are in `src/config/site.ts`
(social URLs are placeholders).

## Before pushing to GitHub
- Secrets: the app has none in code. Google Cloud access uses the Cloud Run service account (IAM), so no key file is needed. Never commit a JSON key.
- `.gitignore` blocks `.env*` (except `.env.example`), service-account/credential files, `node_modules` and `.next`.
- Run `npm install` once and commit the generated `package-lock.json` (needed for `npm ci` and reproducible Docker builds).
- `.github/workflows/ci.yml` scans every push for leaked secrets (gitleaks) and runs typecheck, lint and build.
- Enable GitHub "Secret scanning" and "Push protection" in the repository Settings > Code security.
- Deploy from GitHub to Cloud Run with Workload Identity Federation (no stored keys), not a downloaded key.
- Review `public/images`: the instructor photo and logo become public in the repository. Remove them if you do not want that.
"# ThetaUP" 
"# ThetaUP" 
"# ThetaUP" 
# ThetaUP
