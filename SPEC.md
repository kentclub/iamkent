# SPEC — iamkent.com one-pager

Personal site promoting Kent Albert Ozcelik to recruiters and founders. Single scrolling page. This spec covers structure and content. Visual design is left to the implementing agent, within the constraints in "Design guardrails" below.

## 1. Goal & audience

- **Audience:** founders and recruiters at early-stage AI startups (10 to 40 people) hiring a founding / full-stack PM. Secondarily Series A-B scale-ups hiring growth PMs. Tertiarily European defense-tech startups.
- **Job of the page:** in 5 seconds, place Kent in the "AI-native builder-PM" box (a PM who ships product, code, analytics and distribution himself) and make contact possible at any scroll depth.
- **Positioning sentence (north star for all copy):** "Kent is a PM who takes products from zero to live, end to end. He specs it, builds it, instruments it, and distributes it. With revenue receipts, not demos."
- **Explicit non-goal:** do NOT present Kent as a traditional career-ladder PM. Portfolio before pedigree. Proof sections come before career history.

## 2. Tech context

- Existing repo: Next.js (App Router) + Tailwind, deployed on Vercel. PostHog already wired (`app/providers.tsx`, `app/posthog-pageview.tsx`). An `/api/chat` route exists. Leave it intact; if a chat widget exists on the current page, keep it mounted unobtrusively.
- Replace the content of `app/page.tsx` with this one-pager. Single page, anchor navigation, no routing.
- All copy in English. Mobile-first; every section must work on a phone screen.

## 3. Page structure (in order)

1. Sticky nav
2. Hero (with primary CTA)
3. Shipped products ("Receipts")
4. How I work ("The full loop")
5. Career anchors ("Track record")
6. What I'm looking for
7. Also shipped (archive strip)
8. Contact block (full CTA)
9. Footer

---

## 4. Sections

### 4.1 Sticky nav

- **Purpose:** conversion possible at any scroll depth.
- Left: "Kent Ozcelik". Right: anchor links (Work, How, Track record, Contact) plus a visually distinct **"Get in touch"** button that scrolls to the contact block.
- Collapses gracefully on mobile (button always visible; links can go into a minimal menu or be dropped).

### 4.2 Hero

- **Purpose:** pass the 5-second test. Establish the "builder-PM" frame before any job title is read.
- **Headline:** `I'm a product manager. I build and ship the product myself.`
- **Subline:** `Product, code, analytics, distribution. I take products from zero to live. 9 years across industrial IoT, B2B SaaS and AI products.`
- **Proof strip** (3 or 4 stat chips, exactly these):
  - `15+ products shipped since 2014`
  - `0 to €2k/mo in 3 months, organic, solo` (nserden.com)
  - `+30% qualified leads for a B2B SaaS` (Frava)
  - `600+ permissions redesigned at scale` (Livestorm), optional 4th, drop first if crowded
- **Inline CTA:** `Contact me` (scrolls to the contact form). No email address anywhere on the page.
- No stock imagery, no "passionate about", no adjectives without a number. A simple photo of Kent is allowed if he provides one (see §8); the page must work without it.

### 4.3 Shipped products — "Receipts"

- **Purpose:** verifiability. Every claim is clickable. Exactly **4 cards**, no more.
- Section intro line: `Everything below is live. Click through.`
- Card format: name, then one line on what it is, then one metric line (bold), then stack line (small), then live link.

**Card 1 — Inthelligence** (inthelligence.com)
- What: `Competitive analysis tool built on AI agents. It finds a company's competitors, reads user feedback, and turns it into battle cards for sales calls.`
- Metric: `Every insight links back to a real user quote.`
- Stack: Claude + OpenAI models, embeddings and retrieval, Next.js, Supabase, Vercel.

**Card 2 — L'Anamnèse** (lanamnese.com)
- What: `Practice management SaaS for French psychologists: sessions, calendar, bookings, invoicing. Healthcare is a regulated industry in France (Article L.1111-8), so the architecture had to be compliant from day one.`
- Metric: `Built alone, including the compliance architecture.`
- Stack: Next.js, Supabase, Stripe, HDS-ready architecture.

**Card 3 — nserden.com** (framed as a growth case study, not a website build)
- What: `Took a therapy practice from no online presence to a booked calendar. SEO, Google Ads, Meta ads, funnel and CRO, all done solo.`
- Metric: `€0 to €2,000/month revenue in the first 3 months.`
- Stack: Next.js migration, keyword targeting, conversion funnel, ads management.

