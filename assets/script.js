{
/* =====================================================================
   CONTENU : pour ajouter un projet, une expérience ou une compétence,
   il suffit d'ajouter une ligne dans les listes ci-dessous.
   Chaque texte s'écrit [français, anglais].
   ===================================================================== */
const GH = 'https://github.com/doosr/';
const CODE = ['Code', 'Code'];

const PROJECTS = [
  { pts: [["Logiciel embarqué en C/C++ sur ESP32 et intégration des capteurs", "Services Node.js et Express.js, MongoDB, communications MQTT et WebSocket", "Tableaux de bord web pour suivre les données industrielles en temps réel", "Tests, débogage et résolution des problèmes techniques"],
      ["Embedded software in C/C++ on ESP32 and sensor integration", "Node.js and Express.js services, MongoDB, MQTT and WebSocket", "Web dashboards to follow industrial data in real time", "Testing, debugging and troubleshooting"]],
    name: ['Télémétrie de chariots élévateurs', 'Forklift telemetry'], type: 'iot web', img: 'chariot', meta: ['Inovaria Tech, stage de mastère, 2025-2026', "Inovaria Tech, Master's internship, 2025-2026"],
    text: ["Suivi en temps réel d'une flotte de chariots : moteur, position GPS, carburant et détection d'obstacles.", 'Live monitoring of a forklift fleet: engine, GPS position, fuel and obstacle detection.'],
    tags: ['ESP32', 'C++', 'MQTT', 'Node.js', 'MongoDB', 'WebSocket'],
    links: [[['Voir la démo (40 s de chargement)', 'See the demo (takes 40 s to load)'], 'https://chariottelemetry-inovaria.onrender.com/']] },
  { pts: [["Surveillance en temps réel des vibrations, de la température et du courant", "Détection des anomalies par un modèle SVM, au plus près de la machine", "Données de capteurs transmises par MQTT et enregistrées dans InfluxDB", "Tableau de bord avec jumeau numérique 3D et application de réalité augmentée sous Unity"],
      ["Real-time monitoring of vibration, temperature and current", "Anomaly detection with an SVM model, close to the machine", "Sensor data sent over MQTT and stored in InfluxDB", "Dashboard with a 3D digital twin and an augmented reality app in Unity"]],
    name: ['Maintenance prédictive', 'Predictive maintenance'], type: 'iot ia', img: 'maintenance', meta: ['ISET Mahdia, 2025', 'ISET Mahdia, 2025'],
    text: ['Surveillance de machines industrielles avec IA embarquée, tableau de bord 3D et réalité augmentée.', 'Monitoring of industrial machines with edge AI, a 3D dashboard and augmented reality.'],
    key: ['98,5 % de précision, 152 ms de latence', '98.5% accuracy, 152 ms latency'],
    tags: ['Python', 'SVM', 'ESP32', 'MQTT', 'InfluxDB', 'Unity'], links: [[CODE, GH + 'Predictive_maintenance']] },
  { pts: [["Traduction des gestes en texte et en voix, et de la parole en langue des signes", "Français, anglais et arabe", "Modèles d'intelligence artificielle exécutés sur le téléphone, sans connexion", "Caméra du téléphone ou caméra externe ESP32-CAM"],
      ["Translates gestures to text and speech, and speech to sign language", "French, English and Arabic", "AI models that run on the phone, without a connection", "Phone camera or external ESP32-CAM camera"]],
    name: ['SignLanguage', 'SignLanguage'], type: 'ia mobile', img: 'sign', meta: ['Projet freelance, 2025', 'Freelance project, 2025'],
    text: ['Application mobile qui traduit la langue des signes en texte et en voix, et inversement, sans connexion.', 'Mobile app that translates sign language to text and speech, and back, without a connection.'],
    key: ['90,3 % de précision sur les lettres, 75 ms de latence', '90.3% accuracy on letters, 75 ms latency'],
    tags: ['Flutter', 'MediaPipe', 'TensorFlow Lite', 'Python'],
    links: [[['Présentation', 'Overview'], 'https://doosr.github.io/SignLanguageApp_Build/'], [CODE, GH + 'SignLanguageApp_Build']] },
  { pts: [["Détection des anomalies des plantes par intelligence artificielle", "Surveillance du sol en temps réel, avec capteurs DHT22", "Recommandations et irrigation manuelle ou automatique", "Tableau de bord web interactif"],
      ["AI detection of plant anomalies", "Real-time soil monitoring, with DHT22 sensors", "Recommendations and manual or automatic irrigation", "Interactive web dashboard"]],
    name: ['SmartPlant AI', 'SmartPlant AI'], type: 'iot ia web', img: 'smartplant', meta: ['Projet freelance, 2025', 'Freelance project, 2025'],
    text: ["Irrigation intelligente : mesure du sol, détection des anomalies des plantes et arrosage automatique.", 'Smart irrigation: soil monitoring, plant anomaly detection and automatic watering.'],
    key: ["40 % d'eau consommée en moins", '40% less water used'],
    tags: ['ESP32', 'React', 'Node.js', 'MongoDB', 'Python'],
    links: [[['Interface', 'Front end'], GH + 'frontend_agro'], [['Serveur', 'Back end'], GH + 'backendagro'], [['Module IA', 'AI module'], GH + 'module_ia_agro']] },
  { pts: [["Gestion de honeypots et surveillance des activités suspectes", "Collecte des adresses IP, des ports et des journaux de connexion", "Assistant IA qui analyse les journaux et propose des contre-mesures", "Rapports d'investigation générés automatiquement"],
      ["Honeypot management and monitoring of suspicious activity", "Collects IP addresses, ports and connection logs", "AI assistant that analyses logs and suggests countermeasures", "Investigation reports generated automatically"]],
    name: ['CyberScam Sentinel', 'CyberScam Sentinel'], type: 'secu ia', icon: 'shield', meta: ['Freelance, 2026', 'Freelance, 2026'],
    text: ["Application Windows de cybersécurité : honeypots, analyse des journaux par IA et rapports d'enquête.", 'Windows security app: honeypots, AI log analysis and investigation reports.'],
    tags: ['Python', 'Honeypots', 'IA'], links: [[['Code du serveur', 'Server code'], GH + 'sentinel-backend']] },
  { pts: [["Modèle de deep learning entraîné sur un jeu d'images IRM de Kaggle", "Classification des différents stades de la maladie", "Chaîne de classification automatisée"],
      ["Deep learning model trained on a Kaggle MRI dataset", "Classification of the different stages of the disease", "Automated classification pipeline"]],
    name: ["Détection d'Alzheimer", "Alzheimer's detection"], type: 'ia', icon: 'brain', meta: ['Freelance, 2025', 'Freelance, 2025'],
    text: ['Classification des stades de la maladie à partir d\'images IRM.', 'Classifies the stages of the disease from MRI images.'],
    key: ['92 % de précision', '92% accuracy'], tags: ['TensorFlow', 'Keras', 'CNN'], links: [[CODE, GH + 'Alzheimerdataset']] },
  { pts: [["Suivi des signes vitaux du bébé", "Reconnaissance des pleurs par intelligence artificielle", "Application mobile Flutter, interface React et serveur Node.js"],
      ["Monitoring of the baby's vital signs", "AI recognition of crying", "Flutter mobile app, React interface and Node.js server"]],
    name: ['AlphaCare', 'AlphaCare'], type: 'iot ia mobile', icon: 'band', meta: ['ISIMA, 2024', 'ISIMA, 2024'],
    text: ['Bracelet connecté qui surveille les signes vitaux du bébé et reconnaît ses pleurs.', "Connected bracelet that monitors a baby's vital signs and recognises crying."],
    key: ['95 % de précision sur les pleurs', '95% accuracy on crying'], tags: ['ESP32-CAM', 'Flutter', 'TensorFlow Lite'], links: [[CODE, GH + 'Alpha_Care']] },
  { pts: [["Repérage des pistes, des soudures et des défauts sur une vidéo en direct", "Ponts de soudure, soudures froides ou insuffisantes, trous et fissures", "Sensibilité réglable et annotations par couleur"],
      ["Finds tracks, solder joints and defects on live video", "Solder bridges, cold or insufficient joints, holes and cracks", "Adjustable sensitivity and colour-coded annotations"]],
    name: ['Contrôle de cartes électroniques', 'PCB inspection'], type: 'ia', icon: 'chip', meta: ['Vision par ordinateur', 'Computer vision'],
    text: ['Repère en direct les pistes et les défauts de soudure devant une caméra.', 'Finds tracks and soldering defects live in front of a camera.'],
    tags: ['Python', 'OpenCV', 'Kivy'], links: [[CODE, GH + 'pcb-detection']] },
  { pts: [["Suivi des colorants industriels et des matières premières", "Alertes automatiques quand le stock devient critique", "Historique modifiable et export vers Excel", "Application Windows qui fonctionne entièrement hors ligne"],
      ["Tracks industrial dyes and raw materials", "Automatic alerts when stock becomes critical", "Editable history and export to Excel", "Windows application that works fully offline"]],
    name: ['StockMaster Pro', 'StockMaster Pro'], type: 'web', icon: 'box', meta: ['Freelance, 2025', 'Freelance, 2025'],
    text: ["Gestion de stock hors ligne pour le textile, la peinture et la chimie, avec alertes et export Excel.", 'Offline stock management for textiles, paint and chemicals, with alerts and Excel export.'],
    tags: ['Python', 'Tkinter', 'Excel'], links: [[CODE, GH + 'StockMaster-Pro']] },
  { pts: [["Menu numérique interactif et panier", "Lecture du QR code de la table avec la caméra du téléphone", "Avis des clients et galerie de photos", "Commandes enregistrées dans Firebase"],
      ["Interactive digital menu and basket", "Reads the table's QR code with the phone camera", "Customer reviews and photo gallery", "Orders stored in Firebase"]],
    name: ['Résidence Haroun', 'Résidence Haroun'], type: 'web', icon: 'qr', meta: ['Freelance, 2025', 'Freelance, 2025'],
    text: ['Site de restaurant : le client scanne le QR code de sa table et commande.', 'Restaurant website: guests scan the QR code on their table and order.'],
    tags: ['JavaScript', 'Firebase', 'jsQR'], links: [[CODE, GH + 'mon-site']] },
  { pts: [["Gestion administrative et suivi des clients", "Application complète MongoDB, Express.js, React et Node.js", "Authentification avec Auth0 et déploiement avec Docker"],
      ["Administration and customer tracking", "Full MongoDB, Express.js, React and Node.js application", "Authentication with Auth0 and deployment with Docker"]],
    name: ['Gestion de la relation client', 'CRM application'], type: 'web', icon: 'users', meta: ['Projet personnel, 2024', 'Personal project, 2024'],
    text: ['Application web de gestion des clients, avec authentification.', 'Web application to manage customers, with authentication.'],
    tags: ['React', 'Express', 'MongoDB', 'Auth0', 'Docker'], links: [[CODE, GH + 'cloud']] },
  { pts: [["Horloge en temps réel (RTC) et chronomètre", "Affichage LCD et voyants LED", "Consommation d'énergie optimisée"],
      ["Real-time clock (RTC) and stopwatch", "LCD display and LED indicators", "Optimised power consumption"]],
    name: ['Montre numérique', 'Digital watch'], type: 'iot', icon: 'watch', meta: ['ISET Mahdia, 2024', 'ISET Mahdia, 2024'],
    text: ['Montre sur ESP32 : heure en temps réel, chronomètre et écran LCD.', 'ESP32 watch: real-time clock, stopwatch and LCD screen.'],
    tags: ['ESP32', 'C++', 'RTC'], links: [[CODE, GH + 'Digital-Watch']] },
];

const FILTERS = [['', ['Tous', 'All']], ['iot', ['IoT', 'IoT']], ['ia', ['Intelligence artificielle', 'Artificial intelligence']], ['web', ['Web et bureau', 'Web and desktop']], ['mobile', ['Mobile', 'Mobile']], ['secu', ['Sécurité', 'Security']]];

/* Logos qui défilent : [icône, nom] */
const LOGOS = [['cplusplus', 'C / C++'], ['espressif', 'ESP32'], ['arduino', 'Arduino'], ['raspberrypi', 'Raspberry Pi'], ['mqtt', 'MQTT'], ['javascript', 'JavaScript'], ['react', 'React'], ['nextdotjs', 'Next.js'], ['nodedotjs', 'Node.js'], ['express', 'Express'], ['threedotjs', 'Three.js'], ['html5', 'HTML5'], ['css3', 'CSS3'], ['flutter', 'Flutter'], ['dart', 'Dart'], ['python', 'Python'], ['tensorflow', 'TensorFlow'], ['keras', 'Keras'], ['scikitlearn', 'scikit-learn'], ['opencv', 'OpenCV'], ['mongodb', 'MongoDB'], ['influxdb', 'InfluxDB'], ['supabase', 'Supabase'], ['firebase', 'Firebase'], ['microsoftsqlserver', 'SQL Server'], ['powerbi', 'Power BI'], ['csharp', 'C#'], ['dotnet', '.NET'], ['openjdk', 'Java'], ['unity', 'Unity'], ['docker', 'Docker'], ['git', 'Git'], ['github', 'GitHub']];

/* Compétences du CV : [icône, français, anglais, liste]. Dans la liste, « français|anglais » si les deux diffèrent. */
const SKILLS = [
  ["chip", "IoT et systèmes embarqués", "IoT and embedded systems",
    ["Internet industriel des objets (IIoT)|Industrial Internet of Things (IIoT)", "Systèmes embarqués|Embedded systems", "Logiciel embarqué|Embedded software", "Microcontrôleurs|Microcontrollers", "Capteurs industriels|Industrial sensors", "C / C++", "ESP32", "ESP32-CAM", "Arduino", "Raspberry Pi", "MQTT", "ESP-NOW", "Électronique|Electronics engineering", "Conception de PCB|PCB design", "Développement de firmware|Firmware development", "Acquisition de données|Data acquisition", "Suivi en temps réel|Real-time monitoring"]],
  ["screen", "Développement web et Full Stack", "Web and full stack development",
    ["JavaScript", "React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "API REST|REST APIs", "HTML5", "CSS3", "WebSocket", "Tableaux de bord en temps réel|Real-time web dashboards"]],
  ["brain", "Intelligence artificielle", "Artificial intelligence",
    ["Python", "Machine Learning", "Deep Learning", "IA embarquée (Edge AI)|Edge AI and on-device AI", "TensorFlow", "TensorFlow Lite", "Keras", "scikit-learn", "SVM", "Réseaux de neurones convolutifs (CNN)|Convolutional neural networks (CNN)", "Vision par ordinateur|Computer vision", "MediaPipe", "Détection d'anomalies|Anomaly detection", "Création de modèles d'IA|AI model development", "Azure Machine Learning"]],
  ["phone", "Applications mobiles", "Mobile applications",
    ["Flutter", "Dart", "Développement multiplateforme|Cross-platform development", "Synthèse vocale (TTS)|Speech synthesis (TTS)", "IA sur l'appareil|On-device AI integration", "Applications multilingues|Multilingual applications"]],
  ["code", "Logiciel et technologies Microsoft", "Software and Microsoft technologies",
    ["Programmation orientée objet|Object-oriented programming", "C#", ".NET Framework", ".NET Core", "ASP.NET MVC", "ASP.NET Core", "SQL", "Bases de données relationnelles|Relational databases", "Microsoft SQL Server", "Entity Framework", "Développement d'applications|Application development"]],
  ["server", "Données et cloud", "Data and cloud",
    ["InfluxDB", "MongoDB", "Bases de séries temporelles|Time-series databases", "Traitement en temps réel|Real-time data processing", "Gestion des données IoT|IoT data management and monitoring", "Cloud computing"]],
  ["shield", "Cybersécurité", "Cybersecurity",
    ["Fondamentaux de la cybersécurité|Cybersecurity fundamentals", "Renseignement sur les menaces (CTI)|Cyber threat intelligence (CTI)", "Gestion de honeypots|Honeypot management", "Analyse des menaces et vulnérabilités|Threat and vulnerability analysis", "Analyse des journaux de sécurité|Security log analysis", "Surveillance assistée par IA|AI-assisted security monitoring"]],
  ["branch", "Génie logiciel et DevOps", "Software engineering and DevOps",
    ["Git", "GitHub", "Docker", "Architecture logicielle|Software architecture", "Clean Architecture", "Java", "Méthodes agiles|Agile methodologies", "Gestion de projet agile|Agile project management", "Kanban"]],
  ["check", "Tests et qualité", "Testing and quality",
    ["Assurance qualité (QA)|Software quality assurance (QA)", "Tests logiciels|Software testing", "Tests d'API|API testing", "Tests d'intégration|Integration testing", "Tests fonctionnels|Functional testing", "Débogage et analyse des erreurs|Debugging and error analysis", "Validation logicielle|Software validation", "Documentation de test|Test documentation"]],
  ["chart", "Analyse de données et BI", "Data analysis and BI",
    ["Microsoft Power BI", "Analyse et visualisation|Data analysis and visualisation", "Business Intelligence", "Traitement des données|Data processing", "Requêtes SQL et gestion de bases|SQL queries and database management", "Rapports de données|Data reporting", "Création de tableaux de bord|Dashboard development", "Excel avancé|Advanced Excel functions"]],
  ["tool", "Maintenance et support", "Maintenance and IT support",
    ["Maintenance applicative|Application maintenance", "Maintenance corrective et évolutive|Corrective and evolutionary maintenance", "Dépannage logiciel|Software troubleshooting", "Support technique|Technical support", "Gestion des incidents|IT incident management", "Suivi des performances|Application performance monitoring", "Débogage|Software debugging", "Analyse des causes racines|Root cause analysis", "Assistance aux utilisateurs|User assistance", "Documentation technique|Technical documentation", "Gestion des services IT (ITSM)|IT service management (ITSM)"]],
  ["users", "UX et gestion de projets", "UX and project management",
    ["Recherche utilisateur (UX)|UX research", "Conception UX agile|Agile user experience design", "Conception centrée utilisateur|User-centred design", "Gestion de projets et programmes IT|IT project and program management", "Architecture IT|IT architecture", "Planification stratégique IT|IT strategic planning"]],
  ["pen", "Conception et graphisme", "Design and engineering tools",
    ["AutoCAD", "Autodesk 3ds Max", "SketchUp", "Lumion", "V-Ray", "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Microsoft Excel", "Microsoft Word"]],
];

const SERVICES = [
  ['chip', ['Objets connectés', 'Connected devices'], ["Firmware en C++ sur ESP32, capteurs, MQTT et WebSocket, de la mesure jusqu'au serveur.", 'C++ firmware on ESP32, sensors, MQTT and WebSocket, from the measurement to the server.']],
  ['screen', ['Applications web et mobiles', 'Web and mobile apps'], ['Serveurs Node.js, interfaces React, applications Flutter et tableaux de bord en temps réel.', 'Node.js servers, React interfaces, Flutter apps and real-time dashboards.']],
  ['brain', ['Intelligence artificielle', 'Artificial intelligence'], ["Vision par ordinateur, détection d'anomalies et modèles qui tournent directement sur l'appareil.", 'Computer vision, anomaly detection and models that run directly on the device.']],
  ['tool', ['Tests, maintenance et support', 'Testing, maintenance and support'], ['Tests fonctionnels et d\'intégration, dépannage, documentation et assistance aux utilisateurs.', 'Functional and integration testing, troubleshooting, documentation and user support.']],
];

const EXPERIENCE = [
  { now: true, title: ['Développeur IoT et Full Stack', 'IoT and Full Stack Developer'], meta: ["Inovaria Tech, Sousse, depuis septembre 2026", 'Inovaria Tech, Sousse, since September 2026'],
    text: ["Boîtier ESP32, serveur et application web d'Inovaria OBD II, le diagnostic automobile pour les ateliers.", 'ESP32 device, server and web application for Inovaria OBD II, vehicle diagnostics for garages.'] },
  { title: ['Stage de mastère, télémétrie de chariots élévateurs', "Master's internship, forklift telemetry"], meta: ['Inovaria Tech, Sousse, novembre 2025 à juillet 2026', 'Inovaria Tech, Sousse, November 2025 to July 2026'],
    text: ['Logiciel embarqué en C/C++, services Node.js, MQTT et tableaux de bord en temps réel.', 'Embedded software in C/C++, Node.js services, MQTT and real-time dashboards.'] },
  { title: ['Conducteur de bus', 'Bus driver'], meta: ['Transport public de voyageurs, Mahdia, septembre à novembre 2025', 'Public passenger transport, Mahdia, September to November 2025'],
    text: ['Lignes régulières, sécurité des passagers et contrôle quotidien du véhicule. Permis B, BE, C, CE, D et DE.', 'Scheduled routes, passenger safety and daily vehicle checks. Licences B, BE, C, CE, D and DE.'] },
  { title: ['Stagiaire en accompagnement entrepreneurial', 'Business support intern'], meta: ["Pépinière d'entreprises de l'APII, Mahdia, janvier à février 2025", 'APII business incubator, Mahdia, January to February 2025'],
    text: ["Aide aux entrepreneurs et organisation d'ateliers sur la création de startup.", 'Support for entrepreneurs and workshops on starting a company.'] },
];

const EDUCATION = [
  { title: ['Mastère professionnel en développement des services IoT', "Professional Master's degree in IoT services development"], meta: ['ISET Mahdia, 2024 à 2026', 'ISET Mahdia, 2024 to 2026'] },
  { title: ['Licence en ingénierie des systèmes informatiques et Internet des objets', "Bachelor's degree in computer systems engineering and Internet of Things"], meta: ['ISIMA, Mahdia, 2021 à 2024', 'ISIMA, Mahdia, 2021 to 2024'] },
];

const CERTS = [
  [['Anglais C1 Advanced (67/100)', 'English C1 Advanced (67/100)'], 'EF SET, 2025', 'https://cert.efset.org/fr/Bj6QYK'],
  [['Ethical Hacker', 'Ethical Hacker'], 'Cisco, 2025', 'https://www.credly.com/badges/0dc437fe-317e-4e67-b08d-57cf4aabbce9'],
  [['Introduction à la cybersécurité', 'Introduction to Cybersecurity'], 'Cisco, 2025', 'https://www.credly.com/badges/bc6af51a-68d4-4261-a337-adf4aec5724e'],
  [['GitHub Career Essentials', 'GitHub Career Essentials'], 'GitHub, 2025', 'https://www.linkedin.com/learning/certificates/8b3ae5799e4c29fbc8cb568490fb5228fb815fcb99b2d6315da4422f7decef2f'],
  [['Leadership informatique', 'IT leadership'], 'ServiceNow, 2025', 'https://www.linkedin.com/learning/certificates/48d0a24e6caf22d7db67c93cf6952c5203e8d1974483483b30d07120815a88af'],
  [['Conception et recherche UX agile', 'Agile UX design and research'], 'LinkedIn Learning, 2025', 'https://lnkd.in/dZqMUSkF'],
  [['Fondamentaux du marketing numérique', 'Fundamentals of digital marketing'], 'Google, 2023', 'https://skillshop.exceedlms.com/student/award/esdW1h3YKmcaDKfp4gQU4Atb'],
];

/* =====================================================================
   FONCTIONNEMENT
   ===================================================================== */
const $ = id => document.getElementById(id);
const root = document.documentElement;
const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const load = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const ext = 'target="_blank" rel="noopener"';

const asked = new URLSearchParams(location.search).get('lang');
let en = (asked || load('lang') || (/^fr/i.test(navigator.language) ? 'fr' : 'en')) === 'en';
let filter = '';
const t = pair => pair[en ? 1 : 0];

const tags = list => `<ul class="tags">${list.map(x => `<li>${x === 'IA' && en ? 'AI' : x}</li>`).join('')}</ul>`;

function drawProjects() {
  $('filters').innerHTML = FILTERS.map(([k, n]) => `<button type="button" data-f="${k}" aria-pressed="${k === filter}">${t(n)}</button>`).join('');
  $('grid').innerHTML = PROJECTS.filter(p => !filter || p.type.split(' ').includes(filter)).map(p => `
    <article class="p glow rv${p.img ? ' big' : ''}">
      ${p.img ? `<img src="assets/img/${p.img}.webp" alt="" width="1100" height="640" loading="lazy">` : `<div class="pic"><svg viewBox="0 0 24 24"><use href="#i-${p.icon}"/></svg></div>`}
      <div class="p-body"><span class="meta">${t(p.meta)}</span><h3>${t(p.name)}</h3><p>${t(p.text)}</p>
      ${p.key ? `<p class="key">${t(p.key)}</p>` : ''}${tags(p.tags)}
      <p class="links"><button type="button" data-p="${PROJECTS.indexOf(p)}" aria-label="${en ? 'Details' : 'Détails'}, ${t(p.name)}">${en ? 'Details' : 'Détails'}</button>${p.links.map(([n, u]) => `<a href="${u}" ${ext} aria-label="${t(n)}, ${t(p.name)}">${t(n)}</a>`).join('')}</p></div>
    </article>`).join('');
  reveal();
}

const timeline = list => list.map(e => `<li class="rv${e.now ? ' now' : ''}"><strong>${t(e.title)}</strong><p class="meta">${t(e.meta)}</p>${e.text ? `<p>${t(e.text)}</p>` : ''}</li>`).join('');

function drawAll() {
  root.lang = en ? 'en' : 'fr';
  document.title = en ? 'Belgacem Dawser, IoT and Full Stack Developer' : 'Belgacem Dawser, développeur IoT et Full Stack';
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.fr === undefined) el.dataset.fr = el.innerHTML;
    el.innerHTML = en ? el.dataset.en : el.dataset.fr;
  });
  document.querySelectorAll('[data-cv]').forEach(a => { a.href = `assets/cv/CV_Belgacem_Dawser${en ? '_EN' : ''}.pdf`; });
  $('lang').textContent = en ? 'FR' : 'EN';
  $('lang').setAttribute('aria-label', en ? 'Passer en français' : 'Switch to English');
  $('theme').setAttribute('aria-label', en ? 'Change theme' : 'Changer de thème');
  $('turn').setAttribute('aria-label', en ? 'Turn the car' : 'Tourner la voiture');
  $('car').alt = en ? '3D car in X-ray view, with its engine and wiring visible' : 'Voiture en 3D vue aux rayons X, avec son moteur et son câblage visibles';
  drawProjects();
  $('services').innerHTML = SERVICES.map(([i, n, d]) => `<div class="svc glow rv"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${i}"/></svg><h3>${t(n)}</h3><p>${t(d)}</p></div>`).join('');
  $('belt').innerHTML = `<ul>${[0, 1].map(k => LOGOS.map(([i, n]) => `<li${k ? ' class="dup"' : ''}><svg viewBox="0 0 24 24"><use href="#s-${i}"/></svg>${n}</li>`).join('')).join('')}</ul>`;
  drawSkills();
  $('exp').innerHTML = timeline(EXPERIENCE);
  $('edu').innerHTML = timeline(EDUCATION);
  $('certs').innerHTML = CERTS.map(([n, o, u]) => `<li class="rv"><a href="${u}" ${ext}><b>${t(n)}</b><span>${o}</span></a></li>`).join('');
  drawFigures(1);
  splitTitle();
  drawRpm();
  reveal();
  onScroll();
}

