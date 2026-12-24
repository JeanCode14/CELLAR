import type { Messages } from "./fr";

const en: Messages = {
  meta: {
    "/": "CYTOVEX — Science, engineered digitally.",
    "/solutions": "Our solutions — CYTOVEX",
    "/cellar": "CELLAR — Cryopreservation and cell lines | CYTOVEX",
    "/reactalis": "RÉACTALIS — Reagents and consumables | CYTOVEX",
    "/anovalis": "ANOVALIS — Statistics for biology | CYTOVEX",
    "/vision": "Our vision — CYTOVEX",
    "/support": "Support — CYTOVEX",
    "/contact": "Contact — CYTOVEX",
    "/mentions-legales": "Legal notice — CYTOVEX",
    "/confidentialite": "Privacy policy — CYTOVEX",
    description: "CYTOVEX builds software for the life sciences. Products: CELLAR, RÉACTALIS, ANOVALIS and PROTOCALIS.",
    "/protocalis": "PROTOCALIS — Experiment diagrams and protocols | CYTOVEX",
  },
  nav: {
    home: "Home",
    solutions: "Our solutions",
    vision: "Our vision",
    support: "Support",
    contact: "Contact",
    contactCta: "Contact us",
    homeLabel: "CYTOVEX, home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    language: "Site language",
    themeDark: "Switch to dark mode",
    themeLight: "Switch to light mode",
  },
  status: {
    test: "In testing",
    disponible: "Available",
    preparation: "In development",
    prototype: "Working prototype",
    conception: "In design",
  },
  apps: {
    cellar: {
      domain: "Cryopreservation and cell lines",
      description:
        "The register for liquid nitrogen tanks and freezers: every cell, sample or reagent located to the exact position, with its full history.",
      points: ["Nitrogen tanks and freezers mapped down to the position", "Full history of every sample", "A single file, data on the lab's own server"],
      now: "Being tested in real conditions in a research lab.",
      next: "A first version released to other labs.",
    },
    reactalis: {
      domain: "Reagents and consumables",
      description: "Your lab's reagents and consumables: batches, expiry dates, zones, orders and stocktakes, with an alert before you run out.",
      points: [
      "Batches, expiry dates and zones L0, L1, L2…",
      "Barcodes, QR labels and guided stocktakes",
      "Orders and restocking based on actual use"
    ],
      now: "A complete prototype works in French and English, from ordering to statistics.",
      next: "Lab trials.",
    },
    anovalis: {
      domain: "Statistics for biology",
      description: "Choose the right test, check its assumptions, then prepare the figure, the legend, the Methods paragraph and the report.",
      points: [
      "The right test for your data, explained",
      "ANOVA, regressions, survival, dose-response, ROC curves",
      "Figure panels, Word report and Excel results"
    ],
      now: "A complete prototype works in French and English. Its calculations are checked against SciPy and statsmodels.",
      next: "Lab trials.",
    },
    equip: {
      domain: "Equipment and maintenance",
      description: "List the lab's instruments, schedule maintenance and keep their history.",
      points: ["Serial number, brand and model of every instrument", "Scheduled maintenance and quality checks", "History and compliance with standards"],
      now: "Needs have been gathered.",
      next: "Write the specifications.",
    },
    data: {
      domain: "Scientific data",
      description: "Bring together, track and make the most of the data your lab produces.",
      points: ["Data linked to samples by a simple code", "Protected access and per-user permissions", "Regulatory framework studied from the start"],
      now: "The need is identified; the regulatory framework is under review.",
      next: "Validate the regulations before any design work.",
    },
    protocalis: {
      "domain": "Diagrams and protocols",
      "description": "Describe an experiment step by step: the diagram draws itself, the protocol is written and the bench gets ready.",
      "points": [
        "Diagram and protocol from the same steps",
        "Cell culture, animal work, molecular biology and more",
        "More than 1,200 free scientific drawings"
      ],
      "now": "A complete prototype works in French and English, from the first idea to the Word export.",
      "next": "Lab trials."
    },
  },
  progress: {
    "title": "Where our software stands.",
    "lead": "Each product moves at its own pace, from idea to release. Here is where the suite stands today.",
    "stages": [
      "Idea",
      "Design",
      "Prototype",
      "Lab testing",
      "Available"
    ],
    "caption": "Progress of each CYTOVEX product, from idea to release",
    "stage": "Stage",
    "now": "Today",
    "next": "Next step",
    "notify": "Keep me informed",
    "seeAll": "See all our software"
  },
  network: {
    title: "CYTOVEX at the centre, linked to its software: CELLAR, RÉACTALIS, ANOVALIS and PROTOCALIS, then EQUIP and DATA in development.",
    discover: "Discover",
  },
  marquee: [
    "Cell lines",
    "Liquid nitrogen −196 °C",
    "−80 °C freezers",
    "Biological samples",
    "Reagents",
    "Stock and consumables",
    "Equipment",
    "Scientific data",
    "Traceability",
    "Statistics",
    "Protocols",
  ],
  footer: {
    tagline: "Software publisher for the life sciences.",
    solutions: "Solutions",
    company: "Company",
    help: "Help",
    faq: "FAQ",
    rights: "All rights reserved.",
    legal: "Legal notice",
    privacy: "Privacy",
  },
  notFound: {
    kicker: "Error 404",
    title: "This page doesn't exist.",
    text: "It may have been moved. Go back to the home page to continue.",
    back: "Back to home",
  },
  home: {
    title1: "Digital solutions designed for ",
    titleAccent: "laboratories",
    title2: ".",
    lead: "CYTOVEX builds software for the life sciences: modern, reliable tools to manage samples and stock, prepare experiments and analyse results.",
    ctaRange: "Discover the CYTOVEX range",
    ctaContact: "Contact us",
    aboutTitle: "Putting technology to work for research.",
    about1:
      "In many labs, samples, stock and equipment are still managed with notebooks and spreadsheets. Information gets lost, and traceability depends on the team's memory.",
    about2:
      "CYTOVEX designs tools that simplify these tasks, strengthen traceability and make life easier for researchers, technicians and lab managers.",
    rangeTitle: "A range built one product at a time.",
    rangeAll: "See all solutions",
    seeCellar: "See CELLAR",
    valuesTitle: "What guides our software.",
    values: [
      { name: "Scientific rigour", text: "Tools built on how work is really done at the bench." },
      { name: "Reliability", text: "Every recorded piece of data stays accurate, dated and easy to find." },
      { name: "Simplicity", text: "An interface you understand without days of training." },
      { name: "Innovation", text: "Digital where it saves time, and nowhere else." },
      { name: "Security", text: "Per-user permissions and a history of every action." },
    ],
    ctaTitle: "CELLAR is being tested in real lab conditions.",
    ctaText: "Would you like to try it in your lab? Let's talk.",
  },
  solutions: {
    kicker: "Our solutions",
    title: "All our software, and where each one stands.",
    lead: "CYTOVEX is the parent brand. Each product meets a lab need, shares the same user experience and moves at its own pace.",
    discover: "Discover",
    workingNames: "EQUIP and DATA are working names and may change.",
    commonTitle: "A common foundation for every product.",
    common: [
      { title: "Shared navigation", text: "If you can use CELLAR, you'll feel at home in the next products." },
      { title: "Consistent permissions", text: "Shared sign-in and permission management when the applications work together." },
      { title: "One colour per product", text: "Each product has its own icon and colour, in the same visual language." },
      { title: "Light and dark versions", text: "Every interface comes in a light mode and a dark mode." },
    ],
  },
  cellar: {
    kicker: "The first CYTOVEX product",
    title1: "Every frozen sample, ",
    titleAccent: "found",
    title2: " in seconds.",
    lead: "CELLAR (Cell Entry, Location, Archive Register) is the digital register for your liquid nitrogen tanks and freezers: cells, samples and reagents located to the exact position.",
    seeApp: "See the app",
    logoAlt: "CELLAR logo: a round C, like a tank seen from above, around a snowflake with a cell at its centre",
    liquidNitrogen: "Liquid nitrogen",
    freezer: "Freezer",
    actionTitle: "CELLAR in action.",
    actionLead: "Six everyday moments, filmed in the app.",
    problemTitle: "Cryopreservation deserves better than a notebook.",
    problemLead: "In many labs, finding a frozen sample still relies on the team's memory.",
    problems: [
      { title: "Notebooks go missing", text: "Paper inventories, labels wiped out by the cold, spreadsheets never up to date." },
      { title: "Tubes that can't be found", text: "Several boxes to search for a single cryovial, sometimes in vain." },
      { title: "Cold escaping", text: "Every minute with the lid open exposes both the samples and the user." },
    ],
    levelsTitle: "From storage unit to tube, in five levels.",
    levelsLead: "CELLAR faithfully mirrors the physical layout of your equipment.",
    levels: [
      { title: "Storage", text: "Nitrogen tank, −80 °C or −20 °C freezer" },
      { title: "Rack", text: "The shelves and canisters of each unit" },
      { title: "Box", text: "Numbered 5×5, 9×9 or 10×10 boxes" },
      { title: "Position", text: "The tube's exact slot" },
      { title: "Sample", text: "Content, passage, date, owner" },
    ],
    demoTitle: "No more hunting for tubes at −196 °C.",
    demoLead:
      "Less time with the lid open, less risk for your samples. Here is a nitrogen tank box as it appears in CELLAR, in dark mode: click on a vial.",
    featuresTitle: "Designed by and for the lab.",
    features: [
      { title: "Exact-position location", text: "Storage, rack, box and slot: the exact location of every tube." },
      { title: "All your cold storage in one place", text: "Nitrogen tanks and freezers in a single register, organised just like in real life." },
      { title: "Full traceability", text: "Entries, removals and thawing events stay on record." },
      { title: "Instant search", text: "A cell line, a reagent, a date: the result appears with its location." },
      { title: "Better-protected samples", text: "Knowing where to look before opening means less exposure to warming." },
      { title: "Designed for the bench", text: "Each vial's name is shown in its slot, free positions are suggested, and only the name is required when registering." },
    ],
    compareCaption: "Comparison between a notebook or spreadsheet and CELLAR",
    compareNeed: "What the lab needs",
    comparePaper: "Notebook or spreadsheet",
    compareRows: [
      "Exact location of every tube",
      "Search in seconds",
      "History of entries and removals",
      "Visual view of boxes",
      "Register shared by the team",
    ],
    yes: "Yes",
    no: "No",
    loaderTitle: "The CELLAR start-up screen.",
    loaderLead: "While the app reads your tanks and loads your racks, the tank is drawn, the snowflake grows from its core, then the name appears.",
    loaderHint: "Use “Replay” to watch the animation again.",
    loaderFrame: "Animated CELLAR start-up screen",
    roadmapTitle: "Where CELLAR stands.",
    roadmapLead: "The app is being tested in real lab conditions before its commercial launch.",
    roadmapCta: "Join the trials",
    roadmap: ["Design", "Development", "Lab testing phase", "Commercial launch"],
    roadmapState: { done: "Done", current: "In progress", next: "Upcoming" },
  },
  reactalis: {
    "kicker": "CYTOVEX software for lab stock",
    "title1": "Every reagent ",
    "titleAccent": "tracked",
    "title2": " from delivery to the last drop.",
    "lead": "RÉACTALIS manages your lab's reagents and consumables: products, batches, expiry dates, storage zones and movements, with an alert before you run out.",
    "seeDemo": "See the demo",
    "symbolAlt": "RÉACTALIS symbol: an Erlenmeyer flask circled by an orbit",
    "chipExpiry": "Expiring soon",
    "chipZone": "Lab zone",
    "problemTitle": "Nobody should find the shelf empty by surprise.",
    "problemLead": "Orders placed too late, expired batches at the back of a fridge: stock is often tracked in a spreadsheet nobody keeps up to date.",
    "problems": [
      {
        "title": "Unexpected shortages",
        "text": "The last bottle of medium goes on Friday evening, and Monday's experiment is off."
      },
      {
        "title": "Forgotten batches",
        "text": "An expired reagent sits at the back of the fridge while a new batch has already been opened."
      },
      {
        "title": "Stock nobody can find",
        "text": "No one knows which zone or which shelf the box is on."
      }
    ],
    "flowTitle": "From delivery to use, in five steps.",
    "flowLead": "RÉACTALIS follows the real path of a product through the lab.",
    "flow": [
      {
        "title": "Product",
        "text": "Internal reference, supplier, unit and alert threshold"
      },
      {
        "title": "Batch",
        "text": "Batch number, quantity received and expiry date"
      },
      {
        "title": "Zone",
        "text": "Zones L0, L1, L2… and exact location"
      },
      {
        "title": "Movement",
        "text": "Receipt, use, stock count or transfer, under your name"
      },
      {
        "title": "Alert",
        "text": "Low stock and upcoming expiry dates on the dashboard"
      }
    ],
    "demoTitle": "First to expire, first out.",
    "demoLead": "Here is part of the dashboard, with sample data. Record a withdrawal: RÉACTALIS always takes the batch that expires first, and warns you when stock drops below its threshold.",
    "demo": {
      "caption": "RÉACTALIS demo with sample data",
      "kpis": [
        "products",
        "batches in stock",
        "to order",
        "expiring within 30 days"
      ],
      "product": "Product",
      "lot": "Batch used first",
      "expiry": "Expiry",
      "stock": "Stock",
      "zone": "Zone",
      "out": "Use",
      "reset": "Reset",
      "inStock": "In stock",
      "toOrder": "To order",
      "outOfStock": "Out of stock",
      "inDays": "in {n} d",
      "noExpiry": "No expiry",
      "threshold": "threshold {n}",
      "hint": "Click “Use” to withdraw one unit.",
      "logged": "Withdrawal recorded: 1 {unit} of {product}, batch {lot}.",
      "units": [
        "bottle",
        "bottle",
        "bottle",
        "box"
      ],
      "products": [
        "Trypsin-EDTA 0.25%",
        "DMEM medium 4.5 g/L",
        "Fetal bovine serum",
        "200 µL filter tips"
      ]
    },
    "featuresTitle": "Built for the bench, not for accounting.",
    "features": [
      {
        "title": "First expired, first out",
        "text": "Each time you take something, the batch that expires first is offered first."
      },
      {
        "title": "Low-stock alerts",
        "text": "One threshold per product: RÉACTALIS flags what needs ordering."
      },
      {
        "title": "Expiry dates watched",
        "text": "Batches close to their date show up before it is too late."
      },
      {
        "title": "Zones shared across the suite",
        "text": "Zone codes L0, L1, L2… are shared by all CYTOVEX software."
      },
      {
        "title": "Complete history",
        "text": "Every receipt, withdrawal and stock correction is dated and signed."
      },
      {
        "title": "Nothing to install",
        "text": "A single file, data in a shared lab folder and one backup a day."
      },
    {
      "title": "Barcodes and QR labels",
      "text": "One scan identifies the product, the batch and the expiry date, on arrival and on withdrawal."
    },
    {
      "title": "Orders and restocking",
      "text": "The quantity to order is worked out from your usage, then the request is approved and tracked."
    },
    {
      "title": "Chemical safety",
      "text": "Pictograms, safety data sheets, CMR products and incompatible storage are flagged."
    }
    ],
    "compareCaption": "Comparison between a spreadsheet and RÉACTALIS",
    "compareNeed": "What the lab needs",
    "compareOld": "Spreadsheet",
    "compareRows": [
      "Alert before running out",
      "Batch and expiry tracking",
      "Which batch to use first",
      "Dated history of movements",
      "Stock shared by the team"
    ],
    "loaderTitle": "The RÉACTALIS start screen.",
    "loaderLead": "While the app reads the catalogue and computes alerts, the flask fills up and its orbit closes.",
    "loaderHint": "Use “Replay” to watch the animation again.",
    "loaderFrame": "Animated RÉACTALIS start screen",
    "roadmapTitle": "Where RÉACTALIS stands.",
    "roadmapLead": "The prototype already covers the whole journey: receiving, stock, orders, stocktakes, in-house solutions and statistics. It will be tested in the lab before its commercial launch.",
    "roadmapCta": "Join the trials",
    "roadmap": [
      "Design",
      "Prototype",
      "Lab testing phase",
      "Commercial launch"
    ]
  },
  anovalis: {
    "kicker": "CYTOVEX software for statistics",
    "title1": "The right statistical test, ",
    "titleAccent": "explained",
    "title2": " and ready to publish.",
    "lead": "ANOVALIS is a statistics assistant for biologists: it helps you choose the right test for your data, checks its assumptions, then prepares the graph, the legend, the Methods paragraph and the report.",
    "seeDemo": "Try the test chooser",
    "symbolAlt": "ANOVALIS symbol: an A shaped like a lambda, three bars and an orbit",
    "chipP": "p = 0.003",
    "chipPLabel": "p-value",
    "chipTest": "ANOVA",
    "chipTestLabel": "Suggested test",
    "problemTitle": "Analysis shouldn't be the step everyone dreads.",
    "problemLead": "After weeks of experiments, statistics often happen at the very end, in a rush, with a test chosen out of habit.",
    "problems": [
      {
        "title": "A test chosen out of habit",
        "text": "t-test or ANOVA, parametric or not: the choice is often a guess."
      },
      {
        "title": "Assumptions never checked",
        "text": "Normality, equal variances, pairing: rarely checked before the calculation."
      },
      {
        "title": "Writing that drags on",
        "text": "Figure, legend and Methods paragraph are redone by hand for every paper."
      }
    ],
    "flowTitle": "From data to Methods paragraph, in five steps.",
    "flowLead": "ANOVALIS follows a statistician's reasoning and explains every step.",
    "flow": [
      {
        "title": "Data",
        "text": "A table typed in, pasted from Excel or imported, or a 96- or 384-well plate"
      },
      {
        "title": "Question",
        "text": "Compare groups, follow a change, look for a link"
      },
      {
        "title": "Assumptions",
        "text": "Normality, variances and pairing checked"
      },
      {
        "title": "Test",
        "text": "The right test, with the reason for the choice"
      },
      {
        "title": "Publication",
        "text": "Graph, legend and Methods paragraph ready to review"
      }
    ],
    "demoTitle": "Four questions, one test.",
    "demoLead": "A simplified version of the ANOVALIS reasoning. Describe your data: the suitable test appears, with a line for your Methods section.",
    "demo": {
      "caption": "Simplified demo of the test chooser",
      "q1": "What are you measuring?",
      "q1a": [
        "A numerical value (concentration, size…)",
        "A category (positive or negative…)"
      ],
      "q2": "How many groups are you comparing?",
      "q2a": [
        "2 groups",
        "3 groups or more"
      ],
      "q3": "Are the same samples measured more than once?",
      "q3a": [
        "No, independent groups",
        "Yes, paired measurements"
      ],
      "q4": "Are the data normally distributed?",
      "q4a": [
        "Yes",
        "No, or not sure"
      ],
      "q4hint": "ANOVALIS checks it for you, for example with the Shapiro-Wilk test.",
      "result": "Suggested test",
      "posthoc": "Pairwise comparisons",
      "methods": "For the Methods section",
      "methodsTpl": "Statistical analysis: {test} (α = 0.05).",
      "methodsPosthocTpl": "Statistical analysis: {test} (α = 0.05), followed by pairwise comparisons ({posthoc}).",
      "note": "Indicative demo: the app also takes sample size and equality of variances into account.",
      "tests": {
        "welch": "Welch's t-test",
        "pairedT": "paired t-test",
        "mannWhitney": "Mann-Whitney test",
        "wilcoxon": "Wilcoxon signed-rank test",
        "anova": "one-way ANOVA",
        "rmAnova": "repeated-measures ANOVA",
        "kruskal": "Kruskal-Wallis test",
        "friedman": "Friedman test",
        "chi2": "χ² test of independence",
        "fisher": "Fisher's exact test if counts are small",
        "mcnemar": "McNemar test",
        "cochran": "Cochran's Q test"
      },
      "posthocs": {
        "anova": "Tukey's test",
        "rmAnova": "paired t-tests, Holm correction",
        "kruskal": "Dunn's test",
        "friedman": "Wilcoxon tests, Holm correction",
        "chi2": "pairwise χ² tests, Holm correction",
        "cochran": "McNemar tests, Holm correction"
      }
    },
    "featuresTitle": "A patient statistician, right next to the bench.",
    "features": [
      {
        "title": "A test choice you understand",
        "text": "Every suggestion is explained, so you understand rather than just apply."
      },
      {
        "title": "Assumptions checked",
        "text": "Normality, variances and pairing checked before any calculation."
      },
      {
      "title": "Graphs ready to publish",
      "text": "Violins, survival curves, heat maps, volcano and forest plots and figure panels, exported as images or vectors."
    },
      {
        "title": "Methods and legend written",
        "text": "A Methods paragraph and a figure legend ready to review."
      },
      {
      "title": "Linked to PROTOCALIS",
      "text": "A PROTOCALIS experimental design exports as a table, one column per group, ready for ANOVALIS."
    },
      {
      "title": "Verified calculations",
      "text": "Results are checked against SciPy and statsmodels, the reference scientific libraries."
    },
    {
      "title": "All the common analyses",
      "text": "One-, two- or three-way ANOVA, survival, contingency, regressions, dose-response and mixed models."
    },
    {
      "title": "Plan before you experiment",
      "text": "Sample size, statistical power and randomisation of groups."
    },
    {
      "title": "A complete report",
      "text": "Word and Excel export, method references and a pre-publication checklist."
    }
    ],
    "compareCaption": "Comparison between the usual approach and ANOVALIS",
    "compareNeed": "What researchers need",
    "compareOld": "Spreadsheet and habits",
    "compareRows": [
      "A test justified by the data",
      "Assumptions checked",
      "Methods paragraph written",
      "Consistent figure and legend",
      "Word report and Excel results"
    ],
    "loaderTitle": "The ANOVALIS start screen.",
    "loaderLead": "While the statistics engine loads, the A is drawn, the bars rise, then the orbit closes.",
    "loaderHint": "Use “Replay” to watch the animation again.",
    "loaderFrame": "Animated ANOVALIS start screen",
    "roadmapTitle": "Where ANOVALIS stands.",
    "roadmapLead": "The prototype works: tests, regressions, survival, figures and report. It will be tested in the lab before its commercial launch.",
    "roadmapCta": "Share your feedback",
    "roadmap": [
      "Specifications",
      "Prototype",
      "Lab testing phase",
      "Commercial launch"
    ]
  },
  clips: {
    label: "CELLAR clips",
    note: "Excerpts from the CELLAR presentation video, sped up ×1.5.",
    items: [
      { title: "View your tanks", text: "Dashboard, occupancy of each tank, racks and boxes at a glance." },
      { title: "Register a vial", text: "Cell line, passage, date and owner: the vial takes its place in the box." },
      { title: "Remove and trace", text: "Every withdrawal is dated, justified, approved by the referent, then kept in the history." },
      { title: "Search and export", text: "Find a vial in a few keystrokes, export to Excel and print box maps." },
      { title: "Run the lab", text: "People, teams and per-tank permissions, settings and the administration log." },
      { title: "Dark mode and English", text: "A light or dark interface, in French or English, for each user." },
    ],
  },
  box: {
    search: "Search (name, project, medium, notes…)",
    synced: "synced",
    path: "Tanks › Nitrogen tank 1 › Rack 1 › Box 1",
    box: "Box 1",
    toolbar: ["Add", "Remove", "Move", "Edit", "Copy"],
    occupied: "occupied",
    free: "free",
    cells: "Cells",
    auto: "Automatic demo. ",
    hint: "Click a vial to see its details.",
    details: "Vial details",
    position: "Position",
    free1: "free",
    fields: ["Item type", "Name / cell line", "Passage", "Freezing date", "Owner", "Freezing medium", "Project"],
    projects: ["Transfection", "Working bank", "Master bank", "Screening", "Differentiation"],
    fbs: "FBS",
    primaryFibro: "Primary fibroblasts",
  },
  vision: {
    kicker: "Our vision",
    title1: "The right digital tools to ",
    titleAccent: "master science",
    title2: ".",
    lead: "CYTOVEX is a software publisher dedicated to the life sciences. We design modern, intuitive and reliable tools that support labs every day.",
    missionLabel: "Our mission",
    mission: "To make scientific work simpler, more reliable and better controlled through digital tools.",
    ambitionLabel: "Our ambition",
    ambition: "To become a leading publisher of digital tools for laboratories.",
    journeyTitle: "From the lab notebook to a complete range.",
    journey: [
      { when: "Yesterday", title: "Notebooks and spreadsheets", text: "Information gets scattered, labels fade, traceability depends on the team's memory." },
      { when: "Today", title: "CELLAR and three prototypes", text: "CELLAR is being tested in the lab. RÉACTALIS for stock, ANOVALIS for statistics and PROTOCALIS for protocols already work as prototypes." },
      { when: "Tomorrow", title: "The CYTOVEX range", text: "Equipment and data will join the suite: software that shares the same user experience and permissions." },
    ],
    valuesTitle: "Five commitments, in every product.",
    valuesLabel: "Our commitments",
    prevValue: "Previous commitment",
    nextValue: "Next commitment",
    of: "of",
    values: [
      {
        name: "Scientific rigour",
        short: "Start from the bench.",
        text: "Our software starts from how labs really work: their vocabulary, their equipment, their constraints. A nitrogen tank is organised in racks, boxes and positions, not spreadsheet rows.",
      },
      {
        name: "Reliability",
        short: "Accurate data, years later.",
        text: "Recorded information must stay accurate, dated and easy to find. Every entry, removal and change is kept in the history.",
      },
      {
        name: "Simplicity",
        short: "A tool people adopt.",
        text: "Useful software is software people actually use. The interface should explain itself, without days of training.",
      },
      {
        name: "Innovation",
        short: "Digital where it matters.",
        text: "We use technology where it saves teams time or makes them safer, without overpromising.",
      },
      {
        name: "Security",
        short: "Clear permissions, protected data.",
        text: "Each user has their own permissions, set by an administrator, and every action is recorded in the history.",
      },
    ],
    identityTitle: "One identity, several products.",
    rules: [
      "A shared identity across websites, applications, documents and presentations.",
      "Its own icon and colour for each product, in the same visual language.",
      "Light and dark versions of every interface.",
      "Identical navigation: if you know CELLAR, you'll find your way everywhere.",
    ],
    toneTitle: "How we speak to laboratories.",
    tone: [
      ["Professional", "without being cold"],
      ["Scientific", "without being needlessly complex"],
      ["Innovative", "without overpromising"],
      ["Approachable", "for researchers, technicians and managers"],
    ],
    ctaTitle: "Let's build your lab's tools together.",
    ctaContact: "Contact us",
    ctaSolutions: "See our solutions",
  },
  support: {
    kicker: "Support",
    title: "We're here to help.",
    lead: "Documentation, assistance and answers to the most frequent questions.",
    docTitle: "Documentation",
    docText: "The CELLAR user guide will be published here at the end of the testing phase.",
    docStatus: "In preparation",
    helpTitle: "Assistance",
    helpText: "A problem or a question about your setup? Describe it and we'll get back to you.",
    helpCta: "Contact support",
    ideaTitle: "Suggestions",
    ideaText: "An idea to improve CELLAR, or a need for a future product? We'd love to hear it.",
    ideaCta: "Share an idea",
    faqTitle: "Frequently asked questions.",
    faq: [
      {
        q: "Is CELLAR already available?",
        a: "CELLAR is being tested in real lab conditions. Interested labs can contact us to join the trials.",
      },
      {
        q: "Which equipment does CELLAR support?",
        a: "Liquid nitrogen tanks (liquid or vapour phase) and −80 °C and −20 °C freezers, with their racks, canisters and 5×5, 9×9 or 10×10 boxes.",
      },
      {
        q: "Can several people use CELLAR?",
        a: "Yes. Each user has their own account and permissions, set by an administrator, and every action is recorded in the history.",
      },
      { q: "Can the inventory be exported?", a: "Yes, the inventory and vial removals can be exported to Excel." },
      {
        q: "Is there a dark mode?",
        a: "Yes. Like every CYTOVEX interface, CELLAR offers both a light mode and a dark mode.",
      },
    ],
  },
  contact: {
    kicker: "Contact",
    title: "Let's talk about your lab.",
    lead: "A CELLAR demo, joining the trials or a question: write to us.",
    intro:
      "Tell us who you are and what you store: tanks, freezers, number of users. We'll get back to you with a proposal that fits.",
    byEmail: "By email:",
    name: "Full name",
    org: "Laboratory or organisation",
    email: "Work email",
    subject: "Subject",
    message: "Message",
    subjects: ["Discover CELLAR", "Join the trials", "Support", "Partnership", "Other request"],
    send: "Send message",
    opened: "Your email app opens with the message ready to send.",
    inactive: "The form is not yet connected to a receiving address.",
    mailName: "Name",
    mailOrg: "Laboratory / organisation",
    mailEmail: "Email",
    notice: "The information you enter is used only to answer your request. It is neither stored by this website nor shared with third parties.",
    noticeLink: "Privacy policy",
  },
  legal: {
    "kicker": "Legal information",
    "title": "Legal notice",
    "lead": "Information about the publisher and host of this website, as required by French law (LCEN).",
    "editorTitle": "Publisher",
    "name": "Company name",
    "form": "Legal form",
    "capital": "Share capital",
    "address": "Registered office",
    "registration": "Registration",
    "vat": "EU VAT number",
    "email": "Contact",
    "pending": "Registration in progress",
    "toCome": "Coming soon",
    "directorTitle": "Publication director",
    "hostTitle": "Hosting",
    "phone": "Phone",
    "ipTitle": "Intellectual property",
    "ipText": "The CYTOVEX and CELLAR trademarks, their logos, and the texts, images, videos and animations on this website belong to their owner. Any full or partial reproduction without prior written permission is prohibited.",
    "updated": "Last updated:"
  },
  privacy: {
    "kicker": "Personal data",
    "title": "Privacy policy",
    "lead": "This website collects as little data as possible. Here is what is processed, why, and how to exercise your rights.",
    "sections": [
      {
        "title": "Data controller",
        "paras": [
          "CYTOVEX, publisher of this website. Full contact details are given in the legal notice."
        ]
      },
      {
        "title": "Contact form",
        "paras": [
          "The form prepares an email in your own email app: you decide whether to send it. This website does not record or keep the information you enter (name, laboratory, email address, subject, message).",
          "Emails we receive are used only to answer your request, based on our legitimate interest in handling enquiries sent to us. They are kept for no more than three years after the last exchange, then deleted."
        ]
      },
      {
        "title": "Display preferences",
        "paras": [
          "Your browser remembers the language and the light or dark mode you choose, so they are restored on your next visit. This information stays on your device, is never sent to us and is not used for any tracking. You can delete it at any time in your browser settings."
        ]
      },
      {
        "title": "Analytics and cookies",
        "paras": [
          "This website uses no advertising cookies, no analytics tools and no social media buttons. Fonts are hosted with the website: no data is sent to any third-party service when you visit."
        ]
      },
      {
        "title": "Hosting",
        "paras": [
          "The website is hosted by GitHub Pages (GitHub, Inc.). Like any host, GitHub may record technical connection data, such as IP addresses, to keep the service secure. This data is processed under GitHub's privacy statement."
        ]
      },
      {
        "title": "Your rights",
        "paras": [
          "You have the right to access, rectify, erase, restrict and object to the processing of your data. To exercise these rights, write to us at the address below.",
          "If you believe your rights are not being respected, you can lodge a complaint with the CNIL, the French data protection authority (cnil.fr)."
        ]
      }
    ],
    "contactTitle": "Write to us",
    "emailPending": "The contact email address will be published here soon.",
    "githubPolicy": "GitHub privacy statement",
    "updated": "Last updated:"
  },
  protocalis: {
    "kicker": "The CYTOVEX software for protocols",
    "title1": "Your experiment, ",
    "titleAccent": "drawn",
    "title2": " and written at the same time.",
    "lead": "PROTOCALIS turns the steps of an experiment into a diagram, a protocol and a bench sheet. Change one step and everything else follows.",
    "seeDemo": "Try a protocol",
    "symbolAlt": "PROTOCALIS symbol: a document with a flowchart, circled by a blue and coral orbit",
    "chipDay": "Experiment timeline",
    "chipPlate": "96 wells",
    "chipPlateLabel": "Plate map",
    "problemTitle": "A protocol shouldn't live in three files.",
    "problemLead": "The diagram in a slide deck, the steps in a document, the calculations in a corner of a notebook: at the slightest change, nothing matches any more.",
    "problems": [
      {
        "title": "Diagrams to redo",
        "text": "Moving an injection by one day means redrawing the whole figure."
      },
      {
        "title": "Versions that drift apart",
        "text": "Everyone keeps their own copy of the protocol, and nobody knows which one is right."
      },
      {
        "title": "Last-minute calculations",
        "text": "Dilutions, mixes and doses are worked out by hand, just when a mistake costs the most."
      }
    ],
    "flowTitle": "From idea to bench, in five steps.",
    "flowLead": "PROTOCALIS supports the experiment from first draft to results.",
    "flow": [
      {
        "title": "Template",
        "text": "A starting template, an old protocol or a blank page"
      },
      {
        "title": "Steps",
        "text": "Day, duration, temperature, dose: only the fields you need"
      },
      {
        "title": "Diagram",
        "text": "Drawn automatically, editable with a click"
      },
      {
        "title": "Bench",
        "text": "One step at a time, in large type, with its timers"
      },
      {
        "title": "Results",
        "text": "Photos, protocol deviations and Methods paragraph"
      }
    ],
    "demoTitle": "Change a step, the protocol follows.",
    "demoLead": "A simplified sample experiment. Click a step in the diagram and adjust its value: the timeline and the text update.",
    "demo": {
      "caption": "Simplified demo: siRNA transfection",
      "day": "Day {n}",
      "less": "Decrease",
      "more": "Increase",
      "protocol": "Written protocol",
      "steps": [
        {
          "name": "Seed",
          "param": "Cells per well",
          "text": "Seed {n} HeLa cells per well in a 24-well plate."
        },
        {
          "name": "Transfect",
          "param": "siRNA (nM)",
          "text": "Transfect the siRNA at {n} nM by lipofection."
        },
        {
          "name": "Incubate",
          "param": "Duration (h)",
          "text": "Incubate for {n} h at 37 °C, 5% CO₂."
        },
        {
          "name": "Extract RNA",
          "param": "Lysis buffer (µL)",
          "text": "Lyse the cells in {n} µL of buffer, then extract the RNA."
        },
        {
          "name": "RT-qPCR",
          "param": "Cycles",
          "text": "Measure gene knockdown by RT-qPCR, {n} cycles."
        }
      ]
    },
    "featuresTitle": "Everything an experiment needs.",
    "features": [
      {
        "title": "A diagram that stays current",
        "text": "Steps are arranged by day, and the figure exports in publication quality."
      },
      {
        "title": "A written protocol",
        "text": "Materials, procedure and Methods paragraph, in French and English, with Word export."
      },
      {
        "title": "Plate maps",
        "text": "From 6 to 384 wells, with serial dilutions, qPCR layouts and files for your instruments."
      },
      {
        "title": "Built-in calculations",
        "text": "Dilutions, solutions, mixes, seeding and doses, carried over to the right step."
      },
      {
        "title": "Animal follow-up",
        "text": "Groups, randomisation, weights, tumour volumes and humane endpoints, with their curves."
      },
      {
        "title": "Bench mode",
        "text": "On a tablet, one step at a time, with timers, notes and photos."
      },
      {
        "title": "A library of drawings",
        "text": "More than 1,200 free drawings of cells, equipment and animals, credited automatically."
      },
      {
        "title": "Teamwork",
        "text": "Comments, review, approval and comparison of protocol versions."
      },
      {
        "title": "Linked to the suite",
        "text": "Reads RÉACTALIS batches and CELLAR samples without ever changing them."
      }
    ],
    "compareCaption": "Comparison between separate files and PROTOCALIS",
    "compareNeed": "What the researcher needs",
    "compareOld": "Separate files",
    "compareRows": [
      "Diagram and text always in agreement",
      "Calculations linked to the steps",
      "Protocol deviations kept on record",
      "Versions compared and approved",
      "Methods paragraph written"
    ],
    "loaderTitle": "The PROTOCALIS start screen.",
    "loaderLead": "While the app reads your experiments, the document is drawn, the flowchart builds up and the orbit closes.",
    "loaderHint": "Use “Replay” to watch the animation again.",
    "loaderFrame": "Animated PROTOCALIS start screen",
    "roadmapTitle": "Where PROTOCALIS stands.",
    "roadmapLead": "The prototype already covers the whole course of an experiment. It will be tested in the lab before its commercial launch.",
    "roadmapCta": "Join the trials",
    "roadmap": [
      "Specifications",
      "Prototype",
      "Lab testing phase",
      "Commercial launch"
    ]
  },
};

export default en;
