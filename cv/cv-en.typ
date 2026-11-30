#import "template.typ": *
#show: cv
#set document(title: "Abdelaziz Laissaoui - AI/ML Engineer Intern CV")

#header(
  name: "Abdelaziz Laissaoui",
  title: "AI / Machine Learning Engineer Intern | 6-month internship from March 2027",
  contact: (
    [Île-de-France, France],
    [+33 PHONE],
    link("mailto:azizaissa2004@gmail.com")[azizaissa2004\@gmail.com],
  ),
  links: (
    link("https://abdelaziz-laissaoui.github.io")[abdelaziz-laissaoui.github.io],
    link("https://www.linkedin.com/in/abdelaziz-laissaoui-4426b9253/")[linkedin.com/in/abdelaziz-laissaoui-4426b9253],
    link("https://github.com/Abdelaziz-LAISSAOUI")[github.com/Abdelaziz-LAISSAOUI],
  ),
)

#section("Summary")
M2 AI & Data Science student (UPEC, Île-de-France) with a final-year ML project at Ericsson on real LTE network data: breach prediction, time-series forecasting and federated learning, all evaluated on a leakage-safe backtest. I currently build an LLM agent with LangGraph, structured output and offline-replayable evaluation. 2 years of freelance software delivery: I ship Python/FastAPI services with Docker and CI to production.

#section("Education")
#entry([M2 Artificial Intelligence, Data Science & Cyber-Physical Systems (IA2S) + Graduate Programme AI], [2026 – 2027], sub: [Université Paris-Est Île-de-France (UPEC), France])
Deep Learning & Foundation Models, Machine Learning & Reinforcement Learning, Optimization for AI, Software Engineering for AI Systems.
#entry([Master in Intelligent Computer Systems (SII)], [2024 – 2026], sub: [USTHB, Algiers, Algeria])
Neural Networks & ML, Computer Vision, Data Mining, Information Retrieval, Metaheuristics.
#entry([Bachelor in Information Systems & Software Engineering], [2021 – 2024], sub: [USTHB, Algiers, Algeria])
Ranked 9th of 153. Algorithms, Probability & Statistics, Databases, Software Engineering, Operating Systems.

#section("Experience")
#entry([AI / ML Engineer Intern (final-year project) – Ericsson], [Feb 2026 – Jun 2026], sub: [Algiers, Algeria | Python, PyTorch, LightGBM, Flower, SHAP, Streamlit | github.com/Abdelaziz-LAISSAOUI/lte-sla-early-warning])
- Built an early-warning system predicting SLA breaches 7 days ahead on 114 LTE cells (600 days of KPIs): warned of 75% of new E-RAB drop degradations about 6 days in advance vs 55% for the baseline (PR-AUC 0.12 → 0.26).
- Designed a rolling backtest with leakage tests, so every result is measured only on data the model could not have seen; explained each alert with SHAP.
- Forecast daily traffic 1–7 days ahead at 9.7% WAPE (baseline 11.3%) with conformal prediction intervals calibrated to their 80% target.
- Trained a multi-task GRU with federated learning across 19 sites (FedAvg, FedProx, fine-tuning): FedProx reached 0.473 PR-AUC vs 0.421 local-only and beat a site's own model on 17 of 19 sites.
- Grouped 3,749 breaches into 2,117 incidents with remote / field / escalate triage; a persistence model can avoid about 25% of technician trips. Delivered as a Streamlit dashboard.

#entry([Freelance Backend Developer – Janitou Food], [Mar 2025 – Jan 2026], sub: [Remote | Node.js, TypeScript, Express, PostgreSQL, Drizzle ORM, Firebase])
- Built the complete backend of a catering ordering app used daily by 100+ clients (about 300 meals/day): 15+ REST modules, recurring orders run by an idempotent scheduled job, tiered billing, delivery routing, push notifications, JWT auth with 5 roles.
- Enforced business rules in the database and server (one order per client per day, order deadlines in the business timezone, receipts checked against computed bills); deployed with staging, scripted releases and rotated logs.

#entry([Freelance Developer – Timgad Voyages, ElecSun Power, Prosnel Agriculture], [Sep 2024 – Oct 2025], sub: [Remote | Python, FastAPI, PostgreSQL, Docker, GitHub Actions, React, TypeScript])
- Timgad Voyages: ticket management API in FastAPI with a dynamic form builder and role-based access; CI/CD with Docker, GitHub Actions, Watchtower and Caddy.
- ElecSun Power: React/TypeScript store and admin app for a solar company, including a solar sizing calculator and an interactive map.
- Prosnel Agriculture: React ordering and billing dashboard used by 25 fertilizer distributors.

#section("Projects")
#entry([Invoice Agent – LLM agent for French supplier invoices], [2026], sub: [Python, FastAPI, LangGraph, Gemini API, PostgreSQL, pgvector, Docker | github.com/Abdelaziz-LAISSAOUI/invoice-agent])
- Agent that reads invoices (Factur-X, PDF, scans), validates them with deterministic checks and proposes a balanced accounting entry; the LLM never sets amounts, and doubtful cases go to human review with a full audit log.
- Built a labelled 54-invoice evaluation set, including a prompt-injection case, with recorded model responses so evaluations replay offline; tested with pytest and mypy in CI, deployed with Docker.

#section("Skills")
*AI / ML:* PyTorch, scikit-learn, LightGBM, SHAP, LLM agents, LangGraph, RAG, pgvector, prompt engineering, LLM evaluation, federated learning (Flower), time-series forecasting, conformal prediction \
*Languages & data:* Python, SQL, TypeScript, C, pandas, NumPy, Jupyter, Streamlit, Plotly \
*Engineering:* FastAPI, PostgreSQL, SQLAlchemy, REST APIs, Docker, GitHub Actions, CI/CD, Git, Linux, pytest \
*Languages:* Arabic (native), French (C1, TCF), English (C2, EF SET)

#section("Awards")
1st place, GHack Algiers 2024 (GDG Algiers) | 2nd place, Deliver the Future 2025 (Yalidine) | 7 more hackathons and CTFs