**Card 4 — Fransa'da Yaşamak** (fransadayasamak.com)
- What: `A full LMS for students moving to France. 8 modules, 34 videos, auth, payments, streaming, content management.`
- Metric: `Shipped alone: auth, Stripe payments, video streaming, CMS.`
- Stack: Next.js, Supabase, Stripe, video delivery.

### 4.4 How I work — "The full loop"

- **Purpose:** differentiation. The pitch: an early-stage team doesn't need to hire a growth person and an engineer around Kent on day one.
- Intro line: `The job has three parts: build, measure, distribute. I do all three myself.`
- Three steps, each with 2 or 3 short lines and one proof point:
  1. **Build** — `From spec to production without handoffs. Next.js, Supabase, Stripe. Claude Code is 80% of my daily stack.` Proof: `8 apps shipped end to end.`
  2. **Measure** — `I instrument everything. PostHog pipelines, cohorts, funnels, experiments.` Proof: `Led the analytics discovery at Livestorm. PostHog runs in every product I own.`
  3. **Distribute** — `SEO since 2016. Google Ads with intent-based keyword targeting. CRO on live funnels.` Proof: `200% ROAS on testmonvelo. +30% qualified leads at Frava. Grew an SEO site and sold it.`
- No closing punchline for this section. End on the third proof point.

### 4.5 Career anchors — "Track record"

- **Purpose:** de-risk. Proves the builder functions inside real orgs, has led people, owned P&L. Also pre-answers "why the gap from product since 2024?"
- Format: 4 compact entries (timeline or stacked list). Each: company · role · dates · 2 or 3 lines · metric line. No expandable detail, no logo wall.

**Soprema — Product Manager, IoT (2016–2022)**
`Built an IoT business unit alone inside a €2B construction group. Hardware to dashboard: LPWAN networks, sensor systems, web app, business plan. Worked directly with the company's president on the product vision.`
Metrics: `3 product lines shipped · 200+ sensors deployed · €500k budget owned · 1 patent filed.`
(Framing rule: an intrapreneur who built a business unit. Never "IoT PM at an insulation company".)

**Livestorm — Senior Product Manager (2022–2024)**
`Owned the dashboard, the main workspace, at a French B2B SaaS scale-up. Led the roles and permissions remake end to end. Led discovery for the company's first analytics product. Structured org: Linear, Productboard, Amplitude, Segment.`
Metrics: `+15% sign-up rate · 600+ permissions redesigned, retro-compatible · +20% non-webinar use cases.`

**Delta D&T — Head of Operations (2024–present)**
`Stepped in to run the family defense logistics company after the CEO passed away suddenly. 20 people, 3 locations, clients including NATO and NSPA. Rebuilt operations, financial planning, IT security and the commercial engine. Now in oversight mode and returning to product full time.`
Metrics: `+20% YoY revenue · 12% fleet cost savings · ISO 27001 certified (2025).`

**Frava — Freelance Head of Product (2025)**
`Freelance head of product for a SaaS serving modelling agencies: pricing rebuild, discovery system, growth work.`
Metrics: `0 to 20 paying agencies · +30% qualified leads via landing page CRO.`

### 4.6 What I'm looking for

- **Purpose:** two-way qualification. The right founder should read this and think "he's describing us."
- Copy (short, first person):
  - `Founding or full-stack PM at an early-stage AI product, close to growth, activation and retention problems.`
  - `I've built from zero many times. What I want now is to work on distribution and scale.`
  - `Probably not a fit: large corporate PM ladders. I spent six years inside a 10,000-person company. I want speed.`
- Note: no defense-tech line here. The Delta entry in Track record already carries the NATO / compliance signal for defense readers, and naming defense as a target would read as split focus to everyone else. The defense angle lives in tailored outreach and CV variants, not on the page.
- Practical line: `Based in France · English / French / Turkish · remote, EMEA.`

### 4.7 Also shipped — archive strip

- **Purpose:** show shipping rate as a number, not as 11 competing stories.
- Section title: `Also shipped` — subtitle: `Everything else I built over the years. Some alive, some dead.`
- Format: dense one-liners, text only, no images, no cards. One line each, metric at the end when it exists. Include exactly:
  - `Testmonvelo.fr — affiliate content site on e-bikes, paid + organic — 200% ROAS, €10k in a year`
  - `Pistashe — imported baklava from Istanbul, sold DTC in France — €20k turnover in 6 months`
  - `Nuageuse.fr — consumer SEO blog — grown, monetized, sold`
  - `Beadbox.co — cofounded my wife's handbag brand; store, Stripe, AI content pipeline — ~€1.5k/mo`
  - `Doc-ozi — AI calorie tracking PWA with a doctor at 250k followers — 20-person focus group, 2-week iteration cycle`
  - `Parlons — self-hosted voice agent (ElevenLabs + Postgres memory) my wife uses daily to practice French`
  - `Alfred — self-hosted multi-tool AI agent: sub-agents, skills, token efficiency work — my learning sandbox`
  - `Quittus.fr — rent receipt generator for French landlords, an SEO play left to age`
  - `French Connection — helped Turkish students settle in France — first side business, 2014`
