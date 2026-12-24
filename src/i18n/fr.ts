/**
 * Textes du site en français (langue de référence).
 * Les autres langues reprennent exactement la même structure : voir en.ts, de.ts, es.ts, it.ts.
 */
const fr = {
  meta: {
    "/": "CYTOVEX — Science, engineered digitally.",
    "/solutions": "Nos solutions — CYTOVEX",
    "/cellar": "CELLAR — Cryoconservation et lignées cellulaires | CYTOVEX",
    "/reactalis": "RÉACTALIS — Réactifs et consommables | CYTOVEX",
    "/anovalis": "ANOVALIS — Statistiques pour la biologie | CYTOVEX",
    "/vision": "Notre vision — CYTOVEX",
    "/support": "Support — CYTOVEX",
    "/contact": "Contact — CYTOVEX",
    "/mentions-legales": "Mentions légales — CYTOVEX",
    "/confidentialite": "Politique de confidentialité — CYTOVEX",
    description: "CYTOVEX, éditeur de solutions logicielles pour les sciences du vivant. Logiciels : CELLAR, RÉACTALIS, ANOVALIS et PROTOCALIS.",
    "/protocalis": "PROTOCALIS — Schémas et protocoles d'expérience | CYTOVEX",
  },
  nav: {
    home: "Accueil",
    solutions: "Nos solutions",
    vision: "Notre vision",
    support: "Support",
    contact: "Contact",
    contactCta: "Nous contacter",
    homeLabel: "CYTOVEX, accueil",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    mainNav: "Navigation principale",
    mobileNav: "Navigation mobile",
    language: "Langue du site",
    themeDark: "Passer en mode sombre",
    themeLight: "Passer en mode clair",
  },
  status: {
    test: "En phase de test",
    disponible: "Disponible",
    preparation: "En préparation",
    prototype: "Prototype fonctionnel",
    conception: "En conception",
  },
  apps: {
    cellar: {
      domain: "Cryoconservation et lignées cellulaires",
      description:
        "Le registre des cuves d'azote et congélateurs : chaque cellule, échantillon ou réactif localisé à la position près, avec son historique.",
      points: ["Cuves d'azote et congélateurs reproduits à la position près", "Historique complet de chaque échantillon", "Un seul fichier, les données sur le serveur du laboratoire"],
      now: "Testé en conditions réelles dans un laboratoire de recherche.",
      next: "Une première version diffusée à d'autres laboratoires.",
    },
    reactalis: {
      domain: "Réactifs et consommables",
      description: "Les réactifs et consommables du laboratoire : lots, péremptions, zones, commandes et inventaires, avec une alerte avant la rupture.",
      points: [
      "Lots, péremptions et zones L0, L1, L2…",
      "Codes-barres, étiquettes QR et inventaire guidé",
      "Commandes et réassort calculés sur la consommation réelle"
    ],
      now: "Un prototype complet fonctionne en français et en anglais, de la commande aux statistiques.",
      next: "Des essais en laboratoire.",
    },
    anovalis: {
      domain: "Statistiques pour la biologie",
      description: "Choisir le bon test, vérifier ses conditions, puis préparer la figure, la légende, le paragraphe Méthodes et le rapport.",
      points: [
      "Le test adapté à vos données, expliqué",
      "ANOVA, régressions, survie, dose-réponse, courbes ROC",
      "Planches de figures, rapport Word et résultats Excel"
    ],
      now: "Un prototype complet fonctionne en français et en anglais. Ses calculs sont comparés à ceux de SciPy et de statsmodels.",
      next: "Des essais en laboratoire.",
    },
    equip: {
      domain: "Équipements et maintenance",
      description: "Recenser les appareils du laboratoire, planifier les maintenances et garder leur historique.",
      points: ["Numéro de série, marque et modèle de chaque appareil", "Maintenances et contrôles qualité planifiés", "Historique et respect des normes"],
      now: "Les besoins sont recensés.",
      next: "Rédiger le cahier des charges.",
    },
    data: {
      domain: "Données scientifiques",
      description: "Réunir, suivre et valoriser les données produites par le laboratoire.",
      points: ["Données reliées aux échantillons par un simple code", "Accès protégé et droits par utilisateur", "Cadre réglementaire étudié dès la conception"],
      now: "Le besoin est identifié, le cadre réglementaire est à l'étude.",
      next: "Valider la réglementation avant toute conception.",
    },
    protocalis: {
      "domain": "Schémas et protocoles",
      "description": "Décrire une expérience étape par étape : le schéma se dessine, le protocole se rédige et la paillasse se prépare.",
      "points": [
        "Schéma et protocole tirés des mêmes étapes",
        "Culture cellulaire, animal, biologie moléculaire et plus",
        "Plus de 1 200 dessins scientifiques libres"
      ],
      "now": "Un prototype complet fonctionne en français et en anglais, de l'idée de la manip à l'export Word.",
      "next": "Des essais en laboratoire."
    },
  },
  progress: {
    "title": "Où en sont nos logiciels.",
    "lead": "Chaque logiciel avance à son rythme, de l'idée à la diffusion. Voici l'état de la suite aujourd'hui.",
    "stages": [
      "Idée",
      "Conception",
      "Prototype",
      "Tests en laboratoire",
      "Disponible"
    ],
    "caption": "Avancement de chaque logiciel CYTOVEX, de l'idée à la diffusion",
    "stage": "Étape",
    "now": "Aujourd'hui",
    "next": "Prochaine étape",
    "notify": "Être tenu informé",
    "seeAll": "Voir tous nos logiciels"
  },
  network: {
    title: "CYTOVEX au centre, relié à ses logiciels : CELLAR, RÉACTALIS, ANOVALIS et PROTOCALIS, puis EQUIP et DATA en préparation.",
    discover: "Découvrir",
  },
  marquee: [
    "Lignées cellulaires",
    "Cuves d'azote −196 °C",
    "Congélateurs −80 °C",
    "Échantillons biologiques",
    "Réactifs",
    "Stocks et consommables",
    "Équipements",
    "Données scientifiques",
    "Traçabilité",
    "Statistiques",
    "Protocoles",
  ],
  footer: {
    tagline: "Éditeur de solutions logicielles pour les sciences du vivant.",
    solutions: "Solutions",
    company: "Entreprise",
    help: "Aide",
    faq: "Questions fréquentes",
    rights: "Tous droits réservés.",
    legal: "Mentions légales",
    privacy: "Confidentialité",
  },
  notFound: {
    kicker: "Erreur 404",
    title: "Cette page n'existe pas.",
    text: "Elle a peut-être été déplacée. Revenez à l'accueil pour continuer.",
    back: "Retour à l'accueil",
  },
  home: {
    title1: "Des solutions numériques conçues pour ",
    titleAccent: "les laboratoires",
    title2: ".",
    lead: "CYTOVEX édite des logiciels pour les sciences du vivant : des outils modernes et fiables pour gérer les échantillons et les stocks, préparer les expériences et analyser les résultats.",
    ctaRange: "Découvrir la gamme CYTOVEX",
    ctaContact: "Nous contacter",
    aboutTitle: "Mettre la technologie au service de la recherche.",
    about1:
      "Dans beaucoup de laboratoires, les échantillons, les stocks et les équipements se gèrent encore avec des cahiers et des tableurs. Les informations se perdent, la traçabilité dépend de la mémoire de l'équipe.",
    about2:
      "CYTOVEX conçoit des outils qui simplifient ces tâches, renforcent la traçabilité et facilitent le travail des chercheurs, des techniciens et des responsables de laboratoire.",
    rangeTitle: "Une gamme qui se construit, logiciel par logiciel.",
    rangeAll: "Voir toutes les solutions",
    seeCellar: "Voir CELLAR",
    valuesTitle: "Ce qui guide nos logiciels.",
    values: [
      { name: "Rigueur scientifique", text: "Des outils construits à partir des pratiques réelles de la paillasse." },
      { name: "Fiabilité", text: "Chaque donnée enregistrée reste exacte, datée et retrouvable." },
      { name: "Simplicité", text: "Une interface que l'on comprend sans formation de plusieurs jours." },
      { name: "Innovation", text: "Le numérique là où il fait gagner du temps, pas ailleurs." },
      { name: "Sécurité", text: "Des droits par utilisateur et un historique de chaque action." },
    ],
    ctaTitle: "CELLAR est testé en conditions réelles.",
    ctaText: "Vous souhaitez l'essayer dans votre laboratoire ? Parlons-en.",
  },
  solutions: {
    kicker: "Nos solutions",
    title: "Tous nos logiciels, et où ils en sont.",
    lead: "CYTOVEX est la marque mère. Chaque logiciel répond à un besoin du laboratoire, partage la même ergonomie et avance à son rythme.",
    discover: "Découvrir",
    workingNames: "EQUIP et DATA sont des noms de travail, susceptibles d'évoluer.",
    commonTitle: "Un socle commun à tous les logiciels.",
    common: [
      { title: "Une navigation commune", text: "Qui sait utiliser CELLAR retrouve ses repères dans les logiciels suivants." },
      { title: "Des droits cohérents", text: "Une authentification et une gestion des droits partagées quand les applications sont réunies." },
      { title: "Une couleur par logiciel", text: "Chaque logiciel a son icône et sa couleur, dans le même langage graphique." },
      { title: "Versions claire et sombre", text: "Chaque interface existe en mode clair et en mode nuit." },
    ],
  },
  cellar: {
    kicker: "Le premier logiciel CYTOVEX",
    title1: "Chaque échantillon congelé, ",
    titleAccent: "retrouvé",
    title2: " en quelques secondes.",
    lead: "CELLAR (Cell Entry, Location, Archive Register) est le registre numérique de vos cuves d'azote liquide et congélateurs : cellules, échantillons et réactifs localisés à la position près.",
    seeApp: "Voir l'application",
    logoAlt: "Logo CELLAR : un C rond, comme une cuve vue de dessus, autour d'un flocon dont le centre est une cellule",
    liquidNitrogen: "Azote liquide",
    freezer: "Congélateur",
    actionTitle: "CELLAR en action.",
    actionLead: "Six moments du quotidien, filmés dans l'application.",
    problemTitle: "La cryoconservation mérite mieux qu'un cahier.",
    problemLead: "Dans beaucoup de laboratoires, retrouver un échantillon congelé repose encore sur la mémoire de l'équipe.",
    problems: [
      { title: "Des cahiers qui s'égarent", text: "Inventaires papier, étiquettes effacées par le froid, tableurs jamais à jour." },
      { title: "Des tubes introuvables", text: "Plusieurs boîtes à fouiller pour un seul cryotube, parfois sans succès." },
      { title: "Du froid qui s'échappe", text: "Chaque minute porte ouverte expose les échantillons et l'utilisateur." },
    ],
    levelsTitle: "Du stockage au tube, en cinq niveaux.",
    levelsLead: "CELLAR reproduit fidèlement l'organisation physique de vos équipements.",
    levels: [
      { title: "Stockage", text: "Cuve d'azote, congélateur −80 °C ou −20 °C" },
      { title: "Rack", text: "Les étages et canisters de chaque équipement" },
      { title: "Boîte", text: "Boîtes 5×5, 9×9 ou 10×10, numérotées" },
      { title: "Position", text: "La case exacte du tube" },
      { title: "Échantillon", text: "Contenu, passage, date, responsable" },
    ],
    demoTitle: "Fini la chasse au tube à −196 °C.",
    demoLead:
      "Moins de temps porte ouverte, moins de risques pour vos échantillons. Voici une boîte de cuve d'azote telle qu'elle apparaît dans CELLAR, en mode sombre : cliquez sur une ampoule.",
    featuresTitle: "Pensé par et pour le laboratoire.",
    features: [
      { title: "Localisation à la position près", text: "Stockage, rack, boîte et case : l'emplacement exact de chaque tube." },
      { title: "Tous vos froids réunis", text: "Cuves d'azote et congélateurs dans un même registre, organisés comme dans la réalité." },
      { title: "Traçabilité complète", text: "Entrées, sorties et décongélations restent archivées." },
      { title: "Recherche instantanée", text: "Un nom de lignée, un réactif, une date : le résultat apparaît avec sa localisation." },
      { title: "Échantillons mieux protégés", text: "Savoir où chercher avant d'ouvrir, c'est moins d'exposition au réchauffement." },
      { title: "Pensé pour la paillasse", text: "Le nom de chaque ampoule se lit dans sa case, les places libres sont proposées et seul le nom est obligatoire à la saisie." },
    ],
    compareCaption: "Comparaison entre un cahier ou un tableur et CELLAR",
    compareNeed: "Ce dont le laboratoire a besoin",
    comparePaper: "Cahier ou tableur",
    compareRows: [
      "Emplacement exact de chaque tube",
      "Recherche en quelques secondes",
      "Historique des entrées et sorties",
      "Vue visuelle des boîtes",
      "Registre partagé par l'équipe",
    ],
    yes: "Oui",
    no: "Non",
    loaderTitle: "L'écran de démarrage de CELLAR.",
    loaderLead: "Pendant que l'application lit vos cuves et charge vos racks, la cuve se trace, le flocon pousse depuis son noyau, puis le nom s'affiche.",
    loaderHint: "Utilisez « Rejouer » pour revoir l'animation.",
    loaderFrame: "Écran de démarrage animé de CELLAR",
    roadmapTitle: "Où en est CELLAR.",
    roadmapLead: "L'application est testée en conditions réelles avant sa commercialisation.",
    roadmapCta: "Participer aux essais",
    roadmap: ["Conception", "Développement", "Phase de test en laboratoire", "Commercialisation"],
    roadmapState: { done: "Terminé", current: "En cours", next: "À venir" },
  },
  reactalis: {
    "kicker": "Le logiciel CYTOVEX des stocks",
    "title1": "Chaque réactif, ",
    "titleAccent": "suivi",
    "title2": " de la réception à la dernière goutte.",
    "lead": "RÉACTALIS gère les réactifs et consommables du laboratoire : produits, lots, dates de péremption, zones de rangement et mouvements, avec une alerte avant la rupture.",
    "seeDemo": "Voir la démonstration",
    "symbolAlt": "Symbole RÉACTALIS : un erlenmeyer entouré d'une orbite",
    "chipExpiry": "Péremption proche",
    "chipZone": "Zone du laboratoire",
    "problemTitle": "Un stock ne devrait jamais se découvrir vide.",
    "problemLead": "Commandes passées trop tard, lots périmés au fond d'un réfrigérateur : le suivi repose souvent sur un tableur que personne ne tient à jour.",
    "problems": [
      {
        "title": "Des ruptures imprévues",
        "text": "Le dernier flacon de milieu part un vendredi soir, et la manip du lundi tombe à l'eau."
      },
      {
        "title": "Des lots oubliés",
        "text": "Un réactif périmé dort au fond du réfrigérateur pendant qu'un lot neuf est déjà ouvert."
      },
      {
        "title": "Un stock introuvable",
        "text": "Personne ne sait dans quelle zone ni sur quelle étagère se trouve le carton."
      }
    ],
    "flowTitle": "De la réception à la sortie, en cinq étapes.",
    "flowLead": "RÉACTALIS suit le parcours réel d'un produit dans le laboratoire.",
    "flow": [
      {
        "title": "Produit",
        "text": "Référence interne, fournisseur, unité et seuil d'alerte"
      },
      {
        "title": "Lot",
        "text": "Numéro de lot, quantité reçue et date de péremption"
      },
      {
        "title": "Zone",
        "text": "Zones L0, L1, L2… et emplacement précis"
      },
      {
        "title": "Mouvement",
        "text": "Entrée, sortie, inventaire ou déplacement, à votre nom"
      },
      {
        "title": "Alerte",
        "text": "Stock bas et péremptions proches au tableau de bord"
      }
    ],
    "demoTitle": "Le lot qui périme le premier sort le premier.",
    "demoLead": "Voici un extrait du tableau de bord, avec des données d'exemple. Enregistrez une sortie : RÉACTALIS prend toujours le lot qui périme le plus tôt, et prévient quand le stock passe sous son seuil.",
    "demo": {
      "caption": "Démonstration de RÉACTALIS avec des données d'exemple",
      "kpis": [
        "références",
        "lots en stock",
        "à commander",
        "péremptions à 30 jours"
      ],
      "product": "Produit",
      "lot": "Lot utilisé en premier",
      "expiry": "Péremption",
      "stock": "Stock",
      "zone": "Zone",
      "out": "Sortie",
      "reset": "Réinitialiser",
      "inStock": "En stock",
      "toOrder": "À commander",
      "outOfStock": "Rupture",
      "inDays": "J-{n}",
      "noExpiry": "Sans péremption",
      "threshold": "seuil {n}",
      "hint": "Cliquez sur « Sortie » pour consommer une unité.",
      "logged": "Sortie enregistrée : 1 {unit} de {product}, lot {lot}.",
      "units": [
        "flacon",
        "flacon",
        "flacon",
        "boîte"
      ],
      "products": [
        "Trypsine-EDTA 0,25 %",
        "Milieu DMEM 4,5 g/L",
        "Sérum de veau fœtal",
        "Cônes 200 µL à filtre"
      ]
    },
    "featuresTitle": "Pensé pour la paillasse, pas pour la comptabilité.",
    "features": [
      {
        "title": "Premier périmé, premier sorti",
        "text": "À chaque sortie, le lot qui périme le plus tôt est proposé en premier."
      },
      {
        "title": "Alertes de stock bas",
        "text": "Un seuil par produit : RÉACTALIS signale ce qu'il faut commander."
      },
      {
        "title": "Péremptions surveillées",
        "text": "Les lots proches de leur date apparaissent avant qu'il ne soit trop tard."
      },
      {
        "title": "Zones communes à la suite",
        "text": "Les codes de zone L0, L1, L2… sont partagés par les logiciels CYTOVEX."
      },
      {
        "title": "Historique complet",
        "text": "Chaque entrée, sortie et correction d'inventaire est datée et nominative."
      },
      {
        "title": "Rien à installer",
        "text": "Un seul fichier, les données dans un dossier partagé du laboratoire et une sauvegarde par jour."
      },
    {
      "title": "Codes-barres et étiquettes QR",
      "text": "Un scan reconnaît le produit, le lot et la péremption, à la réception comme à la sortie."
    },
    {
      "title": "Commandes et réassort",
      "text": "La quantité à commander est calculée d'après votre consommation, puis la demande est validée et suivie."
    },
    {
      "title": "Sécurité chimique",
      "text": "Pictogrammes, fiches de sécurité, produits CMR et rangements incompatibles sont signalés."
    }
    ],
    "compareCaption": "Comparaison entre un tableur et RÉACTALIS",
    "compareNeed": "Ce dont le laboratoire a besoin",
    "compareOld": "Tableur",
    "compareRows": [
      "Alerte avant la rupture",
      "Suivi des lots et des péremptions",
      "Lot à utiliser en premier",
      "Historique daté des mouvements",
      "Stock partagé par l'équipe"
    ],
    "loaderTitle": "L'écran de démarrage de RÉACTALIS.",
    "loaderLead": "Pendant que l'application lit le catalogue et calcule les alertes, l'erlenmeyer se remplit et son orbite se referme.",
    "loaderHint": "Utilisez « Rejouer » pour revoir l'animation.",
    "loaderFrame": "Écran de démarrage animé de RÉACTALIS",
    "roadmapTitle": "Où en est RÉACTALIS.",
    "roadmapLead": "Le prototype couvre déjà tout le parcours : réception, stock, commandes, inventaire, solutions maison et statistiques. Il sera testé en laboratoire avant sa commercialisation.",
    "roadmapCta": "Participer aux essais",
    "roadmap": [
      "Conception",
      "Prototype",
      "Phase de test en laboratoire",
      "Commercialisation"
    ]
  },
  anovalis: {
    "kicker": "Le logiciel CYTOVEX des statistiques",
    "title1": "Le bon test statistique, ",
    "titleAccent": "expliqué",
    "title2": " et prêt à publier.",
    "lead": "ANOVALIS est un assistant statistique pour les biologistes : il aide à choisir le test adapté à vos données, vérifie ses conditions d'application, puis prépare le graphique, la légende, le paragraphe Méthodes et le rapport.",
    "seeDemo": "Essayer le choix du test",
    "symbolAlt": "Symbole ANOVALIS : un A en forme de lambda, trois barres et une orbite",
    "chipP": "p = 0,003",
    "chipPLabel": "Valeur de p",
    "chipTest": "ANOVA",
    "chipTestLabel": "Test proposé",
    "problemTitle": "L'analyse ne devrait pas être l'étape que l'on redoute.",
    "problemLead": "Après des semaines d'expériences, les statistiques se jouent souvent à la fin, dans l'urgence, avec un test choisi par habitude.",
    "problems": [
      {
        "title": "Un test choisi par habitude",
        "text": "Test t ou ANOVA, paramétrique ou non : le choix se fait souvent au jugé."
      },
      {
        "title": "Des conditions jamais vérifiées",
        "text": "Normalité, égalité des variances, appariement : rarement contrôlés avant le calcul."
      },
      {
        "title": "Une rédaction qui traîne",
        "text": "Figure, légende et paragraphe Méthodes se refont à la main pour chaque article."
      }
    ],
    "flowTitle": "Des données au paragraphe Méthodes, en cinq étapes.",
    "flowLead": "ANOVALIS suit la démarche d'un statisticien et l'explique à chaque étape.",
    "flow": [
      {
        "title": "Données",
        "text": "Un tableau saisi, collé depuis Excel ou importé, ou une plaque 96 ou 384 puits"
      },
      {
        "title": "Question",
        "text": "Comparer des groupes, suivre une évolution, chercher un lien"
      },
      {
        "title": "Conditions",
        "text": "Normalité, variances et appariement vérifiés"
      },
      {
        "title": "Test",
        "text": "Le test adapté, avec la raison de ce choix"
      },
      {
        "title": "Publication",
        "text": "Graphique, légende et paragraphe Méthodes prêts à relire"
      }
    ],
    "demoTitle": "Quatre questions, un test.",
    "demoLead": "Une version simplifiée du raisonnement d'ANOVALIS. Décrivez vos données : le test adapté s'affiche, avec une ligne pour la section Méthodes.",
    "demo": {
      "caption": "Démonstration simplifiée du choix du test",
      "q1": "Que mesurez-vous ?",
      "q1a": [
        "Une valeur numérique (concentration, taille…)",
        "Une catégorie (positif ou négatif…)"
      ],
      "q2": "Combien de groupes comparez-vous ?",
      "q2a": [
        "2 groupes",
        "3 groupes ou plus"
      ],
      "q3": "Les mêmes échantillons sont-ils mesurés plusieurs fois ?",
      "q3a": [
        "Non, groupes indépendants",
        "Oui, mesures appariées"
      ],
      "q4": "Les données suivent-elles une loi normale ?",
      "q4a": [
        "Oui",
        "Non, ou je ne sais pas"
      ],
      "q4hint": "ANOVALIS le vérifie pour vous, par exemple avec le test de Shapiro-Wilk.",
      "result": "Test proposé",
      "posthoc": "Comparaisons deux à deux",
      "methods": "Pour la section Méthodes",
      "methodsTpl": "Analyse statistique : {test} (α = 0,05).",
      "methodsPosthocTpl": "Analyse statistique : {test} (α = 0,05), suivie de comparaisons deux à deux ({posthoc}).",
      "note": "Démonstration indicative : l'application tient aussi compte de la taille des échantillons et de l'égalité des variances.",
      "tests": {
        "welch": "test t de Welch",
        "pairedT": "test t apparié",
        "mannWhitney": "test de Mann-Whitney",
        "wilcoxon": "test des rangs signés de Wilcoxon",
        "anova": "ANOVA à un facteur",
        "rmAnova": "ANOVA à mesures répétées",
        "kruskal": "test de Kruskal-Wallis",
        "friedman": "test de Friedman",
        "chi2": "test du χ² d'indépendance",
        "fisher": "test exact de Fisher si les effectifs sont faibles",
        "mcnemar": "test de McNemar",
        "cochran": "test Q de Cochran"
      },
      "posthocs": {
        "anova": "test de Tukey",
        "rmAnova": "tests t appariés, correction de Holm",
        "kruskal": "test de Dunn",
        "friedman": "tests de Wilcoxon, correction de Holm",
        "chi2": "tests du χ² deux à deux, correction de Holm",
        "cochran": "tests de McNemar, correction de Holm"
      }
    },
    "featuresTitle": "Un statisticien patient, à côté de la paillasse.",
    "features": [
      {
        "title": "Un choix de test expliqué",
        "text": "Chaque proposition est justifiée, pour comprendre et pas seulement appliquer."
      },
      {
        "title": "Des conditions vérifiées",
        "text": "Normalité, variances et appariement contrôlés avant tout calcul."
      },
      {
      "title": "Des graphiques pour publier",
      "text": "Violons, survie, cartes de chaleur, volcans, forêts et planches de figures, exportés en image ou en vectoriel."
    },
      {
        "title": "Méthodes et légende rédigées",
        "text": "Un paragraphe Méthodes et une légende de figure prêts à relire."
      },
      {
      "title": "Relié à PROTOCALIS",
      "text": "Le plan d'expérience de PROTOCALIS s'exporte en tableau, une colonne par groupe, prêt pour ANOVALIS."
    },
      {
      "title": "Des calculs vérifiés",
      "text": "Les résultats sont comparés à ceux de SciPy et de statsmodels, les bibliothèques scientifiques de référence."
    },
    {
      "title": "Toutes les analyses courantes",
      "text": "ANOVA à un, deux ou trois facteurs, survie, contingence, régressions, dose-réponse et modèles mixtes."
    },
    {
      "title": "Planifier avant d'expérimenter",
      "text": "Calcul du nombre d'animaux, puissance statistique et tirage au sort des groupes."
    },
    {
      "title": "Un rapport complet",
      "text": "Export Word et Excel, références des méthodes et liste de vérification avant publication."
    }
    ],
    "compareCaption": "Comparaison entre la démarche habituelle et ANOVALIS",
    "compareNeed": "Ce dont le chercheur a besoin",
    "compareOld": "Tableur et habitudes",
    "compareRows": [
      "Un test justifié par les données",
      "Conditions d'application vérifiées",
      "Paragraphe Méthodes rédigé",
      "Figure et légende cohérentes",
      "Rapport Word et résultats Excel"
    ],
    "loaderTitle": "L'écran de démarrage d'ANOVALIS.",
    "loaderLead": "Pendant le chargement du moteur statistique, le A se trace, les barres montent, puis l'orbite se referme.",
    "loaderHint": "Utilisez « Rejouer » pour revoir l'animation.",
    "loaderFrame": "Écran de démarrage animé d'ANOVALIS",
    "roadmapTitle": "Où en est ANOVALIS.",
    "roadmapLead": "Le prototype fonctionne : tests, régressions, survie, figures et rapport. Il sera testé en laboratoire avant sa commercialisation.",
    "roadmapCta": "Donner votre avis",
    "roadmap": [
      "Cahier des charges",
      "Prototype",
      "Phase de test en laboratoire",
      "Commercialisation"
    ]
  },
  clips: {
    label: "Extraits de CELLAR",
    note: "Extraits de la vidéo de présentation de CELLAR, en accéléré ×1,5.",
    items: [
      { title: "Visualiser ses cuves", text: "Tableau de bord, occupation de chaque cuve, racks et boîtes en un coup d'œil." },
      { title: "Enregistrer une ampoule", text: "Lignée, passage, date et responsable : l'ampoule prend sa place dans la boîte." },
      { title: "Sortir et tracer", text: "Chaque sortie est datée, motivée, validée par le référent, puis conservée dans l'historique." },
      { title: "Rechercher et exporter", text: "Retrouver une ampoule en quelques lettres, exporter en Excel et imprimer les plans de boîtes." },
      { title: "Piloter le laboratoire", text: "Personnes, équipes et droits par cuve, réglages et journal de l'administration." },
      { title: "Mode sombre et anglais", text: "Une interface claire ou sombre, en français ou en anglais, selon chaque utilisateur." },
    ],
  },
  box: {
    search: "Rechercher (nom, projet, milieu, notes…)",
    synced: "synchronisé",
    path: "Cuves › Cuve azote 1 › Rack 1 › Boîte 1",
    box: "Boîte 1",
    toolbar: ["Ajouter", "Sortir", "Déplacer", "Modifier", "Copier"],
    occupied: "occupée",
    free: "libres",
    cells: "Cellules",
    auto: "Démonstration automatique. ",
    hint: "Cliquez sur une ampoule pour afficher son détail.",
    details: "Détails de l'ampoule",
    position: "Position",
    free1: "libre",
    fields: ["Type d'élément", "Nom / lignée", "Passage", "Date de congélation", "Responsable", "Milieu de congélation", "Projet"],
    projects: ["Transfection", "Banque de travail", "Banque maîtresse", "Criblage", "Différenciation"],
    fbs: "SVF",
    primaryFibro: "Fibroblastes primaires",
  },
  vision: {
    kicker: "Notre vision",
    title1: "Les bons outils numériques pour ",
    titleAccent: "mieux maîtriser la science",
    title2: ".",
    lead: "CYTOVEX est un éditeur de solutions logicielles dédié aux sciences du vivant. Nous concevons des outils modernes, intuitifs et fiables pour accompagner les laboratoires au quotidien.",
    missionLabel: "Notre mission",
    mission: "Rendre les activités scientifiques plus simples, plus fiables et mieux maîtrisées grâce au numérique.",
    ambitionLabel: "Notre ambition",
    ambition: "Devenir un éditeur de référence pour les outils numériques des laboratoires.",
    journeyTitle: "Du cahier de laboratoire à une gamme complète.",
    journey: [
      { when: "Hier", title: "Cahiers et tableurs", text: "Les informations se dispersent, les étiquettes s'effacent, la traçabilité dépend de la mémoire de l'équipe." },
      { when: "Aujourd'hui", title: "CELLAR et trois prototypes", text: "CELLAR est testé en laboratoire. RÉACTALIS pour les stocks, ANOVALIS pour les statistiques et PROTOCALIS pour les protocoles fonctionnent déjà en prototype." },
      { when: "Demain", title: "La gamme CYTOVEX", text: "Les équipements et les données rejoindront la suite : des logiciels qui partagent la même ergonomie et les mêmes droits." },
    ],
    valuesTitle: "Cinq engagements, dans chaque logiciel.",
    valuesLabel: "Nos engagements",
    prevValue: "Engagement précédent",
    nextValue: "Engagement suivant",
    of: "sur",
    values: [
      {
        name: "Rigueur scientifique",
        short: "Partir de la paillasse.",
        text: "Nos logiciels partent des pratiques réelles des laboratoires : leur vocabulaire, leurs équipements, leurs contraintes. Une cuve d'azote se range en racks, en boîtes et en positions, pas en lignes de tableur.",
      },
      {
        name: "Fiabilité",
        short: "Une donnée juste, des années plus tard.",
        text: "Une information enregistrée doit rester exacte, datée et retrouvable. Chaque entrée, chaque sortie, chaque modification est conservée dans l'historique.",
      },
      {
        name: "Simplicité",
        short: "Un outil qu'on adopte.",
        text: "Un logiciel utile est un logiciel qu'on utilise. L'interface doit se comprendre d'elle-même, sans formation de plusieurs jours.",
      },
      {
        name: "Innovation",
        short: "Le numérique là où il compte.",
        text: "Nous utilisons la technologie là où elle fait gagner du temps ou de la sécurité aux équipes, sans promesses exagérées.",
      },
      {
        name: "Sécurité",
        short: "Des droits clairs, des données protégées.",
        text: "Chaque utilisateur a ses droits, définis par un administrateur, et chaque action est tracée dans l'historique.",
      },
    ],
    identityTitle: "Une seule identité, plusieurs logiciels.",
    rules: [
      "Une identité commune sur les sites, les applications, les documents et les présentations.",
      "Une icône et une couleur propres à chaque logiciel, dans le même langage graphique.",
      "Des versions claire et sombre pour chaque interface.",
      "Une navigation identique : qui connaît CELLAR retrouve ses repères partout.",
    ],
    toneTitle: "Notre façon de parler aux laboratoires.",
    tone: [
      ["Professionnels", "sans être froids"],
      ["Scientifiques", "sans être inutilement complexes"],
      ["Innovants", "sans promesses exagérées"],
      ["Accessibles", "aux chercheurs, techniciens et responsables"],
    ],
    ctaTitle: "Construisons ensemble les outils de votre laboratoire.",
    ctaContact: "Nous contacter",
    ctaSolutions: "Voir nos solutions",
  },
  support: {
    kicker: "Support",
    title: "Nous vous accompagnons.",
    lead: "Documentation, assistance et réponses aux questions les plus fréquentes.",
    docTitle: "Documentation",
    docText: "Le guide d'utilisation de CELLAR sera publié ici à la fin de la phase de test.",
    docStatus: "En préparation",
    helpTitle: "Assistance",
    helpText: "Un problème, une question sur votre installation ? Décrivez-le, nous revenons vers vous.",
    helpCta: "Contacter l'assistance",
    ideaTitle: "Suggestions",
    ideaText: "Une idée d'amélioration pour CELLAR ou un besoin pour un futur logiciel ? Elle nous intéresse.",
    ideaCta: "Proposer une idée",
    faqTitle: "Questions fréquentes.",
    faq: [
      {
        q: "CELLAR est-il déjà disponible ?",
        a: "CELLAR est en phase de test en conditions réelles. Les laboratoires intéressés peuvent nous contacter pour participer aux essais.",
      },
      {
        q: "Quels équipements CELLAR prend-il en charge ?",
        a: "Les cuves d'azote liquide (phase liquide ou vapeur) et les congélateurs −80 °C et −20 °C, avec leurs racks, canisters et boîtes 5×5, 9×9 ou 10×10.",
      },
      {
        q: "Plusieurs personnes peuvent-elles utiliser CELLAR ?",
        a: "Oui. Chaque utilisateur a son compte et ses droits, définis par un administrateur, et chaque action est enregistrée dans l'historique.",
      },
      { q: "Peut-on exporter l'inventaire ?", a: "Oui, l'inventaire et les sorties d'ampoules s'exportent en fichier Excel." },
      {
        q: "L'interface existe-t-elle en mode sombre ?",
        a: "Oui, comme toutes les interfaces CYTOVEX, CELLAR propose un mode clair et un mode sombre.",
      },
    ],
  },
  contact: {
    kicker: "Contact",
    title: "Parlons de votre laboratoire.",
    lead: "Une démonstration de CELLAR, une participation aux essais ou une question : écrivez-nous.",
    intro:
      "Dites-nous qui vous êtes et ce que vous stockez : cuves, congélateurs, nombre d'utilisateurs. Nous vous répondons avec une proposition adaptée.",
    byEmail: "Par e-mail :",
    name: "Nom et prénom",
    org: "Laboratoire ou organisme",
    email: "E-mail professionnel",
    subject: "Objet",
    message: "Message",
    subjects: ["Découvrir CELLAR", "Participer aux essais", "Assistance", "Partenariat", "Autre demande"],
    send: "Envoyer le message",
    opened: "Votre messagerie s'ouvre avec le message prêt à envoyer.",
    inactive: "Le formulaire n'est pas encore relié à une adresse de réception.",
    mailName: "Nom",
    mailOrg: "Laboratoire / organisme",
    mailEmail: "E-mail",
    notice: "Les informations saisies servent uniquement à répondre à votre demande. Elles ne sont ni enregistrées par ce site, ni transmises à des tiers.",
    noticeLink: "Politique de confidentialité",
  },
  legal: {
    "kicker": "Informations légales",
    "title": "Mentions légales",
    "lead": "Informations sur l'éditeur et l'hébergeur de ce site, conformément à la loi pour la confiance dans l'économie numérique (LCEN).",
    "editorTitle": "Éditeur du site",
    "name": "Dénomination",
    "form": "Forme juridique",
    "capital": "Capital social",
    "address": "Siège social",
    "registration": "Immatriculation",
    "vat": "TVA intracommunautaire",
    "email": "Contact",
    "pending": "En cours d'immatriculation",
    "toCome": "À venir",
    "directorTitle": "Directeur de la publication",
    "hostTitle": "Hébergement",
    "phone": "Téléphone",
    "ipTitle": "Propriété intellectuelle",
    "ipText": "Les marques CYTOVEX et CELLAR, leurs logos, ainsi que les textes, images, vidéos et animations de ce site sont la propriété de leur titulaire. Toute reproduction, totale ou partielle, sans autorisation écrite préalable est interdite.",
    "updated": "Dernière mise à jour :"
  },
  privacy: {
    "kicker": "Données personnelles",
    "title": "Politique de confidentialité",
    "lead": "Ce site collecte le moins de données possible. Voici ce qui est traité, pourquoi, et comment exercer vos droits.",
    "sections": [
      {
        "title": "Responsable du traitement",
        "paras": [
          "CYTOVEX, éditeur de ce site. Les coordonnées complètes figurent dans les mentions légales."
        ]
      },
      {
        "title": "Formulaire de contact",
        "paras": [
          "Le formulaire prépare un e-mail dans votre messagerie : vous choisissez de l'envoyer ou non. Ce site n'enregistre ni ne conserve les informations saisies (nom, laboratoire, adresse e-mail, objet, message).",
          "Les e-mails reçus servent uniquement à répondre à votre demande, sur la base de notre intérêt légitime à traiter les demandes qui nous sont adressées. Ils sont conservés au plus trois ans après le dernier échange, puis supprimés."
        ]
      },
      {
        "title": "Préférences d'affichage",
        "paras": [
          "Votre navigateur mémorise la langue et le mode clair ou sombre que vous choisissez, afin de les retrouver à votre prochaine visite. Ces informations restent sur votre appareil, ne nous sont jamais transmises et ne servent à aucun suivi. Vous pouvez les effacer à tout moment dans les réglages de votre navigateur."
        ]
      },
      {
        "title": "Mesure d'audience et cookies",
        "paras": [
          "Ce site n'utilise aucun cookie publicitaire, aucun outil de statistiques et aucun bouton de réseau social. Les polices de caractères sont hébergées avec le site : aucune donnée n'est envoyée à un service tiers lors de votre visite."
        ]
      },
      {
        "title": "Hébergement",
        "paras": [
          "Le site est hébergé par GitHub Pages (GitHub, Inc.). Comme tout hébergeur, GitHub peut enregistrer des données techniques de connexion, comme l'adresse IP, pour assurer la sécurité du service. Ces données sont traitées selon la déclaration de confidentialité de GitHub."
        ]
      },
      {
        "title": "Vos droits",
        "paras": [
          "Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et d'opposition sur vos données. Pour les exercer, écrivez-nous à l'adresse indiquée ci-dessous.",
          "Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (cnil.fr)."
        ]
      }
    ],
    "contactTitle": "Nous écrire",
    "emailPending": "L'adresse e-mail de contact sera publiée ici prochainement.",
    "githubPolicy": "Déclaration de confidentialité de GitHub",
    "updated": "Dernière mise à jour :"
  },
  protocalis: {
    "kicker": "Le logiciel CYTOVEX des protocoles",
    "title1": "Votre expérience, ",
    "titleAccent": "dessinée",
    "title2": " et rédigée en même temps.",
    "lead": "PROTOCALIS transforme les étapes d'une manip en schéma, en protocole et en fiche de paillasse. Vous modifiez une étape, tout le reste suit.",
    "seeDemo": "Essayer un protocole",
    "symbolAlt": "Symbole PROTOCALIS : un document avec un logigramme, entouré d'une orbite bleue et corail",
    "chipDay": "Calendrier de la manip",
    "chipPlate": "96 puits",
    "chipPlateLabel": "Plan de plaque",
    "problemTitle": "Un protocole ne devrait pas vivre dans trois fichiers.",
    "problemLead": "Le schéma dans un diaporama, les étapes dans un document, les calculs sur un coin de cahier : à la moindre modification, plus rien ne correspond.",
    "problems": [
      {
        "title": "Des schémas à refaire",
        "text": "Déplacer une injection d'un jour oblige à redessiner toute la figure."
      },
      {
        "title": "Des versions qui divergent",
        "text": "Chacun garde sa copie du protocole, et personne ne sait laquelle est la bonne."
      },
      {
        "title": "Des calculs de dernière minute",
        "text": "Dilutions, mix et doses se refont à la main, au moment où l'erreur coûte le plus cher."
      }
    ],
    "flowTitle": "De l'idée à la paillasse, en cinq étapes.",
    "flowLead": "PROTOCALIS accompagne la manip du premier brouillon aux résultats.",
    "flow": [
      {
        "title": "Modèle",
        "text": "Un modèle de départ, un ancien protocole ou une page blanche"
      },
      {
        "title": "Étapes",
        "text": "Jour, durée, température, dose : seuls les champs utiles"
      },
      {
        "title": "Schéma",
        "text": "Dessiné automatiquement, modifiable au clic"
      },
      {
        "title": "Paillasse",
        "text": "Une étape à la fois, en grand, avec ses minuteurs"
      },
      {
        "title": "Résultats",
        "text": "Photos, écarts au protocole et paragraphe Méthodes"
      }
    ],
    "demoTitle": "Changez une étape, le protocole suit.",
    "demoLead": "Une manip d'exemple, en version simplifiée. Cliquez sur une étape du schéma et réglez sa valeur : le calendrier et le texte se mettent à jour.",
    "demo": {
      "caption": "Démonstration simplifiée : transfection d'un siRNA",
      "day": "J{n}",
      "less": "Diminuer",
      "more": "Augmenter",
      "protocol": "Protocole rédigé",
      "steps": [
        {
          "name": "Ensemencer",
          "param": "Cellules par puits",
          "text": "Ensemencer {n} cellules HeLa par puits en plaque 24 puits."
        },
        {
          "name": "Transfecter",
          "param": "siRNA (nM)",
          "text": "Transfecter le siRNA à {n} nM par lipofection."
        },
        {
          "name": "Incuber",
          "param": "Durée (h)",
          "text": "Incuber {n} h à 37 °C, 5 % de CO₂."
        },
        {
          "name": "Extraire l'ARN",
          "param": "Tampon de lyse (µL)",
          "text": "Lyser les cellules dans {n} µL de tampon, puis extraire l'ARN."
        },
        {
          "name": "RT-qPCR",
          "param": "Cycles",
          "text": "Mesurer l'extinction du gène par RT-qPCR, {n} cycles."
        }
      ]
    },
    "featuresTitle": "Tout ce qu'il faut autour d'une manip.",
    "features": [
      {
        "title": "Un schéma toujours à jour",
        "text": "Les étapes se rangent par jour, et la figure s'exporte en qualité publication."
      },
      {
        "title": "Un protocole rédigé",
        "text": "Matériel, déroulé et paragraphe Méthodes, en français et en anglais, avec export Word."
      },
      {
        "title": "Des plans de plaque",
        "text": "De 6 à 384 puits, avec dilutions en série, plans qPCR et fichiers pour les appareils."
      },
      {
        "title": "Les calculs intégrés",
        "text": "Dilutions, solutions, mix, ensemencement et doses, reportés dans l'étape concernée."
      },
      {
        "title": "Le suivi des animaux",
        "text": "Groupes, tirage au sort, poids, volumes tumoraux et points limites, avec leurs courbes."
      },
      {
        "title": "Le mode paillasse",
        "text": "Sur tablette, une étape à la fois, avec minuteurs, notes et photos."
      },
      {
        "title": "Une bibliothèque de dessins",
        "text": "Plus de 1 200 dessins libres, cellules, matériel et animaux, avec crédits automatiques."
      },
      {
        "title": "Le travail en équipe",
        "text": "Commentaires, relecture, validation et comparaison des versions d'un protocole."
      },
      {
        "title": "Relié à la suite",
        "text": "Lit les lots de RÉACTALIS et les échantillons de CELLAR, sans jamais les modifier."
      }
    ],
    "compareCaption": "Comparaison entre des fichiers séparés et PROTOCALIS",
    "compareNeed": "Ce dont le chercheur a besoin",
    "compareOld": "Fichiers séparés",
    "compareRows": [
      "Schéma et texte toujours d'accord",
      "Calculs reliés aux étapes",
      "Écarts au protocole conservés",
      "Versions comparées et validées",
      "Paragraphe Méthodes rédigé"
    ],
    "loaderTitle": "L'écran de démarrage de PROTOCALIS.",
    "loaderLead": "Pendant que l'application lit vos manips, le document se trace, le logigramme se construit et l'orbite se referme.",
    "loaderHint": "Utilisez « Rejouer » pour revoir l'animation.",
    "loaderFrame": "Écran de démarrage animé de PROTOCALIS",
    "roadmapTitle": "Où en est PROTOCALIS.",
    "roadmapLead": "Le prototype couvre déjà tout le parcours d'une manip. Il sera testé en laboratoire avant sa commercialisation.",
    "roadmapCta": "Participer aux essais",
    "roadmap": [
      "Cahier des charges",
      "Prototype",
      "Phase de test en laboratoire",
      "Commercialisation"
    ]
  },
};

/** Structure commune à toutes les langues (les textes peuvent varier, pas les clés). */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;
export type Messages = Widen<typeof fr>;
export default fr as Messages;