/* Compétences et recherche */
const wide = matchMedia('(min-width:561px)');
function drawSkills() {
  $('skills').innerHTML = SKILLS.map(([icon, fr, eng, list], i) => `<details class="rv"${wide.matches || i < 2 ? ' open' : ''}><summary><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${icon}"/></svg>${en ? eng : fr}<span>${list.length}</span></summary><ul class="tags">${list.map(x => { const a = x.split('|'); return `<li>${en ? a[1] || a[0] : a[0]}</li>`; }).join('')}</ul></details>`).join('');
  search();
}
const plain = x => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function search() {
  const q = plain($('q').value.trim());
  let n = 0;
  $('skills').classList.toggle('search', !!q);
  for (const d of $('skills').children) {
    const group = q && plain(d.querySelector('summary').textContent).includes(q);
    let any = false;
    for (const li of d.querySelectorAll('li')) { const hit = !!q && (group || plain(li.textContent).includes(q)); li.classList.toggle('hit', hit); if (hit) { any = true; n++; } }
    d.classList.toggle('none', !!q && !any);
    if (q) { d.classList.add('in'); d.open = any; }
  }
  $('found').textContent = !q ? '' : en ? `${n} found` : `${n} trouvée${n > 1 ? 's' : ''}`;
}
$('q').addEventListener('input', () => { search(); if (!$('q').value && !wide.matches) drawAll(); });

