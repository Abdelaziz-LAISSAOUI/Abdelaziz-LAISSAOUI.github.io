import { eventsFor } from './events';
import type { Content } from './types';

const GH = 'https://github.com/Abdelaziz-LAISSAOUI';
const LI = 'https://www.linkedin.com/in/abdelaziz-laissaoui-4426b9253/';

export const en: Content = {
  meta: {
    title: 'Abdelaziz Laissaoui · AI / ML Engineer',
    description:
      'AI / ML engineer, M2 in AI & Data Science at UPEC. Looking for a 6-month AI / ML engineering internship from March 2027.',
  },
  nav: { work: 'Work', experience: 'Experience', education: 'Education', events: 'Hackathons', skills: 'Skills' },
  hero: {
    greeting: "Hi, I'm Abdelaziz Laissaoui",
    role: 'AI / ML Engineer',
    status: 'Looking for a 6-month AI / ML engineering internship from March 2027 · Île-de-France, France',
    pitch:
      'I build machine learning and LLM systems that are correct first and evaluated honestly, and I ship them as deployed software. Before AI, I spent two years as a freelance developer building production apps for real clients.',
    cvLabel: 'Download CV',
    cvHref: 'cv/Abdelaziz_Laissaoui_CV_EN.pdf',
    contactLabel: 'Get in touch',
  },
  sections: {
    featured: 'Featured project',
    experience: 'Experience',
    education: 'Education',
    events: 'Hackathons & competitions',
    eventsIntro: 'Nine hackathons and CTFs since 2022, two of them on the podium.',
    community: 'Community & speaking',
    skills: 'Skills',
    languages: 'Languages',
    beyond: 'Beyond tech',
    contact: 'Contact',
  },
  labels: { stack: 'Stack', coursework: 'Coursework', viewCode: 'View on GitHub', participant: 'Participant', photos: 'Photos' },

  featured: {
    name: 'Invoice Agent',
    href: `${GH}/invoice-agent`,
    tagline: 'LLM agent for French supplier invoices',
    status: 'In progress · Nov 2026',
    stack: ['Python', 'FastAPI', 'LangGraph', 'Gemini API', 'PostgreSQL + pgvector', 'Streamlit', 'Docker', 'GitHub Actions', 'Render'],
    intro:
      'Processes supplier invoices for a French accounting firm. It reads the invoice, checks it, proposes the journal entry, and sends doubtful cases to a human. The priorities, in order: correct, measured, readable, deployable.',
    bullets: [
      { lead: 'Three input types.', text: 'Factur-X invoices are read straight from their embedded XML, with no model involved. Text PDFs and scans are read by Gemini with schema-constrained structured output.' },
      { lead: 'Deterministic checks before any LLM judgment.', text: 'Pure-function checks cover totals, per-rate VAT (EN 16931 rounding), SIREN/SIRET/VAT-number checksums, duplicates, buyer identity and the legal mentions required by BOFiP. The checksum code is tested against an independent library on thousands of random numbers.' },
      { lead: 'The LLM never touches the money.', text: 'The agent (a LangGraph graph) chooses PCG accounts, and Python computes the balanced journal entry and decides the VAT treatment from facts on the invoice. Unsupported cases, such as non-deductible VAT, go to review. Next: RAG over BOFiP (pgvector) to cite the official rule behind each VAT decision.' },
      { lead: 'Agent design.', text: 'A hand-written tool loop instead of automatic function calling, with a call budget, logging of every step and a forced final answer. Anything doubtful goes to a human review queue, and every decision lands in an audit log.' },
      { lead: 'Prompt-injection defence in three layers.', text: "The document is wrapped and marked as untrusted, the extractor reports any instructions it finds (which sends the invoice to review), and the model can't set amounts or approve anything." },
      { lead: 'Honest evaluation.', text: 'A labelled synthetic set of 54 invoices, including a prompt-injection invoice. Model responses are recorded so evaluations replay offline and give the same numbers.' },
      { lead: 'Engineering.', text: 'Exact dependency pins (uv), ruff + mypy + pytest in CI, CI boots the real Docker Compose stack, Alembic migrations, and a demo on Render behind an access token with rate limits.' },
    ],
  },

  jobs: [
    {
      role: 'AI/ML Engineer Intern (Final-Year Project)',
      org: 'Ericsson',
      dates: 'Feb 2026 – Jun 2026',
      place: 'Algiers, Algeria',
      title: 'Federated SLA-breach early warning for LTE networks',
      stack: ['Python', 'LightGBM', 'PyTorch', 'Flower', 'SHAP', 'Streamlit'],
      intro: 'Built on real LTE KPI data (114 cells, 19 sites, 600 days).',
      bullets: [
        { lead: 'Early warning.', text: 'Predicted which LTE cells would breach their SLA KPI thresholds within 7 days. The model flagged 75% of new E-RAB drop degradations about 6 days ahead, against 55% for a breach-history baseline (PR-AUC 0.12 → 0.26).' },
        { lead: 'Leak-free evaluation.', text: 'Designed a rolling backtest with a gap before each test window, plus tests that change future data and check that no earlier feature moves. Each alert gets a plain-language explanation from SHAP.' },
        { lead: 'Traffic forecasting.', text: 'Forecast daily traffic per cell 1–7 days ahead at 9.7% WAPE (best baseline: 11.3%), with conformal prediction intervals calibrated so the 80% band really covers 80% of values.' },
        { lead: 'Incident triage.', text: 'Grouped 3,749 breach episodes into 2,117 incidents and routed each one to remote fix, technician visit or escalation. A day-1 persistence model lets the team skip about a quarter of technician trips.' },
        { lead: 'Change-point detection.', text: 'Detected KPI level shifts, validated on injected steps (90% of 3σ steps found). Found 16 network-wide shifts, including one that hit all 19 sites on the same day.' },
        { lead: 'Federated learning.', text: "One client per site with FedAvg, FedProx and per-site fine-tuning (PyTorch + Flower). FedProx reached 0.473 PR-AUC, against 0.421 for sites training alone and 0.516 with all data pooled, and beat a site's own model on 17 of 19 sites." },
        { lead: 'Ops dashboard.', text: 'A Streamlit app that replays the test period day by day: alert lists, incident triage with dispatch recommendations, cell drill-downs and network-wide views.' },
      ],
      note: 'The code is public; the raw data is under NDA and not included.',
      codeHref: `${GH}/lte-sla-early-warning`,
    },
    {
      role: 'Freelance Backend Developer',
      org: 'Janitou Food',
      orgHref: 'https://www.facebook.com/p/Janitou-Food-100068443000468/',
      dates: 'Mar 2025 – Jan 2026',
      place: 'Remote',
      title: 'Mobile ordering and delivery platform for a corporate catering business',
      stack: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Drizzle ORM', 'Zod', 'Firebase', 'JWT'],
      bullets: [
        { text: 'Full backend for a Flutter ordering app used daily by 100+ clients for about 300 meals a day. 15+ API modules with Zod validation and Swagger docs.' },
        { lead: 'Orders.', text: 'Same-day, future-dated and recurring orders. An idempotent cron job copies recurring orders in one transaction and skips weekends; a database constraint allows only one order per client per day.' },
        { lead: 'Tiered billing.', text: 'Price per meal depends on average daily volume per billing period, with the best rate across all of a company\'s branches. The server rejects receipts that don\'t match the calculated amount.' },
        { lead: 'Delivery and kitchen.', text: 'Drivers assigned by zone with an admin-set route order; kitchen prep totals from SQL aggregation, exported as Arabic text reports.' },
        { lead: 'Notifications and auth.', text: 'Firebase push for reminders and status updates; JWT auth with 5 roles, access/refresh tokens and Argon2 hashing.' },
        { lead: 'Production.', text: 'Scripted deploys, a staging environment, rotated logs and pre-commit lint hooks.' },
      ],
    },
    {
      role: 'Freelance Front-End Developer & Deployment',
      org: 'ElecSun Power',
      orgHref: 'https://www.elecsun-power.com/',
      dates: 'Jun 2025 – Oct 2025',
      place: 'Remote',
      title: 'Corporate site and online store for a solar energy company',
      stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'React Hook Form', 'Zod', 'Leaflet'],
      bullets: [
        { text: 'Built the public site (interactive Leaflet map of solar projects, catalog, cart, quote requests) and a separate admin app.' },
        { text: 'Built a solar sizing calculator that turns a customer\'s consumption into a recommended installation.' },
        { text: 'Integrated the Yalidine API for delivery tracking; deployed front end and back end to shared hosting.' },
      ],
    },
    {
      role: 'Freelance Backend Developer',
      org: 'Timgad Voyages',
      orgHref: 'https://www.timgad-voyages.com/',
      dates: 'Jan 2025 – Jul 2025',
      place: 'Remote',
      title: 'Ticket management API for a travel agency',
      stack: ['Python', 'FastAPI', 'SQLModel', 'PostgreSQL', 'Alembic', 'Docker', 'GitHub Actions'],
      bullets: [
        { text: 'Dynamic form builder: admins define fields per ticket sub-category and the API validates submissions against that definition.' },
        { text: 'Full ticket lifecycle, agent management, payment tracking and dashboard statistics. JWT auth with role-based access and async emails.' },
        { text: 'CI/CD: Docker images built in GitHub Actions, auto-updated with Watchtower, HTTPS via Caddy.' },
      ],
    },
    {
      role: 'Freelance Front-End Developer',
      org: 'Prosnel Agriculture',
      orgHref: 'https://www.prosnel.com/',
      dates: 'Sep 2024 – Mar 2025',
      place: 'Remote',
      title: 'Ordering and billing dashboard for a fertilizer manufacturer',
      stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Zustand', 'Zod'],
      bullets: [
        { text: 'Dashboard used by the manufacturer\'s 25 distributors to order fertilizers, follow invoices and track payments due.' },
        { text: 'Developed against a mocked API so the UI was ready before the backend; responsive on desktop and mobile.' },
      ],
    },
  ],

  degrees: [
    {
      name: 'M2 IA2S – Artificial Intelligence, Data Science & Cyber-Physical Systems',
      school: 'Université Paris-Est Île-de-France (UPEC)',
      schoolHref: 'https://www.u-pec.fr/fr/formation/double-diplome-du-graduate-program-intelligence-artificielle-gp-ia-master-intelligence-artificielle-science-des-donnees-et-systemes-cyber-physiques',
      dates: '2026 – 2027',
      place: 'Île-de-France, France',
      highlight: 'Double degree with the Graduate Programme IA certificate.',
      coursework: 'Optimization for AI · Probability & Statistics for AI · Machine Learning & Reinforcement Learning · Deep Learning & Foundation Models · Knowledge Representation & Automated Reasoning · Intelligent Robotics & Physical AI · Software Engineering for Deploying AI Systems',
      note: 'Includes a 5–6 month AI internship starting March 2027.',
    },
    {
      name: 'Master – Intelligent Computer Systems (SII)',
      school: 'USTHB',
      schoolHref: 'https://finfo.usthb.dz/pages/Master-Syst%C3%A8mes-Informatiques-Intelligents',
      dates: '2024 – 2026',
      place: 'Algiers, Algeria',
      coursework: 'Neural Networks & Machine Learning · Computer Vision · Data Mining · Information Retrieval · Metaheuristics · Multi-Agent Systems · Constraint Programming · Advanced Databases',
      note: 'Final-year project: federated SLA-breach early warning at Ericsson.',
    },
    {
      name: 'Bachelor – Information Systems & Software Engineering (ISIL)',
      school: 'USTHB',
      schoolHref: 'https://finfo.usthb.dz/pages/Licence-Ing%C3%A9nierie-des-Syst%C3%A8mes-d%E2%80%99Information-et-des-Logiciels',
      dates: '2021 – 2024',
      place: 'Algiers, Algeria',
      highlight: 'Ranked 9th of 153.',
      coursework: 'Algorithms & Data Structures · Probability & Statistics · Numerical Analysis · Graph Theory · Databases · Software Engineering · Operating Systems · Networks · Compilers',
    },
  ],

  events: eventsFor({ 1: '1st place', 2: '2nd place' }),

  community: [
    {
      role: 'Workshop speaker, GDG School',
      org: 'GDG Algiers',
      orgHref: 'https://gdgalgiers.dev/',
      dates: 'Dec 2024',
      text: 'Ran a backend workshop: an introduction to backend engineering, then a hands-on session where attendees built a REST API with me.',
    },
    {
      role: 'Member, Development Department',
      org: 'GDG Algiers',
      orgHref: 'https://gdgalgiers.dev/',
      dates: '2022 – 2025',
      text: "Worked on the club's event organisation platform.",
    },
  ],

  skills: [
    { group: 'Machine learning', items: 'PyTorch, LightGBM, scikit-learn, SHAP, federated learning (Flower), time-series forecasting, conformal prediction, change-point detection, leakage-safe backtesting' },
    { group: 'LLMs & agents', items: 'Gemini API (structured output, function calling), LangGraph, tool-loop design, RAG with pgvector, replayable evaluation, prompt-injection testing' },
    { group: 'Languages', items: 'Python, TypeScript / JavaScript, SQL, C' },
    { group: 'Data', items: 'pandas, NumPy, PyArrow, Matplotlib, Plotly, Streamlit, Jupyter' },
    { group: 'Backend', items: 'FastAPI, Pydantic, SQLAlchemy / SQLModel, Alembic, PostgreSQL, Node.js, Express, Drizzle ORM, Zod, JWT' },
    { group: 'Frontend', items: 'React, Vite, Tailwind CSS, TanStack Query, Zustand, React Hook Form, Leaflet' },
    { group: 'DevOps & tooling', items: 'Docker / Compose, GitHub Actions, Caddy, Nginx, uv, ruff, mypy, pytest, Git, Linux' },
  ],

  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'French', level: 'C1 (TCF)' },
    { name: 'English', level: 'C2 (EF SET)' },
  ],

  beyond: ['Swimming coach for children aged 5–10, summers 2025 and 2026.'],

  contact: {
    text: 'Open to AI / ML engineering internships in France from March 2027. The fastest way to reach me is email.',
    email: 'azizaissa2004@gmail.com',
    links: [
      { label: 'LinkedIn', href: LI },
      { label: 'GitHub', href: GH },
    ],
  },
};
