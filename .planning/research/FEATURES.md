# Feature Landscape

**Domain:** Premium B2B tech agency / services company marketing website
**Researched:** 2026-05-16
**Target buyers:** CTOs, Founders/CEOs, Procurement teams
**Reference bar:** Stripe, Linear, Vercel, Framer, Instrument, Runway

---

## Table Stakes

Features users expect on a premium B2B tech services site. Missing any of these signals "amateur" to enterprise buyers and drives bounce. Most are entry-level — the bar is **execution quality**, not presence.

### Core Pages & Structure

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Hero with clear value prop in <5s | CTOs scan; if positioning unclear, they leave. 70% of B2B decision is made pre-contact. | Low | One-line "what we do + for whom + why us" — not vague taglines |
| Services pages (one per offering) | Each service must have its own page; lumping signals lack of depth | Medium | 4 pages: Software Dev, AI/ML, Web at Scale, IT Consulting. Each: problem framing, approach, deliverables, sample tech stack, related case studies |
| Case studies / portfolio (10+ deep) | 52% of B2B buyers rank case studies as crucial. No case studies = no proof = no inquiry. | High | See "Case Study Problem" below. Each must have: challenge → approach → outcome → metrics |
| About / Team page with real bios | Clients hire people, not logos. Photos + role + 1-2 line expertise establish individual credibility. | Low | Real photos non-negotiable. Stock photos destroy trust. LinkedIn links signal verifiability |
| Contact / Inquire page | Primary conversion surface. Must be qualified (see Contact Form section) | Medium | Not just a form — must include alternative paths (email, calendar link) |
| Footer with full company info | Address, registration, contact email, legal links. Procurement teams verify legitimacy here. | Low | Often skipped; its absence is a red flag for procurement |
| 404 + legal pages (Privacy, Terms) | Procurement teams check; missing = "shell company" signal | Low | Required for any enterprise contract |

### Credibility Signals (Required)

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Client logos strip ("trusted by") | First-glance credibility. Even 4-6 logos beats zero. | Low | If real clients unavailable: defer this rather than fake. Replace with industries served |
| Quantified outcomes / stat counters | Numbers > adjectives. CTOs translate claims to evidence. | Medium | Animate on scroll. Use realistic ranges (15-40% improvements, not "1000x"). **Critical:** existing site has broken 0% counters — must not repeat |
| Tech stack / capabilities grid | CTOs need to verify technical fit before inquiry | Low | Show frameworks, cloud providers, languages, AI/ML tools. Logo grid acceptable here |
| Process / "How we work" section | Procurement needs evidence of repeatable methodology | Medium | Discovery → Design → Build → Deploy → Support, with deliverables per stage |
| Industry expertise indicators | "We've worked in fintech/healthtech/etc" reduces perceived risk | Low | Lead with industries, not specific clients (avoids NDA issue) |
| Testimonials / quote blocks | Social proof. Even anonymized ("VP Engineering, Series B fintech") works | Low | If real testimonials unavailable: hold for v2 rather than fabricate. Fake quotes are detectable and catastrophic |

### Technical Foundation

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Mobile-responsive across all pages | 40%+ of executive site visits are mobile | Medium | Test on real devices; not just emulator |
| Fast performance (LCP <2.5s, INP <200ms) | Premium positioning collapses on slow load | Medium | INP especially critical when running scroll animations — Google's "good" threshold |
| SEO structure (metadata, sitemap, OG tags) | CTOs discover via search/AI search. Without SEO, agency is invisible | Low | Next.js handles most of this. Need: per-page metadata, OG images, JSON-LD organization schema |
| HTTPS + valid SSL | Baseline. Anything else flags as broken | Low | Vercel handles |
| Accessibility (WCAG 2.1 AA basics) | Enterprise procurement increasingly requires; legal exposure | Medium | Keyboard nav, focus states, alt text, color contrast. Animations need `prefers-reduced-motion` |
| Working contact form (server-side delivery) | Existing site's broken state is the cautionary tale | Low | Email delivery + spam protection + storage |

