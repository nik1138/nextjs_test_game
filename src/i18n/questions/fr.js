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
    "question": "Comment le layout doit-il afficher l'emplacement @team ?\napp/layout.tsx\n\n```\nexport default function Layout({ children, team, analytics }) {\n  return <main>{children}{team}{analytics}</main>;\n}\nFolders: app/@team/page.tsx, app/@analytics/page.tsx\n```",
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
    "question": "Pourquoi default.tsx est-il utile ici ?\napp/@modal/default.tsx\n\n```\nexport default function Default() {\n  return null;\n}\nSlot folder: app/@modal/(.)photo/[id]/page.tsx\n```",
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
      "Uniquement dans le layout racine, car il doit se trouver dans la région head du HTML initial",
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
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Pourquoi choisir un framework React comme Next.js plutôt que React seul dans une application monopage ?",
    "options": [
      "Parce qu’il regroupe le routage, le rendu, la récupération de données et les conventions de déploiement dans une seule chaîne d’outils",
      "Parce que React seul ne peut pas rendre de composants",
      "Parce qu’il remplace JavaScript par un autre langage",
      "Parce qu’il supprime entièrement le besoin d’une étape de build"
    ],
    "correctIndex": 0,
    "explanation": "Next.js ajoute la mécanique environnante que React ne fournit pas seul, de sorte que les choix de routage et de rendu relèvent de conventions plutôt que d’un assemblage manuel.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Que signifie le rendu hybride pour une application Next.js ?",
    "options": [
      "Chaque page doit utiliser la même méthode de rendu",
      "Le rendu est choisi par route, en mélangeant rendu statique, dynamique, serveur et client",
      "Le serveur et le navigateur doivent rendre des arbres identiques",
      "Seule la page d’accueil est rendue sur le serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les routes ont des besoins différents en fraîcheur des données et en interactivité, donc Next.js laisse chaque route choisir la stratégie de rendu adaptée au lieu d’imposer un modèle global.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "static-generation"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Comment le routage par système de fichiers réduit-il la configuration par rapport à un routeur écrit à la main ?",
    "options": [
      "Les routes sont stockées dans une table de base de données",
      "Les routes sont générées à partir de commentaires dans les composants",
      "Les routes sont déclarées en ajoutant des fichiers dans des dossiers conventionnels",
      "Les routes doivent être enregistrées dans next.config.js"
    ],
    "correctIndex": 2,
    "explanation": "Placer les fichiers de page dans les répertoires attendus crée automatiquement les routes, car le framework parcourt l’arborescence des dossiers au lieu de lire une liste centrale de routes.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "routing"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "create-next-app est-il lui-même une dépendance d’exécution d’une application générée ?",
    "options": [
      "Oui, chaque page l’importe",
      "Oui, le serveur de production l’exécute",
      "Non, les applications générées n’ont besoin d’aucune dépendance",
      "Non, il ne fait que générer les fichiers du projet ; l’application dépend de next et react à l’exécution"
    ],
    "correctIndex": 3,
    "explanation": "L’outil de génération écrit le modèle et installe les dépendances, mais le serveur en fonctionnement utilise next et React, pas l’outil de génération.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Quel est l’objectif principal du guide de mise à niveau et des codemods de Next.js lors d’un changement de version majeure ?",
    "options": [
      "Renommer ou supprimer les API obsolètes dans le code et la configuration existants",
      "Refondre automatiquement l’interface de l’application",
      "Remplacer le gestionnaire de paquets",
      "Migrer d’un hébergeur à un autre"
    ],
    "correctIndex": 0,
    "explanation": "Les versions majeures suppriment d’anciennes API, donc les codemods transforment mécaniquement les points d’appel et le guide explique les changements manuels que l’outil ne peut pas effectuer.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "configuration"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Pourquoi les versions des paquets next, react et react-dom doivent-elles être mises à niveau ensemble ?",
    "options": [
      "Parce qu’un seul paquet contient les trois",
      "Parce que Next.js valide et dépend d’une version compatible de React",
      "Parce qu’ils sont publiés sous un numéro de version unique",
      "Parce que des versions séparées sont rejetées par npm"
    ],
    "correctIndex": 1,
    "explanation": "Next.js rend lui-même les React Server Components, il est donc testé avec des builds React spécifiques et des versions incompatibles peuvent casser les protocoles de rendu.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Qu’est-ce qui distingue le travail au moment du build du travail à l’exécution dans un déploiement Next.js ?",
    "options": [
      "Le travail au moment du build s’exécute uniquement dans le navigateur",
      "Le travail à l’exécution doit avoir lieu avant le déploiement",
      "Le travail au moment du build compile les pages ; le travail à l’exécution sert les requêtes et peut récupérer des données par requête",
      "Il n’y a aucune distinction ; chaque requête reconstruit tout"
    ],
    "correctIndex": 2,
    "explanation": "Séparer les phases permet de produire une sortie statique une fois au moment du build, tandis que les routes dynamiques sont évaluées à l’arrivée des requêtes.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "À quoi sert le dossier .next produit par next build ?",
    "options": [
      "C’est le dépôt de code source",
      "Il stocke les fichiers utilisateur téléversés",
      "Il remplace package.json",
      "Il contient la sortie de build que le serveur de production lit à l’exécution"
    ],
    "correctIndex": 3,
    "explanation": "Le serveur de production sert les routes à partir de la sortie compilée dans .next, c’est pourquoi next start exige un build réussi au préalable.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Lors de la génération d’une nouvelle application aujourd’hui, quel routeur create-next-app sélectionne-t-il sauf indication contraire des options ?",
    "options": [
      "L’App Router dans un dossier app",
      "Le Pages Router dans un dossier pages",
      "Aucun routeur tant qu’aucun n’est installé",
      "Un routeur basé sur le hash dans le navigateur"
    ],
    "correctIndex": 0,
    "explanation": "L’App Router est la valeur par défaut des nouveaux projets, car il prend en charge les Server Components, le streaming et les layouts imbriqués.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Une même application Next.js peut-elle mélanger des fichiers JavaScript et TypeScript ?",
    "options": [
      "Non, un projet doit choisir un seul langage",
      "Oui, la prise en charge de TypeScript est incrémentale et les fichiers typés peuvent cohabiter avec du JavaScript simple",
      "Uniquement dans les fichiers de test",
      "Uniquement sous pages/api"
    ],
    "correctIndex": 1,
    "explanation": "Next.js n’impose pas de migration tout ou rien, une équipe peut donc typer de nouveaux modules pendant que les fichiers JavaScript existants continuent de fonctionner.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "typescript"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Lorsqu’un projet utilise un dossier src, où le dossier racine de l’App Router peut-il se trouver ?",
    "options": [
      "Uniquement dans src, afin que les routes deviennent /src/...",
      "En tant que src/app, à côté des dossiers components et lib",
      "Uniquement à la racine du dépôt, jamais dans src",
      "Dans public pour être servi statiquement"
    ],
    "correctIndex": 1,
    "explanation": "Next.js détecte un dossier app à la racine ou dans src, et le nom de dossier app est un marqueur de convention plutôt qu’un segment d’URL.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Pourquoi des fichiers non-routés comme des utilitaires et des composants peuvent-ils vivre dans des dossiers app sans devenir des pages ?",
    "options": [
      "Next.js ignore tout fichier qui n’est pas page ou layout",
      "Seuls les fichiers route.ts créent des routes",
      "Un dossier ne devient une route publique que lorsqu’il contient page.js ou route.js",
      "Les fichiers dans app sont toujours privés"
    ],
    "correctIndex": 2,
    "explanation": "La création de routes est pilotée par des fichiers spéciaux, donc les composants et utilitaires colocalisés sont accessibles par import mais pas par URL.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "À quoi sert le préfixe de souligné sur un dossier app, comme _components ?",
    "options": [
      "Il trie le dossier en premier par ordre alphabétique",
      "Il rend chaque fichier à l’intérieur public",
      "Il active l’Edge Runtime pour ce dossier",
      "Il marque le dossier comme privé afin de l’exclure du routage"
    ],
    "correctIndex": 3,
    "explanation": "Les dossiers préfixés par un souligné sont un mécanisme d’exclusion pour colocaliser du code qui ne doit jamais être traité comme un segment de route.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Que représente un dossier nommé avec un arobase, comme @sidebar, dans l’arborescence du projet ?",
    "options": [
      "Un slot de route parallèle, et non un segment d’URL",
      "Un dossier privé",
      "Un groupe de routes",
      "Un dossier d’assets publics"
    ],
    "correctIndex": 0,
    "explanation": "Le préfixe @ crée un slot nommé rempli par le layout parent, donc le dossier organise une interface parallèle sans ajouter de texte au chemin.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "parallel-routes"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Quel ensemble ne contient que des fichiers spéciaux de l’App Router plutôt que des noms de composants ordinaires ?",
    "options": [
      "Header, Sidebar, Footer, Card",
      "page, layout, loading, error, not-found",
      "index, main, home, root",
      "styles, utils, hooks, types"
    ],
    "correctIndex": 1,
    "explanation": "Ces noms de fichiers réservés déclenchent le comportement du framework pour un segment, tandis que les noms ordinaires ne sont que des modules importés par le développeur.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Quelle convention de fichier fournit un manifeste d’application web pour un segment de l’App Router ?",
    "options": [
      "app.json à la racine du projet",
      "public/config.json référencé manuellement",
      "manifest.json ou manifest.ts dans le segment",
      "meta.json dans le dossier du layout"
    ],
    "correctIndex": 2,
    "explanation": "Une convention de fichier manifeste émet le manifeste et le lie, donc les métadonnées d’application installable suivent le même modèle basé sur les dossiers que les autres conventions.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "metadata"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "En quoi l’import d’une image depuis src/assets diffère-t-il de la référence à un fichier dans public ?",
    "options": [
      "Les imports depuis public sont vérifiés par types, pas les imports d’assets",
      "Les fichiers publics ne peuvent être utilisés que dans les Client Components",
      "Les assets importés exigent une entrée remotePatterns",
      "Les assets importés peuvent être optimisés et hachés par le bundler, tandis que les fichiers publics sont servis tels quels"
    ],
    "correctIndex": 3,
    "explanation": "Les imports de modules passent par le pipeline de build pour le dimensionnement et le hachage, alors que les fichiers publics contournent le traitement et conservent des URL stables.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "images"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Où un fichier proxy doit-il se trouver par rapport au dossier app pour que Next.js le découvre ?",
    "options": [
      "À la racine du projet, ou à la racine de src lorsqu’un dossier src est utilisé",
      "Dans app, au niveau du segment racine",
      "Dans public, à côté des fichiers statiques",
      "Imbriqué dans n’importe quel segment de route"
    ],
    "correctIndex": 0,
    "explanation": "Le proxy s’exécute avant le routage, il se trouve donc à côté de la racine app plutôt qu’à l’intérieur d’un segment routable.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "middleware"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Quelles entrées appartiennent normalement au .gitignore d’un projet Next.js généré ?",
    "options": [
      "src/app et package.json",
      "node_modules, .next et .env.local",
      "Le dossier public et next.config.js",
      "Uniquement le fichier README"
    ],
    "correctIndex": 1,
    "explanation": "Les dépendances, la sortie de build et les secrets locaux sont régénérés ou propres à la machine, donc les committer provoque du bruit et expose des identifiants.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "environment-variables"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Quel est le rôle de next-env.d.ts dans l’arborescence du projet ?",
    "options": [
      "C’est un point d’entrée écrit à la main qui doit exporter un composant",
      "Il achemine les requêtes vers le dossier app",
      "Il est généré pour référencer les types de Next.js et React pour TypeScript",
      "Il stocke les valeurs des variables d’environnement"
    ],
    "correctIndex": 2,
    "explanation": "Le fichier de déclaration généré fournit les types du framework à l’éditeur et au compilateur sans nécessiter de modifications manuelles.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "typescript"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Comment l’App Router représente-t-il l’imbrication entre un dossier dashboard et un dossier billing situé à l’intérieur ?",
    "options": [
      "Comme des routes sœurs sans interface commune",
      "Comme une seule liste plate de routes dans un fichier de configuration",
      "Comme des segments imbriqués où les layouts parents enveloppent les pages enfants",
      "Comme des redirections du parent vers l’enfant"
    ],
    "correctIndex": 2,
    "explanation": "L’imbrication des dossiers reflète l’imbrication des routes, donc chaque segment parent peut contribuer des layouts et des frontières de chargement ou d’erreur autour de ses enfants.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "routing"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Pourquoi une application App Router peut-elle utiliser des layouts racine différents pour différentes sections de premier niveau ?",
    "options": [
      "Les layouts racine sont générés aléatoirement par requête",
      "Seul le premier layout racine par ordre alphabétique se charge",
      "Les layouts racine doivent être dupliqués dans les pages",
      "Les groupes de routes permettent à chaque groupe de fournir son propre layout racine sans partager une seule coquille"
    ],
    "correctIndex": 3,
    "explanation": "Plusieurs layouts racine sont valides lorsqu’ils sont séparés par des groupes de routes, permettant aux pages marketing et aux pages d’application d’avoir des coquilles de document distinctes.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Que fait le rendu partiel lors d’une navigation douce de l’App Router ?",
    "options": [
      "Il n’envoie que les charges des segments modifiés et réutilise les layouts partagés",
      "Il retélécharge chaque ressource de la nouvelle page",
      "Il force un rechargement complet du navigateur à chaque clic",
      "Il rend entièrement la nouvelle page côté client"
    ],
    "correctIndex": 0,
    "explanation": "Comme les layouts persistent, le serveur peut diffuser uniquement les segments qui diffèrent, gardant la coquille partagée montée et l’état intact.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "navigating"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Quelles capacités sont propres à l’App Router plutôt qu’au Pages Router ?",
    "options": [
      "Les URL basées sur les fichiers",
      "Les routes parallèles et interceptées",
      "Le rendu côté serveur",
      "Les endpoints d’API sous /api"
    ],
    "correctIndex": 1,
    "explanation": "Les slots et l’interception dépendent de la composition de segments imbriqués, que la correspondance plate des fichiers du Pages Router ne peut pas exprimer.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "parallel-routes"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Dans la composition de l’App Router, quel est le type par défaut d’un composant sans directive ?",
    "options": [
      "Client Component",
      "Web Component",
      "Server Component",
      "Fichier HTML statique"
    ],
    "correctIndex": 2,
    "explanation": "Le serveur par défaut est l’inversion fondamentale par rapport aux pages du Pages Router : l’interactivité doit être explicitement choisie, et le code serveur reste hors du bundle client.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "server-components"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Quels fichiers par segment permettent à un dossier de définir une interface de secours sans configuration centrale du routeur ?",
    "options": [
      "_app.tsx et _document.tsx",
      "index.tsx dans chaque dossier",
      "main.tsx et router.tsx",
      "loading.tsx, error.tsx et not-found.tsx"
    ],
    "correctIndex": 3,
    "explanation": "Chaque segment peut déclarer sa propre interface de chargement, d’erreur et de not-found, donc les secours sont naturellement limités par la hiérarchie des dossiers.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "loading-ui"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Où la récupération de données se trouve-t-elle normalement pour une page feuille dans l’App Router ?",
    "options": [
      "Co-localisée dans le Server Component qui rend le résultat",
      "Dans une couche d’API séparée que chaque page doit appeler",
      "Dans la chaîne de requête de l’URL du navigateur par défaut",
      "Dans un store global initialisé dans _app"
    ],
    "correctIndex": 0,
    "explanation": "La co-localisation permet au composant qui a besoin des données de les attendre directement, évitant des allers-retours client supplémentaires et le prop drilling à travers une API.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "data-fetching"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Comment les métadonnées du document sont-elles gérées dans l’App Router plutôt qu’en modifiant un composant head partagé ?",
    "options": [
      "Uniquement via pages/_document.tsx",
      "Via des exports de métadonnées et generateMetadata par segment",
      "Via un seul modèle index.html",
      "Via des commentaires CSS dans le layout"
    ],
    "correctIndex": 1,
    "explanation": "Les métadonnées sont exportées depuis les mêmes fichiers de segment que l’interface, donc les titres peuvent être dynamiques et limités sans composant document global.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "metadata"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Quel fichier crée un endpoint HTTP dans un segment de l’App Router ?",
    "options": [
      "api.tsx exportant un composant",
      "page.ts renvoyant du JSX",
      "route.ts exportant des fonctions de méthode HTTP",
      "handler.js dans un dossier handlers"
    ],
    "correctIndex": 2,
    "explanation": "Un fichier de route transforme son segment en endpoint, et ses fonctions GET ou POST exportées traitent directement les requêtes.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "route-handlers"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Pourquoi l’App Router prend-il en charge la coexistence de routes du Pages Router pendant une migration ?",
    "options": [
      "Parce que les deux routeurs doivent rendre chaque URL deux fois",
      "Parce que l’App Router ne peut pas encore définir de pages",
      "Pour que les anciennes pages remplacent les nouvelles selon l’ordre des noms de fichiers",
      "Pour permettre aux équipes de déplacer un segment à la fois plutôt que de réécrire toute l’application"
    ],
    "correctIndex": 3,
    "explanation": "La migration incrémentale réduit le risque : les pages intactes continuent de fonctionner dans le Pages Router tandis que les zones reconstruites adoptent les fonctionnalités de l’App Router.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "pages-router"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Comment les URL imbriquées sont-elles formées par la correspondance des fichiers du Pages Router ?",
    "options": [
      "Uniquement à partir d’un tableau de routes passé à _app",
      "À partir des noms d’affichage des composants",
      "À partir des liens rendus sur la page d’accueil",
      "À partir de dossiers et fichiers imbriqués, où chaque segment ajoute du texte au chemin"
    ],
    "correctIndex": 3,
    "explanation": "La structure des dossiers est la table des routes dans le Pages Router, donc pages/docs/intro.tsx devient naturellement /docs/intro.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Quels fichiers réservés existent dans le Pages Router en dehors des composants de page ?",
    "options": [
      "_app, _document, 404 et 500 fichiers spéciaux",
      "Fichiers layout, template et loading",
      "Fichiers global-error et default",
      "Fichiers route.ts et proxy.ts"
    ],
    "correctIndex": 0,
    "explanation": "Le Pages Router utilise des fichiers spéciaux préfixés par un trait de soulignement et des pages de statut, un ensemble de conventions différent des segments de l’App Router.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Quel est le modèle de composant par défaut d’un composant de page du Pages Router ?",
    "options": [
      "Server Component avec hooks désactivés",
      "Client Component rendu dans le navigateur après le HTML serveur",
      "HTML statique incapable d’importer React",
      "Web Component nécessitant un enregistrement"
    ],
    "correctIndex": 1,
    "explanation": "Les pages sont des composants React ordinaires qui s’hydratent côté client, car il n’y a pas de frontière de Server Component dans ce routeur.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "client-components"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Que fournit getStaticPaths pour les routes dynamiques du Pages Router ?",
    "options": [
      "Des tags de cache d’exécution pour les réponses d’API",
      "Des matchers de middleware pour ces chemins",
      "La liste des chemins concrets à pré-rendre au moment du build",
      "Un sitemap soumis aux moteurs de recherche"
    ],
    "correctIndex": 2,
    "explanation": "Énumérer les params au moment du build indique au générateur quelles pages dynamiques émettre avant l’arrivée de toute requête.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Quelle affirmation décrit exactement getStaticProps ?",
    "options": [
      "Il s’exécute à chaque requête avec accès aux en-têtes",
      "Il s’exécute dans le navigateur après l’hydratation",
      "Il peut renvoyer des éléments JSX comme props",
      "Il s’exécute sur les machines de build et sa valeur de retour doit être sérialisable en props de page"
    ],
    "correctIndex": 3,
    "explanation": "Comme les props sont intégrées dans le HTML et le JSON générés, seules les données sérialisables survivent à la frontière de build.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Quel contexte getServerSideProps reçoit-il que getStaticProps ne reçoit pas ?",
    "options": [
      "Les objets de requête et de réponse entrants parmi ses champs de contexte",
      "Uniquement le dossier de sortie du build",
      "L’état du composant client après le montage",
      "Exclusivement les params statiques générés"
    ],
    "correctIndex": 0,
    "explanation": "Les méthodes de données par requête peuvent inspecter les cookies et les en-têtes parce qu’elles s’exécutent dans le serveur traitant cette requête précise.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Pourquoi getInitialProps est-il considéré comme hérité dans les guides du Pages Router ?",
    "options": [
      "Il ne fonctionne que dans l’App Router",
      "Il s’exécute à la fois côté serveur et lors de la navigation client et exclut les pages de l’optimisation statique automatique",
      "C’est un hook de préprocesseur CSS",
      "Il nécessite un serveur d’API séparé"
    ],
    "correctIndex": 1,
    "explanation": "Une méthode de données pouvant s’exécuter côté client ne peut pas être optimisée statiquement de la même manière, donc les guides modernes préfèrent les méthodes séparées statique et serveur.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Comment une page du Pages Router peut-elle récupérer des données fraîches après l’hydratation sans méthode de données ?",
    "options": [
      "En appelant getStaticProps depuis un effet",
      "En définissant un route handler dans le même fichier",
      "En récupérant dans un effet avec une bibliothèque de données client telle que SWR",
      "En exportant generateMetadata"
    ],
    "correctIndex": 2,
    "explanation": "La récupération côté client échange le pré-rendu serveur contre la fraîcheur après le montage, ce qui convient aux tableaux de bord dont les données sont propres à l’utilisateur.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Quelle page de statut spéciale permet à un projet Pages Router de personnaliser la sortie d’erreur serveur ?",
    "options": [
      "pages/error.tsx",
      "pages/500.tsx",
      "app/global-error.tsx",
      "pages/_error.tsx pour toutes les erreurs comme option documentée au niveau de la page"
    ],
    "correctIndex": 3,
    "explanation": "Les projets Pages Router traitent les erreurs 500 en production via la convention _error, tandis que 404.tsx couvre spécifiquement les routes sans correspondance.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "error-handling"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Pourquoi les pages du Pages Router reçoivent-elles couramment les données comme pageProps dans _app ?",
    "options": [
      "_app enveloppe chaque page et transmet les props fournies par les méthodes de données",
      "pageProps est une classe CSS fusionnée dans la page",
      "Le routeur injecte automatiquement les segments d’URL comme props",
      "pageProps remplace entièrement la prop Component"
    ],
    "correctIndex": 0,
    "explanation": "La signature du composant App expose Component et pageProps afin que les fournisseurs partagés puissent transmettre uniformément les données récupérées côté serveur.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Quand next.config.js est-il normalement évalué dans un déploiement de production ?",
    "options": [
      "Au moment du build et du démarrage du serveur, pas en continu à chaque requête",
      "Une fois par requête entrante, à neuf à chaque fois",
      "Uniquement dans les Client Components",
      "Uniquement lorsqu’un fichier de page change en production"
    ],
    "correctIndex": 0,
    "explanation": "La configuration façonne le serveur et le build, donc elle est chargée pendant ces phases plutôt que relue pour des requêtes individuelles.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Quelles formes la configuration principale de Next.js peut-elle prendre ?",
    "options": [
      "Uniquement un fichier JSON",
      "Un module JavaScript ou TypeScript, y compris une fonction async renvoyant la configuration",
      "Un bloc de propriétés personnalisées CSS",
      "Uniquement des paramètres codés en dur dans package.json"
    ],
    "correctIndex": 1,
    "explanation": "Prendre en charge les fonctions et les promesses permet à la configuration de dépendre de l’environnement ou des phases, tandis que les objets simples restent le cas courant.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Pourquoi les options sous la clé experimental sont-elles traitées avec prudence ?",
    "options": [
      "Elles sont ignorées dans les builds de production",
      "Elles nécessitent le Pages Router",
      "Leur comportement et leur forme peuvent changer d’une version à l’autre sans garantie de stabilité",
      "Elles désactivent globalement la vérification TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Les drapeaux expérimentaux prévisualisent des fonctionnalités inachevées, donc du code de production qui en dépend risque de se briser lors d’une montée de version.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "Si next.config.js lit process.env.BASE_PATH, quand cette valeur est-elle capturée ?",
    "options": [
      "À chaque visite du navigateur",
      "Lorsqu’un utilisateur clique sur un Link",
      "Jamais ; la configuration ne peut pas lire les variables d’environnement",
      "Lorsque le module de configuration se charge sur le serveur au moment du build ou du démarrage"
    ],
    "correctIndex": 3,
    "explanation": "Le code de configuration s’exécute dans Node.js au moment du chargement, donc l’environnement présent à ce moment détermine les paramètres résultants.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Que contrôle l’option distDir ?",
    "options": [
      "Le dossier qui reçoit la sortie du build au lieu de .next",
      "L’endroit où les ressources statiques de public sont copiées",
      "Le répertoire contenant les fichiers de routes",
      "L’endroit où les médias téléversés sont stockés"
    ],
    "correctIndex": 0,
    "explanation": "Renommer le répertoire de sortie affecte les outils et les scripts de déploiement qui attendent l’emplacement conventionnel .next.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Que personnalise pageExtensions ?",
    "options": [
      "Quels formats d’image l’optimiseur émet",
      "Quelles extensions de fichiers sont traitées comme pages de route",
      "Quelles polices next/font télécharge",
      "Quelles locales le routeur prend en charge"
    ],
    "correctIndex": 1,
    "explanation": "Étendre la liste permet à des fichiers tels que .mdx de devenir des pages, car le routeur ne reconnaît que les extensions configurées.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Pourquoi une équipe définirait-elle compress: false dans next.config.js ?",
    "options": [
      "Pour désactiver l’optimisation des images",
      "Pour forcer le rendu dynamique",
      "Pour laisser un proxy en amont gérer gzip plutôt que Next.js",
      "Pour désactiver la minification JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Lorsqu’un CDN ou un proxy inverse compresse déjà les réponses, la double compression gaspille du CPU, donc désactiver l’étape intégrée est délibéré.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "performance"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Que se passe-t-il si next.config.js exporte une forme d’option invalide au démarrage ?",
    "options": [
      "Next.js ignore silencieusement tout le fichier par requête",
      "Seuls les Client Components échouent à s’hydrater",
      "L’option invalide est traitée comme une route",
      "La validation au démarrage ou au build signale l’erreur de configuration"
    ],
    "correctIndex": 3,
    "explanation": "La configuration est validée avant le service, donc les fichiers malformés échouent rapidement au lieu de produire un comportement d’exécution imprévisible.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Comment la configuration peut-elle différer entre les builds de développement et de production ?",
    "options": [
      "En branchant selon la valeur de phase fournie à la fonction de configuration",
      "En modifiant les composants de page par environnement",
      "En ne changeant que les variables CSS",
      "Elle ne le peut pas ; une seule configuration statique sert les deux"
    ],
    "correctIndex": 0,
    "explanation": "La fonction de configuration reçoit la phase courante, permettant à des paramètres tels que les réécritures de cibler une API de développement séparément de la production.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Quelle est la valeur par défaut de poweredByHeader et pourquoi la changer ?",
    "options": [
      "False par défaut ; true active la compression",
      "True par défaut ; false cesse d’annoncer le framework dans les réponses",
      "True par défaut ; le désactiver accélère l’hydratation",
      "False par défaut ; l’activer ajoute des en-têtes de sécurité"
    ],
    "correctIndex": 1,
    "explanation": "Supprimer l’en-tête X-Powered-By réduit l’empreinte sans affecter le routage ni le rendu.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {"id":551,"type":"theoretical","question":"Que contrôle images.formats dans next.config.js ?","options":["Les extensions de fichiers traitées comme pages","Quels formats modernes l’optimiseur d’images peut émettre, tels que avif ou webp","Quelles polices sont préchargées","Le dossier de sortie des exports statiques"],"correctIndex":1,"explanation":"Restreindre les formats arbitre entre charges plus petites et coût d’encodage, donc l’optimiseur ne négocie que les types listés.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","images"]},
  {"id":552,"type":"theoretical","question":"Que personnalisent deviceSizes et imageSizes pour next/image ?","options":["La taille maximale des fichiers téléversés","La taille d’affichage de l’overlay de développement","Les points de rupture utilisés pour générer les largeurs candidates responsive","Le nombre de workers parallèles"],"correctIndex":2,"explanation":"Les largeurs candidates dérivent de ces listes, donc les régler évite de générer des tailles que le layout n’affiche jamais.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","images"]},
  {"id":553,"type":"theoretical","question":"Que change eslint.ignoreDuringBuilds: true ?","options":["Les vérifications TypeScript sont aussi désactivées","Les pages sont exemptées du linter uniquement en dev","Les règles ESLint sont supprimées du projet","next build produit une sortie sans exécuter ESLint, laissant le linting à la CI"],"correctIndex":3,"explanation":"Séparer le lint du build accélère les pipelines de déploiement, au risque de livrer du code que le linter aurait signalé.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config"]},
  {"id":554,"type":"theoretical","question":"En quoi l’option env de next.config.js diffère-t-elle d’un fichier .env ?","options":["Elle intègre des valeurs dans les bundles depuis l’objet de configuration lui-même","Elle stocke les secrets uniquement sur le serveur","Elle est lue par le navigateur depuis un endpoint JSON","Elle remplace entièrement le chargement dotenv"],"correctIndex":0,"explanation":"Les valeurs placées dans env sont substituées dans le code au moment du build, les rendant effectivement publiques sauf usage uniquement serveur.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","environment-variables"]},
  {"id":555,"type":"theoretical","question":"Que révèle reactStrictMode:true pendant le développement ?","options":["Une taille de bundle de production supplémentaire","Des effets secondaires indésirables en double-invoquant les rendus et les effets en dev","Une hydratation désactivée partout","Des Server Components devenant des Client Components"],"correctIndex":1,"explanation":"Le mode strict répète délibérément le travail en développement pour que les composants impurs échouent bruyamment avant la production.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","client-components"]},
  {"id":556,"type":"theoretical","question":"Qu’affecte productionBrowserSourceMaps: true ?","options":["Uniquement les traces de pile serveur","Les sourcemaps CSS en développement","Si des source maps navigateur sont livrées en production, aidant le débogage au prix de la taille","L’extraction des métadonnées d’image"],"correctIndex":2,"explanation":"Livrer les maps aide le débogage de production dans le navigateur mais augmente la taille téléchargée pour chaque visiteur.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config"]},
  {"id":557,"type":"theoretical","question":"En quoi assetPrefix diffère-t-il de basePath ?","options":["basePath préfixe uniquement les URL de ressources","Ce sont des synonymes exacts","assetPrefix réécrit les URL des pages","assetPrefix charge les ressources du build depuis un préfixe CDN tandis que les routes restent non préfixées"],"correctIndex":3,"explanation":"Séparer l’hébergement des ressources du routage permet aux fichiers statiques de vivre sur un CDN tandis que les routes HTML gardent leurs chemins normaux.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config"]},
  {"id":558,"type":"theoretical","question":"Que contrôle skipTrailingSlashRedirect ?","options":["Si une redirection de correction de barre oblique finale a lieu lorsque trailingSlash est activé","Si les images conservent des barres obliques finales dans les URL","Si le serveur de développement ajoute des barres obliques aux routes d’API","Si les exports statiques terminent les dossiers par index.html"],"correctIndex":0,"explanation":"Il empêche l’étape de redirection automatique afin que des réécritures ou proxys puissent gérer eux-mêmes la normalisation des barres obliques.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","redirects-rewrites"]},
  {"id":559,"type":"theoretical","question":"À quoi sert onDemandEntries ?","options":["Des TTL de cache pour les pages ISR","Combien de temps les pages compilées restent en mémoire du serveur de développement avant éviction","Le nombre de workers de pré-rendu","Des exclusions de matchers de proxy"],"correctIndex":1,"explanation":"En développement, les entrées contrôlent la rétention mémoire des pages compilées, équilibrant vitesse de recalcul et usage RAM.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config"]},
  {"id":560,"type":"theoretical","question":"Que révèle logging.fetches.fullUrl en développement ?","options":["Des adresses IP clientes pour chaque requête","Uniquement des URL d’optimisation d’images","Les URL complètes des requêtes dans les logs fetch serveur, aidant le débogage du cache","Le texte des requêtes de base de données"],"correctIndex":2,"explanation":"La journalisation verbeuse des fetchs expose les URL demandées pendant le rendu, aidant à repérer des appels non mis en cache accidentels.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","data-fetching"]},
  {"id":561,"type":"theoretical","question":"Dans quel ordre les variables de même nom sont-elles résolues entre les fichiers dotenv pendant next dev ?","options":[".env l’emporte toujours sur tout fichier spécifique","Les fichiers sont fusionnés par ordre alphabétique de nom",".env.local l’emporte sur .env.development.local, puis .env.development, puis .env","Seul .env.local est jamais chargé en développement"],"correctIndex":2,"explanation":"Les fichiers plus spécifiques à l’environnement courant et à la machine ont priorité, donc les remplacements locaux n’exigent pas de modifier les fichiers partagés.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":562,"type":"theoretical","question":"Que reçoit un Client Component pour un nom de variable uniquement serveur dans process.env ?","options":["La vraie valeur secrète","Une chaîne vide avec un avertissement","La valeur de .env.example","undefined, car seuls les noms NEXT_PUBLIC_ sont intégrés pour le navigateur"],"correctIndex":3,"explanation":"Le bundling décide de l’exposition, donc les noms non préfixés n’atteignent jamais le code client et y valent undefined.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables","client-components"]},
  {"id":563,"type":"theoretical","question":"Pourquoi changer une valeur NEXT_PUBLIC_ exige-t-il un rebuild pour affecter les navigateurs ?","options":["La valeur est substituée dans le bundle client pendant la compilation","Les navigateurs mettent en cache les fichiers .env","Le serveur met en cache les variables d’environnement par route","Les variables NEXT_PUBLIC_ sont lues depuis les cookies"],"correctIndex":0,"explanation":"L’intégration cuit la valeur dans le JavaScript livré, donc une nouvelle valeur n’existe qu’après recompilation du bundle.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":564,"type":"theoretical","question":"Quand .env.production et .env.development sont-ils chargés ?","options":["Dès qu’un serveur tourne","Uniquement lorsque NODE_ENV correspond à cet environnement","Uniquement pendant les tests","À chaque navigation cliente"],"correctIndex":1,"explanation":"Les fichiers propres à l’environnement permettent aux valeurs par défaut partagées de différer entre production et développement sans branches dans le code.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":565,"type":"theoretical","question":"Quel rôle joue un fichier .env.example commité ?","options":["Il fournit de vrais secrets de production","Il remplace .env.local au moment de l’exécution","Il documente les noms de variables requis avec des valeurs fictives pour l’équipe","Il est servi aux navigateurs comme configuration"],"correctIndex":2,"explanation":"Les fichiers d’exemple communiquent la forme de la configuration tandis que les vraies valeurs restent dans des fichiers locaux ignorés.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":566,"type":"theoretical","question":"Pourquoi valider les variables d’environnement au démarrage du serveur ?","options":["Parce que les navigateurs exigent une validation","Pour chiffrer automatiquement les valeurs","Pour les copier dans les ressources publiques","Pour échouer rapidement avec une erreur claire plutôt que des échecs d’exécution obscurs plus tard"],"correctIndex":3,"explanation":"Intercepter les variables manquantes ou malformées au démarrage transforme les erreurs de déploiement en échecs immédiats et diagnostiquables.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":567,"type":"theoretical","question":"Un secret uniquement serveur dans un Route Handler peut-il être pivoté sans reconstruire le bundle client ?","options":["Oui, car le code serveur lit l’environnement du processus au moment de l’exécution","Non, tout changement d’environnement exige un rebuild","Uniquement si le nom commence par NEXT_PUBLIC_","Uniquement après modification de next.config.js"],"correctIndex":0,"explanation":"Les bundles serveur évaluent process.env par processus, donc redémarrer avec de nouvelles valeurs pivote les secrets sans recompiler le code navigateur.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables","route-handlers"]},
  {"id":568,"type":"theoretical","question":"Que se passe-t-il lorsque la même variable est définie dans .env.local et .env en développement ?","options":["Les deux valeurs sont concaténées","La valeur de .env.local l’emporte par priorité","La valeur de .env l’emporte car elle se charge en dernier","Next.js refuse de démarrer en raison de doublons"],"correctIndex":1,"explanation":"L’ordre de priorité résout les doublons de façon déterministe, les fichiers locaux remplaçant les valeurs par défaut partagées.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":569,"type":"theoretical","question":"Pourquoi les variables NEXT_PUBLIC_ ne doivent-elles jamais contenir de secrets d’API ?","options":["Elles sont chiffrées en transit","Elles expirent après une requête","Elles sont intégrées dans du JavaScript téléchargeable publiquement","Elles ne sont visibles que des utilisateurs connectés"],"correctIndex":2,"explanation":"Tout ce qui est intégré pour le navigateur est lisible par chaque visiteur, donc les secrets appartiennent exclusivement à l’environnement serveur.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":570,"type":"theoretical","question":"Next.js charge-t-il automatiquement les fichiers .env dans le dossier public comme configuration ?","options":["Oui, les fichiers publics sont des sources de configuration","Seuls les fichiers nommés .env.public se chargent","Uniquement dans les builds de production","Non, le chargement dotenv suit les conventions à la racine du projet"],"correctIndex":3,"explanation":"Les fichiers de configuration vivent à la racine par convention ; les placer dans public les exposerait comme téléchargements statiques.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables","project-structure"]},
  {"id":571,"type":"theoretical","question":"Comment Next.js compile-t-il TypeScript pendant les builds ?","options":["En demandant au navigateur de retirer les types","Uniquement via tsc émettant des fichiers JavaScript","En ignorant entièrement les annotations de types","Avec la transpilation SWC, tandis que la vérification de types s’exécute comme étape de validation séparée"],"correctIndex":3,"explanation":"La transpilation et la vérification de types sont séparées, ce qui explique que des erreurs de types puissent faire échouer un build dont le code compilerait.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript"]},
  {"id":572,"type":"theoretical","question":"Que se passe-t-il par défaut lorsque `next build` rencontre une vraie erreur de type ?","options":["Le build échoue jusqu’à correction de l’erreur ou ignorance explicite","Le build avertit et livre toujours","Seule cette page est silencieusement ignorée","TypeScript réécrit automatiquement le fichier"],"correctIndex":0,"explanation":"Faire échouer le build empêche de livrer du code qui viole les types du projet, sauf si l’équipe y renonce délibérément.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript"]},
  {"id":573,"type":"theoretical","question":"Pourquoi le tsconfig.json généré peut-il changer après l’installation initiale ?","options":["Les éditeurs le réécrivent depuis les paramètres de format","Next.js peut ajuster les options du compilateur lorsque des routes et plugins l’exigent","Les hooks Git le régénèrent chaque nuit","npm install le remplace à chaque fois"],"correctIndex":1,"explanation":"Le framework possède des parties de la configuration nécessaires à ses plugins et types de routes, donc les modifications manuelles doivent s’attendre à être régénérées.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript","project-structure"]},
  {"id":574,"type":"theoretical","question":"Que doit rester synchronisé pour qu’un alias d’import tel que \"@/lib/db\" se résolve ?","options":["Uniquement les dépendances de package.json","Une route dans app/ pour chaque alias","La correspondance paths dans tsconfig.json que partagent le compilateur et le bundler","La liste des préfixes NEXT_PUBLIC_"],"correctIndex":2,"explanation":"Les alias sont une convention du compilateur, donc la correspondance dans tsconfig indique à la vérification de types comme à la résolution de modules où pointe @.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript","project-structure"]},
  {"id":575,"type":"theoretical","question":"Que devient next-env.d.ts s’il est supprimé d’un projet TypeScript ?","options":["La prise en charge TypeScript est définitivement perdue","Le serveur de développement refuse de démarrer pour toujours","Tous les fichiers .tsx deviennent du JavaScript","Il est régénéré au prochain lancement dev ou build"],"correctIndex":3,"explanation":"Le fichier est un code généré référençant les types du framework, donc l’outil le recrée plutôt que de le traiter comme du source.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript","project-structure"]},
  {"id":576,"type":"theoretical","question":"Comment les params sont-ils typés pour une page dynamique actuelle de l’App Router ?","options":["Comme une Promise se résolvant vers les valeurs du segment","Comme un enregistrement synchrone de chaînes","Comme l’URL brute de la requête","Ils sont non typés par conception"],"correctIndex":0,"explanation":"Les versions récentes modélisent les params de façon asynchrone, donc les pages les attendent et typent explicitement la forme résolue.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript","dynamic-routes"]},
  {"id":577,"type":"theoretical","question":"Quel avantage y a-t-il à typer une requête de Route Handler comme NextRequest ?","options":["Une authentification automatique","L’accès aux aides d’analyse nextUrl au-delà du Request standard","La conversion en Client Component","Le rendu statique du handler"],"correctIndex":1,"explanation":"NextRequest étend le Request web avec des aides d’URL analysée et de cookies, et le type les expose sans casts.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript","route-handlers"]},
  {"id":578,"type":"theoretical","question":"Pourquoi typer les arguments d’une Server Action à la frontière ?","options":["Les types seuls autorisent l’appelant","Ils chiffrent la charge utile","Ils documentent les formes sérialisables attendues et interceptent les incohérences à la compilation","Ils remplacent la validation d’exécution"],"correctIndex":2,"explanation":"Les types à la compilation interceptent tôt les erreurs du développeur, mais les entrées non fiables exigent toujours une vérification d’exécution côté serveur.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript","server-actions"]},
  {"id":579,"type":"theoretical","question":"Un fichier JavaScript peut-il participer à la vérification de types dans un projet Next.js TypeScript ?","options":["Jamais ; les fichiers JS sont invisibles pour tsc","Uniquement renommés en .tsx","Uniquement dans les dossiers de test","Oui, avec checkJs et des paramètres JSDoc ou allowJs"],"correctIndex":3,"explanation":"Le typage incrémental permet aux équipes de vérifier progressivement l’ancien JavaScript plutôt que de convertir tout le code d’un coup.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript"]},
  {"id":580,"type":"theoretical","question":"Que permet l’option strict du compilateur dans le tsconfig.json généré ?","options":["Des vérifications strictes de null et des drapeaux de sécurité associés","Le double rendu du mode strict de React","Le rendu dynamique forcé","Des Server Components obligatoires"],"correctIndex":0,"explanation":"Les paramètres stricts signalent tôt les problèmes de sécurité null et d’any implicite, ce qui explique que les projets générés démarrent en strict.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript"]},
  {"id":581,"type":"theoretical","question":"Qu’est-ce qui définit l’interface à une URL feuille dans l’App Router ?","options":["Le fichier page.js de ce segment, enveloppé par les layouts ancêtres","Le fichier de layout le plus proche seul","Le premier composant par ordre alphabétique dans le dossier","Une entrée de route dans next.config.js"],"correctIndex":0,"explanation":"Les pages sont l’interface feuille tandis que les layouts les composent autour, donc les URL se résolvent vers des fichiers page dans leur ascendance de dossiers.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","app-router"]},
  {"id":582,"type":"theoretical","question":"Quelles décorations de dossiers n’ajoutent pas de texte à l’URL ?","options":["Les segments dynamiques entre crochets","Les groupes de routes entre parenthèses et les slots parallèles préfixés par @","Les segments catch-all avec des ellipses","Les dossiers nommés ordinaires"],"correctIndex":1,"explanation":"Les groupes et les slots n’organisent que la composition, ce qui explique qu’ils puissent restructurer les layouts sans changer les adresses.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","route-groups","parallel-routes"]},
  {"id":583,"type":"theoretical","question":"En quoi un segment entre crochets diffère-t-il d’un segment catch-all ?","options":["Les segments entre crochets ne peuvent pas apparaître dans les layouts","Les segments catch-all ne servent qu’aux routes d’API","Entre crochets correspond exactement à un morceau de chemin ; catch-all correspond aux morceaux restants","Ils se comportent de façon identique dans les params"],"correctIndex":2,"explanation":"La dynamique à un segment capture une valeur, tandis que les catch-alls collectent un tableau de tous les segments suivants.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","dynamic-routes","catch-all-routes"]},
  {"id":584,"type":"theoretical","question":"Quel est l’effet de routage d’un dossier dont le seul fichier est layout.tsx ?","options":["Il crée une page publique à ce chemin","Il redirige vers le segment parent","Il devient une ressource publique statique","Il contribue une interface enveloppante aux routes enfants mais ne crée pas lui-même de page feuille"],"correctIndex":3,"explanation":"Les layouts composent autour des pages, donc un dossier uniquement layout n’a pas d’interface terminale à servir sauf si une page descendante existe.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","layouts"]},
  {"id":585,"type":"theoretical","question":"Quelle convention exclut un dossier co-localisé de la table des routes ?","options":["Préfixer le dossier d’un trait de soulignement","Le nommer index","L’envelopper entre parenthèses","Ajouter un fichier loading"],"correctIndex":0,"explanation":"Les dossiers privés permettent aux composants de vivre près des routes sans être appariés, contrairement aux groupes qui routent toujours leurs enfants.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","project-structure"]},
  {"id":586,"type":"theoretical","question":"Lorsqu’un dossier statique et un frère dynamique pourraient tous deux correspondre à une URL, lequel l’emporte ?","options":["Celui dont le fichier a été créé en premier","Le segment statique, car les correspondances exactes ont priorité","Le frère dynamique toujours, pour capturer les valeurs","Next.js lève une erreur d’ambiguïté au build"],"correctIndex":1,"explanation":"L’ordre de spécificité préfère les segments littéraux aux paramètres, donc /blog/about bat /blog/[slug] pour ce chemin exact.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","dynamic-routes"]},
  {"id":587,"type":"theoretical","question":"Qu’apporte un fichier route.ts à l’entrée de table de routes de son segment ?","options":["Une page rendue dans les layouts","Une ressource statique copiée dans public","Des handlers de méthodes HTTP répondant aux requêtes à ce chemin","Un état de navigation côté client"],"correctIndex":2,"explanation":"Les fichiers de route terminent le routage par des réponses plutôt que par une interface, ce qui explique leur association aux endpoints de type API.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","route-handlers"]},
  {"id":588,"type":"theoretical","question":"Comment les dossiers correspondent-ils aux segments d’URL pour des pages profondément imbriquées ?","options":["Seul le nom du dossier le plus profond apparaît dans l’URL","L’ordre des dossiers est inversé dans l’URL","La profondeur d’imbrication est limitée à deux","Chaque dossier ordinaire ajoute un segment dans l’ordre hiérarchique"],"correctIndex":3,"explanation":"Le texte du chemin reflète l’ascendance des dossiers, donc app/a/b/c/page.tsx sert naturellement /a/b/c.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing"]},
  {"id":589,"type":"theoretical","question":"Pourquoi page.tsx et route.ts ne doivent-ils pas coexister dans un même segment ?","options":["Le segment ne peut pas être à la fois une page rendue et un endpoint nu","Ils utilisent des langages différents","Un fichier est toujours ignoré silencieusement","Ils doubleraient la profondeur de l’URL"],"correctIndex":0,"explanation":"Un segment a un seul contrat terminal, soit une interface HTML soit des réponses brutes, et l’ambiguïté à cet endroit serait irresoluble.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","route-handlers"]},
  {"id":590,"type":"theoretical","question":"Que devient une URL sans page ou fichier de route correspondant dans sa chaîne de segments ?","options":["Le layout le plus proche se rend seul comme page","Le routage passe au traitement not-found","La page d’accueil est substituée automatiquement","Une redirection vers le segment parent est émise"],"correctIndex":1,"explanation":"Sans fichier terminal, il n’y a rien à rendre, donc le framework invoque la convention not-found à la place.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","not-found"]},
  {"id":591,"type":"theoretical","question":"Que représente la prop children d’un layout ?","options":["Une liste de noms de routes pour le routeur","La page et les segments imbriqués rendus dans ce layout","Uniquement les composants enfants directs écrits dans le même fichier","Les paramètres de requête du segment"],"correctIndex":1,"explanation":"Children est le sous-arbre rendu sous le layout, ce qui fait des layouts des enveloppes composables plutôt que des pages terminales.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts"]},
  {"id":592,"type":"theoretical","question":"Quelle contrainte s’applique au layout racine d’un arbre App Router ?","options":["Il peut omettre html et body si une page les fournit","Chaque dossier a besoin de son propre layout racine","Il doit définir les balises html et body et est requis une fois par racine","Il doit être un Client Component"],"correctIndex":2,"explanation":"Comme le layout racine remplace l’ancien modèle de document, il possède le squelette du document exactement une fois.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","project-structure"]},
  {"id":593,"type":"theoretical","question":"Quelles valeurs un layout dans un segment dynamique peut-il recevoir comme props dans les versions actuelles ?","options":["Uniquement le composant de page final","Directement les en-têtes de requête","L’instance du routeur du Pages Router","params pour son segment et children"],"correctIndex":3,"explanation":"Les layouts participent au même modèle de segment que les pages, donc les layouts dynamiques peuvent limiter l’interface partagée par valeur de paramètre.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","dynamic-routes","typescript"]},
  {"id":594,"type":"theoretical","question":"En quoi les templates diffèrent-ils des layouts lors d’une navigation entre segments frères ?","options":["Les layouts se remontent au changement de segment ; les templates obtiennent une instance neuve par navigation","Les templates restent montés tandis que les layouts se remontent avec une nouvelle clé","Ce sont des fichiers identiques portant des noms différents","Les templates ne peuvent pas contenir de Server Components"],"correctIndex":0,"explanation":"Remonter les templates réinitialise l’état client et les effets pour chaque enfant, ce qui convient aux pages nécessitant une interface neuve par segment.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts"]},
  {"id":595,"type":"theoretical","question":"Où se situent les fichiers loading et error par rapport au layout d’un segment dans la hiérarchie ?","options":["En dehors et au-dessus du layout","À l’intérieur du layout, enveloppant la partie page qu’il contient","Uniquement à la racine de l’application","Dans les fichiers page.tsx"],"correctIndex":1,"explanation":"Les frontières de segment s’imbriquent dans leur layout, donc les secours remplacent le contenu interne tandis que la coquille partagée reste.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","loading-ui","error-handling"]},
  {"id":596,"type":"theoretical","question":"Pourquoi récupérer des données partagées dans un layout plutôt que dans chaque page enfant ?","options":["Les layouts interdisent la récupération de données par les enfants","Les enfants ne peuvent pas être async","Un seul fetch dans l’ancêtre commun évite de dupliquer la même requête entre frères","Les données de layout sont automatiquement publiques"],"correctIndex":2,"explanation":"La récupération dans l’ancêtre centralise les besoins communs tels que l’utilisateur courant, tandis que les pages feuilles ne récupèrent que ce qui leur est propre.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","data-fetching"]},
  {"id":597,"type":"theoretical","question":"Comment un layout Client Component peut-il rendre des enfants Server Components ?","options":["Les enfants serveur deviennent du code client lorsqu’ils sont enveloppés","Les layouts doivent être des Server Components pour accepter des children","Les children doivent être sérialisés en JSON","Les passer comme children depuis un parent Server Component sans les importer dans le fichier client"],"correctIndex":3,"explanation":"La composition fait passer un contenu serveur déjà rendu à travers la frontière client comme prop, préservant la séparation serveur/client.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","client-components","server-components"]},
  {"id":598,"type":"theoretical","question":"Qu’advient-il de l’interface d’un layout imbriqué pendant une navigation douce entre ses enfants ?","options":["Les layouts partagés restent montés et seul le segment qui diffère se re-rend","Tout le sous-arbre du layout est remplacé à chaque fois","Les layouts sont récupérés à nouveau depuis le serveur sous forme HTML","La navigation est bloquée jusqu’au démontage des layouts"],"correctIndex":0,"explanation":"Le rendu partiel réutilise les layouts ancêtres, ce qui préserve leur état et évite de renvoyer la coquille partagée.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","navigating"]},
  {"id":599,"type":"theoretical","question":"Un même arbre de routes peut-il avoir plus d’un layout racine ?","options":["Jamais, le build le rejette d’emblée","Oui, lorsque des groupes de routes partitionnent l’arbre en racines séparées","Uniquement avec le Pages Router activé","Uniquement si un layout racine est dans src"],"correctIndex":1,"explanation":"Des groupes séparés peuvent chacun définir une coquille de document, permettant des coquilles différentes pour les sections publiques et authentifiées.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","route-groups"]},
  {"id":600,"type":"theoretical","question":"Quels sont les comportements par défaut d’un fichier de layout sans directive ?","options":["Il devient un Client Component","Il se rend uniquement à l’edge","C’est un Server Component et peut être async","Il ne peut pas recevoir de children"],"correctIndex":2,"explanation":"Les layouts serveur par défaut peuvent récupérer directement, et l’interactivité s’ajoute en extrayant de petits morceaux clients.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","server-components"]},
  {"id":601,"type":"theoretical","question":"Que déclare un dossier nommé [productId] dans un segment de l’App Router ?","options":["Un dossier privé pour le code produit","Un groupe de routes pour les pages produit","Un segment dynamique capturant une valeur nommée productId","Un dossier statique servi depuis public"],"correctIndex":2,"explanation":"Les crochets transforment le dossier en segment paramétré, donc tout morceau de chemin unique correspond et est exposé à la page.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes"]},
  {"id":602,"type":"theoretical","question":"Comment les segments dynamiques imbriqués apparaissent-ils dans l’objet params ?","options":["Comme une seule chaîne jointe","Seule la valeur feuille est exposée","Comme un tableau dans l’ordre des dossiers","Comme des propriétés séparées clés par chaque nom de dossier"],"correctIndex":3,"explanation":"Chaque dossier entre crochets contribue un champ nommé, donc les routes imbriquées reçoivent chaque valeur capturée distinctement.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes"]},
  {"id":603,"type":"theoretical","question":"Que doit renvoyer generateStaticParams pour un segment nommé [slug] ?","options":["Un tableau d’objets contenant une valeur slug pour chaque chemin","Un tableau d’URL complètes","Une seule chaîne slug","Les params de la première requête"],"correctIndex":0,"explanation":"Le générateur énumère les combinaisons de paramètres, et les objets partiels sont complétés par les valeurs des segments parents.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","static-generation"]},
  {"id":604,"type":"theoretical","question":"Que change dynamicParams: false pour une route dynamique générée ?","options":["Toutes les valeurs dynamiques deviennent des ressources statiques","Seuls les chemins énumérés existent ; les autres renvoient 404 au lieu de générer à la demande","Le segment cesse d’accepter des params","La génération a lieu dans le navigateur"],"correctIndex":1,"explanation":"Fermer la génération à la demande rend l’énumération au build exhaustive, ce qui convient aux catalogues finis.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","static-generation"]},
  {"id":605,"type":"theoretical","question":"Avec le comportement dynamicParams par défaut, que devient une valeur jamais générée à sa première requête ?","options":["Elle renvoie 404 jusqu’au redéploiement","Elle redirige vers le frère statique le plus proche","Elle se génère à la demande puis est mise en cache","Elle rend la page d’accueil"],"correctIndex":2,"explanation":"Le comportement par défaut permet la génération paresseuse, donc de nouvelles valeurs se matérialisent au moment de la requête puis sont mises en cache.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes"]},
  {"id":606,"type":"theoretical","question":"Quels fichiers d’un segment dynamique peuvent lire les params capturés ?","options":["Uniquement le layout racine","Uniquement les Client Components via des hooks","Uniquement les fichiers route.ts","page, layout et generateMetadata de ce segment"],"correctIndex":3,"explanation":"Les fichiers limités au segment partagent le même contexte de paramètres, permettant aux layouts et aux métadonnées de réagir à la valeur capturée.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","layouts","metadata"]},
  {"id":607,"type":"theoretical","question":"Comment les valeurs capturées sont-elles fournies à un composant page dans les versions actuelles ?","options":["Via une promesse params attendue","De façon synchrone comme chaînes simples","Uniquement via useSearchParams","Comme props injectées par next/link"],"correctIndex":0,"explanation":"La promesse modélise des valeurs possiblement dynamiques, donc attendre params est le motif d’accès typé et pris en charge.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","typescript"]},
  {"id":608,"type":"theoretical","question":"Que fait un segment dynamique d’une valeur contenant un espace encodé en %20 ?","options":["Il échoue entièrement à correspondre","Il capture la valeur décodée \" \" contenant un espace","Il traite %20 comme un nouveau segment","Il redirige automatiquement vers une URL slugifiée"],"correctIndex":1,"explanation":"Le décodage d’URL a lieu avant la capture, donc les caractères encodés arrivent comme leurs vraies valeurs dans params.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes"]},
  {"id":609,"type":"theoretical","question":"Pourquoi valider un paramètre dynamique avant de l’utiliser comme clé de base de données ?","options":["Les params sont toujours fiables car le routage les a vérifiés","Les params arrivent chiffrés depuis le serveur","Le routage ne capture que la forme ; les attaquants peuvent fournir des valeurs arbitraires","La validation change la structure de l’URL"],"correctIndex":2,"explanation":"Un segment dynamique correspond à l’entrée de n’importe qui, donc les vérifications d’existence et d’autorisation appartiennent toujours à la page.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","data-fetching"]},
  {"id":610,"type":"theoretical","question":"generateStaticParams peut-il vivre dans un layout pour pré-rendre des pages dynamiques enfants ?","options":["Non, uniquement dans les fichiers page","Uniquement dans les Route Handlers","Uniquement dans les Client Components","Oui, les layouts peuvent l’exporter pour leurs enfants dynamiques"],"correctIndex":3,"explanation":"Les paramètres de génération statique peuvent être déclarés aux ancêtres, couvrant les pages imbriquées sous le layout.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","layouts","static-generation"]},
  {"id":611,"type":"theoretical","question":"Quel type a un paramètre catch-all requis dans une page ?","options":["Une seule chaîne contenant tout le reste","Un nombre comptant les segments","Undefined toujours","Un tableau des chaînes de segments capturés"],"correctIndex":3,"explanation":"Capturer plusieurs morceaux donne naturellement une liste, donc les pages joignent ou parcourent typiquement le tableau.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes","dynamic-routes"]},
  {"id":612,"type":"theoretical","question":"En quoi un paramètre catch-all optionnel diffère-t-il au chemin parent ?","options":["Il est undefined lorsque aucun segment supplémentaire n’est présent","C’est un tableau vide","C’est le nom du dossier parent","La correspondance échoue et renvoie 404"],"correctIndex":0,"explanation":"L’optionalité est représentée par l’absence, donc le code doit gérer undefined pour l’URL parente nue.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes"]},
  {"id":613,"type":"theoretical","question":"Un segment catch-all peut-il apparaître dans une route de Route Handler ?","options":["Uniquement dans les fichiers d’API du Pages Router","Oui, route.ts sous un dossier catch-all reçoit le paramètre tableau","Non, les handlers ne peuvent pas être dynamiques","Uniquement pour les requêtes POST"],"correctIndex":1,"explanation":"Les handlers partagent le modèle de segment, donc les endpoints d’API génériques capturent le reste comme les pages.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes","route-handlers"]},
  {"id":614,"type":"theoretical","question":"Que doit renvoyer generateStaticParams pour un segment catch-all ?","options":["Une chaîne plate par chemin","Des chemins d’URL complets","Des objets dont la valeur du paramètre est un tableau de chaînes de segments","Des objets avec des index numériques"],"correctIndex":2,"explanation":"Chaque combinaison générée fournit le tableau entier, reflétant la forme du paramètre à l’exécution.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes","static-generation"]},
  {"id":615,"type":"theoretical","question":"Le nom dans [...name] est-il fixé par le framework ?","options":["Il doit toujours s’appeler slug","Il doit correspondre au dossier parent","Il est ignoré à l’exécution","Tout nom d’identifiant valide fonctionne et devient la clé du paramètre"],"correctIndex":3,"explanation":"Le nom du dossier est le choix du développeur, et params expose la capture sous exactement cette clé.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes"]},
  {"id":616,"type":"theoretical","question":"En quoi un catch-all requis diffère-t-il d’un optionnel dans la correspondance ?","options":["Le requis exige au moins un segment final ; l’optionnel correspond aussi au parent nu","Le requis correspond à moins d’URL mais plus vite","L’optionnel ne fonctionne que dans les groupes de routes","Ce sont des synonymes"],"correctIndex":0,"explanation":"Les doubles crochets rendent la partie finale optionnelle, ce qui est la seule différence de correspondance.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes"]},
  {"id":617,"type":"theoretical","question":"Où se situe un segment catch-all dans sa hiérarchie de dossiers ?","options":["Il peut être suivi de segments enfants ordinaires","Comme dossier terminal dont les enfants ne sont pas routés séparément","Uniquement à la racine de l’application","Uniquement dans les groupes de routes"],"correctIndex":1,"explanation":"Comme il consomme le reste, rien en dessous ne peut aussi correspondre, ce qui en fait une convention feuille.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes"]},
  {"id":618,"type":"theoretical","question":"Que se passe-t-il si une page index et un catch-all optionnel réclament tous deux le chemin parent ?","options":["Le catch-all optionnel l’emporte toujours","La page index est ignorée silencieusement","Tous deux réclament /docs, créant un conflit que le développeur doit résoudre","Le routage alterne entre les requêtes"],"correctIndex":2,"explanation":"Deux pages terminales pour une URL est ambigu, donc les projets en choisissent une pour le chemin parent.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes","routing"]},
  {"id":619,"type":"theoretical","question":"Comment les morceaux encodés sont-ils fournis dans un tableau catch-all ?","options":["Comme chaînes brutes encodées en pourcentage","Comme une seule chaîne jointe décodée","Seul le premier morceau décodé","Comme chaînes de segments décodées"],"correctIndex":3,"explanation":"Le décodage s’applique par segment avant la capture, donc les entrées du tableau contiennent des valeurs lisibles.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes"]},
  {"id":620,"type":"theoretical","question":"Quel est un usage typique d’un catch-all optionnel dans les routes de documentation ?","options":["Servir l’index de la documentation et chaque page de sujet imbriquée depuis un seul composant","Ne correspondre qu’aux verbes d’API","Remplacer le layout racine","Gérer les requêtes de ressources statiques"],"correctIndex":0,"explanation":"Une seule page peut rendre l’index lorsque les params sont absents et résoudre les chemins imbriqués lorsqu’ils sont présents.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes"]},
  {"id":621,"type":"theoretical","question":"Quel est l’objectif principal d’un dossier de groupe de routes ?","options":["Organiser routes et layouts sans affecter l’URL","Ajouter un segment d’URL écrit entre parenthèses","Rendre ses pages privées","Marquer des routes pour l’Edge Runtime"],"correctIndex":0,"explanation":"Les groupes partitionnent l’arbre pour la structure et la portée des layouts tout en laissant les adresses intactes.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","routing"]},
  {"id":622,"type":"theoretical","question":"En quoi un groupe de routes diffère-t-il d’un dossier privé à trait de soulignement ?","options":["Les groupes cachent leurs pages ; les dossiers privés les publient","Les enfants des groupes restent routables ; les dossiers à trait de soulignement sont exclus du routage","Ce sont des noms interchangeables","Les dossiers privés créent des slots à la place"],"correctIndex":1,"explanation":"Les parenthèses organisent sans exclure, tandis que le préfixe trait de soulignement retire délibérément le sous-arbre de la table des routes.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","project-structure"]},
  {"id":623,"type":"theoretical","question":"Pourquoi les groupes de routes peuvent-ils permettre plusieurs layouts racine ?","options":["Les layouts racine sont dupliqués automatiquement par dossier","Les groupes désactivent le layout racine par défaut","Chaque groupe forme une racine séparée tout en partageant un seul espace d’URL","Plusieurs racines ne sont autorisées qu’à l’intérieur des groupes"],"correctIndex":2,"explanation":"Le partitionnement par groupe permet à des zones d’URL disjointes de se terminer chacune dans leur propre coquille de document.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","layouts"]},
  {"id":624,"type":"theoretical","question":"Que se passe-t-il lorsque deux groupes au même niveau définissent des pages pour l’URL identique ?","options":["Le groupe premier par ordre alphabétique l’emporte silencieusement","Les deux pages se rendent empilées","La requête alterne entre elles","Une erreur de conflit de route car une URL aurait deux pages"],"correctIndex":3,"explanation":"L’unicité des URL est un invariant, donc les pages de groupes qui se chevauchent sont rejetées plutôt que résolues de façon ambiguë.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","routing"]},
  {"id":625,"type":"theoretical","question":"Un groupe de routes peut-il être imbriqué dans d’autres dossiers ou segments dynamiques ?","options":["Oui, les groupes peuvent apparaître à tout niveau pour limiter l’organisation et les layouts","Non, les groupes n’existent qu’à la racine app","Uniquement dans les slots parallèles","Uniquement à côté du layout racine"],"correctIndex":0,"explanation":"Les groupes sont une convention de nommage pour tout segment, donc ils peuvent segmenter de grands sous-arbres là où la structure aide.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups"]},
  {"id":626,"type":"theoretical","question":"Qu’est-ce qui change lorsqu’une page existante est déplacée dans un groupe de routes sans autres modifications ?","options":["Son URL gagne le nom du groupe","Son URL reste la même, mais les layouts ancêtres du groupe peuvent désormais s’appliquer","Elle cesse d’être routable","Elle devient un slot parallèle"],"correctIndex":1,"explanation":"Le déplacement est neutre pour l’URL mais structurel, ce qui explique précisément qu’il puisse redéfinir la portée des layouts sans casser les liens.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","layouts"]},
  {"id":627,"type":"theoretical","question":"Un groupe de routes peut-il contenir ses propres frontières de chargement et d’erreur ?","options":["Non, les frontières doivent se situer à la racine","Seuls les fichiers error sont autorisés dans les groupes","Oui, des secours partagés peuvent être limités au sous-arbre groupé","Les frontières dans les groupes s’appliquent à toute l’application"],"correctIndex":2,"explanation":"Les conventions de segment se composent à l’intérieur des groupes, donc l’interface de secours peut être adaptée par section.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","loading-ui","error-handling"]},
  {"id":628,"type":"theoretical","question":"Pourquoi nommer les groupes de façon descriptive, tels que (marketing) et (dashboard) ?","options":["Les noms deviennent des segments d’URL que les lecteurs voient","Les noms déterminent le mode de rendu","Les parenthèses exigent des noms descriptifs pour router","Ils documentent l’intention pour les développeurs sans fuiter dans les chemins visibles par les utilisateurs"],"correctIndex":3,"explanation":"Comme les groupes sont invisibles dans les URL, des noms significatifs ne communiquent la structure qu’aux mainteneurs.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups"]},
  {"id":629,"type":"theoretical","question":"Un dossier de groupe de routes répond-il lui-même à une requête vers son chemin parent ?","options":["Non, un fichier page dans un segment enfant fournit toujours l’URL","Oui, il rend son layout comme page","Uniquement s’il contient un layout","Il redirige vers son premier enfant"],"correctIndex":0,"explanation":"Les groupes sont des conteneurs transparents, donc les pages terminales qu’ils contiennent déterminent ce que les URL servent.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","routing"]},
  {"id":630,"type":"theoretical","question":"Comment les groupes aident-ils lorsque des sections ont besoin de coquilles partagées différentes ?","options":["En dupliquant le layout racine par page","En donnant à chaque section son propre layout sous un dossier neutre pour l’URL","En désactivant globalement les layouts","En forçant des Client Components par section"],"correctIndex":1,"explanation":"Limiter les layouts par groupe est le principal gain structurel, gardant les coquilles publiques et privées séparées.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","layouts"]},
  {"id":631,"type":"theoretical","question":"Que représente la prop spéciale children d’un layout avec slots ?","options":["Une liste de noms de dossiers de slots","Le slot par défaut pour le contenu principal de la page","Uniquement les enfants Client Components","La réponse route.ts appariée"],"correctIndex":1,"explanation":"Children est le slot primaire implicite, tandis que les dossiers @ arrivent comme props nommées supplémentaires à côté.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","layouts"]},
  {"id":632,"type":"theoretical","question":"Que fait default.tsx dans un dossier de slot parallèle ?","options":["Il devient la page d’URL du slot","Il désactive le slot définitivement","Il fournit une interface de secours lorsque aucune sous-route ne correspond au slot","Il exporte les métadonnées du slot"],"correctIndex":2,"explanation":"Les fichiers de secours remplissent les slots dont l’URL les laisse sans correspondance, évitant les trous en navigation dure.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes"]},
  {"id":633,"type":"theoretical","question":"Chaque slot parallèle peut-il avoir ses propres fichiers de chargement et d’erreur indépendants ?","options":["Non, les slots partagent une seule frontière","Seul le slot children peut échouer élégamment","Uniquement les fichiers error, jamais loading","Oui, les slots sont des sous-arbres indépendants avec leurs propres conventions"],"correctIndex":3,"explanation":"La navigation indépendante par slot implique des secours indépendants, donc un panneau lent n’a pas besoin de bloquer la page.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","loading-ui","error-handling"]},
  {"id":634,"type":"theoretical","question":"Pourquoi combiner routes parallèles et routes interceptées pour les modales ?","options":["Pour rendre une page et son overlay modal simultanément dans des slots séparés","Pour désactiver entièrement les changements d’URL","Parce que les modales ne peuvent pas être des composants","Pour éviter d’avoir besoin d’un layout"],"correctIndex":0,"explanation":"Le slot de page garde le contenu sous-jacent tandis qu’un slot intercepté affiche le dialogue, correspondant à l’UX des flux de photos.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","intercepting-routes"]},
  {"id":635,"type":"theoretical","question":"Que se passe-t-il en navigation dure lorsqu’un slot n’a ni sous-page correspondante ni default.tsx ?","options":["Le contenu précédent du slot est conservé pour toujours","Le slot rend son exigence de secours, causant couramment un 404 pour les états sans correspondance","L’URL gagne le nom du slot","Le slot clone silencieusement la page children"],"correctIndex":1,"explanation":"Sans secours, le framework ne peut pas remplir le slot pour l’URL demandée, donc il signale introuvable.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","not-found"]},
  {"id":636,"type":"theoretical","question":"Comment un nom de dossier de slot devient-il disponible dans le layout parent ?","options":["En important directement le chemin du dossier","Via useSearchParams","Comme prop nommée d’après le dossier sans le signe @","Comme classe CSS sur la page"],"correctIndex":2,"explanation":"Le préfixe @ est retiré pour former le nom de la prop, reliant les dossiers à la composition du layout par convention.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","layouts"]},
  {"id":637,"type":"theoretical","question":"Un slot parallèle peut-il contenir ses propres layouts imbriqués et pages ?","options":["Non, les slots ne contiennent qu’un seul composant","Seuls les fichiers loading sont permis","Les slots ne peuvent pas contenir de pages","Oui, chaque slot est un sous-arbre complet avec des conventions"],"correctIndex":3,"explanation":"Les slots se comportent comme des arbres de routes indépendants, y compris leurs propres pages, layouts et frontières.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes"]},
  {"id":638,"type":"theoretical","question":"Que signifie une navigation de slot indépendante en navigation douce ?","options":["Chaque slot peut changer sa sous-page sans perturber les autres","Tous les slots doivent naviguer ensemble","Les slots sont remplacés par des ancres simples","Seule l’URL du navigateur change"],"correctIndex":0,"explanation":"L’état par slot permet d’ouvrir une modale pendant que la position de défilement et le contenu du flux principal restent intacts.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","navigating"]},
  {"id":639,"type":"theoretical","question":"Chaque slot nommé doit-il être rendu par le layout parent ?","options":["Oui, les slots non rendus causent une erreur de build","Non, le layout choisit quelles props de slot placer","Seul children peut être omis","Les slots se rendent automatiquement au-dessus de children"],"correctIndex":1,"explanation":"Les props sont des points de composition optionnels, donc les layouts peuvent ignorer entièrement un slot sur certains viewports.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","layouts"]},
  {"id":640,"type":"theoretical","question":"Le nom d’un dossier de slot tapé après une barre oblique atteint-il directement la page du slot ?","options":["Oui, /@team est son URL","Uniquement en développement","Non, les dossiers @ ne sont des segments d’URL à aucune profondeur","Uniquement pour les requêtes GET"],"correctIndex":2,"explanation":"Les slots existent pour la composition dans les layouts, donc leurs noms n’apparaissent jamais dans les adresses du navigateur.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","routing"]},
  {"id":641,"type":"theoretical","question":"Que signifie le préfixe (.) dans un nom de dossier d’interception ?","options":["Correspondre à la racine de l’application","Correspondre à deux niveaux au-dessus","Correspondre à un segment au même niveau de routage","Correspondre à tous les segments restants"],"correctIndex":2,"explanation":"Les conventions à points comptent les niveaux relatifs depuis le segment courant, donc (.) cible son propre niveau.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes"]},
  {"id":642,"type":"theoretical","question":"Que cible le préfixe (..) ?","options":["Le segment au même niveau","Exclusivement le segment racine","Un reste catch-all","Un segment un niveau au-dessus du dossier courant"],"correctIndex":3,"explanation":"Chaque .. supplémentaire monte d’un niveau hiérarchique avant de descendre dans le segment nommé.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes"]},
  {"id":643,"type":"theoretical","question":"Que cible (..)(..) depuis un dossier profondément imbriqué ?","options":["Deux niveaux au-dessus du segment courant","Le même niveau","Tous les parents à la fois","Le fichier de layout racine"],"correctIndex":0,"explanation":"Répéter la montée compose le ciblage relatif, atteignant des segments deux ancêtres au-dessus.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes"]},
  {"id":644,"type":"theoretical","question":"Que cible le préfixe (...) quelle que soit la profondeur d’imbrication ?","options":["Uniquement les segments frères","Le segment à la racine de l’application","Le segment dynamique le plus proche","Tous les segments portant ce nom partout"],"correctIndex":1,"explanation":"Trois points expriment une cible absolue, supprimant le besoin de compter les ancêtres.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes"]},
  {"id":645,"type":"theoretical","question":"Quand l’interception s’applique-t-elle ?","options":["Aux chargements durs et aux navigations douces également","Uniquement pendant les builds","Uniquement aux navigations douces côté client","Uniquement dans le Pages Router"],"correctIndex":2,"explanation":"Le serveur ne peut pas savoir qu’une modale était prévue lors d’un chargement à froid, donc l’interception est un comportement de navigation cliente.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes","navigating"]},
  {"id":646,"type":"theoretical","question":"Un dossier intercepté remplace-t-il la page canonique de son URL ?","options":["Oui, il supprime la vraie route","Uniquement dans les builds de production","Il la remplace partout","Non, la page canonique sert toujours les chargements durs ; l’interception ne se superpose qu’en navigation douce"],"correctIndex":3,"explanation":"Les URL partagées et mises en favori doivent se rendre complètement à froid, donc les deux routes coexistent par conception.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes"]},
  {"id":647,"type":"theoretical","question":"Quels préfixes sont relatifs au dossier contenant la route interceptante ?","options":["(.) et (..) comptent depuis le segment contenant","(...) compte aussi depuis le segment contenant","Tous les préfixes sont des URL absolues","Les préfixes comptent depuis le layout racine"],"correctIndex":0,"explanation":"Les préfixes relatifs se résolvent par rapport à l’emplacement du dossier, ce qui détermine la cible canonique.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes"]},
  {"id":648,"type":"theoretical","question":"Quel problème d’UX les routes interceptées résolvent-elles pour les modales ?","options":["Les modales ne peuvent pas mettre à jour l’URL","Ouvrir une modale peut garder la page sous-jacente et son état tout en affichant une URL partageable","Les modales ont besoin d’applications séparées","Les dialogues ne peuvent pas contenir de liens"],"correctIndex":1,"explanation":"L’interception préserve le contexte d’arrière-plan qu’une navigation simple détruirait, tout en gardant le lien profond valide.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes"]},
  {"id":649,"type":"theoretical","question":"Où le contenu intercepté est-il typiquement rendu dans un layout à slots ?","options":["À la place du layout racine","Dans le dossier public","Dans le slot parallèle @modal","Comme réponse route.ts"],"correctIndex":2,"explanation":"Un slot nommé est le point de montage, laissant le slot de page garder la route d’arrière-plan intacte.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes","parallel-routes"]},
  {"id":650,"type":"theoretical","question":"Que se passe-t-il lorsqu’un utilisateur ferme une modale interceptée en revenant par navigation douce ?","options":["Le navigateur décharge l’application","La page canonique remplace le flux d’arrière-plan","L’URL est effacée vers la racine","La page sous-jacente reste avec son état intact"],"correctIndex":3,"explanation":"Comme l’arrière-plan ne s’est jamais démonté, le retour restaure le contexte précédent exact.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes","navigating"]},
  {"id":651,"type":"theoretical","question":"Pourquoi next/link rend-il un vrai élément d’ancre ?","options":["Parce que React exige des éléments hôtes","Pour éviter entièrement la navigation cliente","Uniquement pour des raisons de style","Pour que les liens fonctionnent sans JavaScript, au clic du milieu et pour les technologies d’assistance"],"correctIndex":3,"explanation":"L’amélioration progressive signifie que le href fonctionne toujours comme un lien de document normal pendant que JS le transforme en navigation douce.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","navigating"]},
  {"id":652,"type":"theoretical","question":"En quoi le prefetch de production diffère-t-il pour les routes statiques et dynamiques ?","options":["Les routes statiques se préchargent entièrement ; les dynamiques seulement jusqu’à la frontière de chargement la plus proche","Aucune n’est jamais préchargée","Les routes dynamiques se préchargent plus agressivement","Le prefetch n’a lieu qu’en développement"],"correctIndex":0,"explanation":"La profondeur de prefetch reflète le coût de rendu, donc les pages dynamiques chauffent la coquille plutôt que des données périmées.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","performance"]},
  {"id":653,"type":"theoretical","question":"Quel est le comportement de défilement par défaut après une navigation Link vers une nouvelle page ?","options":["La position de défilement est préservée exactement","La nouvelle page commence en haut","La page défile jusqu’au pied de page","Le défilement est désactivé en production"],"correctIndex":1,"explanation":"Le haut de page est l’attente familière d’un document, avec des désactivations possibles pour les interfaces de type onglets.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","navigating"]},
  {"id":654,"type":"theoretical","question":"Comment le composant Link moderne traite-t-il son enfant ancre ?","options":["Le développeur doit imbriquer manuellement un élément a","Les enfants sont ignorés sauf si legacyBehavior est défini","Link rend lui-même l’ancre autour du contenu fourni","Link rend un bouton à la place"],"correctIndex":2,"explanation":"Le Link actuel possède le rendu de l’ancre, donc imbriquer un <a> personnalisé est inutile et peut causer un balisage invalide.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking"]},
  {"id":655,"type":"theoretical","question":"Quelles formes la prop href de Link peut-elle prendre ?","options":["Uniquement des URL externes absolues","Uniquement des motifs dynamiques","Des fonctions renvoyant des chemins","Un chemin chaîne ou un objet avec pathname et query"],"correctIndex":3,"explanation":"La forme objet construit des URL depuis des motifs et des valeurs de requête structurées, en les encodant sûrement.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","dynamic-routes"]},
  {"id":656,"type":"theoretical","question":"Pourquoi préférer Link à une ancre simple pour les routes internes ?","options":["Link active la navigation cliente, le prefetch et la réutilisation des layouts partagés","Les ancres ne peuvent pas pointer vers des chemins internes","Les ancres sont plus lentes à rendre","Link chiffre la destination"],"correctIndex":0,"explanation":"Les fonctionnalités du framework s’attachent à Link, donc la navigation interne évite les rechargements complets et réutilise les layouts montés.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","navigating"]},
  {"id":657,"type":"theoretical","question":"Que se passe-t-il lorsque Link pointe vers une URL externe absolue ?","options":["Il la réécrit vers une route interne","Il rend une ancre normale vers cette URL sans routage client","Le prefetch télécharge la page externe","Le build échoue pour les liens externes"],"correctIndex":1,"explanation":"Les destinations externes contournent le routeur, se comportant comme des ancres ordinaires tandis que les internes obtiennent une navigation douce.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking"]},
  {"id":658,"type":"theoretical","question":"Un Server Component peut-il rendre un Link sans devenir un fichier client ?","options":["Non, Link force use client chez les importateurs","Uniquement dans les Route Handlers","Oui, Link est un bloc client que le framework fournit aux arbres serveur","Uniquement dans les fichiers du Pages Router"],"correctIndex":2,"explanation":"Les composants clients du framework peuvent être importés par des Server Components, donc les liens de navigation n’exigent aucun changement de frontière.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","server-components","client-components"]},
  {"id":659,"type":"theoretical","question":"Quand replace est-il préférable pour un Link ?","options":["Pour les liens de pied de page qui devraient empiler l’historique","Uniquement pour les URL externes","Chaque fois que la cible est statique","Après connexion ou déconnexion, lorsque revenir ne devrait pas revisiter l’écran d’authentification"],"correctIndex":3,"explanation":"Remplacer l’entrée d’historique modélise une transition d’état plutôt qu’un nouvel endroit choisi par l’utilisateur.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","navigating"]},
  {"id":660,"type":"theoretical","question":"Comment une valeur de requête dans un href objet doit-elle être encodée ?","options":["Comme des valeurs structurées que le routeur sérialise et encode pour vous","Comme une chaîne brute avec des espaces collés dans l’URL","Comme un blob JSON","Avec un Link séparé par paramètre"],"correctIndex":0,"explanation":"Les href structurés suppriment les erreurs d’encodage manuelle, y compris pour les caractères réservés dans les valeurs.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking"]},
  {"id":661,"type":"theoretical","question":"Quelles méthodes l’objet de navigation de l’App Router expose-t-il ?","options":["push, replace, back, forward, refresh et prefetch","Uniquement push et un reload hérité","getInitialProps et le routage superficiel","Des contrôles de génération de paramètres statiques"],"correctIndex":0,"explanation":"Le hook renvoie une petite surface impérative couvrant les mouvements d’historique, le rafraîchissement du cache et le prefetch manuel.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","client-components"]},
  {"id":662,"type":"theoretical","question":"Que permet router.prefetch lorsqu’il est appelé au survol ?","options":["Rien jusqu’au clic","Il chauffe la route de destination pour que la navigation ultérieure soit plus rapide","Il soumet les formulaires en attente","Il vide le cache du routeur"],"correctIndex":1,"explanation":"Le prefetch manuel échange une bande passante précoce contre une vitesse perçue sur des étapes suivantes prévisibles.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","linking"]},
  {"id":663,"type":"theoretical","question":"En quoi router.refresh diffère-t-il d’un rechargement complet ?","options":["Il ne vide que le cache navigateur","Il reconstruit le bundle de production","Il redemande les données serveur de la route courante tout en préservant l’état client","Il navigue vers la page d’accueil"],"correctIndex":2,"explanation":"Rafraîchir invalide les charges serveur périmées sans démonter l’arbre client comme le ferait un rechargement de document.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating"]},
  {"id":664,"type":"theoretical","question":"Pourquoi n’existe-t-il pas d’équivalent router.events dans l’App Router ?","options":["Les événements ont été retirés sans remplacement","La navigation est toujours instantanée","Les événements n’existent dans les fichiers Pages Router que par accident","La progression est modélisée avec des transitions, des états en attente et des effets de pathname à la place"],"correctIndex":3,"explanation":"Le rendu concurrent expose l’interface en attente via des primitives React plutôt que des callbacks de cycle de vie sur un routeur singleton.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","pages-router"]},
  {"id":665,"type":"theoretical","question":"Comment l’interface de filtres devrait-elle mettre à jour les paramètres de recherche sans rechargement de document dans l’App Router ?","options":["En appelant router.replace avec la nouvelle requête et le défilement désactivé","En mutant window.location.search","En modifiant la barre d’adresse via un GET de formulaire uniquement","En stockant les params dans des cookies"],"correctIndex":0,"explanation":"Le replace programmatique pilote une navigation douce, laissant le Server Component se re-rendre avec de nouveaux searchParams tout en préservant le défilement.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","data-fetching"]},
  {"id":666,"type":"theoretical","question":"Que renvoie useSearchParams et où peut-il apparaître ?","options":["Un objet d’URL mutable utilisable dans les Server Components","ReadonlyURLSearchParams dans un Client Component, idéalement sous Suspense pour les pages statiques","Les en-têtes complets de la requête","Une Promise de params"],"correctIndex":1,"explanation":"Les hooks clients lisent l’URL courante, et la génération statique a besoin d’une frontière pour que le contenu environnant puisse se pré-rendre.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","client-components","streaming"]},
  {"id":667,"type":"theoretical","question":"Quel comportement de défilement s’applique à la navigation historique Retour et Avance ?","options":["Réinitialise toujours en haut comme les nouveaux pushes","Désactive le défilement définitivement","Restaure la position précédente pour cette entrée d’historique","Défile jusqu’au pied de page"],"correctIndex":2,"explanation":"La restauration d’historique reflète les attentes du navigateur, contrairement aux navigations fraîches qui commencent en haut par défaut.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","linking"]},
  {"id":668,"type":"theoretical","question":"Pourquoi les hooks de navigation doivent-ils vivre dans des Client Components ?","options":["Les Server Components ne peuvent pas rendre de liens","Les hooks sont réservés aux layouts","Le routeur n’existe qu’au moment du build","Les hooks lisent la localisation navigateur et l’état du routeur, indisponibles sur le serveur"],"correctIndex":3,"explanation":"L’URL courante et la navigation impérative sont des préoccupations clientes, donc les parents serveur passent des callbacks ou rendent Link à la place.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","client-components"]},
  {"id":669,"type":"theoretical","question":"Sur quoi repose l’interface de navigation en attente pendant une lente navigation douce ?","options":["Des transitions et des frontières de chargement de segment qui gardent l’ancienne interface jusqu’à ce qu’elle soit prête","Des abonnements aux événements du routeur du Pages Router","Des événements load de la fenêtre","Un interrogation manuelle du pathname"],"correctIndex":0,"explanation":"React garde l’écran courant interactif pendant que le segment suivant se diffuse, donc les chargeurs viennent des frontières et non des callbacks.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","loading-ui"]},
  {"id":670,"type":"theoretical","question":"Comment usePathname aide-t-il le style des liens actifs ?","options":["Il renvoie le prochain chemin visé avant la navigation","Il renvoie le pathname courant pour que les liens puissent se comparer","Il mute l’URL sans naviguer","Il fournit aussi les paramètres de requête"],"correctIndex":1,"explanation":"Comparer le pathname vivant à la cible d’un lien est le moyen fiable de marquer la route active.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","client-components"]},
  {"id":671,"type":"theoretical","question":"Quels codes de statut redirect() et permanentRedirect() utilisent dans le code serveur de l’App Router ?","options":["301 pour les deux","307 temporaire pour redirect, 308 permanent pour permanentRedirect","302 pour les deux","200 avec un script Location"],"correctIndex":1,"explanation":"Préserver la sémantique des méthodes compte pour les envois de formulaire, donc Next.js distingue par défaut les redirections temporaires et permanentes.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","navigating"]},
  {"id":672,"type":"theoretical","question":"Comment redirect() arrête-t-il le rendu dans un Server Component ?","options":["En renvoyant un élément spécial","En définissant window.location","En levant un signal de contrôle de flux que le framework convertit en réponse de redirection","En terminant le processus Node"],"correctIndex":2,"explanation":"Lever permet au code appelant d’avorter naturellement ; l’intercepter indistinctement briserait le contrat de navigation.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","server-components"]},
  {"id":673,"type":"theoretical","question":"Dans quel ordre les réécritures de configuration s’appliquent-elles par rapport au système de fichiers ?","options":["Toutes les réécritures s’exécutent après chaque vérification de fichier","Le système de fichiers l’emporte toujours sur chaque phase","Les phases n’affectent que les URL externes","beforeFiles avant le système de fichiers, afterFiles après, fallback en dernier"],"correctIndex":3,"explanation":"Les phases permettent aux règles précoces de remplacer de vraies pages ou d’y revenir proprement, donnant un contrôle délibéré de la priorité.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","configuration"]},
  {"id":674,"type":"theoretical","question":"Que fait une destination de réécriture externe à l’URL du navigateur ?","options":["Elle laisse l’URL visible inchangée tout en proxifiant le contenu","Elle la change vers l’hôte externe","Elle ajoute toujours l’hôte comme paramètre de requête","Elle échoue hors développement"],"correctIndex":0,"explanation":"Les réécritures sont des correspondances transparentes côté serveur, ce qui explique leur adéquation au proxy d’API derrière un chemin de première partie.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites"]},
  {"id":675,"type":"theoretical","question":"Pourquoi NextResponse.redirect exige-t-il une URL absolue dans un Route Handler ?","options":["Les réponses relatives sont du HTTP invalide","L’aide construit un en-tête Location depuis un objet URL par rapport à l’origine de la requête","Les redirections ne fonctionnent qu’inter-origines","Les handlers ne peuvent pas connaître le chemin courant"],"correctIndex":1,"explanation":"Fournir new URL(path, request.url) ancre la cible explicitement et sûrement à l’origine entrante.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","route-handlers"]},
  {"id":676,"type":"theoretical","question":"Pourquoi les Server Actions redirigent-elles couramment après une mutation réussie ?","options":["Pour resoumettre automatiquement le formulaire","Pour masquer l’endpoint de l’action","Pour suivre Post/Redirect/Get afin que les rafraîchissements ne répètent pas la mutation","Pour contourner la revalidation"],"correctIndex":2,"explanation":"PRG sépare la requête mutante de la requête d’affichage, évitant les soumissions doubles accidentelles au rechargement.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","server-actions"]},
  {"id":677,"type":"theoretical","question":"Comment les valeurs capturées sont-elles utilisées dans une destination de redirection de configuration ?","options":["Seuls les index numériques peuvent être réutilisés","Les captures sont ajoutées automatiquement comme requête","La destination doit être identique à la source","Les noms de la source sont substitués dans les marqueurs correspondants de la destination"],"correctIndex":3,"explanation":"Les paramètres de motif sont transférés, permettant des déplacements déclaratifs comme /old/:slug vers /new/:slug.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","configuration"]},
  {"id":678,"type":"theoretical","question":"Quelle est la différence pratique entre redirections temporaires et permanentes pour les navigateurs et les caches ?","options":["Les redirections permanentes peuvent être mises en cache agressivement et peuvent devenir difficiles à inverser","Aucune ; les navigateurs les traitent pareil","Les redirections temporaires ne sont jamais envoyées en HTTPS","Les redirections permanentes préservent uniquement GET"],"correctIndex":0,"explanation":"Les caches honorent la permanence, donc une redirection permanente erronée peut persister longtemps après la correction de la configuration.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites"]},
  {"id":679,"type":"theoretical","question":"Où le code proxy peut-il rediriger avant le routage ?","options":["Uniquement après le rendu de la page","Avant que la requête n’atteigne sa route, pendant l’exécution du proxy","Uniquement dans les Client Components","Exclusivement au moment du build"],"correctIndex":1,"explanation":"Le proxy s’exécute avant le routeur, ce qui en fait l’endroit pour les portes d’authentification et les redirections de normalisation de locale.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","middleware"]},
  {"id":680,"type":"theoretical","question":"Qu’est-ce qui distingue une réécriture d’un Route Handler proxy vers une API externe ?","options":["Les réécritures changent l’URL visible","Les handlers ne peuvent pas renvoyer de contenu externe","Les réécritures sont des correspondances déclaratives de configuration ; les handlers sont du code avec traitement de requête","Les réécritures exigent des en-têtes d’authentification"],"correctIndex":2,"explanation":"Choisir les réécritures de configuration pour la correspondance simple et les handlers pour la logique garde les préoccupations séparées et lisibles.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","route-handlers"]},
  {"id":681,"type":"theoretical","question":"Qu’envoie le serveur pour un sous-arbre de Server Component ?","options":["Uniquement son bundle JavaScript","Les fichiers source pour l’hydratation","Le HTML rendu plus une charge sérialisée de composants pour les frontières clientes","Une connexion WebSocket pour les rendus ultérieurs"],"correctIndex":2,"explanation":"Les charges Flight décrivent l’arbre pour que les Client Components se montent aux bons endroits sans livrer de code serveur.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","client-components"]},
  {"id":682,"type":"theoretical","question":"Pourquoi les Server Components n’ont-ils pas besoin d’états de chargement basés sur les effets pour leurs propres données ?","options":["Les effets sont interdits dans le framework","Les données arrivent toujours par props","Les navigateurs préchargent leurs requêtes","Ils s’exécutent après la résolution des données dans le corps du composant avec await"],"correctIndex":3,"explanation":"Le rendu serveur async récupère pendant le rendu, donc les frontières Suspense gèrent l’attente plutôt que les effets clients.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","data-fetching"]},
  {"id":683,"type":"theoretical","question":"Quelle direction d’import est valide à travers la frontière ?","options":["Un Server Component important un Client Component","Un Client Component important un module de base de données serveur","Les deux directions sont toujours valides","Des Server Components important des Route Handlers"],"correctIndex":0,"explanation":"Les parents serveur peuvent rendre des feuilles clientes, mais le code client ne doit pas tirer de modules uniquement serveur dans le bundle navigateur.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","client-components"]},
  {"id":684,"type":"theoretical","question":"Que fait le paquet server-only lorsqu’il est importé ?","options":["Il polyfill les API navigateur","Il lève une erreur s’il est accidentellement importé dans du code client","Il chiffre les identifiants de base de données","Il remplace la directive use client"],"correctIndex":1,"explanation":"Un import garde transforme les erreurs de frontière en erreurs de build plutôt que de fuiter du code serveur.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","client-components"]},
  {"id":685,"type":"theoretical","question":"Quelles valeurs peuvent traverser d’un Server Component à un Client Component comme props ?","options":["Toutes les instances de classe et connexions ouvertes","Des nœuds DOM","Des données sérialisables, avec les Server Actions comme exception fonctionnelle","Des objets de requête avec sockets"],"correctIndex":2,"explanation":"Les props sont sérialisées sur le réseau, donc seules les formes de données survivent ; les actions sont référencées spécialement par le framework.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","client-components"]},
  {"id":686,"type":"theoretical","question":"Comment un contenu rendu côté serveur peut-il apparaître dans une enveloppe cliente ?","options":["En important le fichier serveur dans le module client","En le convertissant avec un drapeau du compilateur","En le chargeant depuis les ressources public","En le passant comme children depuis un parent serveur"],"correctIndex":3,"explanation":"La composition children garde l’exécution sur le serveur tandis que l’enveloppe cliente fournit une coquille interactive autour.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","client-components","layouts"]},
  {"id":687,"type":"theoretical","question":"Quand les Server Components dynamiques se rendent-ils ?","options":["Sur le serveur par requête ou pendant la génération statique, selon la route","Uniquement dans le navigateur après l’hydratation","Au moment de npm install","Uniquement dans les service workers"],"correctIndex":0,"explanation":"L’emplacement du rendu est côté serveur dans les deux modèles ; la génération statique déplace simplement ce travail au moment du build.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","static-generation"]},
  {"id":688,"type":"theoretical","question":"Quelle capacité navigateur est indisponible dans un Server Component ?","options":["Attendre des résultats fetch","Lire window.location ou localStorage","Importer du CSS","Rendre des composants Link"],"correctIndex":1,"explanation":"Aucun global navigateur n’existe sur le serveur, donc les API uniquement clientes appartiennent aux Client Components.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","client-components"]},
  {"id":689,"type":"theoretical","question":"Pourquoi les Server Components peuvent-ils importer de lourdes bibliothèques serveur sans alourdir le navigateur ?","options":["Le bundler les élimine de tous les bundles par tree-shaking","Les bibliothèques lourdes sont servies automatiquement depuis un CDN","Leur code n’entre jamais dans le bundle client","Les imports sont paresseux par défaut"],"correctIndex":2,"explanation":"L’exclusion du graphe client est la garantie architecturale, permettant des motifs d’accès direct à la base de données.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","performance"]},
  {"id":690,"type":"theoretical","question":"Un Server Component peut-il rendre un autre Server Component par import direct ?","options":["Non, les compositions exigent des enveloppes clientes","Uniquement via des Route Handlers","Uniquement dans les pages du Pages Router","Oui, les arbres serveur se composent comme React ordinaire sur le serveur"],"correctIndex":3,"explanation":"La composition dans le même environnement est sans restriction, ce qui explique que des sous-arbres lourds en données s’imbriquent naturellement sous les pages.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components"]},
  {"id":691,"type":"theoretical","question":"Qu’implique l’import d’un Client Component dans un Server Component pour l’importateur ?","options":["Il transforme aussi l’importateur en fichier client","Il force toute la page à s’hydrater","Il désactive la récupération serveur dans le parent","Rien ; seuls le module importé et ses propres imports rejoignent le graphe client"],"correctIndex":3,"explanation":"Les frontières sont directionnelles : la directive marque le sous-arbre importé, pas le parent serveur importateur.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","server-components"]},
  {"id":692,"type":"theoretical","question":"Quelles capacités exigent un Client Component dans l’App Router ?","options":["Les hooks, les handlers d’événements et les API navigateur","La récupération depuis une base de données","Le rendu de balisage statique","L’import de modules CSS"],"correctIndex":0,"explanation":"L’interactivité et l’état navigateur vivent dans le runtime navigateur, ce que la frontière choisit précisément.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components"]},
  {"id":693,"type":"theoretical","question":"Comment un Client Component est-il d’abord livré lors d’une requête de page ?","options":["Uniquement comme JavaScript sans HTML initial","Comme HTML rendu sur le serveur, puis hydraté dans le navigateur","Comme fichier statique depuis public","Par le service worker après le chargement"],"correctIndex":1,"explanation":"Rendre côté serveur les feuilles clientes donne un premier affichage immédiat, l’hydratation ajoutant ensuite l’interactivité.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components"]},
  {"id":694,"type":"theoretical","question":"Pourquoi placer la directive sur une petite feuille plutôt que sur un grand parent ?","options":["Les feuilles ne peuvent pas contenir d’état","La directive ne fonctionne que sur les fichiers feuilles","Une frontière plus basse garde davantage de l’arbre rendu côté serveur et hors du bundle","Les parents ne peuvent pas importer d’enfants"],"correctIndex":2,"explanation":"Minimiser le sous-arbre client est la principale optimisation de bundle, donc l’interactivité est isolée là où elle est nécessaire.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","performance"]},
  {"id":695,"type":"theoretical","question":"Qu’advient-il des modules ordinaires importés par un Client Component ?","options":["Ils restent uniquement serveur","Ils sont chargés depuis un CDN","Ils s’exécutent également des deux côtés","Ils deviennent partie du graphe et du bundle clients"],"correctIndex":3,"explanation":"Le graphe client est transitif depuis la frontière, ce qui explique que les utilitaires serveur ne doivent pas y être importés.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components"]},
  {"id":696,"type":"theoretical","question":"Un Client Component peut-il importer et rendre directement un module Server Component ?","options":["Non ; le contenu serveur doit arriver comme children ou props depuis un parent serveur","Oui, les imports sont sans restriction","Uniquement s’il est async","Uniquement pour les layouts"],"correctIndex":0,"explanation":"Un import direct tirerait du code serveur dans le graphe navigateur, donc la composition fait entrer le contenu rendu à la place.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","server-components"]},
  {"id":697,"type":"theoretical","question":"Pourquoi un parent serveur ne peut-il pas passer une fonction onClick ordinaire à un enfant client ?","options":["Les fonctions sont toujours sérialisables","Les props transfrontières doivent se sérialiser ; les fonctions serveur ne sont pas des données simples","Les enfants clients interdisent les callbacks","Les handlers en ligne sont interdits par React"],"correctIndex":1,"explanation":"Le format réseau transporte des données et des références d’actions, pas des fermetures arbitraires depuis le serveur.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","server-components"]},
  {"id":698,"type":"theoretical","question":"Qu’advient-il de l’état dans un layout Client Component pendant une navigation douce enfant ?","options":["Il se réinitialise car les layouts se remontent avec les pages","Il est copié vers la nouvelle page","Il persiste car le layout partagé reste monté","Il est stocké dans l’URL"],"correctIndex":2,"explanation":"Les ancêtres persistants sont le mécanisme derrière les coquilles interactives qui survivent aux changements de route.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","layouts","navigating"]},
  {"id":699,"type":"theoretical","question":"Qu’implique la frontière d’export de fichier avec directive pour ses imports dans une bibliothèque de composants ?","options":["Les directives sont ignorées dans les paquets","Chaque fichier de bibliothèque a besoin de la directive","Les paquets doivent plutôt être marqués server-only","Les composants de bibliothèque avec la directive sont traités comme points d’entrée clients"],"correctIndex":3,"explanation":"Les composants clients publiés portent la directive pour que les consommateurs puissent les importer en sécurité depuis des arbres serveur.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components"]},
  {"id":700,"type":"theoretical","question":"Pourquoi les composants du Pages Router n’ont-ils pas besoin de la directive ?","options":["Le modèle du Pages Router est des pages rendues côté client par défaut, sans frontière serveur à déclarer","Ils ne peuvent pas utiliser de hooks","Les directives y sont des erreurs de build","Les pages sont toujours des fichiers statiques"],"correctIndex":0,"explanation":"La directive existe pour choisir le rendu client dans un arbre serveur par défaut, distinction que l’ancien routeur n’a pas.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","pages-router"]},
  {"id":701,"type":"theoretical","question":"En quoi la mémoïsation automatique des fetch diffère-t-elle du Data Cache ?","options":["La mémoïsation déduplique les GET identiques dans un rendu serveur ; le Data Cache persiste entre requêtes","Ce sont le même cache","La mémoïsation dure un jour","Le Data Cache ne s’applique qu’aux mutations"],"correctIndex":0,"explanation":"La déduplication par requête évite un travail double dans un arbre, tandis que le cache persistant sert entièrement des rendus ultérieurs.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","caching"]},
  {"id":702,"type":"theoretical","question":"Que permet le motif preload avec une fonction fetch mise en cache ?","options":["Il désactive le cache pour cette ressource","Il démarre un fetch tôt sans l’attendre, pour qu’un enfant attende plus tard la même promesse en cours","Il déplace la récupération vers le navigateur","Il force le rendu dynamique"],"correctIndex":1,"explanation":"L’invocation précoce et l’attente ultérieure chevauchent le temps réseau avec d’autres travaux de rendu, supprimant les cascades artificielles.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching"]},
  {"id":703,"type":"theoretical","question":"Pourquoi récupérer les données dans le composant qui les rend dans l’App Router ?","options":["Pour centraliser toute la récupération dans le layout racine","Parce que les pages ne peuvent pas recevoir de props","Pour que les frontières de chargement se limitent à la section exacte qui a besoin des données","Pour éviter entièrement les Server Components"],"correctIndex":2,"explanation":"La récupération co-localisée s’associe naturellement à Suspense par section, laissant les sections rapides se diffuser avant les lentes.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","streaming"]},
  {"id":704,"type":"theoretical","question":"Quand la récupération côté client avec une bibliothèque telle que SWR est-elle appropriée malgré la récupération serveur ?","options":["Pour les pages produit publiques toujours","Jamais dans les applications Next.js","Uniquement dans les routes d’API du Pages Router","Pour des vues très interactives par utilisateur qui scrutent ou dépendent de l’état navigateur"],"correctIndex":3,"explanation":"Les exigences de fraîcheur et d’interactivité décident du côté ; aucune approche n’est universellement correcte.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","client-components"]},
  {"id":705,"type":"theoretical","question":"Que doit faire le code après un fetch dans un Server Component avant de faire confiance au corps ?","options":["Vérifier res.ok et gérer ou lever des erreurs pour les frontières","Présumer le succès car fetch ne rejette jamais","Analyser le JSON d’abord et vérifier après","Ne réessayer que dans le navigateur"],"correctIndex":0,"explanation":"Les erreurs HTTP se résolvent comme des fetchs remplis, donc une gestion explicite du statut empêche de rendre des charges d’erreur comme des données.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","error-handling"]},
  {"id":706,"type":"theoretical","question":"Comment un Server Component peut-il passer une promesse fetch à un Client Component ?","options":["En fermant sur la fonction fetch serveur","En démarrant la requête sur le serveur et en remettant la promesse à un appel use() client","En sérialisant l’objet Response","En chargeant le module serveur dans le navigateur"],"correctIndex":1,"explanation":"Diffuser la promesse chevauche le temps de requête avec le rendu de la coquille pendant que le client suspend sur le même résultat.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","client-components","streaming"]},
  {"id":707,"type":"theoretical","question":"Quand une chaîne de fetch séquentielle est-elle inévitable plutôt qu’un bug de cascade ?","options":["Lorsque des appels indépendants sont écrits avec des awaits en ligne","Jamais ; tout peut toujours être parallèle","Lorsque la deuxième requête a vraiment besoin du premier résultat comme entrée","Lorsque les composants sont frères"],"correctIndex":2,"explanation":"La dépendance dicte l’ordre ; des frères indépendants attendus séquentiellement sont les cascades accidentelles à corriger.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching"]},
  {"id":708,"type":"theoretical","question":"De quoi cache: \"no-store\" exclut-il un fetch ?","options":["De la seule mémoïsation par requête","Entièrement du rendu serveur","De l’analyse JSON","À la fois du Data Cache et de la réutilisation longue durée, marquant les données par requête"],"correctIndex":3,"explanation":"No-store est l’exclusion explicite de fraîcheur pour des données qui doivent être lues au moment de la requête.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","caching"]},
  {"id":709,"type":"theoretical","question":"Où les mutations appartiennent-elles par rapport aux lectures dans les motifs de données de l’App Router ?","options":["Lectures dans les Server Components ; mutations dans les Server Actions ou Route Handlers","Lectures dans les route handlers uniquement ; mutations dans les effets","Les deux exclusivement dans les Client Components","Lectures dans le middleware uniquement"],"correctIndex":0,"explanation":"Séparer lectures et écritures garde le rendu pur tandis que les mutations obtiennent des endpoints serveur explicites.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","server-actions"]},
  {"id":710,"type":"theoretical","question":"Pourquoi partager une fonction getUser mise en cache entre layout et page plutôt que récupérer deux fois ?","options":["Deux fetchs sont exigés par React","React cache() fait partager une seule requête sous-jacente aux appels répétés dans un rendu","Les données de layout ne peuvent pas atteindre les pages","Récupérer deux fois améliore la cohérence"],"correctIndex":1,"explanation":"Mémoïser la fonction de données aligne chaque consommateur sur le même résultat sans requêtes doublées.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","caching"]},
  {"id":711,"type":"theoretical","question":"Quelles couches de cache un résultat de fetch traverse-t-il conceptuellement dans l’App Router ?","options":["Uniquement le cache HTTP du navigateur","Mémoïsation par requête, Data Cache, Full Route Cache et le Router Cache client","Uniquement un cache edge CDN","Uniquement l’état React"],"correctIndex":1,"explanation":"Chaque couche optimise une portée de réutilisation différente, d’un passage de rendu à la navigation cliente.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching"]},
  {"id":712,"type":"theoretical","question":"Que stocke le Router Cache client ?","options":["Les fichiers source serveur","Les identifiants de base de données","Des charges de routes pour la navigation douce, permettant un retour-avance instantané","Uniquement des variantes d’images"],"correctIndex":2,"explanation":"Mettre en cache les routes naviguées côté client rend la traversée d’historique immédiate sans refetch d’arbres inchangés.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","navigating"]},
  {"id":713,"type":"theoretical","question":"Qu’est-ce qui forme l’identité d’une entrée du Data Cache pour un fetch ?","options":["Uniquement le nom de domaine","Le premier composant qui l’a demandée","L’adresse IP utilisateur","L’URL et les options fetch pertinentes telles que les tags et les paramètres de revalidation"],"correctIndex":3,"explanation":"Les options changent la sémantique de fraîcheur d’une réponse, donc elles doivent participer à la clé et à l’invalidation des entrées.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","data-fetching"]},
  {"id":714,"type":"theoretical","question":"Que contient le Full Route Cache pour une route statique ?","options":["Le HTML rendu et la charge RSC produits au moment du build","Uniquement des bundles JavaScript","Des connexions de base de données vivantes","L’état des Client Components"],"correctIndex":0,"explanation":"Stocker la route rendue entière permet de servir les pages statiques sans re-rendre par requête.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","static-generation"]},
  {"id":715,"type":"theoretical","question":"Que fournissent des profils cacheLife tels que \"hours\" ou \"days\" ?","options":["Des index de base de données pour les lignes en cache","Des préréglages nommés regroupant une fenêtre de revalidation et un comportement d’expiration","Exclusivement des TTL du routeur client","Des choix de format d’image"],"correctIndex":1,"explanation":"Les profils remplacent des nombres ajustés à la main par des fenêtres stale et expire éprouvées, adaptées à la volatilité des données.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","revalidation"]},
  {"id":716,"type":"theoretical","question":"Où la directive \"use cache\" peut-elle être placée ?","options":["Dans toute fonction cliente synchrone","Uniquement dans les handlers GET route.ts","Au début d’une fonction async ou du corps d’un composant sur le serveur","Dans les fichiers CSS"],"correctIndex":2,"explanation":"La mise en cache est une fonctionnalité de rendu serveur appliquée là où un travail async produit des résultats réutilisables.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching"]},
  {"id":717,"type":"theoretical","question":"Qu’est-ce qui détermine les différences de clé de cache pour une fonction \"use cache\" appelée avec des arguments différents ?","options":["Les arguments sont ignorés, le premier résultat l’emporte toujours","Seul le nom de la fonction compte","Les entrées expirent à chaque appel","Les arguments sérialisés forment des entrées distinctes par appel distinct"],"correctIndex":3,"explanation":"Des clés conscientes des arguments permettent à un helper mis en cache de servir de nombreuses valeurs de paramètres en sûreté.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching"]},
  {"id":718,"type":"theoretical","question":"Pourquoi des API dynamiques telles que headers() excluent-elles une route du cache statique Full Route ?","options":["Leurs valeurs diffèrent par requête, donc un rendu au build ne peut pas représenter chaque visiteur","Elles n’existent qu’en développement","Elles désactivent globalement le Data Cache","Elles sont interdites en production"],"correctIndex":0,"explanation":"Les entrées par requête entrent en conflit avec une seule charge pré-rendue partagée, forçant le rendu dynamique à la place.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","headers"]},
  {"id":719,"type":"theoretical","question":"Comment les tags sur des données mises en cache se relient-ils à la revalidation ?","options":["Les tags sont des étiquettes décoratives","revalidateTag peut invalider chaque entrée partageant ce tag en une opération","Les tags ne fonctionnent que sur les images","Les noms de tags doivent correspondre aux noms de routes"],"correctIndex":1,"explanation":"L’invalidation par tag groupe des données liées entre pages, évitant une comptabilité chemin par chemin.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","revalidation"]},
  {"id":720,"type":"theoretical","question":"Quel risque suit la mise en cache d’un résultat \"use cache\" dépendant de l’utilisateur courant ?","options":["Aucun, les utilisateurs partagent les résultats en sûreté","Le cache se désactive automatiquement","Les données d’un utilisateur pourraient être servies à un autre si la clé ignore l’identité","Les utilisateurs doivent choisir à chaque requête"],"correctIndex":2,"explanation":"Les caches partagés exigent des clés et des portées respectant la variation par utilisateur, sinon des données privées fuient entre visiteurs.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","cookies"]},
  {"id":721,"type":"theoretical","question":"Que fait réellement l’appel à revalidatePath sur un contenu mis en cache ?","options":["Il reconstruit immédiatement chaque page dans le navigateur","Il supprime les fichiers de routes","Il marque les entrées de cache cibles comme périmées pour que la prochaine requête les régénère","Il force tous les utilisateurs à un rechargement dur"],"correctIndex":2,"explanation":"L’invalidation est paresseuse : la régénération coûteuse a lieu à la prochaine visite, pas dans la requête mutante.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","caching"]},
  {"id":722,"type":"theoretical","question":"En quoi la revalidation au niveau fetch et au niveau segment diffèrent-elles en portée ?","options":["Ce sont des paramètres identiques","La revalidate de segment n’affecte que les images","La revalidate de fetch ne fonctionne qu’au build","Le fetch next.revalidate vieillit une réponse ; le revalidate exporté vieillit tout le segment de route"],"correctIndex":3,"explanation":"Choisir la portée la plus étroite évite de régénérer des données frères qui n’ont pas changé.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","data-fetching","caching"]},
  {"id":723,"type":"theoretical","question":"À quoi revalidatePath(path, \"page\") se limite-t-il ?","options":["À la page spécifique à ce chemin","À chaque route de l’application","Uniquement aux layouts sous ce chemin","Uniquement aux Route Handlers d’API"],"correctIndex":0,"explanation":"L’invalidation limitée à la page rafraîchit la feuille sans jeter inutilement les layouts en cache environnants.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation"]},
  {"id":724,"type":"theoretical","question":"Pourquoi vérifier un secret partagé sur un endpoint webhook de revalidation ?","options":["La validation est décorative","Quiconque peut l’appeler pourrait forcer une régénération ou sonder des endpoints internes","Les webhooks sont toujours fiables pour Next.js","Les secrets améliorent les taux de hits du cache"],"correctIndex":1,"explanation":"Une invalidation non authentifiée est un risque de déni de service et d’intégrité, donc les webhooks doivent être authentifiés comme les autres actions admin.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","route-handlers"]},
  {"id":725,"type":"theoretical","question":"Que signifie le comportement stale-while-revalidate pour les visiteurs ISR après expiration ?","options":["La première requête périmée bloque jusqu’à la fin de la régénération","Tous les visiteurs voient une page de chargement","Le contenu périmé est servi immédiatement pendant que la régénération se fait en arrière-plan","La route renvoie 404 jusqu’à reconstruction"],"correctIndex":2,"explanation":"Servir le contenu périmé protège la latence, acceptant une brève fenêtre où l’ancienne version s’affiche.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","isr"]},
  {"id":726,"type":"theoretical","question":"Comment les tags améliorent-ils l’invalidation uniquement par chemin pour des données partagées ?","options":["Les tags remplacent l’authentification","Les tags n’étiquettent que des fichiers HTML","Les tags désactivent l’expiration temporelle","Les tags regroupent des données réutilisées sur de nombreuses pages en une seule cible d’invalidation"],"correctIndex":3,"explanation":"Les widgets partagés se rendent sur de nombreuses routes, donc grouper par données plutôt que par chemin correspond à la structure de dépendance.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","caching"]},
  {"id":727,"type":"theoretical","question":"Quand une action devrait-elle appeler router.refresh en plus de la revalidation serveur pour que l’utilisateur voie les changements ?","options":["Lorsque la charge de la route cliente courante est en cache et doit être redemandée","Jamais ; l’invalidation serveur met à jour automatiquement les clients ouverts","Uniquement après modification du CSS","Uniquement pour les pages du Pages Router"],"correctIndex":0,"explanation":"La fraîcheur serveur ne réécrit pas un arbre client déjà monté, donc un rafraîchissement explicite récupère la nouvelle charge.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","navigating"]},
  {"id":728,"type":"theoretical","question":"Que fait revalidatePath avec un modèle dynamique tel que /blog/[slug] avec le type \"page\" ?","options":["Il invalide uniquement une URL littérale contenant des crochets","Il régénère toutes les pages de blog générées correspondantes","Il supprime le segment dynamique","Il n’affecte que la page d’accueil"],"correctIndex":1,"explanation":"Les modèles correspondent à la famille de pages générées, ce qui permet à un appel de rafraîchir chaque article.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","dynamic-routes"]},
  {"id":729,"type":"theoretical","question":"Quel motif garde une mutation et son résultat visible cohérents ?","options":["Muter et compter sur les navigateurs pour refetcher","Muter uniquement dans l’état client","Muter, puis revalider le chemin ou le tag affecté","Muter après le rendu"],"correctIndex":2,"explanation":"Invalider les lectures dépendant de l’écriture ferme immédiatement la fenêtre de lecture périmée après mutation.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","server-actions"]},
  {"id":730,"type":"theoretical","question":"La revalidation à la demande supprime-t-elle le besoin de la revalidation temporelle ?","options":["Oui, les tags rendent les temporisations obsolètes","Les temporisations n’existent que dans le Pages Router","Les appels à la demande ont lieu automatiquement selon un horaire","Non ; les temporisations couvrent les changements hors de vos mutations, les tags couvrent les vôtres"],"correctIndex":3,"explanation":"Les modifications externes exigent une expiration éventuelle, tandis que les écritures connues peuvent invalider instantanément ; les deux se complètent.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","isr"]},
  {"id":731,"type":"theoretical","question":"Que se passe-t-il pendant la génération statique dans Next.js ?","options":["Les pages se rendent dans le navigateur de chaque visiteur","Seuls des bundles JavaScript sont produits","Les routes sont générées par le CDN au moment de la requête","Le HTML est pré-rendu au moment du build et servi aux requêtes"],"correctIndex":3,"explanation":"Déplacer le rendu au moment du build supprime le travail par requête, ce qui explique que les pages statiques passent à l’échelle à bas coût derrière un CDN.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","caching"]},
  {"id":732,"type":"theoretical","question":"Quelle condition garde une route éligible à la génération statique ?","options":["Elle ne dépend que de données connues au build et d’aucune entrée par requête","Elle utilise des cookies pour chaque visiteur","Elle contient un Client Component","Elle est écrite en TypeScript"],"correctIndex":0,"explanation":"La sortie statique doit être identiquement potentielle pour tous les visiteurs, donc la variation par requête force le rendu dynamique.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation"]},
  {"id":733,"type":"theoretical","question":"Une page générée statiquement peut-elle toujours être interactive ?","options":["Non, statique signifie sans JavaScript","Oui, les Client Components s’hydratent sur une coquille pré-rendue","Uniquement avec une SPA séparée","Uniquement avant le déploiement"],"correctIndex":1,"explanation":"La génération décrit d’où vient le HTML ; l’hydratation câble toujours l’interactivité cliente dans le navigateur.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","client-components"]},
  {"id":734,"type":"theoretical","question":"Que retire output: \"export\" d’un déploiement ?","options":["Le besoin de fichiers HTML","Les Client Components","Les fonctionnalités serveur telles que l’ISR à la demande, les route handlers dynamiques et le comportement middleware","La génération statique elle-même"],"correctIndex":2,"explanation":"Un hôte purement statique ne peut pas exécuter de code serveur, donc les fonctionnalités exigeant un serveur Node sont indisponibles dans les exports.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","deployment"]},
  {"id":735,"type":"theoretical","question":"Pourquoi next/image doit-il utiliser le mode non optimisé par défaut dans un export statique ?","options":["Les exports interdisent le composant Image","Les CDN ne peuvent pas servir d’images","Les pages statiques ne peuvent pas référencer de fichiers distants","L’optimiseur a besoin d’un serveur au moment de la requête"],"correctIndex":3,"explanation":"Le redimensionnement à la demande est un travail serveur, donc les sites exportés le désactivent ou gèrent les images eux-mêmes.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","images"]},
  {"id":736,"type":"theoretical","question":"Comment la génération statique interagit-elle avec la personnalisation ?","options":["Les bits personnels doivent être récupérés ou rendus côté client après l’arrivée de la coquille statique","Le HTML personnalisé est cuit pour tout le monde","Les pages statiques lisent les cookies au build","Chaque utilisateur obtient un build séparé"],"correctIndex":0,"explanation":"Une coquille partagée plus des deltas clients est l’hybride standard pour des pages majoritairement statiques.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","client-components"]},
  {"id":737,"type":"theoretical","question":"Que fait la lecture de searchParams dans une page à son mode de rendu ?","options":["Rien ; les chaînes de requête sont connues au build","Elle fait passer la route en rendu dynamique car les valeurs arrivent par requête","Elle fait de la route un Client Component automatiquement","Elle exige un export de sortie"],"correctIndex":1,"explanation":"Une sortie dépendante de la requête ne peut pas être entièrement connue au build, donc chaque requête fournit ses propres valeurs.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","navigating"]},
  {"id":738,"type":"theoretical","question":"Pourquoi force-static existe-t-il à côté de la détection automatique ?","options":["Pour désactiver tout le cache","Pour convertir les pages en Client Components","Pour affirmer l’intention statique, mettre les fetchs en cache et traiter les API dynamiques en conséquence","Pour sauter les vérifications TypeScript"],"correctIndex":2,"explanation":"L’intention statique explicite stabilise des routes dont les données doivent être figées au build même si des API sont touchées.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","caching"]},
  {"id":739,"type":"theoretical","question":"Où la sortie de output: \"export\" est-elle écrite ?","options":["Dans .next pour un serveur","Dans public/ à côté des ressources source","Dans node_modules","Dans out/ comme fichiers statiques déployables"],"correctIndex":3,"explanation":"Le dossier out est l’artefact de remise qu’un hôte statique sert directement.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","deployment"]},
  {"id":740,"type":"theoretical","question":"Que devient le nombre de build pour generateStaticParams renvoyant 1 000 slugs ?","options":["1 000 pages pré-rendues produites au build","Une page partagée pour tous les slugs","Les pages ne se génèrent que dans le navigateur","Le build échoue jusqu’à pagination des slugs"],"correctIndex":0,"explanation":"L’énumération est littérale : chaque combinaison devient une route générée, donc la taille du catalogue pilote le temps de build.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","dynamic-routes"]},
  {"id":741,"type":"theoretical","question":"Qu’est-ce qui définit la Régénération Statique Incrémentale ?","options":["Des pages statiques qui se régénèrent en arrière-plan après expiration ou à la demande, sans reconstruction complète","Reconstruire tout le site à chaque requête","Le rendu côté client de JSON préconstruit","Déployer un nouveau build par modification de contenu"],"correctIndex":0,"explanation":"La régénération incrémentale met à jour les routes périmées individuelles au besoin, évitant à la fois les reconstructions constantes et une sortie éternellement périmée.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","static-generation"]},
  {"id":742,"type":"theoretical","question":"Que signifie exporter revalidate = false pour une route ?","options":["Elle se régénère chaque seconde","Elle n’expire jamais par le temps ; le contenu ne change que par reconstruction ou invalidation à la demande","Elle désactive la route","Elle force le rendu client"],"correctIndex":1,"explanation":"False exclut l’expiration temporisée tout en laissant disponible l’invalidation délibérée.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","revalidation"]},
  {"id":743,"type":"theoretical","question":"Que signale revalidate = 0 pour un segment ?","options":["Le figer au build pour toujours","Ne le régénérer que les mardis","Exclure le cache statique pour que le rendu soit dynamique","N’utiliser que le Router Cache"],"correctIndex":2,"explanation":"Zéro désactive la fenêtre périmée, rendant chaque requête fraîchement rendue côté serveur.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr"]},
  {"id":744,"type":"theoretical","question":"Quels types de déploiement prennent en charge l’ISR ?","options":["Des exports purement statiques sur des hôtes uniquement fichiers","Des déploiements uniquement navigateur","Tout hôte sans aucun runtime","Des déploiements capables de serveur pouvant régénérer et mettre en cache des routes"],"correctIndex":3,"explanation":"La régénération est un travail serveur déclenché après déploiement, donc un runtime doit exister au-delà des fichiers statiques.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","deployment"]},
  {"id":745,"type":"theoretical","question":"Comment les déclencheurs ISR à la demande et temporels se relient-ils ?","options":["Les temporisations interceptent la dérive externe ; les tags et chemins invalident instantanément les changements connus","L’à-la-demande remplace le besoin de jamais définir une temporisation","L’à-la-demande ne fonctionne qu’en reconstruisant","Les temporisations envoient des webhooks au CMS"],"correctIndex":0,"explanation":"Cumuler les deux couvre les changements que vous connaissez et ceux que vous n’apprenez qu’en sondant l’expiration.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","revalidation"]},
  {"id":746,"type":"theoretical","question":"Une valeur dynamique d’abord vue après déploiement peut-elle devenir mise en cache ISR ?","options":["Non, les valeurs inédites renvoient 404 jusqu’au redéploiement","Oui, la génération à la demande la crée puis l’expire comme les autres pages ISR","Uniquement avec un export de sortie","Uniquement si elle correspond à un frère statique"],"correctIndex":1,"explanation":"La génération paresseuse plus l’expiration applique le même cycle de vie aux routes arrivant tardivement.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","dynamic-routes"]},
  {"id":747,"type":"theoretical","question":"Le visiteur qui déclenche une régénération en arrière-plan est-il garanti de recevoir un contenu frais ?","options":["Oui, la régénération bloque la réponse","Il reçoit toujours une coquille de chargement","Non, ce visiteur reçoit typiquement la copie périmée pendant la régénération","Il reçoit une page de réessai 503"],"correctIndex":2,"explanation":"La protection de latence est le but du service périmé ; la fraîcheur s’applique aux requêtes suivantes.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","revalidation"]},
  {"id":748,"type":"theoretical","question":"Pourquoi préférer un long intervalle de revalidate pour un catalogue qui change lentement ?","options":["Des intervalles plus longs signifient toujours des données plus fraîches","Il désactive le cache de fetch","Il force des reconstructions complètes horaires","Il équilibre le coût de service quasi statique contre une péremption acceptable"],"correctIndex":3,"explanation":"Le choix d’intervalle est un budget de fraîcheur : des changements rares n’exigent que de rares régénérations.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr"]},
  {"id":749,"type":"theoretical","question":"Que se passe-t-il à la seconde exacte d’expiration pour des visiteurs concurrents ?","options":["La plupart continuent de servir le périmé pendant qu’une régénération procède en arrière-plan","Tous bloquent visiblement sur un seul verrou de reconstruction","La route renvoie brièvement 404","Les visiteurs sont redirigés vers la sortie de build"],"correctIndex":0,"explanation":"La régénération en arrière-plan découple le rafraîchissement des réponses visibles par l’utilisateur.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","caching"]},
  {"id":750,"type":"theoretical","question":"En quoi l’ISR diffère-t-elle du SSR ?","options":["L’ISR rend par requête toujours","L’ISR sert des pages pré-générées et les rafraîchit périodiquement ou à la demande","Le SSR ne peut pas utiliser de cache","L’ISR ne s’exécute que dans le navigateur"],"correctIndex":1,"explanation":"Les deux sont des modèles serveur, mais l’ISR amortit les rendus sur de nombreuses requêtes dans sa fenêtre de fraîcheur.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","static-generation"]},
  {"id":751,"type":"theoretical","question":"Qu’envoie le streaming au navigateur pour une page de l’App Router ?","options":["Rien jusqu’à ce que chaque composant termine","Une coquille initiale suivie de morceaux lorsque les parties suspendues se résolvent","Uniquement des bundles JavaScript","Toujours un document complet en un seul paquet"],"correctIndex":1,"explanation":"La livraison progressive peint tôt la coquille connue et corrige plus tard les régions lentes, améliorant la vitesse perçue.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","server-components"]},
  {"id":752,"type":"theoretical","question":"Comment loading.tsx se relie-t-il à Suspense ?","options":["Il remplace entièrement React","Il ne fonctionne que dans le Pages Router","Il enveloppe automatiquement la page du segment dans une frontière Suspense avec cette interface comme secours","Il désactive le streaming"],"correctIndex":2,"explanation":"La convention de fichier est un câblage déclaratif de Suspense limité au contenu de page du segment.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","loading-ui"]},
  {"id":753,"type":"theoretical","question":"Pourquoi placer des frontières Suspense près des composants lents ?","options":["Pour faire démarrer les fetchs plus tard","Pour mettre le secours en cache","Parce que les layouts interdisent les frontières","Pour que seule la région lente bascule en secours pendant que les frères rapides se rendent immédiatement"],"correctIndex":3,"explanation":"La granularité des frontières contrôle quelle part de la page attend les données les plus lentes.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming"]},
  {"id":754,"type":"theoretical","question":"Qu’améliore le streaming si la latence totale des données est inchangée ?","options":["Le temps jusqu’au premier octet et le progrès perçu, pas le temps total d’achèvement","Rien de mesurable pour les utilisateurs","La vitesse des requêtes de base de données","La taille du bundle"],"correctIndex":0,"explanation":"Le premier affichage précoce change l’expérience et des métriques comme le FCP même lorsque le dernier octet arrive au même moment.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","performance"]},
  {"id":755,"type":"theoretical","question":"Qu’est-ce que le rendu partiel préliminaire en termes de streaming ?","options":["Rendre chaque route côté client","Pré-rendre la coquille statique et diffuser les trous dynamiques autour","Désactiver le cache serveur","Exporter vers des fichiers statiques"],"correctIndex":1,"explanation":"La coquille est servie instantanément depuis le cache pendant que les trous personnalisés ou lents se remplissent par requête.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","caching","static-generation"]},
  {"id":756,"type":"theoretical","question":"Que se passe-t-il lorsqu’un composant diffusé lève une erreur après l’envoi de la coquille ?","options":["Tout le document avorte sans récupération","Le navigateur se recharge automatiquement","Le remplacement diffusé de la frontière d’erreur la plus proche gère cette région","Les en-têtes déjà envoyés rendent les erreurs impossibles"],"correctIndex":2,"explanation":"Les frontières se diffusent aussi, donc les échecs se localisent au lieu d’invalider un contenu déjà envoyé.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","error-handling"]},
  {"id":757,"type":"theoretical","question":"Pourquoi un layout racine lent bloque-t-il le streaming de la page en dessous ?","options":["Les layouts se diffusent toujours en premier","Suspense ne peut pas envelopper les layouts","Les pages contournent les layouts","Le contenu imbriqué dans un layout attendu ne peut pas se rendre avant la résolution du layout"],"correctIndex":3,"explanation":"Les ancêtres se rendent avant les descendants, donc une coquille partagée lente retarde tout sauf si la partie lente obtient sa propre frontière à l’intérieur.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","layouts"]},
  {"id":758,"type":"theoretical","question":"Un secours Suspense peut-il lui-même être un sous-arbre de Server Component ?","options":["Oui, l’interface de secours se rend comme les autres contenus serveur","Non, les secours doivent être des chaînes","Uniquement dans le Pages Router","Uniquement après l’hydratation"],"correctIndex":0,"explanation":"Les secours sont des éléments React ordinaires produits pendant le même rendu serveur que la coquille.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","server-components"]},
  {"id":759,"type":"theoretical","question":"Qu’exige le streaming du transport et du calendrier serveur ?","options":["Des WebSockets pour chaque page","Des réponses découpées envoyées pendant que le rendu continue","Uniquement HTTP/1","Une interrogation cliente de l’achèvement"],"correctIndex":1,"explanation":"La livraison découpée flushable est ce qui transforme un rendu concurrent en affichage progressif.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming"]},
  {"id":760,"type":"theoretical","question":"Quand un secours loading.tsx est-il affiché pendant une navigation douce ?","options":["Uniquement après le chargement complet de la nouvelle page","Jamais en navigation douce","Immédiatement pour le segment cible pendant la diffusion de sa page","Uniquement au retour du navigateur"],"correctIndex":2,"explanation":"Les états de chargement instantanés sont l’objet de la convention pour les transitions clientes.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","loading-ui","navigating"]},
  {"id":761,"type":"theoretical","question":"Quel environnement fournit l’Edge Runtime ?","options":["Un processus Node.js complet par route","Un onglet navigateur sur le serveur","Des API standard du Web dans des isolates légers proches des utilisateurs","Uniquement le service de fichiers statiques"],"correctIndex":2,"explanation":"Les isolates démarrent vite et s’exécutent près des visiteurs, échangeant la largeur des API Node contre la latence.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","performance"]},
  {"id":762,"type":"theoretical","question":"Quelle limitation est caractéristique du code Edge Runtime ?","options":["Aucun accès à fetch ou aux objets Request","Les fonctions async sont interdites","Les réponses diffusées sont impossibles","Les built-ins Node.js tels que fs sont indisponibles ou restreints"],"correctIndex":3,"explanation":"La surface standard du Web exclut délibérément la plupart des API Node, façonnant quel travail appartient à l’edge.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime"]},
  {"id":763,"type":"theoretical","question":"Comment une route choisit-elle l’Edge Runtime ?","options":["En exportant runtime = \"edge\" depuis le segment de route","En nommant le fichier edge.ts","En ajoutant un paramètre de requête","En la déplaçant dans public"],"correctIndex":0,"explanation":"La configuration de segment sélectionne le runtime pour les handlers et le rendu de cette route.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","route-handlers"]},
  {"id":764,"type":"theoretical","question":"Pourquoi exécuter redirections et réécritures d’en-têtes à l’edge ?","options":["Elles exigent une connexion à une base de données","Elles bénéficient de la proximité des utilisateurs avec un coût de démarrage à froid minimal","Elles doivent rendre React côté client","Elles exigent des processus longue durée"],"correctIndex":1,"explanation":"Le façonnage léger de requête est le point idéal de l’edge, évitant des allers-retours à l’origine.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","middleware","redirects-rewrites"]},
  {"id":765,"type":"theoretical","question":"Quelle propriété d’isolation affecte les variables globales à l’edge ?","options":["Les globaux persistent fiablement entre tous les utilisateurs","Les globaux sont stockés dans des cookies","Les isolates sont éphémères et l’état partagé ne peut pas être fiable entre requêtes","L’état est répliqué instantanément dans chaque région"],"correctIndex":2,"explanation":"Les isolates éphémères rendent les caches au niveau module peu fiables pour la correction entre requêtes.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime"]},
  {"id":766,"type":"theoretical","question":"Quel travail appartient généralement au runtime Node.js plutôt qu’à l’edge ?","options":["Définir un en-tête de redirection","Vérifier une signature JWT avec Web Crypto","Renvoyer du JSON depuis des params de requête","Lire des fichiers ou utiliser un pilote de base TCP"],"correctIndex":3,"explanation":"Le système de fichiers et les bibliothèques basées sur sockets exigent des API Node que l’edge omet délibérément.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime"]},
  {"id":767,"type":"theoretical","question":"Quelle contrainte de ressource surprend les équipes déplaçant du code lourd à l’edge ?","options":["Un CPU et une mémoire limités adaptés à un travail court et léger","Un temps CPU illimité par requête","Aucune sortie réseau autorisée","Les bundles ne peuvent pas importer React"],"correctIndex":0,"explanation":"Les isolates edge optimisent le démarrage et la proximité, pas un calcul longue durée.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","performance"]},
  {"id":768,"type":"theoretical","question":"Quelles API sont natives au modèle Edge Runtime ?","options":["node:fs et child_process","fetch, URL, Headers et Web Crypto","Le middleware Express","Uniquement les portails React DOM serveur"],"correctIndex":1,"explanation":"Les API Web standard sont la surface prise en charge partagée avec les navigateurs et les workers.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime"]},
  {"id":769,"type":"theoretical","question":"Pourquoi les démarrages à froid edge peuvent-ils battre un conteneur Node pour un trafic en pics ?","options":["Les conteneurs sont interdits à l’edge","Les requêtes edge sautent TLS","Les isolates démarrent en millisecondes sans amorcer un processus complet","Node ne peut pas passer à l’échelle automatiquement"],"correctIndex":2,"explanation":"L’isolation légère est conçue pour des points d’entrée en rafale et sensibles à la latence.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","deployment"]},
  {"id":770,"type":"theoretical","question":"Que faut-il vérifier avant de déplacer un Route Handler Node vers l’edge ?","options":["Uniquement son nom d’export","Ses imports CSS","La profondeur de son dossier de route","Ses dépendances aux API uniquement Node et aux modules natifs"],"correctIndex":3,"explanation":"La compatibilité des dépendances, et non la forme du handler, bloque habituellement la migration edge.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","route-handlers"]},
  {"id":771,"type":"theoretical","question":"Qu’est-ce qui crée un endpoint de Route Handler dans l’App Router ?","options":["Un composant nommé api.tsx","Un page.tsx renvoyant des chaînes JSON","Un layout avec export const GET","Un fichier route.ts exportant des fonctions de méthodes HTTP"],"correctIndex":3,"explanation":"Les exports de méthodes sur route.ts sont le contrat d’endpoint, distinct du rendu de page dans le même arbre.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","routing"]},
  {"id":772,"type":"theoretical","question":"Quelles méthodes HTTP un Route Handler peut-il exporter ?","options":["GET, POST, PUT, PATCH et DELETE entre autres","Uniquement GET et POST pour toujours","Uniquement les verbes commençant par P","Les verbes personnalisés exigent un middleware"],"correctIndex":0,"explanation":"Chaque export de méthode en majuscules correspond à ce verbe, donnant une surface REST complète par segment.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers"]},
  {"id":773,"type":"theoretical","question":"Comment un Route Handler dynamique reçoit-il les valeurs des segments ?","options":["Depuis un singleton global du routeur","Via les params attendus du deuxième argument context","Uniquement depuis les chaînes de requête","Automatiquement depuis les cookies"],"correctIndex":1,"explanation":"Les handlers partagent le modèle de params de segment avec les pages, livré via leur paramètre context.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","dynamic-routes","typescript"]},
  {"id":774,"type":"theoretical","question":"Qu’ajoutent NextRequest et NextResponse aux primitives web ?","options":["L’accès au DOM du navigateur","Des clients de base de données automatiques","Des aides nextUrl analysées et des commodités de cookies sur les types web","Le rendu côté client"],"correctIndex":2,"explanation":"Les extensions facilitent la manipulation d’URL et de cookies tandis que les handlers restent du code serveur standard.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","headers","cookies"]},
  {"id":775,"type":"theoretical","question":"Quand un Route Handler GET peut-il être mis en cache statiquement ?","options":["Jamais ; les handlers sont toujours dynamiques","Uniquement dans le Pages Router","Uniquement avec la configuration de segment force-static","Lorsqu’il n’utilise aucune API dynamique telle que headers ou cookies"],"correctIndex":3,"explanation":"L’éligibilité au cache suit les mêmes règles d’API dynamique que les pages, évaluées par handler.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","caching"]},
  {"id":776,"type":"theoretical","question":"Pourquoi les handlers sont-ils des foyers naturels pour les secrets et les écritures en base ?","options":["Ils s’exécutent sur le serveur avec un accès complet à l’environnement","Ils s’exécutent dans le navigateur de chaque visiteur","Ils sont servis depuis public","Ils sautent l’authentification"],"correctIndex":0,"explanation":"L’exécution serveur est ce qui garde les identifiants et les opérations privilégiées hors du client.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","environment-variables"]},
  {"id":777,"type":"theoretical","question":"En quoi un Route Handler diffère-t-il du middleware proxy dans le contrôle de flux ?","options":["Les handlers continuent automatiquement vers la route suivante","Les handlers renvoient la réponse finale pour leur segment","Le middleware rend les pages","Les handlers ne s’exécutent qu’avant le routage"],"correctIndex":1,"explanation":"Terminaison contre interception est la distinction : les handlers répondent, les proxys décident s’il faut continuer.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","middleware"]},
  {"id":778,"type":"theoretical","question":"Quels types de réponses un Route Handler peut-il renvoyer ?","options":["Uniquement des éléments React","Uniquement des redirections","Des objets Response web incluant JSON, texte et flux","Uniquement des fichiers depuis public"],"correctIndex":2,"explanation":"Les handlers sont d’abord des endpoints HTTP, donc la construction standard de Response couvre leurs sorties.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers"]},
  {"id":779,"type":"theoretical","question":"Pourquoi route.ts ne peut-il pas coexister avec page.tsx dans le même segment ?","options":["Des limites de taille de fichier","TypeScript interdit les pages JSON","Les layouts rejettent les handlers","Un segment ne peut pas être à la fois un endpoint et une page rendue"],"correctIndex":3,"explanation":"Le conflit de contrat terminal force un choix entre interface et réponses brutes par segment.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","routing"]},
  {"id":780,"type":"theoretical","question":"Que devient une requête dont la méthode n’a aucun handler exporté ?","options":["Next.js répond 405 Method Not Allowed pour cette route","Elle passe à page.tsx","Elle est réécrite vers GET","Le layout le plus proche se rend"],"correctIndex":0,"explanation":"Les exports de méthodes manquants sont explicites, donc les verbes non pris en charge sont rejetés plutôt que devinés.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers"]},
  {"id":781,"type":"theoretical","question":"Quelle est la signature d’un handler pour une route d’API du Pages Router ?","options":["Une fonction exportée par défaut recevant req et res","Des exports nommés GET et POST","Un composant React recevant des props","Une Server Action avec formData"],"correctIndex":0,"explanation":"Une fonction gère chaque méthode pour ce fichier, donc le branchement par méthode a lieu dans le handler.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","pages-router"]},
  {"id":782,"type":"theoretical","question":"Que contient req.query dans une route d’API Pages ?","options":["Uniquement les valeurs des segments dynamiques","Les valeurs des segments dynamiques fusionnées avec la chaîne de requête d’URL","Des en-têtes analysés comme objets","Uniquement le corps de la requête"],"correctIndex":1,"explanation":"Fusionner les deux sources est pratique mais signifie que les collisions entre clés de segment et de requête exigent de l’attention.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","dynamic-routes"]},
  {"id":783,"type":"theoretical","question":"Comment un handler d’API Pages envoie-t-il une réponse JSON avec un statut personnalisé ?","options":["return Response.json(data, { status })","En rendant un composant de page","res.status(code).json(data)","En levant un objet"],"correctIndex":2,"explanation":"La chaîne d’aide res est l’idiome du Pages Router, contrairement au retour de Responses web dans les handlers.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes"]},
  {"id":784,"type":"theoretical","question":"De quoi dépend l’analyse du corps d’une API Pages ?","options":["Uniquement d’un en-tête fetch côté client","De l’extension du fichier du handler","De rien ; les corps arrivent toujours pré-analysés","Du type de contenu de la requête, sauf si bodyParser est configuré désactivé"],"correctIndex":3,"explanation":"Désactiver l’analyseur expose le flux brut pour des cas comme la vérification de signature de webhook.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes"]},
  {"id":785,"type":"theoretical","question":"Une route d’API Pages peut-elle rendre des composants React comme réponse ?","options":["Non, elle renvoie des données HTTP via les aides res","Oui, le JSX est la sortie normale","Uniquement les pages d’erreur","Uniquement avec des enveloppes _app"],"correctIndex":0,"explanation":"Les fichiers d’API sont des endpoints, pas des pages, donc la sortie est des réponses orientées données.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","pages-router"]},
  {"id":786,"type":"theoretical","question":"Comment un fichier d’API Pages catch-all expose-t-il les segments finaux ?","options":["Comme tableau req.params","Comme tableau dans req.query sous le nom du catch-all","Uniquement le premier segment","Pas du tout ; la requête les exclut"],"correctIndex":1,"explanation":"pages/api/docs/[...slug].ts publie le reste via le même objet de requête fusionné.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","catch-all-routes"]},
  {"id":787,"type":"theoretical","question":"Comment les cookies sont-ils couramment définis depuis un handler d’API Pages ?","options":["Via un hook cookie React","Dans localStorage depuis le serveur","En définissant un en-tête Set-Cookie sur res","Comme exports route.ts requis"],"correctIndex":2,"explanation":"Le contrôle manuel des en-têtes est l’idiome Pages d’avant les aides NextResponse.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","cookies","headers"]},
  {"id":788,"type":"theoretical","question":"Quel export de configuration personnalise le comportement de l’analyseur d’une route d’API Pages ?","options":["export const metadata","Uniquement export const runtime = \"edge\"","export const dynamicParams","export const config = { api: { bodyParser: false } }"],"correctIndex":3,"explanation":"La configuration de route est l’échappatoire documentée pour les endpoints à corps brut ou sensibles à la taille.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","configuration"]},
  {"id":789,"type":"theoretical","question":"Pourquoi la gestion des méthodes est-elle explicite dans les routes d’API Pages ?","options":["Un seul handler reçoit tous les verbes, donc le branchement et les 405 incombent au développeur","Le framework rejette automatiquement les méthodes inconnues","Les méthodes correspondent à des fichiers séparés","Les handlers GET répondent aussi à PUT"],"correctIndex":0,"explanation":"Contrairement aux exports de méthodes nommés, la forme de fonction par défaut place la répartition des verbes dans le code utilisateur.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","route-handlers"]},
  {"id":790,"type":"theoretical","question":"Comment la migration d’un fichier d’API Pages vers un Route Handler change-t-elle sa forme ?","options":["Le handler devient un Client Component","Les fichiers passent de pages/api aux segments app exportant des fonctions de méthodes","Les aides req et res sont conservées à l’identique","Les segments dynamiques cessent de fonctionner"],"correctIndex":1,"explanation":"La migration est une traduction de contrat d’une fonction plus aides vers des exports nommés renvoyant des Responses.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","route-handlers"]},
  {"id":791,"type":"theoretical","question":"Que se passe-t-il lorsque du code client importe une Server Action ?","options":["La fonction serveur est copiée dans le bundle navigateur","L’import devient une référence distante invoquée sur le réseau","Le fichier client devient un fichier serveur","La fonction est intégrée comme callback simple"],"correctIndex":1,"explanation":"Les actions traversent comme références invocables, ce qui explique que leurs implémentations restent secrètes sur le serveur.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","client-components"]},
  {"id":792,"type":"theoretical","question":"Qu’une fonction inline \"use server\" dans un Server Component peut-elle capturer ?","options":["Des nœuds DOM du navigateur","Des hooks d’état de Client Component","Des variables de portée serveur telles que les props et l’id utilisateur courant","Des valeurs localStorage"],"correctIndex":2,"explanation":"Les fermetures se forment sur le serveur, donc un contexte lié comme un id d’entité est disponible sans aller-retour client.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","server-components"]},
  {"id":793,"type":"theoretical","question":"Comment des arguments supplémentaires sont-ils fournis à une action de formulaire pour une ligne spécifique ?","options":["Via un registre global","En lisant les données de ligne depuis l’URL uniquement","En exportant une action par ligne","En liant des arguments avec action.bind(null, id) avant de la transmettre"],"correctIndex":3,"explanation":"La liaison pré-définit les arguments de tête pour que le formulaire de chaque ligne envoie sa propre identité.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","forms"]},
  {"id":794,"type":"theoretical","question":"Que permet useOptimistic associé aux Server Actions d’atteindre ?","options":["Des mises à jour d’interface immédiates qui reviennent en arrière si l’action échoue ou se réconcilie","Des transactions de base de données automatiques","La mise en cache côté serveur","La validation de formulaire uniquement sur le serveur"],"correctIndex":0,"explanation":"L’optimisme est une couche d’UX cliente au-dessus du résultat autoritatif éventuel de l’action.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","client-components"]},
  {"id":795,"type":"theoretical","question":"Comment redirect et notFound se comportent-ils dans une Server Action ?","options":["Ils sont ignorés silencieusement","Ils lèvent des signaux de contrôle de flux gérés par le framework comme navigation","Ils renvoient des éléments JSX","Ils définissent l’état client"],"correctIndex":1,"explanation":"Les actions partagent les primitives de navigation serveur, avortant l’exécution avec la réponse prévue.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","redirects-rewrites"]},
  {"id":796,"type":"theoretical","question":"Quelles valeurs une Server Action peut-elle renvoyer à son appelant client ?","options":["Des connexions de base de données","Des éléments DOM","Des données sérialisables ou un état de validation","Des descripteurs de fichiers ouverts"],"correctIndex":2,"explanation":"Les valeurs de retour traversent le réseau comme les props, limitant les actions à des résultats en données simples.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","server-components"]},
  {"id":797,"type":"theoretical","question":"Qu’offre l’amélioration progressive à un formulaire d’action serveur avec JavaScript désactivé ?","options":["Rien ; les formulaires ne peuvent pas soumettre","Une boucle de rechargement côté client","Une conversion automatique en GET","Un POST natif vers l’endpoint de l’action qui mute et répond toujours"],"correctIndex":3,"explanation":"Les actions de formulaire sont de vrais POST HTTP, donc les flux sans JS restent fonctionnels quoique moins fluides.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","forms"]},
  {"id":798,"type":"theoretical","question":"Quels exports sont valides depuis un module \"use server\" ?","options":["Uniquement des fonctions async, qui deviennent des références d’actions","Des constantes et composants mélangés","Tout helper synchrone","Des composants React"],"correctIndex":0,"explanation":"La directive au niveau module convertit les fonctions async en endpoints ; les autres exports n’auraient aucune représentation réseau.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions"]},
  {"id":799,"type":"theoretical","question":"Pourquoi chaque Server Action doit-elle effectuer sa propre vérification d’autorisation ?","options":["Parce que les actions héritent innocemment des permissions de la page appelante","Parce que tout client peut invoquer l’endpoint directement, contournant les restrictions d’interface","Pour satisfaire TypeScript","Parce que les actions s’exécutent dans le navigateur"],"correctIndex":1,"explanation":"La restriction d’interface est de la présentation, tandis que l’endpoint est la frontière de confiance et doit vérifier lui-même la propriété.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions"]},
  {"id":800,"type":"theoretical","question":"Comment useTransition aide-t-il autour d’un appel lent à une Server Action ?","options":["Il met le résultat de l’action en cache","Il autorise la requête","Il expose un drapeau pending tout en gardant l’interface responsive","Il le convertit en GET"],"correctIndex":2,"explanation":"Les transitions marquent le travail serveur non urgent pour que l’écran courant reste interactif pendant l’aller-retour.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","client-components"]},
  {"id":801,"type":"theoretical","question":"Quand le code proxy s’exécute-t-il par rapport au rendu d’une route appariée ?","options":["Après la fin du rendu de la page","Uniquement pendant les builds","Avant l’achèvement de la requête, lui permettant de rediriger, réécrire ou étiqueter des en-têtes","Uniquement dans les Client Components"],"correctIndex":2,"explanation":"L’exécution pré-route est toute la valeur : les décisions ont lieu avant un rendu ou un travail de données coûteux.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware"]},
  {"id":802,"type":"theoretical","question":"Que contrôle la configuration matcher ?","options":["Quelles routes récupèrent des données","Les tailles d’images générées","Les noms de tags de cache","Pour quels chemins de requête le proxy s’exécute au total"],"correctIndex":3,"explanation":"Limiter les matchers garde la surcharge par requête hors des routes qui n’ont jamais besoin d’interception.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","configuration"]},
  {"id":803,"type":"theoretical","question":"Qu’est-ce qui a remplacé la convention middleware.ts dans le Next.js actuel ?","options":["Un fichier proxy.ts exportant une fonction proxy","Un Route Handler dans app/api","Une garde au niveau layout","Uniquement des redirections au build"],"correctIndex":0,"explanation":"Renommer clarifie que le fichier intercepte et proxifie les requêtes plutôt que d’agir comme un middleware Express.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware"]},
  {"id":804,"type":"theoretical","question":"Comment le proxy peut-il passer des informations au code serveur en aval sur la même requête ?","options":["Via localStorage","En définissant des en-têtes de requête sur NextResponse.next","Via le hash d’URL","En mutant directement l’objet de requête entrant"],"correctIndex":1,"explanation":"Les en-têtes de requête réécrits sont le canal sanctionné du proxy vers les pages et handlers.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","headers"]},
  {"id":805,"type":"theoretical","question":"Pourquoi garder la logique du proxy légère ?","options":["Parce qu’elle s’exécute dans les navigateurs","Pour économiser des erreurs TypeScript","Parce qu’elle s’exécute largement sur des requêtes appariées, donc un travail lourd multiplie la latence","Parce que les routes mettent ses résultats en cache"],"correctIndex":2,"explanation":"Une porte lente taxe chaque visiteur avant tout bénéfice de page, donc le travail lourd appartient aux routes.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","performance"]},
  {"id":806,"type":"theoretical","question":"Quelles sources d’en-têtes pilotent couramment les décisions de locale ou de région du proxy ?","options":["Uniquement des classes CSS","Le texte alternatif des images","Des ids de lignes de base de données","Accept-Language et les en-têtes forwardés d’hôte ou de région"],"correctIndex":3,"explanation":"Les métadonnées de requête disponibles avant le routage sont ce sur quoi les décisions du proxy se construisent.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","headers"]},
  {"id":807,"type":"theoretical","question":"Pourquoi exclure _next/static et les chemins d’images dans un matcher typique ?","options":["La surcharge du proxy est inutile pour des ressources qui n’ont besoin d’aucune décision de routage","Les ressources statiques ne peuvent alors pas être servies","Les matchers exigent des exclusions pour analyser","Les images doivent contourner les en-têtes d’authentification"],"correctIndex":0,"explanation":"Les regards négatifs coupent la porte du trafic qui n’a jamais besoin d’être gardé.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","performance"]},
  {"id":808,"type":"theoretical","question":"Que peut faire le proxy avec la réponse au-delà du passage ?","options":["Uniquement journaliser les requêtes","Rediriger, réécrire, définir des cookies et ajouter des en-têtes de réponse","Rendre des Client Components","Exporter des pages statiques"],"correctIndex":1,"explanation":"Renvoyer des réponses façonnées est la boîte à outils d’interception pour l’auth, l’i18n et le durcissement.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","headers","cookies"]},
  {"id":809,"type":"theoretical","question":"En quoi une réécriture proxy diffère-t-elle visuellement de sa redirection ?","options":["Rien ne change pour l’utilisateur dans les deux cas","Les redirections cachent l’hôte de destination","La réécriture garde l’URL visible ; la redirection la change","Les réécritures échouent toujours en production"],"correctIndex":2,"explanation":"Choisir entre les deux, c’est choisir si la barre d’adresse dit la vérité sur la destination.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","redirects-rewrites"]},
  {"id":810,"type":"theoretical","question":"Pourquoi limiter étroitement les matchers pour des vérifications de session basées sur une base de données ?","options":["Les matchers améliorent les plans de requête","Les bases exigent une syntaxe de matcher","Les routes non appariées perdent leurs cookies","Chaque requête appariée paie la vérification, donc des motifs larges taxent des routes sans rapport"],"correctIndex":3,"explanation":"Les recherches de session sont des coûts par requête qui ne devraient garder que les zones nécessitant protection.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","cookies"]},
  {"id":811,"type":"theoretical","question":"Que permet le passage d’une fonction à l’attribut action d’un formulaire dans Next.js ?","options":["Une navigation GET simple avec paramètres de requête","Une validation uniquement cliente sans appel serveur","Le stockage automatique de fichiers","Une invocation de Server Action recevant FormData à la soumission"],"correctIndex":3,"explanation":"Les actions fonctions transforment les soumissions natives en posts de Server Action tout en gardant l’amélioration progressive.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms","server-actions"]},
  {"id":812,"type":"theoretical","question":"Quelles opérations FormData récupèrent les champs soumis par nom d’entrée ?","options":["get pour une valeur, getAll pour des noms répétés, et entries pour itérer","Uniquement l’accès direct formData.title","input.value sur le serveur","Des fragments cookies()"],"correctIndex":0,"explanation":"Les lectures clés par nom reflètent le contrat du formulaire HTML, y compris les groupes multi-valeurs.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms"]},
  {"id":813,"type":"theoretical","question":"Pourquoi la validation côté serveur est-elle requise même avec une validation cliente soignée ?","options":["La validation cliente est interdite","Des requêtes directes peuvent contourner entièrement le navigateur, donc l’endpoint doit revérifier","Les serveurs valident plus vite","Les formulaires sérialisent automatiquement l’état de validation"],"correctIndex":1,"explanation":"Tout endpoint joignable par un navigateur est joignable par un script, rendant les vérifications serveur la couche autoritative.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms","server-actions"]},
  {"id":814,"type":"theoretical","question":"Quelle est la signature d’action de useActionState ?","options":["(formData) => result uniquement","() => void avec effets secondaires","(prevState, formData) => newState","(event) => props"],"correctIndex":2,"explanation":"Transmettre l’état précédent permet aux soumissions consécutives d’accumuler erreurs ou brouillons de façon cohérente.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms","server-actions"]},
  {"id":815,"type":"theoretical","question":"Où un composant utilisant useFormStatus doit-il se situer pour observer un formulaire ?","options":["N’importe où dans la même page","Dans le layout serveur au-dessus","Dans un Route Handler","Comme composant client descendant dans ce formulaire"],"correctIndex":3,"explanation":"L’état de formulaire est limité par l’imbrication de formulaire, ce qui explique que les boutons de soumission soient extraits comme enfants.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms","client-components"]},
  {"id":816,"type":"theoretical","question":"Pourquoi préférer des entrées non contrôlées avec defaultValue dans les formulaires d’action serveur ?","options":["Elles évitent les re-rendus clients à chaque frappe et fonctionnent avant l’hydratation","Les entrées contrôlées ne sont pas prises en charge","Elles chiffrent les valeurs soumises","Elles rendent FormData inutile"],"correctIndex":0,"explanation":"L’état natif du formulaire suffit jusqu’à la soumission, gardant la frappe bon marché et les flux sans JS intacts.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms"]},
  {"id":817,"type":"theoretical","question":"Comment une entrée cachée portant un id d’enregistrement devrait-elle être traitée par l’action ?","options":["Comme preuve d’identité pleinement fiable","Comme données fournies par l’utilisateur à valider contre la propriété","Comme valeur automatiquement uniquement serveur","Comme métadonnée ignorée"],"correctIndex":1,"explanation":"Les champs cachés sont visibles dans le balisage et modifiables en transit, donc les vérifications de propriété restent obligatoires.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms","server-actions"]},
  {"id":818,"type":"theoretical","question":"Que renvoie formData.get pour une entrée fichier avec un fichier choisi ?","options":["Un chemin chaîne sur le disque serveur","Undefined toujours","Un objet File avec nom, type et octets à valider et stocker","Un cookie base64"],"correctIndex":2,"explanation":"Les entrées fichier ressortent comme des entrées File que l’action doit valider avant de persister n’importe où.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms"]},
  {"id":819,"type":"theoretical","question":"Qu’advient-il des paires nom/valeur de deux boutons de soumission dans un même formulaire ?","options":["Seul le premier bouton est toujours soumis","Les deux boutons soumettent toujours","Les valeurs de boutons exigent du JavaScript","Seuls le nom et la valeur du bouton cliqué sont inclus"],"correctIndex":3,"explanation":"L’identité du déclencheur fait partie de l’encodage natif du formulaire et distingue des intentions comme enregistrer contre supprimer.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms"]},
  {"id":820,"type":"theoretical","question":"Pourquoi préférer un formulaire HTML simple pour un champ de recherche plutôt qu’une Server Action ?","options":["Un formulaire GET navigue avec une URL de requête partageable nativement","Les actions ne peuvent pas recevoir de texte","La recherche doit être uniquement cliente","Les actions ne peuvent pas renvoyer de résultats"],"correctIndex":0,"explanation":"Adapter la méthode du formulaire au travail, navigation contre mutation, garde les URL mises en favori là où c’est important.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms","navigating"]},
  {"id":821,"type":"theoretical","question":"Comment accède-t-on au store de cookies dans le code serveur de l’App Router ?","options":["En attendant cookies() depuis next/headers","De façon synchrone depuis window.document","Via useCookies dans un Server Component","Comme export route.ts"],"correctIndex":0,"explanation":"L’API headers async est la porte serveur, renvoyant un store sur les cookies de la requête.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies","headers"]},
  {"id":822,"type":"theoretical","question":"Où cookies().set peut-il être appelé avec effet ?","options":["Directement pendant un rendu de Server Component","Dans les Route Handlers et Server Actions qui produisent des réponses","Dans les Client Components","Uniquement dans les fichiers de layout"],"correctIndex":1,"explanation":"Définir des cookies exige le contrôle de la réponse, ce qu’un rendu de Server Component n’a pas.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies","route-handlers","server-actions"]},
  {"id":823,"type":"theoretical","question":"Que change httpOnly: true pour un cookie ?","options":["Il chiffre la valeur","Il expire instantanément","JavaScript ne peut pas le lire via document.cookie","Il n’est envoyé qu’en HTTPS"],"correctIndex":2,"explanation":"HttpOnly est le drapeau d’atténuation XSS pour les cookies de session, les cachant des scripts de page.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies"]},
  {"id":824,"type":"theoretical","question":"Quelle option limite un cookie au transport sécurisé ?","options":["sameSite: \"lax\"","httpOnly: true","path: \"/shop\"","secure: true"],"correctIndex":3,"explanation":"Secure restreint la transmission à HTTPS, complétant plutôt que remplaçant HttpOnly.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies"]},
  {"id":825,"type":"theoretical","question":"Que fait la lecture de cookies() dans une page au rendu statique ?","options":["Elle fait passer la route en rendu dynamique","Rien","Elle met la valeur en cache au build","Elle convertit la page en Client Component"],"correctIndex":0,"explanation":"Les entrées dépendantes de la requête ne peuvent pas être pré-rendues pour tous les visiteurs à la fois.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies","caching"]},
  {"id":826,"type":"theoretical","question":"Comment un cookie est-il fiablement supprimé pour les navigateurs ?","options":["En supprimant uniquement l’entrée du store serveur","En l’expirant avec le même nom, chemin et domaine, par ex. maxAge 0","En définissant une variable cliente vide","En vidant le Router Cache"],"correctIndex":1,"explanation":"Les navigateurs clavent les cookies par nom plus chemin/domaine, donc l’expiration doit adresser la même identité.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies"]},
  {"id":827,"type":"theoretical","question":"Qu’est-ce que sameSite aide à atténuer ?","options":["Un DNS lent","Les coûts de compression d’images","La falsification de requête intersite en limitant l’envoi intersite","Les incohérences d’hydratation"],"correctIndex":2,"explanation":"La portée par site restreint quand les navigateurs joignent le cookie aux requêtes intersites.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies","server-actions"]},
  {"id":828,"type":"theoretical","question":"Comment le code proxy lit-il et écrit-il les cookies ?","options":["Uniquement via document.cookie","Il ne peut pas toucher aux cookies","Uniquement au moment du build","Via les aides cookies de requête et de réponse sur les objets Next"],"correctIndex":3,"explanation":"Le proxy s’exécute côté serveur avec des objets requête/réponse enveloppés exposant l’accès aux cookies.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies","middleware"]},
  {"id":829,"type":"theoretical","question":"Pourquoi de grosses charges d’authentification sont-elles un mauvais ajustement pour un seul cookie ?","options":["Les navigateurs plafonnent la taille des cookies autour de 4KB par cookie avec des limites de nombre","Les cookies sont du texte non chiffré","Les cookies expirent par minute","Les serveurs rejettent les cookies JSON"],"correctIndex":0,"explanation":"Les plafonds de taille et de nombre orientent la conception de session vers de petits jetons ou des sessions serveur.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies"]},
  {"id":830,"type":"theoretical","question":"Que renvoie cookies().get pour un nom absent ?","options":["Un objet vide","undefined","Une erreur levée","La chaîne \"null\""],"correctIndex":1,"explanation":"La sémantique optionnelle rend les vérifications d’absence naturelles avant de lire .value.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies"]},
  {"id":831,"type":"theoretical","question":"Comment les en-têtes de requête entrants sont-ils lus dans un Server Component de l’App Router ?","options":["Depuis les liens de document.head","En attendant headers() depuis next/headers","Via usePathname","Uniquement depuis le store cookies"],"correctIndex":1,"explanation":"L’API headers async expose les métadonnées de requête au code de rendu serveur.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","server-components"]},
  {"id":832,"type":"theoretical","question":"Pourquoi un Server Component ne peut-il pas définir directement des en-têtes de réponse ?","options":["Les en-têtes sont interdits sur les serveurs","Seuls les layouts peuvent définir des en-têtes","Le rendu renvoie du contenu, pas le contrôle de la réponse ; utiliser la configuration, le proxy ou une réponse de handler","Les en-têtes de réponse doivent être des fichiers statiques"],"correctIndex":2,"explanation":"La bonne couche pour la mutation d’en-têtes est là où une réponse est construite ou interceptée.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","server-components"]},
  {"id":833,"type":"theoretical","question":"Que configure headers() dans next.config.js ?","options":["Les en-têtes de requête lus par les pages","Les en-têtes de fetch client","Les formats de réponse d’image","Les en-têtes de réponse appliqués aux chemins correspondants"],"correctIndex":3,"explanation":"Les en-têtes de configuration sont un façonnage déclaratif de réponse par motif d’URL.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","configuration"]},
  {"id":834,"type":"theoretical","question":"Quel effet de rendu la lecture de headers() a-t-elle sur une page ?","options":["Elle fait passer la route en rendu dynamique","Aucun","Elle en fait un Client Component","Elle optimise statiquement la route"],"correctIndex":0,"explanation":"Les métadonnées par requête ne peuvent pas être représentées par une seule charge au build.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","caching"]},
  {"id":835,"type":"theoretical","question":"Pourquoi ne faire confiance aux en-têtes x-forwarded-* que derrière un proxy connu ?","options":["Ils sont chiffrés de bout en bout","Les clients peuvent les usurper lorsqu’aucun proxy fiable ne les réécrit","Ils n’existent qu’en développement","Les navigateurs les retirent toujours"],"correctIndex":1,"explanation":"Les métadonnées forwardées n’ont de sens que lorsque l’infrastructure est celle qui les ajoute.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","deployment"]},
  {"id":836,"type":"theoretical","question":"Comment les Route Handlers accèdent-ils aux en-têtes sans next/headers ?","options":["Ils ne le peuvent pas","Via document.cookie","Via request.headers sur la Request web","Uniquement depuis les headers() de configuration"],"correctIndex":2,"explanation":"Les handlers reçoivent la requête brute, donc les lectures d’en-têtes standard s’appliquent directement.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","route-handlers"]},
  {"id":837,"type":"theoretical","question":"Quel type d’objet headers() renvoie-t-il ?","options":["Un objet simple mutable","L’objet de réponse","Une promesse de cookies","Un objet en lecture seule de type Headers pour les en-têtes de requête entrants"],"correctIndex":3,"explanation":"L’accès en lecture seule protège la requête entrante d’une mutation accidentelle pendant le rendu.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers"]},
  {"id":838,"type":"theoretical","question":"Quels en-têtes de réponse sont couramment définis centralement via la configuration ou le proxy ?","options":["Cache-Control et des en-têtes de sécurité tels que X-Content-Type-Options","Set-Cookie identique pour chaque visiteur","Content-Length pour des pages diffusées","Location sans redirection"],"correctIndex":0,"explanation":"Des politiques d’en-têtes centrales évitent de répéter la mise en cache et le durcissement par Route Handler.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","configuration","middleware"]},
  {"id":839,"type":"theoretical","question":"Comment la négociation de contenu utilise-t-elle les en-têtes de requête ?","options":["En inspectant le texte alternatif des images","En lisant Accept-Language pour choisir le contenu de locale","En hachant les cookies","En désactivant globalement la génération statique"],"correctIndex":1,"explanation":"Les en-têtes de capacités clientes permettent à un endpoint de servir des variantes adaptées à la requête.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers"]},
  {"id":840,"type":"theoretical","question":"Que renvoie h.get(name) lorsque l’en-tête est absent ?","options":["Une chaîne vide","La chaîne \"undefined\"","null","Une erreur levée"],"correctIndex":2,"explanation":"La sémantique des Headers web renvoie null pour les noms manquants, ce que les appelants doivent gérer.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers"]},
  {"id":841,"type":"theoretical","question":"Comment les métadonnées fusionnent-elles entre segments imbriqués ?","options":["Seules les métadonnées racine survivent","Les métadonnées enfants remplacent entièrement chaque champ ancêtre","Les champs se transmettent, les segments plus proches remplaçant ou étendant les ancêtres","La fusion est alphabétique par nom de fichier"],"correctIndex":2,"explanation":"L’héritage de segment permet aux layouts de définir des valeurs par défaut pendant que les pages raffinent des champs spécifiques.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata","layouts"]},
  {"id":842,"type":"theoretical","question":"Que peut recevoir generateMetadata en plus des params de route ?","options":["Le localStorage du navigateur","L’état d’un Client Component","Uniquement des chaînes statiques","Les métadonnées parentes résolues via son deuxième argument"],"correctIndex":3,"explanation":"L’accès aux métadonnées parentes permet des titres cohérents construits depuis le contexte ancêtre.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata"]},
  {"id":843,"type":"theoretical","question":"Pourquoi définir metadataBase pour un site utilisant des chemins d’images sociales relatifs ?","options":["Pour que les URL OG relatives se résolvent en URL absolues exigées par les crawlers","Pour compresser les images","Pour activer la génération statique","Pour ajouter automatiquement un sitemap"],"correctIndex":0,"explanation":"Les scrapers de partage exigent des URL absolues, et metadataBase fournit l’origine pour la résolution.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata"]},
  {"id":844,"type":"theoretical","question":"Quels champs de métadonnées déclarent les URL canoniques et de langues alternatives ?","options":["openGraph.type et title","alternates.canonical et alternates.languages","icons.shortcut","robots.index"],"correctIndex":1,"explanation":"Le bloc alternates est l’endroit structuré pour les signaux de canonisation.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata"]},
  {"id":845,"type":"theoretical","question":"Comment la configuration du viewport est-elle exportée dans l’App Router actuel ?","options":["Dans l’objet metadata comme chaîne viewport","Uniquement via une media query CSS","Comme export viewport séparé pour la largeur et theme-color","Dans les balises head de _document"],"correctIndex":2,"explanation":"Les préoccupations du viewport ont été séparées des métadonnées pour que chacune ait une maison typée.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata"]},
  {"id":846,"type":"theoretical","question":"Que contrôle la métadonnée robots ?","options":["Les directives de l’optimiseur d’images","La mise en cache des Route Handlers","L’affichage des polices","Les instructions d’indexation des crawlers telles que index et follow"],"correctIndex":3,"explanation":"Les champs robots se traduisent en directives meta que les crawlers honorent pour un segment.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata"]},
  {"id":847,"type":"theoretical","question":"Comment plusieurs images sociales peuvent-elles être générées pour un segment ?","options":["Avec generateImageMetadata renvoyant plusieurs descripteurs d’image pour le fichier de convention","En répétant uniquement des chaînes openGraph.images","Par des arrière-plans CSS","Via le nommage dans le dossier public"],"correctIndex":0,"explanation":"La convention d’image passe d’une ressource statique unique à de multiples variantes générées.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata","images"]},
  {"id":848,"type":"theoretical","question":"Que se passe-t-il lorsqu’une page ne définit que title dans les métadonnées sous un layout avec une description ?","options":["Toutes les métadonnées du layout sont jetées","Title remplace pendant que la description héritée demeure","Les deux valeurs parentes l’emportent toujours","La page devient non indexée"],"correctIndex":1,"explanation":"La fusion est champ par champ, ce qui explique que les layouts fassent des valeurs par défaut durables.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata","layouts"]},
  {"id":849,"type":"theoretical","question":"D’où viennent les déclarations de favicon et d’icônes dans l’App Router ?","options":["Uniquement des liens head manuels dans _document","Des règles CSS @font-face","Des champs de métadonnées d’icônes et des conventions de fichiers tels que favicon.ico ou des fichiers d’icônes","Des réponses de Route Handler"],"correctIndex":2,"explanation":"Les conventions de fichiers couvrent les icônes courantes sans écrire à la main des balises link.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata","project-structure"]},
  {"id":850,"type":"theoretical","question":"Pourquoi mémoïser des données partagées par une page et son generateMetadata ?","options":["Les métadonnées ne peuvent pas récupérer","Pages et métadonnées s’exécutent toujours dans des processus différents","Récupérer deux fois améliore la fraîcheur","React cache() empêche des requêtes doublées entre métadonnées et rendu"],"correctIndex":3,"explanation":"Les deux consommateurs s’exécutent dans un même rendu, donc un helper en cache les garde cohérents et bon marché.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata","data-fetching","caching"]},
  {"id":851,"type":"theoretical","question":"Comment next/image évite-t-il le décalage de mise en page pour les images locales ou dimensionnées ?","options":["Il injecte du CSS après le chargement","Il retarde le rendu jusqu’au chargement des polices","Il recadre chaque image en carrés","Une largeur et une hauteur connues réservent la boîte d’aspect correcte avant l’arrivée des pixels"],"correctIndex":3,"explanation":"La géométrie réservée est la défense CLS, ce qui explique que les dimensions soient requises en mode ordinaire.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images","performance"]},
  {"id":852,"type":"theoretical","question":"Que requiert la prop fill de l’élément parent ?","options":["Le parent doit être positionné pour que l’image remplisse sa boîte","Rien ; l’image se positionne elle-même","Le parent doit être un Client Component","Le parent a besoin de dimensions fixes en pixels en JS"],"correctIndex":0,"explanation":"Le remplissage absolu se résout par rapport à l’ancêtre positionné le plus proche, définissant la taille rendue.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images"]},
  {"id":853,"type":"theoretical","question":"Quelles images devraient recevoir priority ?","options":["Chaque image de la page","Les images hero au-dessus de la ligne de flottaison ou LCP, préchargées plutôt que chargées paresseusement","Uniquement les images sous le pied de page","Uniquement les images distantes"],"correctIndex":1,"explanation":"Priority dépense la bande passante précoce là où le premier affichage en dépend, et la gaspille ailleurs.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images","performance"]},
  {"id":854,"type":"theoretical","question":"Quand blurDataURL est-il requis pour placeholder=\"blur\" ?","options":["Pour les images importées statiquement","Jamais","Pour les images distantes où l’optimiseur ne peut pas dériver automatiquement un hash de flou","Uniquement en mode fill"],"correctIndex":2,"explanation":"Les imports statiques peuvent générer le placeholder au build, tandis que des URL distantes arbitraires exigent un placeholder fourni.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images"]},
  {"id":855,"type":"theoretical","question":"Quel compromis fait la prop quality ?","options":["Les dimensions d’image contre le layout","Le texte alternatif contre le format de fichier","Priority contre le chargement paresseux","Les artefacts de compression contre la taille de charge"],"correctIndex":3,"explanation":"Une qualité plus basse réduit les fichiers pour un contenu tolérant aux dégradés au prix d’une fidélité visible.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images","performance"]},
  {"id":856,"type":"theoretical","question":"Quels champs une entrée remotePatterns peut-elle contraindre ?","options":["Protocole, hostname, port, pathname et search","Uniquement le hostname","Uniquement la taille de fichier","Uniquement le texte alternatif"],"correctIndex":0,"explanation":"Des motifs granulaires permettent d’autoriser un sous-arbre CDN sans ouvrir des URL distantes arbitraires.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images","next-config"]},
  {"id":857,"type":"theoretical","question":"Pourquoi le SVG est-il bloqué par défaut dans next/image ?","options":["Le SVG n’est pas pris en charge dans les navigateurs","Les scripts dans le SVG créent un risque XSS, donc il exige un opt-in explicite avec assainissement","Les SVG ne peuvent pas être redimensionnés","Les layouts ne peuvent pas contenir de vecteurs"],"correctIndex":1,"explanation":"Servir du SVG utilisateur via l’optimiseur est une décision de sécurité, pas seulement de format.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images"]},
  {"id":858,"type":"theoretical","question":"Quelle valeur alt marque une image décorative pour les technologies d’assistance ?","options":["Omettre entièrement alt","alt=\"image\"","alt=\"\" lorsque l’image ne transmet aucune information","alt=\"hero\" dupliqué dans le texte"],"correctIndex":2,"explanation":"Un alt vide dit aux lecteurs d’écran de sauter les médias purement décoratifs tandis que les images significatives obtiennent des descriptions.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images"]},
  {"id":859,"type":"theoretical","question":"Comment le navigateur choisit-il parmi les candidats srcset de next/image ?","options":["Il télécharge toujours le plus grand","Le serveur en choisit un définitivement","Les candidats sont choisis par nom de fichier","Les tailles plus la largeur du viewport et le DPR guident la sélection d’un candidat approprié"],"correctIndex":3,"explanation":"Les indices responsive relient les largeurs générées à la taille rendue, évitant des téléchargements surdimensionnés sur les téléphones.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images","performance"]},
  {"id":860,"type":"theoretical","question":"Que permet loading=\"lazy\" par défaut pour les images sous la ligne de flottaison ?","options":["Il diffère les images hors écran jusqu’à leur approche, économisant la bande passante initiale","Il bloque tout le rendu jusqu’au chargement","Il désactive l’optimisation","Il les précharge en urgence"],"correctIndex":0,"explanation":"La paresse consciente du viewport assortit la dépense réseau à ce que les visiteurs voient réellement.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images","performance"]},
  {"id":861,"type":"theoretical","question":"Comment next/font change-t-il la livraison des polices par rapport à un lien CSS Google Fonts ?","options":["Il auto-héberge des fichiers de polices optimisés depuis l’origine propre de l’application au moment du build","Il demande toujours les polices à Google au moment de l’exécution","Il convertit les polices en images","Il désactive le cache des polices"],"correctIndex":0,"explanation":"L’auto-hébergement supprime une requête tierce et une dépendance de confidentialité tout en permettant des optimisations de sous-ensembles.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts","performance"]},
  {"id":862,"type":"theoretical","question":"Pourquoi spécifier des sous-ensembles et des graisses sur un chargeur de police Google ?","options":["Pour changer le nom de famille de la police","Pour restreindre les fichiers générés aux glyphes et styles réellement utilisés","Pour activer les Client Components","Pour contourner TLS pour les fichiers de polices"],"correctIndex":1,"explanation":"La charge suit les besoins déclarés, donc les sous-ensembles et graisses inutilisés ne sont jamais livrés.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts","performance"]},
  {"id":863,"type":"theoretical","question":"Quelle est la différence entre className et variable sur un résultat next/font ?","options":["Ce sont des synonymes","variable télécharge des fichiers supplémentaires","className applique directement font-family ; variable expose une propriété CSS personnalisée pour la composition","className ne fonctionne que dans le Pages Router"],"correctIndex":2,"explanation":"Choisir variable permet au CSS et aux thèmes utilitaires de consommer le jeton de famille généré.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts","css"]},
  {"id":864,"type":"theoretical","question":"Quel format de police locale est préféré pour le poids de livraison et la prise en charge ?","options":["EOT","TrueType brut uniquement","Polices SVG","WOFF2"],"correctIndex":3,"explanation":"WOFF2 compresse le mieux sur les navigateurs modernes, donc les installations locales le livrent normalement.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts"]},
  {"id":865,"type":"theoretical","question":"Que fait adjustFontFallback avec son secours assorti en métriques ?","options":["Il dimensionne la face de secours pour correspondre à la police web, réduisant le décalage de swap","Il supprime les polices système","Il ralentit délibérément le chargement des polices","Il désactive le preload"],"correctIndex":0,"explanation":"Assortir les métriques de secours est une réduction ciblée du CLS pour la période de swap.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts","performance"]},
  {"id":866,"type":"theoretical","question":"Que se passe-t-il avec display: \"optional\" sur une police web ?","options":["Le texte reste invisible jusqu’à un délai quelconque","Les navigateurs peuvent utiliser le secours pour cette vue si la police n’est pas prête promptement","La police se télécharge deux fois","Le layout bloque toujours"],"correctIndex":1,"explanation":"Les stratégies optional acceptent le rendu par le secours pour protéger stabilité et vitesse sur réseaux lents.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts","performance"]},
  {"id":867,"type":"theoretical","question":"Où les appels au chargeur de polices devraient-ils vivre dans un module ?","options":["Dans chaque rendu de composant","Dans les Route Handlers","À la portée du module pour qu’une seule instance de chargeur soit partagée","Dans les fichiers CSS"],"correctIndex":2,"explanation":"Une initialisation stable au niveau supérieur évite de recréer des objets de police à chaque rendu.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts"]},
  {"id":868,"type":"theoretical","question":"Qu’apporte une plage de graisses de police variable à un site ?","options":["Des fichiers séparés par graisse","La perte de la synthèse de gras","Des Client Components obligatoires","Un seul fichier servant chaque graisse dans la plage d’axe déclarée"],"correctIndex":3,"explanation":"Les axes variables réduisent de nombreux fichiers statiques à un seul asset flexible.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts"]},
  {"id":869,"type":"theoretical","question":"Quelles pages téléchargent une police utilisée uniquement dans un sous-arbre de layout ?","options":["Uniquement les routes qui incluent les styles du chargeur de cette police","Chaque page de l’application","Uniquement la page d’accueil","Aucune page ; les polices se chargent depuis des caches CDN"],"correctIndex":0,"explanation":"La livraison des polices suit les composants qui les référencent, gardant les routes inutilisées légères.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts","performance"]},
  {"id":870,"type":"theoretical","question":"Pourquoi le preload par défaut convient-il aux polices de texte primaires ?","options":["Il bloque l’analyse jusqu’à l’arrivée des polices","Il récupère tôt les fichiers de police critiques pour que le premier affichage utilise plus tôt de vrais glyphes","Il désactive les polices de secours","Il stocke les polices dans des cookies"],"correctIndex":1,"explanation":"La récupération précoce aligne le chemin textuel courant, tandis que des polices secondaires peuvent y renoncer.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts","performance"]},
  {"id":871,"type":"theoretical","question":"Qu’ajoute next/script par rapport à une balise script simple en JSX ?","options":["Il exécute des scripts pendant le rendu SSR","Il planifie du code tiers avec des stratégies et déduplique par id","Il supprime le besoin d’URL src","Il exécute des scripts dans l’état React"],"correctIndex":1,"explanation":"L’ordre de chargement géré et la déduplication sont la valeur centrale du composant pour les scripts externes.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","performance"]},
  {"id":872,"type":"theoretical","question":"Quand la stratégie Script par défaut se charge-t-elle par rapport à l’hydratation ?","options":["Avant le premier affichage toujours","Uniquement à la fermeture de l’onglet","Après que la page devient interactive, au début de l’hydratation","Pendant la génération statique"],"correctIndex":2,"explanation":"afterInteractive équilibre visibilité et concurrence avec le JavaScript critique propre de l’application.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","performance"]},
  {"id":873,"type":"theoretical","question":"À quoi sert la stratégie lazyOnload ?","options":["Du code de thème inline critique","Des scripts nécessaires avant l’hydratation","Des appels SDK uniquement serveur","Des scripts tiers non essentiels différés jusqu’à l’inactivité du navigateur"],"correctIndex":3,"explanation":"Le chargement au temps mort garde les tags marketing et d’analyse hors du chemin critique.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","performance"]},
  {"id":874,"type":"theoretical","question":"Où les scripts beforeInteractive peuvent-ils être placés dans l’App Router ?","options":["Dans le layout racine pour s’injecter dans le head HTML initial","Dans tout composant de page","Dans les Route Handlers","Uniquement dans les frontières d’erreur"],"correctIndex":0,"explanation":"L’injection pré-hydratation doit avoir lieu au niveau du document, que seul le layout racine contrôle.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","layouts"]},
  {"id":875,"type":"theoretical","question":"Pourquoi un Script inline exige-t-il un id ?","options":["Les ids stylent le script","Le framework clé et déduplique le contenu inline par id","Les ids chiffrent le code inline","Les navigateurs exigent des ids sur tous les scripts"],"correctIndex":1,"explanation":"Sans identité stable, le composant ne peut pas distinguer le même script inline d’un nouveau.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts"]},
  {"id":876,"type":"theoretical","question":"Où les callbacks onLoad peuvent-ils être utilisés sur Script ?","options":["Directement dans les Server Components","Uniquement dans les documents du Pages Router","Dans les Client Components qui rendent le Script","Nulle part ; les callbacks ne sont pas pris en charge"],"correctIndex":2,"explanation":"Les callbacks de chargement sont des handlers d’événements navigateur, donc leur composant hôte doit être côté client.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","client-components"]},
  {"id":877,"type":"theoretical","question":"Comment Script traite-t-il le même id rendu deux fois ?","options":["Il injecte le script deux fois","Il lève toujours une erreur de clé dupliquée","Il fusionne les corps de scripts","Il déduplique pour que le script identifié se charge une fois"],"correctIndex":3,"explanation":"La déduplication par id protège les tags de type analyse d’une double exécution accidentelle.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts"]},
  {"id":878,"type":"theoretical","question":"Quelle stratégie convient à un petit extrait d’initialisation de thème qui doit s’exécuter avant l’affichage ?","options":["beforeInteractive inline dans le layout racine","lazyOnload","afterInteractive","Aucun composant Script"],"correctIndex":0,"explanation":"Éviter un flash de mauvais thème est précisément le cas d’usage pré-interactif restreint aux layouts racine.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","css"]},
  {"id":879,"type":"theoretical","question":"Que signale onReady sur Script au-delà de onLoad ?","options":["Le rendu serveur terminé","Le script s’est chargé lors de navigations clientes et est prêt à interagir","Le build terminé","L’hydratation réussie globalement"],"correctIndex":1,"explanation":"onReady couvre les visites répétées où la seule sémantique onLoad manquerait l’état prêt.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","client-components"]},
  {"id":880,"type":"theoretical","question":"Pourquoi déplacer l’analyse vers lazyOnload sur les pages de contenu ?","options":["Pour garantir l’exécution avant l’affichage","Parce que l’analyse exige des callbacks d’inactivité","Pour garder le suivi non critique hors du chemin de rendu critique","Pour toujours l’exécuter dans un worker"],"correctIndex":2,"explanation":"Différer les tiers non essentiels protège les budgets LCP et d’interactivité.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","performance"]},
  {"id":881,"type":"theoretical","question":"Où les styles vraiment globaux sont-ils conventionnellement importés dans l’App Router ?","options":["Dans chaque page séparément","Uniquement dans les Client Components","Dans le layout racine pour s’appliquer à toute l’application","Dans next.config.js"],"correctIndex":2,"explanation":"Un import racine unique établit la base partagée, évitant des règles globales dupliquées par route.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css","layouts"]},
  {"id":882,"type":"theoretical","question":"Quelle garantie de portée les CSS Modules fournissent-ils ?","options":["Les noms de classes restent globalement uniques par convention","Les styles sont intégrés dans le JSX","Les modules désactivent la cascade","Les noms de classes générés sont limités au fichier importateur"],"correctIndex":3,"explanation":"Les noms locaux hachés évitent les collisions entre composants réutilisant de courts libellés de classes.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":883,"type":"theoretical","question":"Quel paquet active les styles Sass dans un projet Next.js ?","options":["Installer sass permet de compiler les fichiers .scss","Le compilateur sass intégré n’exige aucune dépendance","Tailwind remplace entièrement Sass","PostCSS seul compile le SCSS"],"correctIndex":0,"explanation":"La prise en charge Sass est optionnelle via son paquet compilateur, puis les fichiers suivent les règles normales d’import.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":884,"type":"theoretical","question":"Comment Tailwind s’intègre-t-il au mieux avec l’App Router selon la meilleure pratique décrite dans la documentation ?","options":["Par des balises link vers un build CDN","Via une feuille de style globale importée par le layout racine contenant les directives Tailwind","Uniquement dans _document du Pages Router","Via des objets de style inline"],"correctIndex":1,"explanation":"Une entrée globale unique alimente la génération utilitaire pour tout l’arbre applicatif.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":885,"type":"theoretical","question":"Comment exprimer des thèmes clair et sombre avec des variables CSS dans les globaux Next.js ?","options":["Uniquement via l’état JavaScript","Les variables exigent des hashes CSS Modules","Définir des jetons sur :root et les remplacer sous une media query dark ou une classe","Les thèmes exigent des globaux séparés par page"],"correctIndex":2,"explanation":"Les propriétés personnalisées rendent le thème au niveau jeton disponible pour chaque composant sans dupliquer les règles.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":886,"type":"theoretical","question":"Le CSS global peut-il être importé depuis un layout imbriqué ou un composant dans l’App Router ?","options":["Jamais ; les builds le rejettent","Uniquement avec use client","Uniquement dans le Pages Router","Oui, quoique les globaux importés affectent toujours toute la sortie rendue depuis ce bundle"],"correctIndex":3,"explanation":"La flexibilité existe, le placement à la racine étant préféré pour la clarté et un ordre prévisible.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css","project-structure"]},
  {"id":887,"type":"theoretical","question":"Comment le CSS de composants tiers est-il habituellement inclus ?","options":["Importé depuis le paquet dans le layout racine ou le composant pertinent","Copié dans public et lié manuellement","Intégré comme objets de style inline","Récupéré par next/image"],"correctIndex":0,"explanation":"Les imports de bundle gardent le CSS fournisseur versionné avec la dépendance npm elle-même.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":888,"type":"theoretical","question":"Que fournit PostCSS avec autoprefixer dans un pipeline de styles Next.js ?","options":["La génération de routes","Le préfixage fournisseur et les transformations pour le CSS écrit","Le sous-ensemblage de polices","Le rendu serveur"],"correctIndex":1,"explanation":"Les transformations du pipeline gèrent les tâches de préfixes navigateur que les auteurs ne devraient pas maintenir à la main.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css","configuration"]},
  {"id":889,"type":"theoretical","question":"Dans quel ordre les feuilles de style importées s’appliquent-elles généralement lorsque la spécificité est égale ?","options":["Alphabétique par nom de fichier toujours","Aléatoire par requête","L’ordre source des imports dans la cascade du bundle","Les CSS Modules perdent toujours"],"correctIndex":2,"explanation":"L’ordre de cascade est un outil délibéré, ce qui explique que le placement des imports compte pour les remplacements.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":890,"type":"theoretical","question":"Pourquoi isoler des globaux spécifiques à une section dans un layout de groupe de routes ?","options":["Les globaux ne peuvent autrement pas du tout être limités","Les groupes rendent le CSS uniquement client","Les globaux racine interdisent les sections","Pour limiter les réinitialisations et styles fournisseur d’une section à son bundle de sous-arbre"],"correctIndex":3,"explanation":"Le placement contrôle quelles routes portent quelles charges globales dans de grandes applications.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css","route-groups","layouts"]},
  {"id":891,"type":"theoretical","question":"Pourquoi error.tsx doit-il être un Client Component ?","options":["Le code client gère les erreurs plus vite","Les Server Components ne peuvent pas lever d’erreurs","L’interface d’erreur a besoin de bases de données","Les frontières d’erreur sont un concept React client et le fichier reçoit des props interactives de réessai"],"correctIndex":3,"explanation":"Les composants frontières vivent dans l’arbre navigateur, donc le fichier de convention choisit le rendu client.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","client-components"]},
  {"id":892,"type":"theoretical","question":"Quelles erreurs l’error.tsx propre d’un segment intercepte-t-il ?","options":["Les erreurs de la page et des segments imbriqués sous le layout","Les erreurs de son fichier de layout","Les erreurs du layout racine","Les erreurs de Route Handler"],"correctIndex":0,"explanation":"La frontière enveloppe le contenu du segment à l’intérieur du layout, donc le layout lui-même est hors de sa protection.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","layouts"]},
  {"id":893,"type":"theoretical","question":"Que tente le callback de réessai dans error.tsx ?","options":["Un rechargement complet du navigateur","Re-rendre le segment échoué, qui peut maintenant réussir","Redéployer l’application","Effacer tous les cookies"],"correctIndex":1,"explanation":"Réinitialiser la frontière ré-exécute le segment, donnant aux échecs transitoires une voie de récupération.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling"]},
  {"id":894,"type":"theoretical","question":"Quelle responsabilité supplémentaire porte global-error.tsx ?","options":["Il peut omettre html et body","Il gère les erreurs d’API","Il doit rendre son propre html et body car le layout racine peut être l’échec","Il remplace les pages not-found"],"correctIndex":2,"explanation":"Remplacer le layout racine signifie aussi remplacer le squelette du document.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","layouts"]},
  {"id":895,"type":"theoretical","question":"Comment les signaux redirect() et notFound() sont-ils traités par les frontières d’erreur ?","options":["Comme des erreurs ordinaires à afficher","Ils deviennent des bandeaux d’avertissement","Ils vident le segment","Ils traversent vers la gestion de navigation et ne sont pas interceptés comme des échecs"],"correctIndex":3,"explanation":"Les signaux de contrôle de flux sont des réponses du framework, pas des échecs de rendu, donc les frontières ne doivent pas les avaler.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","redirects-rewrites","not-found"]},
  {"id":896,"type":"theoretical","question":"Que contient l’objet erreur en production pour un throw inattendu ?","options":["Un identifiant digest pendant que les détails sensibles restent dans les logs serveur","La trace de pile serveur complète aux visiteurs","Des identifiants de base de données pour le débogage","Rien du tout, les erreurs perdent leur identité"],"correctIndex":0,"explanation":"La production expose un digest plutôt que de fuiter les internes aux navigateurs.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling"]},
  {"id":897,"type":"theoretical","question":"Comment les échecs de Route Handler se relient-ils à error.tsx ?","options":["error.tsx rend leur JSON","Les handlers renvoient eux-mêmes des réponses d’erreur ; les frontières de page gèrent les rendus d’interface","Les handlers sont enveloppés par la frontière la plus proche","Les erreurs dans les handlers redirigent vers des pages /500"],"correctIndex":1,"explanation":"Différents types de réponses exigent différentes surfaces d’échec, frontières d’interface contre réponses HTTP.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","route-handlers"]},
  {"id":898,"type":"theoretical","question":"À quoi sert le hook onRequestError de l’instrumentation ?","options":["Rendre l’interface d’erreur","Intercepter les clics clients","Rapporter les erreurs de requêtes serveur aux outils d’observabilité","Remplacer les frontières d’erreur"],"correctIndex":2,"explanation":"La remontée centrale d’erreurs de requête complète l’interface par segment par une visibilité de supervision.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","project-structure"]},
  {"id":899,"type":"theoretical","question":"Pourquoi limiter les frontières d’erreur par segment plutôt qu’un seul catch global ?","options":["Les handlers globaux sont interdits","Les segments sont plus rapides à analyser","Les erreurs ne peuvent autrement pas traverser les layouts","Des secours locaux gardent les sections sans rapport utilisables lorsqu’un segment échoue"],"correctIndex":3,"explanation":"Des frontières granulaires contiennent le rayon d’impact, ce qui est le gain visible par l’utilisateur de l’imbrication.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","routing"]},
  {"id":900,"type":"theoretical","question":"Qu’advient-il des pages sœurs lorsqu’une page d’un segment lève une erreur et que sa frontière se rend ?","options":["Les sœurs restent utilisables car seul le segment échoué est remplacé","Toutes les routes échouent","La navigation se verrouille jusqu’à la réussite du réessai","Le layout se démonte globalement"],"correctIndex":0,"explanation":"La portée de frontière est précisément la promesse d’isolation pour les échecs au niveau route.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","layouts"]},
  {"id":901,"type":"theoretical","question":"Comment loading.tsx s’intègre-t-il à un layout de segment ?","options":["Il enveloppe le contenu de la page à l’intérieur du layout dans une frontière Suspense","Il remplace le layout pendant le chargement","Il se rend en dehors du layout racine","Il devient la page après la fin du chargement"],"correctIndex":0,"explanation":"L’imbrication à l’intérieur du layout est ce qui garde la coquille partagée montée pendant l’attente.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","layouts","streaming"]},
  {"id":902,"type":"theoretical","question":"Quand un secours de chargement est-il sauté car le contenu est déjà disponible ?","options":["Toujours à la première visite","Lorsque la charge de la route est en cache ou immédiatement prête, donc aucun état en attente ne survient","Uniquement en production","Uniquement pour les Client Components"],"correctIndex":1,"explanation":"Les secours s’affichent pendant un travail en attente ; des charges instantanées ne laissent rien à combler.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","caching"]},
  {"id":903,"type":"theoretical","question":"Quel fichier de chargement s’applique à une route profondément imbriquée avec plusieurs ancêtres en définissant un ?","options":["Toujours uniquement la racine","Tous empilés","Le fichier de chargement du segment le plus proche pour ce sous-arbre","Le premier par ordre alphabétique"],"correctIndex":2,"explanation":"La portée de segment choisit la frontière la plus proche, correspondant à la sémantique de hiérarchie des dossiers.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","routing"]},
  {"id":904,"type":"theoretical","question":"Qu’advient-il de l’URL pendant une navigation douce qui déclenche loading.tsx ?","options":["Elle reste sur l’ancienne page jusqu’à ce qu’elle soit prête","Elle est effacée jusqu’à la fin du chargement","Elle ne change qu’au rafraîchissement dur","Elle se met à jour immédiatement pendant que le nouveau segment affiche son secours"],"correctIndex":3,"explanation":"Les états de chargement instantànés couplent l’engagement de l’URL à un retour squelette pour une vitesse perçue.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","navigating"]},
  {"id":905,"type":"theoretical","question":"Pourquoi assortir les dimensions du squelette au contenu entrant ?","options":["Pour minimiser le décalage de mise en page lorsque le vrai contenu remplace le placeholder","Pour économiser de la bande passante","Pour déclencher le prefetching","Pour satisfaire le contraste d’accessibilité"],"correctIndex":0,"explanation":"Une géométrie stable garde le swap invisible en termes de layout.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","performance"]},
  {"id":906,"type":"theoretical","question":"loading.tsx gère-t-il les erreurs levées par la page ?","options":["Oui, il remplace error.tsx","Non, les erreurs se propagent séparément aux frontières d’erreur","Uniquement les erreurs réseau","Uniquement en développement"],"correctIndex":1,"explanation":"En attente et en échec sont des états distincts avec des conventions distinctes.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","error-handling"]},
  {"id":907,"type":"theoretical","question":"L’état de chargement peut-il faire partie d’une charge de route préchargée ?","options":["Non, le chargement n’a lieu qu’après les clics","Uniquement pour les exports statiques","Oui, les états de chargement instantanés peuvent arriver avec le prefetch pour la navigation douce","Uniquement dans le Pages Router"],"correctIndex":2,"explanation":"Précharger le secours est ce qui rend la navigation immédiate avant l’arrivée des données.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","linking"]},
  {"id":908,"type":"theoretical","question":"En quoi une frontière Suspense manuelle dans une page diffère-t-elle de loading.tsx ?","options":["C’est le mécanisme de streaming opposé","Elle ne peut pas rendre de secours","Elle ne fonctionne que côté client","Elle permet une granularité plus fine que tout le segment"],"correctIndex":3,"explanation":"Les frontières dans la page limitent les attentes à des sections individuelles plutôt qu’au segment feuille entier.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","streaming"]},
  {"id":909,"type":"theoretical","question":"Les fichiers de chargement de slots parallèles affectent-ils les slots frères ?","options":["Non, chaque slot se diffuse derrière sa propre frontière","Oui, tous les slots attendent ensemble","Seul le slot children peut charger","Les slots partagent un seul fichier de chargement"],"correctIndex":0,"explanation":"L’indépendance est l’objet des régions parallèles, y compris leurs états en attente.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","parallel-routes"]},
  {"id":910,"type":"theoretical","question":"Qu’est-ce qui reste interactif pendant l’affichage du loading.tsx d’un segment ?","options":["Rien sur la page","Les layouts partagés et la navigation autour du segment en attente","Uniquement le bouton retour du navigateur","La page en attente elle-même"],"correctIndex":1,"explanation":"Les ancêtres persistants qui restent vivants sont le bénéfice pratique du placement des frontières à l’intérieur des layouts.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","layouts"]},
  {"id":911,"type":"theoretical","question":"Quel not-found.tsx se rend pour un enfant sans correspondance sous un segment qui en définit un ?","options":["Toujours uniquement la racine","La frontière not-found la plus proche en remontant l’arbre de segments","Le fichier de chargement du segment","Aucun fichier ; le défaut du framework l’emporte toujours"],"correctIndex":1,"explanation":"Les frontières not-found remontent à la définition la plus proche, comme les frontières d’erreur.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","routing"]},
  {"id":912,"type":"theoretical","question":"Que se passe-t-il lorsqu’il n’existe aucun not-found.tsx racine personnalisé ?","options":["Une réponse 404 blanche","La page d’accueil se substitue","L’interface 404 par défaut du framework est servie","Les requêtes pendent"],"correctIndex":2,"explanation":"Un défaut respectable existe, et les fichiers personnalisés raffinent plutôt qu’ils n’activent le comportement.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found"]},
  {"id":913,"type":"theoretical","question":"Comment notFound() affecte-t-il le rendu ?","options":["Il renvoie un composant null","Il journalise un avertissement et continue","Il redirige vers l’accueil","Il lève un signal qui rend la frontière not-found la plus proche avec un 404"],"correctIndex":3,"explanation":"Comme redirect, notFound est un contrôle de flux que le framework convertit en réponse not-found.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","error-handling"]},
  {"id":914,"type":"theoretical","question":"Quel statut HTTP un rendu not-found apparié porte-t-il normalement ?","options":["404","200","500","302"],"correctIndex":0,"explanation":"Les ressources manquantes sont des erreurs clientes, donc le statut correspond à la sémantique pour les crawlers et les clients.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found"]},
  {"id":915,"type":"theoretical","question":"Comment les layouts se relient-ils au rendu du not-found.tsx d’un segment ?","options":["Not-found remplace globalement tous les layouts","Il se rend à l’intérieur des layouts ancêtres comme les autres contenus de segment","Les layouts sont interdits autour des 404","Seul le layout racine survit toujours"],"correctIndex":1,"explanation":"Le rendu à la frontière la plus proche préserve la coquille environnante sauf si la variante racine/globale la remplace.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","layouts"]},
  {"id":916,"type":"theoretical","question":"Pourquoi les blocs catch doivent-ils relancer les signaux notFound() ?","options":["Pour améliorer la journalisation","TypeScript l’exige","Avaler le signal rendrait une page de succès cassée au lieu du 404","Les signaux expirent après les catches"],"correctIndex":2,"explanation":"Les exceptions de contrôle de flux sont le mécanisme, donc les catches génériques doivent les laisser passer.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","error-handling"]},
  {"id":917,"type":"theoretical","question":"Comment une ressource manquante dans un Route Handler devrait-elle être signalée ?","options":["Appeler notFound() pour rendre du HTML","Rediriger vers la page /404","Lever vers error.tsx","Renvoyer une Response 404 avec le corps d’erreur de l’API"],"correctIndex":3,"explanation":"Les endpoints parlent directement HTTP ; les frontières HTML appartiennent au rendu de pages.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","route-handlers"]},
  {"id":918,"type":"theoretical","question":"À quoi sert global-not-found lorsqu’il est activé expérimentalement ?","options":["Gérer des requêtes sans aucune route correspondante, hors des frontières de segment","Remplacer tous les fichiers not-found de segments","Styler les pages d’erreur","Désactiver les 404 par défaut"],"correctIndex":0,"explanation":"Des requêtes vraiment sans correspondance peuvent ne jamais entrer dans un segment d’application, donc un fichier global peut les posséder.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","configuration"]},
  {"id":919,"type":"theoretical","question":"Pourquoi appeler notFound() après un échec de recherche en base plutôt que rendre une interface vide ?","options":["Une interface vide est une erreur React","Il produit la sémantique 404 correcte et l’interface de frontière conçue","Les bases de données l’exigent","Il déclenche une régénération ISR"],"correctIndex":1,"explanation":"La correction du statut pour les utilisateurs et les crawlers est l’objet du signal.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","data-fetching"]},
  {"id":920,"type":"theoretical","question":"Comment la gestion 404 du Pages Router correspond-elle au not-found de l’App Router ?","options":["Nom et placement de fichier identiques","Aucun ne prend en charge la personnalisation","Pages utilise pages/404.tsx ; App utilise des frontières not-found de segment","App exige un fichier page 404.tsx"],"correctIndex":2,"explanation":"La convention a été renommée avec le modèle de routeur, d’un fichier de page à une frontière qui remonte.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","pages-router"]},
  {"id":921,"type":"theoretical","question":"Quel outil le guide de test Next.js recommande-t-il pour les flux navigateur de bout en bout ?","options":["Jest seul dans jsdom","Uniquement des tests de snapshot","Playwright pilotant un vrai navigateur contre l’application","curl dans un test unitaire"],"correctIndex":2,"explanation":"De vrais navigateurs exercent le routage, l’hydratation et le comportement réseau que jsdom approxime mal.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing"]},
  {"id":922,"type":"theoretical","question":"Quel environnement convient aux tests unitaires et de composants pour les composants Next.js ?","options":["Un cluster de navigateurs de production","Uniquement des appareils Playwright","Un serveur de fichiers statiques","Jest ou Vitest avec jsdom pour le code client dépendant du DOM"],"correctIndex":3,"explanation":"Des tests DOM simulés rapides couvrent la logique des composants, laissant la vérité navigateur à l’E2E.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","client-components"]},
  {"id":923,"type":"theoretical","question":"Pourquoi exécuter un test d’intégration d’un Route Handler dans un environnement Node ?","options":["Node correspond au runtime serveur tel que les API fetch et headers","Les handlers exigent le DOM du navigateur","Vitest exige jsdom toujours","Les handlers rendent React"],"correctIndex":0,"explanation":"Correspondre à l’environnement d’exécution évite de simuler précisément les API testées.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","route-handlers"]},
  {"id":924,"type":"theoretical","question":"Que faut-il simuler pour tester unitairement un composant utilisant les hooks next/navigation ?","options":["L’historique du navigateur manuellement","Les hooks du module next/navigation tels que usePathname","La base de données serveur","Les appareils Playwright"],"correctIndex":1,"explanation":"Les hooks lisent le contexte du routeur absent dans des rendus isolés, donc les tests simulent le module.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","navigating"]},
  {"id":925,"type":"theoretical","question":"Pourquoi les Server Components async sont-ils malaisés dans de simples tests de composants ?","options":["Ils ne peuvent pas rendre de texte","Les bibliothèques de test interdisent l’async","Ils exécutent du code de données serveur et un contexte framework que jsdom n’a pas","Playwright est exigé par React"],"correctIndex":2,"explanation":"Les Server Components impliquent un runtime Next, poussant de nombreux cas vers des tests d’intégration ou E2E.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","server-components"]},
  {"id":926,"type":"theoretical","question":"Qu’automatise la configuration webServer de Playwright ?","options":["La vérification de types","L’optimisation d’images","Exclusivement les migrations de base de données","Démarrer le serveur de l’application avant les tests et le réutiliser localement"],"correctIndex":3,"explanation":"La gestion du cycle de vie garde les suites hermétiques sans surveillance manuelle du serveur en CI.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","deployment"]},
  {"id":927,"type":"theoretical","question":"Pourquoi préférer build plus start à dev pour les suites E2E ?","options":["Le mode production correspond au comportement de cache, de rendu et de rigueur déployé","Les serveurs dev ne peuvent pas servir de pages","Playwright ne prend en charge que la production","Le mode dev désactive JavaScript"],"correctIndex":0,"explanation":"Les différences entre dev et prod peuvent cacher ou inventer des échecs, donc l’E2E devrait refléter le déploiement.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","deployment"]},
  {"id":928,"type":"theoretical","question":"Comment isoler les données de test entre cas E2E ?","options":["Partager un seul compte mutable entre tests parallèles","Amorcer de nouvelles fixtures ou réinitialiser l’état par test ou worker","Utiliser des données de production en lecture seule","Désactiver toutes les assertions sur les données"],"correctIndex":1,"explanation":"Un état mutable partagé crée des flakes dépendants de l’ordre qui érodent la confiance dans la suite.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing"]},
  {"id":929,"type":"theoretical","question":"Où s’inscrit l’audit d’accessibilité dans une stratégie de test Next.js ?","options":["Uniquement une revue manuelle","Il ne peut pas du tout être automatisé","Des tests de composants et de navigateur avec des outils tels que des assertions axe","Uniquement Lighthouse après déploiement"],"correctIndex":2,"explanation":"Les audits automatisés interceptent tôt des classes de violations, complétant la revue assistive manuelle.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","performance"]},
  {"id":930,"type":"theoretical","question":"Que change NODE_ENV=test pour le chargement de variables dans les suites de test ?","options":["Les fichiers de production l’emportent toujours","Les variables NEXT_PUBLIC_ cessent de fonctionner","Les tests s’exécutent dans les navigateurs","Les fichiers .env.test participent avec une priorité propre aux tests"],"correctIndex":3,"explanation":"Les fichiers dotenv propres à l’environnement donnent aux suites leur propre couche de configuration.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","environment-variables"]},
  {"id":931,"type":"theoretical","question":"Quelle cible de déploiement prend en charge l’ensemble complet des fonctionnalités Next.js ?","options":["Tout hôte de fichiers statiques","Uniquement un cache edge CDN","Uniquement le stockage navigateur","Un serveur ou une plateforme capable de Node.js exécutant le serveur de production"],"correctIndex":3,"explanation":"Les Server Actions, l’ISR et les routes dynamiques exigent un runtime, ce que l’hébergement statique ne peut pas fournir.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment"]},
  {"id":932,"type":"theoretical","question":"Que produit output: \"standalone\" ?","options":["Un bundle serveur minimal tracé avec seuls les fichiers nécessaires et une entrée server.js","Un zip de l’arbre source","Uniquement du HTML statique","Une image Docker automatiquement"],"correctIndex":0,"explanation":"Le traçage réduit l’artefact d’exécution à ce que le serveur de production exige réellement.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","next-config"]},
  {"id":933,"type":"theoretical","question":"En plus de la sortie standalone, quels dossiers copier souvent dans une image conteneur ?","options":["Uniquement node_modules",".next/static et public pour les ressources que le serveur tracé ne bundle pas","Les sources src/app","Les tests et fixtures"],"correctIndex":1,"explanation":"Le traçage standalone couvre les fichiers serveur, tandis que les ressources statiques et fichiers public voyagent séparément.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","project-structure"]},
  {"id":934,"type":"theoretical","question":"Où les secrets de production devraient-ils vivre pour un serveur Node déployé ?","options":["Un .env.production commité dans le dépôt","Des variables NEXT_PUBLIC_","Des variables d’environnement de la plateforme ou un gestionnaire de secrets injectés à l’exécution","Dans les ressources public"],"correctIndex":2,"explanation":"L’injection à l’exécution garde les secrets hors des artefacts et permet la rotation sans reconstructions.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","environment-variables"]},
  {"id":935,"type":"theoretical","question":"Quand un serveur personnalisé se justifie-t-il plutôt que next start ?","options":["Toujours, pour les déploiements standard","Jamais en aucune circonstance","Uniquement pour les exports statiques","Lorsqu’il faut intégrer des serveurs HTTP existants ou des piles middleware que Next ne peut pas exprimer"],"correctIndex":3,"explanation":"Les serveurs personnalisés échangent des commodités du framework contre une intégration d’écosystème dans des configurations vraiment hybrides.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment"]},
  {"id":936,"type":"theoretical","question":"Pourquoi les ressources hachées _next/static conviennent-elles à un cache immuable ?","options":["Les noms de fichiers hachés par contenu changent dès que les octets changent, donc les anciennes URL peuvent être mises en cache pour toujours en sûreté","Leurs URL ne changent jamais lorsque le contenu change","Les CDN les ignorent","Les navigateurs ne peuvent pas mettre en cache du JS"],"correctIndex":0,"explanation":"L’immuabilité est sûre précisément parce qu’un nouveau build émet de nouvelles URL pour les chunks modifiés.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","caching","performance"]},
  {"id":937,"type":"theoretical","question":"Comment configurer une application servie sous /portal derrière un proxy ?","options":["En renommant manuellement les routes","Avec basePath \"/portal\" pour que liens et ressources incluent le préfixe","En déplaçant les fichiers dans un dossier portal","Le proxy retire automatiquement les préfixes sans configuration"],"correctIndex":1,"explanation":"Le préfixage de chemin au niveau framework garde les URL générées cohérentes derrière le proxy de montage.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","configuration"]},
  {"id":938,"type":"theoretical","question":"Que donne un endpoint de santé aux répartiteurs de charge dans un déploiement ?","options":["Des builds plus rapides","L’optimisation d’images","Une route bon marché pour sonder la préparation sans rendre de pages lourdes","Des garanties de mise à l’échelle automatique"],"correctIndex":2,"explanation":"Des sondes légères séparent la vivacité du processus du coût complet de rendu de page.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","route-handlers"]},
  {"id":939,"type":"theoretical","question":"À quoi output: \"export\" renonce-t-il au bénéfice de l’hébergement statique ?","options":["À la génération statique elle-même","À la prise en charge TypeScript","Aux Client Components","Aux fonctionnalités uniquement serveur telles que les Route Handlers, la régénération ISR et les Server Actions"],"correctIndex":3,"explanation":"Choisir un hôte de fichiers, c’est choisir de renoncer à chaque capacité serveur au moment de la requête.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","static-generation"]},
  {"id":940,"type":"theoretical","question":"Pourquoi les builds de production sont-ils traités comme des artefacts immuables dans les déploiements ?","options":["Pour qu’un build connu bon puisse être redéployé ou restauré exactement","Pour ralentir les restaurations","Parce que .next doit être édité en direct","Pour éviter les variables d’environnement"],"correctIndex":0,"explanation":"L’immuabilité d’artefact rend les versions reproductibles et les restaurations un changement de pointeur, pas une reconstruction.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment"]},
  {"id":941,"type":"theoretical","question":"Comment Next.js répartit-il la livraison JavaScript entre les routes ?","options":["Le découpage automatique par route livre uniquement les chunks nécessaires à une page","Un bundle géant sert chaque route","Tout le code est intégré dans le HTML","Les bundles sont téléchargés depuis des CDN par nom"],"correctIndex":0,"explanation":"Le découpage par route garde les charges initiales proportionnées à la surface visitée.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance"]},
  {"id":942,"type":"theoretical","question":"Que permet next/dynamic pour un composant lourd sous la ligne de flottaison ?","options":["Il le rend deux fois côté serveur","Il charge son chunk paresseusement lorsque nécessaire plutôt que dans le bundle initial","Il en retire TypeScript","Il le convertit pour toujours en HTML statique"],"correctIndex":1,"explanation":"Des chunks différés échangent un fetch ultérieur contre un chemin critique plus léger.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","client-components"]},
  {"id":943,"type":"theoretical","question":"Pourquoi déplacer un widget lourd en données vers un Server Component améliore-t-il les performances clientes ?","options":["Le code serveur est plus rapide à exécuter dans les navigateurs","Il désactive globalement l’hydratation","Ses lourdes dépendances n’entrent jamais dans le bundle client","Il met en cache dans localStorage"],"correctIndex":2,"explanation":"L’exclusion du bundle est un gain direct de téléchargement et d’analyse pour les pages interactives.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","server-components"]},
  {"id":944,"type":"theoretical","question":"Que mesurent respectivement LCP, INP et CLS ?","options":["Type de grande peinture, paquets réseau, taille de cache","Conversion de connexion, installations, sessions","Nombre de bundles, routes, polices","Le temps de peinture du plus grand contenu, la réactivité d’interaction et l’importance du décalage de layout"],"correctIndex":3,"explanation":"Les trois vitaux correspondent aux expériences utilisateur de chargement, de réactivité et de stabilité visuelle.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance"]},
  {"id":945,"type":"theoretical","question":"Que révèle l’analyse de bundle qu’un coup d’œil aux imports ne peut pas ?","options":["Quelles dépendances réelles dominent les octets livrés après bundling","Uniquement le nombre de noms de fichiers","Les temps de réponse serveur","Les tailles de cookies"],"correctIndex":0,"explanation":"La composition mesurée des chunks cible les optimisations sur de vrais contributeurs de charge.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance"]},
  {"id":946,"type":"theoretical","question":"Pourquoi auditer les logs fetch serveur pendant un travail de performance ?","options":["Les logs remplacent le profiling","Ils exposent des appels non mis en cache et des cascades ralentissant le TTFB","Ils n’importent qu’en développement","Les fetchs n’affectent jamais les vitaux"],"correctIndex":1,"explanation":"La latence de rendu est souvent une orchestration réseau, visible dans les preuves au niveau fetch.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","data-fetching"]},
  {"id":947,"type":"theoretical","question":"Quel est le danger de marquer chaque image en priority ?","options":["Les images deviennent non optimisées","Le texte alternatif disparaît","La concurrence du preload peut affamer la vraie ressource LCP et les assets critiques","Les routes deviennent dynamiques"],"correctIndex":2,"explanation":"Priority est une revendication rare de bande passante précoce, pas un drapeau de qualité général.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","images"]},
  {"id":948,"type":"theoretical","question":"Quelles transformations intégrées réduisent les charges de production sans plugins supplémentaires ?","options":["Uniquement le CSS","Aucune n’existe","Uniquement un gzip manuel dans les handlers","La minification, la compression et les optimisations d’images/polices/scripts du framework"],"correctIndex":3,"explanation":"Les valeurs par défaut couvrent déjà les transformations courantes, donc l’effort appartient aux exceptions qu’elles manquent.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance"]},
  {"id":949,"type":"theoretical","question":"Comment optimizePackageImports aide-t-il les grosses bibliothèques d’icônes ou d’utilitaires ?","options":["Il réécrit les imports barrel vers des chemins directs pour un meilleur tree-shaking","Il télécharge les polices plus vite","Il désactive le bundling","Il met les routes en cache"],"correctIndex":0,"explanation":"La surcharge des fichiers barrel disparaît lorsque les imports se résolvent vers les modules exacts utilisés.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","next-config"]},
  {"id":950,"type":"theoretical","question":"Pourquoi mesurer les vitaux d’utilisateurs réels au-delà des exécutions Lighthouse en lab ?","options":["Les outils de lab sont interdits","Les données terrain capturent la diversité d’appareils, de réseaux et de caches que les labs manquent","Les métriques ne diffèrent que par la police","Les utilisateurs réels correspondent toujours aux profils bridés"],"correctIndex":1,"explanation":"La télémétrie de production valide si les gains de lab survivent aux conditions réelles.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance"]},
  {"id":951,"type":"practical","question":"Un travail CI exécute cette séquence exacte pour un clone neuf. Que doit-il se passer avant que le serveur puisse répondre aux requêtes ?\n\n```\nnpm ci\nnpm run build\nnpm run start\n```","options":["Rien d’autre ; start effectue aussi le build","Le build crée la sortie .next que start sert ensuite","Un scaffold create-next-app doit s’exécuter à nouveau","Le script start compile TypeScript à la demande"],"correctIndex":1,"explanation":"next start sert le build de production, donc il dépend de la sortie de l’étape next build précédente.","docUrl":"https://nextjs.org/docs/app/getting-started/installation","topics":["next-intro","deployment"]},
  {"id":952,"type":"practical","question":"Un développeur exécute `npx create-next-app@latest billing --typescript` dans un dossier vide. Qu’apparaît-il qu’un scaffold JavaScript simple ne créerait pas ?","options":["Un routeur uniquement pages sans dossier app","Un schéma de base de données pour la facturation","Un tsconfig.json et des fichiers de démarrage compatibles TypeScript","La sortie de production compilée dans .next"],"correctIndex":2,"explanation":"L’option fait entrer le modèle dans TypeScript, donc le projet inclut la configuration et les fichiers d’entrée typés nécessaires pour compiler les modules .ts et .tsx.","docUrl":"https://nextjs.org/docs/app/getting-started/installation","topics":["next-intro","typescript"]},
  {"id":953,"type":"practical","question":"Sur un nouvel ordinateur portable, `npx next --version` affiche une version, pourtant le projet n’a aucune dépendance next installée. Que dit la version affichée à l’équipe ?","options":["Elle prouve que les dépendances du projet sont installées","Elle est lue depuis package.json","Elle garantit que npm ci réussira","Elle peut venir d’un paquet récupéré et ne dit rien de ce projet"],"correctIndex":3,"explanation":"npx peut télécharger et exécuter un paquet à la volée, donc sa sortie ne vérifie pas que le projet lui-même déclare et installe next.","docUrl":"https://nextjs.org/docs/app/getting-started/installation","topics":["next-intro"]},
  {"id":954,"type":"practical","question":"Un projet ne contient que `app/page.tsx` renvoyant \"Storefront\" et aucun dossier pages. Après `npm run build`, quelle URL sert ce titre en production ?","options":["/","/page","/app","Aucune URL jusqu’à l’ajout d’un fichier de routeur"],"correctIndex":0,"explanation":"Le page.tsx racine dans le répertoire app définit le segment racine, donc il est servi au chemin racine du site.","docUrl":"https://nextjs.org/docs/app/getting-started/installation","topics":["next-intro","app-router"]},
  {"id":955,"type":"practical","question":"Un développeur démarre `npm run dev`, voit que le port 3000 est déjà utilisé par une ancienne prévisualisation, et Next.js propose un autre port. Qu’est-ce qui est vrai de la nouvelle session ?","options":["Elle échoue car un seul serveur dev peut exister","Elle sert le même code sur le port nouvellement choisi","Elle fusionne avec l’ancien processus de prévisualisation","Elle transmet silencieusement le trafic vers le port 3000"],"correctIndex":1,"explanation":"Chaque processus dev lie son propre port et surveille ses propres fichiers, donc la nouvelle instance est joignable au port affiché au démarrage.","docUrl":"https://nextjs.org/docs/app/getting-started/installation","topics":["next-intro"]},
  {"id":956,"type":"practical","question":"Un projet Vite React simple importe `Link` depuis \"next/link\" sans installer Next.js. Que se passe-t-il au démarrage du serveur dev ?","options":["Les composants Next.js fonctionnent dans tout bundler React","Vite télécharge Next.js automatiquement","La résolution de modules échoue car next/link n’est pas installé","L’import est ignoré et se rend comme un span"],"correctIndex":2,"explanation":"next/link est livré dans le paquet next, donc l’importer exige cette dépendance plutôt que d’être un composant React autonome.","docUrl":"https://nextjs.org/docs/app/getting-started/installation","topics":["next-intro","linking"]},
  {"id":957,"type":"practical","question":"Exécuter `npx create-next-app@latest shop` dans un dossier contenant déjà leur propre package.json demande confirmation. Pourquoi le scaffolder fait-il une pause ?","options":["Pour demander quel fournisseur d’hébergement utiliser pour déployer","Pour choisir un pilote de base de données","Parce que la télémétrie doit d’abord être activée","Parce qu’écraser des fichiers de projet existants pourrait détruire du travail"],"correctIndex":3,"explanation":"Le scaffolder vérifie les conflits et demande avant de fusionner, empêchant la perte accidentelle d’un projet existant.","docUrl":"https://nextjs.org/docs/app/getting-started/installation","topics":["next-intro"]},
  {"id":958,"type":"practical","question":"Un conteneur auto-hébergé démarre l’application avec `\"start\": \"next start\"` et la plateforme injecte PORT=8080. Comment le script start devrait-il être ajusté pour écouter là ?\n\n```\n{ \"scripts\": { \"start\": \"next start -p 8080\" } }\n```","options":["L’option -p définit le port du serveur de production à 8080","next start ignore les ports et utilise toujours 3000","La variable PORT doit être écrite dans next.config.js","Changer le script est inutile car 8080 est la valeur par défaut"],"correctIndex":0,"explanation":"L’option -p lie le serveur de production au port assigné par la plateforme pour que le trafic externe atteigne le processus.","docUrl":"https://nextjs.org/docs/app/getting-started/installation","topics":["next-intro","deployment"]},
  {"id":959,"type":"practical","question":"Un coéquipier clone le dépôt et exécute immédiatement `npm run start` sans builder. Le serveur refuse de servir des pages. Quel est le prérequis manquant ?","options":["Un fichier .env.production","Un `next build` réussi produisant le répertoire .next","Relancer create-next-app","Installer un binaire next global"],"correctIndex":1,"explanation":"next start attend une sortie de production compilée, qu’un clone neuf ne contient pas avant l’exécution de next build.","docUrl":"https://nextjs.org/docs/app/getting-started/installation","topics":["next-intro","deployment"]},
  {"id":960,"type":"practical","question":"Une commande de scaffold ajoute `--app` mais l’arbre généré contient toujours un dossier `pages` avec uniquement des routes `api`. Que signifie ce layout ?","options":["Le scaffold a échoué","Les fichiers Pages remplacent toujours l’App Router","Les pages de l’App Router sont primaires tandis que pages/api garde des endpoints d’API hérités","Les deux routeurs rendent activement la même page d’accueil"],"correctIndex":2,"explanation":"Une application peut héberger des routes d’API du Pages Router pendant la migration tandis que le rendu des pages vit dans le répertoire app, car les routeurs revendiquent des types de fichiers différents.","docUrl":"https://nextjs.org/docs/app/getting-started/installation","topics":["next-intro","app-router","api-routes"]},
  {"id":961,"type":"practical","question":"Cet arbre existe : app/dashboard/page.tsx et app/dashboard/components/Chart.tsx. Quelle URL Chart.tsx répond-il lui-même ?\n\n```\napp/dashboard/components/Chart.tsx  \"export default function Chart() { return <p>Chart</p>; }\"\n```","options":["/dashboard/components","/chart","Aucune ; il n’a pas de fichier page et est seulement importé","/dashboard/chart"],"correctIndex":2,"explanation":"Sans page dans ce dossier, le composant est du code co-localisé, joignable par import plutôt que par la barre d’URL.","docUrl":"https://nextjs.org/docs/app/getting-started/project-structure","topics":["project-structure","routing"]},
  {"id":962,"type":"practical","question":"Un développeur ajoute app/_internal/page.tsx en l’attendant à /internal. Quelle URL le framework sert-il pour lui ?","options":["/_internal","/internal","/internal/page","Aucune, car les dossiers à trait de soulignement sont exclus du routage"],"correctIndex":3,"explanation":"Le préfixe trait de soulignement exclut le dossier du routage, donc le fichier page à l’intérieur n’est jamais apparié comme route publique.","docUrl":"https://nextjs.org/docs/app/getting-started/project-structure","topics":["project-structure","routing"]},
  {"id":963,"type":"practical","question":"Étant donné src/app/page.tsx, src/components/Nav.tsx et src/lib/format.ts, quel fichier crée la route d’accueil ?","options":["src/app/page.tsx","src/components/Nav.tsx","src/lib/format.ts","Les trois fichiers ensemble"],"correctIndex":0,"explanation":"Seul le fichier page dans le segment racine app définit une route ; les autres modules sont des blocs importés.","docUrl":"https://nextjs.org/docs/app/getting-started/project-structure","topics":["project-structure"]},
  {"id":964,"type":"practical","question":"Un projet a src/app/manifest.ts exportant un nom et des icônes. Que comprend prévisiblement la visite du site ?","options":["Un robots.txt bloquant tous les crawlers","Un manifeste d’application web lié généré depuis ce fichier de convention","Un enregistrement de service worker","Rien, car les manifestes doivent vivre dans public"],"correctIndex":1,"explanation":"La convention de manifeste émet la réponse manifeste et ajoute sa balise link, donc aucun fichier public manuel ni entrée head n’est nécessaire.","docUrl":"https://nextjs.org/docs/app/getting-started/project-structure","topics":["project-structure","metadata"]},
  {"id":965,"type":"practical","question":"app/blog/opengraph-image.tsx rend une image de carte. Quelle URL sert l’image sociale générée pour une page de blog ?","options":["/blog/opengraph-image.png toujours","/opengraph-image","Une URL dérivée de la convention de segment opengraph-image","L’URL de page du segment avec ?og=1"],"correctIndex":2,"explanation":"La convention génère l’image pour son segment et les balises meta la référencent, donc le partage résout l’asset généré.","docUrl":"https://nextjs.org/docs/app/getting-started/project-structure","topics":["project-structure","metadata"]},
  {"id":966,"type":"practical","question":"Un projet avec répertoire src place proxy.ts dans src/app. Les requêtes ne montrent aucune logique proxy en cours. Qu’est-ce qui cloche ?","options":["proxy.ts doit exporter un composant par défaut","Le proxy doit aussi vivre dans public","Les matchers sont requis avant qu’un proxy ne s’exécute","Il doit se situer à la racine src à côté de app, pas dans un segment de route"],"correctIndex":3,"explanation":"La découverte cherche le proxy à la racine du projet ou de src, donc une copie enterrée dans un segment est ignorée.","docUrl":"https://nextjs.org/docs/app/getting-started/project-structure","topics":["project-structure","middleware"]},
  {"id":967,"type":"practical","question":"Cet import est utilisé dans une page :\n\n```\n\nimport hero from \"../assets/hero.png\"\n\n```\n\nOù hero.png vit-il par rapport à un fichier public ?","options":["Dans l’arbre source, traité et importé comme asset de module","Dans public, servi à /hero.png","Sur un CDN distant configuré dans next.config.js","Dans .next après la première requête"],"correctIndex":0,"explanation":"Les assets importés traversent le bundler, qui peut émettre des fichiers hachés et inférer les dimensions plutôt que de servir un chemin fixe.","docUrl":"https://nextjs.org/docs/app/getting-started/project-structure","topics":["project-structure","images"]},
  {"id":968,"type":"practical","question":"Un crash du layout racine doit toujours afficher une interface de secours. Quel emplacement de fichier ajouté peut l’intercepter, sachant qu’il rend son propre html et body ?\n\n```\napp/global-error.tsx\n```","options":["public/global-error.html","app/global-error.tsx au segment racine","app/dashboard/global-error.tsx","src/global-error.tsx hors app"],"correctIndex":1,"explanation":"Seul le fichier d’erreur globale à la racine de app remplace le layout racine en échec, ce qui explique qu’il fournisse ses propres balises de document.","docUrl":"https://nextjs.org/docs/app/getting-started/project-structure","topics":["project-structure","error-handling"]},
  {"id":969,"type":"practical","question":"Lequel de ces fichiers crée une URL routable dans cet arbre ?\n\n```\napp/reports/route.ts\napp/reports/ExportButton.tsx\napp/reports/page.tsx\napp/reports/format.ts\n```","options":["ExportButton.tsx et format.ts","route.ts uniquement","page.tsx et route.ts, mais les règles de conflit de segment rendent la paire inutilisable ensemble","Aucun d’eux"],"correctIndex":2,"explanation":"page et route sont les conventions créatrices de routes, et les avoir tous deux dans un segment est invalide, tandis que le composant et l’helper sont de simples modules importés.","docUrl":"https://nextjs.org/docs/app/getting-started/project-structure","topics":["project-structure","routing"]},
  {"id":970,"type":"practical","question":"Un développeur déplace le dossier app de la racine dans src (`src/app`) et supprime l’ancien dossier app vide. Qu’est-ce qui change pour les routes existantes ?","options":["Chaque URL gagne un préfixe /src","Tous les fichiers page doivent être réécrits","Le dossier public doit déménager dans src","Rien ; le framework détecte src/app comme la même racine de routeur"],"correctIndex":3,"explanation":"Next.js vérifie les deux emplacements pour le répertoire app, et la racine choisie n’est toujours pas un segment d’URL.","docUrl":"https://nextjs.org/docs/app/getting-started/project-structure","topics":["project-structure"]},
  {"id":971,"type":"practical","question":"Pour /account/settings, qu’enveloppe le titre de la page dans l’ordre ?\n\n```\napp/layout.tsx        renders <div>Root {children}</div>\napp/account/layout.tsx renders <div>Account {children}</div>\napp/account/settings/page.tsx renders <h1>Settings</h1>\n```","options":["Root dans Account dans Settings","Account uniquement, car les layouts imbriqués remplacent les parents","Settings uniquement ; les layouts se situent à côté des pages","Settings dans Account dans Root"],"correctIndex":3,"explanation":"Les layouts s’imbriquent de la racine à la feuille, donc chaque parent enveloppe les children rendus du segment en dessous.","docUrl":"https://nextjs.org/docs/app","topics":["app-router","layouts"]},
  {"id":972,"type":"practical","question":"Un compteur vit dans le composant de page feuille. L’utilisateur l’incrémente, puis navigue en douceur vers une page sœur et revient via l’historique du navigateur. Quelle valeur l’accueille au retour ?","options":["Un montage neuf, car quitter démonte la page","La valeur incrémentée, car les pages gardent l’état dans l’historique","Une erreur, car la navigation retour est désactivée","La valeur du compteur du layout partagé"],"correctIndex":0,"explanation":"Les pages se démontent en quittant leur segment, contrairement aux layouts partagés, donc l’état du composant feuille se réinitialise à la navigation.","docUrl":"https://nextjs.org/docs/app","topics":["app-router","navigating"]},
  {"id":973,"type":"practical","question":"Deux groupes de premier niveau définissent chacun un layout racine, l’un avec un en-tête marketing. Une visite à /pricing affiche la coquille marketing. Quelle structure l’explique ?","options":["app/pricing/layout.tsx agit comme deuxième layout racine","app/(site)/layout.tsx fournit le layout racine pour le segment pricing","Le layout marketing est importé par la page","L’ordre alphabétique a choisi le layout d’en-tête"],"correctIndex":1,"explanation":"Les groupes de routes partitionnent l’espace d’URL, donc le groupe contenant pricing fournit son propre layout racine et sa coquille.","docUrl":"https://nextjs.org/docs/app","topics":["app-router","route-groups","layouts"]},
  {"id":974,"type":"practical","question":"Pendant la navigation vers une lente page /reports, l’URL de destination se met à jour immédiatement et un squelette de reports/loading.tsx apparaît. Qu’est resté à l’écran ?","options":["Toute l’ancienne page s’est figée sans navigation","L’ancienne page a été remplacée par un document blanc","Les layouts partagés sont restés interactifs pendant la diffusion du nouveau segment","Seule la coquille du navigateur s’est mise à jour"],"correctIndex":2,"explanation":"Les états de chargement instantànés plus le rendu partiel gardent l’interface partagée montée, donc le retour est immédiat même si le segment feuille est en attente.","docUrl":"https://nextjs.org/docs/app","topics":["app-router","loading-ui","streaming"]},
  {"id":975,"type":"practical","question":"app/billing/page.tsx lève une erreur pendant le rendu et app/billing/error.tsx existe à côté. Que voit le visiteur, et qu’est-ce qui reste utilisable ?","options":["La page not-found globale ; la navigation cesse de fonctionner","Une page blanche, car les erreurs échappent aux segments","La page d’accueil marketing","L’interface d’erreur billing à la place de ce segment, tandis que les layouts externes se rendent toujours"],"correctIndex":3,"explanation":"Une frontière d’erreur limitée au segment remplace uniquement ce sous-arbre, donc les layouts environnants et les routes sans rapport restent disponibles.","docUrl":"https://nextjs.org/docs/app","topics":["app-router","error-handling"]},
  {"id":976,"type":"practical","question":"Une requête frappe app/api/stock/route.ts exportant GET. Quel comportement le distingue d’une page dans le même style de dossier ?","options":["Il renvoie une réponse HTTP directement sans enveloppe de layout","Il rend du JSX dans le layout racine","Il doit être importé par un Client Component","Il ne peut répondre qu’aux navigations du navigateur"],"correctIndex":0,"explanation":"Les Route Handlers contournent entièrement le rendu de page, renvoyant des réponses telles que du JSON directement à l’appelant.","docUrl":"https://nextjs.org/docs/app","topics":["app-router","route-handlers"]},
  {"id":977,"type":"practical","question":"Un Server Component enfant async dans app/profile/page.tsx attend une lente requête pendant que l’en-tête de la page est statique. Avec une frontière Suspense autour de l’enfant, qu’est-ce qui est envoyé en premier ?","options":["Rien jusqu’à la fin de la requête","L’en-tête et le secours, puis le profil lorsque prêt","Une page d’erreur pour toute la route","L’enfant sans son en-tête"],"correctIndex":1,"explanation":"Le streaming envoie la coquille immédiatement et échange plus tard la section suspendue, ce qui explique l’importance du placement de la frontière.","docUrl":"https://nextjs.org/docs/app","topics":["app-router","streaming","server-components"]},
  {"id":978,"type":"practical","question":"Pour /teams/alpha/members/7, quels params cette page reçoit-elle ?\n\n```\napp/teams/[team]/members/[member]/page.tsx\nexport default async function Page({ params }) {\n  const p = await params;\n  return <p>{p.team}-{p.member}</p>;\n}\n```","options":["{ slug: \"alpha/members/7\" }","{ team: \"members\", member: \"7\" }","{ team: \"alpha\", member: \"7\" }","{ id: \"7\" }"],"correctIndex":2,"explanation":"Chaque dossier entre crochets capture son propre segment par nom, donc les segments dynamiques imbriqués arrivent comme propriétés params séparées.","docUrl":"https://nextjs.org/docs/app","topics":["app-router","dynamic-routes"]},
  {"id":979,"type":"practical","question":"Une navigation douce depuis /feed ouvre /feed/photo/9 comme modale via un dossier d’interception, puis l’utilisateur fait un rechargement dur. Qu’est-ce qui change ?","options":["La modale reste car l’URL est inchangée","Le flux disparaît et un 404 s’affiche","Le routage retombe sur le Pages Router","La page photo complète se rend à /feed/photo/9 au lieu de l’overlay"],"correctIndex":3,"explanation":"L’interception dépend du contexte de navigation douce ; un chargement dur résout la route canonique directement.","docUrl":"https://nextjs.org/docs/app","topics":["app-router","intercepting-routes"]},
  {"id":980,"type":"practical","question":"app/docs/layout.tsx est un Client Component utilisant useState pour une barre latérale, enveloppant app/docs/a/page.tsx. Naviguer de /docs/a à /docs/b fait quoi à l’état de la barre latérale ?","options":["Le préserve, car le layout partagé reste monté","Le réinitialise, car les layouts se remontent par page enfant","Lève une erreur car l’état client est interdit dans les layouts","Le copie dans le nouveau composant de page"],"correctIndex":0,"explanation":"Les layouts partagés persistent entre navigations enfants, ce qui explique précisément que la coquille interactive y appartienne plutôt qu’aux pages feuilles.","docUrl":"https://nextjs.org/docs/app","topics":["app-router","client-components","layouts"]},
  {"id":981,"type":"practical","question":"Pour une visite à /posts/42, que rend ce composant à son premier passage client ?\n\n```\nimport { useRouter } from \"next/router\";\nexport default function Post() {\n  const router = useRouter();\n  if (router.isFallback) return <p>Loading…</p>;\n  return <p>Post {router.query.slug}</p>;\n}\n```","options":["Le texte de secours pendant que router.query n’est pas encore rempli pour une page fallback","Post 42 immédiatement dans tous les cas","Une page 404 car query est vide","undefined depuis le serveur à chaque fois"],"correctIndex":0,"explanation":"Pendant le rendu fallback, les params de route sont intentionnellement absents, donc vérifier isFallback donne à l’interface une branche de chargement définie.","docUrl":"https://nextjs.org/docs/pages","topics":["pages-router","dynamic-routes","loading-ui"]},
  {"id":982,"type":"practical","question":"getStaticPaths renvoie fallback: true et ne pré-rend que le slug \"shoes\". Une première requête pour /products/hats reçoit quoi ?","options":["Un 404 immédiat car hats n’a pas été énuméré","Une coquille de secours, puis la page générée une fois les props terminées","Une redirection vers /products/shoes","La page shoes sous l’URL hats"],"correctIndex":1,"explanation":"fallback true sert immédiatement l’état de secours et génère la page manquante à la demande pour les requêtes suivantes.","docUrl":"https://nextjs.org/docs/pages","topics":["pages-router","static-generation"]},
  {"id":983,"type":"practical","question":"Cette méthode de données s’exécute pour le slug \"gone\" :\n\n```\nexport async function getStaticProps({ params }) {\n  const item = await db.find(params.slug);\n  if (!item) return { notFound: true };\n  return { props: { item } };\n}\n```\n\nQue produit /gone ?","options":["Une page avec item undefined","Une redirection vers la page d’accueil","La page 404 personnalisée avec un statut 404","Uniquement une erreur de build"],"correctIndex":2,"explanation":"Renvoyer notFound depuis la méthode de données déclenche la convention 404 au lieu de rendre la page avec des props manquantes.","docUrl":"https://nextjs.org/docs/pages","topics":["pages-router","not-found"]},
  {"id":984,"type":"practical","question":"Une implémentation getServerSideProps renvoie une redirection vers /login lorsqu’aucun cookie de session n’existe. Que reçoit une requête non authentifiée ?","options":["La page rendue avec des props vides","Une navigation Link côté client après l’hydratation","Une réponse 200 avec un bandeau d’avertissement","Une réponse de redirection avant tout HTML de page rendu"],"correctIndex":3,"explanation":"Les méthodes de données serveur peuvent court-circuiter avec une destination de redirection, donc les pages protégées n’envoient jamais leur HTML aux visiteurs anonymes.","docUrl":"https://nextjs.org/docs/pages","topics":["pages-router","redirects-rewrites"]},
  {"id":985,"type":"practical","question":"Dans _app, le composant étalle pageProps sur Component. D’où un titre récupéré par getStaticProps a-t-il voyagé ?","options":["Depuis le résultat de la méthode de données, via pageProps, dans le composant de page","Depuis une variable globale window définie par le routeur","Depuis la chaîne de requête d’URL","Depuis des propriétés CSS personnalisées"],"correctIndex":0,"explanation":"Les méthodes de données renvoient des props que _app transmet, ce qui est la tuyauterie livrant les valeurs récupérées côté serveur à la page rendue.","docUrl":"https://nextjs.org/docs/pages","topics":["pages-router","data-fetching"]},
  {"id":986,"type":"practical","question":"pages/api/users/[id].ts lit quelle valeur pour GET /api/users/7 ?\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ id: req.query.id });\n}\n```","options":["undefined, car les routes d’API n’ont pas de params","\"7\", depuis le segment dynamique fusionné dans req.query","Le chemin complet \"/api/users/7\"","Un nombre 7 analysé depuis l’URL"],"correctIndex":1,"explanation":"Dans une route d’API, les segments dynamiques de nom de fichier ressortent dans req.query comme chaînes aux côtés de tout vrai paramètre de requête.","docUrl":"https://nextjs.org/docs/pages","topics":["pages-router","api-routes"]},
  {"id":987,"type":"practical","question":"Un projet Pages Router ajoute pages/404.tsx avec un lien vers l’accueil. Quelles requêtes la rendent ?","options":["Chaque page dont le composant lève une erreur","Uniquement les routes d’API avec de mauvaises méthodes","Uniquement les URL sans route de page correspondante","Toutes les navigations, y compris les pages valides"],"correctIndex":2,"explanation":"La page 404 est réservée aux chemins sans correspondance, distincte de la gestion d’erreurs pour les pages qui correspondent.","docUrl":"https://nextjs.org/docs/pages","topics":["pages-router","not-found"]},
  {"id":988,"type":"practical","question":"Un composant du Pages Router s’abonne à routeChangeStart pour afficher une barre de progression. Quand le handler se déclenche-t-il ?","options":["Uniquement après la fin de l’hydratation de la nouvelle page","Au moment du build pour chaque page statique","Jamais ; les événements du routeur sont propres à l’App Router","Lorsqu’une navigation cliente commence, avant le rendu de la destination"],"correctIndex":3,"explanation":"Les événements du routeur enveloppent le cycle de vie de navigation dans le Pages Router, donc les chargeurs s’attachent avant que le contenu de destination ne remplace la page courante.","docUrl":"https://nextjs.org/docs/pages","topics":["pages-router","navigating"]},
  {"id":989,"type":"practical","question":"Ce Link utilise un href objet dans une page du Pages Router. Quelle URL est produite ?\n\n```\nimport Link from \"next/link\";\n<Link href={{ pathname: \"/blog/[slug]\", query: { slug: \"hello\" } }}>Read</Link>\n```","options":["/blog/hello","/blog/[slug]?slug=hello","/hello","/blog?slug=hello"],"correctIndex":0,"explanation":"Les valeurs de requête remplissent les segments entre crochets du motif pathname, donnant l’URL de blog concrète.","docUrl":"https://nextjs.org/docs/pages","topics":["pages-router","linking"]},
  {"id":990,"type":"practical","question":"getStaticPaths utilise fallback: \"blocking\" pour /guides/intro, qui n’a pas été pré-rendu. Qu’éprouve le premier visiteur ?","options":["L’interface de chargement de secours, puis un swap client","Un temps d’attente pendant la génération de la page, puis la page terminée dans la même réponse","Un 404 instantané pour toujours","Une redirection vers l’index des guides"],"correctIndex":1,"explanation":"Le fallback bloquant retient la réponse jusqu’à la fin de la génération, échangeant la latence de première visite contre le fait de ne jamais afficher un placeholder.","docUrl":"https://nextjs.org/docs/pages","topics":["pages-router","static-generation"]},
  {"id":991,"type":"practical","question":"Pendant que `next start` s’exécute, un développeur édite poweredByHeader à false et recharge. Que doit-il se passer pour que le changement apparaisse ?","options":["Rien ; la production lit la configuration par requête","Redémarrer le serveur de production pour qu’il recharge la configuration","Reconstruire chaque composant de page","Vider uniquement le cache du navigateur"],"correctIndex":1,"explanation":"Le serveur en cours d’exécution a chargé sa configuration au démarrage, donc seul un redémarrage prend la nouvelle valeur.","docUrl":"https://nextjs.org/docs/app/api-reference/config","topics":["configuration"]},
  {"id":992,"type":"practical","question":"Cette fonction de configuration s’exécute avec BASE_PATH=/portal dans le shell. Quel chemin de base le serveur utilise-t-il ?\n\n```\nmodule.exports = async () => {\n  return { basePath: process.env.BASE_PATH || \"\" };\n};\n```","options":["Un chemin de base vide, car les variables d’environnement sont indisponibles","process.env.BASE_PATH littéralement","/portal, lu depuis l’environnement serveur au moment du chargement","/undefined"],"correctIndex":2,"explanation":"La configuration async s’exécute dans Node.js et lit l’environnement avant de renvoyer les options, donc le serveur adopte /portal.","docUrl":"https://nextjs.org/docs/app/api-reference/config","topics":["configuration","environment-variables"]},
  {"id":993,"type":"practical","question":"Un fichier de configuration contient une erreur de syntaxe de virgule finale. `next build` s’arrête. Où appartient l’échec ?","options":["Dans le bundle navigateur","Uniquement dans la première navigation cliente","Dans l’optimisation d’images","Au moment du chargement de la configuration, avant que la compilation ne procède"],"correctIndex":3,"explanation":"Next.js évalue d’abord le module de configuration, donc les erreurs d’analyse avortent immédiatement la commande.","docUrl":"https://nextjs.org/docs/app/api-reference/config","topics":["configuration"]},
  {"id":994,"type":"practical","question":"Avec distDir défini à \"build-output\", où `next build` écrit-il ses fichiers générés ?","options":["build-output au lieu du dossier .next par défaut",".next, inchangé","public/build-output pour le service","dist par convention du nom de l’option"],"correctIndex":0,"explanation":"distDir relocalise les artefacts de build, et les scripts de déploiement doivent ensuite chercher dans le dossier renommé.","docUrl":"https://nextjs.org/docs/app/api-reference/config","topics":["configuration","deployment"]},
  {"id":995,"type":"practical","question":"Un projet définit pageExtensions à [\"tsx\", \"mdx\"] et ajoute app/guide/page.mdx. Qu’est-ce qui devient routable ?","options":["Rien, car MDX n’est pas une page","Le fichier MDX comme page /guide, puisque son extension est maintenant reconnue","Uniquement les fichiers .tsx quel que soit le paramètre","Une route à /guide/page.mdx"],"correctIndex":1,"explanation":"Le routeur scanne les extensions configurées, donc enregistrer mdx transforme le fichier de contenu en page.","docUrl":"https://nextjs.org/docs/app/api-reference/config","topics":["configuration","routing"]},
  {"id":996,"type":"practical","question":"compress: false est défini derrière un CDN qui gzip déjà les réponses. Qu’est-ce qui change ?","options":["JavaScript n’est plus minifié","Les images cessent d’être optimisées","Next.js cesse de gzip car le proxy possède la compression","Les pages deviennent dynamiques"],"correctIndex":2,"explanation":"L’option désactive uniquement la compression de réponse de Next.js, évitant un double travail lorsque l’edge compresse déjà.","docUrl":"https://nextjs.org/docs/app/api-reference/config","topics":["configuration","performance"]},
  {"id":997,"type":"practical","question":"headers() renvoie une entrée Cache-Control pour /api/version. Un GET vers ce chemin reçoit quoi ?","options":["Une redirection vers /api/version avec l’en-tête","Uniquement l’en-tête et aucun corps","L’en-tête uniquement en mode développement","L’en-tête de réponse configuré aux côtés du corps du handler"],"correctIndex":3,"explanation":"Les en-têtes de configuration sont attachés aux réponses correspondantes avant leur arrivée au client, complétant ce que le handler renvoie.","docUrl":"https://nextjs.org/docs/app/api-reference/config","topics":["configuration","headers"]},
  {"id":998,"type":"practical","question":"La fonction de configuration vérifie\n\n```\nphase === PHASE_DEVELOPMENT_SERVER\n```\n\net renvoie une réécriture vers une API locale. En production, la même URL se résout différemment parce que :","options":["La phase de production ne renvoie pas une telle réécriture, donc le routage normal s’applique","Les réécritures sont ignorées hors développement","La constante de phase est toujours development","Les réécritures ne peuvent pas lire les valeurs d’environnement"],"correctIndex":0,"explanation":"Brancher selon la phase rend la configuration consciente de l’environnement, donc la règle propre au dev est simplement absente de la configuration de production.","docUrl":"https://nextjs.org/docs/app/api-reference/config","topics":["configuration","redirects-rewrites"]},
  {"id":999,"type":"practical","question":"Un drapeau expérimental est activé dans next.config.js et l’équipe met à jour Next.js. Quelle est l’attente la plus sûre ?","options":["Les formes de drapeaux ne changent jamais entre versions","Le drapeau peut être renommé ou retiré, donc son usage doit être revérifié","Les clés expérimentales sont figées par le lockfile","Les mises à jour réécrivent automatiquement les fichiers de configuration"],"correctIndex":1,"explanation":"Les options expérimentales ne portent aucune promesse de stabilité, donc les montées de version peuvent les changer et la configuration doit être auditée.","docUrl":"https://nextjs.org/docs/app/api-reference/config","topics":["configuration"]},
  {"id":1000,"type":"practical","question":"Une réponse affiche toujours X-Powered-By: Next.js après avoir défini poweredByHeader: false dans un build de production neuf. Quelle est la cause probable ?","options":["L’option n’affecte que le Pages Router","L’en-tête est ajouté par le navigateur","Un ancien processus serveur tourne encore avec l’ancienne configuration","powerByHeader est mal orthographié dans le nom d’option utilisé par l’équipe"],"correctIndex":2,"explanation":"Les serveurs de production mettent la configuration en cache au démarrage, donc un processus périmé continue d’émettre l’en-tête jusqu’au redémarrage.","docUrl":"https://nextjs.org/docs/app/api-reference/config","topics":["configuration"]},
  {"id":1001,"type":"practical","question":"Avec images.formats limité à [\"image/webp\"], que l’optimiseur peut-il renvoyer pour une source JPEG ?\n\n```\nmodule.exports = { images: { formats: [\"image/webp\"] } };\n```","options":["Uniquement le JPEG original, inchangé","Une variante AVIF car plus petite","Une variante WebP négociée pour la requête","Une erreur de build pour format non pris en charge"],"correctIndex":2,"explanation":"La liste formats contrôle ce que l’optimiseur peut émettre, donc seule la sortie WebP est offerte aux clients pris en charge.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","images"]},
  {"id":1002,"type":"practical","question":"deviceSizes est réduit à [390, 768, 1200] mais un layout affiche un hero de 1600px de large. Quel est le coût ?","options":["Les images ne sont jamais générées","Le hero devient un Client Component","Le build échoue sur des tailles incohérentes","Le candidat le plus large peut être agrandi ou sous-dimensionné pour les grands écrans"],"correctIndex":3,"explanation":"Les candidats responsive viennent des tailles configurées, donc retirer les grands points de rupture prive les layouts larges d’une variante adaptée.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","images"]},
  {"id":1003,"type":"practical","question":"Un pipeline définit eslint.ignoreDuringBuilds: true et un fichier riche en avertissements se déploie. Qu’est-ce que l’équipe a échangé ?","options":["Le retour lint au moment du build, déplacé vers une étape CI séparée","La vérification de types pendant le build","La génération statique","L’optimisation d’images"],"correctIndex":0,"explanation":"Ignorer ESLint dans les builds accélère les déploiements uniquement si le linting s’exécute encore ailleurs ; sinon les problèmes se livrent sans être remarqués.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config"]},
  {"id":1004,"type":"practical","question":"```\nenv: { API_URL: \"https://config.example.com\" }\n```\n\nest défini pendant que .env.local définit la même clé différemment. Quelle valeur le code client bundlé voit-il ?","options":["La valeur .env.local, car les fichiers l’emportent toujours","La valeur env de la configuration intégrée au moment du build","Ni l’une ni l’autre ; les clés env exigent le préfixe NEXT_PUBLIC_","Une recherche à l’exécution à chaque requête"],"correctIndex":1,"explanation":"L’option env substitue des valeurs pendant la compilation, donc les bundles clients observent la valeur de configuration cuite au build.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","environment-variables"]},
  {"id":1005,"type":"practical","question":"reactStrictMode est true et un effet dev journalise deux fois par montage. En production, le même effet journalise une fois. Pourquoi ?","options":["La production met les effets en cache","L’effet a été dédupliqué par React cache","La double invocation est un comportement du Strict Mode propre au développement","La journalisation est désactivée dans les builds de production"],"correctIndex":2,"explanation":"Le Strict Mode répète les effets pour exposer des bugs de nettoyage en développement, tandis que la production monte normalement les composants.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","client-components"]},
  {"id":1006,"type":"practical","question":"productionBrowserSourceMaps: true est déployé aux utilisateurs finaux. Quelle charge supplémentaire les navigateurs reçoivent-ils ?","options":["Des documents HTML plus grands","Des variantes d’images supplémentaires","Des frameworks CSS dupliqués","Des fichiers de source maps reliant les bundles minifiés à leur source"],"correctIndex":3,"explanation":"Les maps navigateur sont livrées aux côtés des bundles pour que DevTools reconstruise le code original, augmentant le poids total téléchargé.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","performance"]},
  {"id":1007,"type":"practical","question":"assetPrefix pointe vers https://cdn.example.com/_next tandis que basePath reste non défini. Visiter /docs sert les ressources depuis où ?","options":["https://cdn.example.com/_next/... car les ressources utilisent le préfixe","/_next/... car basePath gouverne les ressources","https://cdn.example.com/docs/...","Le dossier public sur le serveur de l’application"],"correctIndex":0,"explanation":"assetPrefix relocalise les ressources statiques du build indépendamment, donc le CDN héberge les chunks tandis que l’URL de page reste /docs.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config"]},
  {"id":1008,"type":"practical","question":"skipTrailingSlashRedirect: true est combiné à trailingSlash: true derrière un proxy. Qu’est-ce qui est sauté ?","options":["Toutes les redirections de l’application","La redirection du framework qui ajoute une barre oblique finale","La génération d’export statique","Les barres obliques finales des URL d’images"],"correctIndex":1,"explanation":"Désactiver la correction automatique laisse le proxy normaliser les barres obliques sans un saut de redirection généré par le framework.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","redirects-rewrites"]},
  {"id":1009,"type":"practical","question":"onDemandEntries définit maxInactiveAge à quelques secondes en dev. Revisiter une route intacte après une pause cause quoi ?","options":["Une reconstruction de production","Une invalidation de tag de cache","Le serveur dev recompile cette page car son entrée a expiré","L’optimisation statique est perdue pour toujours"],"correctIndex":2,"explanation":"Les entrées expirées sont évacuées pour libérer la mémoire, donc la prochaine visite paie un coût de recompilation uniquement en développement.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config"]},
  {"id":1010,"type":"practical","question":"logging.fetches.fullUrl est activé pendant le débogage d’une page lente. Le terminal montre maintenant ce qu’il cachait avant ?","options":["Les requêtes SQL émises par le pool de base de données","Les appels fetch côté client depuis le navigateur","Uniquement les requêtes de l’optimiseur d’images","Les URL complètes récupérées par rendu, y compris les segments dynamiques"],"correctIndex":3,"explanation":"La journalisation fetch en URL complète expose les vraies requêtes serveur faites pendant le rendu, rendant les caches manqués visibles.","docUrl":"https://nextjs.org/docs/app/api-reference/config/next-config-js","topics":["next-config","data-fetching"]},
  {"id":1011,"type":"practical","question":"Pendant `next dev`, API_URL=https://local.example.com est dans .env.local et https://shared.example.com dans .env. Quelle valeur le code serveur lit-il ?","options":["https://shared.example.com","Une erreur sur des définitions dupliquées","Les deux valeurs jointes par une virgule","https://local.example.com, car .env.local a priorité"],"correctIndex":3,"explanation":"Les fichiers locaux remplacent les partagés, donc les serveurs de développement utilisent la valeur propre à la machine.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":1012,"type":"practical","question":"Un Client Component rend process.env.DATABASE_URL. L’URL de base de données est aussi définie sur le serveur. Qu’apparaît-il dans la page ?","options":["undefined, car le nom manque du préfixe NEXT_PUBLIC_","L’URL de base de données","Une erreur de build nommant la variable","La valeur de .env.example"],"correctIndex":0,"explanation":"Seuls les noms préfixés sont intégrés pour les navigateurs, donc le secret vaut undefined dans le code client.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables","client-components"]},
  {"id":1013,"type":"practical","question":"NEXT_PUBLIC_API_URL=https://v9.example.com est corrigé dans .env.local après déploiement, sans reconstruction. Quelle URL les navigateurs existants continuent-ils d’appeler ?","options":["https://v9.example.com immédiatement","L’URL intégrée auparavant, jusqu’à reconstruction et redéploiement de l’application","Aucune URL ; le fetch lève","La valeur serveur lue par requête"],"correctIndex":1,"explanation":"Les valeurs préfixées sont cuites dans les bundles au moment du build, donc éditer le fichier seul ne peut pas changer le code livré.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":1014,"type":"practical","question":"Un Route Handler lit process.env.PAYMENTS_KEY au moment de la requête. Les opérations pivotent la clé et redémarrent le conteneur avec la nouvelle valeur. Le code navigateur n’est pas affecté car :","options":["La clé n’était jamais dans le bundle client","Le redémarrage vide le stockage du navigateur","Les Route Handlers s’exécutent côté serveur et lisent l’environnement vivant du processus","NEXT_PUBLIC_ est lu à l’exécution"],"correctIndex":2,"explanation":"Les noms uniquement serveur sont évalués par processus, donc la rotation plus le redémarrage met à jour les handlers sans toucher aux bundles clients.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables","route-handlers"]},
  {"id":1015,"type":"practical","question":"NODE_ENV=production et MODE n’est défini que dans .env.development. Un Server Component journalise MODE comme :","options":["La valeur de développement","La valeur .env copiée depuis le développement","Un vide de production par défaut","undefined, car les fichiers de développement ne se chargent pas en production"],"correctIndex":3,"explanation":"Les fichiers propres à l’environnement ne se chargent que pour leur NODE_ENV correspondant, donc les valeurs propres au développement sont absentes en production.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":1016,"type":"practical","question":"Un coéquipier commite .env.local contenant un secret de paiement. Que devrait-il advenir de ce fichier et du secret ?","options":["Le retirer du contrôle de version et pivoter le secret exposé","Rien ; .env.local est sûr dans git","Le renommer en NEXT_PUBLIC_.env.local","Le déplacer dans le dossier public"],"correctIndex":0,"explanation":"Les secrets commités sont compromis définitivement, donc la rotation est requise en plus d’ignorer le fichier à l’avenir.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":1017,"type":"practical","question":"Un module de démarrage analyse process.env avec un schéma et lève une erreur lorsque API_URL manque. Le conteneur crashe au démarrage avec un message clair. Qu’est-ce que la validation a acheté à l’équipe ?","options":["Un rendu de page plus rapide","Une erreur fail-fast plutôt que des requêtes échouant plus tard avec des URL undefined","La génération automatique de secrets","L’intégration dans le bundle client"],"correctIndex":1,"explanation":"Démarrer avec une configuration invalide déplace les échecs au moment du déploiement, où ils sont moins chers et plus faciles à diagnostiquer.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":1018,"type":"practical","question":"NEXT_PUBLIC_REGION=eu est dans .env.local et =us dans .env.production.local. Un build de production intègre quelle région ?","options":["eu, car les fichiers locaux l’emportent toujours","Ni l’une ni l’autre ; les variables préfixées ne peuvent pas être remplacées","us, car les fichiers propres à la production l’emportent sur les locaux génériques en production","undefined, car la production ignore les fichiers"],"correctIndex":2,"explanation":"La priorité combine spécificité d’environnement et localité, donc le fichier local de production l’emporte pour un build de production.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":1019,"type":"practical","question":"Une page récupère process.env.NEXT_PUBLIC_API_URL dans un Server Component et le passe à un fetch client. Les visiteurs voient ensuite des requêtes échouer après le retrait de la variable de .env.local mais avant une reconstruction. Pourquoi ?","options":["Le serveur a continué de servir l’ancienne valeur cliente intégrée","Le fetch lit .env.example à la place","Les navigateurs mettent en cache les URL de fetch indéfiniment","Le retrait n’importe qu’au prochain build ; le bundle déployé contient toujours l’ancienne chaîne"],"correctIndex":3,"explanation":"Les valeurs visibles par le client sont des substitutions à la compilation, donc le bundle livré retient la valeur de son moment de build.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables"]},
  {"id":1020,"type":"practical","question":"Un fichier .env est placé dans public/ et référencé comme /.env depuis du code navigateur. Qu’est-ce qui tourne mal en premier ?","options":["Il est servi comme fichier statique lisible, divulguant son contenu","Le framework le charge comme configuration en priorité absolue","Les navigateurs refusent de récupérer des fichiers texte brut","La variable devient automatiquement uniquement serveur"],"correctIndex":0,"explanation":"Tout ce qui est sous public est téléchargeable, donc des secrets y placés sont exposés même si le framework les ignore comme configuration.","docUrl":"https://nextjs.org/docs/app/guides/environment-variables","topics":["environment-variables","project-structure"]},
  {"id":1021,"type":"practical","question":"app/page.tsx assigne une chaîne à une variable nombre et `next build` s’exécute avec les paramètres par défaut. Que se passe-t-il ?\n\n```\nconst count: number = \"three\";\n```","options":["La vérification de types fait échouer le build sur l’assignation","La chaîne est convertie et le build passe","SWC supprime silencieusement l’annotation et toutes les vérifications","Seul le soulignement de l’éditeur apparaît, jamais en CI"],"correctIndex":0,"explanation":"La validation de types fait partie du build, donc un simple mismatch arrête le déploiement sauf si ignoreBuildErrors est défini.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript"]},
  {"id":1022,"type":"practical","question":"Un import `@/lib/format` ne se résout pas pendant que les imports relatifs fonctionnent. Le bloc paths de tsconfig a été supprimé. Qu’est-ce qui répare l’alias ?","options":["Ajouter une variable NEXT_PUBLIC_","Restaurer une correspondance paths telle que \"@/*\": [\"./src/*\"]","Déplacer le fichier dans public","Désactiver le mode strict"],"correctIndex":1,"explanation":"Le compilateur résout @ via la table paths, donc la retirer brise d’un coup chaque import aliasé.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript","project-structure"]},
  {"id":1023,"type":"practical","question":"Une page lit slug sans attendre params dans une version actuelle :\n\n```\nexport default function Page({ params }: { params: Promise<{ slug: string }> }) {\n  return <h1>{params.slug}</h1>;\n}\n```","options":["Cela fonctionne car Promise a une propriété slug","Next.js attend params automatiquement pour les pages synchrones","TypeScript signale que slug n’existe pas sur Promise, et la valeur serait undefined","L’annotation est retirée, cachant le bug en production"],"correctIndex":2,"explanation":"Les params arrivent comme une Promise dans les versions actuelles, donc le code doit attendre avant de lire les valeurs de segment.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript","dynamic-routes"]},
  {"id":1024,"type":"practical","question":"Un Route Handler est annoté `(request: NextRequest)` et lit request.nextUrl.pathname. Quelle erreur de type disparaît par rapport à un Request simple ?","options":["pathname doit être attendu comme params","nextUrl exige un Client Component","Les en-têtes deviennent indisponibles","nextUrl n’existe pas sur le type Request standard"],"correctIndex":3,"explanation":"NextRequest ajoute la propriété nextUrl analysée, donc y accéder se vérifie sans casts.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript","route-handlers"]},
  {"id":1025,"type":"practical","question":"Une Server Action est typée `(id: string)` mais le client passe le nombre 42. Qu’est-ce qui protège les utilisateurs à la compilation ?","options":["Le site d’appel client signale une erreur car l’argument ne correspond pas au type déclaré","Rien ; les types sont effacés avant le bundling","Le serveur convertit les nombres en chaînes","La sérialisation le convertit automatiquement"],"correctIndex":0,"explanation":"Des types partagés entre appelant et action interceptent les mismatches dans l’éditeur et le build avant l’exécution.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript","server-actions"]},
  {"id":1026,"type":"practical","question":"next-env.d.ts a été supprimé accidentellement, puis `npm run dev` démarre proprement. Qu’est-ce qui s’est le plus probablement passé ?","options":["Le serveur dev a ignoré TypeScript entièrement","Next.js a régénéré le fichier de déclaration au démarrage","tsconfig.json a été supprimé en compensation","SWC a créé une route pour le fichier"],"correctIndex":1,"explanation":"Les références de types générées sont recréées par l’outillage, donc un next-env.d.ts manquant se répare lui-même.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript","project-structure"]},
  {"id":1027,"type":"practical","question":"Avec strict activé, ce code échoue à la vérification de types :\n\n```\nconst user: { name: string } | undefined = maybeUser();\nreturn <p>{user.name}</p>;\n```","options":["Parce que JSX ne peut pas lire les propriétés d’objets","Parce que maybeUser est une Server Action","Parce que user peut être undefined, et les vérifications strictes de null signalent user.name","Parce que l’annotation utilise une union"],"correctIndex":2,"explanation":"La vérification stricte de null force une garde pour les valeurs possiblement undefined, interceptant un crash avant l’exécution.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript"]},
  {"id":1028,"type":"practical","question":"Un helper .js hérité est vérifié avec checkJs: true et des types JSDoc. Un mauvais type d’argument dans un appelant .tsx donne maintenant quoi ?","options":["Uniquement un crash à l’exécution","Une conversion silencieuse vers le type JSDoc","Un avertissement CSS","Une erreur de type au site d’appel pendant le build"],"correctIndex":3,"explanation":"Activer checkJs soumet JavaScript au même vérificateur, donc les appelants typés signalent tôt les mismatches.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript"]},
  {"id":1029,"type":"practical","question":"ignoreBuildErrors: true est défini et l’assignation chaîne-vers-nombre d’avant se déploie. Quel est le risque en production ?","options":["Du code cassé peut se livrer car le filet de sûreté a été délibérément retiré","Aucun, car SWC valide aussi les types","TypeScript réécrit la valeur à l’exécution","Seuls les éditeurs cessent de souligner"],"correctIndex":0,"explanation":"La transpilation retire les types sans les vérifier, donc ignorer les erreurs échange un filet de sûreté contre une vitesse de build.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript"]},
  {"id":1030,"type":"practical","question":"Un export de métadonnées est annoté avec le type Metadata et un titre nombre est fourni. Que se passe-t-il ?","options":["Les nombres sont stringifiés pour les titres","La vérification de types rejette le titre numérique pour un champ chaîne","Le titre est silencieusement jeté à l’exécution","Next.js génère un Client Component"],"correctIndex":1,"explanation":"Typer les métadonnées permet au vérificateur d’imposer la forme attendue avant le rendu de toute page.","docUrl":"https://nextjs.org/docs/app/api-reference/config/typescript","topics":["typescript","metadata"]},
  {"id":1031,"type":"practical","question":"app/blog/about/page.tsx et app/blog/[slug]/page.tsx existent tous deux. Quelle page répond à /blog/about ?","options":["La page [slug] avec slug \"about\"","La page statique about, car les segments littéraux l’emportent","Ni l’une ni l’autre ; le build rejette la paire","Celle importée en dernier par un layout"],"correctIndex":1,"explanation":"Les correspondances statiques exactes l’emportent sur les captures dynamiques, réservant les pages paramétrées aux valeurs sans dossier dédié.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","dynamic-routes"]},
  {"id":1032,"type":"practical","question":"app/shop/shoes/page.tsx rend \"Shoes\" et app/shop/[category]/page.tsx rend la catégorie capturée. Que montre /shop/hats ?","options":["La page Shoes","Un 404, car hats n’a pas de dossier","La page dynamique avec category \"hats\"","Une redirection vers /shop/shoes"],"correctIndex":2,"explanation":"Les valeurs littérales sans correspondance retombent sur le frère dynamique, qui capture hats comme son paramètre de segment.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","dynamic-routes"]},
  {"id":1033,"type":"practical","question":"Seuls app/reports/layout.tsx et app/reports/Summary.tsx existent, sans page. Une requête à /reports reçoit quoi ?","options":["Summary rendu dans le layout","Le layout seul comme page complète","Une redirection vers /","Une réponse not-found, car le segment n’a pas de page terminale"],"correctIndex":3,"explanation":"Les layouts enveloppent les pages plutôt qu’ils ne les remplacent, donc sans fichier page la route n’a pas d’interface feuille et retombe sur not-found.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","layouts"]},
  {"id":1034,"type":"practical","question":"app/docs/_drafts/page.tsx se situe à côté de app/docs/page.tsx. Quelles URL la page drafts répond-elle ?","options":["Aucune ; le dossier à trait de soulignement est privé au routage","/docs/_drafts","/drafts","À la fois /docs et /docs/_drafts"],"correctIndex":0,"explanation":"Les dossiers préfixés par un trait de soulignement sont exclus de la table des routes même lorsqu’ils contiennent un fichier page.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","project-structure"]},
  {"id":1035,"type":"practical","question":"app/(store)/cart/page.tsx et app/checkout/page.tsx sont visités. Quelles sont leurs URL ?","options":["/(store)/cart et /checkout","/cart et /checkout","/store/cart et /checkout","/cart/store et /checkout"],"correctIndex":1,"explanation":"Le groupe entre parenthèses ne contribue aucun texte de chemin, tandis que les noms de dossiers ordinaires deviennent des segments.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","route-groups"]},
  {"id":1036,"type":"practical","question":"app/api/stock/route.ts exporte GET renvoyant du JSON. Un navigateur navigue vers /api/stock en attendant une page. Que se passe-t-il ?","options":["Le layout racine enveloppe le JSON dans du HTML","Une erreur du compilateur empêche le déploiement","La réponse JSON s’affiche comme le document","Next.js rend une coquille de page vide"],"correctIndex":2,"explanation":"Les Route Handlers répondent directement avec leur réponse, donc y naviguer fait ressortir la charge JSON brute.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","route-handlers"]},
  {"id":1037,"type":"practical","question":"app/a/b/c/page.tsx rend \"Deep\". Quelle requête l’atteint ?","options":["/c","/a/c","/a/b","/a/b/c"],"correctIndex":3,"explanation":"Chaque dossier ordinaire contribue un segment, donc les dossiers imbriqués se concatènent dans le chemin profond complet.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing"]},
  {"id":1038,"type":"practical","question":"Un segment se retrouve avec à la fois page.tsx et route.ts après une refactorisation. Que fait `next build` ?","options":["Échoue avec une erreur de conflit pour ce segment","Sert la page aux navigateurs et le JSON aux appels fetch","Fusionne automatiquement les deux contrats","Choisit route.ts car il se trie plus tard"],"correctIndex":0,"explanation":"Le framework rejette l’ambiguïté au moment du build plutôt que de deviner le contrat visé par une requête.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","route-handlers"]},
  {"id":1039,"type":"practical","question":"app/files/[name]/page.tsx est demandé à /files/report.pdf. Qu’est-ce que params.name ?","options":["\"report\"","\"report.pdf\"","[\"files\", \"report.pdf\"]","undefined, car les points brisent les segments"],"correctIndex":1,"explanation":"Un seul segment dynamique capture le morceau entier entre barres obliques, y compris tout point dans le nom de fichier.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","dynamic-routes"]},
  {"id":1040,"type":"practical","question":"app/@panel/page.tsx et app/page.tsx coexistent sous app/layout.tsx. Visiter / affiche le panel ?","options":["À /@panel","Nulle part, car les slots exigent des groupes de routes","Dans la prop de slot du layout nommée panel, sans changer l’URL","Uniquement après un rechargement dur vers /panel"],"correctIndex":2,"explanation":"Les dossiers à @ remplissent des slots de layout plutôt que des segments, donc leur contenu apparaît en place tandis que l’URL reste à la route parente.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions","topics":["routing","parallel-routes"]},
  {"id":1041,"type":"practical","question":"Pour /shop/cart, dans quel ordre ceux-ci se rendent-ils ?\n\n```\napp/layout.tsx renders Root{children}\napp/shop/layout.tsx renders Shop{children}\napp/shop/cart/page.tsx renders Cart\n```","options":["Root dans Shop dans Cart","Shop uniquement ; les layouts racine ne s’imbriquent pas","Cart dans Shop dans Root","Cart dans Root, avec Shop à côté"],"correctIndex":2,"explanation":"Les layouts ancêtres enveloppent le contenu descendant, donc la page feuille se situe au plus intérieur.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","routing"]},
  {"id":1042,"type":"practical","question":"Un layout d’id d’équipe lit params pour afficher le nom de l’équipe. Pour /teams/alpha/settings, que reçoit-il ?\n\n```\nexport default async function Layout({ children, params }) {\n  const { id } = await params;\n  return <section>{id}{children}</section>;\n}\n```","options":["{ id: \"settings\" } depuis la page feuille","Aucun params ; les layouts n’en reçoivent jamais","La chaîne d’URL complète","{ id: \"alpha\" } depuis son propre segment dynamique"],"correctIndex":3,"explanation":"Un layout dynamique capture sa propre valeur de segment, donc l’id d’équipe est disponible pour la coquille partagée.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","dynamic-routes"]},
  {"id":1043,"type":"practical","question":"Un compteur vit dans app/catalog/template.tsx. Naviguer de /catalog/shoes à /catalog/hats fait quoi au compteur ?","options":["Le réinitialise car les templates se remontent par navigation enfant","Le préserve comme un layout","Le déplace dans le composant de page","Lève une erreur car les templates ne peuvent pas contenir d’état"],"correctIndex":0,"explanation":"Les templates reçoivent une instance neuve à chaque navigation sœur, contrairement aux layouts qui persistent.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts"]},
  {"id":1044,"type":"practical","question":"Le layout racine renvoie uniquement\n\n```\n<div>{children}</div>\n```\n\nsans html ni body. Que signale le build ?","options":["Rien ; le framework injecte un document","Une erreur que le layout racine doit définir html et body","Un avertissement sûr à ignorer en production","Les pages se rendent comme fragments sans documents"],"correctIndex":1,"explanation":"Le layout racine remplace le modèle de document, donc des balises de document manquantes sont une erreur structurelle.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","project-structure"]},
  {"id":1045,"type":"practical","question":"app/shell.tsx est un layout Client Component recevant des children d’une page serveur, et l’enfant récupère des lignes de base de données sur le serveur. Où le fetch s’exécute-t-il ?","options":["Dans le navigateur, car le layout est client","Nulle part ; les enfants de layouts clients ne peuvent pas récupérer","Sur le serveur dans le composant enfant, transmis comme children rendus","Dans un Route Handler créé automatiquement"],"correctIndex":2,"explanation":"Le contenu serveur passé comme children s’exécute côté serveur avant que le layout client ne l’enveloppe.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","server-components","client-components"]},
  {"id":1046,"type":"practical","question":"Pendant le chargement de /orders/invoice, app/orders/loading.tsx affiche un squelette mais la barre latérale commandes de son layout reste visible. Pourquoi ?","options":["Les fichiers loading remplacent tout le document","Les barres latérales sont rendues par le cache navigateur","Le chargement ne s’applique qu’aux navigations dures","La frontière se situe à l’intérieur du layout, donc la coquille partagée reste"],"correctIndex":3,"explanation":"Les secours de segment s’imbriquent dans les layouts, préservant l’interface ancêtre pendant la diffusion de la feuille.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","loading-ui"]},
  {"id":1047,"type":"practical","question":"app/(marketing)/layout.tsx fournit un layout racine d’en-tête et app/(app)/layout.tsx un layout racine de barre latérale. Visiter /pricing, défini sous (marketing), montre ?","options":["Uniquement l’en-tête marketing","Les deux en-têtes empilés","La barre latérale, car les arbres app l’emportent sur les groupes","Aucun layout, car les groupes ne peuvent pas contenir de racines"],"correctIndex":0,"explanation":"Chaque groupe fournit son propre layout racine, donc pricing hérite uniquement de la coquille de son groupe.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","route-groups"]},
  {"id":1048,"type":"practical","question":"Un layout async attend l’utilisateur courant et rend son nom au-dessus de chaque page de paramètres. Les pages sœurs évitent de récupérer à nouveau car :","options":["Les pages héritent magiquement des variables de layout","Le fetch partagé a lieu une fois dans le layout ancêtre commun","Les pages async ne peuvent pas du tout récupérer","L’utilisateur est stocké dans l’URL"],"correctIndex":1,"explanation":"Récupérer dans un ancêtre rend le résultat disponible pour tout le sous-arbre via la sortie rendue et des helpers partagés.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","data-fetching"]},
  {"id":1049,"type":"practical","question":"Un layout pour /docs/[section] rend un fil d’Ariane utilisant le paramètre section. Naviguer de /docs/guides/intro à /docs/guides/advanced fait quoi à ce layout ?","options":["Le démonte définitivement après la première navigation","Reçoit section \"advanced\" car c’est le nom du segment feuille","Se remonte avec section toujours \"guides\" et met à jour uniquement la page","Lève une erreur, car les layouts ne peuvent pas lire les params"],"correctIndex":2,"explanation":"Le layout reste monté pour les enfants partageant la même valeur de section, tandis que le slot de page feuille change.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","dynamic-routes","navigating"]},
  {"id":1050,"type":"practical","question":"app/dashboard/layout.tsx rend une navigation plus {children}. Un clic de /dashboard/home à /dashboard/billing garde la navigation car :","options":["Les layouts sont mis en cache verbatim dans le navigateur","La navigation est copiée dans chaque page","Next.js recharge le document mais restaure le défilement","Le layout partagé reste monté pendant la navigation cliente"],"correctIndex":3,"explanation":"Le rendu partiel préserve les ancêtres communs, donc la navigation échange uniquement le segment enfant différent.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/layout","topics":["layouts","navigating"]},
  {"id":1051,"type":"practical","question":"Pour /authors/mina/books/42, que reçoit cette page ?\n\n```\napp/authors/[author]/books/[bookId]/page.tsx\nexport default async function Page({ params }) {\n  const p = await params;\n  return <p>{p.author}:{p.bookId}</p>;\n}\n```","options":["{ slug: \"mina/books/42\" }","{ author: \"books\", bookId: \"42\" }","{ id: \"42\" }","{ author: \"mina\", bookId: \"42\" }"],"correctIndex":3,"explanation":"Chaque dossier entre crochets contribue un champ nommé, donc les deux valeurs capturées sont disponibles distinctement.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes"]},
  {"id":1052,"type":"practical","question":"generateStaticParams renvoie\n\n```\n[{ slug: \"red\" }, { slug: \"blue\" }]\n```\n\net dynamicParams est false. Que produit /colors/green ?","options":["Un 404, car green n’a pas été énuméré","Une page générée puis mise en cache","La page red sous l’URL green","Une redirection vers /colors/blue"],"correctIndex":0,"explanation":"Avec la génération à la demande désactivée, seules les valeurs énumérées au build existent.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","static-generation"]},
  {"id":1053,"type":"practical","question":"Avec dynamicParams par défaut, /colors/green est demandé pour la première fois et se génère avec succès. La deuxième requête est servie comment ?","options":["Régénérée de zéro à chaque fois","Depuis la sortie générée en cache","Comme un 404 jusqu’au redéploiement","Par le frère statique le plus proche"],"correctIndex":1,"explanation":"La génération à la demande met son résultat en cache, donc les requêtes ultérieures réutilisent la page matérialisée.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","caching"]},
  {"id":1054,"type":"practical","question":"Un layout dans app/teams/[team] rend le nom de l’équipe depuis params. Pour /teams/blue/members, le layout affiche ?","options":["\"members\"","undefined","\"blue\"","Le titre de la page feuille"],"correctIndex":2,"explanation":"Le layout capture sa propre valeur de segment, qui reste \"blue\" pour tous les enfants en dessous.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","layouts"]},
  {"id":1055,"type":"practical","question":"generateMetadata attend params et met le slug en majuscules. Pour /notes/hello-world, le titre émis est ?","options":["\"hello-world\"","\"Notes\"","undefined","\"HELLO-WORLD\""],"correctIndex":3,"explanation":"La génération de métadonnées reçoit les mêmes params capturés, donc les transformations s’appliquent au slug capturé.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","metadata"]},
  {"id":1056,"type":"practical","question":"Une requête arrive pour /products/gaming%20laptop contre app/products/[name]/page.tsx. Qu’est-ce que params.name ?","options":["\"gaming laptop\"","\"gaming%20laptop\" littéralement","[\"gaming\", \"laptop\"]","undefined"],"correctIndex":0,"explanation":"Le routage décode le segment avant la capture, donc la page reçoit la valeur lisible par l’humain.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes"]},
  {"id":1057,"type":"practical","question":"Une page cherche params.id dans la base, ne trouve rien, et appelle notFound(). Pour /items/missing, le visiteur voit ?","options":["Une page produit vide","L’interface not-found la plus proche avec un statut 404","Une redirection vers l’index des articles","L’article précédemment vu"],"correctIndex":1,"explanation":"Les entités manquantes sont un résultat normal de route dynamique géré par notFound() plutôt que de rendre une interface vide.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","not-found"]},
  {"id":1058,"type":"practical","question":"generateStaticParams dans un layout parent renvoie\n\n```\n[{ lang: \"en\" }, { lang: \"fr\" }]\n```\n\npour app/[lang]/page.tsx. Quelles URL se pré-rendent ?","options":["/lang/en et /lang/fr","Uniquement /en","/en et /fr","Chaque langue possible"],"correctIndex":2,"explanation":"Les paramètres déclarés par un parent énumèrent les valeurs dynamiques pour les pages descendantes au moment du build.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","static-generation","layouts"]},
  {"id":1059,"type":"practical","question":"app/shop/[category]/page.tsx existe mais app/shop/page.tsx n’existe pas. Visiter /shop produit ?","options":["La page dynamique avec une catégorie vide","Une redirection vers la première catégorie","La dernière catégorie visitée de la session","Une réponse not-found, car le segment parent n’a pas de page"],"correctIndex":3,"explanation":"Un enfant dynamique à un segment ne satisfait pas son chemin parent, donc /shop n’a pas de page terminale.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes","routing"]},
  {"id":1060,"type":"practical","question":"Deux segments sont capturés et la page renvoie `${p.region}-${p.city}` pour /geo/eu/paris. Le texte rendu est ?","options":["\"eu-paris\"","\"paris-eu\"","\"geo-eu-paris\"","\"undefined-undefined\""],"correctIndex":0,"explanation":"Les captures nommées préservent l’ordre des dossiers comme des champs distincts, donc region est eu et city est paris.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["dynamic-routes"]},
  {"id":1061,"type":"practical","question":"Pour /files/a/b/c.txt contre app/files/[...parts]/page.tsx, qu’est-ce que params.parts ?","options":["[\"a\", \"b\", \"c.txt\"]","\"a/b/c.txt\"","[\"files\", \"a\", \"b\", \"c.txt\"]","\"c.txt\""],"correctIndex":0,"explanation":"Un catch-all requis collecte chaque segment restant dans un tableau sous le nom choisi.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes"]},
  {"id":1062,"type":"practical","question":"app/wiki/[[...path]]/page.tsx rend \"Index\" lorsque path est undefined. Visiter /wiki affiche ?","options":["Un 404 car les catch-alls optionnels sautent le parent","\"Index\", car le segment optionnel correspond à zéro morceau","La page d’accueil","Une page d’erreur pour des params undefined"],"correctIndex":1,"explanation":"Les catch-alls optionnels correspondent à leur chemin parent avec des params undefined, ce que la page branche.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes"]},
  {"id":1063,"type":"practical","question":"Pour /wiki/react/hooks contre app/wiki/[[...path]]/page.tsx, que reçoit la page ?","options":["path = \"react/hooks\"","path = \"hooks\"","path = [\"react\", \"hooks\"]","path = undefined"],"correctIndex":2,"explanation":"Les segments présents arrivent comme un tableau même dans la forme optionnelle ; seul le parent nu donne undefined.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes"]},
  {"id":1064,"type":"practical","question":"app/assets/[...name]/page.tsx est demandé à /assets seul. Que se passe-t-il ?","options":["Il se rend avec un tableau vide","Il rend l’index assets depuis le catch-all","Il redirige vers /assets/name","Il ne correspond pas ; le parent n’a pas de page"],"correctIndex":3,"explanation":"Un catch-all requis exige au moins un segment final, donc le parent nu retombe.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes"]},
  {"id":1065,"type":"practical","question":"generateStaticParams renvoie.\n\n```\n\n[{ parts: [\"a\", \"b\"] }, { parts: [\"a\"] }]\n\n```\n\nQuels chemins se pré-rendent ?","options":["/x/a/b et /x/a pour le segment files","/x/a et /x/b","Uniquement /x/a/b","Chaque chemin à deux morceaux"],"correctIndex":0,"explanation":"Chaque tableau renvoyé devient un chemin final concret lorsqu’il est joint sous le segment parent.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes","static-generation"]},
  {"id":1066,"type":"practical","question":"Un handler à app/api/proxy/[...path]/route.ts lit params.path pour /api/proxy/img/logo.png. Que contient-il ?","options":["\"img/logo.png\"","[\"img\", \"logo.png\"]","undefined","[\"api\", \"proxy\"]"],"correctIndex":1,"explanation":"Les Route Handlers reçoivent le même tableau catch-all, permettant des endpoints proxy génériques.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes","route-handlers"]},
  {"id":1067,"type":"practical","question":"Pour /docs/getting%20started contre app/docs/[...slug]/page.tsx, le slug joint rend ?","options":["\"getting%20started\"","\"docs/getting started\"","\"getting started\"","Une erreur pour les segments encodés"],"correctIndex":2,"explanation":"Les morceaux sont décodés avant la capture, donc joindre donne le chemin de sujet lisible.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes"]},
  {"id":1068,"type":"practical","question":"Un développeur renomme [...slug] en [...topic] mais laisse le code de page lire params.slug. Pour /guides/react, que se rend-il ?","options":["\"react\" sous l’ancienne clé","Une erreur de build forçant la correction du renommage","Les deux clés avec la même valeur","Un texte de sujet undefined, car la capture vit maintenant sous params.topic"],"correctIndex":3,"explanation":"Le nom du dossier est la clé du paramètre, donc le renommer déplace la valeur et les lectures périmées deviennent undefined.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes","typescript"]},
  {"id":1069,"type":"practical","question":"app/blog/[[...slug]]/page.tsx et app/blog/page.tsx existent tous deux. Visiter /blog est un problème car :","options":["Les deux pages réclament ambiguëment l’URL /blog","Les catch-alls ne peuvent pas avoir de frères statiques","Le dossier blog a d’abord besoin d’un layout","Les catch-alls optionnels exigent dynamicParams false"],"correctIndex":0,"explanation":"Une URL exige une page terminale, donc la revendication qui se chevauche doit être résolue en en retirant une.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes","routing"]},
  {"id":1070,"type":"practical","question":"app/shop/[[...category]]/page.tsx joint params.category avec \"/\" ou affiche \"All\". Pour /shop/shoes/red, il affiche ?","options":["\"All\"","\"shoes/red\"","\"shoes\"","[\"shoes\", \"red\"] comme texte brut"],"correctIndex":1,"explanation":"Joindre le tableau capturé reconstruit le chemin final pour l’affichage ou la recherche.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes","topics":["catch-all-routes"]},
  {"id":1071,"type":"practical","question":"app/(help)/faq/page.tsx rend \"FAQ\". Quelle URL la sert ?","options":["/(help)/faq","/faq","/help/faq","/faq/help"],"correctIndex":1,"explanation":"Le dossier entre parenthèses n’ajoute aucun texte de chemin, donc seul le segment faq apparaît dans l’URL.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","routing"]},
  {"id":1072,"type":"practical","question":"app/(a)/pricing/page.tsx et app/(b)/pricing/page.tsx existent tous deux. Démarrer l’application produit quoi ?","options":["La version a l’emporte","Les deux se rendent en séquence","Un conflit car /pricing aurait deux pages","L’une est servie uniquement en HTTPS"],"correctIndex":2,"explanation":"Les groupes ne désambiguïsent pas des URL identiques, donc la page terminale dupliquée est un conflit au build.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","routing"]},
  {"id":1073,"type":"practical","question":"Déplacer app/about/page.tsx dans app/(company)/about/page.tsx sans déplacer son layout change la page comment ?","options":["L’URL devient /company/about","Elle devient non routable","Elle devient un slot parallèle","L’URL reste /about ; les ancêtres du groupe l’enveloppent maintenant"],"correctIndex":3,"explanation":"Le groupe est transparent pour l’URL mais structurel, donc seul l’héritage de layout peut changer.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","layouts"]},
  {"id":1074,"type":"practical","question":"app/(shop)/[id]/page.tsx est visité à /42. Que reçoit la page ?","options":["{ id: \"42\" }, avec le groupe invisible","{ group: \"shop\", id: \"42\" }","Rien, car les groupes bloquent les dynamiques","{ slug: \"shop/42\" }"],"correctIndex":0,"explanation":"Les segments dynamiques dans les groupes se comportent normalement ; seul le nom du groupe disparaît du chemin.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","dynamic-routes"]},
  {"id":1075,"type":"practical","question":"app/(admin)/layout.tsx affiche une barre latérale et app/(admin)/users/page.tsx existe. Visiter /users affiche ?","options":["Rien, car les groupes admin sont privés","La barre latérale enveloppant la page users à /users","La barre latérale à /(admin)/users","Une redirection vers /admin/users"],"correctIndex":1,"explanation":"Les layouts de groupe s’appliquent aux descendants tandis que le nom du groupe reste hors de l’adresse.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","layouts"]},
  {"id":1076,"type":"practical","question":"Un développeur renomme (_internal) en (internal) en attendant de la confidentialité. Les pages qui étaient cachées maintenant ?","options":["Restent cachées car les parenthèses excluent aussi","Deviennent des slots parallèles","Deviennent routables à leurs chemins intérieurs","Renvoient 404 par conception"],"correctIndex":2,"explanation":"Les parenthèses organisent mais n’excluent pas, contrairement au préfixe trait de soulignement qui existait avant le renommage.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","project-structure"]},
  {"id":1077,"type":"practical","question":"app/(public)/page.tsx rend la page d’accueil et app/page.tsx est retiré. Visiter / affiche ?","options":["Un 404 car la page racine a déménagé","Le layout (public) seul","Une redirection vers /public","La page du groupe, car les groupes peuvent contenir le segment racine"],"correctIndex":3,"explanation":"Une page directement dans un groupe de premier niveau définit toujours l’URL racine, puisque le groupe n’ajoute aucun segment.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","routing"]},
  {"id":1078,"type":"practical","question":"app/docs/(guides)/install/page.tsx et app/docs/(reference)/api/page.tsx coexistent. Quelles sont leurs URL ?","options":["/docs/install et /docs/api","/docs/guides/install et /docs/reference/api","Une seule des deux ne route","/install et /api"],"correctIndex":0,"explanation":"Les groupes imbriqués sont aussi transparents, donc le préfixe docs plus le segment feuille forme chaque adresse.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","routing"]},
  {"id":1079,"type":"practical","question":"app/(one)/layout.tsx et app/(two)/layout.tsx sont des layouts racine différents. Une page dans (two) se rend sous ?","options":["Les deux layouts racine imbriqués","Uniquement le layout racine (two)","Le premier layout racine par ordre alphabétique","Aucun layout racine ; les groupes ne peuvent pas être des racines"],"correctIndex":1,"explanation":"Chaque groupe fournit sa propre racine, et le routage sélectionne la coquille du groupe contenant la page.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","layouts"]},
  {"id":1080,"type":"practical","question":"app/(help)/loading.tsx affiche des squelettes propres à l’aide. Naviguer vers une page d’aide affiche le squelette ?","options":["Pour chaque route de l’application","Jamais ; les fichiers loading ne peuvent pas vivre dans les groupes","Uniquement pendant le chargement de ce segment groupé","Uniquement aux rechargements durs"],"correctIndex":2,"explanation":"Les conventions de secours se limitent à leur sous-arbre, y compris lorsqu’un groupe les définit.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/route-groups","topics":["route-groups","loading-ui"]},
  {"id":1081,"type":"practical","question":"app/layout.tsx déstructure { children, sidebar, footer }. Quelle prop reçoit app/@sidebar/page.tsx ?","options":["children","footer","sidebar","Aucune sauf import"],"correctIndex":2,"explanation":"Le nom du dossier moins @ devient la prop du layout, donc sidebar est remplie par ce sous-arbre de slot.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","layouts"]},
  {"id":1082,"type":"practical","question":"app/@modal/default.tsx renvoie null et une photo interceptée s’ouvre en navigation douce. Fermer la modale navigue en douceur de retour vers le flux. Qu’est-ce qui remplit @modal alors ?","options":["Le dialogue photo à nouveau","Une page 404","Le contenu du slot children","null depuis default.tsx, laissant la page du flux seule"],"correctIndex":3,"explanation":"Sans sous-page modale correspondante à l’URL du flux, le secours du slot ne rend rien.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","intercepting-routes"]},
  {"id":1083,"type":"practical","question":"Charger en dur /feed/photo/4 avec @modal/default.tsx renvoyant un panneau vide et une page photo complète dans children affiche ?","options":["La page photo complète, avec le slot modal utilisant son secours","Le dialogue modal sur un flux blanc","Les deux empilés deux fois","Une erreur de conflit de routes parallèles"],"correctIndex":0,"explanation":"Les chargements directs ne peuvent pas savoir qu’une modale était prévue, donc children rendent la page canonique et le slot retombe.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","intercepting-routes"]},
  {"id":1084,"type":"practical","question":"app/@analytics/loading.tsx existe pendant que app/@team/page.tsx est lent. Naviguer dans le tableau de bord fait quoi ?","options":["Bloque toute la page sur les données analytics","Affiche le squelette analytics dans son slot pendant que le contenu team se diffuse séparément","Affiche les deux fichiers de chargement fusionnés","Échoue car les slots ne peuvent pas charger indépendamment"],"correctIndex":1,"explanation":"Les frontières de slots sont indépendantes, donc chaque région se diffuse ou retombe selon son propre horaire.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","loading-ui","streaming"]},
  {"id":1085,"type":"practical","question":"Un layout reçoit une prop de slot mais ne la rend jamais. La page du slot existe sous @filters. Que voit le visiteur ?","options":["Le contenu des filtres au-dessus de la page automatiquement","Une erreur de build pour la prop inutilisée","Rien depuis ce slot, car le rendu est le choix du layout","Le contenu des filtres dans la barre d’URL"],"correctIndex":2,"explanation":"Les props de slot sont des points de composition ; en omettre une retire simplement cette région du résultat.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","layouts"]},
  {"id":1086,"type":"practical","question":"app/@panel/settings/page.tsx existe à côté de app/page.tsx. Quelle URL atteint le panneau de paramètres ?","options":["/@panel/settings","/panel/settings","Aucune ; les panneaux ne se rendent qu’avec des changements de children","/settings avec le slot panel actif dans son layout"],"correctIndex":3,"explanation":"La route parente détermine l’URL tandis que la route du layout remplit le slot panel pour les sous-chemins correspondants.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","routing"]},
  {"id":1087,"type":"practical","question":"app/@modal/(.)photo/[id]/page.tsx et app/feed/photo/[id]/page.tsx sont appariés. Naviguer en douceur de /feed à /feed/photo/7 affiche ?","options":["La page du flux avec le dialogue photo dans le slot modal","Uniquement la page photo complète","Deux flux empilés","Un 404 car les routes entrent en conflit"],"correctIndex":0,"explanation":"L’interception remplit le slot en navigation douce tandis que children gardent le flux sous-jacent.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","intercepting-routes"]},
  {"id":1088,"type":"practical","question":"app/@sidebar/error.tsx existe. La page de la barre latérale lève une erreur pendant que la page principale va bien. Qu’est-ce qui se rend ?","options":["La page d’erreur de toute l’application","L’interface d’erreur de la barre latérale dans son slot, contenu principal intact","Un document blanc","La page not-found pour /"],"correctIndex":1,"explanation":"Les frontières d’erreur par slot contiennent les échecs à leur région, correspondant à une navigation indépendante.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","error-handling"]},
  {"id":1089,"type":"practical","question":"Un utilisateur tape /@team dans la barre d’adresse en attendant la page du slot team. Le résultat est ?","options":["Le slot team rendu en plein écran","Le layout avec team forcé dans children","Un 404, car @team n’est pas un segment d’URL","Une redirection vers /team"],"correctIndex":2,"explanation":"Les noms de slots ne forment jamais de segments de chemin, donc cette adresse ne correspond à aucune route.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes","routing"]},
  {"id":1090,"type":"practical","question":"app/@chart/default.tsx rend \"No chart\" et l’URL courante du tableau de bord n’a pas de sous-page chart. La région chart affiche ?","options":["Une erreur de slot sans correspondance","La page principale dupliquée","Rien jusqu’à l’ajout manuel d’une sous-page","\"No chart\" depuis le fichier de secours"],"correctIndex":3,"explanation":"default.tsx est le remplisseur désigné pour les slots sans route correspondante à l’URL courante.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes","topics":["parallel-routes"]},
  {"id":1091,"type":"practical","question":"app/feed/(.)photo/[id]/page.tsx intercepte quelle route canonique ?","options":["/photo/[id]","/feed/[id]","/[id]","/feed/photo/[id]"],"correctIndex":3,"explanation":"(.) cible le même niveau que feed, donc le segment intercepté se résout sous /feed.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes","routing"]},
  {"id":1092,"type":"practical","question":"Dans app/feed/gallery, (..)photo/[id] cible quelle route canonique ?","options":["/feed/photo/[id]","/feed/gallery/photo/[id]","/photo/[id]","/gallery/photo/[id]"],"correctIndex":0,"explanation":"Une montée depuis gallery atterrit au niveau feed avant de descendre dans photo.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes"]},
  {"id":1093,"type":"practical","question":"Dans app/a/b/c, (..)(..)item/[id] intercepte quelle route ?","options":["/a/b/c/item/[id]","/a/item/[id]","/item/[id]","/b/item/[id]"],"correctIndex":1,"explanation":"Deux montées depuis c atteignent le niveau a, puis item est ajouté.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes"]},
  {"id":1094,"type":"practical","question":"Dans app/deep/nested/view, (...)photo/[id] intercepte quelle route ?","options":["/deep/nested/view/photo/[id]","/deep/photo/[id]","/photo/[id]","/nested/photo/[id]"],"correctIndex":2,"explanation":"Trois points sont absolus, ciblant le segment photo au niveau racine depuis toute profondeur.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes"]},
  {"id":1095,"type":"practical","question":"Un utilisateur clique en douceur de /feed à /feed/photo/3, puis rafraîchit. Après rafraîchissement, il voit ?","options":["La modale toujours ouverte sur le flux","Le flux sans aucune photo","Un 404 depuis le dossier d’interception","La page photo complète à /feed/photo/3"],"correctIndex":3,"explanation":"Les chargements durs contournent l’interception et résolvent la page photo canonique directement.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes","navigating"]},
  {"id":1096,"type":"practical","question":"Fermer la modale photo revient à /feed. La position de défilement du flux est ?","options":["Préservée, car la page d’arrière-plan ne s’est jamais démontée","Réinitialisée en haut","Perdue car l’URL a changé","Restaurée depuis localStorage par le framework"],"correctIndex":0,"explanation":"Le contenu children sous-jacent est resté monté derrière le slot, donc son état d’interface survit à l’overlay.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes","parallel-routes"]},
  {"id":1097,"type":"practical","question":"app/@modal/(.)login/page.tsx se situe sous app. Cliquer un lien de connexion depuis /pricing navigue en douceur vers ?","options":["/pricing/login","/login comme modale sur pricing","/(.)login","Nulle part ; l’interception exige un segment feed"],"correctIndex":1,"explanation":"L’interception au même niveau depuis le slot racine superpose login pendant que pricing reste la page d’arrière-plan.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes","parallel-routes"]},
  {"id":1098,"type":"practical","question":"Un lien partageable vers /feed/photo/9 est ouvert dans un nouvel onglet par un ami. Il voit ?","options":["La modale sur le flux de quelqu’un d’autre","Le flux avec un dialogue forcé ouvert","La page photo autonome","Une redirection vers /feed"],"correctIndex":2,"explanation":"Les chargements à froid n’ont aucun contexte d’arrière-plan à préserver, donc la page canonique est le résultat correct.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes"]},
  {"id":1099,"type":"practical","question":"app/feed/modal/(..)photo/[id] a été placé en visant /feed/photo/[id]. Le dossier modal supplémentaire fait monter (..) vers ?","options":["/photo/[id] à la racine","/feed/modal/photo/[id]","Le fichier de layout","/feed/photo/[id]"],"correctIndex":3,"explanation":"Le comptage est relatif au dossier contenant, donc depuis feed/modal une montée atteint feed avant photo.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes"]},
  {"id":1100,"type":"practical","question":"Le dialogue intercepté contient un lien vers la photo canonique. Le suivre avec une intention de navigation dure via une ancre simple ferait ?","options":["Charger la page photo complète car c’est une requête de document","Être toujours intercepté automatiquement","Un conflit 409 avec le slot","Retirer entièrement l’URL"],"correctIndex":0,"explanation":"L’interception est liée au routage client doux ; les requêtes de document résolvent la route canonique.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes","topics":["intercepting-routes","navigating"]},
  {"id":1101,"type":"practical","question":"Un formulaire de connexion réussit et rend.\n\n```\n\n<Link href=\"/dashboard\" replace>\n\n```\n\nL’utilisateur appuie sur Retour. Qu’apparaît-il ?","options":["La page avant la connexion, car replace a écrasé l’entrée du formulaire","La page de connexion depuis l’historique","/dashboard à nouveau","Un état d’historique blanc"],"correctIndex":0,"explanation":"Replace échange l’entrée d’historique courante, donc Retour saute l’écran de connexion transitoire.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","navigating"]},
  {"id":1102,"type":"practical","question":"Un lien de grille produit utilise un href objet.\n\n```\n\n{ pathname: \"/item/[id]\", query: { id: \"kb-9\", ref: \"sale\" } }\n\n```\n\nQuelle URL est produite ?","options":["/item/[id]?id=kb-9&ref=sale","/item/kb-9?ref=sale","/kb-9?ref=sale","/item?id=kb-9"],"correctIndex":1,"explanation":"L’id remplit le segment entre crochets pendant que les autres valeurs de requête deviennent des paramètres de recherche.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","dynamic-routes"]},
  {"id":1103,"type":"practical","question":"En production, un lien de pied de page vers une page statique /pricing défile dans le viewport. Que fait Link avant tout clic ?","options":["Attend le clic, puis récupère tout","Rejette la navigation jusqu’au survol","Télécharge les ressources de pricing en arrière-plan via le prefetch","Ne précharge qu’après soumission"],"correctIndex":2,"explanation":"Les liens statiques visibles sont préchargés en production pour que la navigation suivante semble instantanée.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","performance"]},
  {"id":1104,"type":"practical","question":"Une liste d’articles rendue côté serveur mappe des articles vers des composants Link sans aucun fichier use client. Cliquer l’un navigue toujours en douceur car :","options":["Toute la page est secrètement devenue un Client Component","Les ancres naviguent toujours en douceur dans React","Le navigateur met la destination en cache","Link est fourni comme Client Component par le framework"],"correctIndex":3,"explanation":"Importer un Client Component du framework ne bascule pas son parent serveur dans le bundle client.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","server-components"]},
  {"id":1105,"type":"practical","question":"Un Link vers /docs#install est cliqué depuis le haut de /docs. Que fait le navigateur du hash ?","options":["Navigue vers l’ancre install de la même page","Ignore le hash et recharge","Précharge le fragment comme page séparée","Retire le hash de l’URL"],"correctIndex":0,"explanation":"Les href avec hash ciblent des ancres dans la page, donc le document existant défile au lieu de router.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","navigating"]},
  {"id":1106,"type":"practical","question":"Un clic du milieu sur un Link ouvre un nouvel onglet. Pourquoi cela fonctionne-t-il correctement ?","options":["Link appelle manuellement window.open","L’élément rendu est une vraie ancre avec un href que le navigateur gère nativement","Le clic du milieu est converti en router.push","Le prefetch ouvre l’onglet tôt"],"correctIndex":1,"explanation":"De vraies ancres préservent les gestes natifs du navigateur qu’un faux lien basé sur un bouton briserait.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking"]},
  {"id":1107,"type":"practical","question":"Un href de Link est \"https://example.com/docs\". Quelle navigation a lieu au clic ?","options":["Un routage client vers un miroir interne","Une réécriture au build vers /docs","Une navigation de document externe normale","Le prefetch du site externe"],"correctIndex":2,"explanation":"Les URL externes absolues sont laissées au navigateur plutôt qu’au routeur interne.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking"]},
  {"id":1108,"type":"practical","question":"Une barre d’onglets utilise\n\n```\n<Link href=\"/tab/a\" scroll={false}>\n```\n\npour préserver le défilement intérieur. Cliquer garde ?","options":["La position verticale de la page précédente","Le pied de page épinglé","Le niveau de zoom du navigateur","Rien ; l’exclusion de défilement désactive l’étape de retour en haut"],"correctIndex":3,"explanation":"scroll={false} exclut la réinitialisation par défaut en haut pour des interfaces gérant leurs propres conteneurs de défilement.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","navigating"]},
  {"id":1109,"type":"practical","question":"Les valeurs de requête dans un href objet contiennent un espace :\n\n```\n\n{ q: \"hello world\" }\n\n```\n\nL’URL produite contient ?","options":["Hello%20world encodé sûrement par le routeur","Un espace littéral","Un chemin plus-seul brisant la route","Une requête tronquée"],"correctIndex":0,"explanation":"Les href structurés sérialisent et encodent les valeurs, évitant des URL invalides issues d’une interpolation brute.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking"]},
  {"id":1110,"type":"practical","question":"Un lien dynamique /reports entre dans le viewport en production. Le prefetch chauffe quoi avant le clic ?","options":["Les données entières du rapport dynamique définitivement","La coquille de route jusqu’à sa frontière de chargement, pas des données finales périmées","Chaque rapport lié de la page","Rien, car les routes dynamiques ne se préchargent jamais"],"correctIndex":1,"explanation":"Le prefetch dynamique est partiel par conception, chauffant la coquille de navigation tout en gardant les données fraîches au moment du clic.","docUrl":"https://nextjs.org/docs/app/api-reference/components/link","topics":["linking","loading-ui"]},
  {"id":1111,"type":"practical","question":"Un bouton de filtre exécute.\n\n```\n\nrouter.replace(`/catalog?sort=${value}`, { scroll: false })\n\n```\n\nQu’advient-il de la grille et du défilement ?","options":["Un rechargement complet en haut","Une navigation douce re-rendant avec de nouveaux searchParams pendant que le défilement reste","Uniquement le texte de la barre d’adresse change, les données restent périmées","Une nouvelle entrée d’historique est empilée"],"correctIndex":1,"explanation":"Replace pilote une navigation cliente sans push d’historique ni réinitialisation du défilement, correspondant aux mises à jour de type filtre.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating"]},
  {"id":1112,"type":"practical","question":"Au survol, un menu appelle router.prefetch(\"/checkout\"). Le clic ultérieur en bénéficie car :","options":["Les données de checkout sont figées pour toujours","Les formulaires sont soumis automatiquement","La route a été chauffée à l’avance, réduisant la latence de navigation","Le cache du routeur est contourné"],"correctIndex":2,"explanation":"Le prefetch déplace le travail de route plus tôt, donc le clic se résout contre une charge déjà chauffée.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","linking"]},
  {"id":1113,"type":"practical","question":"Après l’édition d’un profil dans un formulaire client, le succès appelle router.refresh(). Le nom d’en-tête se met à jour mais l’état du formulaire reste car :","options":["Le refresh recharge le document","Le formulaire a été caché à React","Les cookies ont été effacés","Les charges serveur sont redemandées pendant que l’arbre client est préservé"],"correctIndex":3,"explanation":"Le refresh invalide les caches routeur/serveur pour les données courantes sans démonter les Client Components.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating"]},
  {"id":1114,"type":"practical","question":"Un lien de navigation compare usePathname() à \"/billing\" sur la page billing. La comparaison donne ?","options":["true, car le pathname courant est /billing","\"/invoices\", la prochaine route","null pendant chaque navigation cliente","Un objet avec des champs pathname"],"correctIndex":0,"explanation":"Le hook renvoie la chaîne de chemin courante, permettant des vérifications simples d’état actif.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating"]},
  {"id":1115,"type":"practical","question":"Pour /search?q=react&page=2, un Client Component journalise useSearchParams().get(\"q\"). Il journalise ?","options":["\"page\"","\"react\"","\"2\"","null"],"correctIndex":1,"explanation":"Le hook expose la chaîne de requête vivante comme params en lecture seule pour des lectures côté client.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating"]},
  {"id":1116,"type":"practical","question":"Un bouton appelle router.back() après un checkout réussi. L’utilisateur atterrit sur ?","options":["La page d’accueil toujours","Une page checkout rafraîchie","L’entrée d’historique précédente, comme avec un geste Retour du navigateur","L’écran de connexion"],"correctIndex":2,"explanation":"Le retour programmatique reflète la traversée d’historique, réutilisant l’entrée précédente et sa restauration de défilement.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating"]},
  {"id":1117,"type":"practical","question":"Une page pré-rendue statiquement utilise useSearchParams sans frontière Suspense autour de ce Client Component. `next build` signale ?","options":["Rien ; les pages statiques y renoncent automatiquement","Une erreur de type dans le layout","Uniquement un avertissement de performance","Une erreur de suspense manquant pour le Client Component utilisant les params de recherche"],"correctIndex":3,"explanation":"La génération statique ne peut pas résoudre les params de recherche vivants pendant le pré-rendu, donc une frontière est requise pour diffuser cette partie.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","streaming"]},
  {"id":1118,"type":"practical","question":"Une barre de progression a besoin d’événements de changement de route comme le Pages Router. Dans l’App Router, l’équipe utilise plutôt ?","options":["Un état de transition/pending surveillant la navigation vers le segment lent","router.events.on(\"routeChangeStart\")","Exclusivement window.onpopstate","Des horodatages onClick de Link"],"correctIndex":0,"explanation":"L’App Router modélise la navigation en attente avec des transitions React et des frontières de chargement plutôt qu’un émetteur d’événements singleton.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","loading-ui"]},
  {"id":1119,"type":"practical","question":"Cliquer push de /a à /b, puis Retour, renvoie le défilement à ?","options":["Le haut de /a toujours","La position tenue en quittant /a","Le pied de page de /b","Un décalage aléatoire issu du prefetch"],"correctIndex":1,"explanation":"Les entrées d’historique retiennent les positions de défilement, donc la navigation retour restaure où l’utilisateur était.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","linking"]},
  {"id":1120,"type":"practical","question":"Une page serveur essaie useRouter depuis next/navigation dans un fichier sans use client. Le build échoue car :","options":["Les routeurs ne peuvent pas être utilisés avec des liens","Les pages serveur ne peuvent pas du tout lire les URL","Les hooks de navigation exigent une frontière Client Component","next/navigation est propre au Pages Router"],"correctIndex":2,"explanation":"L’état du routeur navigateur est uniquement client, donc la navigation impérative doit vivre derrière une frontière use client.","docUrl":"https://nextjs.org/docs/app/getting-started/linking-and-navigating","topics":["navigating","client-components"]},
  {"id":1121,"type":"practical","question":"Avec la configuration { source: \"/blog/:slug\", destination: \"/posts/:slug\", permanent: true }, un GET vers /blog/hello répond ?","options":["200 avec le contenu du blog","une réécriture gardant /blog/hello visible","308 redirect vers /posts/hello","404 car :slug est littéral"],"correctIndex":2,"explanation":"Les redirections permanentes de configuration substituent les captures et utilisent un statut permanent mis en cache pour la nouvelle URL.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","configuration"]},
  {"id":1122,"type":"practical","question":"Un Server Component appelle permanentRedirect(\"/new-home\") pour une page d’accueil déplacée. Le navigateur reçoit ?","options":["307 vers /new-home","302 vers /new-home","200 rendant l’ancienne page","308 vers /new-home"],"correctIndex":3,"explanation":"La variante permanente signale un déplacement durable avec un 308, préservant la sémantique de la méthode de requête.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites"]},
  {"id":1123,"type":"practical","question":"Une requête vers /api/data est réécrite vers https://backend.internal/data. La barre d’adresse affiche ?","options":["/api/data, pendant que le contenu vient du backend","https://backend.internal/data","/data","Un avertissement de chaîne de redirection"],"correctIndex":0,"explanation":"Les réécritures externes proxifient invisiblement, donc les utilisateurs gardent l’URL de première partie.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites"]},
  {"id":1124,"type":"practical","question":"Une vraie app/promo/page.tsx existe et une réécriture afterFiles mappe /promo vers /sale. GET /promo sert ?","options":["La réécriture, remplaçant le système de fichiers","La vraie page promo, car afterFiles ne s’exécute que lorsqu’aucun fichier ne correspond","Une redirection vers /sale","Un conflit 409"],"correctIndex":1,"explanation":"afterFiles est la phase pour remplir les manques, donc les pages existantes ont priorité.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites"]},
  {"id":1125,"type":"practical","question":"La même vraie page est ciblée par une réécriture beforeFiles vers /sale. GET /promo sert maintenant ?","options":["La vraie page","Une redirection permanente","Le contenu /sale à l’URL /promo","La page de secours"],"correctIndex":2,"explanation":"beforeFiles s’exécute avant les vérifications du système de fichiers, masquant délibérément la vraie page.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites"]},
  {"id":1126,"type":"practical","question":"Un Route Handler s’exécute.\n\n```\n\nNextResponse.redirect(new URL(\"/home\", request.url))\n\n```\n\nPour une requête à shop.example.com/old, Location est ?","options":["Relative \"/home\"","http://localhost:3000/home","Undefined car les handlers exigent des chemins absolus tapés manuellement","https://shop.example.com/home"],"correctIndex":3,"explanation":"S’ancrer à request.url produit un Location absolu sur l’origine de la requête.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","route-handlers"]},
  {"id":1127,"type":"practical","question":"Une Server Action enregistre une commande puis appelle redirect(\"/orders/9\"). Rafraîchir la page de résultat fait quoi ?","options":["Charge la vue de la commande sans répéter la mutation","Reposte le formulaire de commande","Revient au formulaire","Duplique la commande"],"correctIndex":0,"explanation":"La redirection après post transforme le suivi en un GET sûr, donc les rafraîchissements sont des consultations idempotentes.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","server-actions"]},
  {"id":1128,"type":"practical","question":"Un Server Component non authentifié appelle redirect(\"/login?next=/billing\"). La réponse est ?","options":["Un formulaire de connexion 200 intégré","Une redirection temporaire portant la requête next","Une réécriture vers /login","La page billing avec un avertissement"],"correctIndex":1,"explanation":"redirect() avorte le rendu avec un 307 vers la destination relative fournie incluant sa requête.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites"]},
  {"id":1129,"type":"practical","question":"Le proxy redirige les requêtes /en/* sans cookie vers /en/login avant le routage. Une requête correspondante reçoit ?","options":["Le rendu de la page, puis une redirection cliente","Une réécriture vers le contenu de la page de connexion","Une redirection immédiate depuis le code proxy","Un 404 depuis le routeur"],"correctIndex":2,"explanation":"Le proxy s’exécute avant la route, donc sa réponse de redirection court-circuite le rendu.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","middleware"]},
  {"id":1130,"type":"practical","question":"Une redirection de configuration utilise permanent: false de /event vers /event-2026. Les navigateurs et caches la traitent comme ?","options":["Permanente et immuable","Une réécriture qui cache la destination","Invalide car les destinations doivent être permanentes par défaut","Temporaire, donc la correspondance peut plus tard être changée en sûreté"],"correctIndex":3,"explanation":"Les redirections non permanentes ne sont pas mises en cache comme des déplacements durables, préservant la flexibilité pour les campagnes.","docUrl":"https://nextjs.org/docs/app/guides/redirecting","topics":["redirects-rewrites","configuration"]},
  {"id":1131,"type":"practical","question":"app/page.tsx (serveur) importe app/widget.tsx marqué \"use client\" et passe { title: \"Hi\" }. Où Widget s’exécute-t-il ?","options":["Entièrement sur le serveur incluant ses hooks","Uniquement pendant la génération statique","Nulle part jusqu’au clic de l’utilisateur","Comme feuille cliente recevant des props sérialisables"],"correctIndex":3,"explanation":"La directive crée une frontière, donc Widget s’hydrate dans le navigateur avec la prop title sérialisée depuis le serveur.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","client-components"]},
  {"id":1132,"type":"practical","question":"Une page serveur essaie de passer un objet de connexion de base de données ouvert à un badge client. Que se passe-t-il ?","options":["La frontière rejette les props non sérialisables ; passer des données simples à la place","Cela fonctionne car les objets se sérialisent entièrement","La connexion est recréée dans le navigateur","React avertit mais livre le code socket"],"correctIndex":0,"explanation":"Seules des formes sérialisables traversent le réseau, donc extraire d’abord les champs nécessaires sur le serveur.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","client-components"]},
  {"id":1133,"type":"practical","question":"app/chart.tsx est \"use client\" et importe ./db pour requêter directement des lignes. Le build signale ?","options":["Succès ; le code client peut requêter des bases","Une erreur car db est du code serveur tiré dans le graphe client","La conversion automatique de db en route d’API","Un avertissement uniquement en développement"],"correctIndex":1,"explanation":"Les modules clients ne peuvent pas importer des implémentations uniquement serveur, donc la récupération doit déménager vers un parent serveur ou un handler.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","client-components"]},
  {"id":1134,"type":"practical","question":"Un layout serveur rend <ClientShell>{serverArticle}</ClientShell>, où serverArticle est composé dans le fichier de layout. La récupération des données de l’article s’exécute ?","options":["Dans le navigateur dans ClientShell","Dans un service worker","Sur le serveur pendant la composition des children pour l’enveloppe cliente","Après l’hydratation via un effet"],"correctIndex":2,"explanation":"Les children passés depuis un parent serveur s’exécutent côté serveur avant de traverser comme contenu rendu.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","client-components"]},
  {"id":1135,"type":"practical","question":"app/page.tsx importe une lourde bibliothèque de graphiques uniquement pour transformer des lignes sur le serveur et passe des tableaux simples à un petit graphique client. Impact sur le bundle navigateur ?","options":["La lourde bibliothèque est livrée à chaque visiteur","Doublé par duplication","Undefined jusqu’à analyse","Minimal, car les imports uniquement serveur restent hors du bundle client"],"correctIndex":3,"explanation":"Garder la transformation côté serveur est la façon standard d’utiliser de lourdes bibliothèques sans coût client.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","performance"]},
  {"id":1136,"type":"practical","question":"Une page serveur passe une fonction Server Action comme prop à un formulaire client. Pourquoi est-ce permis alors que les fonctions ordinaires ne le sont pas ?","options":["Les Server Actions sont des références du framework que le client peut invoquer sur le réseau","Les fonctions se sérialisent comme des chaînes","Le formulaire devient un Server Component","Les props sont évaluées dans le navigateur"],"correctIndex":0,"explanation":"Les actions traversent comme références invocables, l’exception conçue aux règles de props en données simples.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","server-actions"]},
  {"id":1137,"type":"practical","question":"app/page.tsx (serveur) rend\n\n```\n<Sidebar>{title}</Sidebar>\n```\n\noù Sidebar est un Server Component important ./menu-data. Le fetch de menu s’exécute ?","options":["Dans le navigateur après montage","Sur le serveur dans le cadre de l’arbre serveur","Uniquement au clic sur la barre latérale","Dans le cache du routeur client"],"correctIndex":1,"explanation":"La composition serveur directe garde tout le sous-arbre exécuté côté serveur.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components"]},
  {"id":1138,"type":"practical","question":"Un composant appelle window.addEventListener sans directive dans un fichier de page. Dans l’App Router, cette page est un Server Component, donc le build ?","options":["L’autorise car window est polyfillé","Déplace automatiquement le composant côté client","Échoue car les globaux navigateur et les hooks sont indisponibles sur le serveur","Avertit uniquement en production"],"correctIndex":2,"explanation":"L’interactivité doit être extraite dans un Client Component plutôt que de compter sur une conversion automatique.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","client-components"]},
  {"id":1139,"type":"practical","question":"Importer server-only en haut d’un module de données puis importer ce module depuis un fichier client produit ?","options":["Un succès silencieux avec la garde retirée","Une génération automatique de route d’API","Le chiffrement du contenu du module","Une erreur de build exposant la violation de frontière"],"correctIndex":3,"explanation":"La garde existe précisément pour échouer bruyamment lorsque du code serveur fuit vers le navigateur.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","client-components"]},
  {"id":1140,"type":"practical","question":"Une page serveur async attend db.products() et mappe des lignes vers <Price products={rows} />, rows étant des objets simples. Le Client Component Price reçoit ?","options":["Des données produit sérialisées qu’il peut rendre et avec lesquelles interagir","Des curseurs de base de données vivants","Les fonctions serveur utilisées pour requêter","Rien jusqu’à ce que l’hydratation récupère à nouveau"],"correctIndex":0,"explanation":"Les données de résultat simples sont la charge prévue traversant vers les feuilles interactives.","docUrl":"https://nextjs.org/docs/app/getting-started/server-and-client-components","topics":["server-components","data-fetching"]},
  {"id":1141,"type":"practical","question":"Une grande page d’article est rendue côté serveur, mais son bouton like a besoin de useState. Le plus petit changement correct est ?","options":["Extraire le bouton dans son propre fichier feuille client","Ajouter use client au fichier de page","Convertir le corps de l’article en code client","Déplacer la récupération dans le bouton"],"correctIndex":0,"explanation":"Pousser la frontière vers la feuille interactive garde l’article côté serveur et minimise le JS livré.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","performance"]},
  {"id":1142,"type":"practical","question":"app/shell.tsx (\"use client\") importe app/data-row.tsx qui n’a aucune directive, et data-row importe une bibliothèque de graphiques. Qu’est-ce qui est livré au navigateur ?","options":["Uniquement le source de shell.tsx","Shell plus data-row et la bibliothèque de graphiques comme graphe client","Rien, car data-row manquait d’une directive","Uniquement la bibliothèque de graphiques depuis un CDN"],"correctIndex":1,"explanation":"Les imports sous une frontière rejoignent le bundle client transitivement, avec ou sans directive.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","performance"]},
  {"id":1143,"type":"practical","question":"Une page serveur passe\n\n```\nonClick={() => db.log()}\n```\n\nà une prop de bouton client. La frontière signale ?","options":["Succès, les fonctions se sérialisent bien","Une conversion automatique en Server Action","Une erreur : prop non sérialisable traversant du serveur au client","Un avertissement uniquement au clic"],"correctIndex":2,"explanation":"Les fermetures ne peuvent pas traverser par valeur ; utiliser plutôt une référence de Server Action ou une prop sérialisable simple.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","server-components"]},
  {"id":1144,"type":"practical","question":"Un accordéon client enveloppe un contenu d’article rendu côté serveur passé comme children. Où l’article a-t-il été récupéré ?","options":["Dans l’accordéon après montage","Dans un Route Handler créé automatiquement pour lui","Nulle part ; les children ne peuvent pas transporter de contenu récupéré","Sur le parent serveur, puis passé à travers la frontière comme children rendus"],"correctIndex":3,"explanation":"La composition permet à une coquille interactive d’entourer du contenu serveur sans importer de modules serveur côté client.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","server-components"]},
  {"id":1145,"type":"practical","question":"Un basculeur de thème \"use client\" dans le layout racine garde son état de mode sombre pendant la navigation entre pages enfants car :","options":["Le layout client partagé reste monté pendant la navigation douce","L’état est stocké dans des cookies","Chaque page relit localStorage au montage","Les layouts sont du HTML statique"],"correctIndex":0,"explanation":"Les ancêtres montés préservent l’état client entre changements de routes enfants.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","layouts"]},
  {"id":1146,"type":"practical","question":"Un Server Component importe un composant Tabs client et passe tabsdata comme tableaux simples. Tabs s’hydrate car son fichier commence par ?","options":["\"use server\"","\"use client\"","Aucune directive n’est jamais nécessaire pour l’hydratation","\"use cache\""],"correctIndex":1,"explanation":"La directive sur le module Tabs lui-même en fait la frontière cliente dans la page serveur.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","server-components"]},
  {"id":1147,"type":"practical","question":"Un fichier client importe node:fs pour lire une configuration à la portée du module. Résultat du build de production ?","options":["Réussit ; les API Node sont polyfillées","Convertit fs en appel fetch","Échoue car les built-ins Node sont indisponibles dans le bundle navigateur","Échoue uniquement en développement"],"correctIndex":2,"explanation":"Le code du graphe client s’exécute dans des navigateurs où les API système de fichiers n’existent pas, donc le bundler le rejette.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","server-components"]},
  {"id":1148,"type":"practical","question":"Un compteur client affiche 5 dans le HTML rendu côté serveur, puis après l’hydratation affiche toujours 5 avant tout clic. C’est parce que :","options":["Les initialiseurs useState ne s’exécutent que côté client après le chargement","Le compteur a été converti en HTML statique","L’hydratation a été entièrement sautée","L’hydratation rejoue l’état initial issu du rendu serveur"],"correctIndex":3,"explanation":"Les Client Components se rendent une fois sur le serveur pour le premier affichage, puis s’hydratent avec un état initial correspondant.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components"]},
  {"id":1149,"type":"practical","question":"Une page du Pages Router utilise useState sans directive nulle part. Cela fonctionne car :","options":["Les pages du Pages Router sont des Client Components par défaut","Les directives sont aussi optionnelles dans les pages de l’App Router","useState a été polyfillé par le routeur","Le fichier est en fait un Server Component"],"correctIndex":0,"explanation":"La directive existe uniquement pour sortir du défaut serveur de l’App Router ; les pages Pages commencent côté client.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","pages-router"]},
  {"id":1150,"type":"practical","question":"Un widget client importe un fichier de Server Component pour le rendre à l’intérieur de lui-même. La restructuration correcte est ?","options":["Garder l’import ; les frontières sont consultatives","Rendre le Server Component dans un parent serveur et le passer comme children","Ajouter use server au widget","Déplacer le widget dans public"],"correctIndex":1,"explanation":"Le contenu serveur doit être composé hors du graphe client et remis comme children déjà rendus.","docUrl":"https://nextjs.org/docs/app/api-reference/directives/use-client","topics":["client-components","server-components"]},
  {"id":1151,"type":"practical","question":"Une page a besoin du produit et des avis, tous deux indépendants :\n\n```\nconst [p, r] = await Promise.all([fetchProduct(id), fetchReviews(id)]);\n```\nComment les requêtes s’exécutent-elles ?","options":["Strictement l’une après l’autre","En parallèle, toutes deux démarrées avant l’attente","Uniquement si le composant est côté client","Les avis attendent le rendu du produit"],"correctIndex":1,"explanation":"Promise.all démarre ensemble le travail indépendant, éliminant une cascade évitable.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching"]},
  {"id":1152,"type":"practical","question":"Une page appelle preload(id) sans attendre, rend un en-tête, et l’enfant attend getItem(id) construit avec React cache(). Pourquoi preload ?","options":["Pour récupérer deux fois par cohérence","Pour désactiver la mémoïsation","Pour démarrer la requête pendant le travail d’en-tête afin que l’attente de l’enfant se résolve plus tôt","Pour déplacer le fetch vers le navigateur"],"correctIndex":2,"explanation":"Le préchargement chevauche la latence réseau avec le rendu, et cache() garantit que les deux côtés partagent un seul résultat.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","caching"]},
  {"id":1153,"type":"practical","question":"Deux Server Components frères récupèrent la même URL de produit avec des options GET identiques dans un même rendu. Combien de requêtes réseau ont lieu ?","options":["Deux, une par composant","Zéro, car les frères partagent des props","Une par onglet du navigateur","Une, due à la mémoïsation par requête"],"correctIndex":3,"explanation":"Les GET identiques sont mémoïsés par passage de rendu, réduisant les doublons à une seule requête.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","caching"]},
  {"id":1154,"type":"practical","question":"Une page doit récupérer l’utilisateur, puis les commandes de cet utilisateur en utilisant son id. Attendre d’abord l’utilisateur est ?","options":["Nécessaire car les commandes dépendent du résultat utilisateur","Un bug que Promise.all répare","Requis uniquement dans les Client Components","Évitable en récupérant les commandes sans filtre"],"correctIndex":0,"explanation":"Les requêtes dépendantes ne peuvent pas démarrer avant l’existence de leur entrée, donc la séquence est intrinsèque, pas accidentelle.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching"]},
  {"id":1155,"type":"practical","question":"Un fetch serveur renvoie le statut 500 avec un corps d’erreur JSON, et le code ne vérifie jamais res.ok. La page rend probablement ?","options":["La frontière d’erreur automatiquement","Les champs d’erreur comme s’ils étaient des données produit","Une page blanche depuis React","Une redirection vers /500"],"correctIndex":1,"explanation":"fetch se résout sur les erreurs HTTP, donc du code sans vérification prend des charges d’erreur pour des données réussies.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","error-handling"]},
  {"id":1156,"type":"practical","question":"Une page serveur démarre fetch(url) sans await et passe la promesse à un Client Component utilisant use(). Le client affiche ?","options":["undefined définitivement","Le code source serveur","Un secours suspendu, puis les données résolues","Une erreur d’hydratation par conception"],"correctIndex":2,"explanation":"Remettre la promesse en cours permet au client de suspendre sur la même requête démarrée côté serveur.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","client-components","streaming"]},
  {"id":1157,"type":"practical","question":"Un Client Component de tableau de bord utilise SWR pour sonder les notifications toutes les 30 secondes, tandis que les pages marketing récupèrent côté serveur. La répartition se justifie car :","options":["SWR est exigé par le framework","La récupération serveur ne peut pas lire les URL","Le polling désactive globalement la génération statique","Les données vivantes par utilisateur conviennent à la récupération cliente ; le contenu public convient au rendu serveur"],"correctIndex":3,"explanation":"Les besoins de fraîcheur et de personnalisation diffèrent par surface, donc le côté de récupération devrait aussi différer.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","client-components"]},
  {"id":1158,"type":"practical","question":"Un layout récupère l’utilisateur de session une fois avec un helper en cache et chaque page de paramètres lit le même helper. Requêtes sous-jacentes par requête ?","options":["Une, partagée via cache()","Une par page plus une par layout","Zéro, car les layouts ne peuvent pas récupérer","Deux, car la mémoïsation est par composant"],"correctIndex":0,"explanation":"Envelopper la requête dans React cache() partage le résultat dans tout l’arbre de rendu.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","caching","layouts"]},
  {"id":1159,"type":"practical","question":"Un composant de recommandations lent récupère en lui-même sous Suspense, pendant que le contenu hero au-dessus est statique. Les visiteurs voient d’abord ?","options":["Rien jusqu’à la fin des recommandations","Le hero immédiatement, avec un secours seulement autour des recommandations","Une erreur pour toute la page","Le squelette des recommandations remplaçant le hero"],"correctIndex":1,"explanation":"La récupération au niveau composant avec une frontière proche diffuse les sections rapides sans attendre les lentes.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","streaming"]},
  {"id":1160,"type":"practical","question":"Après une mutation de Server Action, la page doit montrer des données serveur fraîches. L’action appelle couramment revalidatePath car :","options":["La récupération cliente est interdite après les mutations","Les actions ne peuvent pas renvoyer de données","Les lectures serveur en cache exigent une invalidation pour refléter l’écriture","Le routeur doit être reconstruit"],"correctIndex":2,"explanation":"Les écritures doivent invalider les lectures qui serviraient sinon un contenu en cache périmé.","docUrl":"https://nextjs.org/docs/app/getting-started/fetching-data","topics":["data-fetching","revalidation","server-actions"]},
  {"id":1161,"type":"practical","question":"Deux composants dans un même rendu récupèrent https://api.example.com/config avec cache: \"force-cache\". Au deuxième fetch dans la même séquence de requête de production, que se passe-t-il ?","options":["Une deuxième requête réseau est émise","La réponse est rejetée pour duplication","La réponse mémoïsée/en cache est réutilisée sans autre fetch","La page devient dynamique"],"correctIndex":2,"explanation":"Les fetchs identiques se réduisent via la mémoïsation et l’entrée Data Cache force-cache établie par le premier.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","data-fetching"]},
  {"id":1162,"type":"practical","question":"Un helper \"use cache\" getMenu(locale) est appelé avec \"en\" puis \"fr\" dans un même déploiement. Combien de requêtes sous-jacentes au maximum ?","options":["Une au total, la première locale l’emporte","Illimité, le cache ignore les arguments","Zéro après le premier build","Une par argument distinct pendant sa fraîcheur"],"correctIndex":3,"explanation":"Les arguments sérialisés clavent des entrées séparées, donc chaque locale calcule une fois et met en cache indépendamment.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching"]},
  {"id":1163,"type":"practical","question":"Une page rend Date.now() mais lit aussi headers(). En production, pourquoi chaque requête est-elle fraîche ?","options":["headers() est une API dynamique, excluant la route du cache statique","Date.now désactive le cache","Les routes statiques ne sont jamais mises en cache","L’horloge contourne React cache"],"correctIndex":0,"explanation":"Les entrées par requête forcent le rendu dynamique, donc aucune charge au build ne peut être réutilisée pour tous les visiteurs.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","headers","static-generation"]},
  {"id":1164,"type":"practical","question":"Une page statique pré-rendue au build montre l’horodatage du build à chaque visiteur jusqu’à revalidation. Quel cache contient ce rendu ?","options":["Uniquement le cache HTTP du navigateur","Le Full Route Cache stockant la charge statique","La mémoïsation par requête","Le cache de l’optimiseur d’images"],"correctIndex":1,"explanation":"Le Full Route Cache sert le résultat pré-rendu identique, ce qui explique la persistance de la valeur au build.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","static-generation"]},
  {"id":1165,"type":"practical","question":"Des entrées étiquetées \"products\" sont mises en cache sur trois pages. revalidateTag(\"products\") s’exécute. Qu’est-ce qui se rafraîchit à la prochaine fois ?","options":["Uniquement la page appelante","Tout le cache serveur incluant les sessions","Toutes les entrées partageant le tag products","Rien, les tags exigent aussi des appels par chemin"],"correctIndex":2,"explanation":"L’invalidation par tag est basée sur le groupe, expirant d’un coup chaque entrée correspondante entre routes.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","revalidation"]},
  {"id":1166,"type":"practical","question":"Naviguer en douceur ailleurs puis appuyer sur Retour revient instantanément à une page précédemment vue. Quelle couche permet cette vitesse ?","options":["Le cache de requêtes de base de données","Le cache d’images","Le précache du service worker","Le Router Cache client détenant la charge de la route visitée"],"correctIndex":3,"explanation":"Les charges de routes visitées retenues côté client font réutiliser l’arbre antérieur à la traversée d’historique.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","navigating"]},
  {"id":1167,"type":"practical","question":"cacheLife(\"hours\") est appliqué à un helper de statistiques. Par rapport à \"days\", ses entrées sont censées ?","options":["Expirer plus tôt, correspondant à un profil de fraîcheur plus court","Ne jamais expirer","Se mettre en cache uniquement dans le navigateur","Sauter l’invalidation par tag"],"correctIndex":0,"explanation":"Les profils encodent différentes fenêtres périmées, donc les données horaires se rafraîchissent plus souvent que les données journalières.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","revalidation"]},
  {"id":1168,"type":"practical","question":"Une fonction \"use cache\" renvoie les commandes de l’utilisateur courant clavent uniquement par nom de fonction. Deux utilisateurs connectés risquent ?","options":["Deux fois les hits de cache","De voir les commandes de l’utilisateur mises en cache en premier si l’identité n’est pas dans la clé","Un partitionnement automatique par utilisateur par le framework","Une erreur de build en production"],"correctIndex":1,"explanation":"Un cache partagé sans clés conscientes de l’identité est un risque de correction et de confidentialité pour des données par utilisateur.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","cookies"]},
  {"id":1169,"type":"practical","question":"```\nfetch(url, { cache: \"force-cache\" })\n```\n\nest appelé d’abord au build pour un endpoint de configuration. Une requête de production ultérieure le réutilise car :","options":["Les navigateurs mettent en cache les fetchs serveur","React mémoïse entre processus","Le Data Cache persiste la réponse entre requêtes","L’URL est ajoutée aux ressources public"],"correctIndex":2,"explanation":"force-cache stocke la réponse dans le Data Cache serveur pour réutilisation par des rendus suivants.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","data-fetching"]},
  {"id":1170,"type":"practical","question":"Dans un même rendu, getUser() enveloppé dans React cache() est invoqué par le layout et la page. Requêtes utilisateur sous-jacentes ?","options":["Une par composant","Zéro, cache() récupère lui-même","Une par navigation pour toujours","Une au total pour cette requête"],"correctIndex":3,"explanation":"React cache mémoïse par requête, donc tous les consommateurs partagent le premier calcul.","docUrl":"https://nextjs.org/docs/app/getting-started/caching","topics":["caching","data-fetching"]},
  {"id":1171,"type":"practical","question":"Une Server Action met à jour un article puis appelle revalidatePath(\"/blog/[slug]\", \"page\"). Quelles pages se régénèrent à la prochaine visite ?","options":["Uniquement l’URL littérale /blog/[slug]","Uniquement la page d’accueil","Chaque route de l’application","Toutes les pages d’articles de blog générées correspondant au modèle"],"correctIndex":3,"explanation":"Le modèle dynamique cible toute la famille de pages d’articles générées pour régénération.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","dynamic-routes"]},
  {"id":1172,"type":"practical","question":"Après revalidateTag(\"products\"), le prochain visiteur d’une liste de produits voit ?","options":["Des données produit régénérées récupérées fraîchement","Des produits périmés jusqu’au déploiement","Un 404 pour les pages étiquetées","Le nom du tag rendu comme contenu"],"correctIndex":0,"explanation":"Les entrées étiquetées invalidées se régénèrent à la demande à la prochaine requête.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","caching"]},
  {"id":1173,"type":"practical","question":"Un webhook POST /api/revalidate vérifie un en-tête secret, puis appelle revalidatePath(\"/news\"). Une requête avec un mauvais secret reçoit ?","options":["Une invalidation réussie quand même","Un rejet sans invalidation, car la vérification a échoué","Une redirection vers /news","Le contenu de la page news"],"correctIndex":1,"explanation":"Les webhooks authentifiés sont la garde empêchant des étrangers de forcer un churn de cache.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","route-handlers"]},
  {"id":1174,"type":"practical","question":"Une page ISR avec revalidate 60 est demandée à t=61, puis à nouveau après la fin du travail en arrière-plan. Que voient les deux visiteurs ?","options":["Tous deux voient un contenu flambant neuf en bloquant","Le premier voit 404, le second voit le contenu","Le premier voit le contenu périmé instantanément, le second voit le contenu régénéré","Tous deux voient pour toujours la version du build"],"correctIndex":2,"explanation":"Le stale-while-revalidate sert d’abord la copie vieillie et échange la régénération pour les requêtes suivantes.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","isr"]},
  {"id":1175,"type":"practical","question":"Un produit apparaît dans un fetch en cache étiqueté \"catalog\" et dans un en-tête aussi étiqueté \"catalog\". Un revalidateTag(\"catalog\") rafraîchit ?","options":["Uniquement la réponse du fetch, pas les pages rendues","Uniquement l’en-tête","Rien jusqu’à l’expiration des temporisations","Les deux surfaces partageant le tag à leurs prochains rendus"],"correctIndex":3,"explanation":"Les groupes de tags unissent chaque entrée dépendante, quel que soit le composant qui l’a récupérée.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","caching"]},
  {"id":1176,"type":"practical","question":"Une action enregistre un changement de paramètres et revalide le chemin, mais l’onglet ouvert affiche toujours les anciennes valeurs jusqu’à :","options":["Un rafraîchissement ou une navigation redemande la charge de la route","La fermeture définitive de l’onglet","Le redémarrage du serveur","La recompilation du CSS"],"correctIndex":0,"explanation":"L’invalidation affecte les requêtes futures ; les arbres clients montés ont besoin d’un rafraîchissement pour tirer la nouvelle charge.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","navigating"]},
  {"id":1177,"type":"practical","question":"revalidatePath(\"/dashboard\", \"page\") s’exécute après une action de facturation. La page feuille de facturation se régénère à la prochaine visite, pendant que les pages about ?","options":["Se régénèrent aussi","Ne sont pas affectées, car l’invalidation était limitée à la page","Renvoient 404","Perdent leurs layouts"],"correctIndex":1,"explanation":"La portée page limite le rayon d’impact à la feuille de la route nommée.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation"]},
  {"id":1178,"type":"practical","question":"Un fetch utilise.\n\n```\n\nnext: { revalidate: 30, tags: [\"menu\"] }\n\n```\n\nTrente secondes passent sans invalidation par tag. La prochaine requête ?","options":["Doit attendre un redéploiement","Lève une erreur car les tags ont expiré","Se régénère après avoir servi ou récupéré frais selon la fenêtre périmée","Lit le tag comme donnée"],"correctIndex":2,"explanation":"L’expiration temporelle et les tags sont des déclencheurs indépendants de la régénération de la même entrée.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","data-fetching"]},
  {"id":1179,"type":"practical","question":"Un éditeur change du contenu dans un CMS externe sans webhook. La page ISR se met éventuellement à jour car :","options":["Le CMS pousse vers les navigateurs","Les tags détectent automatiquement les modifications externes","Les pages statiques sondent directement le CMS","Son intervalle de revalidation expire et la régénération refetch"],"correctIndex":3,"explanation":"La revalidation temporelle est le filet de sûreté pour des changements que l’application n’a pas provoqués.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","isr"]},
  {"id":1180,"type":"practical","question":"Une action de mutation met à jour la base, revalide le chemin de liste, puis redirige vers lui. La destination montre ?","options":["Des données fraîches, car l’invalidation précède le rendu de redirection","Des données pré-mutation en cache","Une erreur de la redirection après écriture","Le formulaire à nouveau"],"correctIndex":0,"explanation":"Ordonner l’invalidation avant le GET de suivi garantit que la page vue reflète l’écriture.","docUrl":"https://nextjs.org/docs/app/getting-started/revalidating","topics":["revalidation","server-actions","redirects-rewrites"]},
  {"id":1181,"type":"practical","question":"Un build pré-rend une page marketing sans API dynamique. En production, la sortie du build la marque statique, ce qui signifie que les requêtes sont servies depuis ?","options":["La charge pré-rendue sans re-rendu","Un rendu serveur frais par visiteur","Uniquement le cache navigateur","Une réplique côté client"],"correctIndex":0,"explanation":"Les routes statiques sautent le rendu par requête car leur charge existe déjà depuis le build.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","caching"]},
  {"id":1182,"type":"practical","question":"output: \"export\" plus une Image distante optimisée par défaut dans une page. `next build` ?","options":["Réussit silencieusement avec des images optimisées","Signale que l’optimiseur d’images exige non optimisé ou un chargeur personnalisé pour les exports","Convertit l’image en Route Handler","Télécharge l’image dans public automatiquement"],"correctIndex":1,"explanation":"L’optimisation au moment de la requête ne peut pas s’exécuter sur un hôte statique, donc les exports exigent de y renoncer ou de fournir un chargeur.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","images"]},
  {"id":1183,"type":"practical","question":"Une page lit (await headers()).get(\"x-region\") pour choisir un contenu. Son type en production est ?","options":["Entièrement statique","Uniquement client","Dynamique, car l’en-tête varie par requête","Uniquement export"],"correctIndex":2,"explanation":"Les en-têtes par requête ne peuvent pas être connus au build, donc de telles routes se rendent dynamiquement.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","headers"]},
  {"id":1184,"type":"practical","question":"Une page générée statiquement contient un compteur client. Un visiteur peut cliquer le compteur car :","options":["Les pages statiques ne livrent aucun JavaScript","Le compteur est re-rendu par clic sur le serveur","La génération statique inclut un secours SPA","Les Client Components s’hydratent sur le HTML pré-rendu"],"correctIndex":3,"explanation":"Statique décrit la production du HTML, pas une absence d’interactivité cliente.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","client-components"]},
  {"id":1185,"type":"practical","question":"generateStaticParams énumère les locales \"en\" et \"fr\" pour app/[lang]/page.tsx. Après le build, quelles réponses sont servies depuis des charges pré-rendues ?","options":["/en et /fr","Uniquement /en","Toute langue que le visiteur préfère","Aucune jusqu’à la première requête"],"correctIndex":0,"explanation":"Chaque combinaison énumérée produit une page pré-rendue concrète.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","dynamic-routes"]},
  {"id":1186,"type":"practical","question":"Après `next build` avec output export, un hôte statique est pointé vers quel dossier ?","options":[".next/server","out/","public/","La racine du projet"],"correctIndex":1,"explanation":"L’export écrit un site statique autonome dans out/, prêt pour tout hôte de fichiers statiques.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","deployment"]},
  {"id":1187,"type":"practical","question":"Une page branche sur searchParams.q pour afficher des résultats. Au moment du build, son type devient ?","options":["Statique pour la requête vide","Un Client Component automatiquement","Dynamique, car q arrive par requête","Une route uniquement export"],"correctIndex":2,"explanation":"Des valeurs de requête sans borne ne peuvent pas être pré-rendues, donc la route se rend par requête.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","navigating"]},
  {"id":1188,"type":"practical","question":"```\nexport const dynamic = \"force-static\"\n```\n\nest ajouté à une page basée sur un fetch. En production, le résultat du fetch est traité comme ?","options":["Re-récupéré pour chaque visiteur","Envoyé uniquement au navigateur","Bloqué par le routeur","Mis en cache comme données statiques du build"],"correctIndex":3,"explanation":"Force-static affirme que la charge de la route est une donnée au build, mettant fortement ses fetchs en cache.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","caching"]},
  {"id":1189,"type":"practical","question":"Une coquille statique affiche le nom de l’utilisateur récupéré côté client après le chargement. Le nom n’était pas dans la sortie du build car :","options":["Les données par utilisateur doivent arriver côté client sur une page statique partagée","Les builds ne peuvent pas contenir de texte","Les noms sont chiffrés au build","Les pages statiques interdisent entièrement la personnalisation"],"correctIndex":0,"explanation":"Les pré-rendus partagés excluent l’identité ; des deltas clients personnalisent après livraison.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation","client-components"]},
  {"id":1190,"type":"practical","question":"Un catalogue generateStaticParams renvoie 500 slugs et le build prend des minutes à générer des pages. Le moteur de coût est ?","options":["La vitesse d’hydratation du navigateur","La production de 500 pré-rendus concrets au moment du build","Les manques de cache CDN","La taille du cache du routeur client"],"correctIndex":1,"explanation":"Le temps de build croît avec les routes énumérées car chacune est rendue d’avance.","docUrl":"https://nextjs.org/docs/app/guides/static-exports","topics":["static-generation"]},
  {"id":1191,"type":"practical","question":"Une page exporte revalidate = 45 et affiche un compteur de build. Les visites à t=0, t=20, t=46, et après régénération affichent des compteurs ?","options":["0, 20, 46, 46 avec blocage à 46","0, 0, 0 déclenchant le périmé, puis la valeur régénérée","0, 20, 46, 47 tous frais et bloquants","0 jusqu’au redéploiement"],"correctIndex":1,"explanation":"Dans la fenêtre, la copie en cache sert ; la première requête après expiration sert le périmé pendant la régénération pour la suivante.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","revalidation"]},
  {"id":1192,"type":"practical","question":"revalidate = false est exporté et la base change. Les visiteurs ne voient de nouvelles données qu’après ?","options":["45 secondes automatiquement","Leur prochain clic","Un redéploiement ou une invalidation explicite à la demande","L’expiration du cache navigateur"],"correctIndex":2,"explanation":"False désactive la régénération temporisée, donc la fraîcheur exige une reconstruction ou une invalidation délibérée.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","revalidation"]},
  {"id":1193,"type":"practical","question":"revalidate = 0 sur une page météo rend chaque visite ?","options":["Servir la météo du build pour toujours","Se régénérer uniquement en arrière-plan","Renvoyer l’export statique","Rendre des données serveur fraîches par requête"],"correctIndex":3,"explanation":"Zéro désactive la fenêtre ISR, demandant effectivement un rendu dynamique.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr"]},
  {"id":1194,"type":"practical","question":"Un nouveau slug /posts/launch est demandé après déploiement avec dynamicParams par défaut. Il est généré, puis :","options":["Mis en cache et soumis à l’expiration ISR de la route","Supprimé après une vue","Servi uniquement au demandeur sans cache pour toujours","Redirigé vers un frère statique"],"correctIndex":0,"explanation":"La génération à la demande alimente le même cycle de vie de cache ISR que les pages du build.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","dynamic-routes"]},
  {"id":1195,"type":"practical","question":"À t=10 dans une fenêtre de 600s, un webhook appelle revalidateTag pour le tag de la page. La prochaine requête voit ?","options":["L’ancien contenu jusqu’à t=600","Un contenu fraîchement régénéré, car l’à-la-demande contourne la temporisation","Une page déclencheur 404","Uniquement la réponse du webhook"],"correctIndex":1,"explanation":"L’invalidation à la demande accélère la régénération quel que soit l’état de la temporisation.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","revalidation"]},
  {"id":1196,"type":"practical","question":"La même configuration ISR est déployée comme output: \"export\" sur un hôte de fichiers. La régénération après expiration ?","options":["Fonctionne depuis les fichiers statiques","Se produit dans le navigateur de chaque visiteur","Ne peut pas s’exécuter, car aucun serveur n’existe pour régénérer","Déclenche un build GitHub Actions"],"correctIndex":2,"explanation":"L’ISR exige un runtime pour re-rendre les routes expirées ; les exports statiques se figent à la sortie du build.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","static-generation","deployment"]},
  {"id":1197,"type":"practical","question":"Deux visiteurs arrivent juste après l’expiration. Qu’est-ce que le second reçoit typiquement si la régénération est déjà terminée ?","options":["La même copie périmée toujours","Un squelette de chargement pour toujours","Une redirection vers l’accueil","La page régénérée"],"correctIndex":3,"explanation":"Une fois la régénération en arrière-plan terminée, le cache détient la charge fraîche pour les requêtes suivantes.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr"]},
  {"id":1198,"type":"practical","question":"Une page de catalogue utilise revalidate = 3600 et les éditeurs publient des corrections horaires avec un webhook de tag. La fraîcheur typique est ?","options":["Horaire au pire, mais les changements étiquetés par webhook apparaissent à la prochaine requête après invalidation","Exactement une heure toujours","Jamais, car les tags remplacent définitivement les temporisations","En temps réel à chaque frappe"],"correctIndex":0,"explanation":"Combiner les deux déclencheurs donne une fenêtre de péremption bornée avec des mises à jour instantanées pour des changements connus.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","revalidation"]},
  {"id":1199,"type":"practical","question":"Un visiteur à l’expiration reçoit un contenu périmé et se plaint immédiatement que la correction manque. L’explication correcte est :","options":["L’ISR a échoué silencieusement","Sa requête a déclenché une régénération en arrière-plan ; la requête suivante obtient la correction","La page n’a jamais été mise en cache","Les temporisations ne s’exécutent qu’à minuit"],"correctIndex":1,"explanation":"Le stale-while-revalidate échange intentionnellement la fraîcheur de cette réponse contre zéro latence ajoutée.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr"]},
  {"id":1200,"type":"practical","question":"Une page exporte revalidate = 120 mais lit des cookies pour personnaliser une bannière. La partie personnalisée force ?","options":["Un service purement statique pour tous","Un export de sortie automatique","Un rendu dynamique pour la route personnalisée","Un routage uniquement client"],"correctIndex":2,"explanation":"Une entrée cookie par requête entre en conflit avec une seule charge en cache, donc l’ISR seul ne peut pas la personnaliser.","docUrl":"https://nextjs.org/docs/app/guides/incremental-static-regeneration","topics":["isr","cookies","static-generation"]},
  {"id":1201,"type":"practical","question":"Une page a un en-tête statique et un graphique async lent dans Suspense. Le premier chunk envoyé contient ?","options":["Uniquement le graphique terminé","Rien jusqu’à la résolution du graphique","L’en-tête et le secours du graphique","Un message de frontière d’erreur"],"correctIndex":2,"explanation":"La coquille et le secours s’envoient tôt ; le chunk du graphique remplace le secours lorsque prêt.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming"]},
  {"id":1202,"type":"practical","question":"app/reports/loading.tsx existe et la page /reports attend des données. Naviguer en douceur depuis /home affiche immédiatement ?","options":["Une fenêtre navigateur blanche","La page d’accueil figée pour toujours","Un spinner de rechargement de document complet","Le squelette reports dans le layout partagé"],"correctIndex":3,"explanation":"Les frontières de chargement de segment fournissent un retour instantané pendant la diffusion de la destination.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","loading-ui"]},
  {"id":1203,"type":"practical","question":"Un seul géant Suspense enveloppe à la fois un titre rapide et un tableau lent. Le premier affichage du titre est retardé par ?","options":["Le tableau lent, car les deux partagent le secours","Rien, les frontières sont automatiquement par composant","Uniquement le layout","L’hydratation cliente"],"correctIndex":0,"explanation":"Des frontières grossières couplent les frères au membre le plus lent ; les séparer restaure une diffusion indépendante.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming"]},
  {"id":1204,"type":"practical","question":"Un layout async lent attend un fetch de menu avant de renvoyer les children. Les visiteurs ne voient la coquille qu’après ?","options":["La résolution de la page, les menus se diffusent plus tard par défaut","La résolution du menu, car les descendants attendent le layout","La fin de l’hydratation","L’expiration du cache du routeur"],"correctIndex":1,"explanation":"Les attentes des ancêtres bloquent le sous-arbre ; envelopper le menu lent lui-même dans Suspense dans le layout répare le blocage.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","layouts"]},
  {"id":1205,"type":"practical","question":"Deux sections sœurs ont chacune Suspense ; la gauche se résout en 100ms, la droite en 2s. À 150ms l’écran affiche ?","options":["Rien du tout","Les deux secours","Le contenu de gauche plus le secours de droite","Uniquement le contenu de droite"],"correctIndex":2,"explanation":"Des frontières indépendantes diffusent les achèvements lorsqu’ils finissent, pas au pas de charge.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming"]},
  {"id":1206,"type":"practical","question":"Un composant de recommandations diffusé lève une erreur et app/error.tsx enveloppe le segment. L’utilisateur voit ?","options":["La coquille remplacée par une erreur du navigateur","Le squelette de secours pour toujours","Une redirection vers un Route Handler /500","L’interface d’erreur pour cette région pendant que la coquille reste"],"correctIndex":3,"explanation":"Les frontières d’erreur participent au streaming, échangeant uniquement le sous-arbre échoué.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","error-handling"]},
  {"id":1207,"type":"practical","question":"Une coquille statique est pré-rendue et une salutation personnalisée se diffuse dans un trou Suspense. C’est la forme du rendu partiel préliminaire car :","options":["La coquille est en cache pendant que le trou dynamique se résout par requête","Toute la page est statique","La salutation est uniquement cliente","La coquille est exportée vers des fichiers"],"correctIndex":0,"explanation":"Une coquille statique plus des trous dynamiques diffusés est l’hybride définissant du pré-rendu partiel.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","static-generation","caching"]},
  {"id":1208,"type":"practical","question":"Les données totales de la page prennent toujours 3s, mais l’en-tête se peint à 100ms via le streaming. Quelle métrique s’améliore le plus directement ?","options":["La taille totale de transfert","La perception du temps jusqu’au premier octet/premier affichage","La latence de base de données","La taille du bundle JavaScript"],"correctIndex":1,"explanation":"Le streaming charge en tête le progrès visible même lorsque le temps d’achèvement est inchangé.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","performance"]},
  {"id":1209,"type":"practical","question":"loading.tsx est placé dans app/feed mais la navigation cible /orders sans aucun. Le lien cliqué affiche ?","options":["Le squelette du flux sur orders","Une erreur globale","Aucun squelette de segment, car orders n’en définit pas","La page du flux elle-même"],"correctIndex":2,"explanation":"Les fichiers loading se limitent uniquement à leur propre sous-arbre de segment.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","loading-ui","routing"]},
  {"id":1210,"type":"practical","question":"Un secours rend un squelette de Server Component avec les mêmes dimensions que le tableau à venir. Son objet au-delà des spinners est ?","options":["Mettre les données du tableau en cache","Démarrer le fetch deux fois","Désactiver l’hydratation","Réserver l’espace de layout et réduire le décalage lorsque le contenu arrive"],"correctIndex":3,"explanation":"Des secours assortis en taille gardent le layout stable pendant que le contenu diffusé remplace le placeholder.","docUrl":"https://nextjs.org/docs/app/guides/streaming","topics":["streaming","performance"]},
  {"id":1211,"type":"practical","question":"Un handler edge importe node:fs pour lire un modèle. En production, il échoue car :","options":["fs exige un Client Component","Les handlers ne peuvent jamais lire de fichiers","Le nom d’import a oublié .js","L’Edge Runtime manque des API système de fichiers Node"],"correctIndex":3,"explanation":"Les isolates edge exposent les standards du Web, pas le système de fichiers de Node, donc le travail de fichiers appartient au runtime Node.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","route-handlers"]},
  {"id":1212,"type":"practical","question":"Un handler de redirection géographique avec runtime \"edge\" lit des en-têtes de région forwardés et renvoie une redirection près de l’utilisateur. Pourquoi l’edge convient ?","options":["Le travail est minuscule, sensible à la latence et n’utilise que des API Web","Il exige un socket de base de données","Il rend une page complète par pays","Il stocke l’état dans des globaux"],"correctIndex":0,"explanation":"Les lectures d’en-têtes et les redirections sont exactement le travail léger et sensible à la proximité où excellent les isolates.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","redirects-rewrites"]},
  {"id":1213,"type":"practical","question":"Un handler edge signe des charges avec crypto.subtle.digest. Cela fonctionne car :","options":["Node crypto est polyfillé par Next.js","Web Crypto fait partie de la surface d’API de l’Edge Runtime","Les chiffrements sont désactivés à l’edge","Les handlers exécutent ReactDOMServer"],"correctIndex":1,"explanation":"Le Web Crypto standard remplace Node crypto pour les tâches de digest et de signature à l’edge.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime"]},
  {"id":1214,"type":"practical","question":"Un calcul de rapport d’une minute est déplacé dans un handler edge et expire. Le meilleur foyer est ?","options":["Un Client Component","Un export statique","Le runtime Node.js ou un travail en arrière-plan conçu pour le long travail","Le middleware proxy"],"correctIndex":2,"explanation":"Les budgets CPU edge conviennent à un travail court ; un calcul soutenu appartient à Node ou à des workers en file.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","performance"]},
  {"id":1215,"type":"practical","question":"Des compteurs mutables au niveau module dans un handler edge donnent des totaux incohérents entre requêtes car :","options":["Les compteurs sont chiffrés","Le mode strict de React les réinitialise","fetch vide l’état du module","Les isolates sont éphémères, donc les globaux ne persistent pas fiablement"],"correctIndex":3,"explanation":"Ne jamais stocker d’état autoritatif dans des globaux edge ; utiliser plutôt un store externe.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime"]},
  {"id":1216,"type":"practical","question":"Un handler utilise un pilote Postgres TCP avec runtime \"edge\". Le déploiement échoue ou plante car :","options":["Les sockets TCP bruts sont indisponibles dans l’Edge Runtime","Postgres interdit les régions edge","Les pilotes exigent TypeScript","Les handlers ne peuvent requêter des bases nulle part"],"correctIndex":0,"explanation":"Les pilotes basés sur sockets exigent le réseau Node ; l’accès aux données edge passe par des clients HTTP ou reste sur Node.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","data-fetching"]},
  {"id":1217,"type":"practical","question":"Retirer runtime = \"edge\" d’un handler qui lit des fichiers locaux le fait s’exécuter sur ?","options":["Le navigateur","Le runtime Node.js par défaut, restaurant les API Node","Un hôte statique","Le worker du Pages Router"],"correctIndex":1,"explanation":"Node est le runtime par défaut, donc retirer l’export ramène l’exécution aux API Node complètes.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","route-handlers"]},
  {"id":1218,"type":"practical","question":"Un handler edge A/B regroupe les utilisateurs par un en-tête cookie et réécrit vers une variante. Les gains de latence viennent de :","options":["Rendre des variantes dans le navigateur","Mettre des variantes en cache dans des globaux","Décider à l’edge avant le début du travail d’origine","Désactiver la terminaison TLS"],"correctIndex":2,"explanation":"Façonner la requête près de l’utilisateur évite un aller-retour à l’origine pour une décision de taille d’en-tête.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","middleware"]},
  {"id":1219,"type":"practical","question":"Un addon Node natif est importé par une route edge. Le problème de build/déploiement est :","options":["Les addons natifs exigent l’hydratation cliente","Les addons ne fonctionnent que dans le Pages Router","L’addon doit être déplacé dans public","Les modules natifs ne sont pas pris en charge dans les isolates"],"correctIndex":3,"explanation":"Les isolates exécutent du code standard du Web en bac à sable, excluant les binaires Node natifs.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime"]},
  {"id":1220,"type":"practical","question":"Une route edge renvoie Response.json({ region }) depuis des en-têtes de requête pour une sonde CDN proche. Son avantage sur Node est surtout ?","options":["Un démarrage à froid plus bas et une exécution plus proche pour une réponse triviale","De plus fortes garanties de cohérence","Un accès automatique à la base de données","La génération statique du JSON"],"correctIndex":0,"explanation":"Les réponses triviales et sensibles à la latence sont là où les gains de démarrage d’isolate comptent le plus.","docUrl":"https://nextjs.org/docs/app/api-reference/edge","topics":["edge-runtime","headers"]},
  {"id":1221,"type":"practical","question":"app/api/users/[id]/route.ts GET attend params pour /api/users/8 et renvoie { id }. Le corps JSON est ?","options":["{ \"id\": \"8\" }","{ \"id\": 8 }","{}","{ \"id\": \"users\" }"],"correctIndex":0,"explanation":"Les valeurs de segments capturées sont des chaînes, donc le handler échoue id comme \"8\".","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","dynamic-routes"]},
  {"id":1222,"type":"practical","question":"Seul GET est exporté dans app/items/route.ts. Une requête DELETE vers /items reçoit ?","options":["La réponse du handler GET","405 Method Not Allowed","Une erreur de rendu de page","Une redirection vers /items"],"correctIndex":1,"explanation":"Les verbes non implémentés n’héritent pas de l’export GET ; le framework les rejette explicitement.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers"]},
  {"id":1223,"type":"practical","question":"Un handler POST attend request.json() pour le corps {\"qty\":2} et renvoie total qty*10. Le corps de réponse est ?","options":["{ \"qty\": 2 }","Le texte brut de la requête","{ \"total\": 20 }","Un 204 vide"],"correctIndex":2,"explanation":"Les handlers analysent le corps entrant et calculent eux-mêmes le JSON sortant.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","data-fetching"]},
  {"id":1224,"type":"practical","question":"GET /api/search?q=shoes atteint un handler lisant request.nextUrl.searchParams.get(\"q\"). Il renvoie ?","options":["\"search\"","null","L’objet d’URL complète","\"shoes\""],"correctIndex":3,"explanation":"NextRequest analyse la requête, donc q lit shoes depuis l’URL de la requête.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","navigating"]},
  {"id":1225,"type":"practical","question":"Un handler construit.\n\n```\n\nNextResponse.json({ ok: true }, { status: 201 })\n\n```\n\nLe client reçoit ?","options":["201 avec le corps JSON","200 avec le corps","204 sans corps","Une redirection portant le JSON"],"correctIndex":0,"explanation":"Les options init définissent le statut pendant que l’aide sérialise la charge.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers"]},
  {"id":1226,"type":"practical","question":"Un handler définit un cookie via response.cookies.set(\"session\", \"abc\"). Où est-il livré ?","options":["Dans le corps JSON","Comme en-tête Set-Cookie sur la réponse","Automatiquement dans localStorage","Uniquement au prochain GET par le serveur"],"correctIndex":1,"explanation":"Les aides cookies de NextResponse émettent de vrais en-têtes Set-Cookie que le navigateur stocke.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","cookies"]},
  {"id":1227,"type":"practical","question":"Un handler GET renvoie Response.json({ version: 2 }) sans utiliser d’en-têtes, de cookies ni de données de requête. La production le traite comme ?","options":["Toujours dynamique par requête","Rendu côté client","Mis en cache statiquement par défaut","Une erreur exigeant force-static"],"correctIndex":2,"explanation":"Sans API dynamiques, les handlers GET peuvent être pré-rendus et mis en cache comme des routes statiques.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","caching"]},
  {"id":1228,"type":"practical","question":"Le même handler lit (await cookies()).get(\"cart\"). Sa posture de cache devient ?","options":["Toujours entièrement statique","Uniquement export","Mis en cache côté client pour toujours","Dynamique, car les cookies varient par requête"],"correctIndex":3,"explanation":"Les API dynamiques excluent le handler du cache statique pour cette ressource.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","cookies","caching"]},
  {"id":1229,"type":"practical","question":"Un handler POST de formulaire attend request.formData() et lit des champs fichier. Pourquoi formData plutôt que json() ?","options":["Les formulaires multipart exigent l’analyseur FormData pour exposer champs et fichiers","Les deux analysent à l’identique","json() est interdit dans les handlers","FormData enregistre automatiquement les téléversements"],"correctIndex":0,"explanation":"Choisir l’analyseur correspondant à l’encodage soumis est une responsabilité du handler.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","forms"]},
  {"id":1230,"type":"practical","question":"app/api/stock/route.ts existe à côté de app/api/stock/page.tsx après une refactorisation. `next build` ?","options":["Sert du JSON aux fetch et du HTML aux navigateurs","Échoue car page et route ne peuvent pas partager un segment","Les fusionne en un seul contrat","Choisit page.tsx silencieusement"],"correctIndex":1,"explanation":"Un segment doit choisir le rendu de page ou les réponses d’endpoint ; le conflit est une erreur de build.","docUrl":"https://nextjs.org/docs/app/getting-started/route-handlers","topics":["route-handlers","routing"]},
  {"id":1231,"type":"practical","question":"pages/api/echo.ts branche sur req.method === \"POST\" et renvoie req.body. Un POST avec JSON {\"a\":1} reçoit ?","options":["Un 404 car les méthodes exigent des fichiers séparés","Le corps analysé renvoyé en JSON","L’objet de flux brut sérialisé","Une redirection vers le même chemin"],"correctIndex":1,"explanation":"L’analyse par défaut transforme les corps JSON en objets req.body avant l’exécution du handler.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes"]},
  {"id":1232,"type":"practical","question":"Un handler n’autorise que POST et appelle sinon res.status(405).end(). Une requête GET reçoit ?","options":["La logique POST quand même","200 car GET est la valeur par défaut","405 avec un corps vide","Une page d’erreur rendue"],"correctIndex":2,"explanation":"Les gardes manuelles de méthode sont la façon dont des handlers à fonction unique imposent leur surface de verbes.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes"]},
  {"id":1233,"type":"practical","question":"pages/api/docs/[...slug].ts gère /api/docs/a/b. req.query.slug est ?","options":["\"a/b\"","\"b\"","undefined","[\"a\", \"b\"]"],"correctIndex":3,"explanation":"Les fichiers d’API catch-all collectent le reste dans un tableau de requête sous le nom du dossier.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","catch-all-routes"]},
  {"id":1234,"type":"practical","question":"Un handler de création s’exécute.\n\n```\n\nres.status(201).json({ id: \"7\" })\n\n```\n\nLe client voit ?","options":["201 Created avec le corps JSON","200 avec un champ id","Une redirection vers /api","Une réponse vide"],"correctIndex":0,"explanation":"La chaîne d’aide définit le statut et sérialise la charge en un appel.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes"]},
  {"id":1235,"type":"practical","question":"```\nconfig = { api: { bodyParser: false } }\n```\n\nest exporté. Dans le handler, req.body est ?","options":["Le JSON analysé comme d’habitude","Undefined ; le flux brut doit être lu manuellement","Un objet FormData","La chaîne de requête"],"correctIndex":1,"explanation":"Désactiver l’analyseur sert aux cas de charge brute tels que la vérification de signatures de webhook.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","configuration"]},
  {"id":1236,"type":"practical","question":"Un handler définit res.setHeader(\"Set-Cookie\", \"theme=dark; Path=/\"). Le navigateur stocke theme car :","options":["L’hydratation React lit les en-têtes res","Les cookies sont dérivés du corps JSON","La réponse porte un en-tête Set-Cookie standard","req.cookies est un état serveur inscriptible"],"correctIndex":2,"explanation":"La définition de cookie par en-tête est le mécanisme d’API Pages pour des réponses de type connexion.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","cookies"]},
  {"id":1237,"type":"practical","question":"Pour GET /api/items/42?verbose=true, req.query dans pages/api/items/[id].ts contient ?","options":["{ id: \"42\" } uniquement","{ verbose: \"true\" } uniquement","{}","{ id: \"42\", verbose: \"true\" }"],"correctIndex":3,"explanation":"Les valeurs de segment et les vrais paramètres de requête fusionnent dans un seul objet req.query.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","dynamic-routes"]},
  {"id":1238,"type":"practical","question":"Un handler enveloppe sa logique dans try/catch et en cas d’échec appelle.\n\n```\n\nres.status(500).json({ error })\n\n```\n\nUn throw de base de données donne ?","options":["Une réponse JSON 500 contrôlée","Un processus serveur planté","La frontière error.tsx la plus proche","Un blocage sans réponse"],"correctIndex":0,"explanation":"Les routes d’API gèrent leurs propres erreurs car aucune frontière React ne rend leur sortie.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","error-handling"]},
  {"id":1239,"type":"practical","question":"res.redirect(307, \"/new-home\") s’exécute dans un handler d’API Pages. Le client reçoit ?","options":["Une page rendue à /new-home","Une réponse de redirection 307 vers cet emplacement","Du JSON décrivant la redirection","Une réécriture gardant l’URL"],"correctIndex":1,"explanation":"L’aide res émet une vraie réponse de redirection contrairement aux appels de navigation dans la page.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","redirects-rewrites"]},
  {"id":1240,"type":"practical","question":"Pendant la migration, pages/api/ping.ts (req, res) devient app/api/ping/route.ts. Son export GET doit maintenant ?","options":["Garder res.status().json()","Rendre du JSX dans un layout","Renvoyer une Response telle que Response.json({ pong: true })","Exporter un composant par défaut"],"correctIndex":2,"explanation":"Les Route Handlers renvoient des Responses web depuis des exports de méthodes nommés, remplaçant le style d’aide res.","docUrl":"https://nextjs.org/docs/pages/building-your-application/routing/api-routes","topics":["api-routes","route-handlers"]},
  {"id":1241,"type":"practical","question":"Chaque ligne rend.\n\n```\n\n<form action={deletePost.bind(null, post.id)}>\n\n```\n\nCliquer Delete sur l’article 9 exécute l’action avec ?","options":["Aucun id ; la ligne est inconnue du serveur","L’objet article entier depuis le navigateur","L’id 9 lié avant les champs de formulaire soumis","Un id de chaîne de requête"],"correctIndex":2,"explanation":"Les arguments liés voyagent avec la référence d’action, identifiant la ligne cible côté serveur.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","forms"]},
  {"id":1242,"type":"practical","question":"Une action inline dans une page serveur capture une prop productId et supprime ce produit. Le client n’envoie jamais productId car :","options":["Il est lu depuis les cookies","Les formulaires injectent automatiquement les props","Les URL contiennent toujours des ids","La fermeture l’a capturé sur le serveur lors de sa définition"],"correctIndex":3,"explanation":"Les actions serveur inline ferment sur la portée serveur, évitant de faire confiance à des identifiants fournis par le client.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","server-components"]},
  {"id":1243,"type":"practical","question":"useOptimistic affiche instantanément une nouvelle tâche, puis l’action la rejette pour doublon. L’interface finit par ?","options":["Revenir à la liste autoritative sans la tâche optimiste","Rester bloquée sur la tâche fantôme","Dupliquer la tâche","Rediriger vers une page d’erreur"],"correctIndex":0,"explanation":"L’état optimiste est provisoire ; le résultat serveur le réconcilie ou le fait revenir en arrière.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","client-components"]},
  {"id":1244,"type":"practical","question":"Une action valide une entrée et renvoie { error: \"Title required\" } consommé par useActionState. Le formulaire affiche ?","options":["Une page d’erreur du framework levée","L’état d’erreur renvoyé à côté de l’entrée","Rien, car les actions ne peuvent pas renvoyer d’état","Un succès silencieux"],"correctIndex":1,"explanation":"Renvoyer un état de validation sérialisable est le canal de retour conçu pour les formulaires d’action.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","forms"]},
  {"id":1245,"type":"practical","question":"Avec JavaScript désactivé, soumettre un formulaire de Server Action fonctionne toujours car le navigateur effectue ?","options":["Un appel RPC websocket","Rien jusqu’au chargement des scripts","Un POST de formulaire natif vers l’endpoint de l’action","Une navigation GET préchargée"],"correctIndex":2,"explanation":"L’amélioration progressive signifie que le chemin sans JS est une simple soumission HTTP.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","forms"]},
  {"id":1246,"type":"practical","question":"Une action d’enregistrement met à jour la base, revalide la liste, puis appelle redirect(\"/posts\"). L’utilisateur atterrit sur ?","options":["Le formulaire avec les valeurs intactes","Une erreur car la redirection suit une écriture","La même URL repostant le formulaire","La liste des articles rafraîchie après la mutation"],"correctIndex":3,"explanation":"La redirection après post est le flux d’achèvement canonique pour les mutations d’action.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","redirects-rewrites","revalidation"]},
  {"id":1247,"type":"practical","question":"Une action vérifie currentUser() et lève une erreur lorsque la ressource appartient à quelqu’un d’autre. Une invocation directe fabriquée reçoit ?","options":["L’échec d’autorisation, car les vérifications vivent dans l’endpoint","Les données de l’autre utilisateur quand même","Un rendu client du formulaire","Un transfert automatique de propriété"],"correctIndex":0,"explanation":"L’autorisation au niveau endpoint est la seule frontière qu’un appelant direct ne peut pas contourner.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions"]},
  {"id":1248,"type":"practical","question":"Un bouton client enveloppe l’appel d’action dans startTransition et lit isPending. Pendant l’aller-retour serveur, le bouton ?","options":["Gèle tout le thread d’interface","Affiche un état pending/désactivé tout en restant responsive","Navigue immédiatement ailleurs","Réessaie l’action à répétition"],"correctIndex":1,"explanation":"L’état pending issu des transitions est la façon dont des actions lentes communiquent sans bloquer l’interaction.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","client-components"]},
  {"id":1249,"type":"practical","question":"Un module d’action marqué \"use server\" exporte aussi const VERSION = 1. Le résultat du build ?","options":["VERSION est partagée avec le client","VERSION devient un argument d’action","Une erreur : seules des fonctions async peuvent être exportées","La directive est ignorée pour les constantes"],"correctIndex":2,"explanation":"Les fichiers d’action au niveau module exposent uniquement des fonctions ; les constantes n’ont aucune représentation d’endpoint.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","typescript"]},
  {"id":1250,"type":"practical","question":"Un Client Component importe saveName depuis un fichier \"use server\" et l’appelle au clic. Où saveName s’exécute-t-il ?","options":["Dans le bundle navigateur","Dans un service worker","Pendant le pré-rendu statique","Sur le serveur via l’endpoint d’action"],"correctIndex":3,"explanation":"Les actions importées sont des références distantes ; l’exécution reste côté serveur quel que soit l’appelant.","docUrl":"https://nextjs.org/docs/app/guides/server-actions","topics":["server-actions","client-components"]},
  {"id":1251,"type":"practical","question":"Le matcher est [\"/admin/:path*\"]. Quelles requêtes exécutent le proxy ?","options":["Uniquement /admin exactement","Toutes les requêtes sauf admin","Aucune requête ; les tableaux désactivent la correspondance","/admin et tout ce qui se trouve en dessous"],"correctIndex":3,"explanation":"Le motif :path* couvre le sous-arbre admin tout en laissant les autres routes non filtrées.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","routing"]},
  {"id":1252,"type":"practical","question":"Le proxy lit un cookie de session ; absent sur /dashboard, il renvoie une redirection vers /login?next=/dashboard. Une visite anonyme obtient ?","options":["Une redirection avant le rendu du tableau de bord","La page du tableau de bord avec un avertissement","Une réécriture affichant le contenu de connexion à /dashboard","Un 404 pour cookies manquants"],"correctIndex":0,"explanation":"Le filtrage d’authentification au niveau du proxy court-circuite le rendu avec une réponse de redirection.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","cookies","redirects-rewrites"]},
  {"id":1253,"type":"practical","question":"Le proxy définit x-locale depuis Accept-Language via les en-têtes de requête de NextResponse.next(). Une page serveur le lit avec headers() et obtient ?","options":["Le nom d’en-tête Language original du navigateur modifié arbitrairement","La valeur x-locale définie par le proxy pour cette requête","undefined toujours, les en-têtes sont en lecture seule partout","La locale depuis le CSS"],"correctIndex":1,"explanation":"Les en-têtes de requête remplacés se propagent en aval, transmettant le contexte de locale aux composants serveur.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","headers"]},
  {"id":1254,"type":"practical","question":"matcher \"/((?!api|_next/static|_next/image|favicon.ico).*)\" — une requête vers /_next/static/chunk.js exécute-t-elle le proxy ?","options":["Oui, toutes les requêtes l’exécutent","Uniquement en développement","Non, le lookahead négatif exclut les chunks statiques","Uniquement pour POST"],"correctIndex":2,"explanation":"Le motif d’exclusion garde entièrement le trafic d’assets à l’écart du filtrage des requêtes.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","performance"]},
  {"id":1255,"type":"practical","question":"Le proxy réécrit /old-home en interne vers /home. La barre d’adresse du visiteur après le chargement affiche ?","options":["/home","Une URL vide","Le chemin du fichier proxy","/old-home tandis que le contenu de l’accueil s’affiche"],"correctIndex":3,"explanation":"Les réécritures mappent les destinations côté serveur sans changer l’URL visible.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","redirects-rewrites"]},
  {"id":1256,"type":"practical","question":"Le proxy ajoute X-Frame-Options via response.headers.set avant NextResponse.next(). Chaque page correspondante reçoit ?","options":["L’en-tête de sécurité sur sa réponse","L’en-tête uniquement en dev","Un cookie nommé X-Frame-Options","Rien, les en-têtes de réponse sont ignorés"],"correctIndex":0,"explanation":"La définition d’en-têtes de réponse est la façon dont le proxy durcit centralement toutes les réponses correspondantes.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","headers"]},
  {"id":1257,"type":"practical","question":"En fonction d’un cookie de thème, le proxy réécrit /page vers /page-dark. Deux visiteurs avec des cookies différents voient ?","options":["Un contenu identique dans tous les cas","Des variantes internes différentes sous la même URL visible","Une boucle de redirection","Leurs cookies supprimés"],"correctIndex":1,"explanation":"Les réécritures pilotées par cookie personnalisent le routage de façon invisible tandis que les métadonnées restent dans les en-têtes.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","cookies","redirects-rewrites"]},
  {"id":1258,"type":"practical","question":"Une vérification lourde en base de données s’exécute dans le proxy sans matcher sur un site majoritairement statique. Le coût retombe sur ?","options":["Le temps de build uniquement","Uniquement les routes connectées","Chaque requête correspondante, y compris les assets et les pages qui n’en avaient jamais besoin","L’optimisation d’images"],"correctIndex":2,"explanation":"Une interception non bornée multiplie le travail par requête ; les matchers existent pour limiter ce rayon d’impact.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware","performance"]},
  {"id":1259,"type":"practical","question":"Le proxy renvoie NextResponse.next() inchangé pour /about. Le rendu continue car :","options":["Le proxy a rendu la page lui-même","Une redirection a été émise en interne","Le matcher a exclu /about","Le laisser-passer permet au routage et au rendu de continuer normalement"],"correctIndex":3,"explanation":"next() est le signal explicite de poursuite dans le flux d’interception.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware"]},
  {"id":1260,"type":"practical","question":"Deux motifs de matcher sont [\"/account/:path*\", \"/checkout/:path*\"]. Une requête vers /pricing exécute-t-elle le proxy ?","options":["Non, elle ne correspond à aucun des deux motifs","Oui, les tableaux s’exécutent toujours partout","Uniquement sur POST","Uniquement après connexion"],"correctIndex":0,"explanation":"Les matchers en tableau sont une union de leurs motifs ; les chemins non correspondants sautent le proxy.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/proxy","topics":["middleware"]},
  {"id":1261,"type":"practical","question":"Deux cases cochées partagent name=\"tag\" avec les valeurs \"a\" et \"b\". L’action les collecte via ?","options":["formData.getAll(\"tag\") renvoyant [\"a\", \"b\"]","formData.get(\"tag\") renvoyant les deux","Un tableau formData.tags","Des cookies nommés tag"],"correctIndex":0,"explanation":"Les noms répétés forment une entrée à valeurs multiples que getAll matérialise sous forme de tableau.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms"]},
  {"id":1262,"type":"practical","question":"Un champ de fichier nommé avatar soumet photo.png. formData.get(\"avatar\") donne ?","options":["La chaîne \"photo.png\"","Un objet File décrivant le téléversement","Un chemin de système de fichiers serveur","undefined jusqu’au stockage"],"correctIndex":1,"explanation":"Les champs fichier arrivent comme des entrées File portant nom, type et contenu pour la validation.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms"]},
  {"id":1263,"type":"practical","question":"Un champ caché falsifié change id de 5 à 9 avant la soumission. Une action de suppression sûre réagit en ?","options":["Supprimant l’article 9 parce que le formulaire l’a dit","Ignorant entièrement les ids","Vérifiant que l’utilisateur courant possède la cible et en rejetant sinon","Redirigeant sans vérification"],"correctIndex":2,"explanation":"Les champs cachés sont contrôlés par le client, donc la validation de propriété fait partie de l’action.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms","server-actions"]},
  {"id":1264,"type":"practical","question":"Un composant Submit utilisant useFormStatus est rendu à côté du formulaire, pas à l’intérieur. Son indicateur pending vaut ?","options":["True pendant la soumission grâce au partage de contexte","Une erreur levée par le hook","La valeur de retour de l’action serveur","False, car le statut ne circule que vers les descendants"],"correctIndex":3,"explanation":"Le statut du formulaire est limité aux descendants ; les frères au-dessus du formulaire voient l’état inactif par défaut.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms","client-components"]},
  {"id":1265,"type":"practical","question":"La signature d’une action d’inscription est (prevState, formData) renvoyant { error }. Après une mauvaise soumission, useActionState expose ?","options":["L’objet d’erreur renvoyé comme état courant","L’erreur levée uniquement","Le DOM précédent du formulaire","Une redirection fraîche"],"correctIndex":0,"explanation":"Le chaînage d’état transforme les résultats de validation renvoyés en retour affichable.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms","server-actions"]},
  {"id":1266,"type":"practical","question":"Les boutons Save et Delete d’un même formulaire portent name=\"intent\". Cliquer sur Delete soumet intent comme ?","options":["\"save\", le premier bouton","\"delete\", la valeur du bouton soumis cliqué","Les deux valeurs","Rien, les boutons ont besoin de JS"],"correctIndex":1,"explanation":"La soumission native n’inclut que le bouton déclencheur activé, distinguant les deux intentions.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms"]},
  {"id":1267,"type":"practical","question":"Un champ title non contrôlé utilise defaultValue=\"Draft\" sans onChange. La saisie fonctionne et la soumission envoie ?","options":["Rien tant que l’état React ne se synchronise pas","Le defaultValue pour toujours","La valeur DOM actuelle comme FormData","Un avertissement de composant contrôlé"],"correctIndex":2,"explanation":"Les champs non contrôlés conservent les valeurs dans le DOM, que FormData lit au moment de la soumission.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms"]},
  {"id":1268,"type":"practical","question":"Une page de recherche utilise <form action=\"/search\"> avec method get et un input name=\"q\". La soumission navigue vers ?","options":["Un endpoint de Server Action","La même page sans changement d’URL","Une page de corps POST","/search?q=valeur-saisie comme nouvelle URL"],"correctIndex":3,"explanation":"Les formulaires GET encodent les champs dans la chaîne de requête, produisant une URL de résultats partageable.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms","navigating"]},
  {"id":1269,"type":"practical","question":"Itérer sur formData.entries() après avoir soumis name=Ada et role=admin visite ?","options":["Les entrées name et role dans l’ordre de soumission","Uniquement l’entrée name","Les en-têtes d’abord, puis les champs","Rien, les entrées sont côté client uniquement"],"correctIndex":0,"explanation":"L’itérateur entries expose chaque paire nom/valeur des contrôles valides.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms"]},
  {"id":1270,"type":"practical","question":"Un enfant client Submit dans le formulaire se désactive via le pending de useFormStatus pendant l’exécution de l’action. Le parent serveur rend le formulaire car :","options":["Le pending exige des composants serveur","L’enfant frontière gère l’interactivité tandis que la structure du formulaire reste composée côté serveur","Les formulaires ne peuvent pas contenir d’enfants client","useFormStatus fonctionne sans imbrication"],"correctIndex":1,"explanation":"Séparer le bouton en descendant client associe la propriété serveur du formulaire à une UI pending réactive.","docUrl":"https://nextjs.org/docs/app/guides/forms","topics":["forms","client-components"]},
  {"id":1271,"type":"practical","question":"Une Server Action s’exécute.\n\n```\n\n(await cookies()).set(\"session\", \"tok\", { httpOnly: true, secure: true, sameSite: \"lax\", path: \"/\" })\n\n```\n\nLa réponse du navigateur transporte ?","options":["Une entrée localStorage","Un Set-Cookie avec ces flags protégeant la session","Un paramètre de requête","Rien, les actions ne peuvent pas définir de cookies"],"correctIndex":1,"explanation":"Les actions produisent des réponses, donc les flags de cookie durcis reviennent comme instructions Set-Cookie.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies","server-actions"]},
  {"id":1272,"type":"practical","question":"Une page lit (await cookies()).get(\"theme\")?.value sans cookie theme envoyé. Elle rend ?","options":["La chaîne \"theme\"","Une erreur de build","undefined via le chaînage optionnel, géré par l’UI","Le cookie par défaut depuis public"],"correctIndex":2,"explanation":"Les cookies absents sont lus comme undefined, donc le chaînage optionnel donne une branche vide sûre.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies"]},
  {"id":1273,"type":"practical","question":"Un handler de déconnexion appelle (await cookies()).delete(\"session\"). Les navigateurs le suppriment quand path et domain ?","options":["Sont entièrement ignorés","Sont remplacés par /logout","Ne peuvent pas être connus, donc la suppression échoue","Correspondent aux valeurs utilisées lors de sa définition"],"correctIndex":3,"explanation":"L’identité d’un cookie inclut path et domain, donc la suppression doit cibler la même identité.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies","route-handlers"]},
  {"id":1274,"type":"practical","question":"Un composant serveur tente (await cookies()).set(\"x\", \"1\") pendant le rendu. Le framework ?","options":["Lève une erreur car les composants serveur ne peuvent pas définir de cookies pendant le rendu","Envoie le cookie avec le HTML streamé","Le diffère au client","Le stocke dans le Router Cache"],"correctIndex":0,"explanation":"Les écritures de cookies qui mutent la réponse appartiennent aux handlers ou aux actions, pas aux fonctions de rendu.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies","server-components"]},
  {"id":1275,"type":"practical","question":"Le proxy lit request.cookies.get(\"locale\")?.value pour choisir une réécriture. La valeur vient ?","options":["De localStorage synchronisé par React","De l’en-tête Cookie analysé par la requête enveloppée","D’une constante de build","De la réponse en cours de construction"],"correctIndex":1,"explanation":"Le proxy inspecte les cookies entrants avant le routage pour décider du chemin de la requête.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies","middleware"]},
  {"id":1276,"type":"practical","question":"getAll() sur le store de cookies pour une requête avec theme et cart renvoie ?","options":["Uniquement le premier cookie","Un tableau de chaînes d’en-tête brutes","Les deux entrées de cookie par nom","undefined"],"correctIndex":2,"explanation":"Le store énumère chaque cookie analysé plutôt que de simples recherches singulières.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies"]},
  {"id":1277,"type":"practical","question":"Un cookie est défini avec path \"/shop\". Une requête vers /admin transporte-t-elle ce cookie ?","options":["Oui, les chemins sont décoratifs","Uniquement pour POST","Uniquement si secure: true est retiré","Non, les navigateurs limitent l’envoi selon le chemin du cookie"],"correctIndex":3,"explanation":"La portée par chemin est appliquée par le navigateur lors du choix des URL qui reçoivent le cookie.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies"]},
  {"id":1278,"type":"practical","question":"Un Route Handler lit theme via (await cookies()).get(\"theme\") pour personnaliser du JSON. Cette lecture fait passer le handler en ?","options":["Gestion dynamique par requête","Mise en cache statique","Export de sortie","Rendu client"],"correctIndex":0,"explanation":"Les réponses dépendantes des cookies varient par visiteur et ne peuvent pas être une seule charge mise en cache.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies","route-handlers","caching"]},
  {"id":1279,"type":"practical","question":"Définir maxAge: 0 dans\n\n```\ncookies().set(\"promo\", \"\", { maxAge: 0, path: \"/\" })\n```\n\na pour effet de ?","options":["Rendre le cookie permanent","Expirer immédiatement le cookie promo","Doubler sa durée de vie","Le marquer httpOnly"],"correctIndex":1,"explanation":"Un max-age nul est l’instruction standard d’expiration immédiate pour les navigateurs.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies"]},
  {"id":1280,"type":"practical","question":"Du code client tente document.cookie pour lire un cookie de session défini avec httpOnly: true. Il trouve ?","options":["La valeur de session","Un jeton chiffré","Aucune entrée lisible pour ce cookie dans document.cookie","Les logs du serveur"],"correctIndex":2,"explanation":"HttpOnly cache délibérément les cookies à JavaScript tandis que les navigateurs les envoient toujours au serveur.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/cookies","topics":["cookies","client-components"]},
  {"id":1281,"type":"practical","question":"La config headers() définit X-Content-Type-Options: nosniff pour la source \"/:path*\". Une réponse de page le transporte car :","options":["Les pages doivent s’y inscrire par composant","Les navigateurs l’ajoutent par défaut","Les en-têtes de config s’appliquent centralement aux réponses correspondantes","L’en-tête ne s’applique qu’en dev"],"correctIndex":2,"explanation":"La config déclarative attache l’en-tête à chaque réponse correspondante sans code de page.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","configuration"]},
  {"id":1282,"type":"practical","question":"Un composant serveur appelle (await headers()).set(\"x-frame-options\", \"DENY\") pour durcir la sortie. Que se passe-t-il ?","options":["La réponse gagne l’en-tête","L’en-tête est mis en file pour le prochain rendu","Il devient un cookie","Cela échoue : les en-têtes renvoyés sont en lecture seule pour les requêtes entrantes"],"correctIndex":3,"explanation":"Le durcissement des réponses vit dans la config, le proxy ou les réponses de handler, pas dans une mutation au rendu.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","server-components"]},
  {"id":1283,"type":"practical","question":"Derrière un proxy de confiance, un handler lit x-forwarded-for comme \"203.0.113.7, 10.0.0.2\". Le client d’origine est le mieux identifié comme ?","options":["203.0.113.7, la première entrée ajoutée par la chaîne de confiance","10.0.0.2, le dernier saut","L’en-tête Host","undefined derrière des proxys"],"correctIndex":0,"explanation":"Les proxys de confiance ajoutent des sauts, donc la première adresse représente le client d’origine.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers"]},
  {"id":1284,"type":"practical","question":"Un handler journalise (await headers()).get(\"USER-AGENT\") pour un client envoyant User-Agent: Bot/1. La casse du nom d’en-tête ?","options":["Doit correspondre exactement ou renvoyer null","Est insensible à la casse selon la sémantique de Headers","Lève une erreur sur les noms en majuscules","Seuls les noms en minuscules existent"],"correctIndex":1,"explanation":"La recherche d’en-tête normalise la casse, donc les constantes majuscules conventionnelles sont sûres.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","route-handlers"]},
  {"id":1285,"type":"practical","question":"h.get(\"x-missing\") sans cet en-tête de requête renvoie et `?? \"anon\"` donne ?","options":["\"\" puis \"\"","undefined puis \"anon\" malgré les types","null puis \"anon\"","Une exception"],"correctIndex":2,"explanation":"Le repli nullish gère le null documenté pour les en-têtes absents.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers"]},
  {"id":1286,"type":"practical","question":"Un route handler renvoie NextResponse.json(body) après response.headers.set(\"Cache-Control\", \"public, max-age=60\"). Les clients reçoivent ?","options":["Du JSON sans indications de cache","Une redirection au lieu de JSON","L’en-tête uniquement sur POST","Le JSON avec l’en-tête Cache-Control explicite"],"correctIndex":3,"explanation":"Les réponses construites par le handler sont l’endroit où les en-têtes de cache par endpoint doivent vivre.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","route-handlers","caching"]},
  {"id":1287,"type":"practical","question":"Une page se branche sur Accept-Language depuis headers() alors que la même URL était auparavant statique. En production, elle est maintenant rendue ?","options":["Dynamiquement par requête","Statique avec la langue du premier visiteur","Toujours côté client uniquement","Comme un fichier exporté"],"correctIndex":0,"explanation":"Une sortie dépendante de la langue varie par requête, ce qui annule un pré-rendu partagé unique.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","caching"]},
  {"id":1288,"type":"practical","question":"Le proxy définit l’en-tête de requête x-user-role=admin pour une session de confiance. Une page lisant headers().get(\"x-user-role\") voit ?","options":["L’en-tête role original du navigateur","admin, écrasé par le proxy pour le code en aval","null, car les proxys ne peuvent pas définir d’en-têtes","Uniquement la valeur du cookie"],"correctIndex":1,"explanation":"L’écrasement des en-têtes de requête est le canal autorisé du proxy vers le rendu.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","middleware"]},
  {"id":1289,"type":"practical","question":"La config headers applique Cache-Control uniquement à la source \"/api/:path*\". Une page à /about reçoit-elle cet en-tête ?","options":["Oui, les en-têtes de config sont globaux","Uniquement en développement","Non, le motif le limite aux réponses API","Uniquement après une redirection"],"correctIndex":2,"explanation":"Les motifs de chemin bornent la politique à la famille de réponses visée.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","configuration"]},
  {"id":1290,"type":"practical","question":"Un Route Handler lit request.headers.get(\"content-type\") pour \"application/json\" avant d’analyser. D’où vient-il ?","options":["Du store next/headers()","D’un cookie","De la réponse qu’il va construire","De la Request web entrante livrée au handler"],"correctIndex":3,"explanation":"Les handlers inspectent directement la requête brute, y compris son type de contenu.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/headers","topics":["headers","route-handlers"]},
  {"id":1291,"type":"practical","question":"Le titre des métadonnées du layout est\n\n```\n{ default: \"Trail Shop\", template: \"%s · Trail Shop\" }\n```\n\net une page définit title \"Boots\". Le <title> rendu est ?","options":["\"Trail Shop\"","\"%s · Trail Shop\"","\"Boots\"","\"Boots · Trail Shop\""],"correctIndex":3,"explanation":"Les titres string des enfants passent par le template ancêtre tandis que les valeurs par défaut servent les pages sans titre.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata","layouts"]},
  {"id":1292,"type":"practical","question":"Une page définit title: { absolute: \"Checkout\" } sous ce même layout de template. Le titre devient ?","options":["\"Checkout\"","\"Checkout · Trail Shop\"","\"Trail Shop\"","\"%s Checkout\""],"correctIndex":0,"explanation":"Les titres absolus contournent délibérément les templates ancêtres pour un contrôle exact.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata"]},
  {"id":1293,"type":"practical","question":"metadataBase est https://shop.example.com et openGraph.images est \"/og/boots.png\". Les crawlers reçoivent ?","options":["\"/og/boots.png\"","https://shop.example.com/og/boots.png","Relatif au chemin de la page courante","Rien, les images ont besoin de littéraux absolus"],"correctIndex":1,"explanation":"metadataBase résout les chemins d’assets relatifs par rapport à l’origine du site.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata"]},
  {"id":1294,"type":"practical","question":"generateMetadata utilise parent pour lire le titre du layout et ajoute le slug. Pourquoi passer parent ?","options":["Pour muter le composant layout","Pour récupérer les cookies","Pour construire le titre enfant à partir des métadonnées ancêtres résolues","Pour ignorer params"],"correctIndex":2,"explanation":"L’argument parent fournit les métadonnées ancêtres déjà résolues pour la composition.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata"]},
  {"id":1295,"type":"practical","question":"Une page exporte.\n\n```\n\nmetadata = { robots: { index: false, follow: false } }\n\n```\n\nLes moteurs de recherche sont invités à ?","options":["L’indexer avec des liens nofollow","La mettre en cache pour toujours","La rendre statiquement","Ne pas indexer la page et ne pas suivre ses liens"],"correctIndex":3,"explanation":"Les champs robots deviennent des directives de crawl spécifiques à ce segment.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata"]},
  {"id":1296,"type":"practical","question":"Le layout définit description \"All gear\", une page ne définit que title \"Tents\". La description émise est ?","options":["\"All gear\" héritée du layout","Vide","\"Tents\"","Le slug"],"correctIndex":0,"explanation":"La fusion au niveau des champs conserve les valeurs par défaut ancêtres que la page n’a pas remplacées.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata","layouts"]},
  {"id":1297,"type":"practical","question":"alternates.canonical est \"/gear\" avec metadataBase défini. Le lien canonical se résout en ?","options":["Un href relatif sans hôte","L’URL canonique absolue sur l’origine metadataBase","Le titre de la page","L’URL du parent le plus proche"],"correctIndex":1,"explanation":"Les alternates canoniques se résolvent par rapport à metadataBase comme les autres URL de métadonnées relatives.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata"]},
  {"id":1298,"type":"practical","question":"Un\n\n```\nexport const viewport = { themeColor: \"#111827\", width: \"device-width\" }\n```\n\nséparé est ajouté. Son theme-color appartient où ?","options":["Dans metadata.title","Dans une variable CSS uniquement","Dans la meta viewport générée par l’export viewport","Dans les métadonnées robots"],"correctIndex":2,"explanation":"Les réglages viewport vivent dans leur propre export dans les conventions actuelles de l’App Router.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata"]},
  {"id":1299,"type":"practical","question":"generateImageMetadata renvoie trois ids pour un segment opengraph-image. Les métadonnées sociales incluent ?","options":["Uniquement la première image","Aucune image car la génération est uniquement statique","Des images du dossier public à la place","Trois variantes d’image générées pour le segment"],"correctIndex":3,"explanation":"Plusieurs descripteurs étendent la convention en plusieurs assets d’images sociales.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata","images"]},
  {"id":1300,"type":"practical","question":"Une page et son generateMetadata appellent tous deux un getPost(slug) enveloppé par cache() de React. Les requêtes base de données s’exécutent ?","options":["Une fois par rendu, partagées par les deux","Deux fois, une par consommateur","Zéro, les métadonnées ne s’exécutent qu’au build","Une fois par visiteur pour toujours"],"correctIndex":0,"explanation":"Les helpers mémoïsés alignent les métadonnées et le corps sur une seule récupération sous-jacente.","docUrl":"https://nextjs.org/docs/app/api-reference/functions/generate-metadata","topics":["metadata","data-fetching","caching"]},
  {"id":1301,"type":"practical","question":"Une Image hero 1200x800 déclare width={1200} height={800}. Avant l’arrivée du fichier, l’espace réservé correspond à ?","options":["Le ratio 3:2, empêchant un décalage","Un placeholder carré","La totalité du viewport","Rien tant que les dimensions ne sont pas mesurées par JS"],"correctIndex":0,"explanation":"Des dimensions connues réservent la vraie boîte de ratio, donc les pixels tardifs ne poussent pas le contenu environnant.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images","performance"]},
  {"id":1302,"type":"practical","question":"Avec fill, le parent a position:relative, width 100%, aspect-ratio 16/9. L’image se comporte comme ?","options":["Sa taille en pixels naturelle, débordant de la boîte","Couvrant la boîte parente tandis que object-fit gouverne le recadrage","Une miniature flottante","hidden jusqu’au survol"],"correctIndex":1,"explanation":"Fill épingle l’image au parent positionné, dont la boîte de ratio pilote désormais la mise en page.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images"]},
  {"id":1303,"type":"practical","question":"remotePatterns autorise https cdn.example.com pathname \"/media/**\". Quel src est autorisé ?","options":["http://cdn.example.com/media/a.png","https://cdn.example.com/private/a.png","https://cdn.example.com/media/a.png","https://other.example.com/media/a.png"],"correctIndex":2,"explanation":"Chaque champ du motif doit correspondre, donc seul le chemin media en https sur cet hôte est valide.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images","next-config"]},
  {"id":1304,"type":"practical","question":"Un hero distant utilise placeholder=\"blur\" sans blurDataURL. La production signale ?","options":["Un flou généré automatiquement","La suppression silencieuse de la prop","Un squelette rendu côté client à la place","Une erreur indiquant que les placeholders blur distants ont besoin de blurDataURL"],"correctIndex":3,"explanation":"L’optimiseur ne peut pas inventer un échantillon de flou pour des fichiers distants arbitraires, donc la prop exige des données.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images"]},
  {"id":1305,"type":"practical","question":"Un PNG importé statiquement est rendu sans props width ni height. C’est autorisé car :","options":["L’import porte les dimensions intrinsèques connues au build","Les dimensions sont optionnelles partout","Le mode fill est implicite","Le navigateur mesure après le chargement"],"correctIndex":0,"explanation":"Les imports statiques exposent width et height depuis l’asset lui-même, satisfaisant la réservation de mise en page sans props.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images"]},
  {"id":1306,"type":"practical","question":"Une grille de miniatures sous la ligne de flottaison utilise le loading par défaut. Au chargement initial, le navigateur tend à ?","options":["Télécharger toutes les miniatures avec empressement","Différer les miniatures hors écran jusqu’à proximité du viewport","Bloquer le premier rendu sur toutes","Utiliser priority pour chacune"],"correctIndex":1,"explanation":"Le lazy par défaut dépense la bande passante sur le contenu visible d’abord.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images","performance"]},
  {"id":1307,"type":"practical","question":"Un hero LCP définit quality={50} au lieu de la valeur par défaut. Effet attendu par rapport à la qualité par défaut ?","options":["Des fichiers plus gros, des bords plus nets","Aucun changement sur les octets","Une charge plus petite avec d’éventuels artefacts de compression","Une conversion en SVG"],"correctIndex":2,"explanation":"La qualité échange directement la fidélité contre des octets transférés dans les variantes optimisées.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images","performance"]},
  {"id":1308,"type":"practical","question":"Un SVG téléversé par un utilisateur est passé à un src distant de next/image sans activer le support SVG. L’optimiseur ?","options":["Le sert assaini automatiquement","Le convertit en PNG","Le rend comme composant client","Le rejette car le service de SVG est une option explicite pour la sécurité"],"correctIndex":3,"explanation":"Le contenu script potentiel dans les SVG fait du service par le framework une option explicite et prudente.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images"]},
  {"id":1309,"type":"practical","question":"Une image de séparateur décoratif utilise alt=\"\". Les lecteurs d’écran la traitent comme ?","options":["Décorative et ignorée","Une image nommée vide","Une erreur d’image cassée","Un titre"],"correctIndex":0,"explanation":"Un alt vide est le signal sémantique pour les images purement décoratives.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images"]},
  {"id":1310,"type":"practical","question":"sizes=\"(max-width: 768px) 100vw, 50vw\" est défini sur une image de carte en deux colonnes sur desktop. Un téléphone privilégie des candidats proches de ?","options":["50vw de la largeur du téléphone","100vw, l’emplacement pleine largeur mobile","Le plus grand candidat toujours","Un simple placeholder flou"],"correctIndex":1,"explanation":"La condition média correspond à la mise en page mobile, indiquant au navigateur que l’image s’affiche en pleine largeur.","docUrl":"https://nextjs.org/docs/app/getting-started/images","topics":["images","performance"]},
  {"id":1311,"type":"practical","question":"Du texte grec s’affiche avec la police de secours système malgré une police latine chargée. Le loader a déclaré uniquement subsets: [\"latin\"]. Le correctif est ?","options":["Désactiver l’ajustement","Ajouter le subset \"greek\" pour ces glyphes","Augmenter le temps de blocage display","Déplacer la police dans public"],"correctIndex":1,"explanation":"Les subsets définissent quelles plages de glyphes sont générées ; les plages manquantes basculent forcément en secours.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts"]},
  {"id":1312,"type":"practical","question":"Un loader ne demande que weight \"400\" mais les titres utilisent font-weight 700. Les titres s’affichent avec ?","options":["De vrais glyphes 700 du même fichier","Une erreur au build","Un gras synthétisé ou de secours, car aucune police 700 n’a été générée","Une expansion automatique de police variable"],"correctIndex":2,"explanation":"Les graisses sont générées uniquement comme déclarées, donc les graisses non déclarées ne peuvent pas apparaître par magie.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts"]},
  {"id":1313,"type":"practical","question":"localFont reçoit des entrées src pour Regular.woff2 weight 400 et Bold.woff2 weight 700. Le CSS font-weight 700 se résout en ?","options":["Regular étiré artificiellement uniquement","Un téléchargement Google Fonts","Le gras système toujours","Le fichier local Bold déclaré"],"correctIndex":3,"explanation":"Les descripteurs multi-src mappent chaque graisse à son fichier au sein d’une même famille de polices.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts"]},
  {"id":1314,"type":"practical","question":"className={inter.className} est appliqué à <body>. Le texte des enfants devient ?","options":["Inter dans tout le sous-arbre via l’héritage de font-family","Inter uniquement pour l’élément body lui-même","Monospace depuis la valeur par défaut du loader","Non stylé jusqu’à l’hydratation"],"correctIndex":0,"explanation":"font-family s’hérite, donc une classe au niveau du body stylise tout l’arbre rendu.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts","css"]},
  {"id":1315,"type":"practical","question":"variable: \"--font-display\" est configuré mais aucun CSS n’utilise var(--font-display). L’effet visible est ?","options":["La police s’applique partout automatiquement","Seule la propriété personnalisée est définie ; aucun élément ne change de famille tant que le CSS ne la consomme pas","Une erreur de build","Tailwind la détecte sans config"],"correctIndex":1,"explanation":"Les variables sont des jetons qui attendent que le CSS les référence sur les éléments choisis.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts","css"]},
  {"id":1316,"type":"practical","question":"display: \"optional\" est utilisé sur une police hero sur réseau lent. Le premier rendu montre probablement ?","options":["Du texte vide jusqu’à la police","La police depuis un CDN instantanément","Le texte de secours, avec éventuellement aucun remplacement dans cette vue","Une erreur de mise en page"],"correctIndex":2,"explanation":"Optional accepte un rendu de secours au lieu de risquer des délais de FOUT sur des connexions faibles.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts","performance"]},
  {"id":1317,"type":"practical","question":"adjustFontFallback: false est défini sur une police qui se remplace. Par rapport au défaut, le décalage au swap du texte est ?","options":["Entièrement éliminé","Inchangé car les métriques n’ont jamais d’importance","Converti en FOIT","Probablement plus grand car les métriques de secours ne sont plus alignées"],"correctIndex":3,"explanation":"L’ajustement des métriques existe pour dompter ce décalage, donc le désactiver revient à un dimensionnement de secours simple.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts","performance"]},
  {"id":1318,"type":"practical","question":"Le loader de police est instancié dans le corps d’un composant à chaque rendu plutôt qu’au scope module. Le coût est ?","options":["Une identité de loader instable et un partage manqué entre les rendus","Les polices sont téléchargées à chaque rendu","Un nom de famille différent à chaque fois","Les composants serveur deviennent des clients"],"correctIndex":0,"explanation":"La création du loader au niveau supérieur est le pattern stable documenté pour les objets de police partagés.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts"]},
  {"id":1319,"type":"practical","question":"preload: false est défini sur une police d’affichage rarement utilisée. Les polices de texte principales ne sont pas affectées car :","options":["Le preload est global","Le preload s’applique par loader, donc seule cette police est différée","Toutes les polices partagent une même file de preload","Les polices d’affichage ne peuvent pas être préchargées"],"correctIndex":1,"explanation":"Le contrôle du preload par police permet au texte critique de rester précoce tandis que les polices décoratives attendent.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts","performance"]},
  {"id":1320,"type":"practical","question":"Une police variable est chargée avec axes { wght: [\"100..900\"] }. font-weight 650 en CSS s’affiche ?","options":["Le fichier statique le plus proche uniquement","Une erreur de build pour les graisses fractionnaires","Une graisse interpolée depuis l’axe variable","Le gras système"],"correctIndex":2,"explanation":"Les axes variables interpolent en douceur sur la plage déclarée dans un seul fichier.","docUrl":"https://nextjs.org/docs/app/getting-started/fonts","topics":["fonts"]},
  {"id":1321,"type":"practical","question":"Un script de thème doit définir une classe avant le premier rendu. Il est placé comme Script inline beforeInteractive dans le layout racine. Pourquoi là ?","options":["N’importe quelle page fonctionnerait autant","Les scripts dans les pages s’exécutent au build","Seule l’injection beforeInteractive au layout racine atteint le HTML initial assez tôt","Les scripts inline interdisent les ids"],"correctIndex":2,"explanation":"L’exécution avant peinture nécessite un placement au niveau document que les scripts de page ne peuvent pas fournir.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","layouts"]},
  {"id":1322,"type":"practical","question":"Un Script d’analytics utilise strategy=\"lazyOnload\". Les visiteurs interagissent avant son chargement car :","options":["Le script est cassé","L’analytics ne s’exécute que sur les serveurs","lazyOnload bloque l’hydratation","Il attend intentionnellement le temps idle du navigateur après le travail critique"],"correctIndex":3,"explanation":"Le report à l’idle est le but même de cette stratégie pour les tiers non critiques.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","performance"]},
  {"id":1323,"type":"practical","question":"Un composant serveur passe onLoad à Script et le build échoue. Le correctif est de rendre ce Script à l’intérieur de ?","options":["Un wrapper composant client","Un route handler","Le dossier public","Un export de métadonnées"],"correctIndex":0,"explanation":"Les callbacks de chargement sont des gestionnaires d’événements client, donc le composant hôte a besoin d’une frontière client.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","client-components"]},
  {"id":1324,"type":"practical","question":"Un Script inline définit window.__analytics = true mais omet id. Next.js signale ?","options":["Un succès silencieux avec un nom généré","Une erreur indiquant que les scripts inline exigent un id pour l’identification","Une conversion automatique en JSON-LD","Un avertissement CSS"],"correctIndex":1,"explanation":"Le contenu inline est indexé par id, et le framework impose cette identité.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts"]},
  {"id":1325,"type":"practical","question":"Le même Script d’analytics id=\"analytics\" est rendu par deux branches de layout affichées ensemble. Le nombre d’exécutions est ?","options":["Deux, une par branche","Zéro lors d’une navigation douce","Un, dédupliqué par id","Un par onglet navigateur pour toujours"],"correctIndex":2,"explanation":"Des ids stables permettent au composant de réduire les doublons en un seul chargement géré.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts"]},
  {"id":1326,"type":"practical","question":"Un widget de chat qui doit être prêt après l’hydratation utilise la stratégie par défaut. Quand se charge-t-il ?","options":["Avant le HTML","Au temps idle du navigateur des jours plus tard","Uniquement au clic","Après que la page est devenue interactive"],"correctIndex":3,"explanation":"afterInteractive est l’équilibre par défaut pour les widgets nécessaires peu après le chargement.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts"]},
  {"id":1327,"type":"practical","question":"Une balise <script src> brute est déposée dans du JSX d’une page serveur au lieu de next/script. L’avantage géré perdu est ?","options":["La planification par stratégie, la déduplication et les callbacks de chargement","Le script cesse totalement de fonctionner","Le rendu React","La livraison HTTPS"],"correctIndex":0,"explanation":"Les balises brutes s’exécutent sans gestion, perdant les garanties de planification que le composant existe pour fournir.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts"]},
  {"id":1328,"type":"practical","question":"onReady journalise \"ready\" à la fois au premier chargement et après une navigation client de retour vers la page. Cela correspond au but de onReady car :","options":["Il se déclenche aussi au build","Il signale la disponibilité au montage à travers les navigations","Il remplace la config de stratégie","Il s’exécute sur le serveur"],"correctIndex":1,"explanation":"Les callbacks ready couvrent le cycle de vie de montage répété que les hooks de chargement unique manquent.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","client-components"]},
  {"id":1329,"type":"practical","question":"Un Script beforeInteractive est placé par erreur dans une page feuille. Le résultat côté framework est ?","options":["Il fonctionne comme afterInteractive","Il se déplace automatiquement dans le head depuis n’importe quel composant","Il lève une erreur car l’injection pré-interactive est réservée au layout racine","Il est converti en lazyOnload"],"correctIndex":2,"explanation":"Les restrictions de placement protègent le contrat d’injection précoce contre une mauvaise utilisation accidentelle en profondeur dans l’arbre.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","layouts"]},
  {"id":1330,"type":"practical","question":"Une balise marketing avec strategy=\"afterInteractive\" concurrence l’hydratation sur un téléphone lent. Passer à lazyOnload améliore principalement ?","options":["La précision d’analytics à la milliseconde","Les garanties d’ordre d’exécution des scripts","La vitesse de rendu serveur","L’interactivité initiale en reportant le travail non critique au temps idle"],"correctIndex":3,"explanation":"Différer les tiers différables est un arbitrage direct sur le budget INP et LCP.","docUrl":"https://nextjs.org/docs/app/api-reference/components/script","topics":["scripts","performance"]},
  {"id":1331,"type":"practical","question":"Un composant utilise styles.card depuis card.module.css. L’attribut class rendu contient ?","options":["La chaîne littérale \"card\" globalement","Rien, les modules rendent des objets de style","Le nom de fichier card.module.css","Un nom de classe scopé généré, unique à ce module"],"correctIndex":3,"explanation":"Les CSS Modules hachent les noms locaux, donc styles.card se résout en sélecteur scopé généré.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":1332,"type":"practical","question":"Le layout racine cesse d’importer globals.css après une refactorisation. Les pages existantes perdent ?","options":["Les resets globaux et les styles de base partout","Uniquement le rendu serveur","L’hydratation client","Le chargement des polices"],"correctIndex":0,"explanation":"Supprimer le point d’entrée global unique retire la base partagée de toutes les routes.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css","layouts"]},
  {"id":1333,"type":"practical","question":"Un layout de groupe marketing importe marketing.css avec un reset de section, tandis que le groupe app ne le fait pas. Le reset s’applique à ?","options":["Toutes les routes du site","Uniquement les routes du groupe marketing portant ce layout","Uniquement les composants serveur","Aucune route ; le CSS de groupe est ignoré"],"correctIndex":1,"explanation":"L’emplacement limite les charges globales au sous-arbre dont le layout les importe.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css","route-groups","layouts"]},
  {"id":1334,"type":"practical","question":"Un fichier .scss utilise $brand-color défini dans variables.scss importé en haut. Après installation de sass, le CSS compilé utilise ?","options":["Le texte littéral \"$brand-color\"","Une variable CSS runtime automatiquement","La valeur résolue de la variable dans les déclarations","Rien, les imports SCSS sont ignorés"],"correctIndex":2,"explanation":"La compilation Sass substitue les variables avant que le navigateur ne voie la feuille de style.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":1335,"type":"practical","question":":root définit --surface: white et une media query dark la remplace par #111. Un composant utilisant var(--surface) en mode sombre obtient ?","options":["white toujours","Une valeur vide car les variables ont besoin de modules","La valeur claire jusqu’au rechargement","#111 depuis la surcharge media correspondante"],"correctIndex":3,"explanation":"Les propriétés personnalisées se propagent selon les conditions media comme les déclarations ordinaires.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":1336,"type":"practical","question":"Le CSS d’un package de carrousel est importé une fois dans le layout racine. Les pages utilisant le carrousel obtiennent ?","options":["Les styles du vendor regroupés avec l’import global","Aucun style tant qu’une balise link n’est pas ajoutée","Des styles inline générés par slide","Une erreur de build pour le CSS vendor"],"correctIndex":0,"explanation":"Les imports CSS de package sont la manière standard d’apporter les styles de composants tiers.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":1337,"type":"practical","question":"Deux fichiers globaux définissent body margin ; reset.css est importé avant theme.css dans le layout racine. À spécificité égale, le gagnant est ?","options":["reset.css toujours","theme.css, plus tard dans l’ordre source","L’ordre alphabétique","Celui que le navigateur a récupéré en premier"],"correctIndex":1,"explanation":"À spécificité égale, c’est l’ordre de cascade qui tranche, ce qui fait de la séquence d’import le mécanisme de surcharge.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":1338,"type":"practical","question":"Une classe Tailwind dark:bg-black est utilisée avec la stratégie class configurée. Elle s’applique quand ?","options":["L’OS préfère le sombre, automatiquement","JavaScript bascule un cookie","Une classe dark est présente sur un ancêtre selon la stratégie configurée","La page est générée statiquement"],"correctIndex":2,"explanation":"La stratégie de variante décide du déclencheur ; la stratégie class se base sur une classe ancêtre.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":1339,"type":"practical","question":"Dans un module CSS,\n\n```\n:global(.no-scroll) { overflow: hidden; }\n```\n\ncible ?","options":["Une classe scopée générée","Uniquement les éléments avec un attribut data","Rien ; :global est invalide","La classe globale .no-scroll depuis n’importe où"],"correctIndex":3,"explanation":":global est l’échappatoire explicite au scoping des modules pour les hooks partagés.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css"]},
  {"id":1340,"type":"practical","question":"Autoprefixer traite user-select: none dans le pipeline. Les anciens navigateurs WebKit reçoivent ?","options":["Des variantes préfixées comme -webkit-user-select aux côtés de la propriété standard","Aucune déclaration du tout","Un polyfill JavaScript à la place","Une erreur exigeant des préfixes manuels"],"correctIndex":0,"explanation":"L’automatisation des préfixes permet au CSS moderne rédigé de fonctionner sur la matrice de navigateurs supportés.","docUrl":"https://nextjs.org/docs/app/getting-started/css","topics":["css","configuration"]},
  {"id":1341,"type":"practical","question":"app/settings/page.tsx lève une erreur ; app/settings/error.tsx existe. Visiter /settings affiche ?","options":["L’UI d’erreur de settings tandis que le layout racine reste en place","Un document vide","La page not-found globale","Le contenu de la page /about"],"correctIndex":0,"explanation":"La frontière de segment ne remplace que son sous-arbre de page, laissant le chrome environnant utilisable.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","layouts"]},
  {"id":1342,"type":"practical","question":"app/billing/layout.tsx lui-même lève une erreur, avec app/billing/error.tsx à côté. Quelle frontière peut l’attraper ?","options":["billing/error.tsx, même segment","Une frontière plus haut comme la gestion d’erreur du segment racine","Aucune frontière n’attrape jamais les layouts","Le fichier loading de billing"],"correctIndex":1,"explanation":"Une frontière de segment se trouve à l’intérieur de son layout, donc les échecs de layout ont besoin d’une frontière ancêtre.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","layouts"]},
  {"id":1343,"type":"practical","question":"Le layout racine lève une erreur pendant le rendu et app/global-error.tsx existe. Qu’est-ce qui se rend quand même ?","options":["Rien du tout","Le fallback d’erreur de settings","L’UI d’erreur globale avec son propre html et body","Un layout racine partiellement stylé"],"correctIndex":2,"explanation":"L’erreur globale remplace le document racine défaillant, c’est pourquoi le fichier fournit le squelette.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","layouts"]},
  {"id":1344,"type":"practical","question":"Une panne de base de données transitoire fait échouer une page ; après rétablissement l’utilisateur clique sur retry de la frontière. Le segment ?","options":["Recharge nécessairement tout le document","Redirige vers login","Reste cassé jusqu’au redéploiement","Tente de se re-rendre et peut maintenant réussir"],"correctIndex":3,"explanation":"Le retry ré-exécute le segment en échec plutôt que de forcer un cycle de vie complet du document.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling"]},
  {"id":1345,"type":"practical","question":"Une page lève une erreur dans un composant enfant streamé sous Suspense. Les visiteurs obtiennent ?","options":["Le shell déjà envoyé plus le remplacement d’erreur de segment pour cette région","Une page tronquée sans récupération","Une erreur JSON de route handler","Uniquement la console d’erreur du navigateur"],"correctIndex":0,"explanation":"Les frontières streamées remplacent les régions défaillantes en place après que le shell a été peint.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","streaming"]},
  {"id":1346,"type":"practical","question":"Un Route Handler lève une erreur pendant un fetch et ne la rattrape pas. Les appelants API reçoivent ?","options":["Le HTML de error.tsx","Une réponse 500 gérée au niveau HTTP, pas par les frontières de page","Le layout le plus proche","Un fallback streamé"],"correctIndex":1,"explanation":"Les endpoints possèdent leurs réponses d’erreur car aucun arbre UI ne rend leur sortie.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","route-handlers"]},
  {"id":1347,"type":"practical","question":"L’UI d’erreur en production affiche un code digest de l’objet d’erreur. Où se trouve la stack détaillée ?","options":["Dans la source HTML pour le debug","Dans un cookie","Dans les logs serveur corrélés par ce digest","Envoyée au visiteur suivant"],"correctIndex":2,"explanation":"Les digests permettent la corrélation des logs sans exposer des détails internes sensibles dans le navigateur.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling"]},
  {"id":1348,"type":"practical","question":"Une page appelle redirect(\"/login\") dans un bloc try dont le catch rend une bannière d’erreur. Le pattern correct exige que le catch ?","options":["Convertisse les redirections en bannières","Rende le JSX de login ici","Avaler toutes les exceptions","Relance les signaux de navigation pour que la redirection ait lieu"],"correctIndex":3,"explanation":"Les signaux de navigation sont du flux de contrôle, et les attraper génériquement casserait les redirections.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","redirects-rewrites"]},
  {"id":1349,"type":"practical","question":"Une page enfant sous app/shop lève une erreur alors que l’en-tête du layout shop est sain. Avec shop/error.tsx, les visiteurs voient ?","options":["L’en-tête shop intact avec l’UI d’erreur dans la zone de contenu","L’en-tête disparu avec un crash global","Uniquement le pied de page","Une redirection vers /shop"],"correctIndex":0,"explanation":"Les frontières s’imbriquent dans les layouts, préservant le chrome ancêtre sain autour de l’échec.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","layouts"]},
  {"id":1350,"type":"practical","question":"L’instrumentation enregistre onRequestError en journalisant les digests avec le contexte de requête. Son rôle par rapport à error.tsx est ?","options":["Il rend les fallbacks","Il remonte les erreurs de façon centralisée tandis que les frontières gèrent la récupération UI","Il remplace la journalisation serveur","Il s’exécute dans le navigateur"],"correctIndex":1,"explanation":"L’observabilité et la récupération côté utilisateur sont des couches complémentaires de la gestion d’erreurs.","docUrl":"https://nextjs.org/docs/app/getting-started/error-handling","topics":["error-handling","project-structure"]},
  {"id":1351,"type":"practical","question":"app/invoices/loading.tsx rend un squelette de tableau et la page des factures attend les données. Cliquer sur son lien de nav fait une navigation douce vers ?","options":["Un écran figé sans factures","L’URL des factures avec le squelette à l’intérieur du layout d’app","Un spinner de rechargement complet du navigateur","La page précédente jusqu’à ce que les données soient prêtes"],"correctIndex":1,"explanation":"Les états de chargement instantanés mettent à jour l’URL et affichent le squelette du segment pendant que les données streament.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","navigating"]},
  {"id":1352,"type":"practical","question":"app/docs/loading.tsx et app/docs/guides/loading.tsx existent tous les deux. La navigation vers /docs/guides/install se replie sur ?","options":["Toujours le squelette docs","Les deux squelettes empilés","Le squelette guides, le plus proche du segment cible","Aucun squelette car l’imbrication est en conflit"],"correctIndex":2,"explanation":"La frontière de chargement la plus proche l’emporte pour son sous-arbre.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","routing"]},
  {"id":1353,"type":"practical","question":"Pendant que /orders se charge derrière son squelette, la nav de la barre latérale du layout orders reste cliquable car :","options":["Les squelettes sont des pages interactives","Le navigateur met la barre latérale en cache","Le chargement ne retarde que les images","Le layout se trouve en dehors de la frontière de chargement et reste monté"],"correctIndex":3,"explanation":"Le placement de la frontière à l’intérieur du layout préserve le chrome partagé pendant les états d’attente.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","layouts"]},
  {"id":1354,"type":"practical","question":"Une page /about entièrement statique est visitée avec app/loading.tsx présent à la racine. Le squelette, en général ?","options":["N’apparaît pas de façon notable car le contenu est prêt immédiatement","Bloque la page statique pendant des secondes","Remplace about de façon permanente","Ne s’affiche qu’en cas d’erreur"],"correctIndex":0,"explanation":"L’UI d’attente n’apparaît que lorsqu’il y a du travail en attente à combler.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","static-generation"]},
  {"id":1355,"type":"practical","question":"Dans un tableau de bord avec @panel loading.tsx, la navigation ne change que les données du panneau. La page principale affiche ?","options":["Un squelette global remplaçant tout","Un squelette de panneau dans sa région tandis que le principal reste","Le contenu du panneau dupliqué dans le principal","Une frontière d’erreur"],"correctIndex":1,"explanation":"Le chargement scopé par slot garde les régions en attente indépendantes.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","parallel-routes"]},
  {"id":1356,"type":"practical","question":"Un chargement dur d’une page /feed lente renvoie du HTML streamé. Le premier rendu contient ?","options":["Rien tant que les données ne sont pas complètes","L’ancienne page d’accueil en cache","Le layout et le squelette feed depuis loading.tsx","Uniquement un spinner natif du navigateur"],"correctIndex":2,"explanation":"Les documents initiaux streament le shell avec les fallbacks de segment avant que les données ne se résolvent.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","streaming"]},
  {"id":1357,"type":"practical","question":"Après le squelette, le fetch de la page lève une erreur. Quelle UI prend le relais ?","options":["Le squelette pour toujours","Le layout seul avec un contenu vide","Une redirection vers loading","Le fallback de la frontière d’erreur la plus proche"],"correctIndex":3,"explanation":"Les états d’attente et d’erreur se passent le relais entre leurs frontières respectives.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","error-handling"]},
  {"id":1358,"type":"practical","question":"Revisiter /feed après que ses données sont en cache routeur affiche-t-il le squelette ?","options":["Généralement non, car la charge utile est prête instantanément","Pendant toute la durée du fetch à chaque fois","Uniquement le mardi en dev","Comme une superposition permanente"],"correctIndex":0,"explanation":"Les charges utiles de route en cache suppriment l’intervalle d’attente que le squelette existe pour couvrir.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","caching","navigating"]},
  {"id":1359,"type":"practical","question":"Un squelette correspond exactement aux hauteurs de lignes du tableau entrant. Quand les données arrivent, le décalage de mise en page est ?","options":["Maximal","Minimisé car la géométrie a été réservée","Inchangé par la conception du squelette","Déterminé uniquement par les tailles d’images"],"correctIndex":1,"explanation":"Les placeholders à taille assortie sont un remède CLS délibéré.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","performance"]},
  {"id":1360,"type":"practical","question":"Une page enveloppe uniquement son graphique lent dans Suspense tandis que le reste se rend côté serveur d’un coup. Comparé à loading.tsx de segment, la portée du fallback est ?","options":["Tout le segment de page","Le layout racine","Uniquement la région du graphique","Toute l’application"],"correctIndex":2,"explanation":"Les frontières manuelles dans la page offrent une granularité de streaming plus fine que les fichiers loading au niveau segment.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/loading","topics":["loading-ui","streaming"]},
  {"id":1361,"type":"practical","question":"app/products/[id]/not-found.tsx existe et la page appelle notFound() pour un id manquant. Le visiteur voit ?","options":["Une page vide","La page produit avec des champs vides","L’UI not-found des produits dans les layouts environnants","Une redirection vers /products"],"correctIndex":2,"explanation":"La frontière not-found la plus proche se rend pour la recherche produit échouée.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","dynamic-routes"]},
  {"id":1362,"type":"practical","question":"Aucun not-found de segment n’existe sous app/teams, mais un app/not-found.tsx racine existe. Visiter /teams/missing/extra affiche ?","options":["Un défaut du framework ignorant le fichier racine","Le layout teams seul","Une erreur 500","L’UI not-found racine après remontée"],"correctIndex":3,"explanation":"Le rendu non apparié remonte jusqu’à la frontière définie la plus proche, ici la racine.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","routing"]},
  {"id":1363,"type":"practical","question":"Une page enveloppe sa recherche dans try/catch et rend <p>No error</p> pour chaque catch. notFound() pour un slug manquant donne alors ?","options":["Une page 200 masquant la ressource manquante car le signal a été avalé","La bonne page 404","Une boucle de redirection","Une erreur de build en production"],"correctIndex":0,"explanation":"Les catch génériques doivent relancer les signaux de navigation sinon la 404 ne se rend jamais.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","error-handling"]},
  {"id":1364,"type":"practical","question":"Un rafraîchissement dur atterrit sur /does-not-exist/deep avec seulement un not-found personnalisé racine. La réponse inclut ?","options":["Un statut 200 avec le contenu d’accueil","Un statut 404 avec l’UI racine personnalisée dans le layout racine","Une redirection vers /","Le squelette de chargement le plus proche"],"correctIndex":1,"explanation":"Les chargements durs non appariés rendent la frontière not-found remontée avec un statut 404.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","layouts"]},
  {"id":1365,"type":"practical","question":"globalNotFound est activé et un /nope aléatoire ne correspond à rien. Quel fichier peut posséder entièrement cette réponse ?","options":["app/products/not-found.tsx","app/error.tsx","app/global-not-found.tsx","public/404.html uniquement"],"correctIndex":2,"explanation":"Le not-found global existe pour les requêtes en dehors de toute frontière de segment.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","configuration"]},
  {"id":1366,"type":"practical","question":"Un handler d’API pour une commande manquante renvoie.\n\n```\n\nNextResponse.json({ error: \"not found\" }, { status: 404 })\n\n```\n\nLes clients API voient ?","options":["Une page HTML not-found","Une redirection vers la page de commande","La frontière d’erreur du segment","Un 404 JSON approprié au contrat de l’endpoint"],"correctIndex":3,"explanation":"Les handlers signalent les ressources manquantes avec des réponses HTTP, pas des frontières de page.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","route-handlers"]},
  {"id":1367,"type":"practical","question":"app/docs/[slug]/page.tsx ne trouve aucun doc et appelle notFound() ; app/docs/not-found.tsx rend une boîte de recherche. L’en-tête du layout docs reste car :","options":["Le not-found se rend dans les layouts ancêtres","La frontière remplace le document","Les pages docs sont des composants client","Les boîtes de recherche sont globales"],"correctIndex":0,"explanation":"Les frontières de segment s’imbriquent dans leurs layouts, préservant le chrome partagé autour du message.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","layouts"]},
  {"id":1368,"type":"practical","question":"Un projet Pages Router personnalise les URL manquantes avec pages/404.tsx. Quel équivalent App Router le remplace ?","options":["app/404/page.tsx","Des fichiers not-found.tsx de segment","public/404.html","app/global-error.tsx"],"correctIndex":1,"explanation":"L’App Router a renommé la convention en fichier de frontière à remontée.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","pages-router"]},
  {"id":1369,"type":"practical","question":"La recherche réussit pour /products/7. notFound() n’est jamais appelé et la page rend le produit 7 avec le statut ?","options":["404 car dynamique","500 depuis la recherche","200 normalement","302 vers not-found"],"correctIndex":2,"explanation":"Les ressources trouvées se rendent normalement ; seul le signal explicite change le résultat.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found","dynamic-routes"]},
  {"id":1370,"type":"practical","question":"Un crawler demande /old-article après la suppression de sa page et notFound() s’exécute. Il reçoit ?","options":["200 pour éviter des pénalités","500","Une redirection douce vers l’accueil","404 signalant la suppression"],"correctIndex":3,"explanation":"Le statut 404 correct est le signal lisible par machine que la ressource a disparu.","docUrl":"https://nextjs.org/docs/app/api-reference/file-conventions/not-found","topics":["not-found"]},
  {"id":1371,"type":"practical","question":"La config Playwright définit la commande webServer \"npm run build && npm run start\" avec reuseExistingServer false en CI. Chaque run CI donc ?","options":["Réutilise un serveur obsolète d’un laptop","Saute le build car les tests compilent","Lance le serveur dev à la place","Construit une sortie de production fraîche et démarre son propre serveur"],"correctIndex":3,"explanation":"La CI ne doit pas hériter de processus mystérieux ; un build de production frais correspond aux conditions de déploiement.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","deployment"]},
  {"id":1372,"type":"practical","question":"Un test de composant Vitest fait render(<Nav/>) puis screen.getByRole(\"link\", { name: \"Billing\" }). Il s’appuie sur ?","options":["Des requêtes DOM jsdom correspondant aux rôles d’accessibilité","Un vrai routeur dans un navigateur","La fixture page de Playwright","Le rendu serveur sur un port"],"correctIndex":0,"explanation":"Les requêtes Testing Library interrogent le DOM simulé par rôle, reflétant la façon dont les utilisateurs perçoivent les contrôles.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","client-components"]},
  {"id":1373,"type":"practical","question":"Un composant client appelle usePathname depuis next/navigation. Son test unitaire stub le module pour renvoyer \"/billing\" afin de pouvoir affirmer ?","options":["Une ligne de base de données","Le lien billing reçoit le style actif","Le mode de génération statique","Les traces Playwright"],"correctIndex":1,"explanation":"Mocker le hook fournit le contexte routeur que le rendu isolé ne peut pas fournir.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","navigating"]},
  {"id":1374,"type":"practical","question":"Un test d’intégration fait un fetch GET /api/health depuis un serveur de test démarré et attend { ok: true }. La suite exerce ?","options":["Un composant jsdom","Une page navigateur Playwright","Le vrai Route Handler via HTTP en Node","Un snapshot du code source"],"correctIndex":2,"explanation":"Les tests au niveau HTTP vérifient les handlers et la sérialisation sans surcharge de navigateur.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","route-handlers"]},
  {"id":1375,"type":"practical","question":"Deux tests E2E partagent un compte admin et renomment la même organisation. Ils échouent de façon intermittente en parallèle. Le correctif est ?","options":["Augmenter les timeouts à l’aveugle","Supprimer les assertions","N’exécuter qu’en mode dev","Isoler les fixtures par test ou worker"],"correctIndex":3,"explanation":"Les fixtures mutables partagées sont la source classique de flakiness en parallèle ; l’isolation supprime l’interférence.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing"]},
  {"id":1376,"type":"practical","question":"Un test de parcours connecté réutilise un contexte navigateur authentifié sauvegardé comme storageState. Il vérifie ?","options":["Des pages derrière login en utilisant l’état de session sauvegardé","Le contenu d’export statique","La génération de sous-ensembles de polices","La sortie de l’optimiseur d’images"],"correctIndex":0,"explanation":"L’état d’auth persisté permet aux suites d’entrer dans les zones protégées sans répéter les étapes de connexion.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","cookies"]},
  {"id":1377,"type":"practical","question":"Une assertion axe dans Playwright signale un bouton sans nom accessible sur /cart. L’échec est ?","options":["Une erreur de type","Une violation d’accessibilité attrapée avant que les utilisateurs ne la rencontrent","Un cache miss","Un conflit de routage"],"correctIndex":1,"explanation":"Les audits automatisés font remonter les noms et labels manquants pendant l’exécution des tests, pas après la release.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","performance"]},
  {"id":1378,"type":"practical","question":"NODE_ENV=test charge API_URL depuis .env.test.local. Un test de composant qui le lit obtient ?","options":["L’URL de production toujours","undefined car les tests sautent les fichiers env","La valeur du fichier de test selon la priorité d’environnement","Une valeur injectée par le navigateur"],"correctIndex":2,"explanation":"Les couches dotenv spécifiques aux tests gardent les suites pointées vers des fixtures plutôt que vers de vrais services.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","environment-variables"]},
  {"id":1379,"type":"practical","question":"Un test doit vérifier une page Server Component async avec fetch en base de données et frontières Suspense. Le niveau le plus réaliste est ?","options":["Un rendu jsdom pur sans serveur","Un snapshot du fichier source","Un lint CSS uniquement","Un test d’intégration ou Playwright E2E contre l’app en cours d’exécution"],"correctIndex":3,"explanation":"L’exécution serveur du framework et le streaming ne sont représentés fidèlement qu’en exécutant l’app.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","server-components","streaming"]},
  {"id":1380,"type":"practical","question":"Un test de Server Action mocke le module d’action dans un test de formulaire client pour renvoyer { error: \"Taken\" }. Il affirme ?","options":["Le formulaire rend l’état d’erreur renvoyé","Les règles d’unicité de la base de données","Les codes de statut HTTP","La sortie de génération statique"],"correctIndex":0,"explanation":"Le mock à la frontière de l’action isole le comportement d’état du formulaire de la persistance.","docUrl":"https://nextjs.org/docs/app/guides/testing","topics":["testing","server-actions","forms"]},
  {"id":1381,"type":"practical","question":"Un Dockerfile copie .next/standalone et exécute CMD [\"node\", \"server.js\"]. Quelle commande le conteneur exécute-t-il effectivement ?","options":["L’entrée serveur Node tracée standalone","next start","next build","npm install next"],"correctIndex":0,"explanation":"La sortie standalone est servie directement par son serveur généré avec node, sans besoin du CLI next au runtime.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","next-config"]},
  {"id":1382,"type":"practical","question":"Le conteneur standalone sert les pages mais les chunks /_next/static répondent 404. L’étape de déploiement manquante est de copier ?","options":["src de nouveau dans l’image",".next/static dans l’arbre standalone","les tests en production","package-lock.json"],"correctIndex":1,"explanation":"La sortie tracée exclut les assets statiques, que l’image doit placer à côté du serveur manuellement.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment"]},
  {"id":1383,"type":"practical","question":"Les images publiques référencées à /logo.png renvoient aussi 404 dans l’image standalone. Le correctif reprend l’étape statique en copiant ?","options":["node_modules","app/global-error.tsx","public/ dans l’arbre runtime","next-env.d.ts"],"correctIndex":2,"explanation":"Les fichiers publics ne font pas partie de la sortie serveur tracée et doivent être livrés explicitement.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","project-structure"]},
  {"id":1384,"type":"practical","question":"Une plateforme assigne PORT=9000 et la commande start est mise à jour avec -p 9000. Sans cela, le serveur se lie à ?","options":["9000 depuis la plateforme automatiquement","Le port 80 toujours","Aucun port, uniquement des sockets unix","Le 3000 par défaut où le trafic de la plateforme n’arrive jamais"],"correctIndex":3,"explanation":"next start utilise 3000 par défaut sauf indication contraire, donc les ports de plateforme doivent être passés explicitement quand c’est nécessaire.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment"]},
  {"id":1385,"type":"practical","question":"Un site exporté out/ est déployé sur un hébergeur statique, mais un Route Handler /api/feed renvoie 404. Pourquoi ?","options":["Les hébergeurs statiques n’ont pas de serveur pour exécuter les route handlers","Les handlers ont besoin de TypeScript","Le fichier du handler était mal nommé","Les CDN bloquent le JSON"],"correctIndex":0,"explanation":"Les exports figent le HTML au build ; les endpoints à la requête exigent un runtime serveur.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","route-handlers","static-generation"]},
  {"id":1386,"type":"practical","question":"NEXT_PUBLIC_API_URL doit différer selon la plateforme de déploiement et est définie comme variable de plateforme avant le build. La changer plus tard pour les clients existants exige ?","options":["Uniquement un redémarrage","Un rebuild et un redéploiement car les valeurs sont intégrées au build","Vider les cookies","Un changement DNS"],"correctIndex":1,"explanation":"Les variables préfixées sont figées dans les bundles à la compilation, ce qui fait du redéploiement une partie du changement.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","environment-variables"]},
  {"id":1387,"type":"practical","question":"L’app est montée sous https://example.com/portal via un proxy et basePath est \"/portal\". Les liens générés pointent vers ?","options":["Des chemins nus qui font 404 en dehors de la racine proxy","Toujours la racine de l’hôte proxy","/portal/... de façon cohérente","Des hashes relatifs"],"correctIndex":2,"explanation":"basePath fait préfixer par le framework chaque URL générée pour les déploiements en sous-chemin.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","configuration"]},
  {"id":1388,"type":"practical","question":"Un load balancer sonde GET /api/health renvoyant { ok: true } depuis un petit handler. Les sondes évitent ?","options":["Le TLS entièrement","Tout le réseau","Les en-têtes d’authentification","De rendre des pages coûteuses juste pour tester la vivacité"],"correctIndex":3,"explanation":"Un endpoint dédié peu coûteux sépare les vérifications de readiness du coût de rendu des pages.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","route-handlers"]},
  {"id":1389,"type":"practical","question":"Un chunk haché /_next/static/chunk-abc123.js est mis en cache de façon immuable pendant un an. Un déploiement ultérieur change ce code, donc les clients récupèrent ?","options":["Une nouvelle URL hachée émise par le nouveau build","La même URL avec des octets obsolètes pour toujours","Rien, les chunks ne sont jamais mis en cache","L’optimiseur d’images à la place"],"correctIndex":0,"explanation":"Le hachage de contenu rend les longues durées de cache sûres à travers les déploiements.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment","caching"]},
  {"id":1390,"type":"practical","question":"Une mauvaise release est annulée en pointant le trafic vers l’artefact de déploiement précédent. Un rollback sûr dépend de ?","options":["Reconstruire de mémoire","Des artefacts de build immuables conservés par release","Modifier .next en place","Supprimer les variables d’environnement"],"correctIndex":1,"explanation":"Des artefacts immuables conservés transforment le rollback en routage du trafic en arrière, pas en reconstruction.","docUrl":"https://nextjs.org/docs/app/getting-started/deploying","topics":["deployment"]},
  {"id":1391,"type":"practical","question":"Le bundle analyzer montre une bibliothèque de graphiques de 400KB dans le chunk home alors que les graphiques n’apparaissent qu’après le scroll. Le correctif ciblé est ?","options":["Augmenter tous les temps de cache","Charger le graphique en lazy avec next/dynamic ou du code splitting","Marquer toutes les images en priority","Désactiver la minification"],"correctIndex":1,"explanation":"Différer les widgets lourds sous la ligne de flottaison les retire de la charge initiale critique.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance"]},
  {"id":1392,"type":"practical","question":"Un composant carte utilise window au scope module et est importé dynamiquement avec ssr: false depuis une page client. Pourquoi ssr false ici ?","options":["Pour accélérer le serveur","Pour le mettre en cache dans public","Parce que le composant est client-only et ne peut pas se rendre sur le serveur","Pour sauter TypeScript"],"correctIndex":2,"explanation":"Le code uniquement navigateur ne doit pas s’exécuter pendant le rendu serveur, donc le chargement dynamique client-only convient.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","client-components"]},
  {"id":1393,"type":"practical","question":"Chaque image de galerie reçoit priority et le LCP empire. La cause est ?","options":["Les images sont devenues statiques","Les sous-ensembles de polices ont grossi","Le cache routeur a été vidé","Les préchargements entrent en concurrence et retardent le vrai plus grand contenu"],"correctIndex":3,"explanation":"Un priority généralisé dilue le budget réseau précoce dont le hero avait le plus besoin.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","images"]},
  {"id":1394,"type":"practical","question":"Une lourde bibliothèque de dates est importée en bloc depuis son barrel dans une feuille client. optimizePackageImports ou les imports directs améliorent principalement ?","options":["Le tree-shaking pour que les modules inutilisés quittent le bundle","Le TTFB serveur","Les formats d’image","Les tags de cache"],"correctIndex":0,"explanation":"Les imports exacts permettent au bundler de supprimer le code inutilisé des gros packages barrel.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","next-config"]},
  {"id":1395,"type":"practical","question":"useReportWebVitals journalise des pics de CLS sur une page avec des images tardives. Le correctif structurel le plus probablement nécessaire est ?","options":["Plus d’images priority","Des dimensions réservées ou des boîtes de ratio pour les médias","Désactiver le reporting des vitals","Un export statique"],"correctIndex":1,"explanation":"Les médias arrivant tard sans espace réservé sont la source classique de décalage que la métrique expose.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","images"]},
  {"id":1396,"type":"practical","question":"Déplacer une transformation de statistiques (pas son graphique interactif) dans un Server Component réduit le chunk client car :","options":["React met les transformations en cache","Les graphiques se rendent sans données","La bibliothèque de transformation reste désormais côté serveur uniquement","Les bundles ignorent les imports"],"correctIndex":2,"explanation":"Garder le traitement lourd côté serveur tout en livrant des résultats simples est un régime bundle standard.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","server-components"]},
  {"id":1397,"type":"practical","question":"ANALYZE=true npm run build avec un wrapper bundle-analyzer produit ?","options":["Un serveur de production plus rapide","La suppression automatique de code","De nouvelles pages statiques","Un rapport interactif de la composition des chunks à inspecter"],"correctIndex":3,"explanation":"L’analyseur visualise où sont partis les octets pour que l’optimisation cible des preuves, pas des suppositions.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","deployment"]},
  {"id":1398,"type":"practical","question":"Un téléphone télécharge un hero de 3000px pour un emplacement de 380px, nuisant au LCP. La pièce manquante est un(e) ?","options":["sizes et des candidats responsives correspondant à la largeur affichée","priority sur chaque image","Un serveur custom","Désactiver le lazy loading partout"],"correctIndex":0,"explanation":"La sélection de candidats liée à la taille d’affichage est ce qui empêche les téléchargements de hero surdimensionnés.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","images"]},
  {"id":1399,"type":"practical","question":"Le logging des fetch montre trois appels API séquentiels non mis en cache par rendu de page. Les odeurs de performance sont ?","options":["Trop de parallélisme","Une cascade plus des opportunités de cache manquées","Des polices en sous-ensembles","Des images optimisées"],"correctIndex":1,"explanation":"Les logs transforment une lenteur vague en problèmes identifiés d’orchestration et de cache.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance","data-fetching","caching"]},
  {"id":1400,"type":"practical","question":"Les vitals terrain empirent uniquement sur Android bas de gamme tandis que les scores lab desktop restent verts. Agir sur les seules données lab manque ?","options":["Des erreurs de type","Des noms de route","La diversité réelle des appareils et réseaux en production","Des noms de familles de polices"],"correctIndex":2,"explanation":"La télémétrie utilisateur réelle est la lentille correctrice pour les conditions que les labs ne reproduisent pas.","docUrl":"https://nextjs.org/docs/app/guides/production-checklist","topics":["performance"]},
];
