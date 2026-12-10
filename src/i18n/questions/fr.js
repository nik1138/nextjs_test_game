// Next.js questions (fr), from the standalone question bank.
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
    "question": "Quelles routes ce layout enveloppe-t-il ?\napp/dashboard/layout.tsx\nexport default function DashboardLayout({ children }) {\n  return <section><nav>Dashboard</nav>{children}</section>;\n}",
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
    "question": "Que devient l'état du compteur lors d'une navigation entre /settings/profile et /settings/billing ?\napp/settings/layout.tsx\n\"use client\"\nimport { useState } from \"react\";\nexport default function Layout({ children }) {\n  const [count, setCount] = useState(0);\n  return <div onClick={() => setCount(count + 1)}>{children}{count}</div>;\n}",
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
    "question": "Qu'est-ce qui est rendu pour l'URL /blog/hello ?\napp/blog/[slug]/page.tsx\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}",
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
    "question": "Quelles URL ce fichier de route fait-il correspondre ?\napp/shop/[[...slug]]/page.tsx\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug ? slug.join(\"/\") : \"All\"}</p>;\n}",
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
    "question": "Quelle URL affiche la page ci-dessous ?\napp/(marketing)/about/page.tsx\nexport default function About() {\n  return <h1>About</h1>;\n}",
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
    "question": "Comment le layout doit-il afficher l'emplacement @team ?\napp/layout.tsx\nexport default function Layout({ children, team, analytics }) {\n  return <main>{children}{team}{analytics}</main>;\n}\nDossiers : app/@team/page.tsx, app/@analytics/page.tsx",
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
    "question": "Que fait le préfixe (.) dans le dossier de route ci-dessous ?\napp/feed/(.)photo/[id]/page.tsx\nexport default function PhotoModal() {\n  return <dialog open>Photo</dialog>;\n}",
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
    "question": "Quel est l'effet de cette configuration ?\nnext.config.js\nmodule.exports = {\n  basePath: \"/docs\"\n};",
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
    "question": "Qu'active ce réglage de next.config.js ?\nnext.config.js\nconst nextConfig = {\n  reactStrictMode: true\n};\nexport default nextConfig;",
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
    "question": "Quelle valeur est disponible pour le code du navigateur dans cette page ?\napp/page.tsx\nexport default function Page() {\n  const secret = process.env.API_KEY;\n  const shown = process.env.NEXT_PUBLIC_ID;\n  return <p>{shown}</p>;\n}",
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
    "question": "Que fournit ce réglage de tsconfig.json dans un projet Next.js ?\n{\n  \"compilerOptions\": {\n    \"baseUrl\": \".\",\n    \"paths\": { \"@/*\": [\"./*\"] }\n  }\n}",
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
    "question": "Que se passe-t-il lorsque ces deux fichiers existent dans le même segment ?\napp/page.tsx\nexport default function Page() { return <h1>Home</h1>; }\napp/route.ts\nexport async function GET() { return Response.json({ ok: true }); }",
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
    "question": "Quelle URL ce fichier du Pages Router sert-il ?\npages/about.tsx\nexport default function About() {\n  return <h1>About</h1>;\n}",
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
    "question": "Quel est le rôle de ce fichier du Pages Router ?\npages/_app.tsx\nimport \"../styles/globals.css\";\nexport default function App({ Component, pageProps }) {\n  return <Component {...pageProps} />;\n}",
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
    "question": "Que fait le script dev dans ce package.json ?\n{ \"scripts\": { \"dev\": \"next dev\", \"build\": \"next build\" } }",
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
    "question": "Où hero.png doit-il être placé pour être disponible à l'adresse /hero.png ?\nRacine du projet :\napp/\npages/\npublic/\nnext.config.js",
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
    "question": "Quelle URL ce fichier de l'App Router sert-il ?\napp/page.tsx\nexport default function Home() {\n  return <h1>Home</h1>;\n}",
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
    "question": "Où ce composant s'exécute-t-il ?\napp/page.tsx\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/posts\");\n  const posts = await res.json();\n  return <p>{posts.length}</p>;\n}",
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
    "question": "Que se passe-t-il si use client est retiré de ce fichier ?\napp/counter.tsx\n\"use client\"\nimport { useState } from \"react\";\nexport default function Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}",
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
    "question": "Que fait l'option cache dans cet appel fetch ?\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/posts\", { cache: \"no-store\" });\n  return res.json();\n}",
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
    "question": "Avec les Cache Components activés, que fait cette fonction ?\napp/lib/data.ts\nimport { cacheLife } from \"next/cache\";\nexport async function getUsers() {\n  \"use cache\"\n  cacheLife(\"hours\");\n  return db.query(\"SELECT * FROM users\");\n}",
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
    "question": "Que fait ce Route Handler ?\napp/api/revalidate/route.ts\nimport { revalidatePath } from \"next/cache\";\nexport async function POST() {\n  revalidatePath(\"/blog\");\n  return Response.json({ ok: true });\n}",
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
    "question": "Que fait cette configuration de segment de route ?\napp/posts/page.tsx\nexport const revalidate = 60;\nexport default async function Page() {\n  return <h1>Latest posts</h1>;\n}",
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
    "question": "Quel est le résultat de cette configuration ?\nnext.config.js\nmodule.exports = {\n  output: \"export\"\n};",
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
    "question": "Que voit un visiteur en premier avec cette page ?\napp/page.tsx\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading list...</p>}><SlowList /></Suspense>;\n}",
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
    "question": "Où s'exécute ce Route Handler ?\napp/api/hello/route.ts\nexport const runtime = \"edge\";\nexport async function GET() {\n  return Response.json({ edge: true });\n}",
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
    "question": "Que renvoie GET /api/hello ?\napp/api/hello/route.ts\nexport async function GET() {\n  return Response.json({ ok: true });\n}",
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
    "question": "Quelle URL ce fichier API du Pages Router gère-t-il ?\npages/api/hello.ts\nexport default function handler(req, res) {\n  res.status(200).json({ name: \"Next.js\" });\n}",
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
    "question": "Où la fonction submit s'exécute-t-elle lorsqu'elle est appelée depuis un formulaire ?\napp/actions.ts\n\"use server\"\nexport async function submit(formData) {\n  await save(formData);\n}",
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
    "question": "Que fait ce fichier pour les requêtes correspondantes ?\nproxy.ts\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  return NextResponse.redirect(new URL(\"/home\", request.url));\n}\nexport const config = { matcher: \"/about/:path*\" };",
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
    "question": "Que se passe-t-il lorsque ce formulaire est soumis ?\napp/page.tsx\nasync function create(formData) {\n  \"use server\";\n  await save(formData);\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" /></form>;\n}",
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
    "question": "Qu'est-il requis pour lire un cookie dans un composant de l'App Router ?\nimport { cookies } from \"next/headers\";\nexport default async function Page() {\n  const token = (await cookies()).get(\"token\")?.value;\n  return <p>{token}</p>;\n}",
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
    "question": "Que renvoie ce code ?\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const h = await headers();\n  return <p>{h.get(\"x-forwarded-for\")}</p>;\n}",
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
    "question": "Que produit generateMetadata pour /blog/hello ?\napp/blog/[slug]/page.tsx\nexport async function generateMetadata({ params }) {\n  const { slug } = await params;\n  return { title: slug };\n}",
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
    "question": "Pourquoi width et height sont-ils fournis ici ?\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" width={800} height={600} alt=\"Hero\" />;\n}",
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
    "question": "Quel est l'avantage de cette configuration de police ?\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"] });\nexport default function Layout({ children }) {\n  return <body className={inter.className}>{children}</body>;\n}",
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
    "question": "Quand ce script externe se charge-t-il ?\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/a.js\" strategy=\"afterInteractive\" />;\n}",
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
    "question": "Que fait cet import dans le layout racine ?\napp/layout.tsx\nimport \"./globals.css\";\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}",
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
    "question": "Quel est le rôle de ce fichier ?\napp/error.tsx\n\"use client\"\nexport default function Error({ reset }) {\n  return <button onClick={reset}>Try again</button>;\n}",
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
    "question": "Quand l'interface ci-dessous est-elle affichée ?\napp/loading.tsx\nexport default function Loading() {\n  return <p>Loading data...</p>;\n}",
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
    "question": "Que fait cet appel ?\napp/posts/[id]/page.tsx\nimport { notFound } from \"next/navigation\";\nexport default function Page() {\n  notFound();\n}",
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
    "question": "Que se passe-t-il lorsque ce bouton est cliqué ?\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Button() {\n  const router = useRouter();\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\n}",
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
    "question": "Que change la prop replace ici ?\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/about\" replace>About</Link>;\n}",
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
    "question": "Que se passe-t-il pour une requête vers /old avec cette configuration ?\nnext.config.js\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\n  }\n};",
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
    "question": "Que fait cet export de page ?\napp/page.tsx\nexport const dynamic = \"force-dynamic\";\nexport default function Page() {\n  return <p>{Date.now()}</p>;\n}",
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
    "question": "Que requiert et que fait le script start ?\n{ \"scripts\": { \"build\": \"next build\", \"start\": \"next start\" } }",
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
    "question": "Quel est l'effet de cette configuration ?\nnext.config.js\nmodule.exports = {\n  poweredByHeader: false\n};",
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
    "question": "Pourquoi default.tsx est-il utile ici ?\napp/@modal/default.tsx\nexport default function Default() {\n  return null;\n}\nDossier de l'emplacement : app/@modal/(.)photo/[id]/page.tsx",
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
    "question": "Quels chemins ce fichier génère-t-il au moment du build ?\napp/blog/[slug]/page.tsx\nexport async function generateStaticParams() {\n  return [{ slug: \"a\" }, { slug: \"b\" }];\n}\nexport default function Page() { return <p>Post</p>; }",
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
    "question": "Quelle est la principale différence entre une réécriture et une redirection sous Next.js ?",
    "options": [
      "Une réécriture modifie l'URL du navigateur, une redirection non",
      "Une réécriture ne fonctionne que côté Client Components",
      "Une réécriture sert une autre route sans changer l'URL, une redirection change l'URL",
      "Une redirection ne fonctionne qu'au build"
    ],
    "correctIndex": 2,
    "explanation": "Une réécriture associe un chemin entrant à une autre destination tout en laissant la barre d'adresse inchangée. Une redirection envoie le navigateur vers une URL différente.",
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
    "question": "Quelle API n'est pas disponible dans un Server Component ?",
    "options": [
      "fetch avec await",
      "La prop params",
      "Les variables d'environnement côté serveur",
      "L'objet window du navigateur"
    ],
    "correctIndex": 2,
    "explanation": "L'objet window est réservé au navigateur et n'est pas disponible pendant le rendu sur le serveur. Les Server Components peuvent utiliser les API côté serveur et les données awaitées.",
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
    "question": "Comment un Route Handler passe-t-il à l'Edge Runtime ?",
    "options": [
      "En ajoutant use client à route.ts",
      "En exportant runtime = \"edge\"",
      "En plaçant le fichier sous public",
      "En réglant basePath dans next.config.js"
    ],
    "correctIndex": 3,
    "explanation": "L'export de configuration de segment de route runtime réglé à edge exécute le Route Handler sur l'Edge Runtime. Le runtime par défaut est le runtime Node.js.",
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
    "question": "Que permet la régénération statique incrémentale à une application Next.js ?",
    "options": [
      "Désactiver tout le cache",
      "Compiler TypeScript plus rapidement",
      "Mettre à jour les pages générées statiquement après le build à un intervalle choisi",
      "Servir les pages uniquement depuis le cache du navigateur"
    ],
    "correctIndex": 2,
    "explanation": "L'ISR régénère des pages statiques individuelles en arrière-plan après un intervalle configuré. Elle combine la diffusion statique avec des données périodiquement fraîches.",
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
    "question": "Que modifie prefetch={false} ici ?\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/reports\" prefetch={false}>Reports</Link>;\n}",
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
    "question": "Que se passe-t-il lorsque le bouton est cliqué ?\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Go() {\n  const router = useRouter();\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\n}",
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
    "question": "Quel est l'effet de ce gestionnaire de clic sur l'historique ?\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function LoginButton() {\n  const router = useRouter();\n  return <button onClick={() => router.replace(\"/login\")}>Login</button>;\n}",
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
    "question": "Que contient pathname pour une visite de /team/alpha ?\n\"use client\"\nimport { usePathname } from \"next/navigation\";\nexport default function Crumb() {\n  return <p>{usePathname()}</p>;\n}",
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
    "question": "Quelle réponse ce Server Component produit-il pour un utilisateur non authentifié ?\napp/dashboard/page.tsx\nimport { redirect } from \"next/navigation\";\nexport default function Page() {\n  if (!isLoggedIn()) redirect(\"/login\");\n  return <h1>Dashboard</h1>;\n}",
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
    "question": "Quel statut est produit par cet appel côté serveur ?\nimport { permanentRedirect } from \"next/navigation\";\nexport default function Page() {\n  permanentRedirect(\"/new-home\");\n}",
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
    "question": "Que reçoit une requête vers /old avec cette configuration ?\nnext.config.js\nmodule.exports = {\n  async rewrites() {\n    return [{ source: \"/old\", destination: \"/new\" }];\n  }\n};",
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
    "question": "Où s'exécute cette récupération de données ?\napp/posts/page.tsx\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/posts\");\n  const posts = await res.json();\n  return <p>{posts.length}</p>;\n}",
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
    "question": "Que définit cette directive ?\napp/counter.tsx\n\"use client\"\nimport { useState } from \"react\";\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}",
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
    "question": "Que se passe-t-il lorsque ce Server Component rend ?\napp/page.tsx\nexport default function Page() {\n  return <Counter value={new Date()} />;\n}\napp/counter.tsx\n\"use client\"\nexport default function Counter({ value }) { return <p>{String(value)}</p>; }",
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
    "question": "Que fait cache: \"no-store\" dans ce fetch ?\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/stats\", { cache: \"no-store\" });\n  return res.json();\n}",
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
    "question": "Comment ce fetch mis en cache est-il actualisé ?\nasync function getPosts() {\n  const res = await fetch(\"https://api.example.com/posts\", {\n    next: { revalidate: 60 }\n  });\n  return res.json();\n}",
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
    "question": "Que fait revalidateTag ici ?\nasync function getPosts() {\n  return fetch(\"https://api.example.com/posts\", {\n    next: { tags: [\"posts\"] }\n  });\n}\nexport async function refresh() { revalidateTag(\"posts\"); }",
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
    "question": "Que se passe-t-il après l'exécution de cette Server Action ?\napp/actions.ts\n\"use server\"\nimport { revalidatePath } from \"next/cache\";\nexport async function updatePost() {\n  await savePost();\n  revalidatePath(\"/blog\");\n}",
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
    "question": "Comment cette route est-elle actualisée après le déploiement ?\napp/products/page.tsx\nexport const revalidate = 600;\nexport default async function Page() {\n  return <h1>Products</h1>;\n}",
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
    "question": "Que se passe-t-il pour /blog/unknown avec cette configuration ?\napp/blog/[slug]/page.tsx\nexport const dynamicParams = false;\nexport async function generateStaticParams() {\n  return [{ slug: \"known\" }];\n}",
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
    "question": "Quels chemins sont pré-rendus au moment du build ?\napp/blog/[slug]/page.tsx\nexport async function generateStaticParams() {\n  return [{ slug: \"alpha\" }, { slug: \"beta\" }];\n}",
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
    "question": "Que next build écrit-il avec cette config ?\nnext.config.js\nmodule.exports = {\n  output: \"export\"\n};",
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
    "question": "Que voit un visiteur en premier avec cette page ?\napp/page.tsx\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading feed</p>}><Feed /></Suspense>;\n}",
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
    "question": "Quand cette UI est-elle affichée ?\napp/orders/loading.tsx\nexport default function Loading() {\n  return <p>Loading orders</p>;\n}",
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
    "question": "Où s'exécute ce gestionnaire ?\napp/api/edge/route.ts\nexport const runtime = \"edge\";\nexport async function GET() {\n  return Response.json({ edge: true });\n}",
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
    "question": "Pourquoi ce Edge Route Handler échoue-t-il ?\napp/api/edge/route.ts\nexport const runtime = \"edge\";\nimport fs from \"node:fs\";\nexport async function GET() {\n  return Response.json(fs.readdirSync(\".\"));\n}",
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
    "question": "Quelle est la réponse JSON pour GET /api/search?q=next ?\napp/api/search/route.ts\nexport async function GET(request) {\n  const q = request.nextUrl.searchParams.get(\"q\");\n  return Response.json({ q });\n}",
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
    "question": "Que renvoie POST /api/echo avec le corps JSON {\"ok\":true} ?\napp/api/echo/route.ts\nexport async function POST(request) {\n  const body = await request.json();\n  return Response.json(body);\n}",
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
    "question": "Quelle requête est gérée par ce Route Handler ?\napp/api/item/route.ts\nexport async function DELETE() {\n  return Response.json({ deleted: true });\n}",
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
    "question": "Quelle URL sert ce gestionnaire d'API du Pages Router ?\npages/api/health.ts\nexport default function handler(req, res) {\n  res.status(200).json({ status: \"ok\" });\n}",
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
    "question": "Que se passe-t-il pour une requête GET vers cette route API ?\npages/api/only-post.ts\nexport default function handler(req, res) {\n  if (req.method !== \"POST\") {\n    res.status(405).json({ error: \"Method not allowed\" });\n    return;\n  }\n  res.status(200).json({ ok: true });\n}",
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
    "question": "Que se passe-t-il lorsque ce formulaire est soumis ?\napp/page.tsx\nasync function create(formData) {\n  \"use server\";\n  await save(formData);\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" /></form>;\n}",
    "options": [
      "Le navigateur soumet à un Route Handler sur /api/create",
      "Il ne se passe rien car action exige une chaîne d'URL",
      "Un rechargement complet vers / se produit",
      "Les données du formulaire sont gérées par une Server Action sur le serveur"
    ],
    "correctIndex": 3,
    "explanation": "Une Server Action passée à l'attribut action d'un formulaire reçoit le FormData sur le serveur. Aucune route API personnalisée n'est nécessaire pour cette mutation.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Que fait cette Server Action après l'enregistrement ?\napp/actions.ts\n\"use server\"\nimport { redirect } from \"next/navigation\";\nimport { revalidatePath } from \"next/cache\";\nexport async function addTodo(formData) {\n  await saveTodo(formData);\n  revalidatePath(\"/todos\");\n  redirect(\"/todos\");\n}",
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
    "question": "Où s'exécute la fonction submit lorsqu'elle est appelée depuis du code client ?\napp/actions.ts\n\"use server\"\nexport async function submit(value) {\n  return await save(value);\n}\napp/button.tsx\n\"use client\"\nimport { submit } from \"../actions\";",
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
    "question": "Que lit cette Server Action dans le formulaire soumis ?\napp/actions.ts\n\"use server\"\nexport async function create(formData) {\n  const title = formData.get(\"title\");\n  await save(title);\n}",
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
    "question": "Pourquoi ce module est-il invalide ?\napp/actions.ts\n\"use server\"\nexport const version = 1;\nexport async function save() {\n  return true;\n}",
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
    "question": "Que se passe-t-il avec Cache Components activés ?\napp/lib/stats.ts\nimport { cacheLife } from \"next/cache\";\nexport async function getStats() {\n  \"use cache\"\n  cacheLife(\"days\");\n  return db.query(\"SELECT * FROM stats\");\n}",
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
    "question": "Que invalide revalidateTag(\"products\") ?\napp/lib/products.ts\nimport { cacheTag } from \"next/cache\";\nexport async function getProducts() {\n  \"use cache\"\n  cacheTag(\"products\");\n  return db.query(\"SELECT * FROM products\"); }\napp/actions.ts\n\"use server\"\nimport { revalidateTag } from \"next/cache\"; export async function refresh() { revalidateTag(\"products\"); }",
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
    "question": "Comment Next.js traite-t-il cette réponse fetch ?\nasync function getUser() {\n  const res = await fetch(\"https://api.example.com/user\", {\n    cache: \"force-cache\"\n  });\n  return res.json();\n}",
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
    "question": "Avec le comportement fetch par défaut et sans options, que se passe-t-il dans ce Server Component ?\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/latest\");\n  return res.json();\n}",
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
    "question": "Comment /catalog est-il servi après la première génération ?\napp/catalog/page.tsx\nexport const revalidate = 300;\nexport default function Page() {\n  return <h1>Catalog</h1>;\n}",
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
    "question": "Que renvoie ce Route Handler pour /old ?\napp/old/route.ts\nimport { NextResponse } from \"next/server\";\nexport function GET(request) {\n  return NextResponse.redirect(new URL(\"/home\", request.url));\n}",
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
    "question": "Que reçoit une requête vers /source de ce gestionnaire ?\napp/source/route.ts\nimport { NextResponse } from \"next/server\";\nexport function GET() {\n  return NextResponse.rewrite(new URL(\"/destination\", \"https://example.com\"));\n}",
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
    "question": "Vers quelle URL ce Link navigue-t-il ?\nimport Link from \"next/link\";\nexport default function SearchLink() {\n  return <Link href={{ pathname: \"/search\", query: { q: \"next\" } }}>Search</Link>;\n}",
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
    "question": "Que modifie scroll={false} dans ce Link ?\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/reports\" scroll={false}>Reports</Link>;\n}",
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
    "question": "Que lit ce Client Component pour /search?q=next ?\n\"use client\"\nimport { useSearchParams } from \"next/navigation\";\nexport default function Query() {\n  return <p>{useSearchParams().get(\"q\")}</p>;\n}",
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
    "question": "Pourquoi default.tsx est-il utile ici ?\napp/@modal/default.tsx\nexport default function Default() {\n  return null;\n}\napp/@modal/(.)photo/[id]/page.tsx\nexport default function Photo() { return <dialog open>Photo</dialog>; }",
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
    "question": "Quelle expérience utilisateur cette route interceptante permet-elle ?\napp/feed/(.)photo/[id]/page.tsx\nexport default function PhotoModal() {\n  return <dialog open>Photo</dialog>;\n}",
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
    "question": "Que rend /blog/hello ?\napp/blog/[slug]/page.tsx\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}",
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
    "question": "Quelles URL correspondent à ce fichier de route ?\napp/shop/[[...slug]]/page.tsx\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug ? slug.join(\"/\") : \"All\"}</p>;\n}",
    "options": [
      "Uniquement /shop/a/b",
      "À la fois /shop et /shop/a/b",
      "Uniquement /shop",
      "Aucune URL car le nom du dossier est invalide"
    ],
    "correctIndex": 1,
    "explanation": "Un segment catch-all optionnel correspond au chemin de base et à n'importe quel nombre de segments suivants. /shop et /shop/a/b rendent tous les deux.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Quelle URL sert cette page ?\napp/(shop)/products/page.tsx\nexport default function Products() {\n  return <h1>Products</h1>;\n}",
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
    "question": "Que se passe-t-il ici lorsque le produit est absent ?\napp/products/[id]/page.tsx\nimport { notFound } from \"next/navigation\";\nexport default function Page() {\n  notFound();\n}",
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
    "question": "Que fait POST /api/revalidate avec {\"tag\":\"posts\"} ?\napp/api/revalidate/route.ts\nimport { revalidateTag } from \"next/cache\";\nexport async function POST(request) {\n  const tag = (await request.json()).tag;\n  revalidateTag(tag);\n  return Response.json({ ok: true });\n}",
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
    "question": "Comment ces deux fetch sont-ils traités ?\napp/page.tsx\nexport default async function Page() {\n  const cached = await fetch(\"https://api.example.com/a\", { cache: \"force-cache\" });\n  const fresh = await fetch(\"https://api.example.com/b\", { cache: \"no-store\" });\n  return <p>{cached.status} {fresh.status}</p>;\n}",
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
    "question": "Que se passe-t-il pour une requête /dashboard ?\n// proxy.ts\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  return NextResponse.redirect(new URL(\"/login\", request.url));\n}\nexport const config = { matcher: \"/dashboard/:path*\" };",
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
    "question": "Quelles requêtes ce matcher Next.js Proxy cible-t-il ?\nexport const config = {\n  matcher: \"/((?!api|_next/static|_next/image).*)\",\n};",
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
    "question": "Que reçoit create lorsque ce formulaire Next.js est soumis ?\nasync function create(formData) {\n  \"use server\";\n  await save(formData.get(\"title\"));\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" /></form>;\n}",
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
    "question": "Pourquoi ce formulaire Next.js place-t-il l'UI en attente dans un composant séparé ?\n\"use client\";\nimport { useFormStatus } from \"react-dom\";\nexport function Submit() {\n  const { pending } = useFormStatus();\n  return <button disabled={pending}>Save</button>;\n}",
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
    "question": "Quelle signature createUser doit-il avoir pour ce formulaire Next.js ?\n\"use client\";\nimport { useActionState } from \"react\";\nimport { createUser } from \"./actions\";\nexport function Signup() {\n  const [state, formAction] = useActionState(createUser, { message: \"\" });\n  return <form action={formAction}><p>{state.message}</p></form>;\n}",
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
    "question": "Que fait cette page Next.js lors d'une visite ?\nimport { cookies } from \"next/headers\";\nexport default async function Page() {\n  const theme = (await cookies()).get(\"theme\")?.value;\n  return <p>{theme}</p>;\n}",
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
    "question": "Où apparaît l'en-tête Set-Cookie de ce code Next.js ?\n\"use server\";\nimport { cookies } from \"next/headers\";\nexport async function login() {\n  (await cookies()).set(\"session\", \"abc\", { httpOnly: true, path: \"/\" });\n}",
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
    "question": "Que renvoie h.get(\"x-region\") ici ?\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const h = await headers();\n  return <p>{h.get(\"x-region\")}</p>;\n}",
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
    "question": "Comment un Server Component peut-il lire la valeur définie ici ?\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  const h = new Headers(request.headers);\n  h.set(\"x-user\", \"42\");\n  return NextResponse.next({ request: { headers: h } });\n}",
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
    "question": "Quel titre une page enfant avec pour titre \"Blog\" rend-elle ?\nexport const metadata = {\n  title: { default: \"Acme\", template: \"%s | Acme\" },\n};\nexport default function Layout({ children }) { return children; }",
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
    "question": "Quel titre est généré pour /posts/hello ?\nexport async function generateMetadata({ params }) {\n  const { slug } = await params;\n  return { title: slug.toUpperCase() };\n}\nexport default function Page() { return null; }",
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
    "question": "Quelle URL est émise pour og:image ?\nexport const metadata = {\n  metadataBase: new URL(\"https://acme.com\"),\n  openGraph: { images: \"/og.png\" },\n};",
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
    "question": "Quelle erreur se produit si cdn.example.com n'est pas configuré ?\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"https://cdn.example.com/a.png\" alt=\"A\" width={400} height={300} />;\n}",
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
    "question": "Pourquoi le parent doit-il être positionné dans cette mise en page d'image Next.js ?\nimport Image from \"next/image\";\nexport default function Page() {\n  return <div style={{ position: \"relative\", width: 300, height: 200 }}>\n    <Image src=\"/hero.png\" alt=\"Hero\" fill />\n  </div>;\n}",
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
    "question": "Depuis où le navigateur charge-t-il les fichiers de police dans ce layout Next.js ?\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"], variable: \"--font-inter\" });\nexport default function Layout({ children }) {\n  return <html className={inter.variable}><body>{children}</body></html>;\n}",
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
    "question": "Que fournit brand.className ici ?\nimport localFont from \"next/font/local\";\nconst brand = localFont({ src: \"./Brand.woff2\", display: \"swap\" });\nexport default function Layout({ children }) {\n  return <main className={brand.className}>{children}</main>;\n}",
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
    "question": "Quand ce Script Next.js se charge-t-il ?\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/a.js\" strategy=\"lazyOnload\" />;\n}",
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
    "question": "Pourquoi onLoad est-il valide dans cette page Next.js ?\n\"use client\";\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"/sdk.js\" onLoad={() => console.log(\"ready\")} />;\n}",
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
    "question": "Qu'est-ce que styles.card dans ce composant Next.js ?\nimport styles from \"./card.module.css\";\nexport default function Card() {\n  return <section className={styles.card}>Card</section>;\n}",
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
    "question": "Quel est l'effet de ce layout de l'App Router ?\nimport \"./globals.css\";\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}",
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
    "question": "Que fait ce fichier Next.js lorsqu'il est placé à app/dashboard/error.tsx ?\n\"use client\";\nexport default function Error({ error, retry }) {\n  return <button onClick={() => retry()}>Retry</button>;\n}",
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
    "question": "Pourquoi ce global-error.tsx inclut-il les balises html et body ?\n\"use client\";\nexport default function GlobalError({ retry }) {\n  return <html><body><button onClick={() => retry()}>Retry</button></body></html>;\n}",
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
    "question": "Que fournit app/feed/loading.tsx avec ce contenu ?\nexport default function Loading() {\n  return <p>Loading feed...</p>;\n}",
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
    "question": "Que se passe-t-il lors de la première navigation vers /feed lorsque app/feed/loading.tsx existe ?\nexport default async function Page() {\n  const data = await fetchData();\n  return <p>{data}</p>;\n}",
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
    "question": "Que rend /posts/old ?\nimport { notFound } from \"next/navigation\";\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  if (slug === \"old\") notFound();\n  return <p>{slug}</p>;\n}",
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
    "question": "Quel fichier gère une URL ne correspondant à aucune route lorsque globalNotFound est activé ?\n// next.config.js\nmodule.exports = { experimental: { globalNotFound: true } };\n// app/global-not-found.tsx\nexport default function GlobalNotFound() {\n  return <html><body><h1>404</h1></body></html>;\n}",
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
    "question": "Que fait cette configuration de test Next.js ?\nimport { defineConfig } from \"@playwright/test\";\nexport default defineConfig({\n  webServer: { command: \"npm run start\", url: \"http://localhost:3000\" },\n  use: { baseURL: \"http://localhost:3000\" },\n});",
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
    "question": "Qu'est-ce que cet utilitaire de test Next.js vérifie ?\nimport { unstable_doesMiddlewareMatch } from \"next/experimental/testing/server\";\nexpect(unstable_doesMiddlewareMatch({ config, nextConfig, url: \"/test\" })).toEqual(false);",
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
    "question": "Quelles commandes produisent et servent un build Next.js de production ici ?\n{\n  \"scripts\": {\n    \"build\": \"next build\",\n    \"start\": \"next start\"\n  }\n}",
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
    "question": "Que signifie output export pour le déploiement ?\n// next.config.js\nmodule.exports = { output: \"export\" };\n// next build emits out/",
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
    "question": "À quoi sert ce composant Next.js ?\n\"use client\";\nimport { useReportWebVitals } from \"next/web-vitals\";\nexport function Vitals() {\n  useReportWebVitals((metric) => console.log(metric.name, metric.value));\n  return null;\n}",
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
    "question": "Que fait priority sur ce next/image ?\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" alt=\"Hero\" width={800} height={400} priority />;\n}",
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
    "question": "À quelle fréquence cette page Next.js peut-elle être régénérée ?\nexport const revalidate = 60;\nexport default async function Page() {\n  return <p>Items</p>;\n}",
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
    "question": "Où ce gestionnaire Next.js doit-il être placé pour servir /api/health ?\nimport { NextResponse } from \"next/server\";\nexport async function GET() {\n  return NextResponse.json({ ok: true });\n}",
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
    "question": "Comment un formulaire client invoque-t-il cette action Next.js ?\n\"use server\";\nexport async function updateName(formData) {\n  await db.update(formData.get(\"name\"));\n}",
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
    "question": "Quelle valeur sera exposée au code du navigateur dans cette page Next.js ?\nexport default function Page() {\n  return <p>{process.env.NEXT_PUBLIC_API_URL}</p>;\n}",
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
    "question": "Que permet cette configuration next.config.js ?\nmodule.exports = {\n  images: {\n    remotePatterns: [{ protocol: \"https\", hostname: \"cdn.example.com\" }],\n  },\n};",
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
    "question": "Pourquoi ce layout racine Next.js doit-il inclure les balises html et body ?\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}",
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
    "question": "Que rend app/blog/[slug]/page.tsx pour /blog/hello ?\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}",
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
    "question": "Quelle URL app/(marketing)/about/page.tsx crée-t-il ?\n// File path: app/(marketing)/about/page.tsx\nexport default function Page() { return <p>About</p>; }",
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
    "question": "Quelle prop reçoit @analytics dans ce layout Next.js ?\n// app/dashboard/@analytics/page.tsx\nexport default function Analytics() { return <p>Analytics</p>; }\n// app/dashboard/layout.tsx\nexport default function Layout({ children, analytics }) { return children; }",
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
    "question": "Que fait ce dossier de l'App Router Next.js ?\n// File path: app/feed/(..)photo/[id]/page.tsx\nexport default function Page() { return <p>Modal photo</p>; }",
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
    "question": "Que fait cette configuration Next.js pour /old ?\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\n  },\n};",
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
    "question": "Que signifie revalidate 3600 dans cette page Next.js ?\nexport const revalidate = 3600;\nexport default function Page() {\n  return <p>Static content</p>;\n}",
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
    "question": "Que diffuse cette page de l'App Router ?\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading...</p>}><Followers /></Suspense>;\n}",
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
    "question": "Que modifie cette configuration de segment de route dans Next.js ?\nexport const runtime = \"edge\";\nexport default function Page() {\n  return <p>Edge</p>;\n}",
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
    "question": "Pourquoi ce flux de test Next.js utilise-t-il build et start ?\nnpm run build\nnpm run start\n// then run Playwright against http://localhost:3000",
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
    "question": "Quelle capacité ce dispositif de déploiement fournit-il ?\n// package.json scripts\n\"build\": \"next build\",\n\"start\": \"next start\"\n// provider runs npm run start",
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
    "question": "Que permet cette configuration Next.js ?\nconst withBundleAnalyzer = require(\"@next/bundle-analyzer\")({\n  enabled: process.env.ANALYZE === \"true\",\n});\nmodule.exports = withBundleAnalyzer({});",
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
    "question": "Quelles optimisations Next.js sont utilisées ici ?\nimport Image from \"next/image\";\nimport Script from \"next/script\";\nexport default function Page() {\n  return <>\n    <Image src=\"/a.png\" alt=\"A\" width={200} height={100} />\n    <Script src=\"/a.js\" strategy=\"afterInteractive\" />\n  </>;\n}",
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
  }
];
