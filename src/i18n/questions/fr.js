// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Qu'est-ce que Next.js ?",
    "options": [
      "Un framework React pour créer des applications web full-stack",
      "Une bibliothèque d'utilitaires CSS pour styliser les composants React",
      "Un gestionnaire de paquets pour les monorepos JavaScript",
      "Un framework de test pour les composants React"
    ],
    "correctIndex": 0,
    "explanation": "Next.js est un framework React qui fournit le routage, le rendu, la récupération de données et les outils de build pour les applications web full-stack.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Quelle commande permet de générer une nouvelle application Next.js avec les valeurs par défaut recommandées ?",
    "options": [
      "npm init react",
      "npx create-next-app@latest",
      "npx next generate",
      "yarn add next init"
    ],
    "correctIndex": 1,
    "explanation": "create-next-app configure un nouveau projet Next.js avec la configuration recommandée actuelle, y compris l'App Router par défaut.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Dans l'App Router, quel répertoire de niveau supérieur contient les fichiers de route ?",
    "options": [
      "src/pages",
      "routes",
      "app",
      "views"
    ],
    "correctIndex": 2,
    "explanation": "Le répertoire app contient les segments de route de l'App Router et leurs fichiers spéciaux tels que page.js et layout.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Quel répertoire sert les fichiers statiques tels que les images à la racine de l'URL dans un projet Next.js ?",
    "options": [
      "static",
      "assets",
      "media",
      "public"
    ],
    "correctIndex": 3,
    "explanation": "Les fichiers placés dans public sont servis à la racine du chemin d'URL, par exemple public/logo.png est accessible à l'adresse /logo.png.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Quel routeur rend les composants sous forme de React Server Components par défaut ?",
    "options": [
      "Pages Router",
      "Aucun routeur",
      "App Router",
      "Les deux routeurs à égalité"
    ],
    "correctIndex": 2,
    "explanation": "Dans l'App Router, les fichiers du répertoire app sont des Server Components par défaut, sauf si un fichier opte pour le rendu client.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "server-components"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Dans le Pages Router, quel répertoire associe directement les fichiers aux routes URL ?",
    "options": [
      "pages",
      "app",
      "src/routes",
      "static"
    ],
    "correctIndex": 0,
    "explanation": "Chaque fichier sous pages devient une route, ainsi pages/about.tsx est servi à l'adresse /about.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Quel fichier spécial du Pages Router enveloppe chaque page avec un composant partagé ?",
    "options": [
      "pages/_document.tsx",
      "pages/layout.tsx",
      "app/layout.tsx",
      "pages/_app.tsx"
    ],
    "correctIndex": 3,
    "explanation": "pages/_app.tsx définit le composant App de niveau supérieur qui persiste lors des navigations entre pages dans le Pages Router.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Où se trouve le fichier de configuration principal d'une application Next.js ?",
    "options": [
      "Dans le répertoire app",
      "À la racine du projet",
      "Dans le répertoire public",
      "Dans node_modules"
    ],
    "correctIndex": 1,
    "explanation": "Next.js lit next.config.js ou next.config.ts à la racine du projet pour personnaliser le comportement au build et à l'exécution.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Quelle option de next.config.js sert l'application sous un sous-chemin tel que /docs ?",
    "options": [
      "basePath",
      "assetPrefix",
      "rewrites",
      "distDir"
    ],
    "correctIndex": 0,
    "explanation": "basePath définit un préfixe de chemin pour toutes les routes et tous les liens Next.js, de sorte que les pages sont servies sous ce préfixe.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Quel préfixe rend une variable d'environnement disponible dans le code du navigateur sous Next.js ?",
    "options": [
      "PUBLIC_",
      "REACT_APP_",
      "NEXT_PUBLIC_",
      "VITE_"
    ],
    "correctIndex": 2,
    "explanation": "Seules les variables préfixées par NEXT_PUBLIC_ sont intégrées au bundle client lors du build.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Quel fichier est chargé pour les variables d'environnement de développement local et ne doit pas être commité ?",
    "options": [
      ".env",
      ".env.example",
      "next.config.js",
      ".env.local"
    ],
    "correctIndex": 3,
    "explanation": ".env.local est prévu pour les secrets locaux et est ignoré par le contrôle de version dans les projets créés par create-next-app.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Quel fichier active la prise en charge de TypeScript dans un projet Next.js ?",
    "options": [
      "package.json",
      "tsconfig.json",
      "next.config.js",
      ".babelrc"
    ],
    "correctIndex": 1,
    "explanation": "Next.js utilise tsconfig.json pour activer TypeScript, et il peut créer ce fichier automatiquement lorsque des fichiers TypeScript sont détectés.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Que fait Next.js lorsqu'il détecte un fichier .tsx dans un projet sans TypeScript configuré ?",
    "options": [
      "Il vous propose d'installer les dépendances TypeScript et de créer tsconfig.json",
      "Il ignore le fichier",
      "Il génère une erreur de build sans indication",
      "Il renomme le fichier en .jsx"
    ],
    "correctIndex": 0,
    "explanation": "Au premier lancement, Next.js vous guide pour ajouter les paquets TypeScript requis et un fichier tsconfig.json.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "next-intro"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Que doit contenir un dossier du répertoire app de l'App Router pour devenir une route accessible publiquement ?",
    "options": [
      "Un fichier index.js",
      "Un fichier config.json",
      "Un fichier page.js ou route.js",
      "Un fichier component.js"
    ],
    "correctIndex": 2,
    "explanation": "Les dossiers définissent des segments de route, mais seuls ceux contenant page.js pour l'interface ou route.js pour un Route Handler sont routables.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Quelle paire de fichiers spéciaux ne peut pas coexister dans le même segment de route de l'App Router ?",
    "options": [
      "layout.js et loading.js",
      "error.js et not-found.js",
      "template.js et layout.js",
      "page.js et route.js"
    ],
    "correctIndex": 3,
    "explanation": "Un segment peut contenir soit un fichier d'interface page.js, soit un handler route.js, mais pas les deux, car ils entreraient en conflit sur la même URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Quel fichier de l'App Router définit une mise en page partagée par un segment de route entier et ses enfants ?",
    "options": [
      "page.tsx",
      "layout.tsx",
      "template.tsx",
      "wrapper.tsx"
    ],
    "correctIndex": 1,
    "explanation": "layout.tsx exporte un composant qui enveloppe tous les segments imbriqués et préserve l'état lors des navigations.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Que devient une mise en page (layout) lors d'une navigation entre deux routes enfants qui la partagent ?",
    "options": [
      "Elle est démontée et remontée à chaque navigation",
      "Elle est remplacée par le composant de la page",
      "Elle reste montée et n'est pas re-rendue",
      "Elle déclenche un rechargement complet de la page"
    ],
    "correctIndex": 2,
    "explanation": "Les layouts partagés sont préservés lors de la navigation côté client, de sorte que leur état et leurs effets persistent lors des changements de route enfant.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "navigating"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Comment déclare-t-on un segment de route dynamique dans l'App Router ?",
    "options": [
      "Avec un dossier nommé [id]",
      "Avec un dossier nommé :id",
      "Avec un fichier nommé id.js",
      "Avec un dossier nommé {id}"
    ],
    "correctIndex": 0,
    "explanation": "Entourer un nom de dossier de crochets, comme [id], crée un segment dynamique qui capture une valeur de l'URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Comment les pages de l'App Router reçoivent-elles les valeurs des segments dynamiques dans les versions actuelles de Next.js ?",
    "options": [
      "Via un objet searchParams uniquement",
      "Via le window.location global",
      "Via la fonction headers()",
      "Via la prop params, qui est une Promise à await"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs des segments dynamiques sont transmises via la prop params, qui est une Promise devant être awaitée avant utilisation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Quel nom de dossier correspond à tous les segments de chemin restants après un certain point ?",
    "options": [
      "[[...slug]]",
      "[...slug]",
      "{slug}",
      "@slug"
    ],
    "correctIndex": 1,
    "explanation": "Un segment catch-all utilise trois points à l'intérieur de crochets et correspond à un ou plusieurs segments suivants.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Quelle convention permet à un segment catch-all de correspondre aussi au chemin parent sans segment supplémentaire ?",
    "options": [
      "[...slug]",
      "[slug]?",
      "[[...slug]]",
      "[...slug]?"
    ],
    "correctIndex": 2,
    "explanation": "Les doubles crochets créent un segment catch-all optionnel, de sorte que la route sans paramètres correspond aussi.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Quel est l'effet de nommer un dossier de l'App Router (marketing) ?",
    "options": [
      "Il crée un groupe de routes qui n'affecte pas le chemin de l'URL",
      "Il ajoute /marketing à chaque URL",
      "Il masque le dossier du système de fichiers",
      "Il marque le dossier comme une route réservée au client"
    ],
    "correctIndex": 0,
    "explanation": "Les parenthèses créent un groupe de routes utilisé pour l'organisation et les layouts partagés sans ajouter de segment d'URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Quel fichier place-t-on couramment dans un groupe de routes pour partager l'interface entre ses segments ?",
    "options": [
      "page.tsx",
      "middleware.ts",
      "instrumentation.ts",
      "layout.tsx"
    ],
    "correctIndex": 3,
    "explanation": "Un layout.tsx à l'intérieur d'un groupe de routes fournit un layout partagé pour tous les segments de ce groupe tout en laissant l'URL inchangée.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Comment nomme-t-on un dossier d'emplacement (slot) de route parallèle dans l'App Router ?",
    "options": [
      "Avec un tiret bas initial, comme _team",
      "Avec un arobase initial, comme @team",
      "Avec un symbole dollar initial, comme $team",
      "Avec un point d'interrogation final, comme team?"
    ],
    "correctIndex": 1,
    "explanation": "Les routes parallèles sont définies par des dossiers préfixés par @, et chaque emplacement est transmis au layout parent sous forme de prop.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Comment un layout reçoit-il le contenu des emplacements de routes parallèles ?",
    "options": [
      "Via des fournisseurs de contexte uniquement",
      "Via l'objet searchParams",
      "Via des props nommées d'après chaque dossier d'emplacement",
      "Via un magasin global"
    ],
    "correctIndex": 2,
    "explanation": "Les dossiers d'emplacements tels que @team et @analytics deviennent des props nommées team et analytics sur le composant de layout parent.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Quelle convention de route interceptée cible un segment au même niveau de routage ?",
    "options": [
      "(..)folder",
      "(...)folder",
      "[.]folder",
      "(.)folder"
    ],
    "correctIndex": 3,
    "explanation": "Le préfixe (.) intercepte un segment au même niveau, tandis que (..) et (...) ciblent des niveaux supérieurs.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Quelle expérience utilisateur typique construit-on avec les routes interceptées ?",
    "options": [
      "Une modale affichée par-dessus la page actuelle pendant que l'URL change",
      "Un rechargement complet de la page à chaque navigation",
      "Une boucle de redirection côté serveur",
      "Un export statique sans JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Les routes interceptées permettent à un lien d'afficher du contenu dans le layout actuel, comme une modale photo, tandis qu'une visite directe affiche la page complète.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Quel composant Next.js active la navigation côté client entre les routes ?",
    "options": [
      "<a href>",
      "Link de next/link",
      "Anchor de next/anchor",
      "Navigate de next/navigation"
    ],
    "correctIndex": 1,
    "explanation": "Le composant Link précharge et navigue vers les routes côté client sans rechargement complet du document.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Quelle prop de Link navigue sans ajouter une nouvelle entrée à l'historique du navigateur ?",
    "options": [
      "prefetch",
      "scroll",
      "replace",
      "legacyBehavior"
    ],
    "correctIndex": 2,
    "explanation": "Définir replace met à jour l'entrée d'historique actuelle au lieu d'en ajouter une nouvelle.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Quel hook renvoie le pathname de l'URL actuelle dans un Client Component de l'App Router ?",
    "options": [
      "useRouter de next/router",
      "useLocation de next/navigation",
      "useSearchParams de next/link",
      "usePathname de next/navigation"
    ],
    "correctIndex": 3,
    "explanation": "usePathname de next/navigation donne le pathname actuel dans l'App Router ; next/router appartient au Pages Router.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Quelle fonction démarre une navigation côté client par programmation dans un Client Component de l'App Router ?",
    "options": [
      "router.push de next/navigation",
      "router.push de next/router",
      "redirect de next/link",
      "window.location.assign"
    ],
    "correctIndex": 0,
    "explanation": "useRouter de next/navigation renvoie un routeur dont la méthode push navigue côté client dans l'App Router.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Quelle fonction effectue une redirection côté serveur depuis le code serveur de l'App Router ?",
    "options": [
      "permanentRedirect de next/config",
      "redirect de next/navigation",
      "NextResponse.rewrite de next/navigation",
      "useRouter de next/navigation"
    ],
    "correctIndex": 1,
    "explanation": "redirect de next/navigation envoie les utilisateurs vers une autre URL et peut être appelé dans les Server Components, les Server Actions et les Route Handlers.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "navigating"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Quelle est la différence clé entre une réécriture (rewrite) et une redirection dans Next.js ?",
    "options": [
      "Une réécriture change l'URL du navigateur, une redirection non",
      "Une réécriture ne fonctionne que dans les Client Components",
      "Une réécriture sert une autre route en conservant la même URL, une redirection change l'URL",
      "Une redirection ne fonctionne qu'au moment du build"
    ],
    "correctIndex": 2,
    "explanation": "Les réécritures associent un chemin entrant à une autre destination sans modifier la barre d'adresse, tandis que les redirections envoient le navigateur vers une nouvelle URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Où s'exécutent les Server Components dans l'App Router ?",
    "options": [
      "Uniquement dans le navigateur",
      "À égalité sur le serveur et dans le navigateur",
      "Dans un service worker",
      "Uniquement sur le serveur"
    ],
    "correctIndex": 3,
    "explanation": "Les Server Components sont rendus sur le serveur et leur code n'est pas inclus dans le bundle JavaScript du navigateur.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "app-router"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Quelle API est indisponible à l'intérieur d'un Server Component ?",
    "options": [
      "L'objet window du navigateur",
      "fetch avec await",
      "Les variables d'environnement sur le serveur",
      "La prop params"
    ],
    "correctIndex": 0,
    "explanation": "Les Server Components s'exécutent en dehors du navigateur, de sorte que les globales réservées au navigateur comme window ne sont pas disponibles.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Quelle directive fait passer un fichier et ses composants importés en rendu client ?",
    "options": [
      "use server",
      "use client",
      "client only",
      "use browser"
    ],
    "correctIndex": 1,
    "explanation": "La directive use client marque le module comme une frontière de Client Component dans l'App Router.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Où la directive use client doit-elle être placée dans un fichier ?",
    "options": [
      "Après tous les imports",
      "À l'intérieur de la fonction composant",
      "Tout en haut, avant tout import",
      "Dans un fichier de configuration JSON séparé"
    ],
    "correctIndex": 2,
    "explanation": "La directive doit apparaître tout en haut du module afin que Next.js traite le fichier comme une frontière client.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Dans l'App Router, quels composants peuvent récupérer des données directement sur le serveur sans couche API séparée ?",
    "options": [
      "Uniquement les Client Components",
      "Uniquement les pages du Pages Router",
      "Uniquement les scripts tiers",
      "Les Server Components"
    ],
    "correctIndex": 3,
    "explanation": "Les Server Components peuvent await des sources de données directement, et le résultat rendu est diffusé en continu (stream) vers le client.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "server-components"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Avec les Cache Components activés, quelle directive met en cache le résultat d'une fonction asynchrone dans l'App Router ?",
    "options": [
      "use cache",
      "use server",
      "use memo",
      "cache now"
    ],
    "correctIndex": 0,
    "explanation": "La directive use cache stocke la valeur de retour d'une fonction asynchrone ou d'un composant afin que les requêtes ultérieures puissent la réutiliser.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Quelle fonction invalide les données mises en cache pour un chemin d'URL précis, à la demande ?",
    "options": [
      "cacheLife",
      "revalidatePath",
      "usePathname",
      "redirect"
    ],
    "correctIndex": 1,
    "explanation": "revalidatePath purge les données mises en cache pour un chemin afin que la requête suivante renvoie un contenu frais.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Que permet la régénération statique incrémentale (ISR) à une application Next.js ?",
    "options": [
      "Désactiver tout le cache",
      "Compiler TypeScript plus vite",
      "Mettre à jour les pages générées statiquement après le build, à un intervalle choisi",
      "Servir les pages uniquement depuis le cache du navigateur"
    ],
    "correctIndex": 2,
    "explanation": "L'ISR régénère des pages statiques individuelles en arrière-plan après un intervalle de temps, combinant vitesse du statique et données fraîches.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Que produit le réglage de output à export dans next.config.js ?",
    "options": [
      "Uniquement un bundle serveur Node.js",
      "Un seul fichier JavaScript",
      "Automatiquement une image Docker",
      "Un site entièrement statique hébergeable sans serveur Node.js"
    ],
    "correctIndex": 3,
    "explanation": "L'export statique écrit le HTML et les assets dans le répertoire out afin que l'application puisse être servie depuis n'importe quel hébergeur statique.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "next-config"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Que permet React Suspense lors du streaming d'une page de l'App Router ?",
    "options": [
      "Une interface de secours pendant que le contenu le plus lent se charge encore",
      "Des migrations de base de données automatiques",
      "Un rendu uniquement côté client",
      "Des bundles JavaScript désactivés"
    ],
    "correctIndex": 0,
    "explanation": "Les frontières Suspense permettent au shell d'arriver en premier pendant que le contenu asynchrone est diffusé en continu dès qu'il est prêt.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Comment un Route Handler opte-t-il pour l'Edge Runtime ?",
    "options": [
      "En ajoutant une directive use client",
      "En exportant runtime réglé à edge",
      "En plaçant le fichier dans public",
      "En réglant basePath dans next.config.js"
    ],
    "correctIndex": 1,
    "explanation": "Exporter la constante de configuration de segment de route runtime à edge exécute le handler dans l'Edge Runtime plutôt que sous Node.js.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Quel export gère les requêtes POST dans un fichier route.ts de l'App Router ?",
    "options": [
      "export async function GET",
      "export async function handlePost",
      "export async function POST",
      "export default function POST"
    ],
    "correctIndex": 2,
    "explanation": "Les Route Handlers exportent une fonction par méthode HTTP, nommée d'après la méthode en majuscules, comme POST.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Dans le Pages Router, quel répertoire contient les fichiers de routes API ?",
    "options": [
      "app/api",
      "src/api",
      "public/api",
      "pages/api"
    ],
    "correctIndex": 3,
    "explanation": "Les fichiers sous pages/api deviennent des endpoints API et sont servis sous le préfixe d'URL /api.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Quelle directive marque une fonction ou un module comme Server Action ?",
    "options": [
      "use server",
      "use client",
      "use action",
      "use api"
    ],
    "correctIndex": 0,
    "explanation": "La directive use server marque les fonctions qui s'exécutent sur le serveur et peuvent être invoquées depuis des Client Components.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Quel est le rôle de la convention de fichier proxy.ts dans les versions actuelles de Next.js ?",
    "options": [
      "Elle définit le layout racine",
      "Elle exécute une logique côté serveur avant la fin d'une requête",
      "Elle stocke les variables d'environnement",
      "Elle génère les types TypeScript"
    ],
    "correctIndex": 1,
    "explanation": "proxy.ts a remplacé la convention obsolète middleware.ts et peut rediriger, réécrire ou modifier les requêtes avant le rendu des routes.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Quelle fonction génère des métadonnées dynamiques pour une page de l'App Router ?",
    "options": [
      "getMetadata",
      "useMetadata",
      "generateMetadata",
      "metadataHandler"
    ],
    "correctIndex": 2,
    "explanation": "generateMetadata renvoie un objet de métadonnées basé sur les données de la route, permettant de calculer dynamiquement les titres et descriptions de page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Quel fichier de l'App Router fournit une interface personnalisée pour les routes non correspondantes ?",
    "options": [
      "error.tsx",
      "loading.tsx",
      "404.tsx",
      "not-found.tsx"
    ],
    "correctIndex": 3,
    "explanation": "not-found.tsx s'affiche lorsqu'aucune route ne correspond ou lorsqu'un Server Component appelle notFound().",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "app-router"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Quelles routes ce layout enveloppe-t-il ?\napp/dashboard/layout.tsx\n\n```\nexport default function DashboardLayout({ children }) {\n  return <section><nav>Dashboard</nav>{children}</section>;\n}\n```",
    "options": [
      "Chaque route sous /dashboard, y compris les segments imbriqués",
      "Uniquement la route /dashboard elle-même",
      "Chaque route du répertoire app entier",
      "Uniquement les Client Components sous /dashboard"
    ],
    "correctIndex": 0,
    "explanation": "Un fichier layout s'applique à son segment et à tous les segments imbriqués, de sorte que la navigation apparaît pour /dashboard et ses enfants.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Que devient l'état du compteur lors d'une navigation entre /settings/profile et /settings/billing ?\napp/settings/layout.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Layout({ children }) {\n  const [count, setCount] = useState(0);\n  return <div onClick={() => setCount(count + 1)}>{children}{count}</div>;\n}\n```",
    "options": [
      "L'état se réinitialise à zéro à chaque navigation",
      "L'état est préservé car le layout partagé reste monté",
      "Le layout est retiré de l'arbre",
      "Next.js génère une erreur pour useState dans un layout"
    ],
    "correctIndex": 1,
    "explanation": "Les layouts partagés restent montés lors de la navigation côté client, de sorte que l'état du composant comme count persiste lors des changements de route enfant.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu pour l'URL /blog/hello ?\napp/blog/[slug]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```",
    "options": [
      "<h1>[slug]</h1>",
      "<h1>undefined</h1>",
      "<h1>hello</h1>",
      "Une page d'erreur 404"
    ],
    "correctIndex": 2,
    "explanation": "Le segment [slug] capture hello depuis l'URL, et attendre params donne une valeur slug de hello.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Quelles URL ce fichier de route fait-il correspondre ?\napp/shop/[[...slug]]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug ? slug.join(\"/\") : \"All\"}</p>;\n}\n```",
    "options": [
      "Uniquement /shop/a",
      "Uniquement /shop/a/b",
      "Aucune URL, car le nom du dossier est invalide",
      "À la fois /shop et /shop/a/b"
    ],
    "correctIndex": 3,
    "explanation": "Les segments catch-all optionnels correspondent au chemin de base et à n'importe quel nombre de segments suivants, de sorte que /shop et /shop/a/b s'affichent tous deux.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Quelle URL affiche la page ci-dessous ?\napp/(marketing)/about/page.tsx\n\n```\nexport default function About() {\n  return <h1>About</h1>;\n}\n```",
    "options": [
      "/(marketing)/about",
      "/about",
      "/marketing/about",
      "/about/marketing"
    ],
    "correctIndex": 1,
    "explanation": "Le groupe de routes (marketing) est omis du chemin d'URL, de sorte que la page est servie à l'adresse /about.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Comment le layout doit-il afficher l'emplacement @team ?\napp/layout.tsx\n\n```\nexport default function Layout({ children, team, analytics }) {\n  return <main>{children}{team}{analytics}</main>;\n}\nDossiers : app/@team/page.tsx, app/@analytics/page.tsx\n```",
    "options": [
      "Via la prop team transmise au layout",
      "En important @team directement comme composant",
      "En appelant useParams pour chaque emplacement",
      "En ajoutant @team au chemin de l'URL"
    ],
    "correctIndex": 0,
    "explanation": "Les dossiers de routes parallèles deviennent des props nommées d'après l'emplacement sans le @, de sorte que team et analytics peuvent être affichés dans le layout.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Que fait le préfixe (.) dans le dossier de route ci-dessous ?\napp/feed/(.)photo/[id]/page.tsx\n\n```\nexport default function PhotoModal() {\n  return <dialog open>Photo</dialog>;\n}\n```",
    "options": [
      "Il correspond à un segment un niveau au-dessus du niveau actuel",
      "Il correspond à un segment depuis la racine du répertoire app",
      "Il correspond à un segment au même niveau que le dossier",
      "Il crée une route catch-all"
    ],
    "correctIndex": 2,
    "explanation": "La convention (.) intercepte une route au même niveau, ce qui est couramment utilisé pour afficher une modale par-dessus la page actuelle.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Quel est l'effet de cette configuration ?\nnext.config.js\n\n```\nmodule.exports = {\n  basePath: \"/docs\"\n};\n```",
    "options": [
      "Tous les assets sont chargés depuis /docs sur un CDN",
      "L'application est exportée en HTML statique",
      "Les requêtes vers /docs sont redirigées vers /",
      "Toutes les pages sont servies sous /docs"
    ],
    "correctIndex": 3,
    "explanation": "basePath préfixe chaque route et chaque lien Next.js, de sorte que la page d'accueil est disponible à l'adresse /docs au lieu de /.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "configuration"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Qu'active ce réglage de next.config.js ?\nnext.config.js\n\n```\nconst nextConfig = {\n  reactStrictMode: true\n};\nexport default nextConfig;\n```",
    "options": [
      "Il désactive le rendu côté serveur",
      "Il active le Strict Mode de React pour détecter les problèmes potentiels en développement",
      "Il définit le chemin de base du déploiement",
      "Il active la vérification TypeScript"
    ],
    "correctIndex": 1,
    "explanation": "reactStrictMode active le Strict Mode en développement, ce qui met en évidence les cycles de vie dangereux et d'autres problèmes potentiels.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Quelle valeur est disponible pour le code du navigateur dans cette page ?\napp/page.tsx\n\n```\nexport default function Page() {\n  const secret = process.env.API_KEY;\n  const shown = process.env.NEXT_PUBLIC_ID;\n  return <p>{shown}</p>;\n}\n```",
    "options": [
      "API_KEY et NEXT_PUBLIC_ID à la fois",
      "Uniquement API_KEY",
      "Uniquement NEXT_PUBLIC_ID",
      "Aucune des deux valeurs"
    ],
    "correctIndex": 2,
    "explanation": "Les variables sans le préfixe NEXT_PUBLIC_ sont réservées au serveur et sont remplacées par undefined dans le bundle du navigateur.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "server-components"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Que fournit ce réglage de tsconfig.json dans un projet Next.js ?\n{\n\n```\n  \"compilerOptions\": {\n    \"baseUrl\": \".\",\n    \"paths\": { \"@/*\": [\"./*\"] }\n  }\n}\n```",
    "options": [
      "Un alias d'import plus court comme @/app/page",
      "La génération automatique de routes API",
      "Un nouveau répertoire de sortie du build",
      "Une vérification des types désactivée pendant les builds"
    ],
    "correctIndex": 0,
    "explanation": "Next.js prend en charge les alias de chemins TypeScript définis dans tsconfig.json, permettant des imports comme @/lib/utils.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ces deux fichiers existent dans le même segment ?\napp/page.tsx\n\n```\nexport default function Page() { return <h1>Home</h1>; }\napp/route.ts\nexport async function GET() { return Response.json({ ok: true }); }\n```",
    "options": [
      "La page a priorité et route.ts est ignoré",
      "Le Route Handler a priorité et la page est ignorée",
      "Next.js crée deux routes distinctes",
      "Une erreur de conflit survient car les deux définissent la même route"
    ],
    "correctIndex": 3,
    "explanation": "Un segment de route ne peut pas contenir à la fois page.js et route.js car ils se résoudraient vers la même URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Quelle URL ce fichier du Pages Router sert-il ?\npages/about.tsx\n\n```\nexport default function About() {\n  return <h1>About</h1>;\n}\n```",
    "options": [
      "/pages/about",
      "/about",
      "/about.tsx",
      "/app/about"
    ],
    "correctIndex": 1,
    "explanation": "Dans le Pages Router, chaque fichier sous pages correspond à un chemin d'URL sans l'extension, de sorte que ce fichier sert /about.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Quel est le rôle de ce fichier du Pages Router ?\npages/_app.tsx\n\n```\nimport \"../styles/globals.css\";\nexport default function App({ Component, pageProps }) {\n  return <Component {...pageProps} />;\n}\n```",
    "options": [
      "Il définit un endpoint API unique",
      "C'est la page 404 personnalisée",
      "Il enveloppe chaque page et peut importer du CSS global",
      "Il configure l'Edge Runtime"
    ],
    "correctIndex": 2,
    "explanation": "Le composant App personnalisé initialise toutes les pages et c'est le bon endroit, dans le Pages Router, pour charger les styles globaux.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "css"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Que fait le script dev dans ce package.json ?\n\n```\n{ \"scripts\": { \"dev\": \"next dev\", \"build\": \"next build\" } }\n```",
    "options": [
      "Il démarre le serveur de développement Next.js avec le rafraîchissement rapide",
      "Il exécute les tests unitaires",
      "Il crée uniquement un build de production",
      "Il installe les dépendances"
    ],
    "correctIndex": 0,
    "explanation": "next dev démarre un serveur de développement local avec rechargement à chaud et diagnostics de développement.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "configuration"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Où hero.png doit-il être placé pour être disponible à l'adresse /hero.png ?\nRacine du projet :\napp/\npages/\n\n```\npublic/\nnext.config.js\n```",
    "options": [
      "app/hero.png",
      "pages/hero.png",
      "next.config.js/hero.png",
      "public/hero.png"
    ],
    "correctIndex": 3,
    "explanation": "Les assets statiques dans public sont servis à la racine du chemin d'URL sans préfixe /public.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Quelle URL ce fichier de l'App Router sert-il ?\napp/page.tsx\n\n```\nexport default function Home() {\n  return <h1>Home</h1>;\n}\n```",
    "options": [
      "/app",
      "/",
      "/index",
      "/home"
    ],
    "correctIndex": 1,
    "explanation": "Un fichier page.tsx à la racine du répertoire app correspond au chemin d'URL racine.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "routing"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Où ce composant s'exécute-t-il ?\napp/page.tsx\n\n```\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/posts\");\n  const posts = await res.json();\n  return <p>{posts.length}</p>;\n}\n```",
    "options": [
      "Uniquement dans le navigateur",
      "Dans un Service Worker",
      "Sur le serveur par défaut",
      "Dans un Web Worker"
    ],
    "correctIndex": 2,
    "explanation": "Sans directive use client, une page de l'App Router est un Server Component et récupère les données sur le serveur.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Que se passe-t-il si use client est retiré de ce fichier ?\napp/counter.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```",
    "options": [
      "Le fichier devient un Server Component et les hooks comme useState ne sont pas autorisés",
      "Le composant continue de fonctionner sur le serveur",
      "Next.js renomme le fichier automatiquement",
      "Seul le bouton est envoyé au client"
    ],
    "correctIndex": 0,
    "explanation": "Retirer la directive transforme le module en Server Component, où les hooks réservés au client ne peuvent pas être utilisés.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Que fait l'option cache dans cet appel fetch ?\n\n```\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/posts\", { cache: \"no-store\" });\n  return res.json();\n}\n```",
    "options": [
      "Elle met la réponse en cache indéfiniment",
      "Elle ignore la requête en développement",
      "Elle stocke la réponse dans localStorage",
      "Elle récupère toujours des données fraîches au moment de la requête"
    ],
    "correctIndex": 3,
    "explanation": "Un cache réglé à no-store exclut la requête du cache afin que les données soient récupérées à chaque requête.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Avec les Cache Components activés, que fait cette fonction ?\napp/lib/data.ts\n\n```\nimport { cacheLife } from \"next/cache\";\nexport async function getUsers() {\n  \"use cache\"\n  cacheLife(\"hours\");\n  return db.query(\"SELECT * FROM users\");\n}\n```",
    "options": [
      "Elle exécute la requête à chaque rendu",
      "Elle désactive tout le cache de l'application",
      "Elle met le résultat en cache avec le profil hours",
      "Elle convertit la fonction en Server Action"
    ],
    "correctIndex": 2,
    "explanation": "La directive use cache met la valeur de retour en cache, et cacheLife lui attribue le profil de durée de vie hours.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Que fait ce Route Handler ?\napp/api/revalidate/route.ts\n\n```\nimport { revalidatePath } from \"next/cache\";\nexport async function POST() {\n  revalidatePath(\"/blog\");\n  return Response.json({ ok: true });\n}\n```",
    "options": [
      "Il invalide les données mises en cache pour /blog pour la requête suivante",
      "Il supprime la route /blog",
      "Il redirige vers /blog",
      "Il crée une nouvelle page statique"
    ],
    "correctIndex": 0,
    "explanation": "revalidatePath marque les données mises en cache pour le chemin donné comme périmées afin que la requête suivante renvoie un contenu à jour.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Que fait cette configuration de segment de route ?\napp/posts/page.tsx\n\n```\nexport const revalidate = 60;\nexport default async function Page() {\n  return <h1>Latest posts</h1>;\n}\n```",
    "options": [
      "Elle recharge le navigateur toutes les 60 secondes",
      "Elle désactive le rendu statique de la page",
      "Elle définit le délai d'attente de la requête à 60 secondes",
      "Elle permet de régénérer la page au maximum une fois toutes les 60 secondes"
    ],
    "correctIndex": 3,
    "explanation": "L'export revalidate active la régénération basée sur le temps afin que la page statique puisse être rafraîchie après 60 secondes.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Quel est le résultat de cette configuration ?\nnext.config.js\n\n```\nmodule.exports = {\n  output: \"export\"\n};\n```",
    "options": [
      "L'application nécessite un serveur Node.js",
      "Le build écrit un site statique dans le répertoire out",
      "Toutes les routes s'exécutent sur l'Edge Runtime",
      "La vérification TypeScript est désactivée"
    ],
    "correctIndex": 1,
    "explanation": "Avec output réglé à export, next build produit du HTML statique et des assets ne nécessitant aucun serveur Node.js.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "next-config"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Que voit un visiteur en premier avec cette page ?\napp/page.tsx\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading list...</p>}><SlowList /></Suspense>;\n}\n```",
    "options": [
      "Le texte de secours pendant que SlowList arrive en streaming",
      "Rien tant que SlowList n'est pas terminé",
      "Une erreur car Suspense est réservé au serveur",
      "La liste complète rendue deux fois"
    ],
    "correctIndex": 0,
    "explanation": "Le fallback Suspense est inclus dans le shell initial et est remplacé lorsque le contenu lent termine son streaming.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Où s'exécute ce Route Handler ?\napp/api/hello/route.ts\n\n```\nexport const runtime = \"edge\";\nexport async function GET() {\n  return Response.json({ edge: true });\n}\n```",
    "options": [
      "Sur le runtime Node.js par défaut",
      "Dans le navigateur",
      "Uniquement au moment du build",
      "Sur l'Edge Runtime"
    ],
    "correctIndex": 3,
    "explanation": "La configuration de segment de route runtime réglée à edge exécute le handler dans l'Edge Runtime.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Que renvoie GET /api/hello ?\napp/api/hello/route.ts\n\n```\nexport async function GET() {\n  return Response.json({ ok: true });\n}\n```",
    "options": [
      "Une réponse en texte brut avec ok",
      "Un corps JSON { ok: true }",
      "Une réponse 404",
      "Une page HTML"
    ],
    "correctIndex": 1,
    "explanation": "L'export GET gère la requête et Response.json produit un corps de réponse JSON.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Quelle URL ce fichier API du Pages Router gère-t-il ?\npages/api/hello.ts\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ name: \"Next.js\" });\n}\n```",
    "options": [
      "/api/hello.ts",
      "/hello",
      "/api/hello",
      "/pages/api/hello"
    ],
    "correctIndex": 2,
    "explanation": "Les fichiers de pages/api sont exposés sous /api sans l'extension, de sorte que ce handler sert /api/hello.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Où la fonction submit s'exécute-t-elle lorsqu'elle est appelée depuis un formulaire ?\napp/actions.ts\n\n```\n\"use server\"\nexport async function submit(formData) {\n  await save(formData);\n}\n```",
    "options": [
      "Dans le navigateur",
      "Dans un Service Worker",
      "Uniquement au moment du build",
      "Sur le serveur"
    ],
    "correctIndex": 3,
    "explanation": "La directive use server marque submit comme une Server Action qui s'exécute sur le serveur lorsqu'elle est invoquée depuis le client.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Que fait ce fichier pour les requêtes correspondantes ?\nproxy.ts\n\n```\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  return NextResponse.redirect(new URL(\"/home\", request.url));\n}\nexport const config = { matcher: \"/about/:path*\" };\n```",
    "options": [
      "Il affiche directement la page /about",
      "Il redirige les requêtes correspondantes vers /home avant le rendu",
      "Il réécrit /home en /about en interne",
      "Il définit un cookie pour toutes les requêtes"
    ],
    "correctIndex": 1,
    "explanation": "La fonction proxy s'exécute avant le rendu des routes et renvoie une réponse de redirection pour les chemins correspondant au matcher.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "redirects-rewrites"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce formulaire est soumis ?\napp/page.tsx\n\n```\nasync function create(formData) {\n  \"use server\";\n  await save(formData);\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" /></form>;\n}\n```",
    "options": [
      "Les données du formulaire sont traitées par une Server Action sur le serveur",
      "Le navigateur effectue un rechargement complet vers /",
      "Le formulaire est soumis à un Route Handler sur /api/create",
      "Rien ne se passe car action requiert une chaîne d'URL"
    ],
    "correctIndex": 0,
    "explanation": "Passer une Server Action à la prop action du formulaire soumet les données du formulaire au serveur sans endpoint API manuel.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Qu'est-il requis pour lire un cookie dans un composant de l'App Router ?\n\n```\nimport { cookies } from \"next/headers\";\nexport default async function Page() {\n  const token = (await cookies()).get(\"token\")?.value;\n  return <p>{token}</p>;\n}\n```",
    "options": [
      "cookies() ne peut être appelé que dans les Client Components",
      "Les cookies sont disponibles via window.document.cookie",
      "cookies() doit être awaité car il est asynchrone",
      "cookies() requiert un argument de Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "Dans les versions actuelles de Next.js, cookies de next/headers renvoie une Promise et doit être awaité avant de lire les valeurs.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Que renvoie ce code ?\n\n```\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const h = await headers();\n  return <p>{h.get(\"x-forwarded-for\")}</p>;\n}\n```",
    "options": [
      "Une constante statique au moment du build",
      "La valeur de l'en-tête de la requête actuelle",
      "Les en-têtes de réponse de la page",
      "Un objet vide pendant le rendu côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "headers de next/headers expose les en-têtes de la requête entrante, qui doivent être awaités avant d'appeler get.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Que produit generateMetadata pour /blog/hello ?\napp/blog/[slug]/page.tsx\n\n```\nexport async function generateMetadata({ params }) {\n  const { slug } = await params;\n  return { title: slug };\n}\n```",
    "options": [
      "Une balise meta avec title réglé à [slug]",
      "Une redirection vers /blog",
      "Un titre statique défini dans next.config.js",
      "Une balise meta avec title réglé à hello"
    ],
    "correctIndex": 3,
    "explanation": "generateMetadata attend params et renvoie un titre basé sur la valeur slug capturée.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "dynamic-routes"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Pourquoi width et height sont-ils fournis ici ?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" width={800} height={600} alt=\"Hero\" />;\n}\n```",
    "options": [
      "Ils réservent de l'espace pour éviter le déplacement du layout",
      "Ils définissent les classes CSS de l'image",
      "Ils activent la navigation côté client",
      "Ils ne sont requis que pour les images distantes"
    ],
    "correctIndex": 0,
    "explanation": "next/image utilise les dimensions intrinsèques pour réserver de l'espace et éviter le déplacement du layout pendant le chargement de l'image.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Quel est l'avantage de cette configuration de police ?\n\n```\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"] });\nexport default function Layout({ children }) {\n  return <body className={inter.className}>{children}</body>;\n}\n```",
    "options": [
      "Les polices sont chargées depuis un CDN uniquement à l'exécution",
      "Elle désactive tout le CSS de l'application",
      "Les polices sont auto-hébergées au moment du build pour éviter le déplacement du layout",
      "Elle crée une nouvelle route pour le fichier de police"
    ],
    "correctIndex": 2,
    "explanation": "next/font télécharge et auto-héberge les fichiers de police au moment du build, supprimant les requêtes externes et réduisant le déplacement du layout.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Quand ce script externe se charge-t-il ?\n\n```\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/a.js\" strategy=\"afterInteractive\" />;\n}\n```",
    "options": [
      "Une fois la page interactive",
      "Avant l'envoi de tout HTML",
      "Uniquement lorsque l'utilisateur clique sur un bouton",
      "Pendant l'étape de build"
    ],
    "correctIndex": 0,
    "explanation": "La stratégie afterInteractive charge le script après l'hydratation, une fois la page interactive.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Que fait cet import dans le layout racine ?\napp/layout.tsx\n\n```\nimport \"./globals.css\";\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}\n```",
    "options": [
      "Il applique la feuille de style uniquement à la page racine",
      "Il crée un CSS Module",
      "Il applique des styles globaux dans toute l'application",
      "Il désactive la prise en charge CSS intégrée"
    ],
    "correctIndex": 2,
    "explanation": "Importer un fichier CSS simple dans le layout racine applique ces styles globalement à toutes les routes sous le répertoire app.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Quel est le rôle de ce fichier ?\napp/error.tsx\n\n```\n\"use client\"\nexport default function Error({ reset }) {\n  return <button onClick={reset}>Try again</button>;\n}\n```",
    "options": [
      "Il définit une page 404 personnalisée",
      "Il ne s'exécute qu'au moment du build",
      "C'est un Route Handler pour les erreurs POST",
      "Il intercepte les erreurs du segment de route et affiche une interface de secours"
    ],
    "correctIndex": 3,
    "explanation": "error.tsx crée une frontière d'erreur pour son segment, et reset tente de réafficher le segment après une erreur.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Quand l'interface ci-dessous est-elle affichée ?\napp/loading.tsx\n\n```\nexport default function Loading() {\n  return <p>Loading data...</p>;\n}\n```",
    "options": [
      "Uniquement lorsqu'une requête échoue",
      "Pendant le chargement du segment de route, comme fallback Suspense",
      "Uniquement pendant le build",
      "À chaque clic côté client"
    ],
    "correctIndex": 1,
    "explanation": "loading.tsx enveloppe le segment dans une frontière Suspense et affiche son interface pendant la préparation du contenu.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Que fait cet appel ?\napp/posts/[id]/page.tsx\n\n```\nimport { notFound } from \"next/navigation\";\nexport default function Page() {\n  notFound();\n}\n```",
    "options": [
      "Il redirige vers la page d'accueil",
      "Il génère une erreur 500",
      "Il affiche le not-found.tsx le plus proche avec un statut 404",
      "Il affiche une page vide avec un statut 200"
    ],
    "correctIndex": 2,
    "explanation": "notFound() déclenche l'interface not-found du segment et envoie une réponse 404 pour les requêtes directes.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce bouton est cliqué ?\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Button() {\n  const router = useRouter();\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\n}\n```",
    "options": [
      "Une navigation côté client vers /dashboard démarre",
      "Un rechargement complet de la page se produit",
      "L'application génère une erreur car useRouter requiert le Pages Router",
      "L'URL change sans afficher une nouvelle route"
    ],
    "correctIndex": 0,
    "explanation": "useRouter de next/navigation fournit push pour la navigation côté client dans les Client Components de l'App Router.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Que change la prop replace ici ?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/about\" replace>About</Link>;\n}\n```",
    "options": [
      "Elle désactive le prefetching du lien",
      "Elle remplace l'entrée d'historique actuelle au lieu d'en ajouter une nouvelle",
      "Elle force un rechargement complet de la page",
      "Elle fait ouvrir le lien dans un nouvel onglet"
    ],
    "correctIndex": 1,
    "explanation": "Avec replace, la navigation met à jour l'entrée d'historique actuelle du navigateur, de sorte que revenir en arrière ne ramène pas à la page précédente.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Que se passe-t-il pour une requête vers /old avec cette configuration ?\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\n  }\n};\n```",
    "options": [
      "Le contenu de /new s'affiche alors que l'URL reste /old",
      "Une redirection temporaire 307 est émise",
      "La requête renvoie une 404",
      "Une redirection permanente 308 envoie le navigateur vers /new"
    ],
    "correctIndex": 3,
    "explanation": "permanent réglé à true émet une redirection HTTP 308, tandis qu'une réécriture conserverait l'URL d'origine.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Que fait cet export de page ?\napp/page.tsx\n\n```\nexport const dynamic = \"force-dynamic\";\nexport default function Page() {\n  return <p>{Date.now()}</p>;\n}\n```",
    "options": [
      "Il met la page en cache uniquement au moment du build",
      "Il exclut la route du rendu statique afin qu'elle soit rendue à chaque requête",
      "Il désactive tout le JavaScript de la page",
      "Il force une redirection vers une route dynamique"
    ],
    "correctIndex": 1,
    "explanation": "La configuration de segment de route force-dynamic force le rendu à la demande plutôt que d'utiliser un résultat pré-rendu.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "app-router",
      "caching"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Que requiert et que fait le script start ?\n\n```\n{ \"scripts\": { \"build\": \"next build\", \"start\": \"next start\" } }\n```",
    "options": [
      "Il reconstruit l'application à chaque requête",
      "Il démarre uniquement le serveur de développement",
      "Il sert un build de production existant depuis .next",
      "Il déploie automatiquement sur un hébergeur cloud"
    ],
    "correctIndex": 2,
    "explanation": "next start lance un serveur de production qui sert la sortie d'un précédent next build.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Quel est l'effet de cette configuration ?\nnext.config.js\n\n```\nmodule.exports = {\n  poweredByHeader: false\n};\n```",
    "options": [
      "Elle désactive tous les en-têtes HTTP",
      "Elle désactive le rendu côté serveur",
      "Elle change le répertoire de sortie du build",
      "Elle supprime l'en-tête de réponse X-Powered-By"
    ],
    "correctIndex": 3,
    "explanation": "poweredByHeader réglé à false empêche Next.js d'envoyer l'en-tête X-Powered-By dans les réponses.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Pourquoi default.tsx est-il utile ici ?\napp/@modal/default.tsx\n\n```\nexport default function Default() {\n  return null;\n}\nDossier de l'emplacement : app/@modal/(.)photo/[id]/page.tsx\n```",
    "options": [
      "Il définit le layout racine pour toutes les routes",
      "Il fournit un secours pour l'emplacement lors d'une navigation directe (hard navigation)",
      "Il intercepte chaque requête globalement",
      "Il crée une route API catch-all"
    ],
    "correctIndex": 1,
    "explanation": "Les emplacements de routes parallèles ont besoin d'un secours default.tsx car Next.js ne peut pas récupérer l'état de l'emplacement actif lors d'un chargement complet de page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Quelle est la principale raison d'utiliser deux groupes de routes comme ceux-ci ?\napp/(shop)/layout.tsx\napp/(admin)/layout.tsx\napp/(shop)/products/page.tsx\napp/(admin)/dashboard/page.tsx",
    "options": [
      "Le deuxième groupe est ignoré par le routeur",
      "L'URL devient /(shop)/products pour l'un d'eux",
      "Les deux groupes créent des layouts distincts tout en conservant des URL propres",
      "Cela active le rendu parallèle des deux pages"
    ],
    "correctIndex": 2,
    "explanation": "Les groupes de routes permettent à différentes sections d'avoir des layouts séparés sans ajouter de noms de groupe à l'URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Quels chemins ce fichier génère-t-il au moment du build ?\napp/blog/[slug]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ slug: \"a\" }, { slug: \"b\" }];\n}\nexport default function Page() { return <p>Post</p>; }\n```",
    "options": [
      "Uniquement /blog/a et /blog/b au moment du build",
      "Chaque slug possible au moment du build",
      "Aucun chemin avant le moment de la requête",
      "Uniquement /blog/index"
    ],
    "correctIndex": 0,
    "explanation": "generateStaticParams liste les valeurs de paramètres que Next.js pré-rend au moment du build pour un segment dynamique.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Quel avantage de navigation next/link apporte-t-il dans une application Next.js ?",
    "options": [
      "Il force un rechargement complet du document à chaque clic",
      "Il précharge et navigue vers les routes côté client",
      "Il ne fonctionne que dans les Route Handlers",
      "Il convertit chaque lien en redirection côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Le composant Link active la navigation côté client et peut précharger les routes liées. Cela évite un rechargement complet du document pour les changements de route ordinaires.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un utilisateur clique sur un composant Link dans l'App Router ?",
    "options": [
      "Next.js navigue vers la route sans recharger tout le document",
      "Le navigateur soumet une requête POST à la route",
      "La route n'est rendue qu'au moment du build",
      "L'URL change mais la page affichée reste la même"
    ],
    "correctIndex": 0,
    "explanation": "Link effectue une navigation côté client dans l'App Router. La nouvelle route est récupérée et rendue pendant que le document existant est réutilisé.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Quelle prop de Link remplace l'entrée d'historique actuelle du navigateur au lieu d'en ajouter une nouvelle ?",
    "options": [
      "prefetch",
      "scroll",
      "replace",
      "legacyBehavior"
    ],
    "correctIndex": 2,
    "explanation": "La prop replace met à jour l'entrée d'historique actuelle. Appuyer ensuite sur Retour ramène à la page précédant l'entrée remplacée.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Quel hook de l'App Router renvoie le pathname de l'URL actuelle dans un Client Component ?",
    "options": [
      "useRouter de next/router",
      "useParams de next/link",
      "useSearchParams de next/link",
      "usePathname de next/navigation"
    ],
    "correctIndex": 3,
    "explanation": "usePathname de next/navigation expose le pathname actuel dans les Client Components de l'App Router. next/router appartient au Pages Router.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Quelle API démarre une navigation côté client par programmation dans un Client Component de l'App Router ?",
    "options": [
      "router.push de useRouter dans next/navigation",
      "router.push de useRouter dans next/router",
      "redirect de next/link",
      "window.location.assign"
    ],
    "correctIndex": 0,
    "explanation": "useRouter de next/navigation renvoie un routeur de l'App Router avec push. Cette méthode démarre une navigation côté client vers un nouveau chemin.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Quelle fonction redirige depuis le code serveur de l'App Router, comme un Server Component ?",
    "options": [
      "permanentRedirect de next/config",
      "redirect de next/navigation",
      "NextResponse.rewrite de next/navigation",
      "useRouter de next/navigation"
    ],
    "correctIndex": 1,
    "explanation": "redirect de next/navigation peut être appelé dans les Server Components, les Server Actions et les Route Handlers. Dans un Server Component, il envoie une réponse de redirection au lieu d'afficher la page.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "navigating"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Une réécriture figure dans le tableau beforeFiles renvoyé par rewrites() dans next.config. Quand est-elle appliquée ?",
    "options": [
      "Après la correspondance des routes dynamiques",
      "Avant la vérification des pages, des fichiers publics et des autres routes du système de fichiers",
      "Uniquement au moment du build",
      "Uniquement lorsque la destination est une URL externe"
    ],
    "correctIndex": 1,
    "explanation": "Les réécritures beforeFiles sont appliquées avant la vérification des pages et des fichiers publics du système de fichiers, elles peuvent donc remplacer une page qui correspondrait autrement. Les réécritures afterFiles s'exécutent ensuite, et les réécritures fallback uniquement après les routes dynamiques.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Quel statut HTTP permanentRedirect envoie-t-il dans le code serveur Next.js ?",
    "options": [
      "200 OK",
      "302 Found",
      "307 Temporary Redirect",
      "308 Permanent Redirect"
    ],
    "correctIndex": 3,
    "explanation": "permanentRedirect envoie une réponse HTTP 308. La fonction redirect envoie 307 dans les Server Components et les Route Handlers.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Où les Server Components s'exécutent-ils dans l'App Router ?",
    "options": [
      "Uniquement sur le serveur",
      "À égalité sur le serveur et dans le navigateur",
      "Dans un service worker",
      "Uniquement dans le navigateur"
    ],
    "correctIndex": 0,
    "explanation": "Les Server Components sont rendus sur le serveur et leur code réservé au serveur n'est pas inclus dans le bundle du navigateur. Leur sortie rendue est envoyée au client.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "app-router"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Quel modèle de récupération de données les Server Components prennent-ils en charge nativement ?",
    "options": [
      "La récupération uniquement via une route API séparée",
      "L'attente (await) directe des sources de données pendant le rendu côté serveur",
      "La lecture des données depuis localStorage pendant le rendu",
      "L'appel aux globales du navigateur avant l'hydratation"
    ],
    "correctIndex": 1,
    "explanation": "Les Server Components peuvent await des sources de données directement sur le serveur. Cela supprime le besoin d'une couche API séparée pour de nombreuses lectures.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "server-components"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Un Server Component a besoin d'un état interactif dans le navigateur (par exemple, suivre la position de la souris). Que doit changer ?",
    "options": [
      "Ajouter useState directement dans le Server Component",
      "Déplacer la partie interactive dans un Client Component (marqué \"use client\") et lui passer les données en props",
      "Lire window.innerWidth pendant le rendu",
      "Rien — les Server Components s'exécutent déjà dans le navigateur"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks (useState, useEffect) et les API du navigateur ne sont disponibles que dans les Client Components. La partie interactive est extraite dans un composant \"use client\", tandis que le Server Component continue de récupérer les données et transmet des props simples et sérialisables.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Quelle directive crée une frontière de Client Component dans l'App Router ?",
    "options": [
      "use server",
      "use memo",
      "use browser",
      "use client"
    ],
    "correctIndex": 3,
    "explanation": "La directive use client marque un module comme frontière de Client Component. Les fichiers importés depuis ce module font également partie de la frontière client.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Où la directive use client doit-elle apparaître dans un module Next.js ?",
    "options": [
      "Tout en haut, avant les imports",
      "Après tous les imports",
      "À l'intérieur du composant exporté",
      "Dans next.config.js"
    ],
    "correctIndex": 0,
    "explanation": "La directive doit se trouver tout en haut du fichier, avant les imports. Cet emplacement permet à Next.js d'identifier le module comme frontière client.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Quelle contrainte s'applique lorsqu'un Server Component transmet des props à un Client Component ?",
    "options": [
      "Les props doivent être uniquement des éléments React",
      "Les props doivent être sérialisables à travers la frontière serveur-client",
      "Les props doivent être lues depuis cookies()",
      "Les props doivent être exportées depuis route.ts"
    ],
    "correctIndex": 1,
    "explanation": "Les props transmises des Server Components aux Client Components doivent être sérialisables. Les fonctions et de nombreuses instances de classe ne peuvent pas franchir cette frontière.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Comment Next.js traite-t-il initialement un Client Component lors d'une requête de page ?",
    "options": [
      "Il ne le rend jamais sur le serveur",
      "Il le convertit en Route Handler",
      "Il peut le pré-rendre en HTML, puis l'hydrater dans le navigateur",
      "Il l'ignore jusqu'au clic sur un lien"
    ],
    "correctIndex": 2,
    "explanation": "Les Client Components peuvent être pré-rendus sur le serveur pour produire le HTML initial. Le navigateur les hydrate ensuite afin que l'interactivité client fonctionne.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Quelle option fetch exclut une requête du Data Cache de Next.js ?",
    "options": [
      "cache: \"force-cache\"",
      "next: { revalidate: 60 }",
      "next: { tags: [\"posts\"] }",
      "cache: \"no-store\""
    ],
    "correctIndex": 3,
    "explanation": "Un cache réglé à no-store ignore le Data Cache et récupère les données au moment de la requête. force-cache opte pour la mise en cache.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Quelle option fetch stocke explicitement une réponse dans le Data Cache de Next.js ?",
    "options": [
      "cache: \"force-cache\"",
      "cache: \"no-store\"",
      "dynamic: \"force-dynamic\"",
      "runtime: \"edge\""
    ],
    "correctIndex": 0,
    "explanation": "force-cache indique à Next.js de mettre la réponse fetch en cache. C'est l'adhésion explicite aux données fetch mises en cache.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Que fait next: { revalidate: 60 } sur un fetch dans l'App Router ?",
    "options": [
      "Il désactive tout le rendu sur le serveur",
      "Il met la réponse en cache et permet un rafraîchissement après un intervalle de 60 secondes",
      "Il crée une redirection après 60 secondes",
      "Il force l'Edge Runtime"
    ],
    "correctIndex": 1,
    "explanation": "L'option fetch revalidate active la mise en cache basée sur le temps. La réponse mise en cache peut être rafraîchie après l'intervalle indiqué.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "revalidation"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Quelle fonction invalide à la demande les données mises en cache pour un chemin précis ?",
    "options": [
      "cacheLife",
      "usePathname",
      "revalidatePath",
      "redirect"
    ],
    "correctIndex": 2,
    "explanation": "revalidatePath invalide les données mises en cache associées à un chemin. La requête suivante peut alors renvoyer un contenu frais pour ce chemin.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Quelle fonction invalide les données mises en cache qui ont été étiquetées avec un tag de cache ?",
    "options": [
      "cacheTag",
      "revalidateTag",
      "generateStaticParams",
      "permanentRedirect"
    ],
    "correctIndex": 1,
    "explanation": "revalidateTag marque les entrées de cache étiquetées comme périmées. C'est le pendant à la demande de cacheTag.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Que fait l'export de revalidate depuis une page ou un layout ?",
    "options": [
      "Il définit un intervalle de régénération basée sur le temps pour la route",
      "Il définit le délai d'attente de la requête",
      "Il force une redirection côté client",
      "Il désactive tout le cache globalement"
    ],
    "correctIndex": 0,
    "explanation": "L'export revalidate de segment de route configure la régénération statique incrémentale. La route statique peut être régénérée une fois l'intervalle écoulé.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Qu'est-ce que la génération statique dans Next.js ?",
    "options": [
      "Le rendu de chaque requête sur l'Edge Runtime",
      "Le pré-rendu des routes en HTML avant les requêtes",
      "Le stockage de toutes les données dans localStorage du navigateur",
      "La conversion des Route Handlers en Client Components"
    ],
    "correctIndex": 1,
    "explanation": "La génération statique pré-rend la sortie des routes avant l'arrivée des requêtes. Le HTML généré peut être servi rapidement depuis un cache ou un hébergeur statique.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Que produit output: \"export\" dans next.config.js ?",
    "options": [
      "Uniquement un bundle serveur Node.js",
      "Un seul bundle JavaScript sans HTML",
      "Un site statique dans le répertoire out",
      "Automatiquement une image Docker"
    ],
    "correctIndex": 2,
    "explanation": "L'export statique écrit le HTML et les assets dans le répertoire out. Le résultat peut être hébergé sans serveur Node.js.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Quelle lecture d'API Next.js fait opter une route pour le rendu dynamique ?",
    "options": [
      "generateStaticParams seul",
      "Le prefetching de Link",
      "Un import CSS simple",
      "La lecture de cookies() ou headers() pendant le rendu"
    ],
    "correctIndex": 3,
    "explanation": "Lire des API spécifiques à la requête comme cookies() ou headers() requiert un rendu au moment de la requête. Cela exclut la route d'un résultat entièrement statique.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "server-components"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Que fait dynamic = \"force-dynamic\" dans un segment de route ?",
    "options": [
      "Il force la route à être rendue à chaque requête",
      "Il met la route en cache indéfiniment",
      "Il crée une redirection permanente",
      "Il désactive tous les Route Handlers"
    ],
    "correctIndex": 0,
    "explanation": "force-dynamic exclut la route du rendu statique. Next.js la rend à la demande pour chaque requête.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "app-router"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Comment Suspense prend-il en charge le streaming dans l'App Router ?",
    "options": [
      "Il désactive JavaScript pour les composants lents",
      "Il permet à une interface de secours d'apparaître pendant que le contenu le plus lent arrive en streaming",
      "Il convertit les pages en routes API",
      "Il construit chaque route à l'exécution"
    ],
    "correctIndex": 1,
    "explanation": "Les frontières Suspense permettent au shell de la page d'arriver en premier. Le contenu le plus lent est remplacé dans le flux lorsqu'il est prêt.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Que crée un fichier loading.tsx pour son segment de route ?",
    "options": [
      "Un handler 404 personnalisé",
      "Un Route Handler pour GET",
      "Une frontière Suspense avec interface de chargement",
      "Un fichier de configuration d'export statique"
    ],
    "correctIndex": 2,
    "explanation": "loading.tsx enveloppe le segment avec une frontière Suspense. Son interface s'affiche pendant la préparation du contenu du segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Quelle limitation s'applique à un Route Handler s'exécutant dans l'Edge Runtime ?",
    "options": [
      "Il ne peut pas exporter de configuration de segment de route",
      "Il s'exécute dans un isolate V8 sans la surface complète des API Node.js, comme le module fs",
      "Il ne peut pas utiliser fetch",
      "Il ne peut pas être une route dynamique"
    ],
    "correctIndex": 1,
    "explanation": "L'Edge Runtime est un isolate V8 doté d'un sous-ensemble des API web standard ; les modules intégrés Node.js comme fs y sont indisponibles. Si un handler en a besoin, il doit conserver le runtime Node.js par défaut — c'est l'export runtime = \"edge\" qui fait passer un handler à l'Edge.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Quelle limitation s'applique au code s'exécutant dans l'Edge Runtime de Next.js ?",
    "options": [
      "Les API réservées à Node.js comme fs sont indisponibles",
      "Il ne peut pas renvoyer de réponses JSON",
      "Il ne peut pas lire les URL de requête",
      "Il ne s'exécute que pendant next build"
    ],
    "correctIndex": 0,
    "explanation": "L'Edge Runtime n'expose pas les API complètes de Node.js. Les modules réservés à Node comme fs ne peuvent pas y être utilisés.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Quel export gère les requêtes GET dans un fichier route.ts de l'App Router ?",
    "options": [
      "export async function handleGet",
      "export async function GET",
      "export default function GET",
      "export const get = true"
    ],
    "correctIndex": 1,
    "explanation": "Les Route Handlers exportent des fonctions nommées d'après les méthodes HTTP en majuscules. GET gère les requêtes GET pour ce segment de route.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Quelle forme de réponse renvoie-t-on couramment depuis un Route Handler Next.js ?",
    "options": [
      "Un objet simple sans Response",
      "Un élément JSX",
      "Response.json(data)",
      "Une redirection importée depuis next/link"
    ],
    "correctIndex": 2,
    "explanation": "Les Route Handlers renvoient des objets Response web. Response.json est un moyen concis de créer une réponse JSON.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Quelle convention de fichier définit un Route Handler dans l'App Router ?",
    "options": [
      "page.tsx avec un handler exporté",
      "layout.tsx avec un export GET",
      "api.js dans app",
      "route.ts ou route.js"
    ],
    "correctIndex": 3,
    "explanation": "Un fichier route.ts ou route.js définit un Route Handler pour son segment. Il remplace l'interface de page pour cette URL plutôt que d'afficher une page.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Que se passe-t-il si page.tsx et route.ts existent dans le même segment de l'App Router ?",
    "options": [
      "Next.js signale un conflit car les deux définissent la même route",
      "La page l'emporte toujours silencieusement",
      "Le Route Handler l'emporte toujours silencieusement",
      "Next.js crée deux versions de l'URL"
    ],
    "correctIndex": 0,
    "explanation": "Un segment peut contenir soit un fichier de page, soit un Route Handler pour la même URL. Avoir les deux crée un conflit de route.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Où place-t-on les fichiers de routes API dans le Pages Router ?",
    "options": [
      "app/api",
      "pages/api",
      "public/api",
      "src/routes/api"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers sous pages/api deviennent des endpoints API dans le Pages Router. Ils sont servis sous le préfixe d'URL /api.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Quelle signature un handler de route API du Pages Router utilise-t-il ?",
    "options": [
      "(request) => Response.json(data)",
      "(params) => JSX",
      "(req, res) => void",
      "({ children }) => JSX"
    ],
    "correctIndex": 2,
    "explanation": "Les routes API du Pages Router exportent par défaut une fonction recevant req et res. Le handler écrit la réponse via res.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Quel préfixe d'URL les fichiers de pages/api utilisent-ils ?",
    "options": [
      "/public",
      "/app",
      "/server",
      "/api"
    ],
    "correctIndex": 3,
    "explanation": "Un fichier à pages/api/hello.ts est servi à l'adresse /api/hello. Le répertoire pages/api apporte le préfixe /api.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Quelle directive marque un module comme contenant des Server Actions ?",
    "options": [
      "use server",
      "use client",
      "use cache",
      "use route"
    ],
    "correctIndex": 0,
    "explanation": "La directive use server marque des fonctions côté serveur pouvant être invoquées depuis le client. Les Server Actions exportées doivent être des fonctions asynchrones.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Comment un Client Component de l'App Router peut-il invoquer une Server Action ?",
    "options": [
      "En important fetch depuis next/server",
      "En important la server action et en l'appelant depuis un gestionnaire d'événement ou un formulaire",
      "En écrivant un handler pages/api",
      "En ajoutant runtime = \"edge\" au composant"
    ],
    "correctIndex": 1,
    "explanation": "Une Server Action exportée depuis un module use server peut être importée dans un Client Component. L'appeler exécute la fonction sur le serveur.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Comment attache-t-on une Server Action à un formulaire dans l'App Router ?",
    "options": [
      "Via un gestionnaire onClick sur l'élément form",
      "Via les redirections de next.config.js",
      "Via la prop action du formulaire",
      "Via un Route Handler nommé action.ts"
    ],
    "correctIndex": 2,
    "explanation": "Passer une Server Action à la prop action du formulaire soumet le formulaire à cette fonction serveur. Cela évite un endpoint API personnalisé pour de nombreuses mutations.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Quelle méthode HTTP est utilisée lorsqu'un formulaire invoque une Server Action ?",
    "options": [
      "GET",
      "HEAD",
      "PUT",
      "POST"
    ],
    "correctIndex": 3,
    "explanation": "Les soumissions de Server Actions sont effectuées avec des requêtes POST. L'action elle-même s'exécute toujours sur le serveur.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Quel appel de revalidation utilise-t-on couramment après une mutation de Server Action ?",
    "options": [
      "revalidatePath pour le chemin concerné",
      "usePathname côté client",
      "generateStaticParams dans l'action",
      "next/link avec replace"
    ],
    "correctIndex": 0,
    "explanation": "Après avoir modifié des données, une Server Action peut appeler revalidatePath pour la route concernée. Cela permet à la requête suivante d'utiliser des données fraîches mises en cache.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "revalidation"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Que signifie l'amélioration progressive pour les formulaires utilisant des Server Actions ?",
    "options": [
      "Le formulaire peut toujours soumettre à la Server Action avant le chargement du JavaScript client",
      "L'action est convertie en requête GET",
      "Le formulaire ne peut fonctionner qu'avec JavaScript activé",
      "L'action ne s'exécute que pendant next build"
    ],
    "correctIndex": 1,
    "explanation": "Les Server Actions utilisées avec l'action de formulaire prennent en charge l'amélioration progressive. Un formulaire peut être soumis même avant la fin de l'hydratation côté client.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Quelle erreur survient si un module use server exporte une fonction non asynchrone ?",
    "options": [
      "Next.js la transforme silencieusement en Client Component",
      "Elle devient automatiquement un Route Handler",
      "Next.js la rejette car les exports de Server Action doivent être asynchrones",
      "Elle est mise en cache avec le profil cacheLife par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Les exports de Server Action doivent être des fonctions asynchrones. Un export non asynchrone depuis un module use server est invalide.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Que fait la directive use cache dans une fonction asynchrone Next.js ?",
    "options": [
      "Elle désactive tout le rendu côté serveur",
      "Elle convertit la fonction en Route Handler",
      "Elle force une redirection côté client",
      "Elle met le résultat de la fonction en cache pour réutilisation"
    ],
    "correctIndex": 3,
    "explanation": "Avec les Cache Components activés, use cache stocke le résultat d'une fonction asynchrone ou d'un composant. Les requêtes ultérieures peuvent réutiliser ce résultat mis en cache.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Que fournit cacheLife dans les fonctions Next.js mises en cache ?",
    "options": [
      "Un profil de durée de vie du cache nommé, comme hours ou days",
      "Un indicateur de remplacement de l'historique du navigateur",
      "Un export de méthode de Route Handler",
      "Un répertoire de sortie d'export statique"
    ],
    "correctIndex": 0,
    "explanation": "cacheLife attribue un profil de durée de vie au travail mis en cache. Des profils comme hours et days décrivent combien de temps les données mises en cache peuvent être réutilisées.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Quel est le rôle de cacheTag dans les données Next.js mises en cache ?",
    "options": [
      "Il change le runtime pour edge",
      "Il étiquette les données mises en cache afin que revalidateTag puisse les invalider",
      "Il crée un segment de route dynamique",
      "Il précharge une cible de Link"
    ],
    "correctIndex": 1,
    "explanation": "cacheTag ajoute un ou plusieurs tags aux données mises en cache. Appeler revalidateTag avec un tag correspondant invalide ces données à la demande.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Comment une page ISR générée statiquement peut-elle être régénérée à la demande au lieu d'attendre son intervalle de revalidation ?",
    "options": [
      "Appeler revalidatePath ou revalidateTag depuis le code serveur (par exemple dans une Server Action ou un Route Handler)",
      "Redémarrer le serveur de développement",
      "Ajouter une directive \"use client\" à la page",
      "Désactiver le cache pour toute l'application"
    ],
    "correctIndex": 0,
    "explanation": "revalidatePath(path) purge le cache d'une page spécifique et revalidateTag(tag) purge les pages utilisant ce tag de fetch. La requête suivante régénère alors le contenu immédiatement au lieu d'attendre l'intervalle temporel.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Que fournit generateStaticParams pour un segment dynamique ?",
    "options": [
      "Une liste de valeurs de paramètres à pré-rendre au moment du build",
      "Une redirection pour chaque route inconnue",
      "Une instance de routeur côté client",
      "Un tag de cache pour les réponses fetch"
    ],
    "correctIndex": 3,
    "explanation": "generateStaticParams renvoie des combinaisons de paramètres que Next.js pré-rend pour une route dynamique. Il est couramment utilisé avec la génération statique.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Que signifie dynamicParams = false pour une route dynamique générée statiquement ?",
    "options": [
      "Les valeurs de paramètres inconnues renvoient 404",
      "Toutes les valeurs de paramètres possibles sont rendues au moment du build",
      "La route bascule sur l'Edge Runtime",
      "La route devient une Server Action"
    ],
    "correctIndex": 0,
    "explanation": "Avec dynamicParams réglé à false, seuls les chemins renvoyés par generateStaticParams sont autorisés. Les autres valeurs de paramètres affichent l'interface not-found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Quelle est la différence entre le rendu statique et le rendu dynamique dans Next.js ?",
    "options": [
      "Le rendu statique ne s'exécute que dans les Client Components, le rendu dynamique uniquement dans les Server Components",
      "Le rendu statique produit une sortie avant les requêtes, le rendu dynamique s'exécute au moment de la requête",
      "Le rendu statique requiert des Route Handlers, le rendu dynamique requiert des routes API",
      "Le rendu statique désactive le cache, le rendu dynamique l'active"
    ],
    "correctIndex": 1,
    "explanation": "Le rendu statique génère la sortie de la route avant les requêtes, souvent au moment du build ou pendant la revalidation. Le rendu dynamique calcule la sortie pour chaque requête.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Que modifie prefetch={false} ici ?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/reports\" prefetch={false}>Reports</Link>;\n}\n```",
    "options": [
      "Le lien ne navigue plus",
      "La route n'est pas préchargée, mais le clic navigue toujours",
      "Le navigateur effectue un rechargement complet au clic",
      "La route renvoie une 404"
    ],
    "correctIndex": 1,
    "explanation": "prefetch défini à false désactive le préchargement pour ce Link. La navigation côté client se produit toujours lorsque le lien est cliqué.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Que se passe-t-il lorsque le bouton est cliqué ?\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Go() {\n  const router = useRouter();\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\n}\n```",
    "options": [
      "Une navigation côté client vers /dashboard démarre",
      "Une requête POST est envoyée à /dashboard",
      "La page se recharge depuis le serveur",
      "Il ne se passe rien en dehors d'un formulaire"
    ],
    "correctIndex": 0,
    "explanation": "useRouter de next/navigation fournit push pour la navigation côté client de l'App Router. Le clic navigue vers /dashboard sans rechargement complet du document.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Quel est l'effet de ce gestionnaire de clic sur l'historique ?\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function LoginButton() {\n  const router = useRouter();\n  return <button onClick={() => router.replace(\"/login\")}>Login</button>;\n}\n```",
    "options": [
      "Il ouvre /login dans un nouvel onglet",
      "Il précharge /login mais ne navigue pas",
      "Il remplace l'entrée d'historique actuelle par /login",
      "Il vide entièrement l'historique du navigateur"
    ],
    "correctIndex": 2,
    "explanation": "router.replace navigue en remplaçant l'entrée d'historique actuelle. La page précédente n'est pas ajoutée comme entrée séparée du bouton Retour.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Que contient pathname pour une visite de /team/alpha ?\n\n```\n\"use client\"\nimport { usePathname } from \"next/navigation\";\nexport default function Crumb() {\n  return <p>{usePathname()}</p>;\n}\n```",
    "options": [
      "/team",
      "alpha",
      "Un chemin relatif à partir du layout",
      "/team/alpha"
    ],
    "correctIndex": 3,
    "explanation": "usePathname renvoie le pathname de l'URL actuelle. Pour /team/alpha, il renvoie le chemin complet /team/alpha.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Quelle réponse ce Server Component produit-il pour un utilisateur non authentifié ?\napp/dashboard/page.tsx\n\n```\nimport { redirect } from \"next/navigation\";\nexport default function Page() {\n  if (!isLoggedIn()) redirect(\"/login\");\n  return <h1>Dashboard</h1>;\n}\n```",
    "options": [
      "Une réponse de redirection 307 vers /login",
      "Une page HTML avec Dashboard",
      "Une réponse 200 avec un corps vide",
      "Une réécriture qui conserve /dashboard dans l'URL"
    ],
    "correctIndex": 0,
    "explanation": "redirect de next/navigation arrête le rendu et envoie une réponse de redirection temporaire. Dans un Server Component, le statut est 307.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-components"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Quel statut est produit par cet appel côté serveur ?\n\n```\nimport { permanentRedirect } from \"next/navigation\";\nexport default function Page() {\n  permanentRedirect(\"/new-home\");\n}\n```",
    "options": [
      "200 OK",
      "308 Permanent Redirect",
      "404 Not Found",
      "500 Internal Server Error"
    ],
    "correctIndex": 1,
    "explanation": "permanentRedirect envoie une réponse HTTP 308. Il indique aux clients que la destination doit être utilisée de façon permanente.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Que reçoit une requête vers /old avec cette configuration ?\nnext.config.js\n\n```\nmodule.exports = {\n  async rewrites() {\n    return [{ source: \"/old\", destination: \"/new\" }];\n  }\n};\n```",
    "options": [
      "Une redirection 308 vers /new",
      "Une réponse 404",
      "Une navigation côté client vers /new",
      "Le contenu de /new tandis que l'URL reste /old"
    ],
    "correctIndex": 3,
    "explanation": "Cette réécriture mappe /old vers /new en interne. La barre d'adresse du navigateur reste /old tandis que le contenu de destination est servi.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Où s'exécute cette récupération de données ?\napp/posts/page.tsx\n\n```\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/posts\");\n  const posts = await res.json();\n  return <p>{posts.length}</p>;\n}\n```",
    "options": [
      "Dans le navigateur après l'hydratation",
      "Dans une route API du Pages Router",
      "Dans un service worker",
      "Sur le serveur, car il s'agit d'un Server Component"
    ],
    "correctIndex": 3,
    "explanation": "Sans use client, une page de l'App Router est un Server Component. Son fetch s'exécute sur le serveur pendant le rendu.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Que définit cette directive ?\napp/counter.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\n```",
    "options": [
      "Une frontière de Client Component",
      "Un Route Handler pour POST",
      "Un marqueur d'export statique",
      "Une redirection permanente"
    ],
    "correctIndex": 0,
    "explanation": "La directive use client en haut du module crée une frontière de Client Component. Le code réservé au client dans ce module y est autorisé.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce Server Component rend ?\napp/page.tsx\n\n```\nexport default function Page() {\n  return <Counter value={new Date()} />;\n}\napp/counter.tsx\n\"use client\"\nexport default function Counter({ value }) { return <p>{String(value)}</p>; }\n```",
    "options": [
      "La date est diffusée comme une valeur réservée au serveur",
      "Next.js rejette la prop Date car les props serveur-vers-client doivent être sérialisables",
      "Le composant devient un Route Handler",
      "Le client reconstruit automatiquement l'objet Date"
    ],
    "correctIndex": 1,
    "explanation": "Les props transmises d'un Server Component à un Client Component doivent être sérialisables. Une instance Date n'est pas une prop sérialisable valide à cette frontière.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Que fait cache: \"no-store\" dans ce fetch ?\n\n```\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/stats\", { cache: \"no-store\" });\n  return res.json();\n}\n```",
    "options": [
      "Met la réponse en cache indéfiniment",
      "Stocke la réponse dans localStorage",
      "Récupère des données fraîches au moment de la requête sans le Data Cache",
      "S'exécute uniquement pendant next build"
    ],
    "correctIndex": 2,
    "explanation": "no-store exclut la requête du Data Cache. Next.js récupère les données au moment de la requête au lieu de réutiliser une réponse en cache.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Comment ce fetch mis en cache est-il actualisé ?\n\n```\nasync function getPosts() {\n  const res = await fetch(\"https://api.example.com/posts\", {\n    next: { revalidate: 60 }\n  });\n  return res.json();\n}\n```",
    "options": [
      "Il n'est jamais actualisé",
      "Il s'actualise à chaque clic côté client",
      "Il redirige après 60 secondes",
      "La réponse en cache peut être régénérée après un intervalle de 60 secondes"
    ],
    "correctIndex": 3,
    "explanation": "L'option next.revalidate active la mise en cache basée sur le temps. La réponse en cache devient obsolète après 60 secondes et peut être actualisée.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "revalidation"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Que fait revalidateTag ici ?\n\n```\nasync function getPosts() {\n  return fetch(\"https://api.example.com/posts\", {\n    next: { tags: [\"posts\"] }\n  });\n}\nexport async function refresh() { revalidateTag(\"posts\"); }\n```",
    "options": [
      "Invalide les données fetch en cache étiquetées posts",
      "Supprime la route posts",
      "Crée une Server Action",
      "Force la page à utiliser l'Edge Runtime"
    ],
    "correctIndex": 0,
    "explanation": "La réponse fetch est étiquetée avec posts. revalidateTag marque les données en cache correspondantes comme obsolètes afin qu'elles puissent être actualisées.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "data-fetching"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Que se passe-t-il après l'exécution de cette Server Action ?\napp/actions.ts\n\n```\n\"use server\"\nimport { revalidatePath } from \"next/cache\";\nexport async function updatePost() {\n  await savePost();\n  revalidatePath(\"/blog\");\n}\n```",
    "options": [
      "La route /blog est supprimée",
      "Les données en cache pour /blog sont invalidées pour la requête suivante",
      "Le navigateur navigue automatiquement vers /blog",
      "L'action est convertie en gestionnaire GET"
    ],
    "correctIndex": 1,
    "explanation": "revalidatePath invalide les données en cache pour le chemin donné. La requête suivante vers /blog peut alors être rendue avec des données à jour.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "server-actions"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Comment cette route est-elle actualisée après le déploiement ?\napp/products/page.tsx\n\n```\nexport const revalidate = 600;\nexport default async function Page() {\n  return <h1>Products</h1>;\n}\n```",
    "options": [
      "Chaque clic côté client déclenche une reconstruction",
      "La route n'est jamais mise en cache",
      "La page reste statique jusqu'à ce que l'intervalle de 600 secondes permette sa régénération",
      "La route s'exécute sur l'Edge Runtime"
    ],
    "correctIndex": 2,
    "explanation": "La configuration de segment revalidate active la régénération statique basée sur le temps. Le résultat de la page peut être régénéré après l'intervalle configuré.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Que se passe-t-il pour /blog/unknown avec cette configuration ?\napp/blog/[slug]/page.tsx\n\n```\nexport const dynamicParams = false;\nexport async function generateStaticParams() {\n  return [{ slug: \"known\" }];\n}\n```",
    "options": [
      "Elle rend avec slug défini à unknown au moment de la requête",
      "Elle redirige vers /blog",
      "Elle utilise l'Edge Runtime",
      "Elle renvoie l'UI not-found car le paramètre n'a pas été pré-rendu"
    ],
    "correctIndex": 3,
    "explanation": "dynamicParams défini à false désactive le rendu pour les paramètres absents de generateStaticParams. Un slug inconnu affiche l'UI not-found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Quels chemins sont pré-rendus au moment du build ?\napp/blog/[slug]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ slug: \"alpha\" }, { slug: \"beta\" }];\n}\n```",
    "options": [
      "/blog/alpha et /blog/beta",
      "Uniquement /blog/index",
      "Tous les slugs possibles",
      "Aucun chemin avant l'exécution"
    ],
    "correctIndex": 0,
    "explanation": "generateStaticParams renvoie les valeurs de paramètres à pré-rendre. Ces entrées produisent /blog/alpha et /blog/beta au moment du build.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Que next build écrit-il avec cette config ?\nnext.config.js\n\n```\nmodule.exports = {\n  output: \"export\"\n};\n```",
    "options": [
      "Un serveur Node.js dans .next/standalone",
      "Un site statique dans le répertoire out",
      "Une image Docker",
      "Uniquement des source maps"
    ],
    "correctIndex": 1,
    "explanation": "output défini à export produit du HTML statique et des assets dans le répertoire out. Ces fichiers peuvent être servis par un hébergeur statique.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Que voit un visiteur en premier avec cette page ?\napp/page.tsx\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading feed</p>}><Feed /></Suspense>;\n}\n```",
    "options": [
      "Rien avant la fin de Feed",
      "Une erreur car Suspense est réservé au serveur",
      "Le texte de secours, puis Feed lorsqu'il est prêt",
      "Le Feed rendu deux fois"
    ],
    "correctIndex": 2,
    "explanation": "Le fallback de Suspense est envoyé dans le shell initial. Le contenu lent est diffusé dans la frontière lorsqu'il se termine.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Quand cette UI est-elle affichée ?\napp/orders/loading.tsx\n\n```\nexport default function Loading() {\n  return <p>Loading orders</p>;\n}\n```",
    "options": [
      "Uniquement après l'échec d'une requête",
      "Uniquement pendant un export statique",
      "À chaque clic côté client dans l'application",
      "Pendant le chargement du segment orders, comme fallback Suspense"
    ],
    "correctIndex": 3,
    "explanation": "loading.tsx crée une frontière Suspense pour le segment orders. Son UI s'affiche pendant la préparation du contenu de ce segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Où s'exécute ce gestionnaire ?\napp/api/edge/route.ts\n\n```\nexport const runtime = \"edge\";\nexport async function GET() {\n  return Response.json({ edge: true });\n}\n```",
    "options": [
      "Sur l'Edge Runtime",
      "Sur le runtime Node.js par défaut",
      "Uniquement au moment du build",
      "Dans le navigateur"
    ],
    "correctIndex": 0,
    "explanation": "La configuration de segment runtime est définie à edge. Le Route Handler s'exécute alors sur l'Edge Runtime.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Pourquoi ce Edge Route Handler échoue-t-il ?\napp/api/edge/route.ts\n\n```\nexport const runtime = \"edge\";\nimport fs from \"node:fs\";\nexport async function GET() {\n  return Response.json(fs.readdirSync(\".\"));\n}\n```",
    "options": [
      "GET n'est pas autorisé sur l'Edge Runtime",
      "Les modules réservés à Node.js tels que node:fs sont indisponibles sur l'Edge Runtime",
      "Response.json ne peut pas être utilisé avec edge",
      "Les Route Handlers ne peuvent pas exporter runtime"
    ],
    "correctIndex": 1,
    "explanation": "L'Edge Runtime ne fournit pas les API Node.js telles que node:fs. Un Edge Route Handler doit utiliser des API compatibles.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Quelle est la réponse JSON pour GET /api/search?q=next ?\napp/api/search/route.ts\n\n```\nexport async function GET(request) {\n  const q = request.nextUrl.searchParams.get(\"q\");\n  return Response.json({ q });\n}\n```",
    "options": [
      "{ q: null }",
      "Une réponse 404",
      "{ q: \"next\" }",
      "Une page HTML contenant next"
    ],
    "correctIndex": 2,
    "explanation": "request.nextUrl.searchParams lit la chaîne de requête. Pour q=next, la valeur est next, donc le corps JSON contient q défini à next.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Que renvoie POST /api/echo avec le corps JSON {\"ok\":true} ?\napp/api/echo/route.ts\n\n```\nexport async function POST(request) {\n  const body = await request.json();\n  return Response.json(body);\n}\n```",
    "options": [
      "Une chaîne de texte brut",
      "Une réponse 405 Method Not Allowed",
      "Une réponse 204 vide",
      "Le même corps JSON"
    ],
    "correctIndex": 3,
    "explanation": "L'export POST gère la requête et request.json analyse le corps JSON. Response.json renvoie l'objet analysé comme réponse JSON.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Quelle requête est gérée par ce Route Handler ?\napp/api/item/route.ts\n\n```\nexport async function DELETE() {\n  return Response.json({ deleted: true });\n}\n```",
    "options": [
      "DELETE /api/item",
      "GET /api/item",
      "POST /api/item",
      "PATCH /api/item"
    ],
    "correctIndex": 0,
    "explanation": "Les noms de méthodes des Route Handlers correspondent aux méthodes HTTP en majuscules. Cet export DELETE gère les requêtes DELETE pour /api/item.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Quelle URL sert ce gestionnaire d'API du Pages Router ?\npages/api/health.ts\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ status: \"ok\" });\n}\n```",
    "options": [
      "/health",
      "/api/health",
      "/api/health.ts",
      "/pages/api/health"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers sous pages/api sont exposés sous /api sans extension de fichier. Ce gestionnaire sert /api/health et renvoie du JSON.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Que se passe-t-il pour une requête GET vers cette route API ?\npages/api/only-post.ts\n\n```\nexport default function handler(req, res) {\n  if (req.method !== \"POST\") {\n    res.status(405).json({ error: \"Method not allowed\" });\n    return;\n  }\n  res.status(200).json({ ok: true });\n}\n```",
    "options": [
      "Une réponse 200 avec ok à true",
      "Une réponse 404",
      "Une réponse 405 avec une erreur",
      "Une redirection vers /api/only-post"
    ],
    "correctIndex": 2,
    "explanation": "Le gestionnaire vérifie req.method et répond 405 pour les méthodes autres que POST. Une requête GET renvoie donc le JSON d'erreur.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce formulaire est soumis ?\napp/page.tsx\n\n```\nasync function create(formData) {\n  \"use server\";\n  await save(formData);\n  redirect(\"/posts\");\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" required /></form>;\n}\n```",
    "options": [
      "Les données sont enregistrées et le navigateur est redirigé vers /posts",
      "Le formulaire est soumis à un Route Handler sur /api/create",
      "Rien ne se passe — redirect() fait planter le serveur avec une erreur non gérée",
      "Le navigateur recharge la page actuelle"
    ],
    "correctIndex": 0,
    "explanation": "redirect() lance un signal spécial de contrôle de flux NEXT_REDIRECT que Next.js intercepte pour envoyer le client vers /posts une fois l'enregistrement terminé. C'est un contrôle de flux attendu, pas un plantage du serveur (et il ne doit pas être enveloppé dans un try/catch qui l'absorberait).",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Que fait cette Server Action après l'enregistrement ?\napp/actions.ts\n\n```\n\"use server\"\nimport { redirect } from \"next/navigation\";\nimport { revalidatePath } from \"next/cache\";\nexport async function addTodo(formData) {\n  await saveTodo(formData);\n  revalidatePath(\"/todos\");\n  redirect(\"/todos\");\n}\n```",
    "options": [
      "Invalide les données en cache de /todos et redirige vers /todos",
      "Crée un export statique",
      "Redirige uniquement sans toucher aux données en cache",
      "Exécute la redirection dans le navigateur avant l'enregistrement"
    ],
    "correctIndex": 0,
    "explanation": "revalidatePath invalide les données en cache de /todos après la mutation. redirect renvoie ensuite l'utilisateur vers la page des todos.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "revalidation"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Où s'exécute la fonction submit lorsqu'elle est appelée depuis du code client ?\napp/actions.ts\n\n```\n\"use server\"\nexport async function submit(value) {\n  return await save(value);\n}\napp/button.tsx\n\"use client\"\nimport { submit } from \"../actions\";\n```",
    "options": [
      "Uniquement au moment du build",
      "Sur le serveur",
      "Dans un service worker",
      "Dans le bundle du navigateur"
    ],
    "correctIndex": 1,
    "explanation": "La directive use server fait de submit une Server Action. L'importer dans du code client crée un appel vers une exécution côté serveur.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Que lit cette Server Action dans le formulaire soumis ?\napp/actions.ts\n\n```\n\"use server\"\nexport async function create(formData) {\n  const title = formData.get(\"title\");\n  await save(title);\n}\n```",
    "options": [
      "Uniquement les en-têtes de requête",
      "Le pathname actuel",
      "La valeur du champ nommé title",
      "Toute la chaîne de requête de l'URL"
    ],
    "correctIndex": 2,
    "explanation": "L'action de formulaire reçoit FormData. formData.get(\"title\") lit la valeur soumise pour le champ nommé title.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Pourquoi ce module est-il invalide ?\napp/actions.ts\n\n```\n\"use server\"\nexport const version = 1;\nexport async function save() {\n  return true;\n}\n```",
    "options": [
      "Les Server Actions doivent vivre dans route.ts",
      "use server ne peut pas être utilisé avec des imports",
      "Les exports async ne sont pas autorisés dans un module use server",
      "Un module use server ne peut pas exporter une constante non-async"
    ],
    "correctIndex": 3,
    "explanation": "Les exports d'un module use server doivent être des fonctions async. L'export non-async version viole cette règle.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Que se passe-t-il avec Cache Components activés ?\napp/lib/stats.ts\n\n```\nimport { cacheLife } from \"next/cache\";\nexport async function getStats() {\n  \"use cache\"\n  cacheLife(\"days\");\n  return db.query(\"SELECT * FROM stats\");\n}\n```",
    "options": [
      "Le résultat de la requête est mis en cache avec le profil days",
      "La fonction devient une Server Action",
      "Toute mise en cache est désactivée",
      "La fonction s'exécute uniquement dans le navigateur"
    ],
    "correctIndex": 0,
    "explanation": "use cache met en cache le résultat async, et cacheLife attribue le profil de durée days. Les appels ultérieurs peuvent réutiliser la valeur en cache.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Que invalide revalidateTag(\"products\") ?\napp/lib/products.ts\n\n```\nimport { cacheTag } from \"next/cache\";\nexport async function getProducts() {\n  \"use cache\"\n  cacheTag(\"products\");\n  return db.query(\"SELECT * FROM products\"); }\napp/actions.ts\n\"use server\"\nimport { revalidateTag } from \"next/cache\"; export async function refresh() { revalidateTag(\"products\"); }\n```",
    "options": [
      "Tous les Route Handlers de l'application",
      "Les données en cache étiquetées products",
      "Uniquement l'état de navigation côté client",
      "Le fichier layout de /products"
    ],
    "correctIndex": 1,
    "explanation": "cacheTag étiquette le résultat en cache avec products. revalidateTag invalide les entrées de cache portant cette étiquette.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Comment Next.js traite-t-il cette réponse fetch ?\n\n```\nasync function getUser() {\n  const res = await fetch(\"https://api.example.com/user\", {\n    cache: \"force-cache\"\n  });\n  return res.json();\n}\n```",
    "options": [
      "Il récupère toujours à chaque requête",
      "Il stocke le résultat dans localStorage",
      "Il réutilise la réponse fetch en cache",
      "Il convertit la requête en redirection"
    ],
    "correctIndex": 2,
    "explanation": "force-cache inclut explicitement le fetch dans le Data Cache. Les requêtes correspondantes ultérieures peuvent réutiliser la réponse stockée.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Avec le comportement fetch par défaut et sans options, que se passe-t-il dans ce Server Component ?\n\n```\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/latest\");\n  return res.json();\n}\n```",
    "options": [
      "La réponse est mise en cache indéfiniment",
      "La requête s'exécute uniquement dans le navigateur",
      "Next.js crée automatiquement une route statique",
      "La réponse est récupérée au moment de la requête plutôt que stockée dans le Data Cache"
    ],
    "correctIndex": 3,
    "explanation": "Dans le modèle fetch standard de Next.js, un fetch sans options de cache n'est pas stocké dans le Data Cache. Des options explicites telles que force-cache ou next.revalidate activent la mise en cache.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Comment /catalog est-il servi après la première génération ?\napp/catalog/page.tsx\n\n```\nexport const revalidate = 300;\nexport default function Page() {\n  return <h1>Catalog</h1>;\n}\n```",
    "options": [
      "Il est servi depuis la sortie statique jusqu'à ce que l'intervalle de 300 secondes permette sa régénération",
      "Il n'est rendu qu'à chaque clic",
      "Il est toujours servi depuis l'Edge Runtime",
      "Il est converti en route API"
    ],
    "correctIndex": 0,
    "explanation": "L'export revalidate configure la régénération basée sur le temps. La page peut être servie statiquement et actualisée après l'intervalle.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Que renvoie ce Route Handler pour /old ?\napp/old/route.ts\n\n```\nimport { NextResponse } from \"next/server\";\nexport function GET(request) {\n  return NextResponse.redirect(new URL(\"/home\", request.url));\n}\n```",
    "options": [
      "Rend /home en conservant /old dans l'URL",
      "Une réponse de redirection vers /home",
      "Une réponse 404",
      "Un corps JSON contenant l'URL"
    ],
    "correctIndex": 1,
    "explanation": "NextResponse.redirect crée une réponse de redirection à partir de l'URL absolue. Le navigateur est envoyé vers /home.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Que reçoit une requête vers /source de ce gestionnaire ?\napp/source/route.ts\n\n```\nimport { NextResponse } from \"next/server\";\nexport function GET() {\n  return NextResponse.rewrite(new URL(\"/destination\", \"https://example.com\"));\n}\n```",
    "options": [
      "Une redirection permanente vers /destination",
      "Une réponse 404",
      "Le contenu de /destination tandis que l'URL reste /source",
      "Une réponse en texte brut"
    ],
    "correctIndex": 2,
    "explanation": "NextResponse.rewrite sert une autre route en interne. La barre d'adresse reste sur l'URL d'origine.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Vers quelle URL ce Link navigue-t-il ?\n\n```\nimport Link from \"next/link\";\nexport default function SearchLink() {\n  return <Link href={{ pathname: \"/search\", query: { q: \"next\" } }}>Search</Link>;\n}\n```",
    "options": [
      "/search",
      "/search/pathname/query",
      "/search/next",
      "/search?q=next"
    ],
    "correctIndex": 3,
    "explanation": "Un objet href de Link prend en charge les champs pathname et query. Next.js construit l'URL /search?q=next pour cette navigation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Que modifie scroll={false} dans ce Link ?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/reports\" scroll={false}>Reports</Link>;\n}\n```",
    "options": [
      "La navigation ne fait pas automatiquement défiler vers le haut",
      "Le lien ne peut pas être préchargé",
      "Le lien s'ouvre dans un nouvel onglet",
      "Le navigateur effectue un rechargement complet"
    ],
    "correctIndex": 0,
    "explanation": "Par défaut, Link défile vers le haut après la navigation. scroll défini à false préserve la position de défilement actuelle.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Que lit ce Client Component pour /search?q=next ?\n\n```\n\"use client\"\nimport { useSearchParams } from \"next/navigation\";\nexport default function Query() {\n  return <p>{useSearchParams().get(\"q\")}</p>;\n}\n```",
    "options": [
      "Le pathname actuel",
      "La valeur de requête next",
      "Les en-têtes de requête",
      "L'objet des paramètres de route"
    ],
    "correctIndex": 1,
    "explanation": "useSearchParams lit la chaîne de requête de l'URL dans les Client Components de l'App Router. Pour q=next, il renvoie next.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Pourquoi default.tsx est-il utile ici ?\napp/@modal/default.tsx\n\n```\nexport default function Default() {\n  return null;\n}\napp/@modal/(.)photo/[id]/page.tsx\nexport default function Photo() { return <dialog open>Photo</dialog>; }\n```",
    "options": [
      "Il définit le layout racine",
      "Il crée une route API catch-all",
      "Il fournit un secours pour le slot parallèle lors d'une navigation complète",
      "Il force une redirection pour chaque photo"
    ],
    "correctIndex": 2,
    "explanation": "Les slots de routes parallèles ont besoin de default.tsx car Next.js ne peut pas récupérer l'état du slot actif lors d'un chargement complet de page. Renvoyer null masque le slot.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Quelle expérience utilisateur cette route interceptante permet-elle ?\napp/feed/(.)photo/[id]/page.tsx\n\n```\nexport default function PhotoModal() {\n  return <dialog open>Photo</dialog>;\n}\n```",
    "options": [
      "Un rechargement complet de page à chaque clic sur une photo",
      "Un Route Handler qui renvoie du JSON",
      "Un export statique sans routes côté client",
      "Une modale par-dessus le feed lors d'une navigation côté client, tandis qu'une visite directe rend la page complète"
    ],
    "correctIndex": 3,
    "explanation": "La convention (.) intercepte une route de même niveau pendant la navigation côté client. Une visite directe de l'URL rend la route normale en pleine page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "linking"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Que rend /blog/hello ?\napp/blog/[slug]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```",
    "options": [
      "<h1>hello</h1>",
      "<h1>[slug]</h1>",
      "<h1>undefined</h1>",
      "Une page 404"
    ],
    "correctIndex": 0,
    "explanation": "Le segment [slug] capture hello dans l'URL. L'attente de params fournit slug égal à hello, donc le titre rend hello.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "server-components"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Quelles URL ce segment catch-all obligatoire couvre-t-il, et que vaut params.slug pour /shop seul ?\napp/shop/[...slug]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug.join(\"/\")}</p>;\n}\n```",
    "options": [
      "Uniquement /shop, avec slug undefined",
      "/shop/a/b mais pas /shop seul, car au moins un segment est requis",
      "N'importe quelle URL y compris /shop, avec slug comme tableau vide",
      "Aucune URL — [...slug] est invalide"
    ],
    "correctIndex": 1,
    "explanation": "Un catch-all obligatoire [...slug] requiert au moins un segment : /shop seul ne correspond donc pas à cette route. Pour /shop/a/b, slug vaut le tableau [\"a\", \"b\"].",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Quelle URL sert cette page ?\napp/(shop)/products/page.tsx\n\n```\nexport default function Products() {\n  return <h1>Products</h1>;\n}\n```",
    "options": [
      "/(shop)/products",
      "/shop/products",
      "/products",
      "/products/shop"
    ],
    "correctIndex": 2,
    "explanation": "Les groupes de routes entre parenthèses sont omis du chemin de l'URL. La page est servie à /products.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Que se passe-t-il ici lorsque le produit est absent ?\napp/products/[id]/page.tsx\n\n```\nimport { notFound } from \"next/navigation\";\nexport default function Page() {\n  notFound();\n}\n```",
    "options": [
      "Une page d'erreur 500",
      "Une page vide avec un statut 200",
      "Une redirection vers /products",
      "L'UI not-found la plus proche avec un statut 404"
    ],
    "correctIndex": 3,
    "explanation": "notFound déclenche l'UI not-found du segment. Les requêtes directes reçoivent une réponse 404.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Que fait POST /api/revalidate avec {\"tag\":\"posts\"} ?\napp/api/revalidate/route.ts\n\n```\nimport { revalidateTag } from \"next/cache\";\nexport async function POST(request) {\n  const tag = (await request.json()).tag;\n  revalidateTag(tag);\n  return Response.json({ ok: true });\n}\n```",
    "options": [
      "Invalide les données en cache étiquetées posts et renvoie du JSON",
      "Crée une nouvelle route à /posts",
      "Supprime le corps de la requête",
      "Redirige vers /api/posts"
    ],
    "correctIndex": 0,
    "explanation": "Le gestionnaire lit l'étiquette dans le corps JSON et appelle revalidateTag. Les données en cache correspondantes sont invalidées et le gestionnaire renvoie une réponse JSON.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Comment ces deux fetch sont-ils traités ?\napp/page.tsx\n\n```\nexport default async function Page() {\n  const cached = await fetch(\"https://api.example.com/a\", { cache: \"force-cache\" });\n  const fresh = await fetch(\"https://api.example.com/b\", { cache: \"no-store\" });\n  return <p>{cached.status} {fresh.status}</p>;\n}\n```",
    "options": [
      "Les deux sont mis en cache indéfiniment",
      "Le premier peut réutiliser des données en cache, le second récupère des données fraîches au moment de la requête",
      "Les deux sont ignorés pendant le rendu côté serveur",
      "Le premier s'exécute sur l'Edge Runtime et le second sur Node.js"
    ],
    "correctIndex": 1,
    "explanation": "force-cache inclut la première requête dans le cache. no-store exclut la seconde afin qu'elle récupère des données fraîches au moment de la requête.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Que exécute Next.js Proxy (anciennement middleware) avant quoi ?",
    "options": [
      "Il s'exécute uniquement après l'hydratation React dans le navigateur",
      "Il s'exécute avant la fin d'une requête et avant le rendu des routes",
      "Il s'exécute uniquement pendant next build et jamais par requête",
      "Il s'exécute uniquement dans les Route Handlers"
    ],
    "correctIndex": 1,
    "explanation": "Next.js Proxy s'exécute sur le serveur avant la fin d'une requête et avant le rendu des routes. Il peut rediriger, réécrire, ou modifier les en-têtes de requête et de réponse.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Quelle convention de fichier définit le code Next.js Proxy à la racine du projet ?",
    "options": [
      "proxy.ts ou proxy.js",
      "app/proxy.ts",
      "pages/api/proxy.ts",
      "instrumentation.ts"
    ],
    "correctIndex": 0,
    "explanation": "Next.js actuel utilise proxy.ts ou proxy.js à la racine du projet, ou dans src le cas échéant. La convention de fichier middleware est dépréciée et renommée proxy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Que permet de passer une Server Action à l'attribut action d'un formulaire dans Next.js ?",
    "options": [
      "Il convertit le formulaire en un fetch côté client sans code serveur",
      "Il force un rechargement complet de page à chaque soumission",
      "Il invoque l'action sur le serveur avec FormData lorsque le formulaire est soumis",
      "Il désactive l'amélioration progressive"
    ],
    "correctIndex": 2,
    "explanation": "React étend l'élément form pour qu'une Server Action Next.js puisse être utilisée comme action. Lors de la soumission, l'action s'exécute sur le serveur et reçoit FormData.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Quel argument une Server Action reçoit-elle automatiquement lorsqu'elle est utilisée comme action de formulaire dans Next.js ?",
    "options": [
      "Un objet URL",
      "Un objet Response",
      "Une chaîne contenant le chemin de la route",
      "Un objet FormData"
    ],
    "correctIndex": 3,
    "explanation": "Les actions de formulaire Next.js reçoivent automatiquement FormData depuis le formulaire soumis. L'action peut lire les champs nommés avec les méthodes de FormData.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Quelle API reçoit les erreurs de validation des Server Functions sous forme d'état renvoyé dans les formulaires Next.js ?",
    "options": [
      "L'API cookies",
      "useActionState avec l'action comme formAction",
      "L'API headers",
      "next/image avec placeholder blur"
    ],
    "correctIndex": 1,
    "explanation": "Le guide des formulaires Next.js utilise useActionState pour afficher les erreurs de validation renvoyées par une Server Function. L'action reçoit l'état précédent et les données du formulaire.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Dans Next.js, où cookies().set peut-il être appelé ?",
    "options": [
      "Uniquement dans un Server Component pendant le rendu",
      "Uniquement dans un Client Component après l'hydratation",
      "Dans une Server Function ou un Route Handler",
      "Uniquement dans un export metadata"
    ],
    "correctIndex": 2,
    "explanation": "Next.js permet d'écrire des cookies sortants dans les Server Functions et les Route Handlers. Les Server Components peuvent lire les cookies entrants mais ne peuvent pas les définir pendant le rendu.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions",
      "route-handlers"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Dans Next.js, que renvoie await cookies().get(\"theme\") ?",
    "options": [
      "Un objet avec les propriétés name et value du cookie",
      "La chaîne d'en-tête Set-Cookie brute",
      "Un objet Response",
      "Une promesse pour le store de cookies complet"
    ],
    "correctIndex": 0,
    "explanation": "L'appel await renvoie le store de cookies, et get renvoie un objet avec le nom et la valeur du cookie, ou undefined lorsqu'il est absent.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Quel type d'objet Next.js headers() renvoie-t-il dans un Server Component ?",
    "options": [
      "Une Map mutable qui peut définir les en-têtes de réponse",
      "L'objet Response sortant",
      "Le store de cookies",
      "Un objet Web Headers en lecture seule"
    ],
    "correctIndex": 3,
    "explanation": "Dans Next.js, headers() renvoie un objet Web Headers en lecture seule pour les en-têtes de requête entrants. Il ne peut ni définir ni supprimer d'en-têtes de réponse sortants.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Quel effet l'appel à headers() dans une page Next.js a-t-il sans Cache Components ?",
    "options": [
      "Il force un export statique",
      "Il inclut la route dans le rendu dynamique",
      "Il désactive le streaming pour toutes les routes",
      "Il met les en-têtes en cache indéfiniment"
    ],
    "correctIndex": 1,
    "explanation": "headers est une API de moment de requête. Sans Cache Components, son utilisation dans une page inclut la route dans le rendu dynamique.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "caching"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Quel export définit les métadonnées statiques d'une page ou d'un layout Next.js ?",
    "options": [
      "export default metadata = {...}",
      "export function getMetadata()",
      "export const metadata = {...}",
      "export const head = {}"
    ],
    "correctIndex": 2,
    "explanation": "Les métadonnées statiques se définissent en exportant un objet Metadata nommé metadata depuis un layout ou une page Next.js. Les métadonnées dynamiques utilisent plutôt generateMetadata.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Dans les métadonnées Next.js, que fournit metadataBase ?",
    "options": [
      "Une URL de base pour les champs relatifs tels que les images Open Graph et les URL canoniques",
      "Le domaine utilisé pour les cookies",
      "Le répertoire des assets publics",
      "Le chargeur de next/script"
    ],
    "correctIndex": 0,
    "explanation": "metadataBase fournit une URL de base pour les champs de métadonnées basés sur des URL dans le segment actuel et en dessous. Il permet aux images Open Graph et aux URL canoniques d'utiliser des chemins relatifs.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Que ajoute next/image par rapport à un élément img HTML dans Next.js ?",
    "options": [
      "Une réinitialisation CSS pour toutes les images",
      "Une navigation côté client entre les images",
      "Des Server Actions pour l'envoi d'images",
      "Le redimensionnement, les formats modernes, le chargement paresseux et la stabilité de mise en page"
    ],
    "correctIndex": 3,
    "explanation": "Le composant Image de Next.js optimise la taille, sert des formats modernes, charge les images paresseusement et aide à prévenir le décalage de mise en page.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Qu'est-ce qui est requis pour utiliser une URL distante comme src dans next/image avec le chargeur par défaut ?",
    "options": [
      "Ajouter l'image à app/not-found.tsx",
      "Configurer images.remotePatterns dans next.config.js",
      "Définir strategy=\"lazyOnload\"",
      "Utiliser metadataBase"
    ],
    "correctIndex": 1,
    "explanation": "Le chargeur d'images Next.js par défaut n'optimise que les hôtes distants autorisés. Les URL distantes doivent correspondre à images.remotePatterns dans next.config.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Que fait next/font avec les polices Google dans Next.js ?",
    "options": [
      "Elles se chargent toujours depuis un CDN Google à l'exécution",
      "Elles ne fonctionnent que dans les Client Components",
      "Elles sont auto-hébergées au moment du build et suppriment les requêtes du navigateur vers Google",
      "Elles désactivent le préchargement des polices"
    ],
    "correctIndex": 2,
    "explanation": "next/font inclut les polices Google comme assets statiques au moment du build. Le navigateur les récupère depuis l'origine de déploiement au lieu de demander Google à l'exécution.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Quelle option next/font expose une variable CSS générée pour le style dans Next.js ?",
    "options": [
      "variable",
      "strategy",
      "remotePatterns",
      "priority"
    ],
    "correctIndex": 0,
    "explanation": "L'option variable renvoie un nom de variable CSS généré par next/font. Elle peut être appliquée à la className d'un layout ou d'un élément.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Quelle est la stratégie par défaut de next/script dans Next.js ?",
    "options": [
      "beforeInteractive",
      "lazyOnload",
      "worker",
      "afterInteractive"
    ],
    "correctIndex": 3,
    "explanation": "Next.js charge les composants Script avec afterInteractive par défaut. Cela charge les scripts tôt, mais après le début de l'hydratation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Où un next/script beforeInteractive doit-il être placé dans l'App Router ?",
    "options": [
      "Dans n'importe quel Client Component",
      "Dans un layout racine",
      "Dans un Route Handler",
      "Dans un fichier not-found"
    ],
    "correctIndex": 1,
    "explanation": "Dans l'App Router, les scripts beforeInteractive doivent être placés dans un layout racine. Next.js les injecte dans le HTML initial pour toute l'application.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Dans l'App Router Next.js, où le CSS vraiment global doit-il généralement être importé ?",
    "options": [
      "Dans le fichier middleware/proxy",
      "Dans next.config.js",
      "Dans le layout racine",
      "Dans un Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "Next.js recommande d'importer les feuilles de style vraiment globales dans le layout racine afin qu'elles s'appliquent à toute l'application. Les styles globaux peuvent être importés ailleurs, mais les feuilles de style ne sont pas retirées lors de la navigation.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Que fournit l'import d'un fichier .module.css dans un composant de l'App Router ?",
    "options": [
      "Des noms de classes à portée locale via CSS Modules",
      "Des styles globaux appliqués à chaque route",
      "Des utilitaires Tailwind automatiques",
      "Une réinitialisation CSS injectée dans head"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers se terminant par .module.css sont traités comme des CSS Modules dans Next.js. Ils génèrent des noms de classes à portée locale pour éviter les collisions.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Que doit être un composant app/dashboard/error.tsx dans Next.js ?",
    "options": [
      "Un Route Handler",
      "Un module de Server Action",
      "Un fichier de métadonnées",
      "Un Client Component"
    ],
    "correctIndex": 3,
    "explanation": "Les fichiers error.tsx de Next.js sont des frontières d'erreur et doivent être des Client Components. Ils reçoivent l'erreur et une fonction de réessai.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Que fait la fonction de réessai dans un error.tsx Next.js ?",
    "options": [
      "Elle redirige vers la page d'accueil",
      "Elle tente de re-rendre le segment de route en échec",
      "Elle efface tous les cookies",
      "Elle reconstruit le bundle de production"
    ],
    "correctIndex": 1,
    "explanation": "La fonction de réessai d'une frontière d'erreur Next.js tente de récupérer en re-rendant le segment en échec. Elle n'effectue ni navigation ni reconstruction de l'application.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Que crée app/feed/loading.tsx dans Next.js ?",
    "options": [
      "Une page 404",
      "Une frontière d'erreur globale",
      "Une frontière Suspense avec une UI de chargement instantanée de secours",
      "Un cache d'assets statiques"
    ],
    "correctIndex": 2,
    "explanation": "Next.js enveloppe la page et les segments enfants dans une frontière Suspense à l'aide de loading.tsx. Son UI s'affiche immédiatement pendant la diffusion du contenu de la route.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Quelle UI reste interactive pendant le chargement d'un nouveau segment de route avec loading.tsx ?",
    "options": [
      "Les layouts partagés",
      "Les Route Handlers",
      "Les fichiers de métadonnées",
      "Les fonctions proxy"
    ],
    "correctIndex": 0,
    "explanation": "Next.js maintient les layouts partagés interactifs et rend la navigation interruptible pendant l'affichage de l'UI de chargement du nouveau segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "layouts"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Que fait l'appel à notFound() dans un segment de route Next.js ?",
    "options": [
      "Il change uniquement le titre de la page",
      "Il redirige vers la page de connexion",
      "Il lève une exception non gérée",
      "Il rend l'UI not-found la plus proche et envoie une 404 avant le début du streaming"
    ],
    "correctIndex": 3,
    "explanation": "notFound déclenche l'UI not-found la plus proche dans Next.js. Avant le début du streaming, Next.js renvoie un code de statut 404.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Dans l'App Router Next.js, quel fichier gère les URL non correspondantes pour toute l'application ?",
    "options": [
      "app/error.tsx",
      "app/not-found.tsx",
      "app/loading.tsx",
      "app/template.tsx"
    ],
    "correctIndex": 1,
    "explanation": "Le fichier racine app/not-found.tsx gère les URL non correspondantes dans toute l'application dans l'App Router. Il se rend aussi lorsque notFound est appelé sans fichier plus proche.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Quel outil de test Next.js est recommandé pour les tests end-to-end des parcours utilisateur dans un navigateur ?",
    "options": [
      "ESLint",
      "Le compilateur TypeScript",
      "Playwright",
      "next/image"
    ],
    "correctIndex": 2,
    "explanation": "Le guide de test Next.js cite Playwright pour les tests end-to-end dans un environnement de type navigateur. Cypress est aussi cité pour l'E2E et les tests de composants.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Quelle commande démarre un serveur Next.js proche de la production après next build pour les tests de performance ?",
    "options": [
      "next start",
      "next dev",
      "next lint",
      "next export"
    ],
    "correctIndex": 0,
    "explanation": "Après next build, next start sert le build de production en local. La checklist de production le recommande avant de mesurer les performances.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Quelle cible de déploiement prend en charge toutes les fonctionnalités Next.js en auto-hébergement ?",
    "options": [
      "Uniquement l'export statique",
      "Un hébergement réservé au navigateur",
      "Un CDN qui ne sert que des fichiers HTML",
      "Un serveur Node.js"
    ],
    "correctIndex": 3,
    "explanation": "Un serveur Node.js prend en charge toutes les fonctionnalités Next.js. Les déploiements Docker et les adapters vérifiés prennent aussi en charge l'ensemble complet selon la plateforme.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Quelle est une limitation de l'export statique Next.js ?",
    "options": [
      "Il ne peut pas servir de CSS",
      "Il ne prend pas en charge les fonctionnalités qui exigent un serveur",
      "Il ne peut pas inclure d'images",
      "Il désactive la sortie HTML"
    ],
    "correctIndex": 1,
    "explanation": "L'export statique Next.js produit des fichiers statiques hébergeables sur n'importe quel serveur web statique. Il ne prend pas en charge les fonctionnalités qui exigent un serveur.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Quelle optimisation de production Next.js est activée par défaut ?",
    "options": [
      "La désactivation de tout le cache",
      "Le forçage de rechargements complets de page",
      "Le code-splitting automatique par segment de route",
      "La suppression des métadonnées"
    ],
    "correctIndex": 2,
    "explanation": "Next.js divise automatiquement le code par segment de route et précharge les liens. Les Server Components et le pré-rendu sont aussi des optimisations automatiques.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Quel hook Next.js envoie les données Core Web Vitals depuis un Client Component ?",
    "options": [
      "useReportWebVitals",
      "useRouter",
      "useSearchParams",
      "useFormStatus"
    ],
    "correctIndex": 0,
    "explanation": "useReportWebVitals est un hook Next.js pour signaler les métriques Core Web Vitals aux outils d'analyse. Il doit être utilisé dans un Client Component.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Dans le cache Next.js, que fait revalidateTag ?",
    "options": [
      "Il définit un cookie de réponse",
      "Il minifie les bundles JavaScript",
      "Il crée un export statique",
      "Il invalide les données en cache associées à une étiquette"
    ],
    "correctIndex": 3,
    "explanation": "revalidateTag invalide les entrées de données en cache associées à une étiquette de cache. La requête suivante peut alors récupérer des données fraîches.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Quelle convention de fichier définit les points de terminaison API dans l'App Router Next.js ?",
    "options": [
      "api.ts",
      "route.ts",
      "server.js",
      "middleware.ts"
    ],
    "correctIndex": 1,
    "explanation": "Les Route Handlers de l'App Router se définissent dans des fichiers route.js ou route.ts. Ils utilisent les API Web Request et Response.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Que marque la directive use server dans un module Next.js ?",
    "options": [
      "Les hooks réservés au client",
      "Les fichiers CSS globaux",
      "Les Server Functions appelables depuis le code client",
      "Les fichiers d'images de métadonnées"
    ],
    "correctIndex": 2,
    "explanation": "La directive use server marque les fonctions destinées à s'exécuter sur le serveur. Next.js peut exposer ces Server Functions aux Client Components.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Quel champ next.config.js configure les noms d'hôtes d'images distantes autorisés dans Next.js ?",
    "options": [
      "images.remotePatterns",
      "image.domains",
      "fonts.remotePatterns",
      "scripts.allowedHosts"
    ],
    "correctIndex": 0,
    "explanation": "images.remotePatterns place sur liste blanche les motifs d'URL distantes pour l'optimiseur d'images Next.js. Les motifs doivent être aussi spécifiques que possible.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Que définit principalement le répertoire app dans un projet Next.js ?",
    "options": [
      "Uniquement les assets statiques",
      "Uniquement les tests",
      "Les variables d'environnement",
      "Les routes à l'aide de conventions de fichiers"
    ],
    "correctIndex": 3,
    "explanation": "Le répertoire app de Next.js définit les routes et l'UI via des fichiers spéciaux tels que page, layout, loading, error et route.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Dans l'App Router, quel fichier spécial enveloppe les routes imbriquées avec une UI partagée dans Next.js ?",
    "options": [
      "loading.tsx",
      "layout.tsx",
      "route.ts",
      "global-error.tsx"
    ],
    "correctIndex": 1,
    "explanation": "Un fichier layout.tsx définit une UI partagée pour un segment de route et ses enfants. Les layouts préservent l'état et restent interactifs pendant la navigation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Que fait un dossier nommé (marketing) dans l'App Router Next.js ?",
    "options": [
      "Une route dynamique",
      "Une route catch-all",
      "Un groupe de routes qui n'apparaît pas dans l'URL",
      "Un slot de route parallèle"
    ],
    "correctIndex": 2,
    "explanation": "Les parenthèses créent un groupe de routes dans Next.js. Le dossier organise les fichiers sans ajouter son nom au chemin de l'URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Que représente app/products/[id]/page.tsx dans Next.js ?",
    "options": [
      "Une route dynamique avec id disponible dans params",
      "Un fichier statique",
      "Une route catch-all",
      "Un groupe de routes"
    ],
    "correctIndex": 0,
    "explanation": "Les crochets définissent un segment dynamique dans l'App Router Next.js. La valeur id est disponible via la prop params.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Quelle convention Next.js correspond à plusieurs segments de chemin tels que /docs/a/b ?",
    "options": [
      "[slug]",
      "(slug)",
      "@slug",
      "[...slug]"
    ],
    "correctIndex": 3,
    "explanation": "Un segment catch-all utilise [...slug] dans Next.js. Il correspond à un ou plusieurs segments de chemin sous sa route.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Que représente un dossier @analytics dans l'App Router Next.js ?",
    "options": [
      "Un groupe de routes",
      "Un slot de route parallèle",
      "Une Server Action",
      "Une image de métadonnées"
    ],
    "correctIndex": 1,
    "explanation": "Un dossier préfixé par @ définit un slot de route parallèle dans Next.js. Le slot est transmis comme prop au layout parent.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Quelle convention de fichier Next.js active les routes interceptantes pour une navigation de type modale ?",
    "options": [
      "@slot",
      "error.tsx",
      "Le nommage de dossier (..)",
      "loader.js"
    ],
    "correctIndex": 2,
    "explanation": "Les routes interceptantes utilisent un nommage de segment tel que (..) pour charger une route depuis un autre niveau tout en préservant le contexte actuel, souvent pour des modales.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Où vivent couramment les redirections et réécritures pour les applications Next.js ?",
    "options": [
      "next.config.js",
      "app/error.tsx",
      "app/loading.tsx",
      "app/global.css"
    ],
    "correctIndex": 0,
    "explanation": "Les redirections et réécritures Next.js peuvent être déclarées dans next.config.js. Proxy peut aussi gérer la logique de routage au moment de la requête.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Quelle est une différence clé entre les Route Handlers de l'App Router et les API Routes du Pages Router dans Next.js ?",
    "options": [
      "Les Route Handlers vivent dans pages/api et les API Routes dans app/api",
      "Les deux n'utilisent que des helpers de requête et réponse de type Node",
      "Les API Routes se définissent avec des fichiers route.ts dans le répertoire app",
      "Les Route Handlers vivent sous app et utilisent les API Web Request et Response"
    ],
    "correctIndex": 3,
    "explanation": "Les Route Handlers de l'App Router utilisent des fichiers route.ts et les API Web Request et Response. Les API Routes du Pages Router vivent sous pages/api et utilisent les helpers de routes API de Next.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "api-routes"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Quel runtime est utilisé par défaut pour Proxy dans Next.js actuel ?",
    "options": [
      "Uniquement l'Edge runtime",
      "Node.js",
      "Le thread principal du navigateur",
      "Uniquement Deno deploy"
    ],
    "correctIndex": 1,
    "explanation": "Proxy de Next.js actuel utilise par défaut le runtime Node.js. Une option de configuration runtime dans un fichier Proxy n'est pas prise en charge.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "edge-runtime"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Que permet le streaming Next.js avec loading.tsx et Suspense ?",
    "options": [
      "Bloquer toute la réponse jusqu'à ce que chaque composant se termine",
      "Désactiver la navigation côté client",
      "Envoyer l'UI par morceaux à mesure que les données se résolvent",
      "Ne générer que du JSON"
    ],
    "correctIndex": 2,
    "explanation": "Le streaming permet à Next.js d'envoyer l'UI par morceaux à mesure que les données deviennent prêtes. loading.tsx et Suspense fournissent des secours pour le contenu différé.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Quel préfixe de variable d'environnement expose une valeur au code du navigateur dans Next.js ?",
    "options": [
      "NEXT_PUBLIC_",
      "CLIENT_",
      "BROWSER_",
      "PUBLIC_"
    ],
    "correctIndex": 0,
    "explanation": "Next.js intègre dans le bundle client les variables préfixées par NEXT_PUBLIC_. Les secrets ne doivent pas utiliser ce préfixe.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Que fournit le plugin TypeScript Next.js pour les fichiers de l'App Router ?",
    "options": [
      "L'hébergement serveur",
      "L'optimisation d'images",
      "Le chargement de scripts",
      "Les vérifications de types et l'autocomplétion pour les conventions de fichiers et props Next.js"
    ],
    "correctIndex": 3,
    "explanation": "Le plugin TypeScript intégré améliore la prise en charge par l'éditeur des conventions de fichiers Next.js et des props de route. Il aide à détecter tôt les erreurs de configuration et de types.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Quelle commande démarre le serveur de développement Next.js avec Fast Refresh ?",
    "options": [
      "next start",
      "next dev",
      "next build",
      "next export"
    ],
    "correctIndex": 1,
    "explanation": "next dev démarre le serveur de développement Next.js. Il fournit Fast Refresh et des diagnostics réservés au développement.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Quel répertoire contient les assets statiques publics servis depuis l'URL racine dans Next.js ?",
    "options": [
      "app",
      "pages",
      "public",
      "lib"
    ],
    "correctIndex": 2,
    "explanation": "Les fichiers du répertoire public de Next.js sont servis depuis l'URL de base. Ils peuvent être référencés avec des chemins commençant par une barre oblique.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Que se passe-t-il pour une requête /dashboard ?\n\n```\n// proxy.ts\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  return NextResponse.redirect(new URL(\"/login\", request.url));\n}\nexport const config = { matcher: \"/dashboard/:path*\" };\n```",
    "options": [
      "Proxy ne s'exécute pas pour les chemins /dashboard",
      "La réponse est réécrite vers /login sans changer l'URL",
      "La requête est redirigée vers /login",
      "Le build échoue car les matchers ne peuvent pas utiliser de chaînes"
    ],
    "correctIndex": 2,
    "explanation": "Le matcher cible /dashboard et ses chemins imbriqués. La fonction proxy renvoie une redirection NextResponse construite à partir de l'URL de requête.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Quelles requêtes ce matcher Next.js Proxy cible-t-il ?\n\n```\nexport const config = {\n  matcher: \"/((?!api|_next/static|_next/image).*)\",\n};\n```",
    "options": [
      "Tous les chemins sauf api et les chemins d'optimisation statique ou d'image Next.js",
      "Uniquement les routes API",
      "Uniquement les chemins d'optimisation d'images",
      "Aucun chemin car les matchers regex sont invalides"
    ],
    "correctIndex": 0,
    "explanation": "L'anticipation négative exclut les chemins api, _next/static et _next/image. Tous les autres chemins de requête correspondants invoquent Proxy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Que reçoit create lorsque ce formulaire Next.js est soumis ?\n\n```\nasync function create(formData) {\n  \"use server\";\n  await save(formData.get(\"title\"));\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" /></form>;\n}\n```",
    "options": [
      "Un objet NextRequest",
      "Une chaîne d'URL",
      "Un objet Response",
      "Un objet FormData"
    ],
    "correctIndex": 3,
    "explanation": "Une Server Action utilisée comme action de formulaire reçoit automatiquement FormData. L'action lit le champ title dans cet objet.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Pourquoi ce formulaire Next.js place-t-il l'UI en attente dans un composant séparé ?\n\n```\n\"use client\";\nimport { useFormStatus } from \"react-dom\";\nexport function Submit() {\n  const { pending } = useFormStatus();\n  return <button disabled={pending}>Save</button>;\n}\n```",
    "options": [
      "Les Server Actions ne peuvent pas être utilisées avec des formulaires",
      "useFormStatus lit le statut du formulaire parent le plus proche",
      "Le bouton doit être un Server Component",
      "L'état en attente est stocké dans les cookies"
    ],
    "correctIndex": 1,
    "explanation": "Dans le guide des formulaires Next.js, useFormStatus est placé dans un composant enfant imbriqué dans le formulaire. Il lit l'état en attente de ce formulaire parent.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Quelle signature createUser doit-il avoir pour ce formulaire Next.js ?\n\n```\n\"use client\";\nimport { useActionState } from \"react\";\nimport { createUser } from \"./actions\";\nexport function Signup() {\n  const [state, formAction] = useActionState(createUser, { message: \"\" });\n  return <form action={formAction}><p>{state.message}</p></form>;\n}\n```",
    "options": [
      "createUser(previousState, formData)",
      "createUser(request, response)",
      "createUser() sans arguments",
      "createUser(headers, cookies)"
    ],
    "correctIndex": 0,
    "explanation": "Lorsqu'une Server Function est passée à useActionState, elle reçoit d'abord l'état précédent puis FormData. Cela lui permet de renvoyer des messages de validation.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Que fait cette page Next.js lors d'une visite ?\n\n```\nimport { cookies } from \"next/headers\";\nexport default async function Page() {\n  const theme = (await cookies()).get(\"theme\")?.value;\n  return <p>{theme}</p>;\n}\n```",
    "options": [
      "Écrit un cookie theme pendant le rendu",
      "Lit un cookie depuis localStorage du navigateur",
      "Lit le cookie de requête entrant au moment de la requête",
      "Crée une page statique au moment du build avec la valeur du cookie"
    ],
    "correctIndex": 2,
    "explanation": "await cookies lit les cookies de la requête HTTP entrante au moment de la requête. La valeur est ensuite disponible pour le Server Component.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-components"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Où apparaît l'en-tête Set-Cookie de ce code Next.js ?\n\n```\n\"use server\";\nimport { cookies } from \"next/headers\";\nexport async function login() {\n  (await cookies()).set(\"session\", \"abc\", { httpOnly: true, path: \"/\" });\n}\n```",
    "options": [
      "Dans les métadonnées générées pour la route",
      "Dans la requête d'optimisation next/image",
      "Dans le bundle JavaScript",
      "Sur la réponse de la Server Action"
    ],
    "correctIndex": 3,
    "explanation": "cookies().set s'exécute dans une Server Action, donc Next.js émet l'en-tête Set-Cookie sur la réponse de cette action. Les cookies ne peuvent pas être définis pendant le rendu d'un Server Component.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Que renvoie h.get(\"x-region\") ici ?\n\n```\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const h = await headers();\n  return <p>{h.get(\"x-region\")}</p>;\n}\n```",
    "options": [
      "Un définisseur d'en-tête de réponse mutable",
      "La valeur de l'en-tête de requête entrant ou null",
      "Une réponse de Route Handler",
      "Le store de cookies"
    ],
    "correctIndex": 1,
    "explanation": "headers renvoie un objet Web Headers en lecture seule pour la requête entrante. get renvoie la valeur de l'en-tête sous forme de chaîne ou null lorsqu'elle est absente.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Comment un Server Component peut-il lire la valeur définie ici ?\n\n```\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  const h = new Headers(request.headers);\n  h.set(\"x-user\", \"42\");\n  return NextResponse.next({ request: { headers: h } });\n}\n```",
    "options": [
      "Avec (await headers()).get(\"x-user\") dans le Server Component",
      "Avec cookies().set(\"x-user\", \"42\") dans la page",
      "Avec metadataBase",
      "Avec next/font"
    ],
    "correctIndex": 0,
    "explanation": "NextResponse.next avec des en-têtes de requête rend l'en-tête modifié disponible en amont. Un Server Component peut ensuite le lire avec headers().",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Quel titre une page enfant avec pour titre \"Blog\" rend-elle ?\n\n```\nexport const metadata = {\n  title: { default: \"Acme\", template: \"%s | Acme\" },\n};\nexport default function Layout({ children }) { return children; }\n```",
    "options": [
      "Acme",
      "Blog",
      "Blog | Acme",
      "Acme | Blog"
    ],
    "correctIndex": 2,
    "explanation": "title.template s'applique aux segments de route enfants, et %s est remplacé par le titre enfant. Le résultat est Blog | Acme.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Quel titre est généré pour /posts/hello ?\n\n```\nexport async function generateMetadata({ params }) {\n  const { slug } = await params;\n  return { title: slug.toUpperCase() };\n}\nexport default function Page() { return null; }\n```",
    "options": [
      "posts/hello",
      "Hello",
      "Untitled",
      "HELLO"
    ],
    "correctIndex": 3,
    "explanation": "Le slug du segment dynamique vaut hello pour /posts/hello. generateMetadata attend params et renvoie la valeur en majuscules comme titre.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "dynamic-routes"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Quelle URL est émise pour og:image ?\n\n```\nexport const metadata = {\n  metadataBase: new URL(\"https://acme.com\"),\n  openGraph: { images: \"/og.png\" },\n};\n```",
    "options": [
      "/og.png",
      "https://acme.com/og.png",
      "https://og.png",
      "https://acme.com"
    ],
    "correctIndex": 1,
    "explanation": "metadataBase est combiné avec le chemin relatif de l'image Open Graph. Next.js émet https://acme.com/og.png pour og:image.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Quelle erreur se produit si cdn.example.com n'est pas configuré ?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"https://cdn.example.com/a.png\" alt=\"A\" width={400} height={300} />;\n}\n```",
    "options": [
      "Next.js rejette le nom d'hôte car images.remotePatterns ne l'autorise pas",
      "L'image est servie sans optimisation automatiquement",
      "Next.js la traite comme une image locale",
      "Le build échoue car alt doit être vide"
    ],
    "correctIndex": 0,
    "explanation": "Le chargeur d'images Next.js par défaut exige que les hôtes distants correspondent à images.remotePatterns. Un nom d'hôte non listé est rejeté.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Pourquoi le parent doit-il être positionné dans cette mise en page d'image Next.js ?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <div style={{ position: \"relative\", width: 300, height: 200 }}>\n    <Image src=\"/hero.png\" alt=\"Hero\" fill />\n  </div>;\n}\n```",
    "options": [
      "fill désactive l'optimisation d'image",
      "fill convertit l'image en arrière-plan CSS",
      "fill positionne l'image en absolu dans un parent dimensionné",
      "fill ne fonctionne qu'avec des images distantes"
    ],
    "correctIndex": 2,
    "explanation": "La prop fill fait se positionner l'image Next.js en absolu dans son parent. Le parent a besoin d'une taille et d'un contexte de position pour une mise en page correcte.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Depuis où le navigateur charge-t-il les fichiers de police dans ce layout Next.js ?\n\n```\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"], variable: \"--font-inter\" });\nexport default function Layout({ children }) {\n  return <html className={inter.variable}><body>{children}</body></html>;\n}\n```",
    "options": [
      "Toujours depuis fonts.googleapis.com à l'exécution",
      "Depuis un script inline non optimisé",
      "Depuis le dossier public uniquement en CSS brut",
      "Depuis l'origine de déploiement car next/font les auto-héberge"
    ],
    "correctIndex": 3,
    "explanation": "next/font/google télécharge et auto-héberge les fichiers de police au moment du build. Le navigateur les demande depuis la même origine que l'application déployée.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Que fournit brand.className ici ?\n\n```\nimport localFont from \"next/font/local\";\nconst brand = localFont({ src: \"./Brand.woff2\", display: \"swap\" });\nexport default function Layout({ children }) {\n  return <main className={brand.className}>{children}</main>;\n}\n```",
    "options": [
      "Un chemin vers un Route Handler",
      "Une classe générée qui applique la face de police optimisée",
      "Un objet de module CSS",
      "Un titre de métadonnées"
    ],
    "correctIndex": 1,
    "explanation": "next/font/local renvoie une className générée qui applique la face de police optimisée et ses métriques. L'appliquer à un élément limite la police à ce sous-arbre.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Quand ce Script Next.js se charge-t-il ?\n\n```\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/a.js\" strategy=\"lazyOnload\" />;\n}\n```",
    "options": [
      "Pendant le temps mort du navigateur après le chargement des ressources de la page",
      "Avant tout code Next.js",
      "Uniquement après un événement de clic",
      "Uniquement pendant le rendu côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "lazyOnload injecte le script pendant le temps mort du navigateur après le chargement des ressources. Il est destiné aux scripts d'arrière-plan de faible priorité.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Pourquoi onLoad est-il valide dans cette page Next.js ?\n\n```\n\"use client\";\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"/sdk.js\" onLoad={() => console.log(\"ready\")} />;\n}\n```",
    "options": [
      "onLoad fonctionne par défaut dans les Server Components",
      "onLoad fonctionne avec les scripts beforeInteractive",
      "Le composant est un Client Component et la stratégie n'est pas beforeInteractive",
      "onLoad est réservé à next/image"
    ],
    "correctIndex": 2,
    "explanation": "onLoad exige un Client Component et ne peut pas être utilisé avec beforeInteractive. Cette page est marquée use client et utilise la stratégie par défaut afterInteractive.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Qu'est-ce que styles.card dans ce composant Next.js ?\n\n```\nimport styles from \"./card.module.css\";\nexport default function Card() {\n  return <section className={styles.card}>Card</section>;\n}\n```",
    "options": [
      "Un nom de feuille de style globale",
      "Un runtime CSS-in-JS",
      "Un preset Tailwind",
      "Un nom de classe généré à portée locale"
    ],
    "correctIndex": 3,
    "explanation": "Next.js traite les fichiers .module.css comme des CSS Modules. styles.card est le nom de classe généré limité à ce module.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Quel est l'effet de ce layout de l'App Router ?\n\n```\nimport \"./globals.css\";\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}\n```",
    "options": [
      "Les styles sont limités au composant layout",
      "Les styles globaux s'appliquent à chaque route sous le layout racine",
      "La feuille de style est traitée comme un CSS Module",
      "Next.js ignore le CSS pendant le build de production"
    ],
    "correctIndex": 1,
    "explanation": "Importer une feuille de style globale dans le layout racine l'applique à chaque route sous ce layout. C'est l'emplacement recommandé pour le CSS vraiment global.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Que fait ce fichier Next.js lorsqu'il est placé à app/dashboard/error.tsx ?\n\n```\n\"use client\";\nexport default function Error({ error, retry }) {\n  return <button onClick={() => retry()}>Retry</button>;\n}\n```",
    "options": [
      "Intercepte les erreurs non gérées dans les enfants du segment dashboard et propose un réessai",
      "Gère toutes les réponses 404 de l'application",
      "Remplace uniquement le layout racine",
      "S'exécute avant chaque requête comme proxy"
    ],
    "correctIndex": 0,
    "explanation": "Un fichier error.tsx est une frontière d'erreur Client Component pour son segment de route. Les erreurs non gérées dans les composants enfants rendent son UI de secours.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Pourquoi ce global-error.tsx inclut-il les balises html et body ?\n\n```\n\"use client\";\nexport default function GlobalError({ retry }) {\n  return <html><body><button onClick={() => retry()}>Retry</button></body></html>;\n}\n```",
    "options": [
      "Les erreurs globales sont rendues comme des Route Handlers",
      "Next.js exige les balises html uniquement pour les CSS Modules",
      "Il remplace le layout racine lorsqu'une erreur racine se produit",
      "C'est requis pour la génération des métadonnées"
    ],
    "correctIndex": 2,
    "explanation": "global-error.tsx remplace le layout racine ou le template lors d'une erreur au niveau racine. Il doit définir ses propres balises html et body.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Que fournit app/feed/loading.tsx avec ce contenu ?\n\n```\nexport default function Loading() {\n  return <p>Loading feed...</p>;\n}\n```",
    "options": [
      "Une page 404 personnalisée pour feed",
      "Une frontière d'erreur globale",
      "Une réponse de Route Handler",
      "Une UI de secours instantanée enveloppée dans une frontière Suspense"
    ],
    "correctIndex": 3,
    "explanation": "Next.js enveloppe automatiquement la page feed et ses descendants dans une frontière Suspense. Le paragraphe renvoyé est l'UI de secours instantanée.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Que se passe-t-il lors de la première navigation vers /feed lorsque app/feed/loading.tsx existe ?\n\n```\nexport default async function Page() {\n  const data = await fetchData();\n  return <p>{data}</p>;\n}\n```",
    "options": [
      "Next.js attend toutes les données avant d'envoyer tout HTML",
      "La réponse démarre avec 200 et diffuse d'abord le secours",
      "La route est toujours exportée statiquement",
      "La requête est redirigée vers /loading"
    ],
    "correctIndex": 1,
    "explanation": "Le secours loading.tsx démarre le flux, donc la réponse commence avec le statut 200. Le contenu de la page est diffusé et inséré lorsqu'il est prêt.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Que rend /posts/old ?\n\n```\nimport { notFound } from \"next/navigation\";\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  if (slug === \"old\") notFound();\n  return <p>{slug}</p>;\n}\n```",
    "options": [
      "L'UI not-found la plus proche avec une 404 avant le début du streaming",
      "Le composant error.tsx par défaut",
      "Une redirection vers /posts",
      "Une page vide avec le statut 200"
    ],
    "correctIndex": 0,
    "explanation": "notFound arrête le rendu de la route et rend l'UI not-found la plus proche. Avant le début du streaming, Next.js renvoie un statut 404.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Quel fichier gère une URL ne correspondant à aucune route lorsque globalNotFound est activé ?\n\n```\n// next.config.js\nmodule.exports = { experimental: { globalNotFound: true } };\n// app/global-not-found.tsx\nexport default function GlobalNotFound() {\n  return <html><body><h1>404</h1></body></html>;\n}\n```",
    "options": [
      "app/error.tsx",
      "app/loading.tsx",
      "app/global-not-found.tsx",
      "app/template.tsx"
    ],
    "correctIndex": 2,
    "explanation": "Avec l'option expérimentale globalNotFound activée, app/global-not-found.tsx gère les routes non correspondantes. Il renvoie un document complet.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "next-config"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Que fait cette configuration de test Next.js ?\n\n```\nimport { defineConfig } from \"@playwright/test\";\nexport default defineConfig({\n  webServer: { command: \"npm run start\", url: \"http://localhost:3000\" },\n  use: { baseURL: \"http://localhost:3000\" },\n});\n```",
    "options": [
      "Exécute uniquement next build",
      "Désactive toute navigation côté client",
      "Configure images.remotePatterns",
      "Démarre un serveur de production pour les tests end-to-end Playwright"
    ],
    "correctIndex": 3,
    "explanation": "La commande webServer démarre l'application Next.js construite avant l'exécution de Playwright. Le baseURL cible ensuite ce serveur local de production.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Qu'est-ce que cet utilitaire de test Next.js vérifie ?\n\n```\nimport { unstable_doesMiddlewareMatch } from \"next/experimental/testing/server\";\nexpect(unstable_doesMiddlewareMatch({ config, nextConfig, url: \"/test\" })).toEqual(false);\n```",
    "options": [
      "Que /test est exporté statiquement",
      "Que Proxy ne s'exécute pas pour /test avec la configuration donnée",
      "Que les métadonnées sont diffusées",
      "Que les cookies sont chiffrés"
    ],
    "correctIndex": 1,
    "explanation": "unstable_doesMiddlewareMatch vérifie si Proxy s'exécuterait pour une URL selon la configuration donnée. L'assertion attend aucune correspondance pour /test.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "middleware"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Quelles commandes produisent et servent un build Next.js de production ici ?\n{\n\n```\n  \"scripts\": {\n    \"build\": \"next build\",\n    \"start\": \"next start\"\n  }\n}\n```",
    "options": [
      "npm run build puis npm run start",
      "Uniquement npm run dev",
      "npm run lint puis npm run test",
      "Uniquement next export"
    ],
    "correctIndex": 0,
    "explanation": "Le script build exécute next build, et le script start sert le résultat avec next start. C'est le flux de déploiement Node.js standard.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Que signifie output export pour le déploiement ?\n\n```\n// next.config.js\nmodule.exports = { output: \"export\" };\n// next build emits out/\n```",
    "options": [
      "Il exige un serveur Node.js pour chaque route",
      "Il active toutes les fonctionnalités Next.js réservées au serveur",
      "Il produit des fichiers statiques mais abandonne les fonctionnalités qui exigent un serveur",
      "Il ne construit que les routes API"
    ],
    "correctIndex": 2,
    "explanation": "output export produit un répertoire out statique pour n'importe quel serveur web statique. Les fonctionnalités nécessitant un serveur Next.js ne sont pas prises en charge.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "À quoi sert ce composant Next.js ?\n\n```\n\"use client\";\nimport { useReportWebVitals } from \"next/web-vitals\";\nexport function Vitals() {\n  useReportWebVitals((metric) => console.log(metric.name, metric.value));\n  return null;\n}\n```",
    "options": [
      "Précharger les routes",
      "Définir des cookies",
      "Générer des métadonnées",
      "Signaler les métriques Core Web Vitals aux outils d'analyse"
    ],
    "correctIndex": 3,
    "explanation": "useReportWebVitals signale les Core Web Vitals depuis le client. La checklist de production le recommande pour collecter des données de performance réelles.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Que fait priority sur ce next/image ?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" alt=\"Hero\" width={800} height={400} priority />;\n}\n```",
    "options": [
      "Désactive l'optimisation pour cette image",
      "Précharge l'image comme ressource de haute priorité",
      "Rend l'image uniquement en chargement paresseux",
      "Transforme l'image en image d'arrière-plan"
    ],
    "correctIndex": 1,
    "explanation": "priority demande à Next.js de précharger l'image au lieu de la charger paresseusement. Elle est destinée aux images importantes au-dessus de la ligne de flottaison.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "À quelle fréquence cette page Next.js peut-elle être régénérée ?\n\n```\nexport const revalidate = 60;\nexport default async function Page() {\n  return <p>Items</p>;\n}\n```",
    "options": [
      "Au plus une fois toutes les 60 secondes",
      "Uniquement au moment du build et jamais ensuite",
      "À chaque requête sans cache",
      "Uniquement lorsque les cookies changent"
    ],
    "correctIndex": 0,
    "explanation": "Un intervalle revalidate de 60 permet à la page d'être régénérée au plus une fois toutes les 60 secondes. La première requête après la fenêtre déclenche la régénération.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Où ce gestionnaire Next.js doit-il être placé pour servir /api/health ?\n\n```\nimport { NextResponse } from \"next/server\";\nexport async function GET() {\n  return NextResponse.json({ ok: true });\n}\n```",
    "options": [
      "app/api/health/page.tsx",
      "pages/health.js",
      "app/api/health/route.ts",
      "app/health/route.js"
    ],
    "correctIndex": 2,
    "explanation": "Un fichier route.ts à app/api/health/route.ts correspond à /api/health. L'export GET gère les requêtes GET avec les API Web Response.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Comment un formulaire client invoque-t-il cette action Next.js ?\n\n```\n\"use server\";\nexport async function updateName(formData) {\n  await db.update(formData.get(\"name\"));\n}\n```",
    "options": [
      "En l'appelant dans useEffect au montage",
      "En l'ajoutant aux métadonnées",
      "En la plaçant dans globals.css",
      "En passant la fonction importée à l'action du formulaire"
    ],
    "correctIndex": 3,
    "explanation": "Un formulaire client invoque une Server Action Next.js en passant la fonction importée à sa prop action. Le FormData soumis est transmis à l'action.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Quelle valeur sera exposée au code du navigateur dans cette page Next.js ?\n\n```\nexport default function Page() {\n  return <p>{process.env.NEXT_PUBLIC_API_URL}</p>;\n}\n```",
    "options": [
      "Uniquement les variables d'environnement sans préfixe",
      "La variable NEXT_PUBLIC_",
      "Uniquement les variables secrètes côté serveur",
      "Aucune variable d'environnement"
    ],
    "correctIndex": 1,
    "explanation": "Next.js intègre les variables NEXT_PUBLIC_ dans le bundle du navigateur. Les secrets côté serveur ne doivent pas utiliser ce préfixe.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Que permet cette configuration next.config.js ?\n\n```\nmodule.exports = {\n  images: {\n    remotePatterns: [{ protocol: \"https\", hostname: \"cdn.example.com\" }],\n  },\n};\n```",
    "options": [
      "Optimiser les images distantes depuis cdn.example.com avec next/image",
      "Charger les polices Google depuis cet hôte",
      "Autoriser les scripts depuis cet hôte",
      "Rediriger toutes les requêtes vers cet hôte"
    ],
    "correctIndex": 0,
    "explanation": "images.remotePatterns place l'hôte distant sur liste blanche pour l'optimiseur d'images Next.js. Les valeurs src correspondantes peuvent ensuite être utilisées avec next/image.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Pourquoi ce layout racine Next.js doit-il inclure les balises html et body ?\n\n```\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}\n```",
    "options": [
      "Parce que c'est un Client Component",
      "Parce qu'il définit un Route Handler",
      "Parce que le layout racine définit la coquille du document de l'application",
      "Parce qu'il active les CSS Modules"
    ],
    "correctIndex": 2,
    "explanation": "Le layout racine Next.js définit la coquille du document de l'application. Il doit inclure les balises html et body.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "app-router"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Que rend app/blog/[slug]/page.tsx pour /blog/hello ?\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```",
    "options": [
      "Une erreur car params ne sont des chaînes que dans le Pages Router",
      "Le texte littéral [slug]",
      "Une page 404",
      "Un h1 contenant hello"
    ],
    "correctIndex": 3,
    "explanation": "La valeur du segment dynamique hello est disponible comme params.slug. La page rend un h1 contenant cette valeur.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Quelle URL app/(marketing)/about/page.tsx crée-t-il ?\n\n```\n// File path: app/(marketing)/about/page.tsx\nexport default function Page() { return <p>About</p>; }\n```",
    "options": [
      "/(marketing)/about",
      "/about",
      "/marketing/about",
      "/about/marketing"
    ],
    "correctIndex": 1,
    "explanation": "Le dossier entre parenthèses est un groupe de routes et ne contribue pas à l'URL. La route résultante est /about.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Quelle prop reçoit @analytics dans ce layout Next.js ?\n\n```\n// app/dashboard/@analytics/page.tsx\nexport default function Analytics() { return <p>Analytics</p>; }\n// app/dashboard/layout.tsx\nexport default function Layout({ children, analytics }) { return children; }\n```",
    "options": [
      "La prop analytics dans le layout du dashboard",
      "Un cookie nommé analytics",
      "Un champ de métadonnées",
      "Un groupe de routes nommé analytics"
    ],
    "correctIndex": 0,
    "explanation": "Les slots de routes parallèles sont transmis au layout parent comme props en utilisant le nom du dossier sans @. Le slot @analytics devient analytics.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Que fait ce dossier de l'App Router Next.js ?\n\n```\n// File path: app/feed/(..)photo/[id]/page.tsx\nexport default function Page() { return <p>Modal photo</p>; }\n```",
    "options": [
      "Crée un groupe de routes nommé photo",
      "Crée un slot de route parallèle",
      "Intercepte la navigation vers la route photo sœur depuis feed",
      "Désactive le routage pour les pages photo"
    ],
    "correctIndex": 2,
    "explanation": "Le segment (..) est une convention de route interceptante. Il intercepte la navigation vers une route sœur afin que l'UI puisse se rendre dans le contexte actuel.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Que fait cette configuration Next.js pour /old ?\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\n  },\n};\n```",
    "options": [
      "Réécrit le contenu de /new à /old avec le statut 200",
      "Lève une 404",
      "Définit uniquement un cookie",
      "Redirige définitivement vers /new"
    ],
    "correctIndex": 3,
    "explanation": "permanent à true en fait une redirection permanente dans Next.js. Les requêtes vers /old redirigent vers /new.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Que signifie revalidate 3600 dans cette page Next.js ?\n\n```\nexport const revalidate = 3600;\nexport default function Page() {\n  return <p>Static content</p>;\n}\n```",
    "options": [
      "La page est rendue à chaque requête sans cache",
      "La page générée statiquement peut être revalidée environ toutes les heures",
      "La page expire après 3600 requêtes",
      "La page n'est générée qu'en développement"
    ],
    "correctIndex": 1,
    "explanation": "La configuration de segment revalidate définit un intervalle de régénération basé sur le temps en secondes. 3600 secondes valent environ une heure.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Que diffuse cette page de l'App Router ?\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading...</p>}><Followers /></Suspense>;\n}\n```",
    "options": [
      "D'abord le HTML de secours, puis le contenu de Followers lorsqu'il est prêt",
      "Uniquement du JSON",
      "Une redirection pleine page",
      "Une réponse de Server Action"
    ],
    "correctIndex": 0,
    "explanation": "Suspense permet à l'App Router de diffuser d'abord le secours et de le remplacer par le contenu du composant asynchrone lorsqu'il se résout.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Que modifie cette configuration de segment de route dans Next.js ?\n\n```\nexport const runtime = \"edge\";\nexport default function Page() {\n  return <p>Edge</p>;\n}\n```",
    "options": [
      "Elle transforme la page en asset statique",
      "Elle désactive tout rendu",
      "Elle sélectionne l'Edge runtime pour la route",
      "Elle redirige vers un CDN edge externe"
    ],
    "correctIndex": 2,
    "explanation": "La configuration de segment runtime sélectionne l'Edge runtime pour une route Next.js. La route s'exécute alors dans ce runtime lorsqu'il est pris en charge.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Pourquoi ce flux de test Next.js utilise-t-il build et start ?\nnpm run build\nnpm run start\n\n```\n// then run Playwright against http://localhost:3000\n```",
    "options": [
      "Parce que next start compile à chaque requête",
      "Parce que Playwright ne peut pas s'exécuter contre localhost",
      "Parce que next build ne crée que des source maps",
      "Parce qu'il teste le build de production dans un serveur proche de la production"
    ],
    "correctIndex": 3,
    "explanation": "next build crée la sortie de production et next start la sert en local. L'exécution de tests end-to-end contre ce serveur vérifie un comportement proche de la production.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Quelle capacité ce dispositif de déploiement fournit-il ?\n\n```\n// package.json scripts\n\"build\": \"next build\",\n\"start\": \"next start\"\n// provider runs npm run start\n```",
    "options": [
      "Uniquement un hébergement HTML statique",
      "Un serveur Node.js qui prend en charge toutes les fonctionnalités Next.js",
      "Uniquement les API Routes du Pages Router",
      "Aucun rendu côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "next build et next start sont les scripts standard pour déployer Next.js sur un serveur Node.js. Cette cible prend en charge toutes les fonctionnalités Next.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Que permet cette configuration Next.js ?\n\n```\nconst withBundleAnalyzer = require(\"@next/bundle-analyzer\")({\n  enabled: process.env.ANALYZE === \"true\",\n});\nmodule.exports = withBundleAnalyzer({});\n```",
    "options": [
      "L'analyse du bundle lorsque ANALYZE vaut true",
      "L'optimisation d'images automatique",
      "Le préchargement de routes",
      "Les CSS Modules"
    ],
    "correctIndex": 0,
    "explanation": "La checklist de production recommande @next/bundle-analyzer pour inspecter la taille du bundle JavaScript. Ici, il ne s'exécute que lorsque ANALYZE vaut true.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Quelles optimisations Next.js sont utilisées ici ?\n\n```\nimport Image from \"next/image\";\nimport Script from \"next/script\";\nexport default function Page() {\n  return <>\n    <Image src=\"/a.png\" alt=\"A\" width={200} height={100} />\n    <Script src=\"/a.js\" strategy=\"afterInteractive\" />\n  </>;\n}\n```",
    "options": [
      "Uniquement l'export statique et le CSS côté client",
      "Uniquement les Server Actions et les cookies",
      "Des images optimisées et des scripts tiers différés",
      "Uniquement le streaming de métadonnées et l'ISR"
    ],
    "correctIndex": 2,
    "explanation": "next/image optimise l'image et prévient le décalage de mise en page. next/script avec afterInteractive charge le script après le début de l'hydratation.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images",
      "scripts"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Quel bundler alimente le serveur de développement dans les versions récentes de Next.js lorsqu’aucun flag de bundler n’est passé ?",
    "options": [
      "Webpack seul, sans autre option en développement",
      "Turbopack",
      "Parcel exécuté comme un processus séparé",
      "Browserify injecté par React"
    ],
    "correctIndex": 1,
    "explanation": "Les versions récentes de Next.js utilisent Turbopack pour `next dev` par défaut, tandis que les builds de production utilisent toujours le bundler de production sauf si Turbopack est activé explicitement. Il met l’accent sur un démarrage rapide et une recompilation incrémentale pendant le développement.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "project-structure"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Un projet utilise un répertoire `src`. Où vivent ses dossiers de route de l’App Router ?",
    "options": [
      "Uniquement sous `src/pages`",
      "Sous un dossier `routes` à la racine",
      "Sous `src/app`",
      "Directement à côté de `node_modules`"
    ],
    "correctIndex": 2,
    "explanation": "Lorsque le répertoire `src` est présent, Next.js cherche l’App Router dans `src/app` et le Pages Router dans `src/pages`. L’imbrication des dossiers sous `app` définit ensuite les routes.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Dans l’App Router, quels fichiers transforment un dossier en route publique ?",
    "options": [
      "N’importe quel fichier `.tsx` placé dans le dossier",
      "Uniquement les fichiers nommés `layout.tsx`",
      "Uniquement les fichiers nommés `index.tsx`",
      "Les fichiers `page` ou `route` tels que `page.tsx` et `route.ts`"
    ],
    "correctIndex": 3,
    "explanation": "Un fichier `page` rend un segment publiquement accessible, et un fichier `route` crée un Route Handler. Les autres fichiers de `app`, tels que les composants ou les utilitaires, sont colocalisés sans créer de routes à eux seuls.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "routing"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Comment le Pages Router décide-t-il de l’URL de `pages/blog/index.tsx` et de `pages/index.tsx` ?",
    "options": [
      "Ils deviennent respectivement `/blog` et `/`",
      "Ils deviennent `/blog/index` et `/index`",
      "Ils restent masqués jusqu’à être liés depuis un layout",
      "Ils deviennent tous deux `/` et entrent en conflit"
    ],
    "correctIndex": 0,
    "explanation": "Dans le Pages Router, un fichier `index` correspond au chemin de son dossier, donc `pages/index.tsx` est `/` et `pages/blog/index.tsx` est `/blog`. Les chemins de fichiers sous `pages` forment la table des routes.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Où s’exécute le code de `next.config.js` ?",
    "options": [
      "Uniquement dans le navigateur après l’hydratation",
      "Dans Node.js au démarrage du serveur ou lors d’un build",
      "Uniquement dans l’Edge Middleware",
      "Uniquement dans les Client Components"
    ],
    "correctIndex": 1,
    "explanation": "Next.js charge `next.config.js` dans Node.js au build et au démarrage du serveur, ce qui lui permet d’y lire des variables d’environnement et de calculer des options. Ses valeurs ne sont pas réévaluées dans le navigateur.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Que change `trailingSlash: true` dans une application Next.js ?",
    "options": [
      "Il ajoute un slash au corps de chaque requête API",
      "Il supprime le slash avant les extensions de fichier dans `public`",
      "Il fait se terminer les URL de route par un slash final, en redirigeant celles qui n’en ont pas",
      "Il désactive les redirections de slash final"
    ],
    "correctIndex": 2,
    "explanation": "Avec `trailingSlash: true`, Next.js redirige les chemins tels que `/about` vers `/about/` afin que les URL se terminent de façon cohérente par un slash. La valeur par défaut `false` redirige `/about/` vers `/about`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "routing"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Quel fichier d’environnement a la priorité de chargement la plus élevée pour une variable pendant `next dev` ?",
    "options": [
      "`.env`",
      "`.env.production.local`",
      "`.env.development`",
      "Une variable déjà présente dans l’environnement du shell, puis `.env.development.local`"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs déjà présentes dans l’environnement du shell ne sont pas écrasées, et Next.js charge `.env.development.local` avant `.env.development` et `.env` en développement. Les fichiers spécifiques à la production sont ignorés en développement.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "configuration"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "À quoi sert le fichier généré `next-env.d.ts` dans un projet Next.js TypeScript ?",
    "options": [
      "Il contient des références de types générées pour Next.js et doit être committé, sans être édité à la main",
      "Il remplace entièrement `tsconfig.json`",
      "Il stocke toutes les variables d’environnement en clair",
      "Il compile les composants en JavaScript simple"
    ],
    "correctIndex": 0,
    "explanation": "Next.js génère `next-env.d.ts` avec des références telles que les types de route et les déclarations de modules d’images, et son en-tête avertit de ne pas l’éditer. Les réglages du compilateur TypeScript restent dans `tsconfig.json`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Dans l’App Router, qu’est-ce qu’un segment de route ?",
    "options": [
      "Un seul paramètre de chaîne de requête",
      "Un dossier de `app` qui contribue une partie du chemin d’URL",
      "Un fragment React renvoyé par une page",
      "Un élément `<section>` dans un layout"
    ],
    "correctIndex": 1,
    "explanation": "Chaque dossier sous `app` est un segment du chemin d’URL et peut contenir son propre `layout`, `page`, `loading` et d’autres fichiers spéciaux. Les dossiers imbriqués construisent des chemins plus longs.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Comment un layout imbriqué reçoit-il la page et les segments enfants qu’il enveloppe ?",
    "options": [
      "Via l’import d’un singleton de routeur",
      "Via une variable CSS globale",
      "Via sa prop `children` de React",
      "Via `document.querySelector`"
    ],
    "correctIndex": 2,
    "explanation": "Next.js rend les segments imbriqués dans le layout parent et les lui passe comme prop `children`. C’est le point de composition où l’interface partagée entoure la route courante.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "app-router"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Quel type de valeurs `generateStaticParams` doit-il renvoyer pour les segments dynamiques ?",
    "options": [
      "Des éléments React",
      "Des fonctions qui rendent la page",
      "Uniquement des nombres, jamais des chaînes",
      "Des params sérialisable dont les valeurs peuvent être des chaînes pour chaque segment"
    ],
    "correctIndex": 3,
    "explanation": "`generateStaticParams` renvoie un tableau d’objets de params, généralement avec des valeurs chaînes correspondant à chaque nom de segment dynamique. Next.js les utilise pour pré-rendre ces chemins concrets au moment du build.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Une route catch-all requise `app/docs/[...slug]/page.tsx` correspond-elle à `/docs` à elle seule ?",
    "options": [
      "Non ; elle exige au moins un segment après `/docs`",
      "Oui ; elle correspond toujours à `/docs` et rend un slug vide",
      "Oui ; elle correspond à toutes les URL de l’application entière",
      "Non ; les routes catch-all ne correspondent jamais"
    ],
    "correctIndex": 0,
    "explanation": "Un catch-all requis `[...slug]` correspond à un ou plusieurs segments restants, donc `/docs` seul ne lui correspond pas. Utilisez la forme optionnelle `[[...slug]]` lorsque le chemin parent doit aussi correspondre.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Que se passe-t-il si deux groupes de routes au même niveau définissent tous deux une page pour `/about` ?",
    "options": [
      "Next.js fusionne automatiquement les deux pages",
      "Next.js signale un conflit de route car les deux résolvent vers `/about`",
      "Le premier groupe par ordre alphabétique l’emporte silencieusement",
      "Les deux pages se rendent côte à côte"
    ],
    "correctIndex": 1,
    "explanation": "Les groupes de routes sont retirés de l’URL, donc `(marketing)/about/page.tsx` et `(shop)/about/page.tsx` revendiqueraient tous deux `/about`. Next.js signale une erreur sur ces routes parallèles ambiguës au lieu de deviner.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Lorsqu’un slot de route parallèle n’a aucune page correspondante pour l’URL courante, quel fichier fournit son interface de secours ?",
    "options": [
      "`loading.tsx` dans le slot",
      "`error.tsx` dans le slot",
      "`default.tsx` dans le slot",
      "`not-found.tsx` à la racine de l’application"
    ],
    "correctIndex": 2,
    "explanation": "Un slot sans route correspondante a besoin d’un secours `default.tsx`, sinon Next.js peut renvoyer un 404 pour le layout entier. Les slots frères continuent de rendre leur propre contenu correspondant.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Que cible le préfixe de route interceptée `(..)` ?",
    "options": [
      "Le même niveau de routage",
      "Chaque route au-dessus de la racine",
      "Uniquement les routes dans `public`",
      "Un segment un niveau au-dessus du dossier courant"
    ],
    "correctIndex": 3,
    "explanation": "`(..)` intercepte un segment un niveau au-dessus du dossier où il est défini, tandis que `(.)` cible le même niveau et `(...)` va à la racine. Cela permet d’atteindre contextuellement une sous-route modale.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Pourquoi le rendu d’une vraie balise ancre est-il important pour un `Link` Next.js ?",
    "options": [
      "Le `<a href>` rendu fonctionne avec l’ouverture dans un nouvel onglet, les outils d’accessibilité, et sans navigation enrichie par JavaScript",
      "Il garantit que la page cible est statique",
      "Il remplace le besoin d’un routeur",
      "Il désactive automatiquement le prefetch"
    ],
    "correctIndex": 0,
    "explanation": "`next/link` rend un vrai élément `<a>` lorsque c’est possible, afin que les liens restent compréhensibles par les navigateurs et les technologies d’assistance. Next.js enrichit ensuite les clics avec une navigation côté client et le prefetching.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Que fait `router.refresh()` dans un Client Component de l’App Router ?",
    "options": [
      "Il recharge entièrement le document depuis le disque",
      "Il redemande la route courante au serveur et met à jour les Server Components sans rechargement complet",
      "Il efface tous les cookies du navigateur",
      "Il recompile le projet en développement"
    ],
    "correctIndex": 1,
    "explanation": "`router.refresh()` demande au serveur de re-rendre la route courante et remplace la charge utile, en préservant l’état client là où React le conserve. Il est utile après une mutation effectuée en dehors d’une Server Action.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Quel code d’état une redirection Next.js temporaire utilise-t-elle par défaut, par opposition à une redirection permanente ?",
    "options": [
      "401 pour temporaire et 403 pour permanente",
      "200 pour temporaire et 204 pour permanente",
      "307 pour temporaire et 308 pour permanente",
      "404 pour temporaire et 410 pour permanente"
    ],
    "correctIndex": 2,
    "explanation": "Les redirections dans `next.config.js` utilisent par défaut le statut temporaire 307, tandis que `permanent: true` envoie 308, que les navigateurs et les moteurs de recherche peuvent mettre en cache. Une réécriture n’envoie aucun de ces statuts et change l’URL en interne.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Pourquoi les Server Components peuvent-ils importer en toute sécurité un client de base de données ou une lourde bibliothèque réservée au serveur ?",
    "options": [
      "Parce que les modules Node.js sont copiés dans le bundle du navigateur",
      "Parce que le navigateur les télécharge paresseusement",
      "Parce que Next.js retire les secrets du bundle",
      "Parce que leur code s’exécute sur le serveur et n’est pas livré au client"
    ],
    "correctIndex": 3,
    "explanation": "Les Server Components s’exécutent sur le serveur, donc leurs imports restent dans le bundle serveur et n’atteignent jamais le navigateur. Cela garde les identifiants et les grosses dépendances hors du JavaScript client.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Quel patron permet à une interface client interactive d’envelopper du contenu rendu côté serveur sans en faire un Client Component ?",
    "options": [
      "Passer le contenu rendu côté serveur comme `children` depuis un Server Component dans l’enveloppe client",
      "Importer la page serveur dans un Client Component",
      "Ajouter `use client` uniquement au fichier de la page",
      "Récupérer le HTML de la page serveur avec `window.location`"
    ],
    "correctIndex": 0,
    "explanation": "La composition fonctionne vers le bas : un Server Component peut rendre un Client Component et lui passer du contenu serveur déjà rendu comme `children` ou comme prop. L’enveloppe client gagne en interactivité sans transformer ses enfants en code client.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Comment un Server Component peut-il éviter une cascade séquentielle de récupération de données pour des ressources indépendantes ?",
    "options": [
      "Forcer chaque fetch dans son propre rechargement de page",
      "Démarrer les fetchs indépendants ensemble, par exemple avec `Promise.all`, et les attendre dans le composant",
      "Désactiver le cache pour chaque fetch",
      "Déplacer chaque fetch dans `useEffect` côté client"
    ],
    "correctIndex": 1,
    "explanation": "Des fetchs serveur indépendants peuvent s’exécuter en concurrence lorsqu’ils sont démarrés ensemble plutôt qu’attendus l’un après l’autre. Des composants imbriqués qui attendent chacun leurs données peuvent aussi diffuser en parallèle.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "streaming"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Qu’est-ce qui forme la clé d’une réponse stockée dans le Data Cache de Next.js ?",
    "options": [
      "Uniquement le nom d’hôte du développeur",
      "Uniquement le code d’état HTTP",
      "L’URL du fetch avec ses options",
      "Le nom du composant qui l’a appelé"
    ],
    "correctIndex": 2,
    "explanation": "Les réponses de fetch mises en cache sont indexées par leur URL et leurs options pertinentes, de sorte que la même requête peut être réutilisée entre routes et rendus. Changer des options telles que les tags ou la revalidation modifie cette entrée.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "En quoi la revalidation à la demande diffère-t-elle de la revalidation basée sur le temps ?",
    "options": [
      "La revalidation à la demande ne fonctionne qu’au build",
      "La revalidation à la demande exige de supprimer le déploiement",
      "La revalidation à la demande ne concerne que les fichiers images",
      "La revalidation à la demande purge ou actualise des entrées en cache spécifiques lorsque le code applicatif l’appelle"
    ],
    "correctIndex": 3,
    "explanation": "La revalidation basée sur le temps actualise après un intervalle configuré, tandis que la revalidation à la demande est déclenchée par le code lorsque les données changent, en utilisant des chemins ou des tags. Les deux approches peuvent être combinées.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Que signifie la génération statique pour une route de l’App Router ?",
    "options": [
      "Le HTML de la route est pré-rendu avant les requêtes et servi comme réponse statique",
      "La page n’est rendue que dans le navigateur",
      "La route est générée par un préprocesseur CSS",
      "Chaque requête exécute une requête de base de données"
    ],
    "correctIndex": 0,
    "explanation": "La génération statique pré-rend la route au moment du build ou de la revalidation, de sorte que les requêtes ultérieures servent rapidement le HTML stocké. La route n’est dynamique que si elle opte pour des données ou des API au moment de la requête.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "isr"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Avec l’ISR, que se passe-t-il lors de la première requête après le dépassement de l’intervalle de revalidation d’une page ?",
    "options": [
      "Le visiteur attend un rebuild complet de l’application",
      "La page obsolète est servie pendant qu’une version fraîche se régénère en arrière-plan",
      "Next.js renvoie un 500 pour forcer un rechargement",
      "La page est supprimée jusqu’au prochain déploiement"
    ],
    "correctIndex": 1,
    "explanation": "L’ISR sert immédiatement la page en cache dès qu’elle est obsolète et la régénère en arrière-plan pour les visiteurs suivants. La requête suivante après la régénération voit le nouveau contenu.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "En streaming, pourquoi une page avec une section interne lente envoie-t-elle quand même immédiatement sa coquille ?",
    "options": [
      "Parce que le serveur attend chaque composant avant d’envoyer quoi que ce soit",
      "Parce que le streaming désactive JavaScript",
      "Parce que les frontières Suspense laissent les parties prêtes s’envoyer pendant que les parties en attente affichent leurs secours",
      "Parce que la section lente est silencieusement abandonnée"
    ],
    "correctIndex": 2,
    "explanation": "Le streaming envoie d’abord la coquille HTML initiale et tout contenu Suspense résolu, en gardant les frontières non résolues dans leur état de secours. Les morceaux ultérieurs remplacent les secours à mesure que les données arrivent.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Quelles API sont caractéristiques de l’Edge Runtime plutôt que du runtime Node.js ?",
    "options": [
      "`node:fs` complet et accès au processus",
      "Uniquement des pilotes de base de données directs",
      "Des API DOM telles que `document`",
      "Des API standard du Web telles que `fetch`, `URL` et `Headers` dans un isolate léger"
    ],
    "correctIndex": 3,
    "explanation": "Le code Edge s’exécute dans des isolates V8 proches des utilisateurs et expose des API standard du Web, pas toute la surface API de Node.js. Le système de fichiers et de nombreux modules natifs Node y sont indisponibles.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Quelle affirmation sur les Route Handlers de l’App Router est correcte ?",
    "options": [
      "Un fichier `route.ts` peut exporter des handlers tels que `GET` et `POST` pour son segment",
      "Un Route Handler doit être un composant React",
      "Les Route Handlers ne peuvent être définis que dans `pages/api`",
      "Chaque Route Handler s’exécute dans le navigateur"
    ],
    "correctIndex": 0,
    "explanation": "Un `route.ts` local au segment peut exporter des fonctions de méthode HTTP qui s’exécutent sur le serveur pour cette URL. Ils remplacent la convention des routes API du Pages Router dans `app`.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Dans un fichier du Pages Router `pages/api/posts/[id].ts`, où le handler lit-il l’`id` dynamique ?",
    "options": [
      "Uniquement depuis `request.nextUrl.params`",
      "Depuis `req.query.id` sur l’objet de requête API",
      "Depuis une prop `params` passée au handler",
      "Depuis le href du composant `Link`"
    ],
    "correctIndex": 1,
    "explanation": "Les handlers API du Pages Router reçoivent `(req, res)`, et les valeurs de route dynamique sont fusionnées dans `req.query`, y compris les champs du corps et de la chaîne de requête. Les handlers de l’App Router reçoivent au contraire les params de route aux côtés de la requête.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Pourquoi une Server Action doit-elle toujours valider ses arguments et son autorisation ?",
    "options": [
      "Parce qu’elle s’exécute avant que le navigateur n’ajoute les champs de formulaire",
      "Parce que les composants clients ne peuvent pas l’importer",
      "Parce qu’une requête POST fabriquée peut invoquer des Server Actions exposées, donc le serveur ne doit pas faire confiance aux données fournies par l’appelant",
      "Parce que Next.js ignore les arguments des formulaires"
    ],
    "correctIndex": 2,
    "explanation": "Les Server Actions sont exposées comme des endpoints serveur, donc un client peut envoyer des arguments inattendus ou falsifiés. Une validation côté serveur et des vérifications d’autorisation sont donc requises, comme dans toute API.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Quel est l’usage habituel d’un `matcher` de Proxy qui exclut `_next/static` et les chemins d’images ?",
    "options": [
      "Forcer chaque ressource à passer par l’authentification",
      "Désactiver le Proxy uniquement sur les routes API",
      "Faire exécuter le Proxy pendant le build",
      "Éviter le travail du Proxy pour les ressources statiques et les fichiers qui n’ont pas besoin d’interception de requête"
    ],
    "correctIndex": 3,
    "explanation": "Un matcher en lookahead négatif tel que `/((?!api|_next/static|_next/image|.*\\.png$).*)` limite le Proxy aux requêtes de type page. Cela évite la surcharge et les redirections accidentelles pour les ressources que le Proxy n’a pas besoin de toucher.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Lorsque plusieurs entrées partagent le même `name`, quelle méthode FormData récupère toutes leurs valeurs soumises ?",
    "options": [
      "`formData.getAll(name)`",
      "Uniquement `formData.get(name)`",
      "`formData.push(name)`",
      "`formData.query(name)`"
    ],
    "correctIndex": 0,
    "explanation": "Les entrées portant le même nom soumettent plusieurs valeurs, et `formData.getAll(name)` les renvoie sous forme de tableau. `get(name)` ne renvoie que la première valeur correspondante.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Comment le code serveur peut-il supprimer un cookie qu’il a précédemment défini avec `cookies().set(...)` ?",
    "options": [
      "En définissant `window.location` sur le chemin du cookie",
      "En appelant `cookies().delete(name)` ou en définissant le cookie avec une valeur expirée/max-age zéro",
      "En supprimant l’entrée de `document.cookie` dans un Server Component",
      "Les cookies définis par Next.js ne peuvent jamais être supprimés"
    ],
    "correctIndex": 1,
    "explanation": "Les Server Functions et les Route Handlers peuvent appeler `delete(name)` sur le magasin de cookies, ou définir un cookie expiré. Les composants clients ne peuvent pas écrire de cookies `httpOnly`, donc la suppression appartient au serveur.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Que peut faire le code serveur avec le résultat en lecture seule de `headers()` ?",
    "options": [
      "Muter directement les en-têtes de réponse",
      "Définir des cookies pour la réponse",
      "Lire les en-têtes de requête tels que l’hôte, l’agent utilisateur ou forwarded-for",
      "Injecter des scripts dans l’en-tête de la page"
    ],
    "correctIndex": 2,
    "explanation": "`headers()` expose les en-têtes de la requête entrante en lecture dans les Server Components, les Route Handlers et les Server Functions. L’écriture des en-têtes de réponse se fait via `NextResponse` dans un Route Handler ou un Proxy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Comment une page utilise-t-elle `title: { absolute: \"Checkout\" }` dans ses métadonnées ?",
    "options": [
      "Elle ajoute le nom de la page au modèle du parent",
      "Elle supprime le layout parent",
      "Elle définit le titre uniquement pour les moteurs de recherche",
      "Elle contourne les modèles de titre des ancêtres et utilise exactement ce titre"
    ],
    "correctIndex": 3,
    "explanation": "Un titre `absolute` remplace le titre modélisé pour ce segment au lieu d’être interpolé dans un modèle parent `%s`. C’est l’échappatoire lorsqu’une page a besoin d’un `<title>` exact.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Que dit la prop `sizes` à `next/image` lorsqu’on utilise `fill` ?",
    "options": [
      "Les tailles auxquelles l’image sera rendue selon les largeurs de viewport, afin de choisir des candidats appropriés",
      "Les dimensions exactes en pixels du fichier source",
      "Combien de fois l’image doit être préchargée",
      "Le niveau de compression pour l’envoi original"
    ],
    "correctIndex": 0,
    "explanation": "Avec `fill`, l’image prend la taille de son parent, et `sizes` décrit cette taille rendue à différents points de rupture. Next.js l’utilise pour choisir des candidats d’images responsives appropriés au lieu de télécharger par défaut la plus grande.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Que permet `display: \"swap\"` pour une police `next/font` ?",
    "options": [
      "Il précharge chaque graisse de la police",
      "Il bascule immédiatement le texte vers une police de secours et le remplace à l’arrivée de la police web",
      "Il installe la police sur l’appareil de l’utilisateur",
      "Il désactive le sous-ensemblage"
    ],
    "correctIndex": 1,
    "explanation": "Avec `display: \"swap\"`, le texte se rend dans une police de secours pendant le chargement de la police web, puis bascule, en évitant une longue période de texte invisible. Les polices restent hébergées localement et optimisées par Next.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Quand des callbacks tels que `onLoad` peuvent-ils être utilisés sur un composant `next/script` ?",
    "options": [
      "Dans n’importe quel Server Component, sans restriction",
      "Uniquement dans `next.config.js`",
      "Uniquement dans un Client Component, car le callback est du code côté client",
      "Uniquement dans un Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "Les callbacks d’événements de script contiennent des fonctions qui doivent s’exécuter dans le navigateur, donc ils exigent une frontière de Client Component. Les Server Components peuvent rendre le `Script` mais ne peuvent pas passer ces callbacks.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Qu’obtient l’import de `styles.button` depuis un fichier `.module.css` ?",
    "options": [
      "Un style global pour l’élément `button`",
      "L’accès au chemin brut du fichier CSS pour des styles en ligne",
      "Une utilitaire Tailwind compilée",
      "Un nom de classe haché et localement limité aux styles de ce composant"
    ],
    "correctIndex": 3,
    "explanation": "Les CSS Modules génèrent des noms de classe uniques par fichier, exportés comme un objet de correspondance tel que `styles.button`. Cela évite que les noms de classe d’un composant n’entrent en collision globalement avec ceux d’un autre.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Quelles erreurs la frontière `error.tsx` d’un segment ne capture-t-elle PAS ?",
    "options": [
      "Les erreurs dans le layout de ce même segment",
      "Les erreurs levées pendant le rendu de la page de ce segment et de ses enfants imbriqués",
      "Les erreurs dans un composant enfant client",
      "Les erreurs levées par une récupération de données serveur dans la page"
    ],
    "correctIndex": 0,
    "explanation": "Un `error.tsx` enveloppe la page et les enfants de son segment, mais pas le layout défini dans le même dossier, car la frontière se situe à l’intérieur de ce layout. Les erreurs qui s’y produisent se propagent à une frontière parente ou au handler global.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Qu’advient-il du layout partagé lorsque la navigation déclenche le `loading.tsx` d’un segment frère ?",
    "options": [
      "Le layout racine se démonte et se recharge",
      "Le layout partagé reste monté et interactif pendant que le segment affiche son secours",
      "Tout l’état client est réinitialisé",
      "La navigation est bloquée jusqu’à la fin du chargement"
    ],
    "correctIndex": 1,
    "explanation": "`loading.tsx` crée une frontière Suspense automatique autour du segment de page, pas autour de son layout parent. Les utilisateurs peuvent continuer à interagir avec la navigation et l’interface partagée pendant que le nouveau segment se diffuse.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Quel code d’état une page `not-found.tsx` correspondante produit-elle normalement ?",
    "options": [
      "200 avec la page personnalisée",
      "Redirection 307 vers l’accueil",
      "404 Not Found",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "Rendre `not-found.tsx` définit un statut 404 pour la réponse tout en affichant l’interface personnalisée. C’est pourquoi il est préférable à l’affichage d’un simple texte « introuvable » avec un statut de succès.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Quelle association correspond aux outils de test recommandés dans le guide de test de Next.js ?",
    "options": [
      "Playwright pour les tests unitaires et Jest pour les navigateurs",
      "Cypress uniquement pour le CSS",
      "Selenium uniquement pour les tests de composants",
      "Vitest ou Jest avec Testing Library pour les tests unitaires/de composants, Playwright ou Cypress pour les tests de bout en bout"
    ],
    "correctIndex": 3,
    "explanation": "Le guide recommande Vitest ou Jest plus React Testing Library pour des tests unitaires et de composants rapides, et Playwright ou Cypress pour les flux navigateur de bout en bout. Chaque outil cible un niveau différent de l’application.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Que permet de faire à un déploiement auto-hébergé le réglage `output: \"standalone\"` dans `next.config.js` ?",
    "options": [
      "Produire un bundle serveur minimal avec uniquement les fichiers nécessaires à l’exécution de `next start`",
      "Supprimer entièrement le besoin de Node.js",
      "Convertir l’application en export statique",
      "Désactiver le rendu côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "La sortie standalone trace les fichiers nécessaires au serveur de production dans un dossier `.next/standalone`. Elle convient aux déploiements conteneurisés ou à serveur personnalisé qui exécutent `node server.js` plutôt qu’un hébergeur statique.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Quelle pratique réduit le mieux le décalage de mise en page dû aux polices web et aux images dans une page Next.js ?",
    "options": [
      "Charger les polices avec une feuille de style externe bloquante",
      "Réserver l’espace avec des dimensions d’image explicites ou des parents `fill` et utiliser un chargement optimisé `next/font`",
      "Définir chaque image à `width={0}`",
      "Désactiver l’optimisation de production"
    ],
    "correctIndex": 1,
    "explanation": "Des dimensions d’image explicites et des polices hébergées localement, ajustées en taille, permettent au navigateur de réserver l’espace de mise en page final avant l’arrivée des ressources. Cela réduit le décalage de mise en page cumulatif par rapport aux images non mesurées et au CSS de polices bloquant le rendu.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "fonts"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Un même projet Next.js peut-il utiliser à la fois l’App Router et le Pages Router ?",
    "options": [
      "Non ; activer `app` supprime `pages`",
      "Uniquement pendant l’outillage de migration, jamais à l’exécution",
      "Oui ; ils peuvent coexister, les routes `app` ayant la priorité en cas de chevauchement",
      "Uniquement si le projet est converti en export statique"
    ],
    "correctIndex": 2,
    "explanation": "Next.js prend en charge l’adoption incrémentale : un répertoire `app` et un répertoire `pages` peuvent exister ensemble. La résolution des routes vérifie d’abord l’App Router pour les chemins qui se chevauchent.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Comment un favicon est-il fourni à une application App Router par convention de fichier ?",
    "options": [
      "En liant `/favicon.png` depuis `public` dans chaque page",
      "En ajoutant `<link rel=\"icon\">` manuellement à chaque layout",
      "En renommant le fichier de logo en `icon.png` n’importe où",
      "En plaçant `favicon.ico`, ou un fichier `icon`, dans le répertoire `app`"
    ],
    "correctIndex": 3,
    "explanation": "L’App Router sert automatiquement `app/favicon.ico` ou les fichiers de métadonnées/icônes placés dans `app` ou un segment de route. Les fichiers sous `public` sont servis à la racine mais ne sont pas détectés comme la convention d’icône.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "En quoi `template.tsx` diffère-t-il de `layout.tsx` lors de la navigation entre routes sœurs ?",
    "options": [
      "Une nouvelle instance se monte à chaque navigation, réinitialisant son état local",
      "Il n’est jamais re-rendu",
      "Il remplace le layout racine dans chaque route",
      "Il stocke l’état dans l’URL"
    ],
    "correctIndex": 0,
    "explanation": "Les templates reçoivent `children` comme les layouts mais se remontent à chaque navigation vers un segment enfant, donc l’état local se réinitialise. Les layouts préservent l’état lors de ces navigations.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Quel est le rôle de `pages/_document.tsx` dans le Pages Router ?",
    "options": [
      "Il définit la récupération de données pour chaque page",
      "Il personnalise le document HTML rendu côté serveur tel que `<html>` et `<body>`",
      "C’est la page 404 de l’App Router",
      "Il remplace `pages/_app.tsx` pour le routage"
    ],
    "correctIndex": 1,
    "explanation": "`_document` ne s’exécute que sur le serveur et personnalise le document HTML initial, par exemple en ajoutant des attributs ou `lang`. `_app` enveloppe au contraire les pages au niveau React.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "project-structure"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Quand les `redirects()` de `next.config.js` sont-ils évalués par rapport aux routes du système de fichiers ?",
    "options": [
      "Après le rendu des fichiers du Pages Router",
      "Uniquement après une réponse 404",
      "Avant la vérification du système de fichiers, afin de pouvoir intercepter les chemins entrants",
      "Uniquement dans les Client Components après l’hydratation"
    ],
    "correctIndex": 2,
    "explanation": "Les redirections de configuration sont vérifiées avant les routes du système de fichiers, ce qui permet d’envoyer un ancien chemin ailleurs avant le rendu de toute page. Les réécritures s’appliquent de même avant la recherche interne des pages.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Qu’établit l’exécution de cette commande de scaffolding ?\nTerminal: npx create-next-app@latest shop --typescript --app --src-dir",
    "options": [
      "Uniquement un dossier vide avec un README",
      "Un projet Pages Router en JavaScript uniquement",
      "Une simple application Vite React",
      "Un projet Next.js TypeScript utilisant l’App Router avec un répertoire `src`"
    ],
    "correctIndex": 3,
    "explanation": "Les flags sélectionnent TypeScript, l’App Router et un répertoire `src` pour le projet `create-next-app` généré. Ses fichiers de route vivent donc sous `src/app`.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "typescript"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Quelles URL ces fichiers de projet servent-ils ?\nProject: src/app/page.tsx, public/logo.svg",
    "options": [
      "`/` pour la page et `/logo.svg` pour la ressource",
      "`/page` pour la page et `/public/logo.svg` pour la ressource",
      "Aucun des deux n’est accessible tant qu’il n’est pas lié",
      "`/` pour les deux, causant un conflit"
    ],
    "correctIndex": 0,
    "explanation": "La page racine de l’App Router sert `/`, tandis que les fichiers de `public` sont servis depuis la racine du site sans le nom du dossier. Le même fichier ne doit pas aussi être importé comme ressource bundlée pour cette URL racine.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Quels layouts enveloppent `app/about/team/page.tsx` ?\nFiles: app/layout.tsx, app/about/layout.tsx, app/about/team/page.tsx",
    "options": [
      "Uniquement `app/about/layout.tsx`",
      "Le `app/layout.tsx` racine, puis `app/about/layout.tsx`, autour de la page team",
      "Uniquement le layout racine",
      "Aucun layout, car le fichier de page est imbriqué"
    ],
    "correctIndex": 1,
    "explanation": "Les layouts se composent de la racine vers le bas à travers chaque segment ancêtre. Le layout about se rend donc à l’intérieur du layout racine et autour de la page team.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Pour une visite à `/posts/42`, que montre ce composant du Pages Router ?\n\n```\n\"use client\"\nimport { useRouter } from \"next/router\";\nexport default function Post() {\n  const { query } = useRouter();\n  return <p>{query.id}</p>;\n}\nFile: pages/posts/[id].tsx\n```",
    "options": [
      "`undefined`, car query ne concerne que les chaînes de recherche",
      "`42` comme valeur de chaîne de requête, avec `[id]` comme nom de page littéral",
      "`42` fusionné dans `query` depuis le segment dynamique",
      "`posts` depuis le nom du dossier"
    ],
    "correctIndex": 2,
    "explanation": "Dans le Pages Router, les valeurs des segments dynamiques sont fusionnées dans `router.query`. Au premier rendu d’une page optimisée statiquement, `query.id` peut brièvement être vide, puis se remplit.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "dynamic-routes"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Un développeur modifie `next.config.js` alors que `next start` est déjà en cours, en changeant `basePath`. Que doit-il se passer avant que la nouvelle valeur soit utilisée ?\nnext.config.js\n\n```\nmodule.exports = { basePath: \"/shop\" };\n```",
    "options": [
      "Rien ; les navigateurs reçoivent la configuration en direct",
      "Seul le cache du navigateur doit être vidé",
      "Seul `next dev` la recharge à chaud",
      "Le serveur de production doit être redémarré, car la configuration est chargée au démarrage"
    ],
    "correctIndex": 3,
    "explanation": "`next.config.js` est évalué par Node.js au démarrage du serveur ou au build, pas diffusé aux serveurs en cours d’exécution. Changer des options telles que `basePath` exige donc un redémarrage ou un rebuild.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Avec cette configuration, où aboutit une requête navigateur pour `/about` ?\nnext.config.js\n\n```\nmodule.exports = { trailingSlash: true };\n```",
    "options": [
      "Redirigée vers `/about/`",
      "Servie en interne depuis `/`",
      "Répondue par un 404",
      "Réécrite vers `/about.html`"
    ],
    "correctIndex": 0,
    "explanation": "L’activation de `trailingSlash` fait rediriger par Next.js l’URL sans slash vers sa forme avec slash final. La page de destination se rend ensuite à `/about/`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "routing"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Après un build de production, `.env.local` change `NEXT_PUBLIC_API_URL` de `https://v1.example.com` à `https://v2.example.com` et le serveur en cours n’est pas reconstruit. Quelle URL les composants navigateur utilisent-ils ?\n.env.local\n\n```\nNEXT_PUBLIC_API_URL=https://v2.example.com\n```",
    "options": [
      "Toujours la nouvelle URL v2 immédiatement",
      "L’URL v1 intégrée au build jusqu’à la reconstruction de l’application",
      "Aucune URL, car les variables publiques sont réservées au build",
      "Une valeur aléatoire choisie par requête"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs `NEXT_PUBLIC_` sont intégrées au bundle client au moment du build. Modifier `.env.local` ensuite ne change pas un bundle de production déjà construit tant qu’il n’est pas reconstruit.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Dans les versions courantes de Next.js, que doit faire cette page avant de lire le slug ?\napp/docs/[slug]/page.tsx\n\n```\nexport default function Page({ params }) {\n  return <h1>{params.slug}</h1>;\n}\n```",
    "options": [
      "Le lire uniquement depuis `useSearchParams`",
      "Appeler `params()` comme une fonction",
      "Attendre la prop `params` sous forme de promesse pour obtenir `{ slug }`",
      "L’importer depuis `next/headers`"
    ],
    "correctIndex": 2,
    "explanation": "Les versions courantes de l’App Router passent `params` comme une Promise dans les pages, les layouts et les route handlers. Le composant doit l’attendre avant de déstructurer des valeurs telles que `slug`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "dynamic-routes"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Quelle URL rend ce fichier de page ?\napp/shop/[category]/item/[id]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { category, id } = await params;\n  return <p>{category}-{id}</p>;\n}\n```",
    "options": [
      "Uniquement `/shop/item`",
      "`/item/42`",
      "`/shop/[category]/item/[id]` littéralement",
      "`/shop/shoes/item/42`, affichant `shoes-42`"
    ],
    "correctIndex": 3,
    "explanation": "Chaque dossier entre crochets contribue un segment dynamique, donc `/shop/shoes/item/42` fournit `category=\"shoes\"` et `id=\"42\"`. Les noms littéraux entre crochets n’apparaissent jamais dans l’URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Pour `/dashboard/billing`, dans quel ordre ces layouts se rendent-ils ?\napp/dashboard/layout.tsx renders <section>Dashboard{children}</section>\napp/dashboard/billing/layout.tsx renders <div>Billing{children}</div>\napp/dashboard/billing/page.tsx renders <p>Pay</p>",
    "options": [
      "Racine, puis la section Dashboard, puis le div Billing, puis Pay",
      "Div Billing, puis la section Dashboard, puis Pay",
      "Pay uniquement",
      "Dashboard et Billing en parallèle, sans imbrication"
    ],
    "correctIndex": 0,
    "explanation": "Les layouts ancêtres enveloppent les segments descendants, donc la section dashboard entoure le div billing, qui entoure le contenu de la page. L’ordre visuel suit cette imbrication.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Que se passe-t-il pour `/items/3` avec cette configuration ?\napp/items/[id]/page.tsx\n\n```\nexport const dynamicParams = false;\nexport async function generateStaticParams() {\n  return [{ id: \"1\" }, { id: \"2\" }];\n}\nexport default function Page() { return <p>Item</p>; }\n```",
    "options": [
      "Elle se rend à la demande puis est mise en cache",
      "Elle renvoie la page not-found car seuls les ids 1 et 2 ont été générés",
      "Elle redirige vers `/items/1`",
      "Elle se rend avec l’id `3` depuis la chaîne de requête"
    ],
    "correctIndex": 1,
    "explanation": "Avec `dynamicParams = false`, seuls les chemins renvoyés par `generateStaticParams` existent pour cette route statique. Tout autre id n’est pas généré à la demande et tombe sur not-found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Quelles URL correspondent à cette page catch-all requise ?\napp/files/[...path]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { path } = await params;\n  return <p>{path.join(\"/\")}</p>;\n}\n```",
    "options": [
      "Uniquement `/files`",
      "Chaque URL du site",
      "`/files/a/b` affiche `a/b`, mais `/files` seul ne correspond pas",
      "Uniquement les URL contenant un littéral `[...path]`"
    ],
    "correctIndex": 2,
    "explanation": "Le catch-all requis capture un ou plusieurs segments finaux sous forme de tableau. `/files/a/b` affiche donc `a/b`, tandis que `/files` a besoin de la forme catch-all optionnelle.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Quelles URL ces pages de groupes de routes créent-elles ?\napp/(admin)/dashboard/page.tsx\napp/(marketing)/page.tsx",
    "options": [
      "`/admin/dashboard` et `/marketing`",
      "`/dashboard` uniquement si lié",
      "Les deux sont des groupes de routes masqués sans URL",
      "Elles créent `/dashboard` et `/`"
    ],
    "correctIndex": 3,
    "explanation": "Les noms de groupe entre parenthèses sont omis du chemin d’URL. Le tableau de bord admin est donc `/dashboard`, et la page racine marketing est `/`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Qu’est-ce qui remplit la prop `panel` dans ce layout ?\napp/layout.tsx\n\n```\nexport default function Layout({ children, panel }) {\n  return <main>{children}<aside>{panel}</aside></main>;\n}\napp/@panel/page.tsx renders <p>Filters</p>\n```",
    "options": [
      "Le contenu de `@panel/page.tsx`, « Filters », dans la barre latérale",
      "Le contenu du `page.tsx` racine",
      "Rien, car les slots exigent un composant client",
      "`loading.tsx` depuis la racine de l’application"
    ],
    "correctIndex": 0,
    "explanation": "Un dossier nommé `@panel` devient la prop `panel` du layout de son segment parent. Next.js y rend la page correspondante de ce slot aux côtés de `children`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Un utilisateur navigue en douceur de `/feed` vers `/feed/item/9`, puis charge directement `/feed/item/9` dans un nouvel onglet. Qu’est-ce qui diffère ?\napp/feed/(.)item/[id]/page.tsx renders a <dialog> overlay",
    "options": [
      "Les deux cas affichent toujours exactement la même page complète",
      "La navigation douce ouvre la boîte de dialogue interceptée par-dessus le feed, tandis qu’un chargement direct rend la page item canonique",
      "Le chargement direct affiche la boîte de dialogue et la navigation douce remplace le feed",
      "Aucune navigation ne correspond à l’URL"
    ],
    "correctIndex": 1,
    "explanation": "Les routes interceptées s’appliquent aux transitions côté client atteignant la cible depuis le contexte correspondant. Un chargement direct n’a pas de contexte feed, donc Next.js rend la vraie route item au lieu de la superposition.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Vers quelle URL ce lien pointe-t-il ?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href={{ pathname: \"/docs/[slug]\", query: { slug: \"intro\" } }}>Intro</Link>;\n}\n```",
    "options": [
      "`/docs/intro?slug=intro`",
      "`/docs/[slug]?slug=intro`",
      "`/docs/intro`",
      "`/` car les href dynamiques ne sont pas pris en charge"
    ],
    "correctIndex": 2,
    "explanation": "Pour un pathname dynamique, Next.js substitue les valeurs de requête correspondant aux segments entre crochets dans le chemin. Les entrées de requête restantes, le cas échéant, seraient ajoutées comme paramètres de recherche.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "dynamic-routes"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce bouton est cliqué ?\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Back() {\n  const router = useRouter();\n  return <button onClick={() => router.back()}>Back</button>;\n}\n```",
    "options": [
      "Il navigue vers `/`",
      "Il pousse une nouvelle entrée d’historique pour la page courante",
      "Il actualise uniquement les données serveur",
      "Il va à l’entrée précédente de l’historique du navigateur, s’il en existe une"
    ],
    "correctIndex": 3,
    "explanation": "`router.back()` délègue à la pile d’historique du navigateur, en reculant lorsqu’une entrée existe. Il ne fabrique pas de route de secours lorsque l’utilisateur est arrivé directement sur la page.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Une requête vers `/api/users` arrive avec cette configuration. Qu’est-ce qui la sert et quelle URL l’utilisateur voit-il ?\nnext.config.js\n\n```\nmodule.exports = {\n  async rewrites() {\n    return [{ source: \"/api/:path*\", destination: \"https://backend.example.com/:path*\" }];\n  }\n};\n```",
    "options": [
      "Le backend à `https://backend.example.com/users` la sert en interne, tandis que l’URL du navigateur reste `/api/users`",
      "Le navigateur est redirigé vers le domaine backend",
      "Next.js renvoie sa propre page 404",
      "La requête est rejetée car les destinations doivent être locales"
    ],
    "correctIndex": 0,
    "explanation": "Une réécriture fait un proxy des chemins correspondants vers la destination sans changer l’URL du navigateur. Les segments génériques sont transmis dans le chemin de destination.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "D’où vient le compteur et où est-il affiché ?\napp/page.tsx\n\n```\nexport default async function Page() {\n  const total = await db.count(\"orders\");\n  return <Badge total={total} />;\n}\napp/badge.tsx\n\"use client\"\nexport default function Badge({ total }) { return <p>{total}</p>; }\n```",
    "options": [
      "Le navigateur interroge directement la base de données avant d’afficher le badge",
      "Le serveur interroge la base de données et passe le nombre sérialisable au badge client",
      "Le badge n’est rendu que sur le serveur pour toujours",
      "Le compteur est stocké dans un cookie par défaut"
    ],
    "correctIndex": 1,
    "explanation": "La page Server Component attend la base de données sur le serveur et fait passer un nombre simple à travers la frontière. Le badge client rend ensuite et s’hydrate avec cette valeur.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Qu’est-ce qui cloche avec ce fichier dans un build de production ?\napp/widget.tsx\n\n```\n\"use client\"\nimport { querySecret } from \"./db\";\nexport default function Widget() { return <p>{querySecret()}</p>; }\n```",
    "options": [
      "Rien ; les composants clients peuvent importer en toute sécurité des modules de base de données",
      "Le widget devient automatiquement un Server Component",
      "Le bundle client tente d’inclure du code de base de données réservé au serveur, que Next.js rejette ou qui fuit dans le client",
      "Seul le CSS cesse de fonctionner"
    ],
    "correctIndex": 2,
    "explanation": "Tout ce qu’importe un Client Component est bundlé pour le navigateur, y compris les modules réservés au serveur transitifs. Importer un client de base de données là brise la frontière et met les secrets en danger.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Comment ces deux fetchs indépendants s’exécutent-ils ?\n\n```\nasync function getUser() { return fetch(\"https://api.example.com/me\").then(r => r.json()); }\nasync function getPosts() { return fetch(\"https://api.example.com/posts\").then(r => r.json()); }\nexport default async function Page() {\n  const user = await getUser();\n  const posts = await getPosts();\n  return <p>{user.name} {posts.length}</p>;\n}\n```",
    "options": [
      "En parallèle automatiquement",
      "Uniquement côté client après l’hydratation",
      "Depuis le Data Cache sans requêtes",
      "Séquentiellement en cascade, car le deuxième await démarre après la résolution du premier"
    ],
    "correctIndex": 3,
    "explanation": "Attendre `getUser()` avant d’appeler `getPosts()` sérialise deux requêtes indépendantes. Démarrer les deux promesses d’abord et les attendre ensemble leur permettrait de s’exécuter en concurrence.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "performance"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Deux Server Components récupèrent la même URL de cette façon pendant une séquence de requêtes de production. Que se passe-t-il lors du deuxième fetch ?\n\n```\nawait fetch(\"https://api.example.com/config\", { cache: \"force-cache\" })\n```",
    "options": [
      "La réponse en cache du Data Cache est réutilisée sans autre requête réseau",
      "Une requête navigateur est forcée à chaque fois",
      "Le fetch lève toujours une erreur en production",
      "Next.js ajoute un paramètre de requête anti-cache"
    ],
    "correctIndex": 0,
    "explanation": "`force-cache` stocke la réponse dans le Data Cache indexée par l’URL et les options. Les fetchs identiques ultérieurs peuvent être servis depuis ce cache jusqu’à ce que la revalidation supprime l’entrée.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Après l’enregistrement d’un produit par cette action, quand la liste de produits taguée s’actualise-t-elle ?\n\n```\n\"use server\"\nimport { revalidateTag } from \"next/cache\";\nexport async function saveProduct() {\n  await db.updateProduct();\n  revalidateTag(\"products\");\n}\n// fetch for products uses next: { tags: [\"products\"] }\n```",
    "options": [
      "Uniquement après le prochain déploiement",
      "Les entrées taguées `products` sont invalidées, donc la requête suivante les re-récupère",
      "Le navigateur doit forcer l’actualisation chez chaque client",
      "Le tag est aussi supprimé de toutes les autres routes"
    ],
    "correctIndex": 1,
    "explanation": "`revalidateTag(\"products\")` purge les entrées du Data Cache portant ce tag. Le prochain fetch correspondant retourne à l’origine et remplit à nouveau le cache.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Quelles pages existent lorsque `next build` pour cette route se termine ?\napp/categories/[name]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ name: \"shoes\" }, { name: \"hats\" }];\n}\nexport default function Page() { return <p>Category</p>; }\n```",
    "options": [
      "Aucune page ; les params doivent venir uniquement de l’URL",
      "Uniquement `/categories`",
      "`/categories/shoes` et `/categories/hats` sont pré-rendues",
      "Chaque catégorie de la base de données, qu’elle soit listée ou non"
    ],
    "correctIndex": 2,
    "explanation": "`generateStaticParams` énumère les chemins concrets pour un segment dynamique au moment du build. Next.js pré-rend exactement les combinaisons renvoyées et construit les autres à la demande sauf restriction.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Une page rend `{Date.now()}` et exporte `revalidate = 10`. Un visiteur arrive à t=11, puis un autre arrive après la régénération. Que voient-ils ?\n\n```\nexport const revalidate = 10;\nexport default function Page() { return <p>{Date.now()}</p>; }\n```",
    "options": [
      "Les deux attendent un rebuild et voient la même heure",
      "Les deux voient une erreur 500",
      "Le premier voit exactement t=11 et le second ne voit aucune page",
      "Le visiteur à t=11 voit l’heure en cache obsolète, et un visiteur ultérieur voit l’heure régénérée"
    ],
    "correctIndex": 3,
    "explanation": "Après l’expiration de l’intervalle, l’ISR sert la page en cache obsolète pendant qu’elle se régénère en arrière-plan. La requête suivante après cette régénération reçoit l’horodatage frais.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Que voit d’abord un visiteur pour cette page ?\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <main><h1>Reports</h1><Suspense fallback={<p>Crunching numbers…</p>}><SlowChart /></Suspense></main>;\n}\n```",
    "options": [
      "Le titre plus « Crunching numbers… » pendant que le graphique se diffuse",
      "Une page blanche jusqu’à la fin du graphique",
      "Uniquement le graphique, sans titre",
      "Une page d’erreur car Suspense exige un composant client"
    ],
    "correctIndex": 0,
    "explanation": "La coquille contenant le titre est prête immédiatement, et le graphique non résolu est remplacé par son secours. Le streaming remplace ensuite le secours par le graphique sans renvoyer le titre.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Que renvoie `GET /api/region` pour une requête portant `x-region: eu-west` ?\napp/api/region/route.ts\n\n```\nexport const runtime = \"edge\";\nimport { headers } from \"next/headers\";\nexport async function GET() {\n  const h = await headers();\n  return Response.json({ region: h.get(\"x-region\") });\n}\n```",
    "options": [
      "Une erreur de système de fichiers, car l’edge n’a pas d’en-têtes",
      "`{ \"region\": \"eu-west\" }`, en utilisant les API standard du Web disponibles à l’edge",
      "`{ \"region\": null }` toujours, car les en-têtes sont réservés à Node",
      "Une page HTML rendue par React"
    ],
    "correctIndex": 1,
    "explanation": "L’Edge Runtime prend en charge `headers()` et la gestion de requêtes standard du Web, donc le handler peut lire l’en-tête transmis et renvoyer du JSON. Ce sont les modules réservés à Node que la restriction edge supprime.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "headers"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Quelle réponse `POST /api/notes` avec le JSON `{\"title\":\"Hi\"}` produit-il ?\napp/api/notes/route.ts\n\n```\nexport async function POST(request) {\n  const body = await request.json();\n  return Response.json({ title: body.title }, { status: 201 });\n}\n```",
    "options": [
      "Une page React rendue pour la note",
      "Une redirection vers `/`",
      "HTTP 201 avec le JSON `{ \"title\": \"Hi\" }`",
      "HTTP 200 avec l’URL de la requête en texte brut"
    ],
    "correctIndex": 2,
    "explanation": "Le handler `POST` exporté analyse le corps JSON et le renvoie dans un `Response.json` avec le statut 201. Les Route Handlers renvoient directement des réponses HTTP, pas du JSX.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "api-routes"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Que renvoie `GET /api/users/7` depuis ce handler du Pages Router ?\npages/api/users/[id].ts\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ id: req.query.id });\n}\n```",
    "options": [
      "`{ \"id\": \"users\" }`",
      "`{ \"id\": undefined }`",
      "Une page HTML 404",
      "`{ \"id\": \"7\" }`"
    ],
    "correctIndex": 3,
    "explanation": "Le segment dynamique `[id]` est fusionné dans `req.query`, donc le handler renvoie `\"7\"` en JSON avec le statut 200. Les handlers API Pages utilisent la signature `(req, res)`.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Où et comment `saveName` s’exécute-t-il lorsque le bouton client l’appelle ?\n\n```\n// app/actions.ts\n\"use server\"\nexport async function saveName(name) { return { saved: name }; }\n// app/button.tsx\n\"use client\"\nimport { saveName } from \"./actions\";\n<button onClick={async () => { await saveName(\"Ada\"); }}>\n```",
    "options": [
      "Sur le serveur comme une invocation de type POST, renvoyant `{ saved: \"Ada\" }` à l’appelant",
      "Entièrement dans le navigateur, y compris le corps de la fonction",
      "Uniquement pendant `next build`",
      "Comme un rendu de page statique"
    ],
    "correctIndex": 0,
    "explanation": "Importer un module `\"use server\"` dans un Client Component crée une référence appelable ; le corps de la fonction s’exécute toujours sur le serveur. Sa valeur de retour est sérialisée vers le client.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Un Proxy ajoute un en-tête de cette façon. Que peut lire le code serveur en aval sur la même requête ?\n\n```\nconst h = new Headers(request.headers);\nh.set(\"x-forwarded-role\", \"admin\");\nreturn NextResponse.next({ request: { headers: h } });\n```",
    "options": [
      "Rien ; les en-têtes sont abandonnés après le Proxy",
      "L’en-tête `x-forwarded-role: admin` via `headers()` dans le code serveur",
      "Uniquement les cookies définis par le navigateur",
      "Le chemin d’URL original dans un cookie"
    ],
    "correctIndex": 1,
    "explanation": "Transmettre des en-têtes de requête modifiés avec `NextResponse.next({ request: { headers } })` les rend visibles aux pages et aux Route Handlers. C’est un moyen courant de faire passer une identité du Proxy à l’application.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Ce formulaire a deux cases cochées portant toutes deux le nom `tag`. Que reçoit l’action pour elles ?\n\n```\nasync function create(formData) {\n  \"use server\";\n  const tags = formData.getAll(\"tag\");\n  await save(tags);\n}\n<form action={create}>\n  <input type=\"checkbox\" name=\"tag\" value=\"react\" defaultChecked />\n  <input type=\"checkbox\" name=\"tag\" value=\"next\" defaultChecked />\n</form>\n```",
    "options": [
      "Uniquement la chaîne `reactnext`",
      "Un seul objet `File`",
      "`[\"react\", \"next\"]` depuis `getAll(\"tag\")`",
      "Un tableau vide, car les cases à cocher sont de l’état client"
    ],
    "correctIndex": 2,
    "explanation": "Les champs de formulaire portant le même nom soumettent des entrées répétées, et `getAll` les collecte dans l’ordre. L’action enregistre donc les deux valeurs de tag cochées.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Après la réponse de ce Route Handler, où le cookie `session` apparaît-il ?\n\n```\nimport { cookies } from \"next/headers\";\nexport async function POST() {\n  (await cookies()).set(\"session\", \"abc\", { httpOnly: true, path: \"/\" });\n  return Response.json({ ok: true });\n}\n```",
    "options": [
      "Dans `document.cookie` pour lecture par JavaScript",
      "Dans le corps de la réponse JSON",
      "Uniquement dans les en-têtes de requête de la même réponse",
      "Dans un en-tête de réponse `Set-Cookie` envoyé au navigateur"
    ],
    "correctIndex": 3,
    "explanation": "Définir un cookie dans un Route Handler fait émettre par Next.js un `Set-Cookie` sur la réponse. Comme il est `httpOnly`, le JavaScript du navigateur ne peut pas lire sa valeur même si le navigateur le stocke et l’envoie.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "route-handlers"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Que rapporte ce handler pour un client envoyant `user-agent: TestBot/1.0` ?\n\n```\nimport { headers } from \"next/headers\";\nexport async function GET() {\n  const ua = (await headers()).get(\"user-agent\");\n  return Response.json({ ua });\n}\n```",
    "options": [
      "`{ \"ua\": \"TestBot/1.0\" }`",
      "`{ \"ua\": null }`, car user-agent est retiré",
      "Le HTML de la page pour la route",
      "Un 404, car les Route Handlers ne peuvent pas lire les en-têtes"
    ],
    "correctIndex": 0,
    "explanation": "`headers()` expose les en-têtes de la requête entrante aux Route Handlers, y compris `user-agent`. Le handler renvoie cette valeur en JSON.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Quel `<title>` une page enfant avec le titre « Shoes » rend-elle sous ce layout ?\n\n```\nexport const metadata = { title: { default: \"Shop\", template: \"%s — Shop\" } };\nexport default function Layout({ children }) { return children; }\n```",
    "options": [
      "`Shop`",
      "`Shoes — Shop`",
      "`Shoes` sans aucun suffixe jamais",
      "`%s — Shop` littéralement"
    ],
    "correctIndex": 1,
    "explanation": "Le modèle du parent interpole le titre enfant à `%s`, produisant `Shoes — Shop`. La valeur `default` ne s’applique que lorsqu’un segment enfant ne définit aucun titre propre.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Sur un téléphone de 390px de large, quel candidat cette valeur `sizes` favorise-t-elle pour une image hero pleine largeur ?\n\n```\n<Image src=\"/hero.png\" alt=\"Hero\" fill sizes=\"(max-width: 600px) 100vw, 400px\" />\n```",
    "options": [
      "Toujours l’original le plus grand, sur chaque appareil",
      "Uniquement un candidat de 400px, même sur les téléphones",
      "Un candidat dimensionné pour la pleine largeur du viewport sur les petits écrans",
      "Aucun candidat responsive ; fill désactive l’optimisation"
    ],
    "correctIndex": 2,
    "explanation": "`sizes` indique au navigateur la largeur de rendu de l’image à chaque point de rupture. Sur un téléphone, la condition média correspond à `100vw`, donc un candidat de largeur de viewport est approprié plutôt que la taille bureau de 400px.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Après le rendu de ce layout, à quoi `var(--font-brand)` résout-il en CSS ?\n\n```\nimport localFont from \"next/font/local\";\nconst brand = localFont({ src: \"./Brand.woff2\", variable: \"--font-brand\" });\nexport default function Layout({ children }) {\n  return <html className={brand.variable}><body>{children}</body></html>;\n}\n```",
    "options": [
      "Le texte littéral `Brand.woff2`",
      "Une couleur importée depuis `globals.css`",
      "Une valeur vide tant que JavaScript n’a pas tourné",
      "La famille de polices générée pour Brand, disponible au CSS via la variable"
    ],
    "correctIndex": 3,
    "explanation": "L’option `variable` attribue la famille de polices générée à une classe HTML qui définit la variable CSS. Les styles peuvent ensuite utiliser `font-family: var(--font-brand)` partout sous cet élément.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Quand ce script se charge-t-il par rapport à l’interactivité de la page ?\n\n```\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/analytics.js\" strategy=\"afterInteractive\" />;\n}\n```",
    "options": [
      "Après l’hydratation, sans bloquer le premier affichage",
      "Avant l’envoi de tout HTML, à la position `<head>` bloquant l’analyseur",
      "Uniquement lorsque l’événement `load` de la fenêtre s’est déclenché et que le thread principal est libre",
      "Jamais ; `afterInteractive` est invalide"
    ],
    "correctIndex": 0,
    "explanation": "`afterInteractive` charge le script après l’hydratation de la page, donc il ne bloque pas le rendu initial. Cela convient aux analyses et widgets inutiles pour le premier affichage.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Qu’active les utilitaires Tailwind tels que `className=\"flex p-4\"` dans ce projet App Router ?\n\n```\n// app/globals.css\n@import \"tailwindcss\";\n// app/layout.tsx\nimport \"./globals.css\";\n```",
    "options": [
      "Le composant `next/script`",
      "L’import de la feuille de style Tailwind une fois dans le CSS global du layout racine, traité par le build",
      "L’ajout de classes à `public/tailwind.js`",
      "L’import de Tailwind séparément dans chaque composant"
    ],
    "correctIndex": 1,
    "explanation": "Le CSS global importé dans le layout racine s’applique à toute l’application. L’import Tailwind dans `globals.css` est traité au moment du build, rendant ses classes utilitaires disponibles par nom dans les composants.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Cette page dashboard lève une erreur pendant le rendu. Que voit l’utilisateur, et qu’advient-il de `/about` ?\n\n```\n// app/dashboard/error.tsx\n\"use client\"\nexport default function Error() { return <p>Dashboard failed</p>; }\n// app/dashboard/page.tsx throws new Error(\"boom\")\n```",
    "options": [
      "Toute l’application affiche un écran blanc",
      "`/about` affiche aussi « Dashboard failed »",
      "Le segment dashboard affiche « Dashboard failed », tandis que les routes sans rapport se rendent normalement",
      "Next.js rend silencieusement un dashboard vide"
    ],
    "correctIndex": 2,
    "explanation": "`error.tsx` est une frontière d’erreur client limitée à son segment. Naviguer vers une route sœur hors de ce segment n’est pas affecté.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Pendant que cette page attend ses données, qu’est-ce qui est affiché pour `/feed` ?\n\n```\n// app/feed/loading.tsx\nexport default function Loading() { return <p>Loading feed…</p>; }\n// app/feed/page.tsx\nexport default async function Page() {\n  const data = await fetchData();\n  return <p>{data}</p>;\n}\n```",
    "options": [
      "Un document blanc jusqu’à l’arrivée des données",
      "La page d’erreur du layout racine",
      "La page précédente figée sans retour",
      "« Loading feed… » dans le segment feed pendant la résolution de la page"
    ],
    "correctIndex": 3,
    "explanation": "`loading.tsx` enveloppe le segment dans une frontière Suspense, donc la navigation affiche immédiatement son interface. Le layout partagé qui l’entoure reste monté et interactif.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Qu’est-ce qui est rendu pour `/products/missing` ?\n\n```\n// app/products/[id]/page.tsx\nimport { notFound } from \"next/navigation\";\nexport default function Page() { notFound(); }\n// app/products/[id]/not-found.tsx renders <p>No such product</p>\n```",
    "options": [
      "« No such product » depuis le `not-found.tsx` le plus proche, avec un statut 404",
      "Une page 200 réussie avec un titre vide",
      "La frontière d’erreur du dashboard",
      "Une redirection vers `/products` que le navigateur suit automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "Appeler `notFound()` lève le signal spécial not-found, rendant le `not-found.tsx` le plus proche avec un statut 404. Ce fichier limité l’emporte sur celui de l’application.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Qu’affirme ce test Playwright lorsqu’il est exécuté contre `npm run start` ?\n\n```\nimport { test, expect } from \"@playwright/test\";\ntest(\"home title\", async ({ page }) => {\n  await page.goto(\"/\");\n  await expect(page).toHaveTitle(/Shop/);\n});\n```",
    "options": [
      "Que le build ne contient aucune erreur TypeScript",
      "Que le titre du document de la page d’accueil correspond à /Shop/",
      "Qu’une Server Action renvoie du JSON",
      "Que chaque image a une largeur et une hauteur"
    ],
    "correctIndex": 1,
    "explanation": "Playwright pilote un vrai navigateur, navigue vers la page de production servie, et affirme son titre. Le serveur web doit être en cours d’exécution à l’URL de base configurée pour que le test l’atteigne.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Avec `output: \"standalone\"`, quelle commande sert le `server.js` généré dans un conteneur ?\n\n```\n// Dockerfile excerpt\nCOPY .next/standalone ./\nCMD [\"node\", \"server.js\"]\n```",
    "options": [
      "`next export` sans aucun serveur",
      "`npm run dev` en mode production",
      "`node server.js` depuis le dossier de sortie standalone",
      "`next build` à chaque démarrage du conteneur"
    ],
    "correctIndex": 2,
    "explanation": "La sortie standalone produit un `server.js` autonome plus des dépendances tracées. Les conteneurs exécutent ce point d’entrée Node au lieu d’invoquer `next start` sur le projet complet.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Pourquoi cette image hero utilise-t-elle `priority` ?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" alt=\"Hero\" width={1200} height={600} priority />;\n}\n```",
    "options": [
      "Cela en fait un Client Component",
      "Cela désactive le redimensionnement responsive",
      "Cela convertit le PNG en police",
      "Cela précharge l’image probablement largest-contentful-paint au lieu de la charger paresseusement"
    ],
    "correctIndex": 3,
    "explanation": "`priority` précharge l’image et l’exclut du chargement paresseux, améliorant le largest-contentful-paint pour les médias au-dessus de la ligne de flottaison. Il doit être réservé à ce premier hero, pas à chaque image.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Après `npm run build`, que fait cette commande ?\n\n```\n{ \"scripts\": { \"start\": \"next start -p 4000\" } }\n```",
    "options": [
      "Démarre le serveur de production sur le port 4000",
      "Démarre un serveur de développement avec rechargement à chaud",
      "Reconstruit le projet dans `out/`",
      "Exécute la suite de tests"
    ],
    "correctIndex": 0,
    "explanation": "`next start -p 4000` sert le build de production existant, ici sur le port 4000. Il attend que `next build` ait d’abord produit la sortie `.next`.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Lequel de ces fichiers crée une route publique ?\n- src/components/SearchBox.tsx\n- src/app/search/page.tsx\n- src/lib/format.ts\n- public/banner.png",
    "options": [
      "`src/components/SearchBox.tsx`",
      "`src/app/search/page.tsx`, servant `/search`",
      "`public/banner.png`, servant `/search`",
      "Aucun d’eux ne crée de route"
    ],
    "correctIndex": 1,
    "explanation": "Seul le fichier `page` dans `app` définit une route ; les composants, les bibliothèques et les ressources publiques sont des fichiers de support. La bannière est servie à `/banner.png`, pas comme page.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Un compteur vit dans `app/shop/template.tsx`. En naviguant de `/shop/shoes` à `/shop/hats` — qu’advient-il du compteur ?\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Template({ children }) {\n  const [n, setN] = useState(0);\n  return <div onClick={() => setN(n + 1)}>{children}{n}</div>;\n}\n```",
    "options": [
      "Il conserve sa valeur, comme un layout",
      "Il est stocké dans la chaîne de requête de l’URL",
      "Il se réinitialise à 0 car les templates se remontent à la navigation",
      "Il s’incrémente automatiquement à chaque navigation"
    ],
    "correctIndex": 2,
    "explanation": "Un template crée une nouvelle instance de composant pour chaque navigation vers un segment enfant, donc son état local se réinitialise. Les layouts, au contraire, préservent l’état lors des navigations entre sœurs.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Quel fichier de ce projet Pages Router peut ajouter un attribut `lang=\"en\"` à `<html>` ?\npages/_app.tsx wraps every page\npages/_document.tsx extends ServerDocument methods such as getInitialProps",
    "options": [
      "`pages/_app.tsx`, car il enveloppe les pages",
      "N’importe quel composant de page via un `useEffect`",
      "Un layout de l’App Router fusionné automatiquement",
      "`pages/_document.tsx`, qui contrôle le document serveur"
    ],
    "correctIndex": 3,
    "explanation": "`_document` est le seul fichier du Pages Router autorisé à personnaliser le `<html>` et le `<body>` initiaux sur le serveur. `_app` compose les composants de page à l’intérieur de ce document.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "project-structure"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Avec cette configuration, quel statut et quel emplacement `GET /old/guide` reçoit-il ?\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old/:path*\", destination: \"/new/:path*\", permanent: true }];\n  }\n};\n```",
    "options": [
      "Redirection 308 vers `/new/guide`",
      "Réécriture 200 servant `/old/guide` inchangé",
      "Redirection 307 vers `/`",
      "404 depuis la page not-found"
    ],
    "correctIndex": 0,
    "explanation": "`permanent: true` envoie un 308 mis en cache, et le générique `:path*` transporte `guide` de la source vers la destination. Le navigateur demande ensuite la nouvelle URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Sur quelles capacités React le modèle de rendu de l’App Router s’appuie-t-il ?",
    "options": [
      "Uniquement les composants de classe et `componentDidMount`",
      "Les Server Components, les Server Actions et le streaming avec Suspense",
      "La manipulation du DOM via des refs vers le document",
      "Le rendu côté serveur uniquement de `_app` du Pages Router"
    ],
    "correctIndex": 1,
    "explanation": "L’App Router s’appuie sur des fonctionnalités React pour le rendu serveur : les Server Components, les Server Actions et le streaming basé sur Suspense. Les Client Components sont ajoutés à des frontières explicites dans ce modèle.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "À quoi sert `instrumentation.ts` au démarrage du serveur Next.js ?",
    "options": [
      "Définir le layout racine",
      "Stocker les ressources publiques",
      "Enregistrer une supervision ou télémétrie telle qu’OpenTelemetry au démarrage du serveur",
      "Remplacer `next.config.js`"
    ],
    "correctIndex": 2,
    "explanation": "Le hook d’instrumentation s’exécute une fois au démarrage d’une instance serveur, ce qui en fait l’endroit pour initialiser OpenTelemetry, la remontée d’erreurs ou d’autres intégrations d’observabilité. Il ne définit ni routes ni configuration.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "configuration"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Quelles fonctionnalités sont propres aux conventions de fichiers de l’App Router plutôt qu’au Pages Router ?",
    "options": [
      "La navigation `<Link>` basée sur les fichiers",
      "Le service de fichiers statiques depuis `public`",
      "La récupération de données `getStaticProps`",
      "Les routes parallèles et interceptées définies par les dossiers `@slot` et `(.)`"
    ],
    "correctIndex": 3,
    "explanation": "Les slots et les dossiers d’interception sont des conventions de l’App Router qui composent un layout à partir de plusieurs arbres de routes. Le Pages Router n’a aucune de ces conventions.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "parallel-routes"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Quand `getServerSideProps` s’exécute-t-il dans le Pages Router ?",
    "options": [
      "À chaque requête sur le serveur, en passant des props fraîches à la page",
      "Uniquement une fois au moment du build",
      "Uniquement dans le navigateur après l’hydratation",
      "Uniquement dans les routes API"
    ],
    "correctIndex": 0,
    "explanation": "`getServerSideProps` s’exécute à chaque requête et sérialise ses props renvoyées dans la page. Cela exclut la page de l’optimisation statique au profit de données au moment de la requête.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Quelles formes `next.config.js` peut-il prendre ?",
    "options": [
      "Uniquement un fichier JSON analysé par le navigateur",
      "Un module de configuration JavaScript ou TypeScript, y compris une fonction async renvoyant l’objet de configuration",
      "Uniquement des variables d’environnement",
      "Un fichier CSS avec un commentaire de configuration"
    ],
    "correctIndex": 1,
    "explanation": "La configuration est un module Node et peut exporter directement un objet ou une fonction async qui le calcule. Cette flexibilité lui permet de lire des variables d’environnement au démarrage.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Que fait `compiler: { removeConsole: { exclude: ['error'] } }` dans un build de production ?",
    "options": [
      "Supprime React du bundle",
      "Journalise chaque appel console dans un fichier",
      "Retire les appels console sauf `console.error` pendant la compilation",
      "Désactive toute la gestion d’erreurs"
    ],
    "correctIndex": 2,
    "explanation": "L’option du compilateur utilise des transformations au moment du build pour supprimer les appels `console.*` éligibles de la sortie de production tout en conservant les catégories exclues. C’est un réglage du compilateur, pas un journaliseur d’exécution.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "performance"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Pourquoi une valeur `NEXT_PUBLIC_` n’est-elle pas un commutateur d’exécution pour un bundle client déployé ?",
    "options": [
      "Parce que le navigateur supprime les variables inconnues",
      "Parce que les variables publiques sont chiffrées au repos",
      "Parce qu’elles ne sont lues que par le middleware",
      "Parce que Next.js les intègre au moment du build, donc les changer exige un rebuild pour atteindre ce bundle"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs publiques sont substituées dans le code client lorsque le bundle est construit. Un changement d’environnement d’exécution seul ne peut pas réécrire du code déjà livré aux navigateurs.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Quel risque comporte `typescript.ignoreBuildErrors: true` ?",
    "options": [
      "Les erreurs de types ne font plus échouer `next build`, donc des types cassés peuvent être livrés sans être remarqués",
      "TypeScript est retiré du projet",
      "Chaque page devient dynamique",
      "Les erreurs d’exécution deviennent impossibles"
    ],
    "correctIndex": 0,
    "explanation": "Ignorer les erreurs de build ne supprime que le signal au moment du build ; les incohérences de types sous-jacentes restent dans le source. Cela devrait être une échappatoire temporaire, pas un réglage permanent.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Comment la table des routes de l’App Router est-elle définie par rapport à une configuration de routeur écrite à la main ?",
    "options": [
      "Par un tableau de chaînes de chemin dans `next.config.js`",
      "Par la hiérarchie de dossiers et de fichiers spéciaux sous `app`",
      "Par des entrées dans un objet de route côté client",
      "Par les noms des modules CSS"
    ],
    "correctIndex": 1,
    "explanation": "Les dossiers, les segments dynamiques, les groupes et les fichiers spéciaux sous `app` forment l’arbre des routes. Il n’y a aucun tableau central de routes à garder synchronisé.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Un layout peut-il être un Server Component async qui récupère des données partagées ?",
    "options": [
      "Non ; les layouts doivent être synchrones",
      "Non ; seules les pages peuvent récupérer",
      "Oui ; les layouts peuvent attendre des données serveur et les passer aux enfants serveur ou clients imbriqués",
      "Uniquement via `getServerSideProps`"
    ],
    "correctIndex": 2,
    "explanation": "Les layouts se rendent sur le serveur par défaut et peuvent être `async`, donc ils peuvent charger une fois les données de session ou de navigation pour leur sous-arbre. Les enfants arrivent toujours via des props.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "server-components"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Dans les versions courantes de Next.js, comment les Route Handlers reçoivent-ils les valeurs des segments dynamiques ?",
    "options": [
      "Comme props d’un composant React",
      "Depuis `req.query` sur une requête de style Pages",
      "Uniquement depuis la chaîne d’URL, sans API",
      "Comme un deuxième argument `context` dont `params` est une Promise à attendre"
    ],
    "correctIndex": 3,
    "explanation": "Un handler tel que `GET(request, context)` reçoit `context.params` comme une Promise dans les versions courantes. L’attendre donne les valeurs de segment pour cette requête.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "route-handlers"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Que vaut `params.slug` pour `/docs` avec un catch-all optionnel `[[...slug]]` ?",
    "options": [
      "`undefined`, car aucun segment n’a été capturé",
      "Une chaîne vide toujours",
      "Le tableau `[\"docs\"]`",
      "`null` avec une redirection"
    ],
    "correctIndex": 0,
    "explanation": "Le catch-all optionnel correspond au chemin parent sans aucun segment capturé, laissant `slug` indéfini. Le code doit gérer ce cas au lieu de supposer qu’un tableau est présent.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Pourquoi un projet donnerait-il à différents groupes de routes des layouts racine différents ?",
    "options": [
      "Pour dupliquer la même page d’accueil",
      "Pour fournir des coquilles de document différentes, telles qu’un site marketing et une application authentifiée, à des arbres d’URL distincts",
      "Pour désactiver l’App Router",
      "Pour faire apparaître les noms de groupes dans les URL"
    ],
    "correctIndex": 1,
    "explanation": "Chaque layout racine d’un groupe de routes de premier niveau fournit son propre `<html>` et `<body>` pour les routes de ce groupe. Le nom du groupe lui-même reste hors de l’URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Que signifie l’indépendance des slots de routes parallèles ?",
    "options": [
      "Ils partagent un seul fichier `page.tsx`",
      "Ils doivent tous naviguer ensemble",
      "Chaque slot peut correspondre, se charger et afficher son secours indépendamment des autres",
      "Ils ne sont rendus que côté client"
    ],
    "correctIndex": 2,
    "explanation": "Les slots sont des sous-arbres séparés avec leur propre correspondance et leurs propres secours, donc l’un peut se mettre à jour pendant qu’un autre conserve son contenu. Un layout compose les résultats.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "app-router"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Quel préfixe d’interception atteint un segment à la racine de l’application depuis un dossier profondément imbriqué ?",
    "options": [
      "`(.)`",
      "`(..)`",
      "Uniquement `(..;..)`",
      "`(...)`"
    ],
    "correctIndex": 3,
    "explanation": "Trois points résolvent vers le segment racine quelle que soit la profondeur d’imbrication, tandis que les groupes à un et deux points remontent d’un ou deux niveaux. Cela rend la convention prévisible dans les arbres profonds.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Quel est le comportement de prefetch par défaut d’un `Link` de production vers une route statique ?",
    "options": [
      "Il précharge lorsque le lien entre dans le viewport",
      "Il ne précharge jamais",
      "Il télécharge le site entier",
      "Il précharge uniquement après un clic"
    ],
    "correctIndex": 0,
    "explanation": "En production, `Link` précharge les routes statiques à mesure qu’elles approchent du viewport, de sorte que la navigation semble instantanée. Les routes dynamiques ne préchargent par défaut que leurs parties partagées/de chargement sauf configuration.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Pourquoi `useSearchParams` doit-il être enveloppé dans une frontière Suspense dans une page générée statiquement ?",
    "options": [
      "Pour activer l’Edge Runtime",
      "Parce que les params de recherche font sinon sortir la page du pré-rendu statique vers le rendu client",
      "Parce qu’il renvoie une Promise",
      "Parce qu’il ne peut s’exécuter que dans les Route Handlers"
    ],
    "correctIndex": 1,
    "explanation": "Lire les params de recherche côté client pendant le pré-rendu forcerait un bailout côté client pour toute la frontière. Une frontière Suspense confine ce bailout au composant qui a besoin des valeurs.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Que contrôlent des phases de réécriture telles que `beforeFiles`, `afterFiles` et `fallback` ?",
    "options": [
      "L’ordre de chargement des feuilles de style",
      "Quelles polices sont téléchargées",
      "Quand les réécritures sont vérifiées par rapport aux pages du système de fichiers et aux routes dynamiques",
      "Comment les images sont compressées"
    ],
    "correctIndex": 2,
    "explanation": "Les réécritures `beforeFiles` s’exécutent avant les pages, `afterFiles` après les vérifications du système de fichiers mais avant les routes dynamiques, et `fallback` en dernier. La phase détermine si une vraie page ou une réécriture l’emporte.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "routing"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Quel avantage découle du fait qu’un Server Component soit une fonction async ?",
    "options": [
      "Il peut utiliser les hooks React pour récupérer",
      "Il s’exécute dans le navigateur avec `await`",
      "Il devient automatiquement un Client Component",
      "Il peut attendre directement des données pendant le rendu serveur"
    ],
    "correctIndex": 3,
    "explanation": "Les Server Components async peuvent attendre en ligne des fetchs ou des appels de base de données et se rendre avec les données résolues. Les effets de récupération côté client ne sont pas nécessaires pour ce travail serveur.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Qu’advient-il d’un Client Component pendant la réponse serveur initiale ?",
    "options": [
      "Il est pré-rendu en HTML sur le serveur, puis hydraté dans le navigateur",
      "Il est entièrement ignoré jusqu’à un clic",
      "Il s’exécute toujours uniquement dans un web worker",
      "Il est converti en Server Action"
    ],
    "correctIndex": 0,
    "explanation": "Les Client Components participent au SSR en produisant un HTML initial sur le serveur, après quoi React les hydrate pour l’interactivité. C’est l’interactivité, pas le rendu, qui attend le navigateur.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Que fait `cache()` de React pour une fonction appelée à plusieurs reprises pendant un même rendu serveur ?",
    "options": [
      "La stocke dans localStorage",
      "Mémoïse les résultats par requête afin que des appels identiques partagent une seule exécution",
      "La met en cache pour toujours dans le Data Cache",
      "La déplace chez le client"
    ],
    "correctIndex": 1,
    "explanation": "React `cache()` déduplique les appels avec les mêmes arguments pendant la durée d’un seul rendu de requête. Il ne persiste pas les réponses entre requêtes comme le Data Cache.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Que stocke le Full Route Cache pour une route statique ?",
    "options": [
      "Uniquement des tables de base de données brutes",
      "Uniquement des cookies clients",
      "La charge utile RSC rendue et le HTML afin que la route puisse être servie sans re-rendu",
      "Les source maps de chaque composant"
    ],
    "correctIndex": 2,
    "explanation": "Les routes statiques pré-rendues conservent leur sortie rendue dans le Full Route Cache et sur le serveur/CDN. Un redéploiement ou une revalidation remplace cette réponse stockée.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque `revalidatePath('/blog/[slug]', 'page')` est appelé avec un modèle dynamique ?",
    "options": [
      "Il supprime le dossier blog",
      "Il redirige chaque URL du blog",
      "Il efface l’historique du navigateur",
      "Il invalide les pages en cache correspondant à ce motif de route dynamique"
    ],
    "correctIndex": 3,
    "explanation": "Passer un motif de route avec un type revalide les pages générées pour ce motif plutôt qu’une seule URL littérale. Un chemin littéral ciblerait juste cette page.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Lequel de ces éléments fait rendre une route dynamiquement au lieu de statiquement par défaut ?",
    "options": [
      "L’utilisation d’API au moment de la requête telles que `headers()`, `cookies()` ou un `fetch` non mis en cache",
      "L’export d’un objet `metadata`",
      "L’utilisation d’un layout imbriqué",
      "L’ajout d’un fichier `loading.tsx`"
    ],
    "correctIndex": 0,
    "explanation": "Les API dépendantes de la requête font opter une route pour le rendu dynamique car leurs valeurs diffèrent par visiteur. Les métadonnées, les layouts et les fichiers de chargement seuls ne forcent pas un rendu par requête.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "data-fetching"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Comment l’ISR peut-elle être déclenchée à la demande plutôt que uniquement par le temps ?",
    "options": [
      "En redémarrant le navigateur",
      "En appelant `revalidatePath` ou `revalidateTag` lorsque les données changent, afin que la requête suivante régénère",
      "En supprimant `node_modules`",
      "En changeant le favicon"
    ],
    "correctIndex": 1,
    "explanation": "La revalidation à la demande purge des entrées en cache spécifiques depuis le code applicatif. La requête suivante régénère alors ces pages tandis que les autres pages statiques restent en cache.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Pourquoi placer une frontière Suspense près d’un composant lent améliore-t-il le streaming ?",
    "options": [
      "Cela charge ce composant côté client à la place",
      "Cela désactive le cache pour toute la page",
      "Seul le sous-arbre lent attend derrière son secours tandis que le contenu environnant se diffuse immédiatement",
      "Cela convertit le composant en Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "Le placement de la frontière contrôle le rayon d’impact : une frontière autour du composant lent laisse tout ce qui est en dehors se rendre et s’envoyer d’abord. Une frontière à la racine de la page retiendrait tout le segment.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Quel compromis comporte l’exécution d’une route sur l’Edge Runtime ?",
    "options": [
      "Les routes deviennent uniquement du HTML statique",
      "Chaque requête paie un démarrage serveur complet",
      "Le navigateur doit installer Node.js",
      "Une faible latence près des utilisateurs, au prix d’une surface d’API standard du Web limitée"
    ],
    "correctIndex": 3,
    "explanation": "Les isolates Edge démarrent près de l’utilisateur et passent à l’échelle rapidement, mais ils omettent une grande partie de Node.js. Le travail nécessitant le système de fichiers ou des modules natifs appartient au runtime Node à la place.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Quelles réponses de Route Handler sont éligibles pour une mise en cache statique par défaut ?",
    "options": [
      "Un `GET` sans fonctions dynamiques ni données de requête, qui peut être pré-rendu et mis en cache",
      "Un `POST` qui crée des enregistrements",
      "Un handler lisant les cookies à chaque requête",
      "Un handler renvoyant des en-têtes `Set-Cookie`"
    ],
    "correctIndex": 0,
    "explanation": "Les handlers `GET` mis en cache sans API dynamiques peuvent être traités comme des routes statiques. Les méthodes mutantes et les lectures dépendantes de la requête y renoncent car leurs réponses varient.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "En quoi une route API du Pages Router diffère-t-elle en forme d’un Route Handler de l’App Router ?",
    "options": [
      "Les deux utilisent des exports de méthodes nommés",
      "Les routes API Pages utilisent un seul handler par défaut `(req, res)` qui branche selon `req.method`",
      "Les routes API Pages rendent du JSX",
      "Les Route Handlers utilisent `res.status().json()`"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers API Pages exportent un seul handler par défaut recevant des objets requête et réponse de style Node. Les handlers de l’App Router exportent au contraire des fonctions par méthode renvoyant des réponses Web.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Quelle condition est requise pour les valeurs qu’une Server Action renvoie à un appelant client ?",
    "options": [
      "Elles doivent être des éléments React",
      "Elles doivent être des fonctions",
      "Elles doivent être sérialisables à travers la frontière serveur-client",
      "Elles doivent d’abord être stockées dans des cookies"
    ],
    "correctIndex": 2,
    "explanation": "Les résultats de Server Action voyagent par HTTP vers le client, donc seules les valeurs sérialisables peuvent traverser. Les instances de classe, les fonctions et autres objets non sérialisables sont rejetés.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Que peut faire le Proxy à une requête avant qu’elle n’atteigne une route ?",
    "options": [
      "Exécuter des effets React dans le navigateur",
      "Compiler TypeScript",
      "Rendre le layout racine",
      "Rediriger, réécrire, ou définir des en-têtes de requête et de réponse pour le code en aval"
    ],
    "correctIndex": 3,
    "explanation": "Le Proxy intercepte la requête assez tôt pour rediriger, réécrire vers un autre chemin, ou transmettre des en-têtes modifiés. Les pages et handlers voient ensuite la requête que le Proxy a choisi de laisser passer.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Pourquoi les entrées non contrôlées avec `defaultValue` sont-elles recommandées dans les formulaires de server-action React/Next.js ?",
    "options": [
      "Leur valeur initiale est soumise sans tuyauterie d’état client",
      "Elles désactivent la validation",
      "Elles ne se rendent que côté client",
      "Elles stockent les valeurs dans l’URL"
    ],
    "correctIndex": 0,
    "explanation": "Les entrées non contrôlées laissent le navigateur posséder les valeurs de champ et les soumettre comme FormData, ce qui correspond bien aux formulaires de Server Action. Le serveur lit directement les entrées soumises.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Où `cookies().get(...)` peut-il être lu dans l’App Router ?",
    "options": [
      "Dans un Client Component via un remplacement de `document.cookie`",
      "Dans les Server Components, les Server Functions et les Route Handlers sur le serveur",
      "Uniquement dans `next.config.js`",
      "Uniquement dans les fichiers CSS"
    ],
    "correctIndex": 1,
    "explanation": "L’API cookies de `next/headers` est une API serveur, donc les lectures ont lieu pendant le rendu ou la gestion côté serveur. Le code navigateur utiliserait son propre accès aux cookies pour les cookies non `httpOnly`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-components"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Pourquoi l’objet renvoyé par `headers()` est-il décrit comme en lecture seule ?",
    "options": [
      "Il est gelé par le navigateur",
      "Il reflète un bloc d’en-tête CSS",
      "Les en-têtes de la requête entrante peuvent être inspectés mais pas mutés pour la réponse depuis cette API",
      "Il expire après un rendu"
    ],
    "correctIndex": 2,
    "explanation": "`headers()` expose la requête arrivée, donc les Server Components peuvent lire des valeurs telles que l’hôte ou `referer`. Changer les en-têtes de réponse appartient au Proxy ou à une réponse de Route Handler.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "metadata"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Quelle convention de fichier génère une image de carte sociale à `opengraph-image` pour un segment ?",
    "options": [
      "Placer `og.png` dans `public` et le lier manuellement",
      "L’ajouter à `sitemap.xml`",
      "L’exporter depuis le CSS",
      "Placer une image telle que `opengraph-image.jpg` à côté de la page du segment"
    ],
    "correctIndex": 3,
    "explanation": "Les fichiers d’images spéciaux à côté d’une route sont détectés automatiquement comme l’image Open Graph de ce segment. Le dossier `public` sert les fichiers mais ne les lie pas aux métadonnées d’un segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "images"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Quand `placeholder=\"blur\"` sur `next/image` a-t-il besoin d’un `blurDataURL` ?",
    "options": [
      "Pour les images distantes sans placeholder généré localement",
      "Pour chaque import statique",
      "Uniquement lorsque `priority` est défini",
      "Jamais ; le blur télécharge toujours automatiquement une miniature"
    ],
    "correctIndex": 0,
    "explanation": "Un placeholder de blur a besoin d’une petite valeur en ligne. Les images locales importées statiquement en fournissent une automatiquement, tandis que les URL distantes fournies comme chaînes exigent un `blurDataURL` explicite.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Comment `adjustFontFallback` dans `next/font` aide-t-il la performance web ?",
    "options": [
      "Il supprime le besoin de sous-ensembles",
      "Il dimensionne la police de secours pour réduire le décalage de mise en page pendant le chargement de la police web",
      "Il intègre la police dans chaque image",
      "Il désactive les options `display`"
    ],
    "correctIndex": 1,
    "explanation": "Next.js calcule des métriques de secours afin que le texte occupe presque le même espace avant et après la bascule. Cela réduit le décalage de mise en page cumulatif causé par la substitution de police.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Où un script `beforeInteractive` peut-il être placé dans l’App Router ?",
    "options": [
      "N’importe où dans le corps d’une page",
      "Uniquement dans un Route Handler",
      "Uniquement dans le layout racine, car il doit se trouver dans la région `<head>` du HTML initial",
      "Uniquement dans un fichier CSS"
    ],
    "correctIndex": 2,
    "explanation": "Les scripts `beforeInteractive` sont injectés dans le HTML initial et sont restreints au layout racine dans l’App Router. Un placement au niveau de la page arriverait trop tard pour garantir cette position.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Depuis où les styles globaux peuvent-ils être importés dans l’App Router ?",
    "options": [
      "Uniquement depuis `_app.tsx`",
      "Uniquement depuis `pages/index.tsx`",
      "Uniquement via des balises `<link>`",
      "Depuis n’importe quel layout, page ou composant sous `app`, avec effet pour cette partie de l’arbre"
    ],
    "correctIndex": 3,
    "explanation": "Contrairement au Pages Router, l’App Router permet des imports CSS globaux dans les layouts, pages et composants de `app`. Importer dans le layout racine est le moyen habituel de rendre des styles applicables à tout le site.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "app-router"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Pourquoi `global-error.tsx` doit-il rendre son propre `<html>` et `<body>` ?",
    "options": [
      "Il remplace le layout racine lorsque le layout racine lui-même échoue, donc il doit fournir la coquille du document",
      "Il est rendu dans une iframe",
      "Les navigateurs exigent deux éléments body",
      "Il remplace `not-found.tsx`"
    ],
    "correctIndex": 0,
    "explanation": "Une frontière d’erreur globale se situe en dehors du layout racine, donc la coquille en échec est indisponible. Le secours doit donc fournir lui-même une structure de document complète.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Que préserve l’état de chargement instantané de `loading.tsx` pendant la navigation ?",
    "options": [
      "Un spinner de rechargement complet couvrant tout",
      "Le layout parent et l’interface environnante déjà chargée, pendant que le segment est en attente",
      "Le défilement exact de la page précédente sans mise à jour",
      "Tous les Server Components sans re-rendu"
    ],
    "correctIndex": 1,
    "explanation": "La frontière Suspense automatique est à l’intérieur du layout partagé, donc la navigation peut afficher immédiatement le secours sans démonter ce layout. Seul le segment en attente attend.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Quel `not-found.tsx` gère une URL ne correspondant à aucune route de l’App Router ?",
    "options": [
      "La page du segment le plus proche",
      "L’`error.tsx` d’un segment",
      "Le `app/not-found.tsx` racine",
      "Un fichier dans `public`"
    ],
    "correctIndex": 2,
    "explanation": "Les URL de l’App Router sans correspondance rendent le fichier not-found racine avec un statut 404. Les fichiers au niveau des segments gèrent d’abord les appels `notFound()` dans leurs propres routes.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "app-router"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Dans quel environnement les tests unitaires/de composants avec Jest ou Vitest pour les composants Next.js s’exécutent-ils normalement ?",
    "options": [
      "Un vrai CDN de production",
      "Uniquement dans `next dev`",
      "Dans les Route Handlers",
      "Un DOM simulé tel que jsdom, sans réseau de navigateur réel"
    ],
    "correctIndex": 3,
    "explanation": "Les tests de composants se rendent dans jsdom et simulent des événements, ce qui les rend rapides et isolés. Le comportement navigateur de bout en bout exige toujours un exécuteur de navigateur tel que Playwright.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Pourquoi la sortie standalone convient-elle aux déploiements Docker ?",
    "options": [
      "Elle trace uniquement les fichiers dont le serveur de production a besoin, réduisant l’image",
      "Elle supprime tout le JavaScript",
      "Elle convertit les routes en HTML statique",
      "Elle exécute le build dans le navigateur"
    ],
    "correctIndex": 0,
    "explanation": "Next.js trace les fichiers requis dans le dossier standalone, donc un conteneur peut copier ce runtime minimal. Cela évite de livrer le source et les dépendances de développement dans l’image.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Comment garder une lourde bibliothèque dans un Server Component réduit-il la taille du bundle client ?",
    "options": [
      "Cela précharge la bibliothèque dans chaque page",
      "Son code reste dans le bundle serveur et n’est jamais envoyé au navigateur",
      "Cela compresse la bibliothèque en CSS",
      "Cela déplace la bibliothèque dans `public`"
    ],
    "correctIndex": 1,
    "explanation": "Les imports réservés au serveur sont exécutés et bundlés sur le serveur, donc leurs octets ne sont pas téléchargés par les clients. Seul le résultat sérialisé traverse vers le navigateur.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "server-components"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Quelles optimisations intégrées Next.js fournit-il sans ajouter de plugins d’optimisation séparés ?",
    "options": [
      "Uniquement le routage",
      "Uniquement les réinitialisations CSS",
      "L’optimisation des images, des polices et des scripts via `next/image`, `next/font` et `next/script`",
      "Uniquement les exécuteurs de test"
    ],
    "correctIndex": 2,
    "explanation": "Le framework livre des optimisations au niveau des composants pour les images, les polices et les scripts en plus du routage et du rendu. Elles s’intègrent au pipeline de build plutôt que d’exiger des enveloppes.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "performance"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Quel répertoire généré doit être ignoré par git dans un projet Next.js ?",
    "options": [
      "`app`",
      "`public`",
      "`src`",
      "`.next`, le répertoire de sortie du build"
    ],
    "correctIndex": 3,
    "explanation": "`.next` contient la sortie générée du build et du cache qui est recréée par `next build` et `next dev`. Le commiter créerait des conflits entre machines et déploiements.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "deployment"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Un `page.tsx` de l’App Router peut-il être une fonction async ?",
    "options": [
      "Oui ; il peut attendre des données serveur avant de renvoyer du JSX",
      "Non ; les pages doivent être des composants de classe",
      "Non ; les pages async exigent une directive use client",
      "Seuls les Route Handlers peuvent être async"
    ],
    "correctIndex": 0,
    "explanation": "Les pages sont des Server Components par défaut et peuvent être async, en attendant des fetchs avant le rendu. Ajouter une directive use client les déplacerait chez le client et changerait ce comportement.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "server-components"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Quelles API du Pages Router fournissent la récupération de données au moment du build et au moment de la requête ?",
    "options": [
      "`generateStaticParams` et `cacheLife`",
      "`getStaticProps`/`getStaticPaths` pour le moment du build et `getServerSideProps` par requête",
      "Les Server Actions et `revalidateTag`",
      "`use server` et `cookies()`"
    ],
    "correctIndex": 1,
    "explanation": "Le Pages Router associe `getStaticProps` et `getStaticPaths` pour le pré-rendu avec `getServerSideProps` pour les props par requête. L’App Router substitue les Server Components et les API de cache à ce modèle.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Que configure une entrée `headers()` dans `next.config.js` ?",
    "options": [
      "Des en-têtes de requête lisibles en CSS",
      "La sortie de la console du navigateur",
      "Des en-têtes de réponse personnalisés appliqués aux routes correspondantes",
      "L’ordre des polices dans `<head>`"
    ],
    "correctIndex": 2,
    "explanation": "`headers()` de configuration renvoie des règles source/clé/valeur que Next.js applique aux réponses correspondantes. Ce sont des en-têtes de réponse, distincts des en-têtes de requête lus par `headers()`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "configuration",
      "headers"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Qu’est-ce que l’exécution de cette commande change pour la machine du développeur ?\nTerminal: npx next telemetry disable",
    "options": [
      "Elle désactive React Strict Mode",
      "Elle supprime `node_modules`",
      "Elle arrête le serveur de développement",
      "Elle fait sortir cette machine de la collecte de télémétrie anonyme de Next.js"
    ],
    "correctIndex": 3,
    "explanation": "La sous-commande telemetry contrôle la collecte de données d’usage anonymes de Next.js pour l’installation locale. Elle n’affecte ni le code de l’application, ni la sortie du build, ni les serveurs en cours d’exécution.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "configuration"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Une requête pour `/favicon.ico` arrive et ce fichier existe. Comment est-il servi ?\nProject: src/app/favicon.ico",
    "options": [
      "Automatiquement comme icône de l’application depuis la convention du répertoire `app`",
      "Uniquement si chaque page lie vers `/src/app/favicon.ico`",
      "Depuis `public` sous `/app/favicon.ico`",
      "Il renvoie un 404 car les icônes doivent vivre dans `pages`"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers de métadonnées de l’App Router dans `app` sont servis à leurs URL conventionnelles sans liens manuels. Un emplacement `src/app` fonctionne de la même façon lorsque le projet utilise un répertoire `src`.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Le compteur est cliqué deux fois sur `/docs/guide`, puis l’utilisateur navigue vers `/docs/api`. Quelle valeur le layout partagé affiche-t-il ?\napp/docs/layout.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Layout({ children }) {\n  const [n, setN] = useState(0);\n  return <div onClick={() => setN(n + 1)}>{children}<span>{n}</span></div>;\n}\n```",
    "options": [
      "Il se réinitialise à 0, car les layouts se remontent par enfant",
      "Il affiche toujours 2, car le layout partagé reste monté lors de la navigation entre sœurs",
      "Il affiche à la place l’ancien titre de page",
      "Il lève une erreur car l’état ne peut pas vivre dans les layouts"
    ],
    "correctIndex": 1,
    "explanation": "La navigation entre enfants du même layout ne remonte pas ce layout, donc son état client survit. C’est la différence clé par rapport à un `template.tsx` dans le même segment.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Quand ce titre du Pages Router est-il récupéré et rendu ?\npages/about.tsx\n\n```\nexport async function getStaticProps() {\n  return { props: { title: \"About us\" } };\n}\nexport default function About({ title }) { return <h1>{title}</h1>; }\n```",
    "options": [
      "Dans le navigateur après chaque clic",
      "Sur le serveur pour chaque requête pour toujours",
      "Une fois au moment du build, puis servi comme page pré-rendue avec ce titre",
      "Uniquement dans une route API"
    ],
    "correctIndex": 2,
    "explanation": "`getStaticProps` s’exécute au moment du build et ses props sont intégrées à la page pré-rendue. Les requêtes ultérieures servent ce résultat statique sans ré-exécuter la fonction.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Quel chemin de base le serveur de production utilise-t-il au démarrage avec cette fonction de configuration ?\n\n```\nmodule.exports = async () => {\n  return { basePath: process.env.BASE_PATH || \"\" };\n};\n// environment: BASE_PATH=/portal\n```",
    "options": [
      "`/` car la configuration async est ignorée",
      "L’URL du navigateur, inchangée",
      "`/docs` codé en dur par Next.js",
      "`/portal`, résolu par Node.js au chargement de la configuration"
    ],
    "correctIndex": 3,
    "explanation": "Une fonction de configuration async est attendue par Node.js au démarrage, donc les valeurs d’environnement présentes à ce moment façonnent les options. L’application est ensuite servie sous `/portal`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Que se passe-t-il lorsqu’une page rend cette image distante à l’exécution ?\n\n```\nmodule.exports = { images: { remotePatterns: [{ protocol: \"https\", hostname: \"images.example.com\" }] } };\n<Image src=\"https://images.example.com/shoe.png\" alt=\"Shoe\" width={400} height={300} />\n```",
    "options": [
      "L’image HTTPS est autorisée par le motif correspondant",
      "Next.js bloque toujours les images distantes",
      "L’image est récupérée depuis `public` à la place",
      "Seules les URL HTTP sont optimisées, donc HTTPS est rejeté"
    ],
    "correctIndex": 0,
    "explanation": "Le motif autorise les images HTTPS depuis ce nom d’hôte exact, donc le chargeur par défaut optimise la requête. Un autre hôte ou protocole serait rejeté.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Jest s’exécute avec `NODE_ENV=test`. Quelle valeur ce code lit-il en premier ?\n\n```\nasync function getApi() { return process.env.API_URL; }\n// .env.test.local: API_URL=https://test.example.com\n// .env.local: API_URL=https://dev.example.com\n```",
    "options": [
      "La valeur dev, car `.env.local` l’emporte toujours",
      "La valeur de test depuis `.env.test.local`, chargé pour l’environnement de test",
      "Une chaîne vide, car les fichiers env sont réservés au build",
      "Une valeur depuis `public`"
    ],
    "correctIndex": 1,
    "explanation": "Next.js charge les fichiers spécifiques à l’environnement courant (`NODE_ENV`), avec `.env.test.local` prioritaire en test. Cela garde les endpoints de test séparés des valeurs de développement.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "testing"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Avec ce réglage, qu’advient-il de `next build` pour l’erreur de type ci-dessous ?\n\n```\n// next.config.js\nmodule.exports = { typescript: { ignoreBuildErrors: true } };\n// app/page.tsx: const n: number = \"three\";\n```",
    "options": [
      "Le build échoue toujours bruyamment",
      "TypeScript est désactivé à l’exécution",
      "Le build passe malgré l’erreur, masquant l’incohérence jusqu’à ce qu’elle cause un problème d’exécution",
      "La chaîne est convertie automatiquement en NaN"
    ],
    "correctIndex": 2,
    "explanation": "`ignoreBuildErrors` supprime les échecs de vérification de types pendant le build de production. Le code erroné peut toujours être émis, donc le défaut remonte plus tard au lieu du moment du build.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Quelle URL rend cette page de groupe et dynamique ?\napp/(shop)/items/[id]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { id } = await params;\n  return <p>Item {id}</p>;\n}\n```",
    "options": [
      "`/shop/items/42`",
      "`/items/[id]` littéralement",
      "Uniquement `/`",
      "`/items/42`, affichant « Item 42 »"
    ],
    "correctIndex": 3,
    "explanation": "Le groupe `(shop)` disparaît du chemin, laissant `/items/[id]`. Visiter `/items/42` fournit donc `id=\"42\"` à la page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-groups"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Qu’affiche l’en-tête lors d’une requête d’un utilisateur connecté nommé « Mina » ?\napp/layout.tsx\n\n```\nexport default async function Layout({ children }) {\n  const user = await getCurrentUser();\n  return <html><body><Header name={user.name} />{children}</body></html>;\n}\n```",
    "options": [
      "« Mina », récupéré sur le serveur dans le layout async et passé à l’en-tête",
      "Un nom vide, car les layouts ne peuvent pas récupérer",
      "Le nom saisi dans une entrée cliente",
      "Une valeur lue depuis `localStorage` pendant le SSR"
    ],
    "correctIndex": 0,
    "explanation": "Le layout racine async attend l’utilisateur courant sur le serveur et transmet une simple chaîne vers le bas. L’en-tête reçoit cette valeur qu’il soit un composant serveur ou client.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "server-components"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Quelles pages d’auteurs ce fichier génère-t-il ?\napp/authors/[name]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ name: \"ada\" }, { name: \"grace\" }];\n}\nexport default function Page() { return <p>Author</p>; }\n```",
    "options": [
      "Uniquement `/authors`",
      "`/authors/ada` et `/authors/grace`",
      "Chaque auteur jamais créé",
      "Aucune page d’auteur, car les params viennent uniquement des liens"
    ],
    "correctIndex": 1,
    "explanation": "Chaque objet renvoyé devient un chemin concret pour le segment dynamique. La sortie du build contient donc les pages ada et grace.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Qu’est-ce qui se rend pour `/docs` avec ce catch-all optionnel ?\napp/docs/[[...slug]]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug ? slug.join(\"/\") : \"Docs home\"}</p>;\n}\n```",
    "options": [
      "Un 404, car slug est vide",
      "Le texte littéral `[[...slug]]`",
      "« Docs home », car `slug` est indéfini pour le chemin parent",
      "« undefined » comme valeur du slug"
    ],
    "correctIndex": 2,
    "explanation": "Le catch-all optionnel correspond à la route parente `/docs` sans aucun segment capturé. Le ternaire prend donc sa branche de secours et rend « Docs home ».",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Quelle coquille enveloppe chaque page ?\napp/(public)/layout.tsx renders a marketing header\napp/(app)/layout.tsx renders an app sidebar\napp/(public)/pricing/page.tsx\napp/(app)/settings/page.tsx",
    "options": [
      "Les deux pages reçoivent les deux coquilles",
      "Aucune page ne reçoit de layout",
      "La barre latérale enveloppe `/pricing`",
      "`/pricing` reçoit l’en-tête marketing et `/settings` reçoit la barre latérale de l’application"
    ],
    "correctIndex": 3,
    "explanation": "Chaque page hérite du layout de son propre groupe de routes tandis que le nom du groupe reste hors de l’URL. Les deux arbres d’URL peuvent donc avoir des coquilles racine différentes.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Un utilisateur charge directement `/feed/photo/5` dans un nouvel onglet. Qu’apparaît-il dans le slot `@modal` ?\n\n```\n// app/@modal/default.tsx returns null\n// app/@modal/(.)photo/[id]/page.tsx renders a dialog\n// app/feed/photo/[id]/page.tsx renders the full photo page\n```",
    "options": [
      "Rien depuis le slot modal (`default.tsx` renvoie null) ; la page photo complète se rend",
      "La boîte de dialogue interceptée, car les chargements directs interceptent aussi",
      "À la fois la boîte de dialogue et la page complète deux fois",
      "Un 404 pour tout le layout car aucune page de slot ne correspond"
    ],
    "correctIndex": 0,
    "explanation": "Lors d’un chargement direct, il n’y a aucune navigation cliente à intercepter, donc la page canonique correspond dans `children` et le slot sans correspondance retombe sur `default.tsx`. Renvoyer null laisse ce slot vide.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Quelle URL canonique ce dossier d’interception cible-t-il depuis l’intérieur de `app/feed` ?\napp/feed/(..)photo/[id]/page.tsx",
    "options": [
      "`/feed/photo/[id]` au même niveau",
      "`/photo/[id]`, un niveau au-dessus de `feed`",
      "Chaque URL photo de l’application",
      "Uniquement `public/photo/[id]`"
    ],
    "correctIndex": 1,
    "explanation": "`(..)` remonte exactement d’un segment depuis le dossier qui le contient. Défini dans `feed`, il intercepte la route `/photo/…` au niveau frère au lieu d’un item de feed imbriqué.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "En production, quel comportement de prefetch ce lien choisit-il ?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/billing\" prefetch={false}>Billing</Link>;\n}\n```",
    "options": [
      "Il précharge toujours immédiatement au montage",
      "Il ne peut jamais être préchargé, même après interaction",
      "Il saute le prefetch du viewport, bien que le survol puisse toujours déclencher un prefetch en production",
      "Il transforme le lien en simple formulaire GET"
    ],
    "correctIndex": 2,
    "explanation": "`prefetch={false}` désactive le prefetch automatique du viewport. Survoler le lien en production peut toujours démarrer un prefetch, donc le flag est une retenue, pas une interdiction absolue.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Que rapporte `next build` pour ce composant de page pré-rendu statiquement ?\napp/search/page.tsx\n\n```\n\"use client\"\nimport { useSearchParams } from \"next/navigation\";\nexport default function Search() {\n  return <p>{useSearchParams().get(\"q\")}</p>;\n}\n// No Suspense boundary wraps Search\n```",
    "options": [
      "Rien ; les params de recherche sont toujours statiques",
      "Il redirige automatiquement vers `/search`",
      "Il convertit la page en route API",
      "Un avertissement de bailout CSR : `useSearchParams` a besoin d’une frontière Suspense pendant le pré-rendu"
    ],
    "correctIndex": 3,
    "explanation": "Sans frontière, lire les params de recherche pendant la génération statique fait sortir la page du pré-rendu. Envelopper le lecteur dans Suspense confine ce bailout au composant qui a besoin de la requête.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "static-generation"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Un vrai `app/promo/page.tsx` existe. Avec cette configuration, qu’advient-il de `GET /promo` ?\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/promo\", destination: \"/sale\", permanent: false }];\n  }\n};\n```",
    "options": [
      "Une redirection temporaire vers `/sale` a lieu avant que la page du système de fichiers soit considérée",
      "La page promo se rend car les routes du système de fichiers l’emportent",
      "Les deux réponses sont combinées",
      "Next.js supprime le fichier de page"
    ],
    "correctIndex": 0,
    "explanation": "Les redirections de configuration sont évaluées avant les routes du système de fichiers. La redirection temporaire intercepte donc `/promo` même si une page existe là.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "D’où viennent les produits de cette liste cliente ?\napp/page.tsx\n\n```\nexport default async function Page() {\n  const products = await db.products();\n  return <PriceList products={products} />;\n}\napp/price-list.tsx\n\"use client\"\nexport default function PriceList({ products }) {\n  return <ul>{products.map((p) => <li key={p.id}>{p.name}</li>)}</ul>;\n}\n```",
    "options": [
      "D’un fetch côté client dans `useEffect`",
      "Récupérés sur le serveur et passés comme props sérialisables à la liste cliente",
      "Lus par extraction du HTML de la page",
      "Stockés dans un cookie par le pilote de base de données"
    ],
    "correctIndex": 1,
    "explanation": "La page Server Component attend la base de données et envoie des données produits simples à travers la frontière. Le composant client rend uniquement ces données et hydrate son interactivité.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "De quel côté `<Chart />` se rend-il dans cette composition ?\napp/page.tsx\n\n```\nexport default function Page() {\n  return <Shell><Chart /></Shell>;\n}\napp/chart.tsx\nexport default async function Chart() {\n  const rows = await db.rows();\n  return <p>{rows.length}</p>;\n}\napp/shell.tsx\n\"use client\"\nexport default function Shell({ children }) { return <section>{children}</section>; }\n```",
    "options": [
      "Entièrement dans le navigateur, car Shell est un composant client",
      "Il disparaît car les enfants ne peuvent pas traverser les frontières",
      "Sur le serveur ; Shell le reçoit déjà rendu comme `children`",
      "Uniquement après un fetch `useEffect`"
    ],
    "correctIndex": 2,
    "explanation": "React rend les enfants serveur avant de les passer dans l’enveloppe cliente, donc le graphique async reste sur le serveur. La coquille cliente gagne en interactivité autour d’un contenu rendu côté serveur.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Combien de fois la requête utilisateur sous-jacente s’exécute-t-elle dans cette requête ?\n\n```\nimport { cache } from \"react\";\nconst getUser = cache(async () => db.user());\nexport default async function Page() {\n  const a = await getUser();\n  const b = await getUser();\n  return <p>{a.name}{b.name}</p>;\n}\n```",
    "options": [
      "Deux fois, une par appel",
      "Une fois par heure",
      "Jamais, car cache mémoïse pour toujours",
      "Une fois pour ce rendu, car React `cache()` déduplique les appels identiques par requête"
    ],
    "correctIndex": 3,
    "explanation": "React `cache()` mémoïse la fonction enveloppée pour la requête serveur courante, donc le deuxième appel identique réutilise le premier résultat. Une nouvelle requête démarre une nouvelle portée de mémoïsation.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Pourquoi cette page est-elle rendue par requête en production ?\n\n```\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const ua = (await headers()).get(\"user-agent\");\n  const res = await fetch(\"https://api.example.com/feed\", { cache: \"no-store\" });\n  return <p>{ua}</p>;\n}\n```",
    "options": [
      "À la fois la lecture dynamique `headers()` et le fetch `no-store` la font sortir du cache statique",
      "Les layouts forcent toujours le rendu dynamique",
      "Le fetch dans une page est toujours une erreur",
      "Les routes statiques ne peuvent pas lire user-agent"
    ],
    "correctIndex": 0,
    "explanation": "Les en-têtes de requête diffèrent par visiteur et le fetch non mis en cache doit s’exécuter frais, donc la route ne peut pas être pré-rendue une fois pour tous. Next.js la rend dynamiquement.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "headers"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Après la modification du produit 42 par un administrateur, cette action s’exécute. Quelles pages s’actualisent ensuite ?\n\n```\n\"use server\"\nimport { revalidatePath } from \"next/cache\";\nexport async function updateProduct() {\n  await db.update(42);\n  revalidatePath(\"/products/[id]\", \"page\");\n}\n```",
    "options": [
      "Uniquement l’onglet du navigateur de l’administrateur",
      "Les pages en cache correspondant au motif `/products/[id]` sont invalidées pour régénération",
      "Tout le déploiement est reconstruit",
      "Uniquement les images statiques sont actualisées"
    ],
    "correctIndex": 1,
    "explanation": "Revalider un motif dynamique avec le type `page` cible chaque page générée pour cette route. La visite suivante d’un produit concerné le régénère avec les nouvelles données.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Que fait `next build` avec cette route ?\napp/status/page.tsx\n\n```\nexport const dynamic = \"force-static\";\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/status\", { cache: \"force-cache\" });\n  return <p>ok</p>;\n}\n```",
    "options": [
      "La rend à chaque requête pour toujours",
      "Échoue car le fetch est interdit dans les pages statiques",
      "La pré-rend au moment du build et sert le résultat statique",
      "La déplace vers l’Edge Runtime"
    ],
    "correctIndex": 2,
    "explanation": "`force-static` fait opter la route pour le pré-rendu statique, et le fetch forcé en cache est résolu au moment du build. Les requêtes servent ensuite la sortie stockée.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Un conservateur publie une correction et appelle le webhook ci-dessous. Quand `/news` l’affiche-t-elle ?\napp/api/revalidate/route.ts\n\n```\nexport async function POST() {\n  revalidateTag(\"news\");\n  return Response.json({ ok: true });\n}\n// /news fetches with next: { tags: [\"news\"] }\n```",
    "options": [
      "Immédiatement pour les visiteurs déjà chargés, sans requête",
      "Uniquement après un redéploiement complet",
      "Jamais ; les tags exigent un changement de layout",
      "Lors de la requête suivante après la purge du tag, lorsque `/news` se régénère"
    ],
    "correctIndex": 3,
    "explanation": "Purger le tag `news` invalide le fetch en cache, donc la requête suivante vers `/news` re-récupère et régénère la page. Les onglets de navigateur déjà ouverts conservent ce qu’ils ont chargé.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Qu’est-ce qui arrive dans le premier morceau diffusé pour cette page ?\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <main><h1>Account</h1><Suspense fallback={<p>Loading profile…</p>}><Profile /></Suspense><Suspense fallback={<p>Loading orders…</p>}><Orders /></Suspense></main>;\n}\n```",
    "options": [
      "Le titre plus les deux secours, chaque section se diffusant à mesure qu’elle se résout",
      "Rien tant que Profile et Orders ne sont pas tous deux terminés",
      "Uniquement Orders, car il est le dernier",
      "Une erreur côté client car Suspense n’a besoin que d’une frontière par page"
    ],
    "correctIndex": 0,
    "explanation": "Chaque frontière Suspense se diffuse indépendamment, donc la coquille et les secours s’envoient d’abord. Les sections plus rapides remplacent leurs secours sans attendre leurs frères plus lents.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Où cette page se rend-elle ?\napp/api/geo/route.ts\n\n```\nexport const runtime = \"edge\";\nexport async function GET(request) {\n  return Response.json({ url: request.nextUrl.pathname });\n}\n```",
    "options": [
      "Dans le navigateur comme Client Component",
      "Sur l’Edge Runtime en utilisant les API de requête standard du Web",
      "Uniquement au moment du build, jamais par requête",
      "Dans `public` comme fichier statique"
    ],
    "correctIndex": 1,
    "explanation": "La configuration de segment `runtime = \"edge\"` place ce handler dans l’Edge Runtime. Il traite la requête près de l’utilisateur avec les API `Request`/`Response`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Sans API dynamiques dans ce handler, comment sa réponse `GET` est-elle traitée ?\napp/api/version/route.ts\n\n```\nexport async function GET() {\n  return Response.json({ version: 3 });\n}\n```",
    "options": [
      "Comme une navigation cliente uniquement",
      "Comme une méthode rejetée car GET a besoin d’une page",
      "Elle peut être pré-rendue et mise en cache comme une réponse `GET` statique",
      "Comme un résultat de Server Action"
    ],
    "correctIndex": 2,
    "explanation": "Un handler `GET` sans appels dépendants de la requête peut être généré statiquement et mis en cache. Ajouter des cookies, des en-têtes ou des données `no-store` le rendrait dynamique.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Que reçoit une requête `PUT /api/ping` ?\npages/api/ping.ts\n\n```\nexport default function handler(req, res) {\n  if (req.method !== \"GET\") {\n    res.status(405).json({ error: \"Method not allowed\" });\n    return;\n  }\n  res.status(200).json({ ok: true });\n}\n```",
    "options": [
      "HTTP 200 avec `{ \"ok\": true }`",
      "Une page React rendue",
      "Une redirection vers `/`",
      "HTTP 405 avec `{ \"error\": \"Method not allowed\" }`"
    ],
    "correctIndex": 3,
    "explanation": "Le seul handler API Pages branche selon `req.method`, donc les requêtes non-GET prennent le chemin 405 dans ce code. Les handlers de l’App Router s’appuieraient au contraire sur des exports par méthode et la gestion 405 du framework.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Un utilisateur soumet un titre vide. Qu’affiche le formulaire ?\n\n```\n\"use client\"\nimport { useActionState } from \"react\";\nimport { createPost } from \"./actions\";\nexport function Form() {\n  const [state, action] = useActionState(createPost, { message: \"\" });\n  return <form action={action}><p>{state.message}</p><input name=\"title\" /></form>;\n}\n// createPost returns { message: \"Title is required\" } for empty input\n```",
    "options": [
      "« Title is required » depuis l’état d’action renvoyé au client",
      "Un rechargement complet avec l’entrée comme URL",
      "L’objet FormData brut rendu comme texte",
      "Rien, car les actions ne peuvent pas renvoyer d’erreurs"
    ],
    "correctIndex": 0,
    "explanation": "`useActionState` stocke la valeur sérialisable renvoyée par la Server Function et re-rend avec elle. La branche du titre vide affiche donc son message à côté du champ.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Quelles requêtes passent par ce Proxy ?\n\n```\nexport const config = {\n  matcher: [\"/account/:path*\", \"/checkout/:path*\"]\n};\nexport function proxy() { return; }\n```",
    "options": [
      "Uniquement `/`",
      "Les requêtes sous `/account/...` et `/checkout/...`, mais pas `/about`",
      "Chaque requête y compris les fichiers statiques",
      "Aucune requête, car les tableaux sont invalides"
    ],
    "correctIndex": 1,
    "explanation": "Chaque motif de matcher limite l’exécution du Proxy aux chemins qu’il décrit. Les sous-arbres `/account` et `/checkout` correspondent ici, tandis que les routes sans rapport sautent entièrement le Proxy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Que reçoit `deletePost` lorsque le bouton Delete est cliqué ?\n\n```\nasync function deletePost(id, formData) {\n  \"use server\";\n  await db.remove(id);\n}\nexport default function Row({ id }) {\n  const action = deletePost.bind(null, id);\n  return <form action={action}><button>Delete</button></form>;\n}\n```",
    "options": [
      "Uniquement l’élément bouton cliqué",
      "L’objet props complet de la page",
      "L’`id` lié d’abord, suivi du `FormData` soumis",
      "Un objet `Request` comme premier argument"
    ],
    "correctIndex": 2,
    "explanation": "`bind` préfixe l’id de la ligne aux arguments de l’action, et la soumission du formulaire fournit le FormData après lui. La fonction serveur reçoit donc `(id, formData)` dans cet ordre.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Qu’advient-il du cookie `draft` après l’exécution de cette action ?\n\n```\n\"use server\"\nimport { cookies } from \"next/headers\";\nexport async function discardDraft() {\n  (await cookies()).delete(\"draft\");\n}\n```",
    "options": [
      "Il est masqué uniquement dans cet onglet",
      "Il passe dans `localStorage`",
      "Il est renommé en `session`",
      "La réponse l’expire, donc le navigateur cesse de l’envoyer ensuite"
    ],
    "correctIndex": 3,
    "explanation": "Supprimer via l’API cookies serveur envoie un cookie expiré dans la réponse. Le navigateur supprime cette entrée au lieu de l’envoyer lors des requêtes ultérieures.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Quel hôte ce handler rapporte-t-il derrière un proxy transmettant `x-forwarded-host: shop.example.com` ?\n\n```\nimport { headers } from \"next/headers\";\nexport async function GET() {\n  const h = await headers();\n  return Response.json({ host: h.get(\"x-forwarded-host\") });\n}\n```",
    "options": [
      "`shop.example.com` depuis l’en-tête de requête transmis",
      "`localhost:3000` toujours",
      "`null`, car les en-têtes host sont retirés",
      "La valeur de la propriété CSS `host`"
    ],
    "correctIndex": 0,
    "explanation": "`headers()` expose les en-têtes de requête transmis tels que reçus. Lire `x-forwarded-host` rapporte donc l’hôte public fourni par un proxy de confiance.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Quel titre Open Graph `/gear` émet-il avec ces métadonnées de layout ?\n\n```\nexport const metadata = {\n  title: { default: \"Trail Shop\", template: \"%s · Trail Shop\" },\n  openGraph: { title: \"Gear guide\" }\n};\n// app/gear/page.tsx exports no metadata of its own\n```",
    "options": [
      "Le texte brut du modèle `%s`",
      "`Gear guide` hérité du titre openGraph du layout",
      "Un titre vide car la page n’en définit aucun",
      "`Trail Shop` comme page HTML"
    ],
    "correctIndex": 1,
    "explanation": "Les métadonnées héritent dans l’arbre segment par segment, donc le `openGraph.title` du layout s’applique jusqu’à ce qu’un enfant le surcharge. Cette page ne définit aucune métadonnée, donc la valeur héritée est émise.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Quel chargement d’image cette configuration autorise-t-elle ?\n\n```\nmodule.exports = {\n  images: { remotePatterns: [{ protocol: \"https\", hostname: \"cdn.shop.com\", pathname: \"/products/**\" }] }\n};\n// Candidates: https://cdn.shop.com/products/shoe.png and https://evil.example.com/products/shoe.png\n```",
    "options": [
      "L’un ou l’autre hôte, car le pathname suffit",
      "Uniquement `evil.example.com`, car il se trie en premier",
      "L’image `cdn.shop.com/products/...` ; l’autre hôte ne correspond pas au motif",
      "Aucune, car les motifs distants exigent `fill`"
    ],
    "correctIndex": 2,
    "explanation": "Tous les champs du motif doivent correspondre ensemble : protocole, nom d’hôte et pathname. Le chemin produit du CDN de la boutique correspond, tandis que l’hôte sans rapport est rejeté par l’optimiseur d’images.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Le texte polonais utilise des caractères hors du sous-ensemble latin basique. Que se passe-t-il avec cette police ?\n\n```\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"] });\nexport default function Layout({ children }) {\n  return <main className={inter.className}>{children}</main>;\n}\n```",
    "options": [
      "Next.js télécharge Inter depuis Google à l’exécution par requête",
      "Le milieu des mots est blanchi par le build",
      "Il ajoute automatiquement chaque glyphe hors ligne",
      "Seuls les glyphes du sous-ensemble latin sont bundlés ; les caractères nécessitant un autre sous-ensemble ont besoin que ce sous-ensemble soit ajouté"
    ],
    "correctIndex": 3,
    "explanation": "`subsets: [\"latin\"]` limite les fichiers de police auto-hébergés à cet ensemble de caractères. Le texte nécessitant des glyphes Latin Extended exige l’ajout du sous-ensemble pertinent aux options de la police.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Où dans le document ce script aboutit-il lorsque le layout racine le rend ?\n\n```\n// app/layout.tsx\nimport Script from \"next/script\";\nexport default function Layout({ children }) {\n  return <html><head><Script id=\"theme-init\" strategy=\"beforeInteractive\" src=\"/theme.js\" /></head><body>{children}</body></html>;\n}\n```",
    "options": [
      "Injecté dans le HTML initial avant l’hydratation interactive, depuis le layout racine",
      "Ajouté à la fin de `<body>` uniquement après le chargement de la fenêtre",
      "Exécuté par l’Edge Runtime",
      "Stocké dans le bundle CSS"
    ],
    "correctIndex": 0,
    "explanation": "Les scripts `beforeInteractive` du layout racine sont inclus dans le HTML initial afin de s’exécuter avant le code d’hydratation de Next.js. Ce placement convient à une petite initialisation de thème qui doit précéder l’affichage.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "La classe `.missing` n’a jamais été définie dans le module. Avec quoi ceci se rend-il ?\n\n```\nimport styles from \"./card.module.css\";\nexport default function Card() {\n  return <section className={styles.missing}>Card</section>;\n}\n```",
    "options": [
      "Une classe globale `missing` du navigateur",
      "Un className `undefined`, donc la section ne reçoit aucun style limité depuis cette recherche",
      "La chaîne littérale `styles.missing` dans le DOM",
      "Une erreur de build uniquement en développement"
    ],
    "correctIndex": 1,
    "explanation": "Les CSS Modules exportent une correspondance des noms de classe définis vers les noms générés. Accéder à une clé indéfinie donne `undefined`, laissant l’élément sans cette classe limitée.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Le layout racine lève une erreur pendant le rendu. Quel secours peut encore être affiché ?\n\n```\n// app/global-error.tsx\n\"use client\"\nexport default function GlobalError() {\n  return <html><body><p>Something broke</p></body></html>;\n}\n```",
    "options": [
      "L’`error.tsx` du segment, car il enveloppe le layout racine",
      "Rien ; une coquille plantée est toujours blanche",
      "Le `not-found.tsx` personnalisé avec le statut 500",
      "Le document `global-error.tsx`, car il fournit son propre html et body en dehors du layout racine"
    ],
    "correctIndex": 3,
    "explanation": "Les frontières de segment se situent à l’intérieur du layout racine, donc elles ne peuvent pas se rétablir si ce layout lui-même échoue. La frontière globale remplace tout le document et doit rendre la coquille.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Cliqué depuis `/home`, ce lien est suivi pendant que `/orders` est lent. Qu’est-ce qui s’affiche immédiatement en cours de route ?\n\n```\n// app/orders/loading.tsx renders <p>Loading orders…</p>\nimport Link from \"next/link\";\n<Link href=\"/orders\">Orders</Link>\n```",
    "options": [
      "La page d’accueil figée jusqu’à la fin des commandes",
      "Un onglet blanc natif du navigateur",
      "Un 404 pendant le chargement des données",
      "Le secours `loading.tsx` des commandes dans le segment, en gardant le layout partagé monté"
    ],
    "correctIndex": 3,
    "explanation": "La navigation se valide vers le nouveau segment et diffuse son interface de chargement pendant la résolution des données de la page. Le layout environnant reste disponible au lieu de figer l’écran précédent.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Qu’est-ce qui se rend pour `/teams/missing` ?\n\n```\n// app/teams/[slug]/page.tsx\nimport { notFound } from \"next/navigation\";\nexport default function Page() { notFound(); }\n// app/teams/[slug]/not-found.tsx renders <p>Team not found</p>\n// app/not-found.tsx renders <p>App not found</p>\n```",
    "options": [
      "« Team not found » depuis le fichier not-found du segment le plus proche",
      "« App not found », car les fichiers racine l’emportent toujours",
      "Une redirection vers `/teams`",
      "Un titre 200 vide"
    ],
    "correctIndex": 0,
    "explanation": "`notFound()` rend le `not-found.tsx` le plus proche dans la hiérarchie des segments. Le fichier du segment team est plus proche que le secours au niveau de l’application, donc il l’emporte.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Que vérifie ce test de composant ?\n\n```\nimport { render, screen, fireEvent } from \"@testing-library/react\";\ntest(\"counter increments\", () => {\n  render(<Counter />);\n  fireEvent.click(screen.getByRole(\"button\"));\n  expect(screen.getByText(\"1\")).toBeInTheDocument();\n});\n```",
    "options": [
      "Qu’un serveur de production est requis pour le compteur",
      "Que cliquer le bouton met à jour le compteur rendu à 1 dans un DOM simulé",
      "Que le routeur Next.js précharge la page",
      "Que les polices sont téléchargées depuis Google"
    ],
    "correctIndex": 1,
    "explanation": "Testing Library rend le composant dans jsdom, déclenche un vrai événement de clic, et affirme le DOM résultant. Aucun serveur de production ni navigation navigateur n’est impliqué.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Une équipe déploie ce build sur un hébergeur purement statique. Quelle attente doit-elle avoir ?\n\n```\n// next.config.js\nmodule.exports = { output: \"export\" };\n// next build writes the out/ folder\n```",
    "options": [
      "Les Server Actions et les Route Handlers continuent de s’exécuter sur l’hébergeur",
      "L’hébergeur exécute automatiquement `next start`",
      "Elle doit retirer les fonctionnalités réservées au serveur telles que les Route Handlers API de la sortie exportée",
      "Les images s’optimisent via le chargeur par défaut sans serveur"
    ],
    "correctIndex": 2,
    "explanation": "Un export statique contient du HTML et des ressources sans serveur Next.js pour exécuter les handlers ou les actions. Les fonctionnalités réservées au serveur ne peuvent donc pas faire partie de ce déploiement.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Exécuter le build avec `ANALYZE=true` contre cette configuration produit quoi ?\n\n```\nconst withBundleAnalyzer = require(\"@next/bundle-analyzer\")({ enabled: process.env.ANALYZE === \"true\" });\nmodule.exports = withBundleAnalyzer({});\n```",
    "options": [
      "Un score de performance Lighthouse",
      "Un plan de migration de base de données",
      "Un export statique dans `out/`",
      "Des visualisations des bundles client/serveur pour inspecter ce qui est livré"
    ],
    "correctIndex": 3,
    "explanation": "Activer le plugin d’analyse de bundle émet des rapports interactifs de la composition du bundle pendant le build. Ces rapports aident à trouver de lourdes dépendances clientes à déplacer ou supprimer.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "next-config"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Les deux routeurs définissent `/about`. Lequel sert la requête ?\n\n```\n// app/about/page.tsx renders “App about”\n// pages/about.tsx renders “Pages about”\n```",
    "options": [
      "La page de l’App Router, car les routes `app` ont la priorité en cas de chevauchement",
      "La page du Pages Router, car `pages` est plus ancien",
      "Un routeur aléatoire par requête",
      "Aucun ; les routes qui se chevauchent sont supprimées"
    ],
    "correctIndex": 0,
    "explanation": "Un projet peut contenir les deux routeurs pendant une migration, et la résolution des routes vérifie d’abord l’App Router. Le `app/about/page.tsx` l’emporte donc pour `/about`.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Comment `logo.png` est-il référencé s’il se trouve dans `public` ?\n\n```\n<File tree: public/logo.png>\n// Candidate code:\n<img src=\"/logo.png\" alt=\"Logo\" />\n```",
    "options": [
      "Il doit être importé pour recevoir une URL hachée",
      "Il est servi à `/logo.png`, référencé par ce chemin racine plutôt que par un import",
      "Il est servi uniquement à `/public/logo.png`",
      "Il est intégré automatiquement dans le CSS"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers de `public` sont copiés tels quels et servis depuis la racine du site. Référencer `/logo.png` fonctionne directement ; les imports concernent les ressources traitées par le bundler.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "images"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Naviguer en douceur de `/feed` vers `/photo/7` avec ce fichier affiche quoi ?\napp/@modal/(..)photo/[id]/page.tsx renders <dialog>Photo 7</dialog>\napp/@modal/default.tsx returns null",
    "options": [
      "Un 404, car la page canonique est hors du feed",
      "La page photo complète sans boîte de dialogue, à chaque navigation",
      "La boîte de dialogue dans le slot modal par-dessus le feed",
      "La page du feed dupliquée deux fois"
    ],
    "correctIndex": 2,
    "explanation": "Le segment `(..)` intercepte la route photo au niveau frère pendant la navigation douce depuis le contexte du feed. Le rendre dans le slot modal superpose la boîte de dialogue pendant que le feed reste derrière elle.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "app-router",
      "intercepting-routes"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Une page du Pages Router a besoin d’un script d’analyse injecté dans le `<head>` serveur. Quel fichier peut le faire ?\npages/_document.tsx extends the server document\npages/_app.tsx wraps page components in React",
    "options": [
      "`pages/_app.tsx`, car il enveloppe chaque page",
      "N’importe quel composant client via `useEffect` avant l’affichage",
      "Un import de module CSS",
      "`pages/_document.tsx`, qui contrôle le document serveur initial y compris `<head>`"
    ],
    "correctIndex": 3,
    "explanation": "Seul `_document` personnalise la coquille de document rendue côté serveur dans le Pages Router. `_app` compose les arbres React à l’intérieur de cette coquille et ne peut pas modifier sa structure d’en-tête.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "scripts"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Une requête pour `/old-shoes` arrive avec cette configuration. Quel statut et quelle destination en résultent ?\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old-shoes\", destination: \"/shoes\", permanent: true }];\n  }\n};\n```",
    "options": [
      "Redirection 308 vers `/shoes`",
      "200 servant `/old-shoes` en interne",
      "Redirection 307 vers `/`",
      "404 depuis `not-found.tsx`"
    ],
    "correctIndex": 0,
    "explanation": "`permanent: true` fait utiliser à la redirection le statut 308 mis en cache tout en pointant le navigateur vers `/shoes`. La page source elle-même n’est jamais rendue pour cette requête.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  }
];
