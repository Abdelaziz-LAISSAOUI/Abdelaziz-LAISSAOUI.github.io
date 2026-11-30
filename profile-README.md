## Hi, I'm Abdelaziz Laissaoui

**AI / ML engineer**, currently in an M2 in Artificial Intelligence & Data Science at UPEC (Île-de-France).\
**Looking for a 6-month AI / ML engineering internship (stage de fin d'études) from March 2027.**

I build machine learning and LLM systems that are correct first and evaluated honestly, and I ship them as deployed software. Before AI, I spent two years as a freelance developer building production apps for real clients.

🌐 [Portfolio](https://abdelaziz-laissaoui.github.io) · [LinkedIn](https://www.linkedin.com/in/abdelaziz-laissaoui-4426b9253/) · azizaissa2004@gmail.com\
🗣️ Arabic (native) · French (C1) · English (C2)

---

### 🔬 Featured work

**[invoice-agent](https://github.com/Abdelaziz-LAISSAOUI/invoice-agent): LLM agent for French supplier invoices** *(in progress)*\
Reads Factur-X, text PDFs and scans, validates them with deterministic checks (totals, per-rate VAT, SIREN/VAT checksums, legal mentions), proposes a balanced journal entry under the French chart of accounts (PCG), and sends doubtful cases to human review with a full audit log. The LLM never sets an amount. Evaluated on a labelled set of 54 synthetic invoices, including a prompt-injection case, with recorded model responses so the evals replay offline.\
`Python` `FastAPI` `LangGraph` `Gemini API` `PostgreSQL` `pgvector` `Streamlit` `Docker`

**[lte-sla-early-warning](https://github.com/Abdelaziz-LAISSAOUI/lte-sla-early-warning): Federated SLA-breach early warning for LTE networks**: final-year ML project at **Ericsson**\
Built on real KPIs from a live LTE network (19 sites, 114 cells, 600 days), with every result measured on a leakage-safe rolling backtest:
- Warns of **75%** of new E-RAB drop degradations about 6 days ahead (baseline: 55%).
- Forecasts traffic 1–7 days ahead at **9.7% WAPE**, with conformal intervals that hit their 80% target.
- Federated learning with one client per site: FedProx beats each site's own model on **17 of 19 sites**.

*The raw data is under NDA and is not in the repository.*\
`PyTorch` `LightGBM` `Flower` `SHAP` `Streamlit`

---

### 💼 Freelance (2024 – 2026)

- **Janitou Food:** full backend of a catering ordering app used daily by 100+ clients (about 300 meals/day): recurring orders, tiered billing, delivery routing, push notifications. `Node.js` `TypeScript` `PostgreSQL`
- **Timgad Voyages:** ticket management API with a dynamic form builder and CI/CD (Docker, GitHub Actions, Watchtower, Caddy). `FastAPI` `PostgreSQL`
- **ElecSun Power:** store and admin app for a solar company, with a solar sizing calculator. `React` `TypeScript`
- **Prosnel Agriculture:** ordering and billing dashboard used by 25 fertilizer distributors. `React` `TypeScript`

### 🏆 Hackathons

🥇 **1st place**, GHack Algiers 2024 (GDG Algiers) · 🥈 **2nd place**, Deliver the Future 2025 (Yalidine)

### 🤝 Community

Member of the [GDG Algiers](https://gdgalgiers.dev/) development department (2022 – 2025), where I worked on the club's event organisation platform. Ran a backend workshop at GDG School (Dec 2024): an introduction to backend engineering, then a hands-on session where we built a REST API.

---

### 🛠️ Stack

**AI / ML:** PyTorch · scikit-learn · LightGBM · SHAP · Flower · LangGraph · Gemini API · RAG / pgvector\
**Data:** Python · SQL · pandas · NumPy · Plotly · Streamlit · Jupyter\
**Backend & Ops:** FastAPI · PostgreSQL · SQLAlchemy · Node.js · TypeScript · Docker · GitHub Actions · pytest · mypy\
**Frontend:** React · Tailwind CSS · TanStack Query\
**Daily driver:** Linux · Sway · tmux · C
