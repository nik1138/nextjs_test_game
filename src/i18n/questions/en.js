// Next.js questions (en), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "What is Next.js?",
    "options": [
      "A React framework for building full-stack web applications",
      "A CSS utility library for styling React components",
      "A package manager for JavaScript monorepos",
      "A testing framework for React components"
    ],
    "correctIndex": 0,
    "explanation": "Next.js is a React framework that provides routing, rendering, data fetching, and build tooling for full-stack web applications.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Which command scaffolds a new Next.js application with the recommended defaults?",
    "options": [
      "npm init react",
      "npx create-next-app@latest",
      "npx next generate",
      "yarn add next init"
    ],
    "correctIndex": 1,
    "explanation": "create-next-app sets up a new Next.js project with the current recommended configuration, including the App Router by default.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "In the App Router, which top-level directory contains route files?",
    "options": [
      "src/pages",
      "routes",
      "app",
      "views"
    ],
    "correctIndex": 2,
    "explanation": "The app directory holds App Router route segments and their special files such as page.js and layout.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Which directory serves static files such as images at the root URL path in a Next.js project?",
    "options": [
      "static",
      "assets",
      "media",
      "public"
    ],
    "correctIndex": 3,
    "explanation": "Files placed in public are served from the root URL path, for example public/logo.png is available at /logo.png.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Which router renders components as React Server Components by default?",
    "options": [
      "Pages Router",
      "Neither router",
      "App Router",
      "Both routers equally"
    ],
    "correctIndex": 2,
    "explanation": "In the App Router, files in the app directory are Server Components by default unless a file opts into client rendering.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "server-components"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "In the Pages Router, which directory maps files directly to URL routes?",
    "options": [
      "pages",
      "app",
      "src/routes",
      "static"
    ],
    "correctIndex": 0,
    "explanation": "Each file under pages becomes a route, so pages/about.tsx is served at /about.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Which special file in the Pages Router wraps every page with a shared component?",
    "options": [
      "pages/_document.tsx",
      "pages/layout.tsx",
      "app/layout.tsx",
      "pages/_app.tsx"
    ],
    "correctIndex": 3,
    "explanation": "pages/_app.tsx defines the top-level App component that persists across page navigations in the Pages Router.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Where is the main configuration file for a Next.js application located?",
    "options": [
      "Inside the app directory",
      "At the project root",
      "Inside the public directory",
      "Inside node_modules"
    ],
    "correctIndex": 1,
    "explanation": "Next.js reads next.config.js or next.config.ts from the project root to customize build and runtime behavior.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Which next.config.js option serves the application under a sub-path such as /docs?",
    "options": [
      "basePath",
      "assetPrefix",
      "rewrites",
      "distDir"
    ],
    "correctIndex": 0,
    "explanation": "basePath sets a path prefix for all Next.js routes and links, so pages are served under that prefix.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Which prefix makes an environment variable available in browser code in Next.js?",
    "options": [
      "PUBLIC_",
      "REACT_APP_",
      "NEXT_PUBLIC_",
      "VITE_"
    ],
    "correctIndex": 2,
    "explanation": "Only variables prefixed with NEXT_PUBLIC_ are inlined into the client bundle during the build.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Which file is loaded for local development environment variables and should not be committed?",
    "options": [
      ".env",
      ".env.example",
      "next.config.js",
      ".env.local"
    ],
    "correctIndex": 3,
    "explanation": ".env.local is intended for local secrets and is ignored by version control in projects created by create-next-app.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Which file enables TypeScript support in a Next.js project?",
    "options": [
      "package.json",
      "tsconfig.json",
      "next.config.js",
      ".babelrc"
    ],
    "correctIndex": 1,
    "explanation": "Next.js uses tsconfig.json to enable TypeScript, and it can create the file automatically when TypeScript files are detected.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "What does Next.js do when it detects a .tsx file in a project without TypeScript configured?",
    "options": [
      "It prompts to install TypeScript dependencies and create tsconfig.json",
      "It ignores the file",
      "It throws a build error with no guidance",
      "It renames the file to .jsx"
    ],
    "correctIndex": 0,
    "explanation": "On the first run, Next.js guides you through adding the required TypeScript packages and a tsconfig.json file.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "next-intro"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "What does a folder in the App Router app directory need in order to become a publicly accessible route?",
    "options": [
      "An index.js file",
      "A config.json file",
      "A page.js or route.js file",
      "A component.js file"
    ],
    "correctIndex": 2,
    "explanation": "Folders define route segments, but only those containing page.js for UI or route.js for a Route Handler are routable.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Which pair of special files cannot exist in the same App Router route segment?",
    "options": [
      "layout.js and loading.js",
      "error.js and not-found.js",
      "template.js and layout.js",
      "page.js and route.js"
    ],
    "correctIndex": 3,
    "explanation": "A segment can have either a page.js UI file or a route.js handler, not both, because they would conflict on the same URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Which App Router file defines a layout shared by an entire route segment and its children?",
    "options": [
      "page.tsx",
      "layout.tsx",
      "template.tsx",
      "wrapper.tsx"
    ],
    "correctIndex": 1,
    "explanation": "layout.tsx exports a component that wraps all nested segments and preserves state across navigations.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "What happens to a layout when navigating between two child routes that share it?",
    "options": [
      "It unmounts and remounts on every navigation",
      "It is replaced by the page component",
      "It stays mounted and does not re-render",
      "It triggers a full page reload"
    ],
    "correctIndex": 2,
    "explanation": "Shared layouts are preserved during client navigation, so their state and effects persist across child route changes.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "navigating"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "How is a dynamic route segment declared in the App Router?",
    "options": [
      "With a folder named [id]",
      "With a folder named :id",
      "With a file named id.js",
      "With a folder named {id}"
    ],
    "correctIndex": 0,
    "explanation": "Wrapping a folder name in square brackets, such as [id], creates a Dynamic Segment that captures a URL value.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "How do App Router pages receive values from Dynamic Segments in current Next.js versions?",
    "options": [
      "Through a searchParams object only",
      "Through global window.location",
      "Through the headers() function",
      "Through the params prop, which is a Promise to await"
    ],
    "correctIndex": 3,
    "explanation": "Dynamic segment values are passed as the params prop, which is a Promise that must be awaited before use.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Which folder name matches every remaining path segment after a given point?",
    "options": [
      "[[...slug]]",
      "[...slug]",
      "{slug}",
      "@slug"
    ],
    "correctIndex": 1,
    "explanation": "A catch-all segment uses three dots inside square brackets and matches one or more subsequent segments.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Which convention makes a catch-all segment also match the parent path with no extra segments?",
    "options": [
      "[...slug]",
      "[slug]?",
      "[[...slug]]",
      "[...slug]?"
    ],
    "correctIndex": 2,
    "explanation": "Double square brackets create an optional catch-all segment, so the route without parameters is matched too.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "What is the effect of naming an App Router folder (marketing)?",
    "options": [
      "It creates a route group that does not affect the URL path",
      "It adds /marketing to every URL",
      "It hides the folder from the filesystem",
      "It marks the folder as a client-only route"
    ],
    "correctIndex": 0,
    "explanation": "Parentheses create a route group used for organization and shared layouts without adding a URL segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Which file is commonly placed inside a route group to share UI across its segments?",
    "options": [
      "page.tsx",
      "middleware.ts",
      "instrumentation.ts",
      "layout.tsx"
    ],
    "correctIndex": 3,
    "explanation": "A layout.tsx inside a route group provides a shared layout for all segments in that group while leaving the URL unchanged.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "How is a parallel route slot folder named in the App Router?",
    "options": [
      "With a leading underscore, such as _team",
      "With a leading @, such as @team",
      "With a leading dollar sign, such as $team",
      "With a trailing question mark, such as team?"
    ],
    "correctIndex": 1,
    "explanation": "Parallel routes are defined by folders prefixed with @, and each slot is passed to the parent layout as a prop.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "How does a layout receive the content of parallel route slots?",
    "options": [
      "Through context providers only",
      "Through the searchParams object",
      "Through props named after each slot folder",
      "Through a global store"
    ],
    "correctIndex": 2,
    "explanation": "Slot folders such as @team and @analytics become props named team and analytics on the parent layout component.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Which intercepting route convention targets a segment at the same routing level?",
    "options": [
      "(..)folder",
      "(...)folder",
      "[.]folder",
      "(.)folder"
    ],
    "correctIndex": 3,
    "explanation": "The (.) prefix intercepts a segment at the same level, while (..) and (...) target higher levels.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "What is a typical user experience built with intercepting routes?",
    "options": [
      "A modal shown over the current page while the URL changes",
      "A full page reload on every navigation",
      "A server-side redirect loop",
      "A static export with no JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Intercepting routes let a link render content inside the current layout, such as a photo modal, while a direct visit renders the full page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Which Next.js component enables client-side navigation between routes?",
    "options": [
      "<a href>",
      "Link from next/link",
      "Anchor from next/anchor",
      "Navigate from next/navigation"
    ],
    "correctIndex": 1,
    "explanation": "The Link component prefetches and navigates to routes on the client without a full document reload.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Which Link prop navigates without adding a new entry to the browser history?",
    "options": [
      "prefetch",
      "scroll",
      "replace",
      "legacyBehavior"
    ],
    "correctIndex": 2,
    "explanation": "Setting replace updates the current history entry instead of pushing a new one.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Which hook returns the current URL pathname in an App Router Client Component?",
    "options": [
      "useRouter from next/router",
      "useLocation from next/navigation",
      "useSearchParams from next/link",
      "usePathname from next/navigation"
    ],
    "correctIndex": 3,
    "explanation": "usePathname from next/navigation gives the current pathname in the App Router; next/router belongs to the Pages Router.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Which function starts a programmatic client-side navigation in an App Router Client Component?",
    "options": [
      "router.push from next/navigation",
      "router.push from next/router",
      "redirect from next/link",
      "window.location.assign"
    ],
    "correctIndex": 0,
    "explanation": "useRouter from next/navigation returns a router whose push method navigates client-side in the App Router.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Which function performs a server-side redirect from App Router server code?",
    "options": [
      "permanentRedirect from next/config",
      "redirect from next/navigation",
      "NextResponse.rewrite from next/navigation",
      "useRouter from next/navigation"
    ],
    "correctIndex": 1,
    "explanation": "redirect from next/navigation sends users to another URL and can be called in Server Components, Server Actions, and Route Handlers.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "navigating"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "What is the key difference between a rewrite and a redirect in Next.js?",
    "options": [
      "A rewrite changes the browser URL, a redirect does not",
      "A rewrite only works in Client Components",
      "A rewrite serves another route while the URL stays the same, a redirect changes the URL",
      "A redirect only works at build time"
    ],
    "correctIndex": 2,
    "explanation": "Rewrites map an incoming path to another destination without changing the address bar, while redirects send the browser to a new URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Where do Server Components in the App Router execute?",
    "options": [
      "Only in the browser",
      "Equally on server and browser",
      "Inside a service worker",
      "Only on the server"
    ],
    "correctIndex": 3,
    "explanation": "Server Components render on the server and their code is not included in the browser JavaScript bundle.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "app-router"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Which API is unavailable inside a Server Component?",
    "options": [
      "browser window object",
      "fetch with await",
      "Environment variables on the server",
      "The params prop"
    ],
    "correctIndex": 0,
    "explanation": "Server Components run outside the browser, so browser-only globals such as window are not available.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Which directive opts a file and its imported components into client rendering?",
    "options": [
      "use server",
      "use client",
      "client only",
      "use browser"
    ],
    "correctIndex": 1,
    "explanation": "The use client directive marks the module as a Client Component boundary in the App Router.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Where must the use client directive be placed in a file?",
    "options": [
      "After all imports",
      "Inside the component function",
      "At the top, before any imports",
      "In a separate JSON config file"
    ],
    "correctIndex": 2,
    "explanation": "The directive must appear at the very top of the module so Next.js can treat the file as a client boundary.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "In the App Router, which components can fetch data directly on the server without a separate API layer?",
    "options": [
      "Only Client Components",
      "Only pages in the Pages Router",
      "Only third-party scripts",
      "Server Components"
    ],
    "correctIndex": 3,
    "explanation": "Server Components can await data sources directly, and the rendered result is streamed to the client.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "server-components"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "With Cache Components enabled, which directive caches the result of an async function in the App Router?",
    "options": [
      "use cache",
      "use server",
      "use memo",
      "cache now"
    ],
    "correctIndex": 0,
    "explanation": "The use cache directive stores the return value of an async function or component so later requests can reuse it.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Which function invalidates cached data for a specific URL path on demand?",
    "options": [
      "cacheLife",
      "revalidatePath",
      "usePathname",
      "redirect"
    ],
    "correctIndex": 1,
    "explanation": "revalidatePath purges cached data for a path so the next request renders fresh content.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "What does Incremental Static Regeneration allow a Next.js app to do?",
    "options": [
      "Disable all caching",
      "Compile TypeScript faster",
      "Update statically generated pages after the build at a chosen interval",
      "Serve pages only from the browser cache"
    ],
    "correctIndex": 2,
    "explanation": "ISR regenerates individual static pages in the background after a time interval, combining static speed with fresh data.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "What does setting output to export in next.config.js produce?",
    "options": [
      "A Node.js server bundle only",
      "A single JavaScript file",
      "A Docker image automatically",
      "A fully static site that can be hosted without a Node.js server"
    ],
    "correctIndex": 3,
    "explanation": "Static export writes HTML and assets to the out directory so the app can be served from any static host.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "next-config"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "What does React Suspense enable when streaming an App Router page?",
    "options": [
      "A fallback UI while slower content is still loading",
      "Automatic database migrations",
      "Client-side-only rendering",
      "Disabled JavaScript bundles"
    ],
    "correctIndex": 0,
    "explanation": "Suspense boundaries let the shell arrive first while asynchronous content streams in when it is ready.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "How does a Route Handler opt into the Edge Runtime?",
    "options": [
      "By adding a use client directive",
      "By exporting runtime set to edge",
      "By placing the file in public",
      "By setting basePath in next.config.js"
    ],
    "correctIndex": 1,
    "explanation": "Exporting the route segment config constant runtime as edge runs the handler in the Edge Runtime instead of Node.js.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Which export handles POST requests in an App Router route.ts file?",
    "options": [
      "export async function GET",
      "export async function handlePost",
      "export async function POST",
      "export default function POST"
    ],
    "correctIndex": 2,
    "explanation": "Route Handlers export one function per HTTP method, named after the uppercase method, such as POST.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "In the Pages Router, which directory contains API route files?",
    "options": [
      "app/api",
      "src/api",
      "public/api",
      "pages/api"
    ],
    "correctIndex": 3,
    "explanation": "Files under pages/api become API endpoints and are served under the /api URL prefix.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Which directive marks a function or module as a Server Action?",
    "options": [
      "use server",
      "use client",
      "use action",
      "use api"
    ],
    "correctIndex": 0,
    "explanation": "The use server directive marks functions that run on the server and can be invoked from Client Components.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "What is the purpose of the proxy.ts file convention in current Next.js versions?",
    "options": [
      "It defines the root layout",
      "It runs server-side logic before a request is completed",
      "It stores environment variables",
      "It generates TypeScript types"
    ],
    "correctIndex": 1,
    "explanation": "proxy.ts replaced the deprecated middleware.ts convention and can redirect, rewrite, or modify requests before routes render.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Which function generates dynamic metadata for an App Router page?",
    "options": [
      "getMetadata",
      "useMetadata",
      "generateMetadata",
      "metadataHandler"
    ],
    "correctIndex": 2,
    "explanation": "generateMetadata returns a metadata object based on route data, allowing page titles and descriptions to be computed dynamically.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Which App Router file provides a custom UI for unmatched routes?",
    "options": [
      "error.tsx",
      "loading.tsx",
      "404.tsx",
      "not-found.tsx"
    ],
    "correctIndex": 3,
    "explanation": "not-found.tsx renders when no route matches or when a Server Component calls notFound().",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "app-router"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Which routes does this layout wrap?\\napp/dashboard/layout.tsx\\nexport default function DashboardLayout({ children }) {\\n  return <section><nav>Dashboard</nav>{children}</section>;\\n}",
    "options": [
      "Every route under /dashboard, including nested segments",
      "Only the /dashboard route itself",
      "Every route in the entire app directory",
      "Only Client Components under /dashboard"
    ],
    "correctIndex": 0,
    "explanation": "A layout file applies to its segment and all nested segments, so the nav appears for /dashboard and its children.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "What happens to the counter state when navigating between /settings/profile and /settings/billing?\\napp/settings/layout.tsx\\n\"use client\"\\nimport { useState } from \"react\";\\nexport default function Layout({ children }) {\\n  const [count, setCount] = useState(0);\\n  return <div onClick={() => setCount(count + 1)}>{children}{count}</div>;\\n}",
    "options": [
      "State resets to zero on every navigation",
      "State is preserved because the shared layout stays mounted",
      "The layout is removed from the tree",
      "Next.js throws an error for useState in a layout"
    ],
    "correctIndex": 1,
    "explanation": "Shared layouts remain mounted during client navigation, so component state such as count persists across child route changes.",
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
    "question": "What is rendered for the URL /blog/hello?\\napp/blog/[slug]/page.tsx\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <h1>{slug}</h1>;\\n}",
    "options": [
      "<h1>[slug]</h1>",
      "<h1>undefined</h1>",
      "<h1>hello</h1>",
      "A 404 error page"
    ],
    "correctIndex": 2,
    "explanation": "The [slug] segment captures hello from the URL, and awaiting params yields a slug value of hello.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Which URLs are matched by this route file?\\napp/shop/[[...slug]]/page.tsx\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <p>{slug ? slug.join(\"/\") : \"All\"}</p>;\\n}",
    "options": [
      "Only /shop/a",
      "Only /shop/a/b",
      "No URL, because the folder name is invalid",
      "Both /shop and /shop/a/b"
    ],
    "correctIndex": 3,
    "explanation": "Optional catch-all segments match the base path and any number of following segments, so both /shop and /shop/a/b render.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Which URL renders the page below?\\napp/(marketing)/about/page.tsx\\nexport default function About() {\\n  return <h1>About</h1>;\\n}",
    "options": [
      "/(marketing)/about",
      "/about",
      "/marketing/about",
      "/about/marketing"
    ],
    "correctIndex": 1,
    "explanation": "The (marketing) route group is omitted from the URL path, so the page is served at /about.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "How should the layout render the @team slot?\\napp/layout.tsx\\nexport default function Layout({ children, team, analytics }) {\\n  return <main>{children}{team}{analytics}</main>;\\n}\\nFolders: app/@team/page.tsx, app/@analytics/page.tsx",
    "options": [
      "Through the team prop passed into the layout",
      "By importing @team directly as a component",
      "By calling useParams for each slot",
      "By adding @team to the URL path"
    ],
    "correctIndex": 0,
    "explanation": "Parallel route folders become props named after the slot without the @, so team and analytics can be rendered in the layout.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "What does the (.) prefix do in the route folder below?\\napp/feed/(.)photo/[id]/page.tsx\\nexport default function PhotoModal() {\\n  return <dialog open>Photo</dialog>;\\n}",
    "options": [
      "Matches a segment one level above the current level",
      "Matches a segment from the root of the app directory",
      "Matches a segment at the same level as the folder",
      "Creates a catch-all route"
    ],
    "correctIndex": 2,
    "explanation": "The (.) convention intercepts a route at the same level, which is commonly used to show a modal over the current page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "What is the effect of this configuration?\\nnext.config.js\\nmodule.exports = {\\n  basePath: \"/docs\"\\n};",
    "options": [
      "All assets are loaded from /docs on a CDN",
      "The app is exported as static HTML",
      "Requests to /docs are redirected to /",
      "All pages are served under /docs"
    ],
    "correctIndex": 3,
    "explanation": "basePath prefixes every Next.js route and link, so the home page is available at /docs instead of /.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "configuration"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "What does this next.config.js setting enable?\\nnext.config.js\\nconst nextConfig = {\\n  reactStrictMode: true\\n};\\nexport default nextConfig;",
    "options": [
      "Disables server rendering",
      "Enables React Strict Mode to surface potential issues in development",
      "Sets the deployment base path",
      "Turns on TypeScript checking"
    ],
    "correctIndex": 1,
    "explanation": "reactStrictMode enables Strict Mode in development, which highlights unsafe lifecycles and other potential problems.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Which value is available to browser code in this page?\\napp/page.tsx\\nexport default function Page() {\\n  const secret = process.env.API_KEY;\\n  const shown = process.env.NEXT_PUBLIC_ID;\\n  return <p>{shown}</p>;\\n}",
    "options": [
      "Both API_KEY and NEXT_PUBLIC_ID",
      "Only API_KEY",
      "Only NEXT_PUBLIC_ID",
      "Neither value"
    ],
    "correctIndex": 2,
    "explanation": "Variables without the NEXT_PUBLIC_ prefix are server-only and are replaced with undefined in the browser bundle.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "server-components"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "What does this tsconfig.json setting provide in a Next.js project?\\n{\\n  \"compilerOptions\": {\\n    \"baseUrl\": \".\",\\n    \"paths\": { \"@/*\": [\"./*\"] }\\n  }\\n}",
    "options": [
      "A shorter import alias such as @/app/page",
      "Automatic API route generation",
      "A new build output directory",
      "Disabled type checking during builds"
    ],
    "correctIndex": 0,
    "explanation": "Next.js supports TypeScript path aliases defined in tsconfig.json, allowing imports such as @/lib/utils.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "What happens when these two files exist in the same segment?\\napp/page.tsx\\nexport default function Page() { return <h1>Home</h1>; }\\napp/route.ts\\nexport async function GET() { return Response.json({ ok: true }); }",
    "options": [
      "The page takes priority and route.ts is ignored",
      "The Route Handler takes priority and the page is ignored",
      "Next.js creates two separate routes",
      "A conflict error occurs because both define the same route"
    ],
    "correctIndex": 3,
    "explanation": "A route segment cannot contain both page.js and route.js because they would resolve to the same URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Which URL is served by this Pages Router file?\\npages/about.tsx\\nexport default function About() {\\n  return <h1>About</h1>;\\n}",
    "options": [
      "/pages/about",
      "/about",
      "/about.tsx",
      "/app/about"
    ],
    "correctIndex": 1,
    "explanation": "In the Pages Router, each file under pages maps to a URL path without the extension, so this file serves /about.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "What is the role of this Pages Router file?\\npages/_app.tsx\\nimport \"../styles/globals.css\";\\nexport default function App({ Component, pageProps }) {\\n  return <Component {...pageProps} />;\\n}",
    "options": [
      "It defines a single API endpoint",
      "It is the custom 404 page",
      "It wraps every page and can import global CSS",
      "It configures the Edge Runtime"
    ],
    "correctIndex": 2,
    "explanation": "The custom App component initializes all pages and is the correct place in the Pages Router to load global styles.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "css"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "What does the dev script do in this package.json?\\n{ \"scripts\": { \"dev\": \"next dev\", \"build\": \"next build\" } }",
    "options": [
      "Starts the Next.js development server with fast refresh",
      "Runs unit tests",
      "Creates a production build only",
      "Installs dependencies"
    ],
    "correctIndex": 0,
    "explanation": "next dev starts a local development server with hot reloading and development diagnostics.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "configuration"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Where must hero.png be placed to be available at /hero.png?\\nProject root:\\napp/\\npages/\\npublic/\\nnext.config.js",
    "options": [
      "app/hero.png",
      "pages/hero.png",
      "next.config.js/hero.png",
      "public/hero.png"
    ],
    "correctIndex": 3,
    "explanation": "Static assets in public are served from the root URL path without a /public prefix.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Which URL does this App Router file serve?\\napp/page.tsx\\nexport default function Home() {\\n  return <h1>Home</h1>;\\n}",
    "options": [
      "/app",
      "/",
      "/index",
      "/home"
    ],
    "correctIndex": 1,
    "explanation": "A page.tsx file at the root of the app directory maps to the root URL path.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "routing"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Where does this component execute?\\napp/page.tsx\\nexport default async function Page() {\\n  const res = await fetch(\"https://api.example.com/posts\");\\n  const posts = await res.json();\\n  return <p>{posts.length}</p>;\\n}",
    "options": [
      "In the browser only",
      "Inside a Service Worker",
      "On the server by default",
      "In a Web Worker"
    ],
    "correctIndex": 2,
    "explanation": "Without a use client directive, an App Router page is a Server Component and fetches data on the server.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "What happens if use client is removed from this file?\\napp/counter.tsx\\n\"use client\"\\nimport { useState } from \"react\";\\nexport default function Counter() {\\n  const [n, setN] = useState(0);\\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\\n}",
    "options": [
      "The file becomes a Server Component and hooks like useState are not allowed",
      "The component keeps working on the server",
      "Next.js renames the file automatically",
      "Only the button is sent to the client"
    ],
    "correctIndex": 0,
    "explanation": "Removing the directive turns the module into a Server Component, where client-only hooks cannot be used.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "What does the cache option do in this fetch call?\\nasync function getData() {\\n  const res = await fetch(\"https://api.example.com/posts\", { cache: \"no-store\" });\\n  return res.json();\\n}",
    "options": [
      "Caches the response forever",
      "Skips the request during development",
      "Stores the response in localStorage",
      "Always fetches fresh data at request time"
    ],
    "correctIndex": 3,
    "explanation": "cache set to no-store opts the request out of caching so data is fetched on every request.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "With Cache Components enabled, what does this function do?\\napp/lib/data.ts\\nimport { cacheLife } from \"next/cache\";\\nexport async function getUsers() {\\n  \"use cache\"\\n  cacheLife(\"hours\");\\n  return db.query(\"SELECT * FROM users\");\\n}",
    "options": [
      "Runs the query on every render",
      "Disables all caching for the app",
      "Caches the result with the hours profile",
      "Converts the function into a Server Action"
    ],
    "correctIndex": 2,
    "explanation": "The use cache directive caches the return value, and cacheLife assigns it the hours lifetime profile.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "What does this Route Handler do?\\napp/api/revalidate/route.ts\\nimport { revalidatePath } from \"next/cache\";\\nexport async function POST() {\\n  revalidatePath(\"/blog\");\\n  return Response.json({ ok: true });\\n}",
    "options": [
      "Invalidates cached data for /blog for the next request",
      "Deletes the /blog route",
      "Redirects to /blog",
      "Creates a new static page"
    ],
    "correctIndex": 0,
    "explanation": "revalidatePath marks cached data for the given path as stale so the next request renders updated content.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "What does this route segment config do?\\napp/posts/page.tsx\\nexport const revalidate = 60;\\nexport default async function Page() {\\n  return <h1>Latest posts</h1>;\\n}",
    "options": [
      "Reloads the browser every 60 seconds",
      "Disables static rendering for the page",
      "Sets the request timeout to 60 seconds",
      "Allows the page to be regenerated at most once every 60 seconds"
    ],
    "correctIndex": 3,
    "explanation": "The revalidate export enables time-based regeneration so the static page can be refreshed after 60 seconds.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "What is the result of this configuration?\\nnext.config.js\\nmodule.exports = {\\n  output: \"export\"\\n};",
    "options": [
      "The app requires a Node.js server",
      "The build writes a static site to the out directory",
      "All routes run on the Edge Runtime",
      "TypeScript checking is disabled"
    ],
    "correctIndex": 1,
    "explanation": "With output set to export, next build produces static HTML and assets that need no Node.js server.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "next-config"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "What does a visitor see first with this page?\\napp/page.tsx\\nimport { Suspense } from \"react\";\\nexport default function Page() {\\n  return <Suspense fallback={<p>Loading list...</p>}><SlowList /></Suspense>;\\n}",
    "options": [
      "The fallback text while SlowList streams in",
      "Nothing until SlowList finishes",
      "An error because Suspense is server-only",
      "The full list rendered twice"
    ],
    "correctIndex": 0,
    "explanation": "The Suspense fallback is included in the initial shell and is replaced when the slow content finishes streaming.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Where does this Route Handler run?\\napp/api/hello/route.ts\\nexport const runtime = \"edge\";\\nexport async function GET() {\\n  return Response.json({ edge: true });\\n}",
    "options": [
      "On the Node.js runtime by default",
      "In the browser",
      "Only at build time",
      "On the Edge Runtime"
    ],
    "correctIndex": 3,
    "explanation": "The runtime route segment config set to edge runs the handler in the Edge Runtime.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "What does GET /api/hello return?\\napp/api/hello/route.ts\\nexport async function GET() {\\n  return Response.json({ ok: true });\\n}",
    "options": [
      "A plain text response with ok",
      "A JSON body { ok: true }",
      "A 404 response",
      "An HTML page"
    ],
    "correctIndex": 1,
    "explanation": "The GET export handles the request and Response.json produces a JSON response body.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Which URL does this Pages Router API file handle?\\npages/api/hello.ts\\nexport default function handler(req, res) {\\n  res.status(200).json({ name: \"Next.js\" });\\n}",
    "options": [
      "/api/hello.ts",
      "/hello",
      "/api/hello",
      "/pages/api/hello"
    ],
    "correctIndex": 2,
    "explanation": "Files in pages/api are exposed under /api with the extension removed, so this handler serves /api/hello.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Where does the submit function execute when called from a form?\\napp/actions.ts\\n\"use server\"\\nexport async function submit(formData) {\\n  await save(formData);\\n}",
    "options": [
      "In the browser",
      "In a Service Worker",
      "At build time only",
      "On the server"
    ],
    "correctIndex": 3,
    "explanation": "The use server directive marks submit as a Server Action that runs on the server when invoked from the client.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "What does this file do for matching requests?\\nproxy.ts\\nimport { NextResponse } from \"next/server\";\\nexport function proxy(request) {\\n  return NextResponse.redirect(new URL(\"/home\", request.url));\\n}\\nexport const config = { matcher: \"/about/:path*\" };",
    "options": [
      "Renders the /about page directly",
      "Redirects matching requests to /home before rendering",
      "Rewrites /home to /about internally",
      "Sets a cookie for all requests"
    ],
    "correctIndex": 1,
    "explanation": "The proxy function runs before routes render and returns a redirect response for paths matched by the matcher.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "redirects-rewrites"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "What happens when this form is submitted?\\napp/page.tsx\\nasync function create(formData) {\\n  \"use server\";\\n  await save(formData);\\n}\\nexport default function Page() {\\n  return <form action={create}><input name=\"title\" /></form>;\\n}",
    "options": [
      "The form data is handled by a Server Action on the server",
      "The browser performs a full page reload to /",
      "The form submits to a Route Handler at /api/create",
      "Nothing happens because action requires a URL string"
    ],
    "correctIndex": 0,
    "explanation": "Passing a Server Action to the form action prop submits the form data to the server without a manual API endpoint.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "What is required to read a cookie in an App Router component?\\nimport { cookies } from \"next/headers\";\\nexport default async function Page() {\\n  const token = (await cookies()).get(\"token\")?.value;\\n  return <p>{token}</p>;\\n}",
    "options": [
      "cookies() can only be called in Client Components",
      "Cookies are available through window.document.cookie",
      "cookies() must be awaited because it is asynchronous",
      "cookies() requires a Route Handler argument"
    ],
    "correctIndex": 2,
    "explanation": "In current Next.js versions, cookies from next/headers returns a Promise and must be awaited before reading values.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "What does this code return?\\nimport { headers } from \"next/headers\";\\nexport default async function Page() {\\n  const h = await headers();\\n  return <p>{h.get(\"x-forwarded-for\")}</p>;\\n}",
    "options": [
      "A static build-time constant",
      "The request header value for the current request",
      "The response headers of the page",
      "An empty object during server rendering"
    ],
    "correctIndex": 1,
    "explanation": "headers from next/headers exposes the incoming request headers, which must be awaited before calling get.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "What does generateMetadata produce for /blog/hello?\\napp/blog/[slug]/page.tsx\\nexport async function generateMetadata({ params }) {\\n  const { slug } = await params;\\n  return { title: slug };\\n}",
    "options": [
      "A meta tag with title set to [slug]",
      "A redirect to /blog",
      "A static title defined in next.config.js",
      "A meta tag with title set to hello"
    ],
    "correctIndex": 3,
    "explanation": "generateMetadata awaits params and returns a title based on the captured slug value.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "dynamic-routes"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Why are width and height provided here?\\nimport Image from \"next/image\";\\nexport default function Page() {\\n  return <Image src=\"/hero.png\" width={800} height={600} alt=\"Hero\" />;\\n}",
    "options": [
      "They reserve space to avoid layout shift",
      "They set CSS classes for the image",
      "They enable client-side navigation",
      "They are required only for remote images"
    ],
    "correctIndex": 0,
    "explanation": "next/image uses the intrinsic dimensions to reserve space and prevent layout shift while the image loads.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "What is the benefit of this font setup?\\nimport { Inter } from \"next/font/google\";\\nconst inter = Inter({ subsets: [\"latin\"] });\\nexport default function Layout({ children }) {\\n  return <body className={inter.className}>{children}</body>;\\n}",
    "options": [
      "Fonts are loaded from a CDN at runtime only",
      "It disables all CSS in the app",
      "Fonts are self-hosted at build time to avoid layout shift",
      "It creates a new route for the font file"
    ],
    "correctIndex": 2,
    "explanation": "next/font downloads and self-hosts font files at build time, removing external requests and reducing layout shift.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "When does this external script load?\\nimport Script from \"next/script\";\\nexport default function Page() {\\n  return <Script src=\"https://example.com/a.js\" strategy=\"afterInteractive\" />;\\n}",
    "options": [
      "After the page becomes interactive",
      "Before any HTML is sent",
      "Only when the user clicks a button",
      "During the build step"
    ],
    "correctIndex": 0,
    "explanation": "The afterInteractive strategy loads the script after hydration, once the page is interactive.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "What does this import in the root layout do?\\napp/layout.tsx\\nimport \"./globals.css\";\\nexport default function RootLayout({ children }) {\\n  return <html><body>{children}</body></html>;\\n}",
    "options": [
      "Applies the stylesheet only to the root page",
      "Creates a CSS Module",
      "Applies global styles across the app",
      "Disables built-in CSS support"
    ],
    "correctIndex": 2,
    "explanation": "Importing a plain CSS file in the root layout applies those styles globally to all routes under the app directory.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "What is the purpose of this file?\\napp/error.tsx\\n\"use client\"\\nexport default function Error({ reset }) {\\n  return <button onClick={reset}>Try again</button>;\\n}",
    "options": [
      "It defines a custom 404 page",
      "It runs during the build only",
      "It is a Route Handler for POST errors",
      "It catches errors in the route segment and renders a fallback UI"
    ],
    "correctIndex": 3,
    "explanation": "error.tsx creates an error boundary for its segment, and reset attempts to re-render the segment after an error.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "When is the UI below shown?\\napp/loading.tsx\\nexport default function Loading() {\\n  return <p>Loading data...</p>;\\n}",
    "options": [
      "Only when a request fails",
      "While the route segment is loading, as a Suspense fallback",
      "Only during the build",
      "On every client-side click"
    ],
    "correctIndex": 1,
    "explanation": "loading.tsx wraps the segment in a Suspense boundary and displays its UI while content is being prepared.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "What does this call do?\\napp/posts/[id]/page.tsx\\nimport { notFound } from \"next/navigation\";\\nexport default function Page() {\\n  notFound();\\n}",
    "options": [
      "Redirects to the home page",
      "Throws a 500 error",
      "Renders the nearest not-found.tsx with a 404 status",
      "Renders an empty page with a 200 status"
    ],
    "correctIndex": 2,
    "explanation": "notFound() triggers the not-found UI for the segment and sends a 404 response for direct requests.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "What happens when this button is clicked?\\n\"use client\"\\nimport { useRouter } from \"next/navigation\";\\nexport default function Button() {\\n  const router = useRouter();\\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\\n}",
    "options": [
      "Client-side navigation to /dashboard starts",
      "A full page reload occurs",
      "The app throws because useRouter needs the Pages Router",
      "The URL changes without rendering a new route"
    ],
    "correctIndex": 0,
    "explanation": "useRouter from next/navigation provides push for client-side navigation in App Router Client Components.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "What does the replace prop change here?\\nimport Link from \"next/link\";\\nexport default function Nav() {\\n  return <Link href=\"/about\" replace>About</Link>;\\n}",
    "options": [
      "It disables prefetching for the link",
      "It replaces the current history entry instead of pushing a new one",
      "It forces a full page reload",
      "It makes the link open in a new tab"
    ],
    "correctIndex": 1,
    "explanation": "With replace, navigation updates the current browser history entry, so pressing Back does not return to the previous page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "What happens for a request to /old with this config?\\nnext.config.js\\nmodule.exports = {\\n  async redirects() {\\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\\n  }\\n};",
    "options": [
      "/new content is shown while the URL stays /old",
      "A temporary 307 redirect is issued",
      "The request returns a 404",
      "A permanent 308 redirect sends the browser to /new"
    ],
    "correctIndex": 3,
    "explanation": "permanent set to true issues an HTTP 308 redirect, while a rewrite would keep the original URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "What does this page export do?\\napp/page.tsx\\nexport const dynamic = \"force-dynamic\";\\nexport default function Page() {\\n  return <p>{Date.now()}</p>;\\n}",
    "options": [
      "Caches the page at build time only",
      "Opts the route out of static rendering so it renders on each request",
      "Disables all JavaScript for the page",
      "Forces a redirect to a dynamic route"
    ],
    "correctIndex": 1,
    "explanation": "The force-dynamic route segment config forces on-demand rendering instead of using a prerendered result.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "app-router",
      "caching"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "What does the start script require and do?\\n{ \"scripts\": { \"build\": \"next build\", \"start\": \"next start\" } }",
    "options": [
      "It rebuilds the app on every request",
      "It starts only the development server",
      "It serves an existing production build from .next",
      "It deploys to a cloud host automatically"
    ],
    "correctIndex": 2,
    "explanation": "next start launches a production server that serves the output of a previous next build.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "What is the effect of this config?\\nnext.config.js\\nmodule.exports = {\\n  poweredByHeader: false\\n};",
    "options": [
      "Disables all HTTP headers",
      "Turns off server-side rendering",
      "Changes the build output directory",
      "Removes the X-Powered-By response header"
    ],
    "correctIndex": 3,
    "explanation": "poweredByHeader set to false stops Next.js from sending the X-Powered-By header in responses.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Why is default.tsx useful here?\\napp/@modal/default.tsx\\nexport default function Default() {\\n  return null;\\n}\\nSlot folder: app/@modal/(.)photo/[id]/page.tsx",
    "options": [
      "It defines the root layout for all routes",
      "It supplies a fallback for the slot on a hard navigation",
      "It intercepts every request globally",
      "It creates a catch-all API route"
    ],
    "correctIndex": 1,
    "explanation": "Parallel route slots need a default.tsx fallback because Next.js cannot recover the active slot state on a full page load.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "What is the main reason to use two route groups like these?\\napp/(shop)/layout.tsx\\napp/(admin)/layout.tsx\\napp/(shop)/products/page.tsx\\napp/(admin)/dashboard/page.tsx",
    "options": [
      "The second group is ignored by the router",
      "The URL becomes /(shop)/products for one of them",
      "Both groups create distinct layouts while keeping clean URLs",
      "It enables parallel rendering of the two pages"
    ],
    "correctIndex": 2,
    "explanation": "Route groups let different sections have separate layouts without adding group names to the URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Which paths are generated at build time by this file?\\napp/blog/[slug]/page.tsx\\nexport async function generateStaticParams() {\\n  return [{ slug: \"a\" }, { slug: \"b\" }];\\n}\\nexport default function Page() { return <p>Post</p>; }",
    "options": [
      "Only /blog/a and /blog/b at build time",
      "Every possible slug at build time",
      "No paths until request time",
      "Only /blog/index"
    ],
    "correctIndex": 0,
    "explanation": "generateStaticParams lists the parameter values that Next.js prerenders at build time for a dynamic segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Which navigation benefit does next/link provide in a Next.js app?",
    "options": [
      "It forces a full document reload on every click",
      "It prefetches and navigates to routes on the client",
      "It only works inside Route Handlers",
      "It converts every link into a server redirect"
    ],
    "correctIndex": 1,
    "explanation": "The Link component enables client-side navigation and can prefetch linked routes. This avoids a full document reload for ordinary route changes.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "What happens when a user clicks a Link component in the App Router?",
    "options": [
      "Next.js navigates to the route without reloading the whole document",
      "The browser submits a POST request to the route",
      "The route is rendered only at build time",
      "The URL changes but the rendered page stays the same"
    ],
    "correctIndex": 0,
    "explanation": "Link performs client-side navigation in the App Router. The new route is fetched and rendered while the existing document is reused.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Which Link prop replaces the current browser history entry instead of adding a new one?",
    "options": [
      "prefetch",
      "scroll",
      "replace",
      "legacyBehavior"
    ],
    "correctIndex": 2,
    "explanation": "The replace prop updates the current history entry. Pressing Back then returns to the page before the replaced entry.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Which App Router hook returns the current URL pathname in a Client Component?",
    "options": [
      "useRouter from next/router",
      "useParams from next/link",
      "useSearchParams from next/link",
      "usePathname from next/navigation"
    ],
    "correctIndex": 3,
    "explanation": "usePathname from next/navigation exposes the current pathname in App Router Client Components. next/router belongs to the Pages Router.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Which API starts a programmatic client-side navigation in an App Router Client Component?",
    "options": [
      "router.push from useRouter in next/navigation",
      "router.push from useRouter in next/router",
      "redirect from next/link",
      "window.location.assign"
    ],
    "correctIndex": 0,
    "explanation": "useRouter from next/navigation returns an App Router router with push. That method starts client-side navigation to a new path.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Which function redirects from App Router server code such as a Server Component?",
    "options": [
      "permanentRedirect from next/config",
      "redirect from next/navigation",
      "NextResponse.rewrite from next/navigation",
      "useRouter from next/navigation"
    ],
    "correctIndex": 1,
    "explanation": "redirect from next/navigation can be called in Server Components, Server Actions, and Route Handlers. In a Server Component it sends a redirect response instead of rendering the page.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "navigating"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "What is the key difference between a rewrite and a redirect in Next.js?",
    "options": [
      "A rewrite changes the browser URL, a redirect does not",
      "A rewrite only works in Client Components",
      "A rewrite serves another route while the URL stays the same, a redirect changes the URL",
      "A redirect only works at build time"
    ],
    "correctIndex": 2,
    "explanation": "A rewrite maps an incoming path to another destination while keeping the address bar unchanged. A redirect sends the browser to a different URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Which HTTP status does permanentRedirect send in Next.js server code?",
    "options": [
      "200 OK",
      "302 Found",
      "307 Temporary Redirect",
      "308 Permanent Redirect"
    ],
    "correctIndex": 3,
    "explanation": "permanentRedirect sends an HTTP 308 response. The redirect function sends 307 in Server Components and Route Handlers.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Where do Server Components execute in the App Router?",
    "options": [
      "Only on the server",
      "Equally on server and browser",
      "Inside a service worker",
      "Only in the browser"
    ],
    "correctIndex": 0,
    "explanation": "Server Components render on the server and their server-only code is not included in the browser bundle. Their rendered output is sent to the client.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "app-router"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Which data-fetching pattern is natively supported by Server Components?",
    "options": [
      "Fetching only through a separate API route",
      "Awaiting data sources directly during server render",
      "Reading data from localStorage during render",
      "Calling browser globals before hydration"
    ],
    "correctIndex": 1,
    "explanation": "Server Components can await data sources directly on the server. This removes the need for a separate API layer for many reads.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "server-components"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Which API is unavailable inside a Server Component?",
    "options": [
      "fetch with await",
      "The params prop",
      "Server-side environment variables",
      "The browser window object"
    ],
    "correctIndex": 2,
    "explanation": "The window object is browser-only and is not available while rendering on the server. Server Components can use server-side APIs and awaited data.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Which directive creates a Client Component boundary in the App Router?",
    "options": [
      "use server",
      "use memo",
      "use browser",
      "use client"
    ],
    "correctIndex": 3,
    "explanation": "The use client directive marks a module as a Client Component boundary. Files imported from that module are part of the client boundary as well.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Where must the use client directive appear in a Next.js module?",
    "options": [
      "At the top, before imports",
      "After all imports",
      "Inside the exported component",
      "In next.config.js"
    ],
    "correctIndex": 0,
    "explanation": "The directive must be at the top of the file before imports. That placement lets Next.js identify the module as a client boundary.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "What constraint applies when a Server Component passes props to a Client Component?",
    "options": [
      "Props must be React elements only",
      "Props must be serializable across the server-client boundary",
      "Props must be read from cookies()",
      "Props must be exported from route.ts"
    ],
    "correctIndex": 1,
    "explanation": "Props passed from Server Components to Client Components must be serializable. Functions and many class instances cannot cross that boundary.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "How does Next.js initially handle a Client Component during a page request?",
    "options": [
      "It never renders it on the server",
      "It converts it into a Route Handler",
      "It can prerender it into HTML, then hydrate it in the browser",
      "It skips it until a link is clicked"
    ],
    "correctIndex": 2,
    "explanation": "Client Components can be prerendered on the server to produce initial HTML. The browser then hydrates them so client interactivity works.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Which fetch option opts a request out of the Next.js Data Cache?",
    "options": [
      "cache: \"force-cache\"",
      "next: { revalidate: 60 }",
      "next: { tags: [\"posts\"] }",
      "cache: \"no-store\""
    ],
    "correctIndex": 3,
    "explanation": "cache set to no-store skips the Data Cache and fetches at request time. force-cache opts into caching.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Which fetch option explicitly stores a response in the Next.js Data Cache?",
    "options": [
      "cache: \"force-cache\"",
      "cache: \"no-store\"",
      "dynamic: \"force-dynamic\"",
      "runtime: \"edge\""
    ],
    "correctIndex": 0,
    "explanation": "force-cache tells Next.js to cache the fetch response. It is the explicit opt-in to cached fetch data.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "What does next: { revalidate: 60 } do on a fetch in the App Router?",
    "options": [
      "Disables all rendering on the server",
      "Caches the response and allows refresh after a 60 second interval",
      "Creates a redirect after 60 seconds",
      "Forces the Edge Runtime"
    ],
    "correctIndex": 1,
    "explanation": "The revalidate fetch option enables time-based caching. The cached response can be refreshed after the specified interval.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "revalidation"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Which function invalidates cached data for a specific path on demand?",
    "options": [
      "cacheLife",
      "usePathname",
      "revalidatePath",
      "redirect"
    ],
    "correctIndex": 2,
    "explanation": "revalidatePath invalidates cached data associated with a path. The next request can then render fresh content for that path.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Which function invalidates cached data that was tagged with a cache tag?",
    "options": [
      "cacheTag",
      "revalidateTag",
      "generateStaticParams",
      "permanentRedirect"
    ],
    "correctIndex": 1,
    "explanation": "revalidateTag marks tagged cache entries as stale. It is the on-demand counterpart to cacheTag.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "What does exporting revalidate from a page or layout do?",
    "options": [
      "Sets a time-based regeneration interval for the route",
      "Sets the request timeout",
      "Forces a client-side redirect",
      "Disables all caching globally"
    ],
    "correctIndex": 0,
    "explanation": "The route segment revalidate export configures Incremental Static Regeneration. The static route can be regenerated after the interval elapses.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "What is static generation in Next.js?",
    "options": [
      "Rendering every request on the Edge Runtime",
      "Pre-rendering routes to HTML ahead of requests",
      "Storing all data in browser localStorage",
      "Turning Route Handlers into Client Components"
    ],
    "correctIndex": 1,
    "explanation": "Static generation pre-renders route output before requests arrive. The generated HTML can be served quickly from a cache or static host.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "What does output: \"export\" in next.config.js produce?",
    "options": [
      "A Node.js server bundle only",
      "A single JavaScript bundle with no HTML",
      "A static site in the out directory",
      "A Docker image automatically"
    ],
    "correctIndex": 2,
    "explanation": "Static export writes HTML and assets to the out directory. The result can be hosted without a Node.js server.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Which Next.js API read makes a route opt into dynamic rendering?",
    "options": [
      "generateStaticParams alone",
      "Link prefetching",
      "A plain CSS import",
      "Reading cookies() or headers() during render"
    ],
    "correctIndex": 3,
    "explanation": "Reading request-specific APIs such as cookies() or headers() requires rendering at request time. That opts the route out of a fully static result.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "server-components"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "What does dynamic = \"force-dynamic\" do in a route segment?",
    "options": [
      "Forces the route to render on each request",
      "Caches the route forever",
      "Creates a permanent redirect",
      "Disables all Route Handlers"
    ],
    "correctIndex": 0,
    "explanation": "force-dynamic opts the route out of static rendering. Next.js renders it on demand for each request.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "app-router"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "How does Suspense support streaming in the App Router?",
    "options": [
      "It disables JavaScript for slow components",
      "It lets a fallback UI appear while slower content streams in",
      "It converts pages into API routes",
      "It builds every route at runtime"
    ],
    "correctIndex": 1,
    "explanation": "Suspense boundaries let the page shell arrive first. Slower content is replaced in the stream when it is ready.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "What does a loading.tsx file create for its route segment?",
    "options": [
      "A custom 404 handler",
      "A Route Handler for GET",
      "A Suspense boundary with loading UI",
      "A static export config file"
    ],
    "correctIndex": 2,
    "explanation": "loading.tsx wraps the segment with a Suspense boundary. Its UI is shown while the segment content is being prepared.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "How does a Route Handler opt into the Edge Runtime?",
    "options": [
      "By adding use client to route.ts",
      "By exporting runtime = \"edge\"",
      "By placing the file under public",
      "By setting basePath in next.config.js"
    ],
    "correctIndex": 3,
    "explanation": "The route segment config export runtime set to edge runs the Route Handler on the Edge Runtime. The default is the Node.js runtime.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Which limitation applies to code running in the Next.js Edge Runtime?",
    "options": [
      "Node.js-only APIs such as fs are unavailable",
      "It cannot return JSON responses",
      "It cannot read request URLs",
      "It only runs during next build"
    ],
    "correctIndex": 0,
    "explanation": "The Edge Runtime does not expose full Node.js APIs. Node-only modules such as fs cannot be used there.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Which export handles GET requests in an App Router route.ts file?",
    "options": [
      "export async function handleGet",
      "export async function GET",
      "export default function GET",
      "export const get = true"
    ],
    "correctIndex": 1,
    "explanation": "Route Handlers export functions named after uppercase HTTP methods. GET handles GET requests for that route segment.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Which response form is commonly returned from a Next.js Route Handler?",
    "options": [
      "A plain object without Response",
      "A JSX element",
      "Response.json(data)",
      "A redirect imported from next/link"
    ],
    "correctIndex": 2,
    "explanation": "Route Handlers return Web Response objects. Response.json is a concise way to create a JSON response.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Which file convention defines a Route Handler in the App Router?",
    "options": [
      "page.tsx with an exported handler",
      "layout.tsx with a GET export",
      "api.js inside app",
      "route.ts or route.js"
    ],
    "correctIndex": 3,
    "explanation": "A route.ts or route.js file defines a Route Handler for its segment. It replaces page UI for that URL rather than rendering a page.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "What happens if page.tsx and route.ts exist in the same App Router segment?",
    "options": [
      "Next.js reports a conflict because both define the same route",
      "The page always wins silently",
      "The Route Handler always wins silently",
      "Next.js creates two versions of the URL"
    ],
    "correctIndex": 0,
    "explanation": "A segment can contain either a page file or a Route Handler for the same URL. Having both creates a route conflict.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Where are API route files placed in the Pages Router?",
    "options": [
      "app/api",
      "pages/api",
      "public/api",
      "src/routes/api"
    ],
    "correctIndex": 1,
    "explanation": "Files under pages/api become API endpoints in the Pages Router. They are served under the /api URL prefix.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Which signature does a Pages Router API route handler use?",
    "options": [
      "(request) => Response.json(data)",
      "(params) => JSX",
      "(req, res) => void",
      "({ children }) => JSX"
    ],
    "correctIndex": 2,
    "explanation": "Pages Router API routes default-export a function receiving req and res. The handler writes the response through res.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Which URL prefix is used by files in pages/api?",
    "options": [
      "/public",
      "/app",
      "/server",
      "/api"
    ],
    "correctIndex": 3,
    "explanation": "A file at pages/api/hello.ts is served at /api/hello. The pages/api directory contributes the /api prefix.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Which directive marks a module as containing Server Actions?",
    "options": [
      "use server",
      "use client",
      "use cache",
      "use route"
    ],
    "correctIndex": 0,
    "explanation": "The use server directive marks server-side functions that can be invoked from the client. Exported Server Actions must be async functions.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "How can an App Router Client Component invoke a Server Action?",
    "options": [
      "By importing fetch from next/server",
      "By importing the server action and calling it from an event handler or form",
      "By writing a pages/api handler",
      "By adding runtime = \"edge\" to the component"
    ],
    "correctIndex": 1,
    "explanation": "A Server Action exported from a use server module can be imported into a Client Component. Calling it runs the function on the server.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "How is a Server Action attached to a form in the App Router?",
    "options": [
      "Through an onClick handler on the form element",
      "Through next.config.js redirects",
      "Through the form action prop",
      "Through a Route Handler named action.ts"
    ],
    "correctIndex": 2,
    "explanation": "Passing a Server Action to the form action prop submits the form to that server function. This avoids a custom API endpoint for many mutations.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Which HTTP method is used when a form invokes a Server Action?",
    "options": [
      "GET",
      "HEAD",
      "PUT",
      "POST"
    ],
    "correctIndex": 3,
    "explanation": "Server Action submissions are made with POST requests. The action itself still runs on the server.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Which revalidation call is commonly used after a Server Action mutation?",
    "options": [
      "revalidatePath for the affected path",
      "usePathname in the client",
      "generateStaticParams in the action",
      "next/link with replace"
    ],
    "correctIndex": 0,
    "explanation": "After mutating data, a Server Action can call revalidatePath for the affected route. This makes the next request use fresh cached data.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "revalidation"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "What does progressive enhancement mean for forms using Server Actions?",
    "options": [
      "The form can still submit to the Server Action before client JavaScript loads",
      "The action is converted into a GET request",
      "The form can only work with JavaScript enabled",
      "The action runs during next build only"
    ],
    "correctIndex": 1,
    "explanation": "Server Actions used with form action support progressive enhancement. A form can submit even before client hydration is complete.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "What error occurs if a use server module exports a non-async function?",
    "options": [
      "Next.js silently turns it into a Client Component",
      "It becomes a Route Handler automatically",
      "Next.js rejects it because Server Action exports must be async",
      "It is cached with the default cacheLife profile"
    ],
    "correctIndex": 2,
    "explanation": "Server Action exports must be async functions. A non-async export from a use server module is invalid.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "What does the use cache directive do in a Next.js async function?",
    "options": [
      "It disables all server rendering",
      "It converts the function into a Route Handler",
      "It forces a client-side redirect",
      "It caches the function result for reuse"
    ],
    "correctIndex": 3,
    "explanation": "With Cache Components enabled, use cache stores the result of an async function or component. Later requests can reuse that cached result.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "What does cacheLife provide in cached Next.js functions?",
    "options": [
      "A named cache lifetime profile such as hours or days",
      "A browser history replacement flag",
      "A Route Handler method export",
      "A static export output directory"
    ],
    "correctIndex": 0,
    "explanation": "cacheLife assigns a lifetime profile to cached work. Profiles such as hours and days describe how long cached data may be reused.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "What is the purpose of cacheTag in cached Next.js data?",
    "options": [
      "It changes the runtime to edge",
      "It labels cached data so revalidateTag can invalidate it",
      "It creates a dynamic route segment",
      "It prefetches a Link target"
    ],
    "correctIndex": 1,
    "explanation": "cacheTag adds one or more tags to cached data. Calling revalidateTag with a matching tag invalidates that data on demand.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "What does Incremental Static Regeneration allow a Next.js app to do?",
    "options": [
      "Disable all caching",
      "Compile TypeScript faster",
      "Update statically generated pages after the build at a chosen interval",
      "Serve pages only from browser cache"
    ],
    "correctIndex": 2,
    "explanation": "ISR regenerates individual static pages in the background after a configured interval. It combines static delivery with periodically fresh data.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "What does generateStaticParams provide for a dynamic segment?",
    "options": [
      "A list of parameter values to pre-render at build time",
      "A redirect for every unknown route",
      "A client-side router instance",
      "A cache tag for fetch responses"
    ],
    "correctIndex": 3,
    "explanation": "generateStaticParams returns parameter combinations that Next.js prerenders for a dynamic route. It is commonly used with static generation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "What does dynamicParams = false mean for a statically generated dynamic route?",
    "options": [
      "Unknown parameter values return 404",
      "All possible parameter values are rendered at build time",
      "The route switches to the Edge Runtime",
      "The route becomes a Server Action"
    ],
    "correctIndex": 0,
    "explanation": "With dynamicParams set to false, only the paths returned by generateStaticParams are allowed. Other parameter values render the not-found UI.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "What is the difference between static and dynamic rendering in Next.js?",
    "options": [
      "Static rendering runs only in Client Components, dynamic rendering only in Server Components",
      "Static rendering produces output ahead of requests, dynamic rendering runs at request time",
      "Static rendering requires Route Handlers, dynamic rendering requires API routes",
      "Static rendering disables caching, dynamic rendering enables caching"
    ],
    "correctIndex": 1,
    "explanation": "Static rendering generates route output before requests, often at build time or during revalidation. Dynamic rendering computes output for each request.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "What does prefetch={false} change here?\\nimport Link from \"next/link\";\\nexport default function Nav() {\\n  return <Link href=\"/reports\" prefetch={false}>Reports</Link>;\\n}",
    "options": [
      "The link no longer navigates",
      "The route is not prefetched, but clicking still navigates",
      "The browser performs a full reload on click",
      "The route returns a 404"
    ],
    "correctIndex": 1,
    "explanation": "prefetch set to false disables prefetching for that Link. Client-side navigation still happens when the link is clicked.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "What happens when the button is clicked?\\n\"use client\"\\nimport { useRouter } from \"next/navigation\";\\nexport default function Go() {\\n  const router = useRouter();\\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\\n}",
    "options": [
      "Client-side navigation to /dashboard starts",
      "A POST request is sent to /dashboard",
      "The page reloads from the server",
      "Nothing happens outside a form"
    ],
    "correctIndex": 0,
    "explanation": "useRouter from next/navigation provides push for App Router client navigation. The click navigates to /dashboard without a full document reload.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "What is the history effect of this click handler?\\n\"use client\"\\nimport { useRouter } from \"next/navigation\";\\nexport default function LoginButton() {\\n  const router = useRouter();\\n  return <button onClick={() => router.replace(\"/login\")}>Login</button>;\\n}",
    "options": [
      "It opens /login in a new tab",
      "It prefetches /login but does not navigate",
      "It replaces the current history entry with /login",
      "It clears browser history entirely"
    ],
    "correctIndex": 2,
    "explanation": "router.replace navigates while replacing the current history entry. The previous page is not added as a separate Back entry.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "What does pathname contain for a visit to /team/alpha?\\n\"use client\"\\nimport { usePathname } from \"next/navigation\";\\nexport default function Crumb() {\\n  return <p>{usePathname()}</p>;\\n}",
    "options": [
      "/team",
      "alpha",
      "A relative path from the layout",
      "/team/alpha"
    ],
    "correctIndex": 3,
    "explanation": "usePathname returns the current URL pathname. For /team/alpha it returns the full path /team/alpha.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "What response does this Server Component produce for an unauthenticated user?\\napp/dashboard/page.tsx\\nimport { redirect } from \"next/navigation\";\\nexport default function Page() {\\n  if (!isLoggedIn()) redirect(\"/login\");\\n  return <h1>Dashboard</h1>;\\n}",
    "options": [
      "A 307 redirect response to /login",
      "An HTML page with Dashboard",
      "A 200 response with an empty body",
      "A rewrite that keeps /dashboard in the URL"
    ],
    "correctIndex": 0,
    "explanation": "redirect from next/navigation stops rendering and sends a temporary redirect response. In a Server Component the status is 307.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-components"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Which status is produced by this server-side call?\\nimport { permanentRedirect } from \"next/navigation\";\\nexport default function Page() {\\n  permanentRedirect(\"/new-home\");\\n}",
    "options": [
      "200 OK",
      "308 Permanent Redirect",
      "404 Not Found",
      "500 Internal Server Error"
    ],
    "correctIndex": 1,
    "explanation": "permanentRedirect sends an HTTP 308 response. It tells clients that the destination should be used permanently.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "What does a request to /old receive with this config?\\nnext.config.js\\nmodule.exports = {\\n  async rewrites() {\\n    return [{ source: \"/old\", destination: \"/new\" }];\\n  }\\n};",
    "options": [
      "A 308 redirect to /new",
      "A 404 response",
      "A client-side navigation to /new",
      "The content of /new while the URL stays /old"
    ],
    "correctIndex": 3,
    "explanation": "This rewrite maps /old to /new internally. The browser address bar remains /old while the destination content is served.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Where does this data fetch execute?\\napp/posts/page.tsx\\nexport default async function Page() {\\n  const res = await fetch(\"https://api.example.com/posts\");\\n  const posts = await res.json();\\n  return <p>{posts.length}</p>;\\n}",
    "options": [
      "In the browser after hydration",
      "In a Pages Router API route",
      "In a service worker",
      "On the server because this is a Server Component"
    ],
    "correctIndex": 3,
    "explanation": "Without use client, an App Router page is a Server Component. Its fetch runs on the server during rendering.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "What does this directive establish?\\napp/counter.tsx\\n\"use client\"\\nimport { useState } from \"react\";\\nexport default function Counter() {\\n  const [count, setCount] = useState(0);\\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\\n}",
    "options": [
      "A Client Component boundary",
      "A Route Handler for POST",
      "A static export marker",
      "A permanent redirect"
    ],
    "correctIndex": 0,
    "explanation": "The use client directive at the top of the module creates a Client Component boundary. Client-only code in this module is allowed there.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "What happens when this Server Component renders?\\napp/page.tsx\\nexport default function Page() {\\n  return <Counter value={new Date()} />;\\n}\\napp/counter.tsx\\n\"use client\"\\nexport default function Counter({ value }) { return <p>{String(value)}</p>; }",
    "options": [
      "The date is streamed as a server-only value",
      "Next.js rejects the Date prop because server-to-client props must be serializable",
      "The component becomes a Route Handler",
      "The client automatically reconstructs the Date object"
    ],
    "correctIndex": 1,
    "explanation": "Props passed from a Server Component to a Client Component must be serializable. A Date instance is not a valid serializable prop in this boundary.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "What does cache: \"no-store\" do in this fetch?\\nasync function getData() {\\n  const res = await fetch(\"https://api.example.com/stats\", { cache: \"no-store\" });\\n  return res.json();\\n}",
    "options": [
      "Caches the response forever",
      "Stores the response in localStorage",
      "Fetches fresh data at request time without the Data Cache",
      "Runs only during next build"
    ],
    "correctIndex": 2,
    "explanation": "no-store opts the request out of the Data Cache. Next.js fetches the data at request time instead of reusing a cached response.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "How is this cached fetch refreshed?\\nasync function getPosts() {\\n  const res = await fetch(\"https://api.example.com/posts\", {\\n    next: { revalidate: 60 }\\n  });\\n  return res.json();\\n}",
    "options": [
      "It is never refreshed",
      "It refreshes on every client click",
      "It redirects after 60 seconds",
      "The cached response can be regenerated after a 60 second interval"
    ],
    "correctIndex": 3,
    "explanation": "The next.revalidate option enables time-based caching. The cached response becomes stale after 60 seconds and can be refreshed.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "revalidation"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "What does revalidateTag do here?\\nasync function getPosts() {\\n  return fetch(\"https://api.example.com/posts\", {\\n    next: { tags: [\"posts\"] }\\n  });\\n}\\nexport async function refresh() { revalidateTag(\"posts\"); }",
    "options": [
      "Invalidates cached fetch data tagged posts",
      "Deletes the posts route",
      "Creates a Server Action",
      "Forces the page to use the Edge Runtime"
    ],
    "correctIndex": 0,
    "explanation": "The fetch response is tagged with posts. revalidateTag marks matching cached data as stale so it can be refreshed.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "data-fetching"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "What happens after this Server Action runs?\\napp/actions.ts\\n\"use server\"\\nimport { revalidatePath } from \"next/cache\";\\nexport async function updatePost() {\\n  await savePost();\\n  revalidatePath(\"/blog\");\\n}",
    "options": [
      "The /blog route is deleted",
      "Cached data for /blog is invalidated for the next request",
      "The browser navigates to /blog automatically",
      "The action is converted into a GET handler"
    ],
    "correctIndex": 1,
    "explanation": "revalidatePath invalidates cached data for the given path. The next request to /blog can then render with updated data.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "server-actions"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "How is this route refreshed after deployment?\\napp/products/page.tsx\\nexport const revalidate = 600;\\nexport default async function Page() {\\n  return <h1>Products</h1>;\\n}",
    "options": [
      "Every client click triggers a rebuild",
      "The route is never cached",
      "The page is static until the 600 second interval allows regeneration",
      "The route runs on the Edge Runtime"
    ],
    "correctIndex": 2,
    "explanation": "The revalidate segment config enables time-based static regeneration. The page output can be regenerated after the configured interval.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "What happens for /blog/unknown with this configuration?\\napp/blog/[slug]/page.tsx\\nexport const dynamicParams = false;\\nexport async function generateStaticParams() {\\n  return [{ slug: \"known\" }];\\n}",
    "options": [
      "It renders with slug set to unknown at request time",
      "It redirects to /blog",
      "It uses the Edge Runtime",
      "It returns the not-found UI because the param was not pre-rendered"
    ],
    "correctIndex": 3,
    "explanation": "dynamicParams set to false disables rendering for params outside generateStaticParams. An unknown slug renders the not-found UI.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Which paths are pre-rendered at build time?\\napp/blog/[slug]/page.tsx\\nexport async function generateStaticParams() {\\n  return [{ slug: \"alpha\" }, { slug: \"beta\" }];\\n}",
    "options": [
      "/blog/alpha and /blog/beta",
      "Only /blog/index",
      "Every possible slug",
      "No paths until runtime"
    ],
    "correctIndex": 0,
    "explanation": "generateStaticParams returns the parameter values to pre-render. These entries produce /blog/alpha and /blog/beta at build time.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "What does next build write with this config?\\nnext.config.js\\nmodule.exports = {\\n  output: \"export\"\\n};",
    "options": [
      "A Node.js server in .next/standalone",
      "A static site in the out directory",
      "A Docker image",
      "Only source maps"
    ],
    "correctIndex": 1,
    "explanation": "output set to export produces static HTML and assets in the out directory. Those files can be served by a static host.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "What does a visitor see first with this page?\\napp/page.tsx\\nimport { Suspense } from \"react\";\\nexport default function Page() {\\n  return <Suspense fallback={<p>Loading feed</p>}><Feed /></Suspense>;\\n}",
    "options": [
      "Nothing until Feed finishes",
      "An error because Suspense is server-only",
      "The fallback text, then Feed when it is ready",
      "The Feed rendered twice"
    ],
    "correctIndex": 2,
    "explanation": "The Suspense fallback is sent in the initial shell. Slow content is streamed into the boundary when it finishes.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "When is this UI displayed?\\napp/orders/loading.tsx\\nexport default function Loading() {\\n  return <p>Loading orders</p>;\\n}",
    "options": [
      "Only after a request fails",
      "Only during a static export",
      "On every client click anywhere in the app",
      "While the orders segment is loading, as a Suspense fallback"
    ],
    "correctIndex": 3,
    "explanation": "loading.tsx creates a Suspense boundary for the orders segment. Its UI is shown while that segment content is being prepared.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Where does this handler execute?\\napp/api/edge/route.ts\\nexport const runtime = \"edge\";\\nexport async function GET() {\\n  return Response.json({ edge: true });\\n}",
    "options": [
      "On the Edge Runtime",
      "On the Node.js runtime by default",
      "Only at build time",
      "In the browser"
    ],
    "correctIndex": 0,
    "explanation": "The runtime segment config is set to edge. That makes the Route Handler run in the Edge Runtime.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Why does this Edge Route Handler fail?\\napp/api/edge/route.ts\\nexport const runtime = \"edge\";\\nimport fs from \"node:fs\";\\nexport async function GET() {\\n  return Response.json(fs.readdirSync(\".\"));\\n}",
    "options": [
      "GET is not allowed on the Edge Runtime",
      "Node.js-only modules such as node:fs are unavailable in the Edge Runtime",
      "Response.json cannot be used with edge",
      "Route Handlers cannot export runtime"
    ],
    "correctIndex": 1,
    "explanation": "The Edge Runtime does not provide Node.js APIs such as node:fs. An Edge Route Handler must use compatible APIs.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "What is the JSON response for GET /api/search?q=next?\\napp/api/search/route.ts\\nexport async function GET(request) {\\n  const q = request.nextUrl.searchParams.get(\"q\");\\n  return Response.json({ q });\\n}",
    "options": [
      "{ q: null }",
      "A 404 response",
      "{ q: \"next\" }",
      "An HTML page containing next"
    ],
    "correctIndex": 2,
    "explanation": "request.nextUrl.searchParams reads the query string. For q=next the value is next, so the JSON body contains q set to next.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "What does POST /api/echo with JSON body {\"ok\":true} return?\\napp/api/echo/route.ts\\nexport async function POST(request) {\\n  const body = await request.json();\\n  return Response.json(body);\\n}",
    "options": [
      "A plain text string",
      "A 405 Method Not Allowed response",
      "An empty 204 response",
      "The same JSON body"
    ],
    "correctIndex": 3,
    "explanation": "The POST export handles the request and request.json parses the JSON body. Response.json sends the parsed object back as a JSON response.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Which request is handled by this Route Handler?\\napp/api/item/route.ts\\nexport async function DELETE() {\\n  return Response.json({ deleted: true });\\n}",
    "options": [
      "DELETE /api/item",
      "GET /api/item",
      "POST /api/item",
      "PATCH /api/item"
    ],
    "correctIndex": 0,
    "explanation": "Route Handler method names map to uppercase HTTP methods. This DELETE export handles DELETE requests for /api/item.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Which URL serves this Pages Router API handler?\\npages/api/health.ts\\nexport default function handler(req, res) {\\n  res.status(200).json({ status: \"ok\" });\\n}",
    "options": [
      "/health",
      "/api/health",
      "/api/health.ts",
      "/pages/api/health"
    ],
    "correctIndex": 1,
    "explanation": "Files under pages/api are exposed under /api without the file extension. This handler serves /api/health and returns JSON.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "What happens for a GET request to this API route?\\npages/api/only-post.ts\\nexport default function handler(req, res) {\\n  if (req.method !== \"POST\") {\\n    res.status(405).json({ error: \"Method not allowed\" });\\n    return;\\n  }\\n  res.status(200).json({ ok: true });\\n}",
    "options": [
      "A 200 response with ok true",
      "A 404 response",
      "A 405 response with an error",
      "A redirect to /api/only-post"
    ],
    "correctIndex": 2,
    "explanation": "The handler checks req.method and responds with 405 for methods other than POST. A GET request therefore returns the error JSON.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "What happens when this form is submitted?\\napp/page.tsx\\nasync function create(formData) {\\n  \"use server\";\\n  await save(formData);\\n}\\nexport default function Page() {\\n  return <form action={create}><input name=\"title\" /></form>;\\n}",
    "options": [
      "The browser submits to a Route Handler at /api/create",
      "Nothing happens because action requires a URL string",
      "A full page reload to / occurs",
      "The form data is handled by a Server Action on the server"
    ],
    "correctIndex": 3,
    "explanation": "A Server Action passed to form action receives the FormData on the server. No custom API route is needed for this mutation.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "What does this Server Action do after saving?\\napp/actions.ts\\n\"use server\"\\nimport { redirect } from \"next/navigation\";\\nimport { revalidatePath } from \"next/cache\";\\nexport async function addTodo(formData) {\\n  await saveTodo(formData);\\n  revalidatePath(\"/todos\");\\n  redirect(\"/todos\");\\n}",
    "options": [
      "Invalidates /todos cached data and redirects to /todos",
      "Creates a static export",
      "Only redirects without touching cached data",
      "Runs the redirect in the browser before saving"
    ],
    "correctIndex": 0,
    "explanation": "revalidatePath invalidates cached data for /todos after the mutation. redirect then sends the user back to the todos page.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "revalidation"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Where does the submit function run when called from client code?\\napp/actions.ts\\n\"use server\"\\nexport async function submit(value) {\\n  return await save(value);\\n}\\napp/button.tsx\\n\"use client\"\\nimport { submit } from \"../actions\";",
    "options": [
      "At build time only",
      "On the server",
      "In a service worker",
      "Inside the browser bundle"
    ],
    "correctIndex": 1,
    "explanation": "The use server directive makes submit a Server Action. Importing it into client code creates a call to server-side execution.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "What does this Server Action read from the submitted form?\\napp/actions.ts\\n\"use server\"\\nexport async function create(formData) {\\n  const title = formData.get(\"title\");\\n  await save(title);\\n}",
    "options": [
      "The request headers only",
      "The current pathname",
      "The value of the field named title",
      "The entire URL query string"
    ],
    "correctIndex": 2,
    "explanation": "The form action receives FormData. formData.get(\"title\") reads the submitted value for the input named title.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Why is this module invalid?\\napp/actions.ts\\n\"use server\"\\nexport const version = 1;\\nexport async function save() {\\n  return true;\\n}",
    "options": [
      "Server Actions must live in route.ts",
      "use server cannot be used with imports",
      "Async exports are not allowed in a use server module",
      "A use server module cannot export a non-async const"
    ],
    "correctIndex": 3,
    "explanation": "Exports from a use server module must be async functions. The non-async version export violates that rule.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "What happens with Cache Components enabled?\\napp/lib/stats.ts\\nimport { cacheLife } from \"next/cache\";\\nexport async function getStats() {\\n  \"use cache\"\\n  cacheLife(\"days\");\\n  return db.query(\"SELECT * FROM stats\");\\n}",
    "options": [
      "The query result is cached with the days profile",
      "The function becomes a Server Action",
      "All caching is disabled",
      "The function runs only in the browser"
    ],
    "correctIndex": 0,
    "explanation": "use cache caches the async result, and cacheLife assigns the days lifetime profile. Later callers can reuse the cached value.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "What does revalidateTag(\"products\") invalidate?\\napp/lib/products.ts\\nimport { cacheTag } from \"next/cache\";\\nexport async function getProducts() {\\n  \"use cache\"\\n  cacheTag(\"products\");\\n  return db.query(\"SELECT * FROM products\"); }\\napp/actions.ts\\n\"use server\"\\nimport { revalidateTag } from \"next/cache\"; export async function refresh() { revalidateTag(\"products\"); }",
    "options": [
      "All Route Handlers in the app",
      "Cached data tagged products",
      "Only client-side navigation state",
      "The /products layout file"
    ],
    "correctIndex": 1,
    "explanation": "cacheTag labels the cached result with products. revalidateTag invalidates cache entries carrying that tag.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "How does Next.js treat this fetch response?\\nasync function getUser() {\\n  const res = await fetch(\"https://api.example.com/user\", {\\n    cache: \"force-cache\"\\n  });\\n  return res.json();\\n}",
    "options": [
      "It always fetches on every request",
      "It stores the result in localStorage",
      "It reuses the cached fetch response",
      "It converts the request into a redirect"
    ],
    "correctIndex": 2,
    "explanation": "force-cache explicitly opts the fetch into the Data Cache. Subsequent matching requests can reuse the stored response.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "With default fetch behavior and no options, what happens in this Server Component?\\nasync function getData() {\\n  const res = await fetch(\"https://api.example.com/latest\");\\n  return res.json();\\n}",
    "options": [
      "The response is cached forever",
      "The request runs only in the browser",
      "Next.js creates a static route automatically",
      "The response is fetched at request time rather than stored in the Data Cache"
    ],
    "correctIndex": 3,
    "explanation": "In the standard Next.js fetch model, a fetch without caching options is not stored in the Data Cache. Explicit options such as force-cache or next.revalidate opt into caching.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "How is /catalog served after the first generation?\\napp/catalog/page.tsx\\nexport const revalidate = 300;\\nexport default function Page() {\\n  return <h1>Catalog</h1>;\\n}",
    "options": [
      "It is served from static output until the 300 second interval allows regeneration",
      "It is rendered on every click only",
      "It is always served from the Edge Runtime",
      "It is converted into an API route"
    ],
    "correctIndex": 0,
    "explanation": "The revalidate export configures time-based regeneration. The page can be served statically and refreshed after the interval.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "What does this Route Handler return for /old?\\napp/old/route.ts\\nimport { NextResponse } from \"next/server\";\\nexport function GET(request) {\\n  return NextResponse.redirect(new URL(\"/home\", request.url));\\n}",
    "options": [
      "Renders /home while keeping /old in the URL",
      "A redirect response to /home",
      "A 404 response",
      "A JSON body with the URL"
    ],
    "correctIndex": 1,
    "explanation": "NextResponse.redirect creates a redirect response using the absolute URL. The browser is sent to /home.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "What does a request to /source receive from this handler?\\napp/source/route.ts\\nimport { NextResponse } from \"next/server\";\\nexport function GET() {\\n  return NextResponse.rewrite(new URL(\"/destination\", \"https://example.com\"));\\n}",
    "options": [
      "A permanent redirect to /destination",
      "A 404 response",
      "The /destination content while the URL stays /source",
      "A plain text response"
    ],
    "correctIndex": 2,
    "explanation": "NextResponse.rewrite serves another route internally. The address bar remains at the original URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Which URL does this Link navigate to?\\nimport Link from \"next/link\";\\nexport default function SearchLink() {\\n  return <Link href={{ pathname: \"/search\", query: { q: \"next\" } }}>Search</Link>;\\n}",
    "options": [
      "/search",
      "/search/pathname/query",
      "/search/next",
      "/search?q=next"
    ],
    "correctIndex": 3,
    "explanation": "A Link href object supports pathname and query fields. Next.js builds the URL /search?q=next for this navigation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "What does scroll={false} change in this Link?\\nimport Link from \"next/link\";\\nexport default function Nav() {\\n  return <Link href=\"/reports\" scroll={false}>Reports</Link>;\\n}",
    "options": [
      "Navigation does not automatically scroll to the top",
      "The link cannot be prefetched",
      "The link opens in a new tab",
      "The browser performs a full reload"
    ],
    "correctIndex": 0,
    "explanation": "By default Link scrolls to the top after navigation. scroll set to false preserves the current scroll position.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "What does this Client Component read for /search?q=next?\\n\"use client\"\\nimport { useSearchParams } from \"next/navigation\";\\nexport default function Query() {\\n  return <p>{useSearchParams().get(\"q\")}</p>;\\n}",
    "options": [
      "The current pathname",
      "The query value next",
      "The request headers",
      "The route params object"
    ],
    "correctIndex": 1,
    "explanation": "useSearchParams reads the URL query string in App Router Client Components. For q=next it returns next.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Why is default.tsx useful here?\\napp/@modal/default.tsx\\nexport default function Default() {\\n  return null;\\n}\\napp/@modal/(.)photo/[id]/page.tsx\\nexport default function Photo() { return <dialog open>Photo</dialog>; }",
    "options": [
      "It defines the root layout",
      "It creates a catch-all API route",
      "It supplies a fallback for the parallel slot on a hard navigation",
      "It forces a redirect for every photo"
    ],
    "correctIndex": 2,
    "explanation": "Parallel route slots need default.tsx because Next.js cannot recover the active slot state on a full page load. Returning null hides the slot.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "What user experience does this intercepting route enable?\\napp/feed/(.)photo/[id]/page.tsx\\nexport default function PhotoModal() {\\n  return <dialog open>Photo</dialog>;\\n}",
    "options": [
      "A full page reload for every photo click",
      "A Route Handler that returns JSON",
      "A static export with no client routes",
      "A modal over the feed on client navigation, while a direct visit renders the full page"
    ],
    "correctIndex": 3,
    "explanation": "The (.) convention intercepts a same-level route during client navigation. A direct visit to the URL renders the normal full-page route.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "linking"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "What does /blog/hello render?\\napp/blog/[slug]/page.tsx\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <h1>{slug}</h1>;\\n}",
    "options": [
      "<h1>hello</h1>",
      "<h1>[slug]</h1>",
      "<h1>undefined</h1>",
      "A 404 page"
    ],
    "correctIndex": 0,
    "explanation": "The [slug] segment captures hello from the URL. Awaiting params provides slug as hello, so the heading renders hello.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "server-components"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Which URLs match this route file?\\napp/shop/[[...slug]]/page.tsx\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <p>{slug ? slug.join(\"/\") : \"All\"}</p>;\\n}",
    "options": [
      "Only /shop/a/b",
      "Both /shop and /shop/a/b",
      "Only /shop",
      "No URLs because the folder name is invalid"
    ],
    "correctIndex": 1,
    "explanation": "An optional catch-all segment matches the base path and any number of following segments. Both /shop and /shop/a/b render.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Which URL serves this page?\\napp/(shop)/products/page.tsx\\nexport default function Products() {\\n  return <h1>Products</h1>;\\n}",
    "options": [
      "/(shop)/products",
      "/shop/products",
      "/products",
      "/products/shop"
    ],
    "correctIndex": 2,
    "explanation": "Route groups in parentheses are omitted from the URL path. The page is served at /products.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "What happens here when the product is missing?\\napp/products/[id]/page.tsx\\nimport { notFound } from \"next/navigation\";\\nexport default function Page() {\\n  notFound();\\n}",
    "options": [
      "A 500 error page",
      "An empty page with 200 status",
      "A redirect to /products",
      "The nearest not-found UI with a 404 status"
    ],
    "correctIndex": 3,
    "explanation": "notFound triggers the not-found UI for the segment. Direct requests receive a 404 response.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "What does POST /api/revalidate with {\"tag\":\"posts\"} do?\\napp/api/revalidate/route.ts\\nimport { revalidateTag } from \"next/cache\";\\nexport async function POST(request) {\\n  const tag = (await request.json()).tag;\\n  revalidateTag(tag);\\n  return Response.json({ ok: true });\\n}",
    "options": [
      "Invalidates cached data tagged posts and returns JSON",
      "Creates a new route at /posts",
      "Deletes the request body",
      "Redirects to /api/posts"
    ],
    "correctIndex": 0,
    "explanation": "The handler reads the tag from the JSON body and calls revalidateTag. Matching cached data is invalidated and the handler returns a JSON response.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "How are these two fetches treated?\\napp/page.tsx\\nexport default async function Page() {\\n  const cached = await fetch(\"https://api.example.com/a\", { cache: \"force-cache\" });\\n  const fresh = await fetch(\"https://api.example.com/b\", { cache: \"no-store\" });\\n  return <p>{cached.status} {fresh.status}</p>;\\n}",
    "options": [
      "Both are cached forever",
      "The first can reuse cached data, the second fetches fresh at request time",
      "Both are skipped during server rendering",
      "The first runs in the Edge Runtime and the second in Node.js"
    ],
    "correctIndex": 1,
    "explanation": "force-cache opts the first request into caching. no-store opts the second request out so it fetches fresh at request time.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What does Next.js Proxy (formerly middleware) run before?",
    "options": [
      "It runs only after React hydration in the browser",
      "It runs before a request is completed and before routes are rendered",
      "It runs only during next build and never per request",
      "It runs only inside Route Handlers"
    ],
    "correctIndex": 1,
    "explanation": "Next.js Proxy runs on the server before a request is completed and before routes are rendered. It can redirect, rewrite, or modify request and response headers.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Which file convention defines Next.js Proxy code in the project root?",
    "options": [
      "proxy.ts or proxy.js",
      "app/proxy.ts",
      "pages/api/proxy.ts",
      "instrumentation.ts"
    ],
    "correctIndex": 0,
    "explanation": "Current Next.js uses proxy.ts or proxy.js at the project root, or inside src when applicable. The middleware file convention is deprecated and renamed to proxy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "What does passing a Server Action to a form action attribute enable in Next.js?",
    "options": [
      "It converts the form into a client-only fetch with no server code",
      "It forces a full page reload on every submission",
      "It invokes the action on the server with FormData when the form is submitted",
      "It disables progressive enhancement"
    ],
    "correctIndex": 2,
    "explanation": "React extends the form element so a Next.js Server Action can be used as the action. When submitted, the action runs on the server and receives FormData.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "What argument does a Server Action receive automatically when used as a form action in Next.js?",
    "options": [
      "A URL object",
      "A Response object",
      "A string containing the route path",
      "A FormData object"
    ],
    "correctIndex": 3,
    "explanation": "Next.js form actions receive FormData automatically from the submitted form. The action can read named fields with FormData methods.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Which API receives Server Function validation errors as returned state in Next.js forms?",
    "options": [
      "The cookies API",
      "useActionState with the action as formAction",
      "The headers API",
      "next/image with placeholder blur"
    ],
    "correctIndex": 1,
    "explanation": "The Next.js forms guide uses useActionState to display validation errors returned by a Server Function. The action receives previous state and form data.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "In Next.js, where can cookies().set be called?",
    "options": [
      "Only in a Server Component during render",
      "Only in a Client Component after hydration",
      "In a Server Function or Route Handler",
      "Only in a metadata export"
    ],
    "correctIndex": 2,
    "explanation": "Next.js supports writing outgoing cookies in Server Functions and Route Handlers. Server Components can read incoming cookies but cannot set them during rendering.",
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
    "question": "In Next.js, what does await cookies().get(\"theme\") return?",
    "options": [
      "An object with name and value properties for the cookie",
      "The raw Set-Cookie header string",
      "A Response object",
      "A promise for the full cookie store"
    ],
    "correctIndex": 0,
    "explanation": "The await call returns the cookie store, and get returns an object with the cookie name and value, or undefined when absent.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "What kind of object does Next.js headers() return in a Server Component?",
    "options": [
      "A mutable Map that can set response headers",
      "The outgoing Response object",
      "The cookie store",
      "A read-only Web Headers object"
    ],
    "correctIndex": 3,
    "explanation": "In Next.js, headers() returns a read-only Web Headers object for incoming request headers. It cannot set or delete outgoing response headers.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "What effect does calling headers() in a Next.js page have without Cache Components?",
    "options": [
      "It forces a static export",
      "It opts the route into dynamic rendering",
      "It disables streaming for all routes",
      "It caches the headers forever"
    ],
    "correctIndex": 1,
    "explanation": "headers is a request-time API. Without Cache Components, using it in a page opts the route into dynamic rendering.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "caching"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Which export defines static metadata for a Next.js page or layout?",
    "options": [
      "export default metadata = {...}",
      "export function getMetadata()",
      "export const metadata = {...}",
      "export const head = {}"
    ],
    "correctIndex": 2,
    "explanation": "Static metadata is defined by exporting a Metadata object named metadata from a Next.js layout or page. Dynamic metadata uses generateMetadata instead.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "In Next.js metadata, what does metadataBase provide?",
    "options": [
      "A base URL for relative fields such as Open Graph images and canonical URLs",
      "The domain used for cookies",
      "The directory for public assets",
      "The loader for next/script"
    ],
    "correctIndex": 0,
    "explanation": "metadataBase supplies a base URL for URL-based metadata fields in the current segment and below. It lets Open Graph images and canonical URLs use relative paths.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "What does next/image add beyond an HTML img element in Next.js?",
    "options": [
      "A CSS reset for all images",
      "Client-side navigation between images",
      "Server Actions for image uploads",
      "Resizing, modern formats, lazy loading, and layout stability"
    ],
    "correctIndex": 3,
    "explanation": "The Next.js Image component optimizes size, serves modern formats, lazy loads images, and helps prevent layout shift.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "What is required to use a remote URL as src in next/image with the default loader?",
    "options": [
      "Adding the image to app/not-found.tsx",
      "Configuring images.remotePatterns in next.config.js",
      "Setting strategy=\"lazyOnload\"",
      "Using metadataBase"
    ],
    "correctIndex": 1,
    "explanation": "The default Next.js image loader only optimizes allowlisted remote hosts. Remote URLs must match images.remotePatterns in next.config.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What does next/font do with Google fonts in Next.js?",
    "options": [
      "They always load from a Google CDN at runtime",
      "They only work in Client Components",
      "They are self-hosted at build time and remove browser requests to Google",
      "They disable font preloading"
    ],
    "correctIndex": 2,
    "explanation": "next/font includes Google fonts as static assets at build time. The browser fetches them from the deployment origin instead of requesting Google at runtime.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Which next/font option exposes a generated CSS variable for styling in Next.js?",
    "options": [
      "variable",
      "strategy",
      "remotePatterns",
      "priority"
    ],
    "correctIndex": 0,
    "explanation": "The variable option returns a generated CSS variable name from next/font. It can be applied to a layout or element className.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "What is the default strategy of next/script in Next.js?",
    "options": [
      "beforeInteractive",
      "lazyOnload",
      "worker",
      "afterInteractive"
    ],
    "correctIndex": 3,
    "explanation": "Next.js loads Script components with afterInteractive by default. This loads scripts early but after some hydration has occurred.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Where must a beforeInteractive next/script be placed in the App Router?",
    "options": [
      "Any Client Component",
      "A root layout",
      "A Route Handler",
      "A not-found file"
    ],
    "correctIndex": 1,
    "explanation": "In the App Router, beforeInteractive scripts must be placed in a root layout. Next.js injects them into the initial HTML for the whole application.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "In Next.js App Router, where should truly global CSS typically be imported?",
    "options": [
      "middleware/proxy file",
      "next.config.js",
      "The root layout",
      "A Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "Next.js recommends importing truly global stylesheets in the root layout so they apply across the application. Global styles can be imported elsewhere, but stylesheets are not removed on navigation.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "What does importing a .module.css file into an App Router component provide?",
    "options": [
      "Locally scoped class names through CSS Modules",
      "Global styles applied to every route",
      "Automatic Tailwind utilities",
      "A CSS reset injected into head"
    ],
    "correctIndex": 0,
    "explanation": "Files ending in .module.css are treated as CSS Modules in Next.js. They generate locally scoped class names to avoid collisions.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "What must an app/dashboard/error.tsx component be in Next.js?",
    "options": [
      "A Route Handler",
      "A Server Action module",
      "A metadata file",
      "A Client Component"
    ],
    "correctIndex": 3,
    "explanation": "Next.js error.tsx files are error boundaries and must be Client Components. They receive the error and a retry function.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "What does the retry function in Next.js error.tsx do?",
    "options": [
      "It redirects to the home page",
      "It attempts to re-render the failed route segment",
      "It clears all cookies",
      "It rebuilds the production bundle"
    ],
    "correctIndex": 1,
    "explanation": "The retry function in a Next.js error boundary attempts to recover by re-rendering the failed segment. It does not perform navigation or rebuild the app.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "What does app/feed/loading.tsx create in Next.js?",
    "options": [
      "A 404 page",
      "A global error boundary",
      "A Suspense boundary with instant loading fallback UI",
      "A static asset cache"
    ],
    "correctIndex": 2,
    "explanation": "Next.js wraps the page and child segments in a Suspense boundary using loading.tsx. Its UI is shown immediately while route content streams in.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Which UI remains interactive while a new route segment loads with loading.tsx?",
    "options": [
      "Shared layouts",
      "Route Handlers",
      "Metadata files",
      "Proxy functions"
    ],
    "correctIndex": 0,
    "explanation": "Next.js keeps shared layouts interactive and makes navigation interruptible while loading UI is shown for the new segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "layouts"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "What does calling notFound() in a Next.js route segment do?",
    "options": [
      "It only changes the page title",
      "It redirects to the sign-in page",
      "It throws an unhandled exception",
      "It renders the nearest not-found UI and sends a 404 before streaming starts"
    ],
    "correctIndex": 3,
    "explanation": "notFound triggers the nearest not-found UI in Next.js. Before streaming starts, Next.js returns a 404 status code.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "In Next.js App Router, which file handles unmatched URLs for the whole app?",
    "options": [
      "app/error.tsx",
      "app/not-found.tsx",
      "app/loading.tsx",
      "app/template.tsx"
    ],
    "correctIndex": 1,
    "explanation": "The root app/not-found.tsx handles unmatched URLs across the application in the App Router. It also renders when notFound is called without a closer file.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Which Next.js testing tool is recommended for end-to-end tests of user flows in a browser?",
    "options": [
      "ESLint",
      "TypeScript compiler",
      "Playwright",
      "next/image"
    ],
    "correctIndex": 2,
    "explanation": "The Next.js testing guide lists Playwright for end-to-end tests in a browser-like environment. Cypress is also listed for E2E and component testing.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Which command starts a production-like Next.js server after next build for performance testing?",
    "options": [
      "next start",
      "next dev",
      "next lint",
      "next export"
    ],
    "correctIndex": 0,
    "explanation": "After next build, next start serves the production build locally. The production checklist recommends it before measuring performance.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Which deployment target supports all Next.js features when self-hosting?",
    "options": [
      "Static export only",
      "Browser-only hosting",
      "A CDN that serves only HTML files",
      "A Node.js server"
    ],
    "correctIndex": 3,
    "explanation": "A Node.js server supports all Next.js features. Docker deployments and verified adapters also support the full feature set depending on platform.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "What is a limitation of Next.js static export?",
    "options": [
      "It cannot serve CSS",
      "It does not support features that require a server",
      "It cannot include images",
      "It disables HTML output"
    ],
    "correctIndex": 1,
    "explanation": "Next.js static export produces static files and can be hosted on any static web server. It does not support features that require a server.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Which Next.js production optimization is enabled by default?",
    "options": [
      "Disabling all caching",
      "Forcing full page reloads",
      "Automatic code-splitting by route segment",
      "Removing metadata"
    ],
    "correctIndex": 2,
    "explanation": "Next.js automatically code-splits by route segment and prefetches links. Server Components and prerendering are also automatic optimizations.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Which Next.js hook sends Core Web Vitals data from a Client Component?",
    "options": [
      "useReportWebVitals",
      "useRouter",
      "useSearchParams",
      "useFormStatus"
    ],
    "correctIndex": 0,
    "explanation": "useReportWebVitals is a Next.js hook for reporting Core Web Vitals metrics to analytics. It must be used in a Client Component.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "In Next.js caching, what does revalidateTag do?",
    "options": [
      "It sets a response cookie",
      "It minifies JavaScript bundles",
      "It creates a static export",
      "It invalidates cached data associated with a tag"
    ],
    "correctIndex": 3,
    "explanation": "revalidateTag invalidates cached data entries associated with a cache tag. The next request can then fetch fresh data.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Which file convention defines API endpoints in the Next.js App Router?",
    "options": [
      "api.ts",
      "route.ts",
      "server.js",
      "middleware.ts"
    ],
    "correctIndex": 1,
    "explanation": "Route Handlers in the App Router are defined in route.js or route.ts files. They use Web Request and Response APIs.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "What does the use server directive mark in a Next.js module?",
    "options": [
      "Client-only hooks",
      "Global CSS files",
      "Server Functions that can be called from client code",
      "Metadata image files"
    ],
    "correctIndex": 2,
    "explanation": "The use server directive marks functions for execution on the server. Next.js can expose those Server Functions to Client Components.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Which next.config.js field configures allowed remote image hostnames in Next.js?",
    "options": [
      "images.remotePatterns",
      "image.domains",
      "fonts.remotePatterns",
      "scripts.allowedHosts"
    ],
    "correctIndex": 0,
    "explanation": "images.remotePatterns allowlists remote URL patterns for the Next.js image optimizer. Patterns should be as specific as possible.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "What does the app directory primarily define in a Next.js project?",
    "options": [
      "Only static assets",
      "Only tests",
      "Environment variables",
      "Routes using file conventions"
    ],
    "correctIndex": 3,
    "explanation": "The Next.js app directory defines routes and UI through special files such as page, layout, loading, error, and route.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "In the App Router, which special file wraps nested routes with shared UI in Next.js?",
    "options": [
      "loading.tsx",
      "layout.tsx",
      "route.ts",
      "global-error.tsx"
    ],
    "correctIndex": 1,
    "explanation": "A layout.tsx file defines shared UI for a route segment and its children. Layouts preserve state and remain interactive during navigation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "What does a folder named (marketing) do in the Next.js App Router?",
    "options": [
      "A dynamic route",
      "A catch-all route",
      "A route group that does not appear in the URL",
      "A parallel route slot"
    ],
    "correctIndex": 2,
    "explanation": "Parentheses create a route group in Next.js. The folder organizes files without adding its name to the URL path.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "What does app/products/[id]/page.tsx represent in Next.js?",
    "options": [
      "A dynamic route with id available in params",
      "A static file",
      "A catch-all route",
      "A route group"
    ],
    "correctIndex": 0,
    "explanation": "Square brackets define a dynamic segment in the Next.js App Router. The id value is available through the params prop.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Which Next.js convention matches multiple path segments such as /docs/a/b?",
    "options": [
      "[slug]",
      "(slug)",
      "@slug",
      "[...slug]"
    ],
    "correctIndex": 3,
    "explanation": "A catch-all segment uses [...slug] in Next.js. It matches one or more path segments below its route.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "What does an @analytics folder represent in the Next.js App Router?",
    "options": [
      "A route group",
      "A parallel route slot",
      "A Server Action",
      "A metadata image"
    ],
    "correctIndex": 1,
    "explanation": "A folder prefixed with @ defines a parallel route slot in Next.js. The slot is passed as a prop to the parent layout.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Which Next.js file convention enables intercepting routes for modal-like navigation?",
    "options": [
      "@slot",
      "error.tsx",
      "(..) folder naming",
      "loader.js"
    ],
    "correctIndex": 2,
    "explanation": "Intercepting routes use segment naming such as (..) to load a route from another level while preserving the current context, often for modals.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Where do redirects and rewrites for Next.js applications commonly live?",
    "options": [
      "next.config.js",
      "app/error.tsx",
      "app/loading.tsx",
      "app/global.css"
    ],
    "correctIndex": 0,
    "explanation": "Next.js redirects and rewrites can be declared in next.config.js. Proxy can also handle routing logic at request time.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "What is a key difference between App Router Route Handlers and Pages Router API Routes in Next.js?",
    "options": [
      "Route Handlers live in pages/api and API Routes live in app/api",
      "Both use Node-style request and response helpers only",
      "API Routes are defined with route.ts files in the app directory",
      "Route Handlers live under app and use Web Request and Response APIs"
    ],
    "correctIndex": 3,
    "explanation": "App Router Route Handlers use route.ts files and Web Request and Response APIs. Pages Router API Routes live under pages/api and use Next.js API route helpers.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "api-routes"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Which runtime is used by default for Proxy in current Next.js?",
    "options": [
      "Edge runtime only",
      "Node.js",
      "Browser main thread",
      "Deno deploy only"
    ],
    "correctIndex": 1,
    "explanation": "Current Next.js Proxy defaults to the Node.js runtime. A runtime config option in a Proxy file is not supported.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "edge-runtime"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "What does Next.js streaming allow with loading.tsx and Suspense?",
    "options": [
      "Blocking the entire response until every component finishes",
      "Disabling client navigation",
      "Sending UI in chunks as data resolves",
      "Generating only JSON"
    ],
    "correctIndex": 2,
    "explanation": "Streaming lets Next.js send UI in chunks as data becomes ready. loading.tsx and Suspense provide fallbacks for deferred content.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Which environment variable prefix exposes a value to browser code in Next.js?",
    "options": [
      "NEXT_PUBLIC_",
      "CLIENT_",
      "BROWSER_",
      "PUBLIC_"
    ],
    "correctIndex": 0,
    "explanation": "Next.js inlines variables prefixed with NEXT_PUBLIC_ into the client bundle. Secrets must not use that prefix.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "What does the Next.js TypeScript plugin provide for App Router files?",
    "options": [
      "Server hosting",
      "Image optimization",
      "Script loading",
      "Type checks and autocomplete for Next.js file conventions and props"
    ],
    "correctIndex": 3,
    "explanation": "The built-in TypeScript plugin improves editor support for Next.js file conventions and route props. It helps catch configuration and type errors early.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Which command starts the Next.js development server with Fast Refresh?",
    "options": [
      "next start",
      "next dev",
      "next build",
      "next export"
    ],
    "correctIndex": 1,
    "explanation": "next dev starts the Next.js development server. It provides Fast Refresh and development-only diagnostics.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Which directory contains public static assets served from the root URL in Next.js?",
    "options": [
      "app",
      "pages",
      "public",
      "lib"
    ],
    "correctIndex": 2,
    "explanation": "Files in the Next.js public directory are served from the base URL. They can be referenced with paths starting with a slash.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "What happens for a /dashboard request?\\n// proxy.ts\\nimport { NextResponse } from \"next/server\";\\nexport function proxy(request) {\\n  return NextResponse.redirect(new URL(\"/login\", request.url));\\n}\\nexport const config = { matcher: \"/dashboard/:path*\" };",
    "options": [
      "Proxy does not run for /dashboard paths",
      "The response is rewritten to /login without changing the URL",
      "The request is redirected to /login",
      "The build fails because matchers cannot use strings"
    ],
    "correctIndex": 2,
    "explanation": "The matcher targets /dashboard and its nested paths. The proxy function returns a NextResponse redirect built from the request URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Which requests does this Next.js Proxy matcher target?\\nexport const config = {\\n  matcher: \"/((?!api|_next/static|_next/image).*)\",\\n};",
    "options": [
      "All paths except api and Next.js static or image optimization paths",
      "Only API routes",
      "Only image optimization paths",
      "No paths because regex matchers are invalid"
    ],
    "correctIndex": 0,
    "explanation": "The negative lookahead excludes api, _next/static, and _next/image paths. All other matching request paths invoke Proxy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "What does create receive when this Next.js form is submitted?\\nasync function create(formData) {\\n  \"use server\";\\n  await save(formData.get(\"title\"));\\n}\\nexport default function Page() {\\n  return <form action={create}><input name=\"title\" /></form>;\\n}",
    "options": [
      "A NextRequest object",
      "A URL string",
      "A Response object",
      "A FormData object"
    ],
    "correctIndex": 3,
    "explanation": "A Server Action used as a form action automatically receives FormData. The action reads the title field from that object.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Why does this Next.js form put the pending UI in a separate component?\\n\"use client\";\\nimport { useFormStatus } from \"react-dom\";\\nexport function Submit() {\\n  const { pending } = useFormStatus();\\n  return <button disabled={pending}>Save</button>;\\n}",
    "options": [
      "Server Actions cannot be used with forms",
      "useFormStatus reads the status of the nearest parent form",
      "The button must be a Server Component",
      "Pending state is stored in cookies"
    ],
    "correctIndex": 1,
    "explanation": "In the Next.js forms guide, useFormStatus is placed in a child component nested inside the form. It reads the pending state of that parent form.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "What signature should createUser have for this Next.js form?\\n\"use client\";\\nimport { useActionState } from \"react\";\\nimport { createUser } from \"./actions\";\\nexport function Signup() {\\n  const [state, formAction] = useActionState(createUser, { message: \"\" });\\n  return <form action={formAction}><p>{state.message}</p></form>;\\n}",
    "options": [
      "createUser(previousState, formData)",
      "createUser(request, response)",
      "createUser() with no arguments",
      "createUser(headers, cookies)"
    ],
    "correctIndex": 0,
    "explanation": "When a Server Function is passed to useActionState, it receives the previous state first and FormData second. This lets it return validation messages.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "What does this Next.js page do when visited?\\nimport { cookies } from \"next/headers\";\\nexport default async function Page() {\\n  const theme = (await cookies()).get(\"theme\")?.value;\\n  return <p>{theme}</p>;\\n}",
    "options": [
      "Writes a theme cookie during rendering",
      "Reads a cookie from browser localStorage",
      "Reads the incoming request cookie at request time",
      "Creates a static page at build time with the cookie value"
    ],
    "correctIndex": 2,
    "explanation": "await cookies reads cookies from the incoming HTTP request at request time. The value is then available to the Server Component.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-components"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Where does the Set-Cookie header from this Next.js code appear?\\n\"use server\";\\nimport { cookies } from \"next/headers\";\\nexport async function login() {\\n  (await cookies()).set(\"session\", \"abc\", { httpOnly: true, path: \"/\" });\\n}",
    "options": [
      "In metadata generated for the route",
      "In the next/image optimization request",
      "In the JavaScript bundle",
      "On the Server Action response"
    ],
    "correctIndex": 3,
    "explanation": "cookies().set runs in a Server Action, so Next.js emits the Set-Cookie header on that action response. Cookies cannot be set during Server Component rendering.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "What does h.get(\"x-region\") return here?\\nimport { headers } from \"next/headers\";\\nexport default async function Page() {\\n  const h = await headers();\\n  return <p>{h.get(\"x-region\")}</p>;\\n}",
    "options": [
      "A mutable response header setter",
      "The incoming request header value or null",
      "A Route Handler response",
      "The cookie store"
    ],
    "correctIndex": 1,
    "explanation": "headers returns a read-only Web Headers object for the incoming request. get returns the header value as a string or null when absent.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "How can a Server Component read the value set here?\\nimport { NextResponse } from \"next/server\";\\nexport function proxy(request) {\\n  const h = new Headers(request.headers);\\n  h.set(\"x-user\", \"42\");\\n  return NextResponse.next({ request: { headers: h } });\\n}",
    "options": [
      "With (await headers()).get(\"x-user\") in the Server Component",
      "With cookies().set(\"x-user\", \"42\") in the page",
      "With metadataBase",
      "With next/font"
    ],
    "correctIndex": 0,
    "explanation": "NextResponse.next with request headers makes the modified header available upstream. A Server Component can then read it with headers().",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "What title does a child page with title \"Blog\" render?\\nexport const metadata = {\\n  title: { default: \"Acme\", template: \"%s | Acme\" },\\n};\\nexport default function Layout({ children }) { return children; }",
    "options": [
      "Acme",
      "Blog",
      "Blog | Acme",
      "Acme | Blog"
    ],
    "correctIndex": 2,
    "explanation": "title.template applies to child route segments, and %s is replaced by the child title. The result is Blog | Acme.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "What title is generated for /posts/hello?\\nexport async function generateMetadata({ params }) {\\n  const { slug } = await params;\\n  return { title: slug.toUpperCase() };\\n}\\nexport default function Page() { return null; }",
    "options": [
      "posts/hello",
      "Hello",
      "Untitled",
      "HELLO"
    ],
    "correctIndex": 3,
    "explanation": "The dynamic segment slug is hello for /posts/hello. generateMetadata awaits params and returns the uppercased value as the title.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "dynamic-routes"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "What URL is emitted for og:image?\\nexport const metadata = {\\n  metadataBase: new URL(\"https://acme.com\"),\\n  openGraph: { images: \"/og.png\" },\\n};",
    "options": [
      "/og.png",
      "https://acme.com/og.png",
      "https://og.png",
      "https://acme.com"
    ],
    "correctIndex": 1,
    "explanation": "metadataBase is combined with the relative Open Graph image path. Next.js emits https://acme.com/og.png for og:image.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "What error occurs if cdn.example.com is not configured?\\nimport Image from \"next/image\";\\nexport default function Page() {\\n  return <Image src=\"https://cdn.example.com/a.png\" alt=\"A\" width={400} height={300} />;\\n}",
    "options": [
      "Next.js rejects the hostname because images.remotePatterns does not allow it",
      "The image is served without optimization automatically",
      "Next.js treats it as a local image",
      "The build fails because alt must be empty"
    ],
    "correctIndex": 0,
    "explanation": "The default Next.js image loader requires remote hosts to match images.remotePatterns. An unlisted hostname is rejected.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Why must the parent be positioned in this Next.js image layout?\\nimport Image from \"next/image\";\\nexport default function Page() {\\n  return <div style={{ position: \"relative\", width: 300, height: 200 }}>\\n    <Image src=\"/hero.png\" alt=\"Hero\" fill />\\n  </div>;\\n}",
    "options": [
      "fill disables image optimization",
      "fill converts the image to CSS background",
      "fill absolutely positions the image inside a sized parent",
      "fill only works with remote images"
    ],
    "correctIndex": 2,
    "explanation": "The fill prop makes the Next.js image absolutely position itself within its parent. The parent needs a size and position context for correct layout.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Where does the browser load the font files from in this Next.js layout?\\nimport { Inter } from \"next/font/google\";\\nconst inter = Inter({ subsets: [\"latin\"], variable: \"--font-inter\" });\\nexport default function Layout({ children }) {\\n  return <html className={inter.variable}><body>{children}</body></html>;\\n}",
    "options": [
      "Always from fonts.googleapis.com at runtime",
      "From an unoptimized inline script",
      "From the public folder as plain CSS only",
      "From the deployment origin because next/font self-hosts them"
    ],
    "correctIndex": 3,
    "explanation": "next/font/google downloads and self-hosts font files at build time. The browser requests them from the same origin as the deployed app.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "What does brand.className provide here?\\nimport localFont from \"next/font/local\";\\nconst brand = localFont({ src: \"./Brand.woff2\", display: \"swap\" });\\nexport default function Layout({ children }) {\\n  return <main className={brand.className}>{children}</main>;\\n}",
    "options": [
      "A path to a Route Handler",
      "A generated class that applies the optimized font face",
      "A CSS module object",
      "A metadata title"
    ],
    "correctIndex": 1,
    "explanation": "next/font/local returns a generated className that applies the optimized font face and metrics. Applying it to an element scopes the font to that subtree.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "When does this Next.js Script load?\\nimport Script from \"next/script\";\\nexport default function Page() {\\n  return <Script src=\"https://example.com/a.js\" strategy=\"lazyOnload\" />;\\n}",
    "options": [
      "During browser idle time after page resources load",
      "Before any Next.js code",
      "Only after a click event",
      "During server rendering only"
    ],
    "correctIndex": 0,
    "explanation": "lazyOnload injects the script during browser idle time after resources have loaded. It is intended for low priority background scripts.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Why is onLoad valid in this Next.js page?\\n\"use client\";\\nimport Script from \"next/script\";\\nexport default function Page() {\\n  return <Script src=\"/sdk.js\" onLoad={() => console.log(\"ready\")} />;\\n}",
    "options": [
      "onLoad works in Server Components by default",
      "onLoad works with beforeInteractive scripts",
      "The component is a Client Component and the strategy is not beforeInteractive",
      "onLoad is only for next/image"
    ],
    "correctIndex": 2,
    "explanation": "onLoad requires a Client Component and cannot be used with beforeInteractive. This page is marked use client and uses the default afterInteractive strategy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "What is styles.card in this Next.js component?\\nimport styles from \"./card.module.css\";\\nexport default function Card() {\\n  return <section className={styles.card}>Card</section>;\\n}",
    "options": [
      "A global stylesheet name",
      "A CSS-in-JS runtime",
      "A Tailwind preset",
      "A generated locally scoped class name"
    ],
    "correctIndex": 3,
    "explanation": "Next.js processes .module.css files as CSS Modules. styles.card is the generated class name scoped to that module.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "What is the effect of this App Router layout?\\nimport \"./globals.css\";\\nexport default function RootLayout({ children }) {\\n  return <html><body>{children}</body></html>;\\n}",
    "options": [
      "Styles are scoped only to the layout component",
      "Global styles apply to every route under the root layout",
      "The stylesheet is treated as CSS Module",
      "Next.js skips CSS during production build"
    ],
    "correctIndex": 1,
    "explanation": "Importing a global stylesheet in the root layout applies it to every route under that layout. This is the recommended location for truly global CSS.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "What does this Next.js file do when placed at app/dashboard/error.tsx?\\n\"use client\";\\nexport default function Error({ error, retry }) {\\n  return <button onClick={() => retry()}>Retry</button>;\\n}",
    "options": [
      "Catches uncaught errors in the dashboard segment children and offers retry",
      "Handles all 404 responses for the app",
      "Replaces only the root layout",
      "Runs before every request as proxy"
    ],
    "correctIndex": 0,
    "explanation": "An error.tsx file is a Client Component error boundary for its route segment. Uncaught errors in child components render its fallback UI.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Why does this global-error.tsx include html and body tags?\\n\"use client\";\\nexport default function GlobalError({ retry }) {\\n  return <html><body><button onClick={() => retry()}>Retry</button></body></html>;\\n}",
    "options": [
      "Global errors are rendered as Route Handlers",
      "Next.js requires html tags only for CSS Modules",
      "It replaces the root layout when a root error occurs",
      "It is required for metadata generation"
    ],
    "correctIndex": 2,
    "explanation": "global-error.tsx replaces the root layout or template during a root-level error. It must define its own html and body tags.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "What does app/feed/loading.tsx with this content provide?\\nexport default function Loading() {\\n  return <p>Loading feed...</p>;\\n}",
    "options": [
      "A custom 404 page for feed",
      "A global error boundary",
      "A Route Handler response",
      "Instant fallback UI wrapped in a Suspense boundary"
    ],
    "correctIndex": 3,
    "explanation": "Next.js automatically wraps the feed page and descendants in a Suspense boundary. The returned paragraph is the instant fallback UI.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "What happens on first navigation to /feed when app/feed/loading.tsx exists?\\nexport default async function Page() {\\n  const data = await fetchData();\\n  return <p>{data}</p>;\\n}",
    "options": [
      "Next.js waits for all data before sending any HTML",
      "The response starts with 200 and streams the fallback first",
      "The route is always statically exported",
      "The request is redirected to /loading"
    ],
    "correctIndex": 1,
    "explanation": "The loading.tsx fallback starts the stream, so the response begins with status 200. The page content is streamed and swapped in when ready.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "What does /posts/old render?\\nimport { notFound } from \"next/navigation\";\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  if (slug === \"old\") notFound();\\n  return <p>{slug}</p>;\\n}",
    "options": [
      "The nearest not-found UI with a 404 before streaming starts",
      "The default error.tsx component",
      "A redirect to /posts",
      "An empty page with status 200"
    ],
    "correctIndex": 0,
    "explanation": "notFound stops rendering the route and renders the nearest not-found UI. Before streaming starts, Next.js returns a 404 status.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Which file handles a URL that matches no route when globalNotFound is enabled?\\n// next.config.js\\nmodule.exports = { experimental: { globalNotFound: true } };\\n// app/global-not-found.tsx\\nexport default function GlobalNotFound() {\\n  return <html><body><h1>404</h1></body></html>;\\n}",
    "options": [
      "app/error.tsx",
      "app/loading.tsx",
      "app/global-not-found.tsx",
      "app/template.tsx"
    ],
    "correctIndex": 2,
    "explanation": "With the experimental globalNotFound option enabled, app/global-not-found.tsx handles unmatched routes. It returns a full document.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "next-config"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "What does this Next.js testing config do?\\nimport { defineConfig } from \"@playwright/test\";\\nexport default defineConfig({\\n  webServer: { command: \"npm run start\", url: \"http://localhost:3000\" },\\n  use: { baseURL: \"http://localhost:3000\" },\\n});",
    "options": [
      "Runs next build only",
      "Disables all client-side navigation",
      "Configures image remotePatterns",
      "Starts a production server for Playwright end-to-end tests"
    ],
    "correctIndex": 3,
    "explanation": "The webServer command starts the built Next.js app before Playwright runs. The baseURL then targets that local production server.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "What is being asserted by this Next.js testing utility?\\nimport { unstable_doesMiddlewareMatch } from \"next/experimental/testing/server\";\\nexpect(unstable_doesMiddlewareMatch({ config, nextConfig, url: \"/test\" })).toEqual(false);",
    "options": [
      "That /test is statically exported",
      "That Proxy does not run for /test with the given config",
      "That the metadata is streamed",
      "That cookies are encrypted"
    ],
    "correctIndex": 1,
    "explanation": "unstable_doesMiddlewareMatch checks whether Proxy would run for a URL under the given config. The assertion expects no match for /test.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "middleware"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Which commands produce and serve a production Next.js build here?\\n{\\n  \"scripts\": {\\n    \"build\": \"next build\",\\n    \"start\": \"next start\"\\n  }\\n}",
    "options": [
      "npm run build then npm run start",
      "npm run dev only",
      "npm run lint then npm run test",
      "next export only"
    ],
    "correctIndex": 0,
    "explanation": "The build script runs next build, and the start script serves the result with next start. This is the standard Node.js deployment flow.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "What does output export mean for deployment?\\n// next.config.js\\nmodule.exports = { output: \"export\" };\\n// next build emits out/",
    "options": [
      "It requires a Node.js server for every route",
      "It enables all server-only Next.js features",
      "It produces static files but drops features that require a server",
      "It only builds API routes"
    ],
    "correctIndex": 2,
    "explanation": "output export produces a static out directory for any static web server. Features that need a Next.js server are not supported.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "What is this Next.js component used for?\\n\"use client\";\\nimport { useReportWebVitals } from \"next/web-vitals\";\\nexport function Vitals() {\\n  useReportWebVitals((metric) => console.log(metric.name, metric.value));\\n  return null;\\n}",
    "options": [
      "Prefetching routes",
      "Setting cookies",
      "Generating metadata",
      "Reporting Core Web Vitals metrics to analytics"
    ],
    "correctIndex": 3,
    "explanation": "useReportWebVitals reports Core Web Vitals from the client. The production checklist recommends it for collecting field performance data.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "What does priority do on this next/image?\\nimport Image from \"next/image\";\\nexport default function Page() {\\n  return <Image src=\"/hero.png\" alt=\"Hero\" width={800} height={400} priority />;\\n}",
    "options": [
      "Disables optimization for this image",
      "Preloads the image as a high priority resource",
      "Makes the image lazy loaded only",
      "Turns the image into a background image"
    ],
    "correctIndex": 1,
    "explanation": "priority tells Next.js to preload the image instead of lazy loading it. It is intended for important above-the-fold images.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "How often can this Next.js page be regenerated?\\nexport const revalidate = 60;\\nexport default async function Page() {\\n  return <p>Items</p>;\\n}",
    "options": [
      "At most once every 60 seconds",
      "Only at build time and never again",
      "On every request with no caching",
      "Only when cookies change"
    ],
    "correctIndex": 0,
    "explanation": "A revalidate interval of 60 allows the page to be regenerated at most once every 60 seconds. The first request after the window triggers regeneration.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Where must this Next.js handler be placed to serve /api/health?\\nimport { NextResponse } from \"next/server\";\\nexport async function GET() {\\n  return NextResponse.json({ ok: true });\\n}",
    "options": [
      "app/api/health/page.tsx",
      "pages/health.js",
      "app/api/health/route.ts",
      "app/health/route.js"
    ],
    "correctIndex": 2,
    "explanation": "A route.ts file at app/api/health/route.ts maps to /api/health. The GET export handles GET requests with Web Response APIs.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "How does a client form invoke this Next.js action?\\n\"use server\";\\nexport async function updateName(formData) {\\n  await db.update(formData.get(\"name\"));\\n}",
    "options": [
      "By calling it inside useEffect on mount",
      "By adding it to metadata",
      "By placing it in globals.css",
      "By passing the imported function to form action"
    ],
    "correctIndex": 3,
    "explanation": "A client form invokes a Next.js Server Action by passing the imported function to its action prop. The submitted FormData is passed to the action.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Which value will be exposed to browser code in this Next.js page?\\nexport default function Page() {\\n  return <p>{process.env.NEXT_PUBLIC_API_URL}</p>;\\n}",
    "options": [
      "Only environment variables without a prefix",
      "The NEXT_PUBLIC_ variable",
      "Only server-side secret variables",
      "No environment variables"
    ],
    "correctIndex": 1,
    "explanation": "Next.js inlines NEXT_PUBLIC_ variables into the browser bundle. Server-only secrets must not use that prefix.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "What does this next.config.js enable?\\nmodule.exports = {\\n  images: {\\n    remotePatterns: [{ protocol: \"https\", hostname: \"cdn.example.com\" }],\\n  },\\n};",
    "options": [
      "Optimizing remote images from cdn.example.com with next/image",
      "Loading Google fonts from that host",
      "Allowing scripts from that host",
      "Redirecting all requests to that host"
    ],
    "correctIndex": 0,
    "explanation": "images.remotePatterns allowlists the remote host for the Next.js image optimizer. Matching src values can then be used with next/image.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Why must this Next.js root layout include html and body tags?\\nexport default function RootLayout({ children }) {\\n  return <html><body>{children}</body></html>;\\n}",
    "options": [
      "Because it is a Client Component",
      "Because it defines a Route Handler",
      "Because the root layout defines the document shell for the app",
      "Because it enables CSS Modules"
    ],
    "correctIndex": 2,
    "explanation": "The Next.js root layout defines the document shell for the application. It must include html and body tags.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "app-router"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "What is rendered by app/blog/[slug]/page.tsx for /blog/hello?\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <h1>{slug}</h1>;\\n}",
    "options": [
      "An error because params are strings only in Pages Router",
      "The literal text [slug]",
      "A 404 page",
      "An h1 containing hello"
    ],
    "correctIndex": 3,
    "explanation": "The dynamic segment value hello is available as params.slug. The page renders an h1 containing that value.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Which URL does app/(marketing)/about/page.tsx create?\\n// File path: app/(marketing)/about/page.tsx\\nexport default function Page() { return <p>About</p>; }",
    "options": [
      "/(marketing)/about",
      "/about",
      "/marketing/about",
      "/about/marketing"
    ],
    "correctIndex": 1,
    "explanation": "The parenthesized folder is a route group and does not contribute to the URL. The resulting route is /about.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "What prop receives @analytics in this Next.js layout?\\n// app/dashboard/@analytics/page.tsx\\nexport default function Analytics() { return <p>Analytics</p>; }\\n// app/dashboard/layout.tsx\\nexport default function Layout({ children, analytics }) { return children; }",
    "options": [
      "The analytics prop in the dashboard layout",
      "A cookie named analytics",
      "A metadata field",
      "A route group named analytics"
    ],
    "correctIndex": 0,
    "explanation": "Parallel route slots are passed to the parent layout as props using the folder name without @. The @analytics slot becomes analytics.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "What does this Next.js App Router folder do?\\n// File path: app/feed/(..)photo/[id]/page.tsx\\nexport default function Page() { return <p>Modal photo</p>; }",
    "options": [
      "Creates a route group named photo",
      "Creates a parallel route slot",
      "Intercepts navigation to the sibling photo route from feed",
      "Disables routing for photo pages"
    ],
    "correctIndex": 2,
    "explanation": "The (..) segment is an intercepting route convention. It intercepts navigation to a sibling route so the UI can render in the current context.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "What does this Next.js config do for /old?\\nmodule.exports = {\\n  async redirects() {\\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\\n  },\\n};",
    "options": [
      "Rewrites /new content at /old with status 200",
      "Throws a 404",
      "Sets a cookie only",
      "Redirects permanently to /new"
    ],
    "correctIndex": 3,
    "explanation": "permanent true makes this a permanent redirect in Next.js. Requests to /old redirect to /new.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "What does revalidate 3600 mean in this Next.js page?\\nexport const revalidate = 3600;\\nexport default function Page() {\\n  return <p>Static content</p>;\\n}",
    "options": [
      "The page is rendered on every request with no cache",
      "The statically generated page can be revalidated about every hour",
      "The page expires after 3600 requests",
      "The page is only generated in development"
    ],
    "correctIndex": 1,
    "explanation": "The revalidate segment config sets a time-based regeneration interval in seconds. 3600 seconds is about one hour.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "What does this App Router page stream?\\nimport { Suspense } from \"react\";\\nexport default function Page() {\\n  return <Suspense fallback={<p>Loading...</p>}><Followers /></Suspense>;\\n}",
    "options": [
      "Fallback HTML first, then Followers content when ready",
      "Only JSON",
      "A full-page redirect",
      "A Server Action response"
    ],
    "correctIndex": 0,
    "explanation": "Suspense lets the App Router stream the fallback first and replace it with the asynchronous component content when it resolves.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "What does this route segment config change in Next.js?\\nexport const runtime = \"edge\";\\nexport default function Page() {\\n  return <p>Edge</p>;\\n}",
    "options": [
      "It turns the page into a static asset",
      "It disables all rendering",
      "It selects the Edge runtime for the route",
      "It redirects to an external edge CDN"
    ],
    "correctIndex": 2,
    "explanation": "The runtime segment config selects the Edge runtime for a Next.js route. The route is then executed in that runtime where supported.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Why does this Next.js testing flow use build and start?\\nnpm run build\\nnpm run start\\n// then run Playwright against http://localhost:3000",
    "options": [
      "Because next start compiles on every request",
      "Because Playwright cannot run against localhost",
      "Because next build only creates source maps",
      "Because it tests the production build in a production-like server"
    ],
    "correctIndex": 3,
    "explanation": "next build creates the production output and next start serves it locally. Running end-to-end tests against that server checks production-like behavior.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "What capability does this deployment setup provide?\\n// package.json scripts\\n\"build\": \"next build\",\\n\"start\": \"next start\"\\n// provider runs npm run start",
    "options": [
      "Only static HTML hosting",
      "A Node.js server that supports all Next.js features",
      "Only API Routes in Pages Router",
      "No server-side rendering"
    ],
    "correctIndex": 1,
    "explanation": "next build and next start are the standard scripts for deploying Next.js on a Node.js server. That target supports all Next.js features.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "What does this Next.js config enable?\\nconst withBundleAnalyzer = require(\"@next/bundle-analyzer\")({\\n  enabled: process.env.ANALYZE === \"true\",\\n});\\nmodule.exports = withBundleAnalyzer({});",
    "options": [
      "Bundle analysis when ANALYZE is true",
      "Automatic image optimization",
      "Route prefetching",
      "CSS Modules"
    ],
    "correctIndex": 0,
    "explanation": "The production checklist recommends @next/bundle-analyzer for inspecting JavaScript bundle size. Here it runs only when ANALYZE is true.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Which Next.js optimizations are used here?\\nimport Image from \"next/image\";\\nimport Script from \"next/script\";\\nexport default function Page() {\\n  return <>\\n    <Image src=\"/a.png\" alt=\"A\" width={200} height={100} />\\n    <Script src=\"/a.js\" strategy=\"afterInteractive\" />\\n  </>;\\n}",
    "options": [
      "Static export and client-side CSS only",
      "Server Actions and cookies only",
      "Optimized images and deferred third-party scripts",
      "Metadata streaming and ISR only"
    ],
    "correctIndex": 2,
    "explanation": "next/image optimizes the image and prevents layout shift. next/script with afterInteractive loads the script after hydration begins.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images",
      "scripts"
    ]
  }
];
