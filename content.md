# Portfolio content (rewritten draft)

Target role: **AI / ML Engineer**. Experience is ordered so the AI work comes first. The freelance entries are kept short and focused on outcomes.

---

## Featured project

### [Invoice Agent](https://github.com/Abdelaziz-LAISSAOUI/invoice-agent): LLM agent for French supplier invoices · *In progress, Nov 2026*
Python · FastAPI · LangGraph · Gemini API · PostgreSQL + pgvector · Streamlit · Docker · GitHub Actions · Render

Processes supplier invoices for a French accounting firm. It reads the invoice, checks it, proposes the journal entry, and sends doubtful cases to a human. The priorities, in order, are: correct, measured, readable, deployable.

- **Three input types.** Factur-X invoices are read straight from their embedded XML, with no model involved. Text PDFs and scans are read by Gemini with schema-constrained structured output.
- **Deterministic checks before any LLM judgment.** Pure-function checks cover totals, per-rate VAT (EN 16931 rounding), SIREN/SIRET/VAT-number checksums, duplicates, buyer identity and the legal mentions required by BOFiP. The checksum code is tested against an independent library on thousands of random numbers.
- **The LLM never touches the money.** The agent (a LangGraph graph) chooses PCG accounts, and Python computes the balanced journal entry and decides the VAT treatment from facts on the invoice. Unsupported cases, such as non-deductible VAT, go to review. *Next:* RAG over BOFiP (pgvector) to cite the official rule behind each VAT decision.
- **Agent design.** Uses a hand-written tool loop instead of automatic function calling, with a call budget, logging of every step and a forced final answer. Anything doubtful goes to a human review queue: a failed check, a warning, a new supplier, or text that looks like instructions. Every decision lands in an audit log.
- **Prompt-injection defence in three layers.** The document is wrapped and marked as untrusted, the extractor reports any instructions it finds (which sends the invoice to review), and the model can't set amounts or approve anything.
- **Honest evaluation.** A labelled synthetic set of 54 invoices: Factur-X with known injected errors, text PDFs, scans, reverse charge, a fixed asset, and a **prompt-injection invoice**. Model responses are recorded so evaluations can be replayed offline and give the same numbers.
- **Engineering.** Exact dependency pins (uv), ruff + mypy + pytest in CI, CI boots the real Docker Compose stack, Alembic migrations, and a demo on Render behind an access token with rate limits.

> TODO once finished: add the headline evaluation numbers (extraction accuracy, check precision/recall, how often the agent correctly sends a case to review) and the demo link.

---

## Experience

