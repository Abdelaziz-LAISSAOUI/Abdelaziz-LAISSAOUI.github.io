import { en } from './en';
import { eventsFor } from './events';
import type { Content } from './types';

export const fr: Content = {
  meta: {
    title: 'Abdelaziz Laissaoui · Ingénieur IA / ML',
    description:
      "Ingénieur IA / ML, M2 IA & Science des données à l'UPEC. Recherche un stage de fin d'études de 6 mois en IA / ML à partir de mars 2027.",
  },
  nav: { work: 'Projet', experience: 'Expérience', education: 'Formation', events: 'Hackathons', skills: 'Compétences' },
  hero: {
    greeting: 'Bonjour, je suis Abdelaziz Laissaoui',
    role: 'Ingénieur IA / ML',
    status: "Recherche un stage de fin d'études de 6 mois en IA / ML à partir de mars 2027 · Île-de-France, France",
    pitch:
      "Je conçois des systèmes de machine learning et de LLM fiables avant tout, évalués honnêtement, et je les livre sous forme de logiciels déployés. Avant l'IA, j'ai passé deux ans comme développeur freelance à mettre en production des applications pour de vrais clients.",
    cvLabel: 'Télécharger le CV',
    cvHref: 'cv/Abdelaziz_Laissaoui_CV_FR.pdf',
    contactLabel: 'Me contacter',
  },
  sections: {
    featured: 'Projet phare',
    experience: 'Expérience',
    education: 'Formation',
    events: 'Hackathons & compétitions',
    eventsIntro: 'Neuf hackathons et CTF depuis 2022, dont deux podiums.',
    community: 'Communauté & interventions',
    skills: 'Compétences',
    languages: 'Langues',
    beyond: 'En dehors de la tech',
    contact: 'Contact',
  },
  labels: { stack: 'Technologies', coursework: 'Enseignements', viewCode: 'Voir sur GitHub', participant: 'Participant', photos: 'Photos' },

  featured: {
    ...en.featured,
    tagline: 'Agent LLM pour les factures fournisseurs françaises',
    status: 'En cours · nov. 2026',
    intro:
      "Traite les factures fournisseurs d'un cabinet comptable français : il lit la facture, la contrôle, propose l'écriture comptable et envoie les cas douteux à un humain. Les priorités, dans l'ordre : juste, mesuré, lisible, déployable.",
    bullets: [
      { lead: "Trois types d'entrée.", text: "Les factures Factur-X sont lues directement depuis leur XML embarqué, sans modèle. Les PDF texte et les scans sont lus par Gemini avec une sortie structurée contrainte par schéma." },
      { lead: 'Des contrôles déterministes avant tout jugement du LLM.', text: "Des fonctions pures vérifient les totaux, la TVA par taux (arrondis EN 16931), les clés de contrôle SIREN/SIRET/TVA, les doublons, l'identité de l'acheteur et les mentions légales exigées par le BOFiP. Le code des clés de contrôle est testé contre une bibliothèque indépendante sur des milliers de numéros aléatoires." },
      { lead: "Le LLM ne touche jamais aux montants.", text: "L'agent (un graphe LangGraph) choisit les comptes du PCG ; Python calcule l'écriture équilibrée et décide du traitement de TVA à partir des faits de la facture. Les cas non gérés, comme la TVA non déductible, partent en revue. Prochaine étape : un RAG sur le BOFiP (pgvector) pour citer la règle officielle derrière chaque décision de TVA." },
      { lead: "Conception de l'agent.", text: "Une boucle d'outils écrite à la main plutôt que l'appel de fonctions automatique, avec un budget d'appels, la journalisation de chaque étape et une réponse finale forcée. Tout cas douteux part dans une file de revue humaine, et chaque décision est inscrite dans un journal d'audit." },
      { lead: "Défense contre l'injection de prompt en trois couches.", text: "Le document est encapsulé et marqué comme non fiable, l'extracteur signale toute instruction trouvée (ce qui envoie la facture en revue), et le modèle ne peut ni fixer de montant ni rien approuver." },
      { lead: 'Une évaluation honnête.', text: "Un jeu synthétique annoté de 54 factures, dont une facture d'injection de prompt. Les réponses du modèle sont enregistrées pour rejouer les évaluations hors ligne avec les mêmes résultats." },
      { lead: 'Ingénierie.', text: "Dépendances figées (uv), ruff + mypy + pytest en CI, la CI démarre la vraie stack Docker Compose, migrations Alembic, et une démo sur Render protégée par jeton d'accès avec limitation de débit." },
    ],
  },

  jobs: [
    {
      ...en.jobs[0],
      role: "Stagiaire Ingénieur IA / ML (projet de fin d'études)",
      dates: 'févr. 2026 – juin 2026',
      place: 'Alger, Algérie',
      title: 'Alerte précoce fédérée des dépassements de SLA sur réseau LTE',
      intro: "Sur des données KPI réelles d'un réseau LTE (114 cellules, 19 sites, 600 jours).",
      bullets: [
        { lead: 'Alerte précoce.', text: 'Prédiction des cellules LTE qui dépasseront leurs seuils de SLA dans les 7 jours : 75 % des nouvelles dégradations du taux de coupure E-RAB signalées environ 6 jours à l\'avance, contre 55 % pour une référence basée sur l\'historique (PR-AUC 0,12 → 0,26).' },
        { lead: 'Évaluation sans fuite de données.', text: "Backtest glissant avec un intervalle avant chaque fenêtre de test, et des tests qui modifient les données futures pour vérifier qu'aucune variable passée ne bouge. Chaque alerte est expliquée en langage clair avec SHAP." },
        { lead: 'Prévision du trafic.', text: 'Trafic journalier par cellule prévu à 1–7 jours avec 9,7 % de WAPE (meilleure référence : 11,3 %), et intervalles par prédiction conforme calibrés pour que la bande à 80 % couvre réellement 80 % des valeurs.' },
        { lead: 'Triage des incidents.', text: "3 749 épisodes de dépassement regroupés en 2 117 incidents, chacun orienté vers correction à distance, intervention terrain ou escalade. Un modèle de persistance à J+1 permet d'éviter environ un quart des déplacements de techniciens." },
        { lead: 'Détection de ruptures.', text: 'Détection des changements de niveau des KPI, validée sur des sauts injectés (90 % des sauts de 3σ retrouvés). 16 ruptures à l\'échelle du réseau identifiées, dont une touchant les 19 sites le même jour.' },
        { lead: 'Apprentissage fédéré.', text: 'Un client par site avec FedAvg, FedProx et fine-tuning par site (PyTorch + Flower). FedProx atteint 0,473 de PR-AUC, contre 0,421 en local et 0,516 avec toutes les données centralisées, et bat le modèle propre au site sur 17 sites sur 19.' },
        { lead: "Tableau de bord d'exploitation.", text: "Une application Streamlit qui rejoue la période de test jour par jour : listes d'alertes, triage des incidents avec recommandations d'intervention, détail par cellule et vues réseau." },
      ],
      note: 'Le code est public ; les données brutes sont sous NDA et ne sont pas incluses.',
    },
    {
      ...en.jobs[1],
      role: 'Développeur backend freelance',
      dates: 'mars 2025 – janv. 2026',
      place: 'À distance',
      title: "Plateforme mobile de commande et de livraison pour un traiteur d'entreprise",
      bullets: [
        { text: "Backend complet d'une application Flutter de commande utilisée chaque jour par plus de 100 clients pour environ 300 repas. Plus de 15 modules d'API avec validation Zod et documentation Swagger." },
        { lead: 'Commandes.', text: "Commandes du jour, à date future et récurrentes. Une tâche planifiée idempotente recopie les commandes récurrentes en une seule transaction et saute les week-ends ; une contrainte en base n'autorise qu'une commande par client et par jour." },
        { lead: 'Facturation par paliers.', text: "Le prix du repas dépend du volume moyen journalier sur la période, avec le meilleur tarif sur l'ensemble des succursales d'une entreprise. Le serveur rejette les reçus qui ne correspondent pas au montant calculé." },
        { lead: 'Livraison et cuisine.', text: "Livreurs affectés par zone avec un ordre de tournée défini par l'admin ; totaux de préparation calculés par agrégation SQL et exportés en rapports texte en arabe." },
        { lead: 'Notifications et authentification.', text: 'Notifications push Firebase pour les rappels et les changements de statut ; authentification JWT à 5 rôles, jetons d\'accès/rafraîchissement et hachage Argon2.' },
        { lead: 'Production.', text: 'Déploiements scriptés, environnement de préproduction, logs avec rotation et hooks de lint en pre-commit.' },
      ],
    },
    {
      ...en.jobs[2],
      role: 'Développeur front-end freelance & déploiement',
      dates: 'juin 2025 – oct. 2025',
      place: 'À distance',
      title: "Site vitrine et boutique en ligne pour une entreprise d'énergie solaire",
      bullets: [
        { text: 'Site public (carte Leaflet interactive des projets solaires, catalogue, panier, demandes de devis) et application d\'administration séparée.' },
        { text: "Calculateur de dimensionnement solaire qui transforme la consommation d'un client en installation recommandée." },
        { text: "Intégration de l'API Yalidine pour le suivi des livraisons ; déploiement du front-end et du back-end sur hébergement mutualisé." },
      ],
    },
    {
      ...en.jobs[3],
      role: 'Développeur backend freelance',
      dates: 'janv. 2025 – juil. 2025',
      place: 'À distance',
      title: "API de gestion de tickets pour une agence de voyages",
      bullets: [
        { text: "Générateur de formulaires dynamiques : l'admin définit les champs de chaque sous-catégorie de ticket et l'API valide les soumissions selon cette définition." },
        { text: 'Cycle de vie complet des tickets, gestion des agents, suivi des paiements et statistiques. Authentification JWT avec contrôle d\'accès par rôles et e-mails asynchrones.' },
        { text: 'CI/CD : images Docker construites dans GitHub Actions, mises à jour automatiquement par Watchtower, HTTPS via Caddy.' },
      ],
    },
    {
      ...en.jobs[4],
      role: 'Développeur front-end freelance',
      dates: 'sept. 2024 – mars 2025',
      place: 'À distance',
      title: "Tableau de bord de commande et de facturation pour un fabricant d'engrais",
      bullets: [
        { text: 'Tableau de bord utilisé par les 25 distributeurs du fabricant pour commander, suivre leurs factures et leurs échéances de paiement.' },
        { text: "Développé sur une API simulée pour que l'interface soit prête avant le backend ; responsive sur ordinateur et mobile." },
      ],
    },
  ],

  degrees: [
    {
      ...en.degrees[0],
      name: 'M2 IA2S – Intelligence Artificielle, Science des Données et Systèmes Cyber-Physiques',
      highlight: 'Double diplôme avec le certificat du Graduate Programme IA.',
      coursework: "Optimisation pour l'IA · Probabilités et statistiques pour l'IA · Machine learning et apprentissage par renforcement · Deep learning et modèles de fondation · Représentation des connaissances et raisonnement automatique · Robotique intelligente et IA physique · Ingénierie logicielle pour le déploiement de systèmes d'IA",
      note: 'Inclut un stage en IA de 5 à 6 mois à partir de mars 2027.',
    },
    {
      ...en.degrees[1],
      name: 'Master Systèmes Informatiques Intelligents (SII)',
      place: 'Alger, Algérie',
      coursework: "Réseaux de neurones et apprentissage automatique · Vision artificielle · Data mining · Recherche d'information · Métaheuristiques · Systèmes multi-agents · Programmation par contraintes · Bases de données avancées",
      note: "Projet de fin d'études : alerte précoce fédérée des dépassements de SLA chez Ericsson.",
    },
    {
      ...en.degrees[2],
      name: "Licence Ingénierie des Systèmes d'Information et des Logiciels (ISIL)",
      place: 'Alger, Algérie',
      highlight: 'Classé 9e sur 153.',
      coursework: "Algorithmique et structures de données · Probabilités et statistiques · Analyse numérique · Théorie des graphes · Bases de données · Génie logiciel · Systèmes d'exploitation · Réseaux · Compilation",
    },
  ],

  events: eventsFor({ 1: '1re place', 2: '2e place' }),

  community: [
    {
      ...en.community[0],
      role: 'Animateur d\'atelier, GDG School',
      dates: 'déc. 2024',
      text: "Atelier backend : une introduction à l'ingénierie backend, puis une session pratique où les participants ont construit une API REST avec moi.",
    },
    {
      ...en.community[1],
      role: 'Membre du département Développement',
      text: "Développement de la plateforme d'organisation d'événements du club.",
    },
  ],

  skills: [
    { group: 'Machine learning', items: 'PyTorch, LightGBM, scikit-learn, SHAP, apprentissage fédéré (Flower), prévision de séries temporelles, prédiction conforme, détection de ruptures, backtesting sans fuite de données' },
    { group: 'LLM & agents', items: "API Gemini (sortie structurée, appel de fonctions), LangGraph, conception de boucles d'outils, RAG avec pgvector, évaluation rejouable, tests d'injection de prompt" },
    { group: 'Langages', items: 'Python, TypeScript / JavaScript, SQL, C' },
    { group: 'Données', items: 'pandas, NumPy, PyArrow, Matplotlib, Plotly, Streamlit, Jupyter' },
    { group: 'Backend', items: en.skills[4].items },
    { group: 'Frontend', items: en.skills[5].items },
    { group: 'DevOps & outils', items: en.skills[6].items },
  ],

  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Français', level: 'C1 (TCF)' },
    { name: 'Anglais', level: 'C2 (EF SET)' },
  ],

  beyond: ['Moniteur de natation pour enfants de 5 à 10 ans, étés 2025 et 2026.'],

  contact: {
    ...en.contact,
    text: "Ouvert aux stages de fin d'études en IA / ML en France à partir de mars 2027. Le plus simple pour me joindre : l'e-mail.",
  },
};