- (The dashes above are list separators for the build; on the page, render each line as plain text with commas or middots, no em dashes.)
- Excluded on purpose: T-Dogs (no result), freelance WordPress one-offs.

### 4.8 Contact block — full CTA

- **Purpose:** zero-friction action for readers convinced anywhere on the page. No raw email address anywhere on the page (scraper protection).
- Headline: `Need a PM who can also build? Talk to me.`
- Primary action: **contact form**. Fields: name, email, message. Nothing else. Posts to a new `/api/contact` route that sends the message to Kent via Resend (env var `RESEND_API_KEY`, see §8). Include a hidden honeypot field for spam; no captcha. Show a plain success state inline.
- Secondary actions, one row:
  - `Download CV (PDF)` → `/cv.pdf` (placeholder file, §8)
  - LinkedIn: `linkedin.com/in/kent-albert-ozcelik`

### 4.9 Footer

- One line: name · year · "Built with Claude Code" (on-brand proof, keep it). No email.

---

## 5. Content rules (hard constraints)

1. **Never mention Silicia** anywhere on the page. Non-negotiable.
2. No salary information.
3. Every quantitative claim must come from this spec. Do not invent or round up numbers.
4. Max 4 product cards; max 9 archive lines. Do not add more projects "for completeness". Curation is the strategy.
5. No skills-matrix / tag-cloud section. Skills live in the CV PDF, not on the page.
6. No testimonials section (none available yet). If Kent later provides a quote, it slots into §4.5.
7. Tone: direct, concrete, zero hedging. Ban list: "passionate", "driven", "results-oriented", "seasoned", "leverage", "synergy". Use numbers instead of adjectives.
8. First person throughout ("I ship", not "Kent ships") except nav/footer.
9. **Writing style (strict):**
   - No em dashes anywhere in the page copy. Use periods, commas or colons.
   - No sentences shaped like "I don't just X, I Y", "Most PMs X, I Z", or "X is usually Y. With me it's Z". No punchline contrasts of any kind.
   - Short sentences. Plain vocabulary. One idea per sentence.
   - No clever closing lines on sections. Sections end on facts.
   - Test: if a sentence would work in an ad, rewrite it until it wouldn't.

## 6. SEO & metadata

- `<title>`: `Kent Ozcelik | Product Manager who ships end to end`
- Meta description: `Product manager, 15+ products shipped across industrial IoT, B2B SaaS and AI. I handle product, code, analytics and distribution myself.`
- OpenGraph: same title/description plus a simple OG image (name + headline; agent may generate a minimal one).
- JSON-LD `Person` schema: name, url, sameAs (LinkedIn), jobTitle "Product Manager".
- Keep existing `robots.ts`. Single canonical URL: `https://www.iamkent.com`.

## 7. Analytics (PostHog, already wired)

Track: `contact_form_submit`, `cta_cv_download`, `cta_linkedin_click`, `product_card_click` (with product name), plus section-view events (`section_viewed` with section id, fired once per session per section via IntersectionObserver). These tell Kent which sections convert and which products recruiters actually open.

## 8. Assets Kent must provide (placeholders until then)

1. `RESEND_API_KEY` env var in Vercel for the contact form, plus the destination address (server-side only, never in client code).
2. `/public/cv.pdf`, a one-page CV matching this positioning. (Separate task: generate it from the same content.)
3. Optional: one photo. Page must not depend on it.
4. Confirm the live URLs used in product cards resolve (inthelligence.com, lanamnese.com, nserden.com, fransadayasamak.com).

## 9. Design guardrails (minimal, non-prescriptive)

- One column, generous whitespace, fast. No carousels, no scroll-jacking, no animation heavier than subtle fade-ins.
- Lighthouse ≥ 95 on mobile. No heavy libraries for decoration.
- Stat chips and metric lines should be the most visually prominent text after headlines. The numbers are the design.
- Dark or light theme: agent's choice, but pick one; no toggle needed.

## 10. Out of scope

- Blog, multi-page routing, CMS, i18n (English only for now).
- Rewriting `/api/chat` or the PostHog setup.
- The CV PDF itself (separate deliverable).
