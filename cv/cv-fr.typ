#import "template.typ": *
#show: cv
#set text(lang: "fr")
#set document(title: "Abdelaziz Laissaoui - CV Stage Ingénieur IA / Machine Learning")

#header(
  name: "Abdelaziz Laissaoui",
  title: "Stage de fin d'études Ingénieur IA / Machine Learning | 6 mois à partir de mars 2027",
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

#section("Profil")
M2 IA & Science des données (UPEC). PFE en machine learning chez Ericsson sur données réelles d'un réseau LTE : prédiction de SLA, séries temporelles, apprentissage fédéré. Je développe un agent LLM (LangGraph, évaluation rejouable). 2 ans de freelance : mise en production de services Python/FastAPI avec Docker et CI.

#section("Formation")
#entry([M2 Intelligence Artificielle, Science des Données et Systèmes Cyber-Physiques (IA2S)], [2026 – 2027], sub: [Université Paris-Est Île-de-France (UPEC), France | double diplôme avec le Graduate Programme IA])
Deep learning et modèles de fondation, apprentissage par renforcement, optimisation pour l'IA, ingénierie des systèmes d'IA.
#entry([Master Systèmes Informatiques Intelligents (SII)], [2024 – 2026], sub: [USTHB, Alger, Algérie])
Réseaux de neurones et apprentissage automatique, vision artificielle, data mining, recherche d'information, métaheuristiques.
#entry([Licence Ingénierie des Systèmes d'Information et des Logiciels (ISIL)], [2021 – 2024], sub: [USTHB, Alger, Algérie])
Classé 9e sur 153. Algorithmique, probabilités et statistiques, bases de données, génie logiciel, systèmes d'exploitation.

#section("Expérience")
#entry([Stagiaire Ingénieur IA / ML (projet de fin d'études) – Ericsson], [févr. 2026 – juin 2026], sub: [Alger, Algérie | Python, PyTorch, LightGBM, Flower, SHAP, Streamlit | github.com/Abdelaziz-LAISSAOUI/lte-sla-early-warning])
- Système d'alerte précoce qui prédit les dépassements de SLA à 7 jours sur 114 cellules LTE (600 jours de KPI) : 75 % des nouvelles dégradations du taux de coupure E-RAB signalées environ 6 jours à l'avance, contre 55 % pour la référence (PR-AUC 0,12 → 0,26).
- Backtest glissant avec tests anti-fuite de données ; chaque alerte est expliquée avec SHAP.
- Prévision du trafic journalier à 1–7 jours avec 9,7 % de WAPE (référence 11,3 %) et intervalles par prédiction conforme calibrés sur leur cible de 80 %.
- GRU multi-tâches entraîné en apprentissage fédéré sur 19 sites (FedAvg, FedProx, fine-tuning) : FedProx atteint 0,473 de PR-AUC contre 0,421 en local et bat le modèle propre au site sur 17 sites sur 19.
- 3 749 dépassements regroupés en 2 117 incidents, triés en correction à distance / intervention terrain / escalade ; un modèle de persistance permet d'éviter environ 25 % des déplacements de techniciens. Tableau de bord Streamlit.

#entry([Développeur backend freelance – Janitou Food], [mars 2025 – janv. 2026], sub: [À distance | Node.js, TypeScript, Express, PostgreSQL, Drizzle ORM, Firebase])
- Backend complet d'une application de commande de repas utilisée chaque jour par plus de 100 clients (environ 300 repas/jour) : 15+ modules REST, commandes récurrentes via une tâche planifiée idempotente, facturation par paliers, tournées de livraison, notifications push, authentification JWT à 5 rôles.
- Règles métier garanties en base et côté serveur (une commande par client et par jour, reçus vérifiés contre la facture calculée) ; préproduction et déploiements scriptés.

#entry([Développeur freelance – Timgad Voyages, ElecSun Power, Prosnel Agriculture], [sept. 2024 – oct. 2025], sub: [À distance | Python, FastAPI, PostgreSQL, Docker, GitHub Actions, React, TypeScript])
- Timgad Voyages : API de gestion de tickets en FastAPI avec générateur de formulaires dynamiques et contrôle d'accès par rôles ; CI/CD avec Docker, GitHub Actions, Watchtower et Caddy.
- ElecSun Power : boutique et back-office React/TypeScript pour une entreprise solaire, avec calculateur de dimensionnement solaire et carte interactive.
- Prosnel Agriculture : tableau de bord React de commande et de facturation utilisé par 25 distributeurs d'engrais.

#section("Projets")
#entry([Invoice Agent – agent LLM pour les factures fournisseurs françaises], [2026], sub: [Python, FastAPI, LangGraph, Gemini API, PostgreSQL, pgvector, Docker | github.com/Abdelaziz-LAISSAOUI/invoice-agent])
- Agent qui lit les factures (Factur-X, PDF, scans), les valide par des contrôles déterministes et propose une écriture comptable équilibrée selon le PCG ; le LLM ne fixe jamais les montants et les cas douteux partent en revue humaine avec un journal d'audit complet.
- Jeu d'évaluation de 54 factures annotées, dont un cas d'injection de prompt, avec réponses du modèle enregistrées pour rejouer les évaluations hors ligne ; pytest et mypy en CI.

#section("Compétences")
*IA / ML :* PyTorch, scikit-learn, LightGBM, SHAP, agents LLM, LangGraph, RAG, pgvector, prompt engineering, évaluation de LLM, apprentissage fédéré (Flower), prévision de séries temporelles, prédiction conforme \
*Langages et données :* Python, SQL, TypeScript, C, pandas, NumPy, Jupyter, Streamlit, Plotly \
*Ingénierie :* FastAPI, PostgreSQL, SQLAlchemy, API REST, Docker, GitHub Actions, CI/CD, Git, Linux, pytest \
*Langues :* arabe (langue maternelle), français (C1, TCF), anglais (C2, EF SET)

#section("Distinctions")
1re place GHack Algiers 2024 (GDG Algiers) | 2e place Deliver the Future 2025 (Yalidine) | 7 autres hackathons et CTF
