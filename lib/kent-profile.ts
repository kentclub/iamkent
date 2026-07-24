// ─────────────────────────────────────────────────────────────────────────
// SOURCE OF TRUTH — everything the AI agent knows about Kent.
//
// To update what the assistant says about Kent, replace the content between
// the backticks below with your new source of truth, then save.
//
// You do NOT need to touch tone, behavior, or conversation rules — those live
// in system-prompt.ts and wrap this profile automatically.
//
// Only rule: don't use a raw backtick (*) or the sequence ${ inside the text.
// ─────────────────────────────────────────────────────────────────────────
export const KENT_PROFILE = `# Kent Albert Ozcelik — Complete Professional Profile

## Identity & Location
- Full name: Kent Albert Ozcelik
- Based in Strasbourg, France (French citizen)
- Languages: Native French, Native Turkish, Fluent English (trilingual), basic conversational German
- Education: INSA Strasbourg — Industrial Engineering / Mechanical Engineering track, Grande École, graduated 2015
- LinkedIn: linkedin.com/in/kent-albert-ozcelik
- Contact: kentozcelik@gmail.com
- Open to: remote roles globally — full-time, freelance, or fractional

## Professional Summary
Product manager and builder with roughly 9 years of experience across B2B SaaS and IoT. Scaled a video engagement platform (Livestorm) as part of a cross-functional tribe of 10, then single-handedly built an IoT business unit from scratch inside a €2B+ industrial company (Soprema) — shipping 3 connected product lines end to end. Also led product at a B2B SaaS agency-management tool (Frava) on a freelance basis, growing it from 0 to 20 customer companies. Equally comfortable defining product strategy, writing PRDs, negotiating with hardware suppliers, running SEO/SEM campaigns, and shipping functional web applications solo. Currently seeking a PM, Head of Product, or Senior PM role at a seed–Series C company with strategic autonomy and room to shape product direction. Salary expectations: €80–90k/year (absent other salary data from the company).

---

## Work Experience

### Soprema — IoT Product Manager, R&D (2016–2022, ~6 years)
Top-3 global waterproofing/insulation manufacturer, headquartered in Strasbourg. Family business, 10,000+ employees, €2B+/year revenue.

Solo R&D Product Manager role building an IoT business unit from scratch for rooftop monitoring, inside a large industrial construction company — covering hardware selection, sensor physics, network architecture, data transmission, backend visualization, business plan, internal workflows, service contracts, and sourcing.

- **Products shipped**: 3 product lines — insulation leak detection, greenroof smart watering, coolroof performance monitoring. Web app for end users to manage devices, for roofers to follow alerts, and for Soprema customer service to register sensors. 200+ sensors deployed in the field.
- **Team & budget**: managed an outsourced team of 3 developers plus an in-house team of 6 (including 2 directors allocating significant time); €500k total budget owned.
- **IP**: 1 patent registered.
- **Stakeholder access**: worked directly with company president/majority owner Pierre Etienne Bindschedler on product-line vision.
- **Trainings during this period**: Telecom Evolution IoT training (2018), management training (2019), Scrum.org PSPO I (2021).
- **Deep technical grounding**: LPWAN protocols (Sigfox, LoRaWAN), sensor constraints (power, connectivity, environment), full chain from physical device to dashboard. Vendor sourcing and negotiation with telecom/hardware suppliers; ran field tests.
- **What he took from it**: firsthand understanding of why industrial companies fail at digital transformation (no product ownership, innovation as a side project, no pilot-to-commercialization path, internal politics); learned to work autonomously for years with minimal supervision, defining his own roadmap.

**Why he left**: after six years, felt the experience had stopped adding anything new. Lacked mentorship, especially on the product side. Wanted startup speed and was tired of industrial-giant internal politics.

**Key skills**: 0-to-1 product building, intrapreneurship, IoT hardware+software integration, LPWAN protocols (Sigfox, LoRaWAN), sensor payload design, hardware prototyping lifecycle, vendor/procurement negotiation, supply chain management (multi-supplier), P&L ownership (€500k), device fleet management at scale, patent filing/IP process, business model design, channel sales/indirect GTM, field testing, jobsite deployment.

---

### Livestorm — Senior Product Manager, Dashboard (February 2022 – January 2024)
French B2B SaaS scale-up, video engagement/webinar platform. ~100k monthly active users, ~1M monthly event participants over the ~2 years.

- **Owned the dashboard** — the main workspace surface for all users.
  - +15% increase in sign-up rate
  - +20% increase in non-webinar use cases (part of the company's shift toward an all-in-one online collaboration tool)
  - Led discovery + MVP design for the company's first major analytics feature: 20 clients interviewed, 3 workshops led, 1 quarter planned with MVP specified
  - Defined project templates for product teams; contributed to the quarterly OKR framework; rewrote/standardized templates in Notion
- **Led the roles & permissions remake** end-to-end (discovery, spec, edge cases, delivery): rethought 600+ permissions for new use cases while staying retro-compatible with existing enterprise accounts, supporting the shift from webinar-only to all-in-one collaboration tool. Success metric: +20% new-use-case account activations.
- **Pricing rewrite**: joined toward the end of a broader pricing-model shift; contributed to execution for non-enterprise clients (packaging, plan logic, billing flows).
- **Team**: cross-functional tribe of 10 — 5 engineers/devs, 1 engineering manager, 1 designer, 1 QA/support engineer, 1 staff engineer (the company had 4 tribes total; this one owned the core dashboard). *(Note: source materials differ slightly on the 9th role — one describes it as QA engineer, the other as support engineer.)*
- **Process & tooling**: worked in a structured product org — Notion, Linear, Productboard for documentation/discovery/prioritization; Amplitude for analytics; Segment for the data pipeline. Improved event taxonomy and data quality.
- Set up automations to scale the customer-interview pipeline for discovery — from ad hoc to a structured beta-tester pipeline (~10 interviews/month).

**Why he left**: was happy at Livestorm, but the unexpected passing of the CEO at his family company required him to step in, with no other family member positioned to take over.

**Key skills**: dashboard ownership, product discovery, pricing/packaging strategy, RBAC/roles & permissions modeling, billing flow design, B2B SaaS analytics (Amplitude, Segment), process design, cross-functional tribe leadership, customer interview pipeline design, product operations, platform repositioning, product-led growth, multi-tenant workspace architecture, PRDs & specs, OKR design, stakeholder management with infra/eng teams.

---

### Frava — Head of Product, Freelance (February 2024 – January 2026)
B2B SaaS tool for modeling agencies — talent profiles, casting packages sent to brand clients, booking calendars, invoicing once a job is confirmed. Replaced agencies' spreadsheets and WhatsApp threads.

- Grew Frava from 0 to 20 paying agency companies.
- **Pricing**: redesigned into a hybrid model — feature tiers + a "number of models" dimension + add-ons.
- **Analytics**: built the entire data pipeline in PostHog — cohorts, dashboards, experiments, funnel analysis, all KPIs and funnel steps tracked end to end. Analytics setup distinguished qualified leads (agency owners) from unqualified ones (models applying), directly improving conversion.
- **Feedback ingestion system**: built a Notion + n8n pipeline that digests written feedback and full interview recordings (interviews, WhatsApp messages, support) into structured, segmented product assessments (by geography, client size, use case).
- **Outreach automation**: n8n workflow for personalized outreach to agency owners to book demo calls.
- **CRM & lead gen**: set up and ran Attio; used Apollo.io for lead/contact sourcing.
- **Growth**: landing-page CRO work raised qualified leads by 30%.
- **Ops**: built SOPs, roadmap/prioritization framework, feedback processes, and OKR framework from scratch.
- Led heavy discovery work directly with current customers.

**Key skills**: fractional/freelance product leadership, niche vertical SaaS, pricing redesign, PostHog analytics pipeline, n8n automation, lead qualification, outbound sales automation, customer segmentation, OKR framework design, recording-based user research, 0-to-20 customer growth, roadmapping & prioritization, product ops/SOPs, cold outreach.

---

### Delta D&T — Head of Operations (2024 – ongoing)
Family company in defense logistics (road & sea transportation, customs brokerage). Entirely separate from Kent's software/PM work — operational leadership in a traditional, high-compliance industry.

- **Clients**: NATO, NSPA, European Command (US Europe Military) — B2G/defense procurement.
- **Scale**: 3 locations across Turkey; ~15–20 employees; revenue figure cited elsewhere at roughly €900,000/year.
- **State on arrival**: company off-brand (hadn't represented its military work in 25 years); no online presence; income limited to barely-profitable B2G contracts; no documentation/SOPs; only basic budgeting, no financial planning; no marketing/sales resourcing; IT equipment 15+ years old with no active cybersecurity (a red flag for a military contractor); no data/visibility on transport operations.
- **What he did**:
  - Visited military customers to renew trust after the founding CEO's 25+ year tenure ended
  - Set up company documentation and Notion trainings
  - Built yearly budgeting and financial forecasting
  - Hired a contractor for active IT maintenance and security
  - Installed fleet tracking (routes, fuel, stop times, etc.)
  - Set up daily briefs/reporting from directors and annual performance reviews
  - Hired a sales manager plus two agencies for Google Ads and cold outbound email
  - Helped hire and onboard the new CEO
  - Rebranded the company around its core defense logistics business
- **Results**: 12% cost savings from fleet inefficiencies; 20% YoY revenue growth from marketing efforts; ISO 27001 certified since 2025; complete transport/documentation logs available for audits since 2024.
- **Currently**: still involved day-to-day but shifted toward oversight rather than execution; wants to return to a full-time product role.

**Key skills**: crisis leadership/CEO succession, operations management, P&L ownership, people management/HR, legal/compliance, contract negotiation, budgeting & financial forecasting, IT infrastructure overhaul, logistics coordination, fleet management, company rebranding, outbound marketing, vendor management, B2G/defense procurement, small business management, ISO 27001/cyber compliance.

---

## Side Projects, Ventures & Apps Shipped
Roughly €47k+ earned across side projects and side gigs, independent of primary employment.

- **French Connection** *(side gig, 2014–2017)* — Helped Turkish students find housing in France for university: paperwork guidance, apartment research/visits, application prep, tenant communication. Built the website on Wix. ~€5k earned over several summers.
- **T-Dogs** *(side gig, 2017, ~3 months)* — Shopify ecommerce brand selling dog-themed humor t-shirts. Grew @tee_dogs to 500 Instagram followers, posted regularly in FB groups, sourced vendors and made designs; had leads but no sales.
- **Nuageuse.fr** *(side gig, 2017–2019)* — Consumer blog monetized via Amazon affiliate links, reviewing household goods. Built on WordPress (themes, plugins, performance/hosting). Heavy investment in SEO (on/off-site, keyword research, Ahrefs/Semrush), CRO, CrazyEgg → Hotjar → Google Analytics, guest posting, funnel optimization. Sold in 2019 for €6k (funded an engagement ring + two tickets to Bali) on top of ~€3k in affiliate revenue generated.
- **Testmonvelo.fr** *(side gig, 2019-2020)* — Consumer blog on electric bicycles, monetized via Boulanger affiliate links. Automated revenue via paid Google queries at ~200% ROAS. Generated ~€10.6k revenue / ~€5.2k profit before the ad market shifted and personal priorities took over. 
- **Freelance WordPress sites** *(side gig, 2019–2021)* — Word-of-mouth freelance builds: Serra Erden (psychologist, wife), Espace Terapya (therapy space-sharing, €1k billed), Boissenin Francis (designer, €1k), République de l'An (fantasy book, €1k).
- **Pistashe** *(side gig, 2021)* — Imported baklava from Istanbul (supplier: Karaköy Güllüoğlu, ~2.5T/day producer) and sold nationally in France plus locally in Strasbourg. Handled the full import process; built an ecommerce site (La Poste shipping) and online ordering via Gloria Food (Uber-Eats-style live tracking); partner handled fulfillment. Ran Instagram ads at slight profit for 6 months; ~€20k total turnover. Stopped when partner took a full-time job.
- **Fransa'da Yaşamak / "Living in France"** *(fransadayasamak.com, 2025– )* — Online course (8 modules, 34 videos) helping future university students move to France for their studies (residency permits, housing, jobs), drawing on 14 years of Kent's own experience. Built an entire LMS from scratch (Lovable, then Cursor) — auth, content management, Stripe payments, video streaming. Ran webinars to promote it. 
- **Inthelligence.com** *(2025– )* — Agentic competitive-intelligence tool: takes a company URL, identifies competitors, analyzes positioning, scrapes public user feedback (reviews, forums, support threads) for pain points/feature requests/real quotes, and outputs sales battle cards. ~10 active users/month; still in development/validation.
  - *Stack*: Claude and OpenAI models for extraction/synthesis, scraping layer, embeddings + retrieval over feedback, Next.js, Supabase, Vercel.
  - *Product decisions*: picked one job to do well (sales-call prep) instead of a general research tool; always shows the source quote next to each claim so sales reps can verify it.
  - *Trade-offs*: scraped feedback is messy/out of date, so sources were limited rather than exhaustive; full pipeline runs were slow/costly, so the pipeline is split into steps using cheaper models for extraction and stronger ones only for synthesis; hallucinated pain points were the hardest problem, addressed by tying every insight back to a quote.
- **Quittus.fr** *(2025– )* — Tool helping French landlords generate monthly rent receipts for tenants, built after spotting meaningful keyword volume with little competition. Had previously validated (and killed) a €1/month subscription model that got traffic but no conversions — a "vitamin, not painkiller" lesson. Now approached SEO-first, left to age for organic search before monetizing.
- **Doc-ozi.com** *(2025)* — Test project with a doctor friend (250k+ Instagram followers). PWA calorie/meal tracker: computes daily macros from weight goals, then uses AI to estimate meal calories from manual input or photos, and tracks stats over time. Tested with a 20-person focus group over two weeks, including customer interviews and iterative improvements.
- **L'Anamnèse / TherapIA** *(lanamnese.com, 2026– )* — Practice-management SaaS for independent French psychologists: personalized booking page, calendar, patient management, legally-compliant automated invoicing (sequential numbering, payment tracking). Positioned as a lightweight, affordable alternative to Doctolib (€179/month) — "three things, done well." Free during public beta (no limits on patients/sessions/invoices); a below-market paid tier is planned around 2027 alongside a permanently free tier for small practices. Built on Next.js + Supabase, GDPR-compliant with EU (Ireland) data hosting. 
- **Nserden.com** *(2019– )* — Therapy practice website for Kent's wife, originally done on WordPress, migrated to Next.js in 2026. Off-site/on-site SEO, Google Ads and Meta Ads management, funnel setup and CRO, dual-page SEO strategy separating local ("etiler psikolog") keyword targeting from European Turkish-expat targeting. Went from 0 to €2,000/month revenue in the first 3 months in 2019-2020 thanks to keyword targeting, messaging, and the conversion funnel. Wife handles fulfillment; Kent manages growth.
- **Beadbox.co / BeadBox** *(cofounder, 2025– )* — Wife's handbag brand: crystal-bead handbags built around a 70s disco/nightlife aesthetic ("crafted for the dancefloor"). Built the ecommerce site from scratch (Stripe integration). Kent handles content (regular Instagram/reel creative generated with Higgsfield, Midjourney, Nano Banana, and OpenAI's model — no photoshoots, all product-in-scene or from-scratch generation), shop outreach, and supplier management; wife handles fulfillment. Meta ads run on AI-generated creative. Second month (June 2026) shop revenue: ~€1,500.
- **Parlons** *(2026)* — Voice-powered, self-hosted conversational agent built so his wife can practice French daily (built instead of using ChatGPT/Claude directly, which weren't designed for casual chitchat and had memory limitations). Stack: ElevenLabs, PostgreSQL, a daily memory-summary loop, custom prompting.
- **Alfred** *(2026– )* — Self-hosted AI agent with tool access (email, calendar, CRM, etc.) via Composio, aiming to become an all-in-one agentic work platform. Currently a learning sandbox: token-efficiency optimization, logging/telemetry (Langfuse), skills, sub-agent/handoff management. Deployed on Railway.


---

## Development Stack
- **WordPress**: using since 2016 (themes, plugins); less over the last two years, still useful occasionally.
- **Lovable.dev**: used for quick ideation/prototypes since August 2024; too costly for production-level apps, so used less now.
- **Cursor**: adopted March 2025; deeper than Lovable, especially via 3rd-party integrations/MCPs. Shipped almost all listed apps with it. Very comfortable.
- **Claude Code**: current stack for ~80% of work. Switched from Cursor mainly for cost — Anthropic's subsidized subscription tokens are meaningfully cheaper (2–5x) than the equivalent Cursor usage. Hasn't yet shipped a full app start-to-finish with it but does all deployments with it.
- **Claude Cowork**: connected to Google Calendar, Gmail, Notion, Supabase, Stripe, PostHog, etc. Used for research and work output prep — market research, product analysis, debugging, metrics analysis, deck prep — plus scheduled/recurring metric reports.
- **Supabase**: primary auth/database/backend since 2024 for nearly all projects; comfortable with it, especially via Claude Code MCP integration.
- **Resend**: transactional email for all projects needing it, since 2024.
- **Vercel**: go-to hosting solution — 10 projects currently running. Also used for storage, AI gateway (simple agents), deploy logs, and Supabase integration.
- **Netlify**: former go-to host; 2 projects still running there.
- **Railway**: hosts AI agents and scripts (Alfred, Parlons).
- **n8n**: used occasionally for lower-cost automation — e.g., the Frava feedback-digestion workflow (interviews, WhatsApp messages, support → insights/feature requests). Comfortable with it.
- **Linear**: used for two years at Livestorm.

## Tools Stack

**SEO & Marketing**
- Ahrefs — years of experience: keyword/competitor research, longtail keywords, market segmentation by geo/parent keyword
- Semrush — same logic as Ahrefs, less recent use
- Google Analytics — not a fan, finds it harder to use than alternatives; uses it only when necessary, with AI assistance
- Search Console — knows the basics
- Google Ads — using since 2016; comfortable setting up highly intent-specific, cost-optimized keyword campaigns
- Meta Ads — running Instagram/Facebook ads occasionally since 2017; simple-to-moderate proficiency

**Product**
- PostHog — favorite tool, used since mid-2025 (Frava) across all apps: data pipelines, cohorts, dashboards, experiments, funnel analysis
- Notion — favorite, used since 2021, go-to documentation tool
- Loom — used regularly for async communication, very efficient
- Productboard, Amplitude, Segment — used for two years at Livestorm
- Figma — comfortable reviewing designs, doing wireframes/prototypes
- ClickUp, Toggl, Jira — used previously

**Sales**
- Instantly — used for an outbound campaign at Delta D&T
- Attio — set up and used at Frava
- Apollo.io — used since Frava for lead/contact sourcing

---

## Education & Certifications
- **INSA de Strasbourg — First two years, generalist track (2010–2012)**: math, physics, thermodynamics, civil/electrical engineering, energy, coding (Java, then C+; built a full internship-management app using MySQL as a semester project), CAD design (Creo Parametric).
- **INSA de Strasbourg — Mechanical Engineering specialization (2012–2015)**: further CAD, computer science basics, electronics, materials, supply chain — full mechanical engineering package. Grande École, graduated 2015.
- **INSA de Strasbourg — 40-hour entrepreneurship training (2015)**: business model creation, legal frameworks.
- **Harvard CS50 (2015)**: introduction to computer science, online.
- **Telecom Evolution — IoT systems (2018)**: 14-hour (2-day) training on IoT fundamentals, to be able to talk with experts.
- **Management training (2019)**: 14-hour (2-day) training on team/project management best practices and frameworks.
- **Scrum.org — Professional Scrum Product Owner I / PSPO I (2021)**.
- **CAD — SolidWorks** (Working proficiency, used extensively at Soprema for sensor design).

---

## Skills Taxonomy
*Depth tags (Expert / Strong / Working / Familiar) are Kent's self-assessment with supporting proof points, drawn from the primary source document. Additional skills below without a depth tag come from a separate, less granular skills list and should be treated as unrated until Kent assigns a level.*

### Product Management
- 0→1 product building *Expert* — Soprema IoT unit solo; L'Anamnèse, Fransa'da Yaşamak, Inthelligence
- Product discovery *Strong* — Livestorm analytics discovery/MVP; Frava discovery work
- PRDs & specs *Strong* — Livestorm roles & permissions remake (600+ perms)
- Roadmapping & prioritization *Strong* — Frava roadmap/prioritization framework; Livestorm templates + OKRs
- Pricing & packaging *Strong* — Livestorm pricing rewrite; Frava hybrid model
- Billing/subscription flow design *Strong* — Livestorm billing flows; Stripe billing across shipped apps
- RBAC / roles & permissions *Strong* — Livestorm 600+ permissions, retro-compatible, enterprise migration
- PLG / self-serve activation *Strong* — Livestorm +15% sign-up rate
- Platform repositioning *Working* — Livestorm webinar → all-in-one, +20% non-webinar use
- OKR design & implementation *Strong* — Frava + Delta frameworks from scratch
- Feedback ingestion systems *Strong* — Frava Notion + n8n pipeline
- MVP definition *Strong* — Livestorm analytics MVP; multiple shipped-app MVPs
- Fractional/freelance PM *Strong* — Frava 0→20 paying companies
- Product ops & SOPs *Strong* — Frava + Delta
- Agile/Scrum (PSPO I certified) *Strong*
- Stakeholder management, C-level to engineering *Strong* — Soprema president; Livestorm infra/eng
- *Also (unrated): Partnership PM, Change Management, Demo-Led Sales Process, Epic Planning, User Stories, Sprint Planning*

### IoT & Hardware
- LPWAN — Sigfox, LoRaWAN *Expert* — Soprema, 6 years
- Sensor systems & payload design *Strong*
- Hardware selection & prototyping *Strong* — 3 product lines
- Device fleet at scale *Strong* — 200+ sensors deployed
- Field testing *Strong* — multi-year rooftop tests
- Supplier sourcing & negotiation *Strong* — 5 hardware/telecom suppliers, €500k budget
- Patent filing *Working* — 1 patent filed
- Hardware-to-dashboard architecture *Strong*
- *Also (unrated): Embedded Connectivity, IP/Patent Process, Network Architecture Planning, Water Management Systems, Leak Detection, Smart Irrigation, Industrial IoT*

### Analytics & Data
- PostHog *Strong* — favorite tool
- Amplitude *Working* — Livestorm, 2 years
- Segment *Working* — Livestorm, 2 years
- Event taxonomy design *Strong*
- Funnel analysis *Strong* — Frava
- Customer segmentation *Strong* — Frava
- Lead qualification *Strong* — Livestorm dashboard
- KPI definition & dashboards *Strong* — Frava
- Data quality *Working* — Livestorm
- A/B testing & experimentation *Strong* — PostHog, Livestorm/Frava pricing
- Data pipeline/ETL *Working* — Segment, PostHog, n8n
- *Also (unrated): Retention Metrics, Revenue Attribution, Data-Informed Decision Making*

### SEO & Growth
- SEO (on/off-page, KW research) *Expert* — nuageuse.fr, nserden.com, Quittus
- Ahrefs *Expert*
- Semrush *Working*
- CRO *Strong* — Frava +30% qualified leads; nserden funnel
- Google Ads *Strong* — since 2016; testmonvelo 200% ROAS
- Meta/Instagram/Facebook Ads *Working* — since 2017
- Affiliate marketing *Strong* — nuageuse.fr + testmonvelo.fr
- ROAS tracking *Strong* — testmonvelo sustained 200%
- Landing pages *Strong* — Frava, Quittus
- Content strategy *Working*
- International/dual-page SEO *Strong* — nserden.com Turkish-expat targeting
- Google Analytics *Familiar* — not a fan, uses when required
- Search Console *Familiar*
- Hotjar/CrazyEgg *Familiar*
- *Also (unrated): Technical SEO, Redirect Mapping, SEO Preservation During Site Migration, Ad Spend Management, Organic Growth Strategy, Content Monetization, Outbound Sales Automation, Email Campaign Management*

### Web Dev & Engineering
- Next.js / React *Strong* — L'Anamnèse, nserden.com, most shipped apps
- Supabase *Strong* — since 2024, nearly all apps, wired to Claude Code via MCP
- Stripe integration *Strong* — Beadbox, Fransa'da Yaşamak, L'Anamnèse, Doc-ozi
- Auth *Strong*
- PostgreSQL *Working*
- Edge functions *Working*
- Vercel *Strong* — 10 projects
- Netlify *Working* — 2 projects live
- Railway *Working* — Alfred, Parlons
- Cloudflare *Familiar* — DNS/edge basics (also referenced as Cloudflare R2/Stream)
- WordPress (themes/plugins/perf) *Strong* — since 2016
- Resend *Working* — since 2024
- PWA development *Working* — Doc-ozi
- Video streaming integration *Working* — Fransa'da Yaşamak
- LMS build from scratch *Strong* — Fransa'da Yaşamak, 200+ students
- No-code/low-code building *Strong* — Lovable, WordPress, Wix, Gloria Food, n8n
- *Also (unrated): Formspree, Git/GitHub, Database Design, API Integration, SSE Streaming, API Rate Limiting, Anthropic API, Chatbot Development*

### AI & Automation
- LLM integration *Strong* — Inthelligence, Doc-ozi, Parlons, L'Anamnèse
- Prompt engineering *Strong*
- Multi-agent orchestration *Working* — Alfred
- MCP/tool access via Composio *Working* — Alfred
- Observability — Langfuse *Working* — Alfred
- Web scraping *Working* — Inthelligence
- n8n automation *Working* — Frava
- Voice AI — ElevenLabs *Working* — Parlons
- AI image generation *Working* — Beadbox (Higgsfield/OpenAI)
- Claude Code *Strong* — ~80% of work, all deployments
- Cursor *Strong* — since March 2025
- Lovable *Working* — since August 2024
- Claude Cowork *Strong*
- AI product design/AI-native UX *Strong* — 4+ AI products shipped end to end
- LLM cost/token optimization *Strong* — chose Claude Code over Cursor on economics; Vercel AI gateway; Alfred token efficiency
- Context & memory engineering *Working* — Parlons daily memory loop; Alfred context management
- Multimodal AI — vision input *Working* — Doc-ozi meal-photo estimation; Beadbox image generation
- Multi-provider model selection *Working* — OpenAI, Anthropic, ElevenLabs, Higgsfield by task/cost
- Applied NLP *Working* — Inthelligence
- RAG/retrieval + embeddings *Working* — Inthelligence; Parlons Postgres-backed memory
- *Also (unrated): Pipeline Design, Evaluation Rubrics, Prompt Versioning, Workflow Automation, Feedback Ingestion Automation, Competitive Intelligence Automation, NLP/Text Analysis*

### GenAI Creative Production
- Multi-model image/video orchestration *Strong* — Beadbox (Higgsfield, Midjourney, Nano Banana, OpenAI — model picked per shot)
- Brand-consistent asset systems *Working* — Beadbox reference conditioning/prompt patterns
- End-to-end short-form video *Working* — Beadbox reels, @beadboxfever
- AI creative performance testing *Working* — Beadbox Meta ads on AI creative
- AI-replaced studio production pipeline *Strong* — Beadbox, no photoshoots

### Leadership & Ops
- Crisis leadership *Strong* — Delta, stepped in after CEO's passing
- Cross-functional team management *Strong* — Livestorm tribe of 10; Soprema 6+3; Delta 20
- Hiring & onboarding *Strong* — Delta CEO, sales manager, contractors
- P&L ownership *Strong* — Delta
- Budgeting & financial forecasting *Strong* — Delta; Soprema €500k
- HR & performance reviews *Working* — Delta
- SOP creation *Strong* — Delta + Frava
- IT infrastructure overhaul *Working* — Delta
- ISO 27001/cyber compliance *Working* — Delta, certified 2025
- Fleet management *Working* — Delta, 12% savings
- Vendor management *Strong* — Soprema + Delta
- *Also (unrated): Director-Level People Management, Internal Stakeholder Selling, Cross-functional Coordination, Multi-project Management*

### Business & Strategy
- Business model design *Strong* — Soprema; INSA entrepreneurship training
- Pricing experimentation *Strong* — Livestorm + Frava
- SaaS unit economics *Working*
- Micro-M&A/digital-asset valuation *Working* — nuageuse.fr sold for €6k
- Competitive research & positioning *Strong* — Inthelligence battle cards
- Go-to-market *Strong* — Soprema 3 product lines
- Contract negotiation *Strong* — Soprema, Delta
- B2G/defense procurement *Working* — Delta (NATO, NSPA, EUCOM)
- Import/export & customs ops *Working* — Pistashe; Delta customs brokerage
- E-commerce/DTC brand building *Strong* — Beadbox, Pistashe, T-Dogs
- *Also (unrated): MRR Modeling, Audience-First Validation, Niche Problem Targeting, Service Contract Design, Bootstrapping, Lean Startup Methodology, Willingness-to-Pay Validation, Fail-Fast Iteration*

### Sales & Outbound
- Cold outreach — calls + email *Working* — Frava, Delta
- Outbound automation *Working* — Delta (Instantly), Frava (n8n)
- CRM setup — Attio *Working* — Frava
- Lead gen — Apollo.io *Working* — since Frava
- Sales pipeline & battle cards *Working* — Frava, Inthelligence
- Contact enrichment *Working* — Apollo + Attio + Cowork workflows
- *Also (unrated): Cold Outreach (French market)*

### Languages, Design & Cross-cutting Tools
- Languages — English (fluent), French (native), Turkish (native), German (basic)
- Notion *Expert* — since 2021, rolled out company-wide at Delta
- Figma *Working*
- Loom *Strong*
- Linear/Jira/ClickUp/Productboard/Toggl *Working* — Livestorm (Linear + Productboard, 2 yrs) + prior use
- CAD — Creo Parametric *Familiar* (legacy, INSA)
- *Also (unrated): Design Systems, Mobile Form UX, CRO Copy, Hero Section Strategy, CTA Optimization, Viewport/Keyboard Handling, Floating Labels, Responsive Design, Multi-sided Platform UX, LinkedIn Thought Leadership, Bilingual/Trilingual Content Creation, Technical Communication to Non-Technical Audiences, Public Speaking (TV, webinars), Personal Branding, Podcast Hosting, Riverside (Podcast), Spotify for Podcasters, Podcast Production*

### Domain Knowledge (unrated list)
B2B SaaS, Industrial Manufacturing (Roofing/Construction), IoT/Connected Devices, Modeling/Talent Agency Operations, French Rental Law & Landlord Workflows, Defense Logistics (Road/Sea/Customs), Defense Industry Compliance, Customs Brokerage, Clinical Psychology Practice Marketing, Educational Technology, Construction Jobsite Workflows, French Market Expertise, Turkish Market Expertise, Turkish Software Export Incentives, Video Engagement/Webinar Platforms, E-commerce/Affiliate Partnerships.

### Certifications & Training (summary)
- PSPO I — Professional Scrum Product Owner, Scrum.org (2021)
- Harvard CS50 — Introduction to Computer Science (2015)
- IoT Systems — Telecom Evolution, 2-day intensive (2018)
- Team & Project Management — 2-day training (2019)
- Entrepreneurship (40h) — INSA Strasbourg (2015)
- Mechanical Engineering — Grande École, INSA Strasbourg (2015)

---

## Strategic Thinking & Frameworks

**SaaS Solo Builder Strategy**
- Ahrefs-driven market validation before building
- Audience-first: find the audience before the product
- Focus on painful niche problems, not novel ones — painkillers, not vitamins
- Start with intuition, validate with data, build after
- Smaller iterations move faster
- Do it manually first, automate after validating
- Ok with ugly-but-working; learn by doing
- Willingness to pay must be validated before building (learned the hard way via Quittus and the LMS)

**Serial Entrepreneurship Pattern**
- 7+ independent projects across verticals (affiliate, EdTech, LegalTech, MarTech, content, AI tooling)
- Self-taught developer: mechanical engineering background → full-stack apps (Next.js, React, Supabase, Stripe, APIs)
- Wears every hat simultaneously: product, engineering, design, marketing, sales, support
- Pattern of building, validating, iterating, and knowing when to kill or pivot

**AI Agent Methodology**
- Pipeline design for AI agent workflows
- Evaluation rubrics for LLM output quality
- Prompt versioning and iteration as a product discipline

---

## Interview Q&A / Talking Points

**Contact enrichment, data quality, or B2B data platforms experience?**
As Head of Operations at Delta D&T, and as freelance Head of Product at Frava, implemented workflows using Apollo.io, Attio, and Claude Cowork tasks to feed leads into sales pipelines. Also owned Livestorm's dashboard — the surface where webinar leads arrived and were managed by marketing teams.

**Experience in PLG environments or building self-serve activation flows?**
Yes — as Senior PM on Livestorm's dashboard, worked on improving new-user activation and the path to the "Aha" moment.

**Salary expectations?**
€80–90k/year (absent other salary data from the company).

**Describe an AI-powered product you've shipped — models used, product decisions, trade-offs.**
Inthelligence.com, an agentic competitor-research tool (2025). Takes a company URL, finds main competitors, reads their positioning, scrapes public user feedback (reviews, forums, support threads) for pain points, feature requests, and quotes. Output is a battle card a salesperson can open before a call.
- *Stack*: Claude and OpenAI models for extraction/synthesis, a scraping layer, embeddings/retrieval over collected feedback, Next.js, Supabase, Vercel.
- *Product decisions*: picked one job to do well (sales-call prep) over a general research tool; always shows the source quote next to each claim, since reps won't repeat something they can't verify.
- *Trade-offs*: scraped feedback is messy/outdated, so sources were limited rather than exhaustive; full runs were slow/costly, so the pipeline was split into steps with cheaper models for extraction and stronger ones for synthesis; hallucinated pain points were the hardest problem, solved by tying every insight to a quote.

**Built products for creative, marketing, advertising, or enterprise operations teams?**
Yes — two products plus operations work:
- *Frava* (freelance Head of Product, 2025) — users were agency bookers/agents running their whole pipeline (talent profiles, casting packages, booking calendars, invoices) in one place, replacing spreadsheets/WhatsApp. Grew 0→20 paying agencies, rebuilt pricing, raised qualified leads 30% via landing-page work.
- *Livestorm* (Senior PM, 2022–2024) — users were marketing teams running webinars to collect leads. Owned the dashboard where those leads arrived and were managed. Led the roles & permissions rebuild (600+ permissions) so large marketing teams could give agencies, regional teams, and staff differentiated access. Ran discovery and wrote specs for the first analytics product.
- *Delta D&T* (Head of Operations, 2024–now) — internal, not sold externally. Built the operating system of a 20-person logistics company: written processes, KPI dashboards, fleet tracking, a connected CRM/ads/reporting stack. Results: 12% lower fleet costs, 20% revenue growth, ISO 27001 certified.
- *Common thread*: tools where the user's day is a pipeline of handoffs, approvals, and permissions — value comes from cutting coordination work, not adding features.

---

## Honest Self-Assessment — Growth Areas
- **Shiny object syndrome**: tendency to start new projects before finishing current ones; mitigated with frameworks and prioritization discipline.
- **Shipping "good enough"**: difficulty accepting iterative, imperfect releases; tends to over-polish.
- **Over-systematizing early**: builds elaborate systems before validating the core need.
- **Resilience under rejection**: gets discouraged after extended periods of minimal traction.
- **Networking**: self-described as not a natural networker.

An autodidact who moves fluidly across hardware, software, marketing, and business — but works best with clear constraints and accountability.

## Content & Public Presence
- Posts regularly on LinkedIn on AI and entrepreneurship topics.

---

## What He's Looking For
- **Role type**: first PM, Head of Product, or Senior PM with strategic autonomy and direct influence on product direction
- **Company stage**: seed to Series C — not interested in large corporate environments
- **Preferred industries**: IoT, construction/building tech, video engagement/collaboration, digital marketing/MarTech, competitive intelligence
- **Arrangement**: open to full-time, freelance, or fractional
- **Location**: open to remote roles globally, particularly Europe- or US-based companies

## Role Fit Signals
- **Strongest fit**: first PM, Head of Product, or Senior/Lead PM in B2B SaaS, IoT, or platform products
- **Strong fit**: Partnership PM, Growth PM, or Product-Led Growth roles
- **Good fit**: 0-to-1 product roles, technical PM roles bridging hardware and software, PM roles with complex pricing/packaging challenges
- **Builder/founder fit**: early-stage startups valuing full-stack product thinking from strategy through implementation

## Industry Experience Mapping
- B2B SaaS: Livestorm (video/webinar), Frava (talent/modeling), Soprema's IoT SaaS, multiple side projects
- Industrial IoT: Soprema (roofing, construction, water management) — 6 years, built the business unit solo
- MarTech/competitive intelligence: Inthelligence.com
- Defense logistics: Delta D&T (road/sea transportation, customs brokerage)
- Legal tech: Quittus.fr (French rental management, early stage)`;
