/**
 * Seed script — creates all 10 staging documents in Sanity.
 * Requires an Editor-level API token in SANITY_API_WRITE_TOKEN.
 *
 * Usage:
 *   node --env-file=.env.local scripts/seed-staging.mjs
 */

import { createClient } from '@sanity/client'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'staging'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2025-01-01'
const token = process.env.SANITY_API_WRITE_TOKEN

if (!projectId) {
  console.error('❌  NEXT_PUBLIC_SANITY_PROJECT_ID is not set in .env.local')
  process.exit(1)
}
if (!token) {
  console.error('❌  SANITY_API_WRITE_TOKEN is not set in .env.local')
  console.error('    Go to sanity.io/manage → your project → Settings → API → Tokens')
  console.error('    Click "Add API Token" → name it "Seed" → permissions: Editor → copy token')
  console.error('    Add to .env.local:  SANITY_API_WRITE_TOKEN=<paste-token-here>')
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
})

const documents = [
  // ─── CASE STUDIES (2) ────────────────────────────────────────────────────────
  {
    _id: 'seed-case-study-retail',
    _type: 'caseStudy',
    title: 'AI-Powered Inventory Optimization for Retail Chain',
    slug: { _type: 'slug', current: 'ai-powered-inventory-optimization-for-retail-chain' },
    industry: 'Retail',
    roleAttribution: 'Director of Operations',
    heroMetric: '43% reduction in stockouts',
    challenge: [
      {
        _key: 'ch1', _type: 'block', style: 'normal', markDefs: [],
        children: [{
          _key: 'ch1c1', _type: 'span', marks: [],
          text: 'A regional retail chain with 120 locations struggled with chronic inventory imbalances — popular items consistently out of stock while slow-moving products occupied valuable shelf space. Manual forecasting relied on historical sales data alone, failing to account for seasonality, local events, and supplier lead times. The result: $4.2M in annual lost sales from stockouts and $1.8M tied up in excess inventory.',
        }],
      },
    ],
    solution: [
      {
        _key: 'so1', _type: 'block', style: 'normal', markDefs: [],
        children: [{
          _key: 'so1c1', _type: 'span', marks: [],
          text: 'Phoenix Tech designed and deployed a demand forecasting platform using ensemble ML models trained on three years of POS data, weather patterns, and competitor pricing signals. A real-time pipeline ingests daily sales and retrains models weekly. The system integrates directly with the ERP to generate automated purchase orders, cutting procurement lead time from 5 days to same-day.',
        }],
      },
    ],
    techStack: ['Python', 'TensorFlow', 'PostgreSQL', 'Apache Airflow', 'FastAPI'],
    measurableResults: [
      '43% reduction in stockouts across all 120 locations',
      '$2.1M reduction in excess inventory within 6 months',
      'Procurement lead time reduced from 5 days to same-day',
      '92% forecast accuracy at SKU level',
    ],
    publishedDate: '2024-03-15',
  },
  {
    _id: 'seed-case-study-bank',
    _type: 'caseStudy',
    title: 'Cloud Migration for Regional Bank',
    slug: { _type: 'slug', current: 'cloud-migration-for-regional-bank' },
    industry: 'Financial Services',
    roleAttribution: 'VP of Technology',
    heroMetric: '60% infrastructure cost reduction',
    challenge: [
      {
        _key: 'ch1', _type: 'block', style: 'normal', markDefs: [],
        children: [{
          _key: 'ch1c1', _type: 'span', marks: [],
          text: 'A regional bank running on 15-year-old on-premises infrastructure faced mounting operational risk: aging hardware with no vendor support, a disaster recovery plan that had never been tested end-to-end, and an 8-week average cycle from feature request to production. Regulatory examiners had flagged infrastructure resilience as a material concern.',
        }],
      },
    ],
    solution: [
      {
        _key: 'so1', _type: 'block', style: 'normal', markDefs: [],
        children: [{
          _key: 'so1c1', _type: 'span', marks: [],
          text: 'Phoenix Tech led an 18-month lift-and-shift followed by cloud-native refactoring. Core banking systems were migrated with blue-green deployment and zero-downtime cutovers. Terraform infrastructure-as-code was established from day one. The engagement concluded with a validated DR runbook and a CI/CD pipeline that cut release cycles from 8 weeks to 3 days.',
        }],
      },
    ],
    techStack: ['AWS', 'Terraform', 'Node.js', 'Docker', 'GitHub Actions', 'PostgreSQL RDS'],
    measurableResults: [
      '60% reduction in annual infrastructure costs',
      '99.99% uptime SLA achieved post-migration',
      'Deployment cycle reduced from 8 weeks to 3 days',
      'RTO reduced from unknown to 4 hours after DR testing',
    ],
    publishedDate: '2024-06-20',
  },

  // ─── SERVICES (4) ────────────────────────────────────────────────────────────
  {
    _id: 'seed-service-software-development',
    _type: 'service',
    title: 'Software Development',
    slug: { _type: 'slug', current: 'software-development' },
    tagline: 'Production-grade software engineered for longevity, not just launch',
    description: [
      {
        _key: 'd1', _type: 'block', style: 'normal', markDefs: [],
        children: [{
          _key: 'd1c1', _type: 'span', marks: [],
          text: 'We build custom software that scales with your business. From greenfield applications to legacy modernization, our teams deliver maintainable, well-tested systems that your engineers can own and extend long after the engagement ends.',
        }],
      },
    ],
    capabilities: [
      'Custom web and mobile application development',
      'API design and microservices architecture',
      'Legacy system modernization and migration',
      'DevOps pipeline setup and CI/CD automation',
      'Code review, technical debt reduction, and refactoring',
      'Performance optimization and scalability engineering',
    ],
    processSteps: [
      { _key: 'ps1', title: 'Discovery & Architecture', description: 'We analyze requirements, map existing systems, and design an architecture that meets immediate needs and 3-year growth projections. Output: a technical specification and risk register.' },
      { _key: 'ps2', title: 'Iterative Development', description: 'Two-week sprint cycles with working software at the end of every sprint. Scope adjustments are a feature, not a crisis.' },
      { _key: 'ps3', title: 'Quality Assurance', description: 'Automated test coverage gates, security scanning in CI, and performance benchmarking before every release. Bugs caught before production, not after.' },
      { _key: 'ps4', title: 'Handoff & Support', description: 'Documentation written for the team inheriting the system. 90-day post-launch support included in every engagement.' },
    ],
    outcomes: [
      'Time-to-feature reduced from months to weeks',
      'Test coverage that makes refactoring safe',
      'Infrastructure your team can operate without a consultant',
    ],
  },
  {
    _id: 'seed-service-ai-ml',
    _type: 'service',
    title: 'AI/ML Applications',
    slug: { _type: 'slug', current: 'ai-ml-applications' },
    tagline: 'Applied AI that creates measurable business outcomes — not demos',
    description: [
      {
        _key: 'd1', _type: 'block', style: 'normal', markDefs: [],
        children: [{
          _key: 'd1c1', _type: 'span', marks: [],
          text: 'We design and deploy ML systems that integrate into your existing workflows and deliver quantifiable results. Our AI practice spans the full stack from data pipeline engineering to model training, evaluation, and production monitoring. We work with GPT-4o, Claude, LLaMA 3, LangChain, PyTorch, and Hugging Face — choosing the right tool for the problem, not the most hyped one.',
        }],
      },
    ],
    capabilities: [
      'Predictive analytics and demand forecasting',
      'Natural language processing and document intelligence',
      'Computer vision and image classification pipelines',
      'LLM integration and RAG (Retrieval-Augmented Generation) systems',
      'ML model deployment, monitoring, and retraining pipelines',
      'AI strategy consulting and proof-of-concept development',
    ],
    processSteps: [
      { _key: 'ps1', title: 'Problem Framing', description: 'We start with the business outcome, not the model. What decision are you trying to improve? What does success look like in dollars or risk reduction?' },
      { _key: 'ps2', title: 'Data Assessment', description: 'An honest evaluation of your data: volume, quality, labeling state, and privacy constraints. We tell you what is possible today and what investment unlocks additional value.' },
      { _key: 'ps3', title: 'Model Development', description: 'Iterative development with continuous evaluation against held-out test sets. Every model decision is documented — your team should understand why we chose this approach.' },
      { _key: 'ps4', title: 'Production Deployment', description: 'Models deployed as scalable APIs with monitoring for data drift, prediction quality, and latency. Retraining pipelines built so your model improves over time, not degrades.' },
    ],
    outcomes: [
      'ML systems your team can monitor and retrain',
      'Quantified ROI before and after deployment',
      'Full model and pipeline ownership — no black-box dependencies',
    ],
  },
  {
    _id: 'seed-service-web-development',
    _type: 'service',
    title: 'Web Development at Scale',
    slug: { _type: 'slug', current: 'web-development' },
    tagline: 'High-performance web experiences built for conversion and credibility',
    description: [
      {
        _key: 'd1', _type: 'block', style: 'normal', markDefs: [],
        children: [{
          _key: 'd1c1', _type: 'span', marks: [],
          text: 'We design and engineer web properties that perform under load, render fast on any device, and convert visitors into customers. Our web practice combines engineering rigor with design sensibility — we care as much about Core Web Vitals as we do about visual polish.',
        }],
      },
    ],
    capabilities: [
      'Next.js and React application development',
      'Headless CMS integration (Sanity, Contentful, Storyblok)',
      'Performance optimization targeting LCP, CLS, and INP',
      'E-commerce and SaaS marketing site development',
      'Accessibility audits and WCAG 2.1 AA compliance',
      'Analytics instrumentation and conversion rate optimization',
    ],
    processSteps: [
      { _key: 'ps1', title: 'Design System Foundation', description: 'Brand tokens, typography scale, and component library established before a single page is built. Consistency at the system level prevents inconsistency at the page level.' },
      { _key: 'ps2', title: 'Performance Baseline', description: 'Core Web Vitals targets set and measured from the first deploy. LCP, CLS, and INP are acceptance criteria, not afterthoughts.' },
      { _key: 'ps3', title: 'Content Architecture', description: 'CMS schema design that empowers editors to publish content without engineering support. Structured content built for reuse across channels.' },
      { _key: 'ps4', title: 'Launch & Optimization', description: 'A/B testing infrastructure in place at launch. The first month of real data drives the first optimization round — conversion rate improvement is a deliverable, not a promise.' },
    ],
    outcomes: [
      'Sub-2.5s LCP on mobile devices',
      'Editor-managed content updates without developer involvement',
      'Conversion rate baseline established and improving',
    ],
  },
  {
    _id: 'seed-service-it-consulting',
    _type: 'service',
    title: 'IT Consulting',
    slug: { _type: 'slug', current: 'it-consulting' },
    tagline: 'Strategic technology guidance without the Big Four price tag',
    description: [
      {
        _key: 'd1', _type: 'block', style: 'normal', markDefs: [],
        children: [{
          _key: 'd1c1', _type: 'span', marks: [],
          text: 'Technology decisions made without the right expertise are expensive mistakes. Phoenix Tech provides the senior technical perspective that helps companies avoid costly architectural errors, evaluate build-vs-buy decisions objectively, and plan technology roadmaps aligned with business objectives — not vendor incentives.',
        }],
      },
    ],
    capabilities: [
      'Technology architecture review and roadmap planning',
      'Vendor evaluation and technology selection',
      'IT due diligence for M&A transactions',
      'Cloud cost optimization and FinOps assessment',
      'Security posture review and risk prioritization',
      'CTO advisory for seed and Series A companies',
    ],
    processSteps: [
      { _key: 'ps1', title: 'Current State Assessment', description: 'We document your existing systems, team capabilities, technical debt load, and strategic constraints. No assumptions, no templates — a ground-truth picture of where you are.' },
      { _key: 'ps2', title: 'Options Analysis', description: 'For each decision point, a structured options analysis with trade-offs quantified: cost, time, risk, and reversibility. You decide with complete information.' },
      { _key: 'ps3', title: 'Roadmap & Prioritization', description: 'A 12–18 month technology roadmap sequenced by business value and technical dependency. Each initiative has a clear success metric.' },
      { _key: 'ps4', title: 'Implementation Support', description: 'Advisory support through execution — not just a document handoff. We stay engaged to navigate the surprises every technology program encounters.' },
    ],
    outcomes: [
      'Technology decisions with documented rationale — no black boxes',
      'Vendor contracts reviewed from a position of knowledge',
      'Roadmap that engineering and leadership both understand and believe in',
    ],
  },

  // ─── TEAM BIOS (2) ───────────────────────────────────────────────────────────
  {
    _id: 'seed-team-bio-alex-rivera',
    _type: 'teamBio',
    name: 'Alex Rivera',
    role: 'Chief Technology Officer',
    shortBio: 'Alex brings 15 years of experience building and scaling distributed systems across fintech, healthcare, and e-commerce. Previously engineering lead at a Series C payments startup where he scaled the platform from 10K to 2M daily active users. He leads Phoenix Tech\'s architecture practice and oversees all client engineering engagements.',
  },
  {
    _id: 'seed-team-bio-jordan-chen',
    _type: 'teamBio',
    name: 'Jordan Chen',
    role: 'Head of AI/ML Engineering',
    shortBio: 'Jordan specializes in applied machine learning with a focus on production ML systems — bridging the gap between research notebook and business value. With five years at a top-10 global logistics company building demand forecasting systems, Jordan leads Phoenix Tech\'s AI/ML practice. She holds a PhD in Statistics and has published research on time-series forecasting for supply chain applications.',
  },

  // ─── TESTIMONIALS (2) ────────────────────────────────────────────────────────
  {
    _id: 'seed-testimonial-1',
    _type: 'testimonial',
    quote: 'The team delivered a production-grade ML pipeline three weeks ahead of schedule, and the model accuracy exceeded our internal benchmark by 12 percentage points. What impressed me most was how they documented every architectural decision — our team could extend the system six months later without asking Phoenix Tech for help. That kind of knowledge transfer is rare.',
    attributedRole: 'VP Engineering',
    attributedIndustry: 'FinTech startup',
  },
  {
    _id: 'seed-testimonial-2',
    _type: 'testimonial',
    quote: 'Phoenix Tech\'s consulting engagement saved us from a costly architectural mistake. We were about to invest $800K in a microservices rewrite our team was not ready to operate. Their honest assessment redirected us to a simpler modular monolith that solved our actual scaling problem. Two years later, that system is still running reliably with a fraction of the operational overhead we would have had.',
    attributedRole: 'Director of Engineering',
    attributedIndustry: 'E-commerce platform',
  },
]

async function seed() {
  console.log(`\nSeeding ${documents.length} documents into '${dataset}' dataset (project: ${projectId})...\n`)

  for (const doc of documents) {
    try {
      const result = await client.createOrReplace(doc)
      console.log(`  ✓  ${result._type.padEnd(15)} ${result._id}`)
    } catch (err) {
      console.error(`  ✗  ${doc._type.padEnd(15)} ${doc._id}`)
      console.error(`     ${err.message}`)
      if (err.statusCode === 403) {
        console.error('\n⚠️  Permission denied — the token needs Editor-level permissions.')
        console.error('   sanity.io/manage → Settings → API → Tokens → add an Editor token.')
        process.exit(1)
      }
    }
  }

  console.log(`\n✅  Seeding complete — ${documents.length} documents created.\n`)
}

seed()
