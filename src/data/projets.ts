import type { Projet } from './types';

// Textes rédigés à partir des README et des package.json des dépôts : aucun fait ajouté.
// Ordre d'affichage de la spec §5.2. `stack` vient des dépendances réelles de chaque dépôt.
// Pas de `liens.demo` pour cafet-miage (§5.4, données personnelles possibles).
// Les jeux « club » ne sont plus listés un par un : Club Hub les réunit.
export const projets: Projet[] = [
  {
    id: 'cafet-miage',
    titre: "Cafet'MIAGE",
    categorie: 'asso',
    depot: 'cafeteria-manager',
    vedette: true,
    badge: {
      fr: 'Projet réel · BDE MIAGE Nice',
      en: 'Real project · BDE MIAGE Nice',
    },
    resume: {
      fr: "Planning du staff, gestion du stock et administration de la cafétéria du BDE MIAGE Nice. Déploiement automatique à chaque push.",
      en: "Staff scheduling, stock management and administration for the BDE MIAGE Nice cafeteria. Automatic deployment on every push.",
    },
    description: {
      fr: [
        "Cafet'MIAGE est l'application de gestion de la cafétéria du BDE MIAGE Nice, l'association des étudiants de la MIAGE. Elle réunit au même endroit le planning du staff, la gestion du stock et l'administration de la cafétéria. Matis en est l'auteur.",
        "Le front est écrit avec React et Vite, et les données sont stockées dans une base Supabase. Le schéma et les données de départ sont versionnés dans le dépôt sous forme de migrations SQL.",
        "Chaque push sur la branche principale déclenche un workflow GitHub Actions qui construit l'application et la publie sur GitHub Pages. La logique de synchronisation de calendrier (fonction Supabase calendar-sync) est couverte par un test automatisé.",
      ],
      en: [
        "Cafet'MIAGE is the management app for the BDE MIAGE Nice cafeteria, run by the MIAGE student association. It brings the staff schedule, stock management and cafeteria administration together in one place. Matis is its author.",
        "The front end is built with React and Vite, and the data lives in a Supabase database. The schema and the starting data are versioned in the repository as SQL migrations.",
        "Every push to the main branch triggers a GitHub Actions workflow that builds the app and publishes it to GitHub Pages. The calendar synchronisation logic (the calendar-sync Supabase function) is covered by an automated test.",
      ],
    },
    points: {
      fr: [
        "Planning du staff, stock et administration dans une seule application",
        "Front React et Vite, base de données Supabase",
        "Schéma et données de départ versionnés en migrations SQL",
        "Déploiement automatique à chaque push (GitHub Actions vers GitHub Pages)",
        "Logique de synchronisation de calendrier couverte par un test node --test",
      ],
      en: [
        "Staff schedule, stock and administration in a single app",
        "React and Vite front end, Supabase database",
        "Schema and starting data versioned as SQL migrations",
        "Automatic deployment on every push (GitHub Actions to GitHub Pages)",
        "Calendar synchronisation logic covered by a node --test test",
      ],
    },
    stack: ['React', 'Vite', 'Supabase', 'JavaScript', 'SQL'],
    liens: { code: 'https://github.com/Tonoplas909/cafeteria-manager' },
  },
  {
    id: 'club-hub',
    titre: 'Club Hub',
    categorie: 'jeu',
    depot: 'club-club',
    vedette: true,
    resume: {
      fr: "La vitrine et le launcher de mes jeux « club » : huit petits jeux jouables dans le navigateur, présentés en 3D.",
      en: "The showcase and launcher for my “club” games: eight small browser games, presented in 3D.",
    },
    description: {
      fr: [
        "Club Hub rassemble les jeux « club », de petits jeux gratuits au code public, faits pour tester des idées. On y trouve huit jeux, de la conduite au volley en passant par la construction d'usine, avec pour chacun un lien pour jouer et un lien vers le code.",
        "La page enchaîne un manège 3D où tournent les jeux, un chapitre par jeu où le défilement fait tourner et agir son objet, les façons de se mesurer entre amis, puis un launcher façon console : le jeu choisi occupe tout l'écran, et son véhicule finit par sortir de l'image en 3D. Il se parcourt à la souris, aux flèches du clavier ou au toucher.",
        "Le site est statique, en HTML, CSS et JavaScript avec Three.js. Les modèles 3D sont générés à partir du code des jeux. Sans script ou sans WebGL, les textes, les captures et les liens restent en place.",
      ],
      en: [
        "Club Hub brings together the “club” games: small, free games with public code, built to try out ideas. It holds eight games, from driving to volleyball to factory building, each with a link to play and a link to the code.",
        "The page runs through a 3D carousel of the games, one chapter per game where scrolling turns and animates its object, the ways to compete with friends, then a console-style launcher: the chosen game fills the screen, and its vehicle ends up breaking out of the picture in 3D. It works with the mouse, the arrow keys or touch.",
        "The site is static, written in HTML, CSS and JavaScript with Three.js. The 3D models are generated from the games' own code. Without scripts or WebGL, the text, screenshots and links are still there.",
      ],
    },
    points: {
      fr: [
        "Manège 3D, chapitres animés au défilement et launcher façon console",
        "Huit jeux réunis, chacun avec son lien pour jouer et son code",
        "Modèles 3D générés à partir du code des jeux",
        "Navigation à la souris, au clavier et au toucher",
        "Contenu lisible sans JavaScript ni WebGL, et animations réduites respectées",
      ],
      en: [
        "3D carousel, scroll-driven chapters and a console-style launcher",
        "Eight games in one place, each with a play link and its code",
        "3D models generated from the games' own code",
        "Mouse, keyboard and touch navigation",
        "Readable without JavaScript or WebGL, and respects reduced motion",
      ],
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
    liens: {
      demo: 'https://tonoplas909.github.io/club-club/',
      code: 'https://github.com/Tonoplas909/club-club',
    },
    legendes: {
      '01.png': {
        fr: 'Accueil : le manège 3D où tournent les jeux',
        en: 'Home: the 3D carousel of the games',
      },
      '02.png': {
        fr: 'Le launcher façon console, sur Drift Club',
        en: 'The console-style launcher, on Drift Club',
      },
      '03.png': {
        fr: 'Le chapitre de Rallye Club, avec sa voiture en 3D',
        en: 'The Rallye Club chapter, with its car in 3D',
      },
    },
  },
  {
    id: 'tanks',
    titre: 'Tanks!',
    categorie: 'jeu',
    depot: 'tanks',
    resume: {
      fr: "Recréation du mini-jeu de Wii Play : 20 missions solo, coopération et versus en ligne jusqu'à 4 joueurs, en WebRTC.",
      en: "A recreation of the Wii Play mini-game: 20 solo missions, plus online co-op and versus for up to 4 players over WebRTC.",
    },
    description: {
      fr: [
        "Tanks! est une recréation, sous forme de projet de fan non officiel, du mini-jeu Tanks! de Wii Play. Il se joue dans le navigateur, en solo avec les 20 missions de la campagne contre les chars de l'ordinateur, ou en ligne jusqu'à 4 joueurs. Neuf types de chars ennemis aux comportements différents se succèdent : immobiles, à roquettes (dont certaines à double rebond), à mines, à rafales, invisibles ou très rapides.",
        "En ligne, deux modes sont proposés : la coopération (la campagne à plusieurs, avec des vies partagées) et le versus (chacun pour soi, premier à 5 manches gagnées). Un joueur crée une partie et donne un code de 5 lettres aux autres. La connexion se fait directement entre navigateurs en WebRTC, avec PeerJS, sans serveur de jeu.",
        "Le jeu occupe toute la fenêtre : l'arène s'élargit ou s'allonge selon la forme de l'écran, chaque mission restant centrée. En ligne, c'est la fenêtre de l'hôte qui fixe la taille de l'arène. Tout le jeu tient dans une seule page HTML statique.",
      ],
      en: [
        "Tanks! is an unofficial fan recreation of the Tanks! mini-game from Wii Play. It plays in the browser, solo through the 20 missions of the campaign against computer-controlled tanks, or online with up to 4 players. Nine kinds of enemy tanks with different behaviours appear in turn: stationary, rocket-firing (some with a double bounce), mine-laying, burst-firing, invisible or very fast.",
        "Online there are two modes: co-op (the campaign played together, with shared lives) and versus (every player for themselves, first to win 5 rounds). One player creates a game and gives a 5-letter code to the others. The connection goes directly between browsers over WebRTC, using PeerJS, with no game server.",
        "The game fills the whole window: the arena widens or lengthens to match the shape of the screen, with each mission staying centred. Online, the host's window sets the size of the arena. The whole game fits in a single static HTML page.",
      ],
    },
    points: {
      fr: [
        "20 missions solo contre 9 types de chars ennemis aux comportements différents",
        "Coopération en ligne (vies partagées) et versus (premier à 5 manches), jusqu'à 4 joueurs",
        "Multijoueur de navigateur à navigateur en WebRTC avec PeerJS, sans serveur de jeu",
        "Partie rejointe avec un simple code de 5 lettres",
        "Arène qui s'adapte à la forme de l'écran, avec plein écran",
      ],
      en: [
        "20 solo missions against 9 kinds of enemy tanks with different behaviours",
        "Online co-op (shared lives) and versus (first to 5 rounds), up to 4 players",
        "Browser-to-browser multiplayer over WebRTC with PeerJS, no game server",
        "Join a game with a simple 5-letter code",
        "Arena that adapts to the shape of the screen, with full-screen mode",
      ],
    },
    stack: ['HTML', 'JavaScript', 'PeerJS', 'WebRTC'],
    liens: {
      demo: 'https://tonoplas909.github.io/tanks/',
      code: 'https://github.com/Tonoplas909/tanks',
    },
    legendes: {
      '01.png': {
        fr: 'Mission 1 de la campagne : le char bleu tire sur le char ennemi',
        en: 'Campaign mission 1: the blue tank fires at the enemy tank',
      },
      '02.png': {
        fr: 'Menu : campagne solo, partie en ligne à créer ou à rejoindre',
        en: 'Menu: solo campaign, online game to create or join',
      },
    },
  },
  {
    id: 'pit-wall',
    titre: 'Pit Wall',
    categorie: 'jeu',
    depot: 'racing-incremental',
    resume: {
      fr: "Jeu incrémental de course en vue de dessus : tes voitures roulent seules et tu investis tes gains pour améliorer l'écurie.",
      en: "A top-down incremental racing game: your cars race on their own and you invest your winnings to improve the team.",
    },
    description: {
      fr: [
        "Pit Wall est un jeu incrémental de course en vue de dessus, dans le navigateur. On dirige une écurie : les voitures roulent seules contre cinq écuries rivales, et l'argent gagné sert à devenir plus rapide, à agrandir l'écurie (jusqu'à 4 voitures) et à débloquer de nouveaux circuits.",
        "Les courses s'enchaînent automatiquement : départ au feu, 3 tours, puis nouvelle course. L'argent vient de chaque tour, de chaque dépassement et de la place à l'arrivée, et un clic sur une voiture déclenche le nitro. Les améliorations portent sur le moteur, les pneus, les freins et le nitro, et les bonnes places rapportent de la réputation, qui débloque 5 circuits de plus en plus lucratifs.",
        "Le jeu n'a aucune dépendance et aucune étape de build : JavaScript vanilla (modules ES) et Canvas 2D. La progression est sauvegardée dans le navigateur (localStorage), sans serveur. Le code est découpé en modules (voiture, course, économie, sauvegarde) couverts par des tests Node.",
      ],
      en: [
        "Pit Wall is a top-down incremental racing game in the browser. You run a racing team: your cars race on their own against five rival teams, and the money you earn is spent on getting faster, growing the team (up to 4 cars) and unlocking new circuits.",
        "Races run back to back automatically: lights-out start, 3 laps, then a new race. Money comes from every lap, every overtake and your finishing position, and clicking a car triggers its nitro. Upgrades cover the engine, tyres, brakes and nitro, and good finishes earn reputation, which unlocks 5 increasingly lucrative circuits.",
        "The game has no dependencies and no build step: vanilla JavaScript (ES modules) and Canvas 2D. Progress is saved in the browser (localStorage), with no server. The code is split into modules (car, race, economy, saving) covered by Node tests.",
      ],
    },
    points: {
      fr: [
        "Courses automatiques de 3 tours contre 5 écuries rivales, nitro déclenché d'un clic",
        "Économie d'incrémental : améliorations du moteur, des pneus, des freins et du nitro, écurie jusqu'à 4 voitures",
        "5 circuits débloqués par la réputation",
        "Progression sauvegardée dans le navigateur (localStorage), sans serveur",
        "JavaScript vanilla et Canvas 2D, sans dépendance ni build, avec des tests Node",
      ],
      en: [
        "Automatic 3-lap races against 5 rival teams, nitro triggered with a click",
        "Incremental economy: engine, tyre, brake and nitro upgrades, a team of up to 4 cars",
        "5 circuits unlocked through reputation",
        "Progress saved in the browser (localStorage), no server",
        "Vanilla JavaScript and Canvas 2D, no dependencies or build, with Node tests",
      ],
    },
    stack: ['JavaScript', 'Canvas 2D', 'localStorage'],
    liens: {
      demo: 'https://tonoplas909.github.io/racing-incremental/',
      code: 'https://github.com/Tonoplas909/racing-incremental',
    },
    legendes: {
      '01.png': {
        fr: 'Départ au feu sur l’Anneau de Vallon, avec le classement et les améliorations',
        en: 'Lights-out start on Anneau de Vallon, with the standings and the upgrades',
      },
      '02.png': {
        fr: 'Course en cours : un dépassement rapporte 3 $, l’écurie est quatrième',
        en: 'Race in progress: an overtake earns $3, the team is fourth',
      },
    },
  },
  {
    id: 'marque',
    titre: 'MARQUE',
    categorie: 'jeu',
    depot: 'car-collection',
    resume: {
      fr: "Jeu de collection de voitures réelles : packs, courses et marché. Application React et TypeScript adossée à Supabase.",
      en: "A real-car collection game: packs, races and a market. A React and TypeScript app backed by Supabase.",
    },
    description: {
      fr: [
        "MARQUE est un projet de jeu web de collection autour de voitures réelles, destiné aux passionnés d'automobile. La boucle de jeu visée par le cahier des charges : ouvrir des packs, courir de courtes courses en temps réel, acheter, vendre et échanger sur un marché, puis améliorer et exposer son garage. « MARQUE » est un nom provisoire.",
        "Le dépôt part d'un dossier de design détaillé : maquettes HTML haute fidélité de chaque écran (dossier design/) et un design system « Modernist » (police Archivo, aucun arrondi, traits épais). L'application, en React 19, TypeScript, Vite et React Router, contient un écran par partie du jeu : garage, packs, course, marché, classement, profil et accueil.",
        "Les règles du jeu (catalogue de voitures, ouverture de packs, course, économie) sont écrites en TypeScript dans un module testé avec Vitest, placé avec les fonctions Edge de Supabase. Le backend s'appuie sur Supabase : migrations SQL, fonctions Edge pour les packs et les courses, et tests de la base de données sur PGlite. Des scripts complètent le catalogue de voitures et génèrent les données de départ de la base.",
      ],
      en: [
        "MARQUE is a web collection game project built around real cars, aimed at car enthusiasts. The core loop set out in its specification: open packs, race short real-time races, buy, sell and swap on a market, then upgrade and show off your garage. \"MARQUE\" is a placeholder name.",
        "The repository starts from a detailed design handoff: high-fidelity HTML mock-ups of every screen (the design/ folder) and a \"Modernist\" design system (Archivo typeface, no rounded corners, thick rules). The app, built with React 19, TypeScript, Vite and React Router, contains one screen for each part of the game: garage, packs, race, market, leaderboard, profile and landing page.",
        "The game rules (car catalogue, pack opening, race, economy) are written in TypeScript in a module tested with Vitest, kept alongside the Supabase Edge Functions. The backend relies on Supabase: SQL migrations, Edge Functions for packs and races, and database tests on PGlite. Scripts extend the car catalogue and generate the database's starting data.",
      ],
    },
    points: {
      fr: [
        "Application React 19, TypeScript, Vite et React Router, avec un écran par partie du jeu",
        "Règles du jeu (catalogue, packs, course, économie) en TypeScript, testées avec Vitest",
        "Backend Supabase : migrations SQL et fonctions Edge pour les packs et les courses",
        "Tests de la base de données sur PGlite (script test:db)",
        "Maquettes HTML haute fidélité et design system « Modernist » à l'origine du projet",
      ],
      en: [
        "React 19, TypeScript, Vite and React Router app, with one screen for each part of the game",
        "Game rules (catalogue, packs, race, economy) in TypeScript, tested with Vitest",
        "Supabase backend: SQL migrations and Edge Functions for packs and races",
        "Database tested on PGlite (test:db script)",
        "High-fidelity HTML mock-ups and a \"Modernist\" design system as the project's starting point",
      ],
    },
    stack: ['React', 'TypeScript', 'Vite', 'React Router', 'Supabase'],
    liens: {
      demo: 'https://tonoplas909.github.io/car-collection/',
      code: 'https://github.com/Tonoplas909/car-collection',
    },
    legendes: {
      '01.png': {
        fr: 'Quatre voitures, une par rareté : commune, rare, épique et légendaire',
        en: 'Four cars, one per rarity tier: common, rare, epic and legendary',
      },
    },
  },
];