### AI/ML Engineer Intern (Final-Year Project) · Ericsson
**Feb 2026 – Jun 2026 · Algiers, Algeria**
**Federated SLA-Breach Early Warning for LTE Networks**
Python · LightGBM · PyTorch · Flower · SHAP · Streamlit
Code: [lte-sla-early-warning](https://github.com/Abdelaziz-LAISSAOUI/lte-sla-early-warning) (raw data under NDA, not included)

Built on real LTE KPI data (114 cells, 19 sites, 600 days).

- **Early warning.** Predicted which LTE cells would breach their SLA KPI thresholds within 7 days. The model flagged 75% of new E-RAB drop degradations about 6 days ahead, against 55% for a breach-history baseline (PR-AUC 0.12 → 0.26).
- **Leak-free evaluation.** Designed a rolling backtest with a gap before each test window. Added tests that change future data and check that no earlier feature moves. Each alert gets a plain-language explanation from SHAP.
- **Traffic forecasting.** Forecast daily traffic per cell 1–7 days ahead at 9.7% WAPE (best baseline: 11.3%). Calibrated the uncertainty bands with conformal prediction so the 80% interval really covers 80% of values (up from 75%). Used the forecast to rank alerts by traffic at risk.
- **Incident triage.** Grouped 3,749 breach episodes into 2,117 incidents and routed each one to remote fix, technician visit or escalation. A day-1 persistence model lets the team skip about a quarter of technician trips for problems that clear by themselves.
- **Change-point detection.** Detected KPI level shifts and checked the method on artificially injected steps (90% of 3σ steps found). Found 16 network-wide shifts, including one that hit all 19 sites on the same day.
- **Federated learning.** Trained one client per site with FedAvg, FedProx and per-site fine-tuning (PyTorch + Flower). FedProx reached 0.473 PR-AUC, against 0.421 for sites training alone and 0.516 with all data pooled. It beat a site's own model on 17 of 19 sites. Also showed that differential privacy isn't viable with only 19 clients.
- **Ops dashboard.** Built a Streamlit app that replays the test period day by day: alert lists, incident triage with dispatch recommendations, cell drill-downs and network-wide views.

> Portfolio note: show dashboard screenshots or a demo **with synthetic or anonymised data only**. No real Ericsson data.

---

### Freelance Backend Developer · [Janitou Food](https://www.facebook.com/p/Janitou-Food-100068443000468/)
**Mar 2025 – Jan 2026 · Remote (Algiers, Algeria)**
**Mobile ordering and delivery platform for a corporate catering business**
Node.js · TypeScript · Express · PostgreSQL · Drizzle ORM · Zod · Firebase Cloud Messaging · JWT

- Built the full backend for a Flutter ordering app, distributed to clients as an APK. It's used daily by 100+ clients for about 300 meals a day. The API has 15+ modules with Zod validation and Swagger docs.
- **Orders.** Same-day, future-dated and recurring orders. An idempotent cron job copies each recurring client's previous order in one transaction and skips weekends. A database constraint allows only one order per client per day. Admins can change the ordering deadline, processed orders are locked, and all time logic runs in the business timezone.
- **Tiered billing.** The price per meal depends on the average meals per day over each billing period. Companies get the best rate across all their branches. The server rejects payment receipts that don't match the calculated amount.
- **Company accounts.** Companies have branches (self-referencing hierarchy). Each branch has its own login and order history, and billing is grouped at company level.
- **Delivery and kitchen.** Drivers are assigned by zone with an admin-set route order, and each driver gets a loading summary. When a client changes driver, their future orders move too. Kitchen prep totals come from SQL aggregation (meal × packaging × add-ons) and are exported as Arabic text reports ready to share.
- **Notifications and auth.** Firebase push for scheduled reminders, new-order alerts and order-status updates. Bulk sends run in parallel so one bad token doesn't block the rest. JWT auth with 5 roles and access/refresh tokens, Argon2 hashing, account approval and password reset by email.
- **Production.** Scripted deploys, a staging environment, daily-rotated Pino logs and pre-commit lint hooks.

---

### Freelance Front-End Developer & Deployment · [ElecSun Power](https://www.elecsun-power.com/)
**Jun 2025 – Oct 2025 · Remote (Algiers, Algeria)**
**Corporate site and online store for a solar energy and industrial electricity company**
React 19 · TypeScript · Vite · Tailwind CSS · TanStack Query · React Hook Form · Zod · Leaflet · cPanel (FastAPI backend by a collaborator)

- Built two front ends: the public site and a separate admin app.
- Public site: a landing page with an interactive Leaflet map of solar projects, a product catalog, a services showcase, a cart and quote requests. Images are optimized at build time (sharp, SVGO) so pages load fast.
- Built a **solar sizing calculator** ("Dimensionnement Solaire") that turns a customer's consumption into a recommended installation.
- Integrated the Yalidine API for delivery tracking and Facebook Pixel for analytics.
- Admin app: JWT login and management of products, projects, quotes, orders and saved solar simulations, with forms validated by React Hook Form + Zod.
- Deployed both the front end and the back end to shared hosting (cPanel).

---

### Freelance Backend Developer · [Timgad Voyages](https://www.timgad-voyages.com/)
**Jan 2025 – Jul 2025 · Remote (Batna, Algeria)**
**Ticket management API for a travel agency**
Python · FastAPI · SQLModel / SQLAlchemy · PostgreSQL · Alembic · Pydantic · Docker · GitHub Actions

- Built the backend API. The front end was built by another developer.
- Built a **dynamic form builder**: admins define the fields for each ticket sub-category, and the API validates submitted tickets against that definition.
- Implemented the full ticket lifecycle (creation, comments, status changes), agent management and payment tracking. Statistics and filtering endpoints power the admin dashboard.
- Auth: JWT, bcrypt password hashing, role-based access control, and email confirmation and password reset sent asynchronously (aiosmtplib + Jinja2 templates). Schema changes are versioned with Alembic migrations.
- **Deployment.** Docker images built in GitHub Actions and updated automatically with Watchtower. Caddy handles HTTPS and Nginx serves the front end.

---

### Freelance Front-End Developer · [Prosnel Agriculture](https://www.prosnel.com/) ([Facebook](https://www.facebook.com/p/Prosnel-Agriculture-100072553085284/))
**Sep 2024 – Mar 2025 · Remote (Médéa, Algeria)**
**Ordering and billing dashboard for a fertilizer manufacturer and its distributor network**
React · TypeScript · Vite · Tailwind CSS · TanStack Query · Zustand · React Hook Form · Zod · Axios

- Built the dashboard (front end only) that the manufacturer's **25 distributors** use to order fertilizers, follow their invoices and track payments due.
- Developed against a mocked API (json-server) so the UI was ready before the backend. Server state lives in TanStack Query, client state in Zustand, and forms are validated by schema with Zod. Auth uses JWT.
- **Orders:** placing, tracking, archiving and returns.
- **Catalog:** product listings with availability and status.
- **Distributors and companies:** profiles for each distributor, management of several company accounts, and visibility on supply.
- Responsive Tailwind UI that works on desktop and mobile.

---

## Education

### Master 2 IA2S – Artificial Intelligence, Data Science & Cyber-Physical Systems (Graduate Programme IA)
**[Université Paris-Est Île-de-France (UPEC)](https://www.u-pec.fr/fr/formation/double-diplome-du-graduate-program-intelligence-artificielle-gp-ia-master-intelligence-artificielle-science-des-donnees-et-systemes-cyber-physiques) · 2026 – 2027 · Île-de-France, France**
Double degree: M2 IA2S + Graduate Programme IA certificate.
Coursework: Optimization for AI · Probability & Statistics for AI · Feature Engineering · Machine Learning & Reinforcement Learning · Deep Learning & Foundation Models · Emerging AI Paradigms · Knowledge Representation & Automated Reasoning · Intelligent Robotics & Physical AI · Software Engineering for Deploying AI Systems · Deep Innovation Lab (research project written up as a paper)
Includes a 5–6 month AI internship starting March 2027.

### Master – Intelligent Computer Systems (SII)
**[USTHB](https://finfo.usthb.dz/pages/Master-Syst%C3%A8mes-Informatiques-Intelligents) · 2024 – 2026 · Algiers, Algeria**
Coursework: Neural Networks & Machine Learning · Computer Vision · Data Mining · Information Retrieval · Metaheuristics & Evolutionary Algorithms · Multi-Agent Systems · Knowledge Representation & Reasoning · Constraint Programming · Algorithm Design & Complexity · Advanced Databases
Final-year project: Federated SLA-breach early warning at Ericsson (see Experience).

### Bachelor – Information Systems & Software Engineering (ISIL)
**[USTHB](https://finfo.usthb.dz/pages/Licence-Ing%C3%A9nierie-des-Syst%C3%A8mes-d%E2%80%99Information-et-des-Logiciels) · 2021 – 2024 · Algiers, Algeria**
**Ranked 9th of 153.**
Coursework: Algorithms & Data Structures · Probability & Statistics · Numerical Analysis · Graph Theory · Databases · Software Engineering · Operating Systems · Networks · Compilers

---

## Hackathons & Competitions

| Date | Event | Organiser | Result | Image |
|---|---|---|---|---|
| 11/2025 | [Deliver the Future](https://www.instagram.com/deliver.the.future/) | [Yalidine](https://yalidine-express.com.dz/) | **2nd place** | deliver_the_future_yalidine*.jpg |
| 10/2024 | DevFest Algiers 2024 | [GDG Algiers](https://gdgalgiers.dev/) | Participant | devfest2024.jpg, devfest.JPG |
| 03/2024 | [GHack Algiers](https://www.linkedin.com/posts/abdelaziz-laissaoui-4426b9253_ugcPost-7170887111032688640-ewxX/) | [GDG Algiers](https://gdgalgiers.dev/) | **1st place** | Ghack.jpg, Ghack2.jpg |
| 10/2023 | [Junction x Algiers](https://www.instagram.com/p/CyEkTPMIRrp/) | [CELEC USTHB](https://www.linkedin.com/company/celecusthb/) | Participant | junction.jpg |
| 03/2023 | [MicroHack](https://www.linkedin.com/posts/abdelaziz-laissaoui-4426b9253_first-experiences-are-always-the-one-we-share-7041909766733885441-gik8/) | [Micro Club](https://www.microclub.info/) | Participant | micro_hack.jpg, micro_hack_2.jpg |
| 03/2023 | [IWD'23 Algiers](https://gdg.community.dev/events/details/google-gdg-algiers-presents-iwd23-algiers/) | [GDG Algiers](https://gdgalgiers.dev/) | Participant | iwd.jpg |
| 02/2023 | [Hack.INI 2k23 CTF](https://github.com/Shellmates/HackINI-2k23-public) | [Shellmates](https://www.shellmates.club/) | Participant | – |
| 10/2022 | [GDG Algiers CTF](https://gdgalgiers.dev/events/gdg-algiers-ctf) | [GDG Algiers](https://gdgalgiers.dev/) | Participant | – |
| 03/2022 | Algiers'UP | [ETIC Club](https://www.etic-club.com/) | Participant | algiersup.jpg |

_To fill in for each event: what you built, the team size, your role and the stack._

---

## Skills

- **Languages:** Python, TypeScript / JavaScript, SQL, C
- **Machine learning:** PyTorch, LightGBM, scikit-learn, SHAP, federated learning (Flower: FedAvg, FedProx), time-series forecasting, conformal prediction, change-point detection (ruptures), leakage-safe backtesting
- **LLMs and agents:** Gemini API (structured output, function calling), LangGraph, tool-loop design, RAG with pgvector, evaluation with recorded and replayed responses, prompt-injection testing
- **Data:** pandas, NumPy, PyArrow, Matplotlib, Plotly, Streamlit, Jupyter
- **Backend:** FastAPI, Pydantic, SQLAlchemy / SQLModel, Alembic, PostgreSQL, Node.js, Express, Drizzle ORM, Zod, JWT
- **Frontend:** React, Vite, Tailwind CSS, TanStack Query, Zustand, React Hook Form, Leaflet
- **DevOps and tooling:** Docker / Compose, GitHub Actions, Caddy, Nginx, Watchtower, Render, cPanel, uv, ruff, mypy, pytest, Git
- **Daily environment:** Linux as daily driver, Sway, tmux

## Languages

- **Arabic:** native
- **French:** C1 (TCF)
- **English:** C2 (EF SET)

---

## Community & Speaking

- **Workshop speaker, GDG School** · [GDG Algiers](https://gdgalgiers.dev/) · 12/2024\
  Ran a backend workshop: an introduction to backend engineering, then a hands-on session where attendees built a REST API with me.
- **Member, Development Department** · [GDG Algiers](https://gdgalgiers.dev/) · 2022 – 2025\
  Worked on the club's event organisation platform.

---

## Beyond tech

- **Swimming coach** for children aged 5–10, summers 2025 and 2026.
