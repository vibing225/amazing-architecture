/* ============================================================
   AMAZING ARCHITECTURE SARL — THE ONLY FILE TO EDIT PER CLIENT
   Empty field = element hidden. Missing image = captioned placeholder.
   ============================================================ */
window.SITE = {
  demo: false,
  demoLine: "Site de démonstration, proposé à Amazing Architecture SARL.",

  business: {
    name: "Amazing Architecture",
    tag: "SARL",
    trade: "Bureau d'études",
    logo: "assets/images/logo.jpg"
  },

  pages: [
    { href: "index.html", label: "Accueil" },
    { href: "expertises.html", label: "Expertises" },
    { href: "projets.html", label: "Projets" },
    { href: "agence.html", label: "L'agence" },
    { href: "contact.html", label: "Contact" }
  ],
  cta: { label: "Parler de mon projet", href: "contact.html#projet" },
  footerLine: "Des projets pour des lieux de vie meilleurs.",

  contact: {
    phone: "+224 623 46 70 73",
    whatsapp: "224623467073",
    email: "amazingarchitecture20@gmail.com",
    address: "Lambanyi, Conakry, Guinée",
    timezone: "Africa/Conakry",
    facebook: "https://www.facebook.com/search/top?q=Amazing%20Architecture%20SARL",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lambanyi%2C%20Conakry%2C%20Guin%C3%A9e"
  },

  hours: { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] },

  /* Their own words (Facebook posts) */
  pitch: "Amazing Architecture est un bureau d'études spécialisé dans la conception, l'ingénierie et le suivi de chantier. Nous accompagnons nos clients dans la réalisation de projets fonctionnels, durables et adaptés à leurs besoins.",

  services: [
    {
      id: "conception", name: "Conception architecturale",
      line: "Imaginer des espaces fonctionnels, esthétiques et durables.",
      detail: "De la première esquisse aux plans détaillés, on dessine votre projet en partant de vos besoins, de votre terrain et de votre budget. Rendus 3D et maquettes pour voir votre bâtiment avant qu'il existe.",
      points: ["Esquisse et plans", "Rendus 3D", "Maquettes d'étude", "Dossier technique"],
      img: "assets/images/villa.jpg"
    },
    {
      id: "ingenierie", name: "Ingénierie technique",
      line: "Des bâtiments solides, pensés pour leur terrain.",
      detail: "Études techniques, structure et fondations. Avant de construire, on étudie le sol : sa nature, sa portance et la présence d'eau, pour choisir les bonnes fondations.",
      points: ["Étude de sol", "Structure et fondations", "Plans techniques", "Choix des matériaux"],
      img: "assets/images/carottes.jpg"
    },
    {
      id: "suivi", name: "Suivi de chantier",
      line: "Ce qui est construit correspond à ce qui a été dessiné.",
      detail: "On coordonne les ingénieurs et les autres intervenants, on contrôle les travaux à chaque étape et on vous rend compte de l'avancement, jusqu'à la remise des clés.",
      points: ["Coordination des intervenants", "Contrôle des travaux", "Suivi de l'avancement", "Réception"],
      img: "assets/images/fondation.jpg"
    },
    {
      id: "conseil", name: "Conseil et accompagnement",
      line: "Les bonnes décisions, avant qu'elles ne coûtent cher.",
      detail: "Un terrain à acheter, des plans à vérifier, un chantier qui pose problème : on vous aide à décider sur du concret, à chaque étape du projet.",
      points: ["Faisabilité", "Vérification de plans", "Aide au choix", "Diagnostic de chantier"],
      img: "assets/images/sondage.jpg"
    }
  ],

  /* Shown on Projets + home. kind = what the image is, said honestly.
     showcase = index in heroShowcase: on Projets, that project gets the plan/project slider. */
  projects: [
    { id: "immeuble", title: "Immeuble résidentiel", kind: "Projet à la une · rendu 3D", img: "assets/images/immeuble.jpg",
      text: "Des espaces fonctionnels au service des usagers : logements, terrasses végétalisées et façades rythmées." },
    { id: "centre-sante", title: "Plan type, centre de santé amélioré", kind: "Équipement public · maquette d'étude", img: "assets/images/maquette-hd.jpg", showcase: 1,
      text: "Un ensemble de pavillons reliés par des circulations couvertes, avec accès, stationnement et espaces verts pensés dès le plan masse." },
    { id: "villa", title: "Villa contemporaine", kind: "Résidentiel · rendu 3D", img: "assets/images/villa-hd.jpg", showcase: 0,
      text: "Volumes nets, grandes ouvertures et éclairage de façade : une maison pensée pour la lumière et la vie en famille." },
    { id: "sol", title: "Étude de sol et fondations", kind: "Ingénierie · sur le terrain", img: "assets/images/sondage.jpg",
      text: "Sondages, carottes de sol et semelles de fondation : comprendre le terrain avant de construire." }
  ],

  /* "Le point expertise" — their own Wednesday posts */
  expertise: {
    title: "Avant de construire : pourquoi connaître la nature de son sol ?",
    points: [
      { t: "Comprendre ce qu'il y a sous la surface", d: "Une étude géotechnique vérifie les couches du sol, leur capacité à porter l'ouvrage et la présence éventuelle d'eau." },
      { t: "Deux terrains voisins ne se ressemblent pas", d: "Ils n'ont pas forcément la même résistance. Sans étude, on suppose la réaction du terrain au lieu de la mesurer." },
      { t: "Adapter les fondations", d: "On ne choisit pas la même fondation sur un sol ferme et sur un sol compressible. Un terrain mal évalué peut tasser et fragiliser la structure." },
      { t: "Anticiper coûte moins cher", d: "Corriger un problème de fondation après coup coûte toujours plus cher que de l'anticiper." }
    ]
  },

  /* "Zoom sur un métier : l'architecte" — their post */
  missions: [
    { t: "Comprendre vos besoins", d: "On écoute d'abord : vos usages, votre terrain, vos contraintes et vos envies." },
    { t: "Imaginer des solutions adaptées", d: "Plusieurs pistes architecturales, discutées avec vous jusqu'à trouver la bonne." },
    { t: "Élaborer les plans", d: "Plans et documents techniques précis, prêts pour les entreprises et les démarches." },
    { t: "Coordonner la réalisation", d: "Avec les ingénieurs et tous les intervenants, jusqu'à la fin du chantier." }
  ],

  /* Signature: "Préparer mon projet" */
  builder: {
    types: [
      { id: "villa", label: "Villa ou maison" },
      { id: "immeuble", label: "Immeuble" },
      { id: "public", label: "Bâtiment public ou de santé" },
      { id: "pro", label: "Commerce ou bureaux" },
      { id: "renov", label: "Extension ou rénovation" }
    ],
    stages: [
      { id: "idee", label: "J'ai une idée",
        plan: ["conseil", "conception", "ingenierie", "suivi"],
        bring: ["Vos envies : nombre de pièces, usages, inspirations", "Le quartier ou la ville visés"] },
      { id: "terrain", label: "J'ai un terrain",
        plan: ["ingenierie", "conception", "suivi"], soil: true,
        bring: ["Les papiers du terrain", "Sa localisation et ses dimensions", "Quelques photos du terrain"] },
      { id: "plans", label: "J'ai déjà des plans",
        plan: ["conseil", "ingenierie", "suivi"],
        bring: ["Vos plans actuels", "Les papiers du terrain"] },
      { id: "chantier", label: "Mon chantier a commencé",
        plan: ["suivi", "conseil"],
        bring: ["Les plans du chantier", "Des photos récentes des travaux"] }
    ],
    planNotes: {
      conseil: "on vérifie la faisabilité et on vous aide à décider",
      conception: "esquisse, plans et rendus 3D de votre projet",
      ingenierie: "étude de sol, structure et fondations",
      suivi: "contrôle des travaux jusqu'à la remise des clés"
    }
  },

  /* HERO slider: drawing on the left, finished project on the right.
     Swap "plan" for their real plans/elevations when they send them (same framing as "project"). */
  heroShowcase: [
    { label: "Villa contemporaine", plan: "assets/images/villa-plan.jpg", project: "assets/images/villa-hd.jpg",
      left: "Le plan", right: "Le projet", caption: "Villa contemporaine, rendu 3D" },
    { label: "Centre de santé", plan: "assets/images/maquette-plan.jpg", project: "assets/images/maquette-hd.jpg",
      left: "Le plan", right: "La maquette", caption: "Plan type, centre de santé amélioré" }
  ],

  images: { about: "assets/images/villa-hd.jpg" },

  reviews: [],   // Facebook page: not yet rated — add real reviews only
  team: []
};