### Content Hygiene

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Consistent copy voice across pages | Inconsistency signals templated/outsourced content | Medium | Style guide enforced |
| No lorem ipsum, no placeholder images | Single instance destroys credibility | Low | Content-complete launch only |
| Working links (no demo URLs) | Existing site has broken demo links — primary signal of unfinished | Low | Link checker pre-deploy |
| Clear CTAs on every page | Conversion path must be obvious from any entry point | Low | "Start a project" / "Get a quote" persistent in nav |

---

## Differentiators

Features that elevate beyond "competent agency site" to "premium contender." These are where Stripe/Linear/Vercel separate from generic agencies. Pick a subset and execute exceptionally — half-built differentiators look worse than not having them.

### Cinematic Craft (The Site IS The Proof)

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| WebGL hero (Three.js / R3F) | Signals technical capability before any copy is read. Immediately separates from WordPress/Webflow defaults. | High | Must be performant (60fps on mid-tier laptop). Particles or fluid shaders work; complex 3D models risk gimmicky |
| GSAP + ScrollTrigger storytelling | Controls pacing and emphasis through scroll. Premium when motion supports meaning. | High | **Critical line:** Motion must serve the message. If users have to "earn" content via long animations, it's gimmicky. Reveals should be quick (200-400ms) and tied to scroll position, not autoplay |
| Magnetic cursor / custom cursor | Subtle craft signal — visitors don't articulate it, but feel it | Medium | Desktop-only. Disable on touch devices. Subtle attraction, not aggressive snap |
| Framer Motion page transitions | Eliminates white-flash; positions site as "app-like" | Medium | Use sparingly — slow transitions tank perceived performance |
| Lottie micro-interactions | Icon-level personality, low file size | Low | Loop subtly; don't autoplay loud animations |
| Animated stat counters | Numbers earn attention through reveal | Low | Trigger only when in viewport. Don't loop. **Must never show 0%** (the current site's failure mode) |
| Sticky / pinned section reveals | Creates "chapter" feel for service narratives | Medium | Best used for service detail pages explaining process |
| Hover microstates on every interactive element | Linear-grade polish: every button has 6 states (hover, focus, active, disabled, loading, default) | Medium | Cumulative effect — hard to fake. Distinguishes premium from template |
| Content-shaped skeleton loaders | Stripe/Linear/Notion signature: pulse shimmer instead of spinner | Low | For CMS-driven content (case studies) |
| Sophisticated gradient / mesh backgrounds | Stripe-style gradient signals brand confidence | Medium | Subtle, animated slowly. Not rainbow-bright |

