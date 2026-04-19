# Build Plan — RU Stat Survey

> Follow each phase in order. Check off steps as you complete them.

---

## Phase 1 — Foundation

### Step 1 · Install dependencies

```bash
bun add @clerk/nextjs @supabase/supabase-js @supabase/ssr
```

### Step 2 · Environment variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=<your_clerk_publishable_key>
CLERK_SECRET_KEY=<your_clerk_secret_key>
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/admin

NEXT_PUBLIC_SUPABASE_URL=<your_supabase_url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your_supabase_anon_key>
SUPABASE_SERVICE_ROLE_KEY=<your_supabase_service_role_key>
```

### Step 3 · Supabase — create tables

Run in Supabase SQL editor:

```sql
create table questions (
  id uuid primary key default gen_random_uuid(),
  section text not null,         -- 'demographics' | 'financial_anxiety' | 'pss'
  order_index integer not null,
  question_en text not null,
  question_bn text,
  options jsonb,                 -- for demographics only
  created_at timestamptz default now()
);

create table responses (
  id uuid primary key default gen_random_uuid(),
  version char(1) not null,      -- 'A' | 'B'
  answers jsonb not null,        -- { questionId: value }
  pfas_score integer,
  pss_score integer,
  submitted_at timestamptz default now()
);
```

### Step 4 · Wrap layout with Clerk

- File: `app/layout.tsx`
- Wrap `{children}` with `<ClerkProvider>`

### Step 5 · Add middleware

- Create: `middleware.ts` (project root)
- Protect `/admin` routes with Clerk

### Step 6 · Create types

Create these files:

- `lib/types/survey.ts` — `QuestionnaireData`, section interfaces (already in `data/questionnaire.ts`, re-export or move)
- `lib/types/response.ts` — `Answer`, `SurveyResponse`, `Score`
- `lib/types/db.ts` — DB row types matching Supabase tables

### Step 7 · Supabase clients

- `lib/supabase/client.ts` — browser client (`createBrowserClient`)
- `lib/supabase/server.ts` — server client (`createServerClient` with cookies)
- `lib/supabase/queries.ts` — `getQuestions()`, `submitResponse()`, `getResponses()`

### Step 8 · Shared components

- `components/shared/Button.tsx` — reusable button with variants
- `components/shared/Navbar.tsx` — logo + About link
- `components/shared/ProgressBar.tsx` — section step indicator

### Step 9 · Landing page

- File: `app/page.tsx`
- Show survey title, confidentiality note, and a "Start Survey" button → `/survey`

---

## Phase 2 — Survey Flow

### Step 10 · LikertScale component

- File: `components/survey/LikertScale.tsx`
- Props: `scale` (1–7 or 0–4), `value`, `onChange`
- Renders radio buttons with min/max labels

### Step 11 · QuestionCard component

- File: `components/survey/QuestionCard.tsx`
- Props: `question` (EN + BN), `children` (scale or options)
- Shows both languages, question number

### Step 12 · SurveyShell component

- File: `components/survey/SurveyShell.tsx`
- Manages current section index, answers state
- Shows ProgressBar, renders QuestionCard list per section
- Next / Back / Submit buttons

### Step 13 · Survey page + version logic

- File: `app/survey/page.tsx`
- On first visit: randomly assign version A or B, set cookie `survey_version`
- Version A order: Demographics → PSS-10 → Financial Anxiety
- Version B order: Demographics → Financial Anxiety → PSS-10
- Pass ordered sections to `SurveyShell`
- On submit: POST to `/api/submit`, redirect to `/results`

---

## Phase 3 — Results

### Step 14 · Scoring logic

- `lib/scoring/pfas.ts` — sum 7 items (scale 1–7), range 7–49
- `lib/scoring/pss.ts` — sum 10 items (scale 0–4), reverse items 4,5,7,8; range 0–40
- `lib/scoring/interpret.ts` — return label + description for each score range

### Step 15 · Results components

- `components/results/ScoreCard.tsx` — display PFAS + PSS scores with interpretation
- `components/results/ScaleRationale.tsx` — brief "Why PSS-10 / PFAS?" explanation
- `components/results/ShareButton.tsx` — copy results link to clipboard

### Step 16 · Results page

- File: `app/results/page.tsx`
- Read scores from URL search params (passed after submit)
- Render ScoreCard, ScaleRationale, ShareButton

---

## Phase 4 — API Routes

### Step 17 · Submit route

- File: `app/api/submit/route.ts`
- `POST` — validate body, compute scores, insert into `responses` table
- Return `{ pfasScore, pssScore }`

### Step 18 · Questions route

- File: `app/api/questions/route.ts`
- `GET ?version=A|B` — return ordered questions from `data/questionnaire.ts`

### Step 19 · Export route

- File: `app/api/export/route.ts`
- `GET ?format=csv|json` — stream all responses (admin only, check Clerk session)

---

## Phase 5 — Admin Panel

### Step 20 · Admin components

- `components/admin/ResponseTable.tsx` — table of all responses, filter by version A/B
- `components/admin/ExportButton.tsx` — triggers `/api/export`
- `components/admin/QuestionForm.tsx` — create/edit question (optional, questions are static for now)

### Step 21 · Admin page

- File: `app/admin/page.tsx`
- Clerk `auth()` guard — redirect if not signed in
- Show ResponseTable + ExportButton

---

## Phase 6 · About page

### Step 22 · About page

- File: `app/about/page.tsx`
- Project description, researcher info, scale citations (Archuleta 2013, Cohen 1983)

---

## Cleanup

- [ ] Delete `public/questionnaire.ts` — it's a duplicate, static assets only go in `public/`
- [ ] Confirm `data/questionnaire.ts` is the single source of truth
- [ ] Add `NEXT_PUBLIC_CLERK_SIGN_IN_URL` redirect pages if using Clerk hosted UI

---

## File Map (target state)

```
ru-stat-survey/
├── app/
│   ├── api/
│   │   ├── export/route.ts
│   │   ├── questions/route.ts
│   │   └── submit/route.ts
│   ├── about/page.tsx
│   ├── admin/page.tsx
│   ├── results/page.tsx
│   ├── survey/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── admin/
│   │   ├── ExportButton.tsx
│   │   ├── QuestionForm.tsx
│   │   └── ResponseTable.tsx
│   ├── results/
│   │   ├── ScaleRationale.tsx
│   │   ├── ScoreCard.tsx
│   │   └── ShareButton.tsx
│   ├── shared/
│   │   ├── Button.tsx
│   │   ├── Navbar.tsx
│   │   └── ProgressBar.tsx
│   └── survey/
│       ├── LikertScale.tsx
│       ├── QuestionCard.tsx
│       └── SurveyShell.tsx
├── data/
│   └── questionnaire.ts        ← single source of truth
├── lib/
│   ├── scoring/
│   │   ├── interpret.ts
│   │   ├── pfas.ts
│   │   └── pss.ts
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── queries.ts
│   │   └── server.ts
│   └── types/
│       ├── db.ts
│       ├── response.ts
│       └── survey.ts
├── .env.local
├── middleware.ts
└── next.config.ts
```