/* Chiffres qui montent, titre qui apparaît mot par mot */
const calm = matchMedia('(prefers-reduced-motion:reduce)');
function drawFigures(k) {
  document.querySelectorAll('[data-count]').forEach(d => {
    const v = +d.dataset.count, dec = v % 1 ? 1 : 0, u = d.dataset.unit;
    d.textContent = (v * k).toLocaleString(en ? 'en-GB' : 'fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (u ? (u === '%' && en ? '' : '\u00a0') + u : '');
  });
}
const tween = (ms, step) => { if (calm.matches) return step(1); const t0 = performance.now(); const f = now => { const x = Math.min(1, (now - t0) / ms); step(1 - (1 - x) ** 3); if (x < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
function splitTitle() {
  const h = document.querySelector('.split');
  h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="word"><span style="--i:${i}">${w}</span></span>`).join(' ');
}

/* Apparition au défilement, avec un léger décalage entre voisins */
const seen = new IntersectionObserver(list => {
  let i = 0;
  for (const x of list) if (x.isIntersecting) { x.target.style.setProperty('--d', `${Math.min(i++, 5) * 70}ms`); x.target.classList.add('in'); seen.unobserve(x.target); }
}, { rootMargin: '0px 0px -8% 0px' });
const reveal = () => document.querySelectorAll('.rv:not(.in)').forEach(e => seen.observe(e));

const once = (el, fn) => { const o = new IntersectionObserver(l => { if (l[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: .5 }); o.observe(el); };
once(document.querySelector('.figures dl'), () => tween(1400, drawFigures));

/* Fiche projet */
let current = 0;
function openSheet(i) {
  current = (i + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[current];
  $('sheetBody').innerHTML = `
    <div class="sheet-top"><span>${current + 1} / ${PROJECTS.length}</span>
      <button type="button" data-go="-1">${en ? 'Previous' : 'Précédent'}</button><button type="button" data-go="1">${en ? 'Next' : 'Suivant'}</button>
      <button type="button" data-go="0">${en ? 'Close' : 'Fermer'}</button></div>
    ${p.img ? `<img class="sheet-img" src="assets/img/${p.img}.webp" alt="">` : ''}
    <div class="sheet-body"><p class="meta">${t(p.meta)}</p><h2 id="sheetTitle">${t(p.name)}</h2><p>${t(p.text)}</p>
      <ol>${t(p.pts).map(x => `<li>${x}</li>`).join('')}</ol>
      ${p.key ? `<p class="key">${t(p.key)}</p>` : ''}${tags(p.tags)}
      <p class="links">${p.links.map(([n, u]) => `<a href="${u}" ${ext}>${t(n)}</a>`).join('')}</p></div>`;
  if (!$('sheet').open) $('sheet').showModal();
  $('sheet').scrollTop = 0;
}
$('grid').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) openSheet(+b.dataset.p); });
$('sheet').addEventListener('click', e => {
  if (e.target === $('sheet')) return $('sheet').close();
  const b = e.target.closest('[data-go]'); if (!b) return;
  const go = +b.dataset.go; if (!go) return $('sheet').close();
  openSheet(current + go); $('sheet').querySelector(`[data-go="${go}"]`).focus();
});

/* Halo qui suit la souris sur les cartes */
addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.glow'); if (!c) return;
  const r = c.getBoundingClientRect(); c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
}, { passive: true });

/* Barre de lecture et frise du parcours */
let queued = false;
function onScroll() {
  queued = false;
  /* Un défilement très rapide peut sauter des blocs : on les montre quand même */
  document.querySelectorAll('.rv:not(.in)').forEach(e => { if (e.getBoundingClientRect().bottom < 0) e.classList.add('in'); });
  const max = root.scrollHeight - innerHeight;
  $('progress').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  for (const id of ['exp', 'edu']) { const r = $(id).getBoundingClientRect(); $(id).style.setProperty('--p', calm.matches ? 1 : Math.max(0, Math.min(1, (innerHeight * .72 - r.top) / r.height))); }
  if (scrollY < innerHeight && !drag && ready && !calm.matches) show(base + scrollY / 45);
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });

/* Démonstration : trame OBD-II, PID 0x0C, régime = (A × 256 + B) / 4 */
function drawRpm() {
  const raw = $('rpm').value * 4, a = raw >> 8, b = raw & 255, rpm = raw / 4;
  const hex = n => n.toString(16).toUpperCase().padStart(2, '0');
  $('frame').innerHTML = ['7E8', '04', '41', '0C'].map(x => `<span>${x}</span>`).join('') + `<span class="hot">${hex(a)}</span><span class="hot">${hex(b)}</span>`;
  $('cA').textContent = a; $('cB').textContent = b; $('cR').textContent = rpm;
  $('gt').textContent = rpm.toLocaleString(en ? 'en-GB' : 'fr-FR');
  $('gv').style.strokeDasharray = `${rpm / 80} 200`;
}
$('rpm').addEventListener('input', drawRpm);

/* Voiture à 360° : 24 vues, un demi-tour à l'arrivée, puis rotation au défilement ou à la main */
const FRAMES = 24, frames = [];
let drag = null, base = 0, ready = false;
/* Grand écran ou écran très dense : images de 2000 px, sinon 1100 px */
const dir = $('carView').clientWidth * devicePixelRatio > 1150 ? 'voiture/hd/' : 'voiture/';
$('car').src = `assets/img/${dir}00.webp`;
const loaded = i => { const f = frames[(i + FRAMES) % FRAMES]; return f && f.complete && f.naturalWidth ? f : null; };
/* Affiche la vue demandée ou, si elle n'est pas encore chargée, la plus proche */
function show(i) {
  const n = ((Math.round(i) % FRAMES) + FRAMES) % FRAMES;
  $('turn').value = n;
  for (let d = 0; d <= FRAMES / 2; d++) {
    const f = loaded(n + d) || loaded(n - d);
    if (f) { if (!$('car').src.endsWith(f.name)) $('car').src = f.src; return; }
  }
}
/* Chargement du plus grossier au plus fin : un quart de tour, puis un huitième, puis tout */
(() => {
  const rank = i => (i % 6 === 0 ? 0 : i % 3 === 0 ? 1 : 2);
  const order = [...Array(FRAMES).keys()].sort((a, b) => rank(a) - rank(b) || a - b);
  let done = 0, next = 0;
  const intro = () => { if (scrollY < 40 && !drag && !calm.matches && !base) tween(1900, x => { if (!drag && !base && scrollY < 40) show(12 + 12 * x); }); };
  const load = () => {
    if (next >= FRAMES) return;
    const i = order[next++], f = frames[i] = new Image();
    f.name = `${dir}${String(i).padStart(2, '0')}.webp`;
    f.onload = f.onerror = () => { done++; if (done === 4) ready = true; if (done === FRAMES) intro(); load(); };
    f.src = 'assets/img/' + f.name;
  };
  for (let k = 0; k < 6; k++) load();
})();
$('turn').addEventListener('input', e => { base = +e.target.value - scrollY / 45; show(+e.target.value); });
$('carView').addEventListener('pointerdown', e => { drag = { x: e.clientX, i: +$('turn').value }; $('carView').setPointerCapture(e.pointerId); });
$('carView').addEventListener('pointermove', e => { if (drag) show(drag.i + (e.clientX - drag.x) / 26); });
for (const ev of ['pointerup', 'pointercancel']) $('carView').addEventListener(ev, () => { if (drag) base = +$('turn').value - scrollY / 45; drag = null; });

/* Le compteur monte tout seul la première fois qu'on le voit */
once($('gauge'), () => { const v = +$('rpm').value; let own = false; $('rpm').addEventListener('pointerdown', () => { own = true; }, { once: true }); tween(1500, x => { if (own) return; $('rpm').value = Math.round(800 + (v - 800) * x + Math.sin(x * Math.PI) * 2600); drawRpm(); }); });

/* Langue, thème, menu, filtres, copie */
$('lang').addEventListener('click', () => { en = !en; save('lang', en ? 'en' : 'fr'); drawAll(); });
$('theme').addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'; save('theme', root.dataset.theme); });
const menu = open => { $('menu').classList.toggle('open', open); $('burger').setAttribute('aria-expanded', open); };
$('burger').addEventListener('click', () => menu(!$('menu').classList.contains('open')));
$('menu').addEventListener('click', () => menu(false));
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
$('filters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; filter = b.dataset.f; drawProjects(); $('filters').querySelector(`[data-f="${filter}"]`).focus({ preventScroll: true }); });
$('copy').addEventListener('click', async () => {
  const say = m => { $('copy').textContent = m; setTimeout(() => { $('copy').textContent = en ? 'Copy' : 'Copier'; }, 1800); };
  try { await navigator.clipboard.writeText('dawserbelgacem122@gmail.com'); say(en ? 'Copied' : 'Copié'); }
  catch (e) { say(en ? 'Select the address' : "Sélectionnez l'adresse"); }
});

/* Lien actif dans le menu */
const spy = new IntersectionObserver(list => list.forEach(x => {
  const a = document.querySelector(`#menu a[href="#${x.target.id}"]`);
  if (a) a.classList.toggle('on', x.isIntersecting);
}), { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('main section').forEach(s => spy.observe(s));

drawAll();
}