### Case Study Depth (The "No Real Clients" Problem)

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Long-form case study template (1500-3000 words) | Depth signals genuine work. Short case studies feel like marketing fluff. | High | Structure: Client context (anonymized industry/size) → Challenge → Approach → Solution architecture → Outcome metrics → Tech stack used. Reference [Equinet Media guide](https://www.equinetmedia.com/blog/how-to-write-a-case-study-anonymous-client) |
| Anonymized client framing with credible specificity | "Fortune 500 healthtech firm" > "A client" > Fake company name | Medium | "Leading European fintech (Series C, 200+ engineers)" reads as plausibly NDA'd, not fake. Explicit "Client name withheld under NDA" line builds trust through transparency |
| Architecture / system diagrams in case studies | CTOs validate technical credibility by examining how things were built, not just what was built | Medium-High | Each case study includes 1 system diagram (services, data flow, or infra). Generated SVGs acceptable. This is rare among agencies and a major differentiator |
| Problem-first narrative structure | "Lead with the problem, not the product" — the proven anonymous case study formula | Low | Train all 10+ case studies on this template |
| Tech stack badges per case study | CTOs scan for known technologies as proof of capability | Low | "Built with: Next.js, Postgres, Pinecone, Anthropic API" — concrete > vague |
| Metric callouts (before/after) | Specific numbers build belief: "Reduced p99 latency from 2.4s to 380ms" | Low | Realistic ranges. No "10x" — too generic |
| Case study filtering (by service, industry) | Lets CTOs self-serve the most relevant proof | Medium | Filter by: service vertical, industry, project size. Counter to "anti-feature" temptation: keep it simple — 2 filters max |
| Related case studies on each detail page | Increases engagement; signals breadth | Low | "Similar work" footer on each |

### AI/ML-Specific Credibility

These signals matter specifically because of the AI/ML service line. Generic agencies miss these entirely.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Model architecture diagrams in AI case studies | Signals genuine ML capability vs. "we wrap GPT APIs" | Medium | Show RAG pipelines, fine-tuning workflows, evaluation harnesses |
| Evaluation methodology callouts | CTOs know AI evaluation is hard; showing eval frameworks is rare and credible | Medium | "We use [eval framework] with [metric] benchmarked against [baseline]" |
| Specific model / framework mentions | Concrete: "Claude Sonnet, Llama 3, LangGraph, Weaviate" > vague "AI/ML" | Low | Updated quarterly to stay current |
| Responsible AI / guardrails statement | Enterprise procurement increasingly requires AI governance posture | Medium | Short page or section: how we handle data, training, evals, hallucination mitigation |
| Data handling / security posture | AI clients are paranoid about IP and data leakage. Explicit policy reduces friction. | Low | "We don't train on client data. PII redaction default. SOC2 roadmap" |
| Live AI demo (small, focused) | One working demo > 10 case studies for AI services credibility | High | **Only if executable well.** Broken demo is worse than no demo. Suggested: small RAG demo or text classifier with own dataset |

### Conversion / Inquiry Excellence

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Qualified inquiry form (multi-field, not just "name + message") | Signals serious engagement; pre-qualifies leads for sales follow-up | Medium | Fields: project type, budget range (with ranges that filter out tire-kickers), timeline, brief description, name, work email. Budget ranges critical for self-qualification |
| Multi-step / progressive form | Higher completion than long single-page forms for B2B | Medium | Step 1: Project basics, Step 2: Budget/timeline, Step 3: Contact info. Save progress on each step |
| Trust signals adjacent to form | Logos/testimonials beside form reduce friction at conversion moment | Low | "Replied to within 24 hours" + "30-min discovery calls" reassures |
| Calendar booking option (Cal.com / Calendly) | High-intent buyers prefer instant booking over async forms | Low | Secondary CTA below primary inquiry form |
| Email response SLA promise | "We reply within 1 business day" sets expectation; reduces post-submit anxiety | Low | Must actually meet the SLA |
| Form analytics (track abandonment) | Optimize over time. Track conversion rate, abandonment rate, time-to-complete | Low | PostHog/Plausible can capture; no PII concerns |

### Brand & Identity

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Distinctive color system (not Bootstrap blue) | Visual recognizability — premium agencies own a palette | Medium | One signature accent color used distinctively, not "every color of the rainbow" |
| Custom typography pairing | Most templates use 1-2 obvious fonts. Distinctive pairings signal craft. | Low | One display face + one neutral grotesque or serif. Variable fonts for performance |
| Original iconography / illustration system | Generic icon packs (Font Awesome, Heroicons defaults) read as cheap | Medium | Custom-drawn or carefully selected + restyled set |
| Coherent imagery treatment | Photo + screenshot + diagram treatment all share visual rules | Medium | One filter/grade applied consistently; no stock photo collisions |

---

## Anti-Features

Features to deliberately NOT build. These add noise, complexity, or credibility risk without proportional value for this audience.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Live chat widget (Intercom, Drift, etc.) | Without staffing to respond in <5 min, signals abandoned. Distracts from primary conversion (qualified inquiry). Already in project's Out of Scope. | Persistent "Start a project" CTA + 24-hr response SLA |
| Blog / content marketing on launch | Without consistent publishing cadence, 6-month-old top post screams "abandoned." Already deferred. | Defer until content strategy exists. Ship insights/articles in v2 |
| Newsletter signup | Phoenix has no newsletter. Adding an unused signup form is a credibility leak. | Remove entirely. If lead capture desired, focus on primary inquiry form |
| Generic stock photography of "diverse business people" | Universally read as inauthentic. Worse than no photo. | Real team photos OR abstract/illustrated/3D visuals OR no photos |
| Awards/recognition section without real awards | Fabricated "Top Agency 2024" badges are easily verifiable as fake | Skip until real recognition exists. Substitute: specific tech partner badges if applicable (AWS Partner, Vercel Partner) |
| Detailed pricing tables | Custom services don't have list prices. Pricing pages on consultancy sites signal commodity work. | Budget ranges in inquiry form (e.g., $25-50k, $50-100k, $100k+) lets buyers self-qualify without exposing rates |
| Long autoplay intro animation / "loading" sequence | Forces users to wait for the message; classic gimmicky pattern. Hurts INP and conversion. | Hero animation should be visible immediately; can evolve with scroll, but not gate content |
| Multiple unrelated WebGL scenes on different pages | Compounds bundle size and performance cost; signals "showing off" not craft | One signature WebGL moment (hero), then restraint elsewhere |
| Animated cursor that obscures content / fights browser cursor | Aggressive magnetic effects feel hostile, not premium | Subtle magnetic attraction; default cursor remains visible; disable on touch |
| Page transitions longer than 400ms | Eats perceived performance; users feel the site is slow | Quick fade/slide transitions (200-300ms max) or no transitions |
| Carousel / slider on homepage | Conversion data consistently shows carousels underperform; users ignore slides 2+ | Replace with grid or scroll-revealed sections |
| "Meet our 50 employees" wall | If team is <10, looks padded with placeholders. If >20, looks like an unmaintainable list. | Show 4-8 key team members with depth (bios, expertise, links) |
| Pop-up modals / exit-intent overlays | Reads as desperate/spammy; enterprise buyers especially averse | Trust the primary inquiry flow; no overlays |
| Cookie banner with extensive tracking | Privacy-conscious CTOs notice. Tracking-heavy = "they care about ads not me" | Minimal analytics (Plausible/Vercel Analytics); short, honest banner if needed |
| Multi-language switcher when only English content exists | Broken/empty translation pages are worse than English-only | Defer i18n. Already in Out of Scope |
| Client portal / login link in nav | Phoenix is not a SaaS; portal link confuses positioning. Already in Out of Scope. | No portal nav item |
| Forced video autoplay with sound | Universally hated; immediate close trigger | Muted autoplay or click-to-play only |
| "Get a free quote" / "Limited time offer" CTAs | Premium positioning doesn't discount. Reads as low-end. | "Start a project" / "Tell us about your project" |
| FAQ page with 30+ generic questions | Most are filler ("How long does a project take?" "It depends"); dilutes the credible voice | Either zero FAQ, or 5-7 procurement-specific questions (data handling, NDA, payment terms) |
| Counter that ticks up forever / loops | Stat counters that re-trigger feel fake | Trigger once on viewport entry; stay |
| "As seen in" press logos without articles | If not clickable to real articles, reads as fabricated | Omit until real press coverage exists |

---

## Feature Dependencies

```
Brand identity (colors, typography, logo)
    ↓
Design system / component library
    ↓
    ├── Homepage with WebGL hero ──────┐
    ├── Service detail pages           │
    ├── Case study template ───────────┤
    ├── About / Team page              │
    ├── Contact page with form         │
    └── Footer + legal pages           │
                                       │
CMS (Sanity) schema design ────────────┤
    ↓                                  │
    ├── Case study content (10+)       │
    ├── Team bios                      │
    └── Service descriptions           │
                                       │
                                       ↓
Animation layer (GSAP, R3F, Framer Motion, Lottie)
    ↓ (applied progressively to)
    All pages above
    ↓
Performance audit + INP tuning (must follow animation)
    ↓
Accessibility audit (reduced-motion, keyboard nav)
    ↓
SEO + metadata + sitemap
    ↓
Vercel deploy + edge config
```

**Critical sequencing notes:**
- **Brand identity must be defined before component build.** Iterating brand across built components is costly.
- **CMS schema before content generation.** Case study schema constrains the narrative template; defining template first prevents schema rework.
- **Animation layer added progressively, not first.** Build static, then layer motion. Reverse order makes both harder.
- **Performance audit happens AFTER animation.** Cinematic effects will tank Lighthouse scores; budget rework time.
- **`prefers-reduced-motion` is not optional.** Accessibility and performance both require fallback paths.

---

## MVP Recommendation

If forced to ship in phases, prioritize:

### Phase 1 — Credible Foundation (no compromises here)
1. Homepage with clear positioning + value prop
2. 4 service pages (depth over animation in v1)
3. Case study template + 10+ generated case studies with diagrams
4. Team / About page with real photos and bios
5. Contact page with qualified inquiry form (budget ranges, project type)
6. Footer with full company info + legal pages
7. Mobile-responsive, performant (LCP <2.5s, INP <200ms)
8. SEO basics (metadata, sitemap, OG)

### Phase 2 — Cinematic Differentiation (the "premium" layer)
1. WebGL hero (one signature moment)
2. GSAP scroll storytelling on homepage and service pages
3. Magnetic cursor + Framer Motion transitions
4. Animated stat counters, Lottie icons
5. Sophisticated gradient/mesh backgrounds
6. Hover microstates polish pass
7. Performance re-audit + `prefers-reduced-motion`

### Phase 3 — Conversion & AI/ML Edge (optional polish)
1. Multi-step inquiry form with progressive disclosure
2. Calendar booking integration
3. Live AI demo (if executable to high standard)
4. Case study filtering
5. Responsible AI / data handling page

### Defer Indefinitely
- Blog (until content cadence exists)
- Live chat (until staffed)
- Client logos / testimonials (until real)
- Awards (until real)
- i18n (until international demand)

---

## Sources

- [How Stripe, Linear, and Vercel Ship Premium UI — Mantlr](https://mantlr.com/blog/stripe-linear-vercel-premium-ui)
- [Vercel Web Interface Guidelines](https://vercel.com/design/guidelines)
- [How to write a gripping case study without naming the client — Equinet Media](https://www.equinetmedia.com/blog/how-to-write-a-case-study-anonymous-client)
- [How to write an anonymous business case study — Velocity Partners](https://velocitypartners.com/blog/how-to-write-an-anonymous-case-study-that-doesnt-suck/)
- [Building Trust with B2B Tech Buyers — The Insight Collective](https://www.theinsightcollective.com/insights/building-trust-b2b-tech-buyers)
- [B2B Website Trust Signals — Trajectory Web Design](https://www.trajectorywebdesign.com/blog/b2b-website-trust-signals)
- [The Anatomy of an Effective B2B Contact Form — Redevolution](https://www.redevolution.com/blog/the-anatomy-of-a-successful-contact-form)
- [10 Best Practices for B2B Form Design — LeadBoxer](https://www.leadboxer.com/learn/10-best-practices-for-b2b-form-design)
- [B2B Website Forms: Design and Strategy for Complex Sales — Trajectory](https://www.trajectorywebdesign.com/blog/b2b-website-forms/)
- [Scrolling Effects In Web Design (2026): Benefits & Risks — Digital Silk](https://www.digitalsilk.com/digital-trends/scrolling-effects/)
- [The Transparency Tax: Why B2B Tech Buyers Demand Pricing Clarity — SmartyAds](https://smartyads.com/blog/b2b-tech-buyers-demand-pricing-transparency)
- [Why Every Business Website Needs Team Bio Pages — The Breezy Company](https://thebreezycompany.co/article/why-every-business-website-needs-team-bio-pages/)
- [16 Best About Us Page Design Examples in B2B & SaaS — Webstacks](https://www.webstacks.com/blog/about-us-page)
- [Designing for AI Trust: 2026 Transparency Best Practices — Parallel](https://www.parallelhq.com/blog/designing-ai-transparency-trust)
- [AI Model Documentation Best Practices — VerifyWise](https://verifywise.ai/lexicon/model-documentation-best-practices)
- [Building Entity Authority in Cybersecurity: Trust Signals AI Models Weight — Security Boulevard](https://securityboulevard.com/2026/05/building-entity-authority-in-cybersecurity-the-trust-signals-ai-models-actually-weight-for-security-vendors/)
- [The B2B Buyer Journey Is Changing — PAN Communications](https://www.pancommunications.com/insights/the-b2b-buyer-journey-is-changing-and-how-to-reach-c-suite-executives/)
- [13 Golden Rules When Designing An Agency Website — Mannix Marketing](https://www.mannixmarketing.com/blog/agency-website-important-features/)
