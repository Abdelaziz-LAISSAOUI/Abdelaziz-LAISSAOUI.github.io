
Final year project (PFE) interhsip 
02/2026 - 06/2026 Algiers, Algeria: Ericsson
Federated SLA-Breach Early Warning for LTE Networks
Final year project on real LTE KPI data from my internship (114 cells, 600 days) · Python, LightGBM, PyTorch, Flower, Streamlit
Code: https://github.com/Abdelaziz-LAISSAOUI/lte-sla-early-warning

- Built an early-warning system that predicts which LTE cells will breach their SLA KPI thresholds within 7 days. It warned of 75% of new E-RAB drop degradations about 6 days ahead, against 55% for a breach-history baseline (PR-AUC 0.12 → 0.26).
- Designed a backtest that keeps future data out of training: rolling time folds with a gap before each test window, plus tests that change future data and check that no earlier feature moves. Explained each alert in plain language with SHAP.
- Forecast daily traffic per cell 1–7 days ahead with 9.7% error (WAPE) vs 11.3% for the best baseline. Calibrated the uncertainty ranges with conformal prediction so the 80% range holds 80% of actual values (up from 75%). Used the forecast to rank alerts by traffic at risk.
- Grouped 3,749 breach episodes into 2,117 incidents and routed each to remote fix, technician visit or escalation. Built a model that predicts on day 1 whether an incident will persist, so the team can hold back about a quarter of technician trips for problems that clear by themselves.
- Detected KPI level shifts with change-point detection, checked against artificially injected steps (90% of 3σ steps found). Found 16 network-wide shifts, including one on all 19 sites on the same day.
- Trained the model with federated learning, one client per site (FedAvg, FedProx, per-site fine-tuning) in PyTorch and Flower. FedProx reached 0.473 PR-AUC vs 0.421 for sites training alone (0.516 with all data pooled), and the federated model beat a site's own model on 17 of 19 sites. Showed that differential privacy isn't viable with only 19 sites.
- Built a Streamlit dashboard that replays the test period day by day: alert lists, incident triage with dispatch recommendations, cell drill-downs and network-wide views.


Freelance
03/2025 – 01/2026 Algiers, Algeria: [Janitou Food](https://www.facebook.com/p/Janitou-Food-100068443000468/) 
Janitou Food: Mobile Ordering & Delivery Management for Catering · Freelance Backend Developer · Mar 2025 – Jan 2026
Node.js, TypeScript, Express, PostgreSQL, Drizzle ORM, Zod, Firebase Cloud Messaging, node-cron, JWT, Argon2

- Built the full backend for a Flutter ordering app used daily by 100+ clients (~300 meals/day): 15+ REST modules with Zod-validated, Swagger-documented endpoints.
- Built daily, future-dated and recurring orders. An idempotent cron job copies recurring clients' previous order in one transaction, handles weekends, and has a database-level (client, date) uniqueness guarantee.
- Added an ordering deadline the admin can change and a lock on processed orders, with all time logic pinned to the business timezone.
- Designed tiered billing. The per-meal price depends on the average meals/day in each billing period. Companies get the best rate across all their branches, and the server rejects payment receipts that don't match the calculated amount.
- Modelled company accounts with branches (self-referencing hierarchy). Each branch has its own login and history, and billing is grouped at company level.
- Built delivery planning: drivers assigned by zone, admin-defined route order, driver lists sorted by route, and per-driver loading summaries. When a client changes driver, their future orders move with them.
- Added kitchen prep summaries using SQL aggregation (meal × packaging × add-ons), plus ready-to-share Arabic text reports.
- Built push notifications with Firebase: scheduled order reminders, admin alerts for new orders, and client alerts for order updates. Bulk sends run in parallel so one bad token doesn't block the rest.
- Set up 5-role JWT auth with access and refresh tokens and Argon2 hashing, login by phone or email, account approval, and password reset by email.
- Shipped to production on shared hosting with scripted deploys, a staging environment, daily-rotated Pino logs and pre-commit lint hooks.



06/2025 – 10/2025 Algiers, Algeria: [ElecSun Power Website](https://www.elecsun-power.com/) – Renewable Energy & Industrial Electricity Solutions, Freelance Project – Front-End Developer & Deployment Engineer | React, TypeScript, FastAPI (backend by collaborator), cPanel
•Developed a corporate and e-commerce website for a company specializing in public lighting, solar energy, and industrial electricity.
•Client Side: interactive landing page with a dynamic solar project map, product catalog, service showcase, “Dimensionnement Solaire” calculator, shopping cart, and quotation request system.
•Integrated Facebook Pixel for analytics and Yalidine API for delivery tracking.
•Admin Side: secure authentication, full management for products, projects, quotes, orders, and solar simulations.
•Handled deployment of both front-end and back-end on shared hosting (cPanel).

01/2025 – 07/2025 Batna, Algeria: [Timgad Voyages](https://www.timgad-voyages.com/) - Travel Ticket Management System, A Dynamic Ticket Management Platform for Travel Agency Built with FastAPI
•Secure authentication (email confirmation, password reset) and role-based authorization
•Dynamic form builder for ticket creation per sub-category
•Ticket lifecycle management (creation, comments, status updates)
•Agent management and payment tracking
•Advanced admin dashboard with statistics and ticket filtering
•Full deployment pipeline with Docker, GitHub Actions, Watchtower, and Caddy for HTTPS and Nginx for serving the frontend


09/2024 – 03/2025 Medea, Algeria: [Prosnel Agriculture](https://www.prosnel.com/) [Facebook](www.facebook.com/p/Prosnel-Agriculture-100072553085284/) - React Dashboard for Orders and Products Management for agribusiness manufacturer, Devolped a comprehensive React dashboard for managing orders, products, suppliers, and enterprises, enhancing operational efficiency and user experience
•Order Management: Streamlined processes for archiving and returning orders, allowing for easy tracking and updates.
•Product Oversight: Efficiently manage product listings, including details on availability and status.
•Supplier Integration: Maintain supplier information and monitor supply chain operations for improved inventory management.
•Enterprise Management: Oversee multiple enterprise accounts, facilitating tailored management strategies for different business needs.
•Responsive Design: Utilized Tailwind CSS for a modern, responsive user interface, ensuring accessibility across devices.

